/**
 * Sample data seed script.
 *
 * Populates the database with a handful of well-known cosmetic
 * ingredients so the site can be browsed and searched without needing to
 * download a CosIng CSV first. The content (including the expanded
 * detail sections) lives in prisma/sample-ingredients.ts and is written
 * for this project — not copied from any third-party site.
 *
 * Run with: npm run seed
 */
import { PrismaClient, Prisma } from "../app/generated/prisma";
import { CATEGORIES } from "./categories";
import { SAMPLE_INGREDIENTS } from "./sample-ingredients";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding categories...");
  for (const category of CATEGORIES) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name, description: category.description },
      create: category,
    });
  }

  console.log("Seeding sample ingredients...");
  for (const item of SAMPLE_INGREDIENTS) {
    const category = await prisma.category.findUnique({
      where: { slug: item.categorySlug },
    });

    const detail = item.detail as unknown as Prisma.InputJsonValue;

    await prisma.ingredient.upsert({
      where: { inciName: item.inciName },
      update: {
        name: item.name,
        casNumber: item.casNumber,
        categoryId: category?.id,
        description: item.description,
        safetyInfo: item.safetyInfo,
        detail,
        source: "サンプルデータ",
      },
      create: {
        name: item.name,
        inciName: item.inciName,
        casNumber: item.casNumber,
        categoryId: category?.id,
        description: item.description,
        safetyInfo: item.safetyInfo,
        detail,
        source: "サンプルデータ",
      },
    });
  }

  console.log(
    `Done. Seeded ${CATEGORIES.length} categories and ${SAMPLE_INGREDIENTS.length} ingredients.`
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
