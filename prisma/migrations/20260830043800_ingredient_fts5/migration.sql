-- Full text search index for Ingredient using SQLite FTS5.
-- Kept in sync with the Ingredient table via triggers so that any
-- insert/update/delete made through Prisma is reflected automatically.

CREATE VIRTUAL TABLE IF NOT EXISTS "IngredientFts" USING fts5(
  name,
  inciName,
  description,
  content='Ingredient',
  content_rowid='rowid'
);

-- Populate the index with any rows that already exist.
INSERT INTO "IngredientFts"(rowid, name, inciName, description)
SELECT rowid, name, inciName, description FROM "Ingredient";

CREATE TRIGGER IF NOT EXISTS "Ingredient_ai" AFTER INSERT ON "Ingredient" BEGIN
  INSERT INTO "IngredientFts"(rowid, name, inciName, description)
  VALUES (new.rowid, new.name, new.inciName, new.description);
END;

CREATE TRIGGER IF NOT EXISTS "Ingredient_ad" AFTER DELETE ON "Ingredient" BEGIN
  INSERT INTO "IngredientFts"("IngredientFts", rowid, name, inciName, description)
  VALUES ('delete', old.rowid, old.name, old.inciName, old.description);
END;

CREATE TRIGGER IF NOT EXISTS "Ingredient_au" AFTER UPDATE ON "Ingredient" BEGIN
  INSERT INTO "IngredientFts"("IngredientFts", rowid, name, inciName, description)
  VALUES ('delete', old.rowid, old.name, old.inciName, old.description);
  INSERT INTO "IngredientFts"(rowid, name, inciName, description)
  VALUES (new.rowid, new.name, new.inciName, new.description);
END;
