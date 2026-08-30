/**
 * Import cosmetic ingredient data from a CosIng-style CSV file.
 *
 * CosIng (the EU Commission's Cosmetic Ingredient Database) publishes its
 * "Cosmetic ingredient database" export as a CSV/XLSX file under
 * "Reference data" > "Annexes" / "Export" on the official site. Download
 * it, save it as a CSV, and run:
 *
 *   npm run import -- ./data/cosing.csv
 *
 * The script tries to be tolerant of the exact column names CosIng uses
 * (they occasionally change), matching case-insensitively against a list
 * of likely header names for each field.
 *
 * NOTE: This script imports structured data (names, CAS numbers, function
 * codes) only. It does not copy descriptive text from any third-party
 * website; the free-text `description`/`safetyInfo` fields are generated
 * from the structured CosIng fields themselves.
 */
import { createReadStream, existsSync } from "node:fs";
import { parse } from "csv-parse";
import { PrismaClient } from "../app/generated/prisma";
import { CATEGORIES, categorySlugForFunction } from "../prisma/categories";

const prisma = new PrismaClient();

// Candidate header names (case-insensitive) for each field we care about,
// in order of preference, to tolerate variations across CosIng exports.
const HEADER_CANDIDATES = {
  inciName: ["INCI name", "INCI Name", "Name", "Ingredient Name"],
  casNumber: ["CAS No", "CAS Number", "CAS No.", "CAS"],
  function: ["Function", "Functions", "Chem/IUPAC Name / Description", "Function(s)"],
  description: ["Chem/IUPAC Name / Description", "Description", "Chem/IUPAC Name"],
};

function normalizeHeader(header: string): string {
  return header.trim().toLowerCase();
}

function findColumn(
  columns: string[],
  candidates: string[]
): string | undefined {
  const normalizedColumns = columns.map(normalizeHeader);
  for (const candidate of candidates) {
    const idx = normalizedColumns.indexOf(normalizeHeader(candidate));
    if (idx !== -1) return columns[idx];
  }
  return undefined;
}

async function main() {
  const filePath = process.argv[2] ?? "./data/cosing.csv";

  if (!existsSync(filePath)) {
    console.error(`CSV file not found: ${filePath}`);
    console.error("Download the CosIng export CSV and pass its path, e.g.:");
    console.error("  npm run import -- ./data/cosing.csv");
    process.exitCode = 1;
    return;
  }

  console.log(`Ensuring categories exist...`);
  const categoryBySlug = new Map<string, { id: string }>();
  for (const category of CATEGORIES) {
    const record = await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name, description: category.description },
      create: category,
    });
    categoryBySlug.set(category.slug, record);
  }

  console.log(`Reading ${filePath}...`);

  const parser = createReadStream(filePath).pipe(
    parse({
      columns: true,
      skip_empty_lines: true,
      relax_column_count: true,
      bom: true,
    })
  );

  let headerColumns: string[] | null = null;
  let inciCol: string | undefined;
  let casCol: string | undefined;
  let functionCol: string | undefined;
  let descriptionCol: string | undefined;

  let imported = 0;
  let skipped = 0;

  for await (const row of parser as AsyncIterable<Record<string, string>>) {
    if (!headerColumns) {
      headerColumns = Object.keys(row);
      inciCol = findColumn(headerColumns, HEADER_CANDIDATES.inciName);
      casCol = findColumn(headerColumns, HEADER_CANDIDATES.casNumber);
      functionCol = findColumn(headerColumns, HEADER_CANDIDATES.function);
      descriptionCol = findColumn(headerColumns, HEADER_CANDIDATES.description);

      if (!inciCol) {
        console.error(
          `Could not find an INCI name column. Found columns: ${headerColumns.join(", ")}`
        );
        process.exitCode = 1;
        return;
      }
      console.log(
        `Detected columns -> INCI name: "${inciCol}", CAS: "${casCol ?? "(none)"}", Function: "${functionCol ?? "(none)"}"`
      );
    }

    const inciName = row[inciCol!]?.trim();
    if (!inciName) {
      skipped++;
      continue;
    }

    const casNumber = casCol ? row[casCol]?.trim() || undefined : undefined;
    const functionField = functionCol ? row[functionCol]?.trim() : undefined;
    const rawDescription = descriptionCol ? row[descriptionCol]?.trim() : undefined;

    const categorySlug = categorySlugForFunction(functionField);
    const category = categoryBySlug.get(categorySlug);

    const description = [
      functionField ? `分類(CosIng Function): ${functionField}` : undefined,
      rawDescription && rawDescription !== inciName ? rawDescription : undefined,
    ]
      .filter(Boolean)
      .join("\n");

    await prisma.ingredient.upsert({
      where: { inciName },
      update: {
        name: inciName,
        casNumber,
        categoryId: category?.id,
        description: description || undefined,
        source: "CosIng",
      },
      create: {
        name: inciName,
        inciName,
        casNumber,
        categoryId: category?.id,
        description: description || undefined,
        source: "CosIng",
      },
    });

    imported++;
    if (imported % 200 === 0) {
      console.log(`  ...${imported} ingredients imported so far`);
    }
  }

  console.log(`Done. Imported/updated ${imported} ingredients, skipped ${skipped} rows without an INCI name.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
