-- Structured content for the expanded ingredient detail page
-- (overview, how-it-works, merits, cautions, FAQ, etc). See
-- lib/ingredient-detail.ts for the JSON shape. Stored as SQLite TEXT;
-- Prisma serializes/deserializes it as JSON on the client.
ALTER TABLE "Ingredient" ADD COLUMN "detail" TEXT;
