import { prisma } from "@/lib/prisma";
import type { Ingredient, Category } from "@/app/generated/prisma";

export type SearchResult = Ingredient & { category: Category | null };

/**
 * Escape a raw user query for safe use inside an FTS5 MATCH expression.
 * We wrap each token in double quotes and append `*` for prefix matching,
 * which gives forgiving "partial match" behaviour similar to LIKE '%term%'.
 */
function buildMatchQuery(query: string): string | null {
  const tokens = query
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => token.replace(/"/g, ""))
    .filter(Boolean);

  if (tokens.length === 0) return null;

  return tokens.map((token) => `"${token}"*`).join(" ");
}

/**
 * Full text search across ingredient name / INCI name / description using
 * the SQLite FTS5 virtual table `IngredientFts` (see prisma/migrations).
 * Falls back to a simple LIKE search if the FTS query fails to parse.
 */
export async function searchIngredients(query: string): Promise<SearchResult[]> {
  const matchQuery = buildMatchQuery(query);
  if (!matchQuery) return [];

  try {
    const rows = await prisma.$queryRawUnsafe<{ id: string }[]>(
      `
      SELECT i."id" as id
      FROM "IngredientFts" f
      JOIN "Ingredient" i ON i.rowid = f.rowid
      WHERE "IngredientFts" MATCH ?
      ORDER BY rank
      LIMIT 50
      `,
      matchQuery
    );

    const ids = rows.map((r) => r.id);
    if (ids.length === 0) return [];

    const ingredients = await prisma.ingredient.findMany({
      where: { id: { in: ids } },
      include: { category: true },
    });

    // Preserve the relevance order returned by FTS5.
    const order = new Map(ids.map((id, index) => [id, index]));
    return ingredients.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
  } catch (error) {
    console.error("FTS5 search failed, falling back to LIKE search:", error);
    return prisma.ingredient.findMany({
      where: {
        OR: [
          { name: { contains: query } },
          { inciName: { contains: query } },
        ],
      },
      include: { category: true },
      take: 50,
    });
  }
}
