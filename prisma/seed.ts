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
import { PRODUCT_LINKS } from "./seed-products";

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

  console.log("Seeding recommended products...");
  for (const link of PRODUCT_LINKS) {
    const ingredient = await prisma.ingredient.findUnique({
      where: { inciName: link.ingredientInciName },
    });
    if (!ingredient) {
      console.warn(
        `  skip: no ingredient with inciName "${link.ingredientInciName}" (rank ${link.rank})`
      );
      continue;
    }

    // Products are de-duplicated by URL: the same real product can be
    // linked from more than one ingredient (see prisma/seed-products.ts).
    const product = await prisma.product.upsert({
      where: { url: link.product.url },
      update: link.product,
      create: link.product,
    });

    await prisma.ingredientProduct.upsert({
      where: {
        ingredientId_rank: { ingredientId: ingredient.id, rank: link.rank },
      },
      update: {
        productId: product.id,
        concern: link.concern,
        reason: link.reason,
      },
      create: {
        ingredientId: ingredient.id,
        productId: product.id,
        rank: link.rank,
        concern: link.concern,
        reason: link.reason,
      },
    });
  }

  console.log(
    `Done. Seeded ${CATEGORIES.length} categories, ${SAMPLE_INGREDIENTS.length} ingredients, and ${PRODUCT_LINKS.length} product recommendations.`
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
