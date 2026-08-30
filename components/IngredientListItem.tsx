import Link from "next/link";

export type IngredientListItemData = {
  id: string;
  name: string;
  inciName: string;
  updatedAt: Date;
  category?: { name: string; slug: string } | null;
};

export default function IngredientListItem({
  ingredient,
}: {
  ingredient: IngredientListItemData;
}) {
  return (
    <Link
      href={`/ingredient/${ingredient.id}`}
      className="flex flex-col gap-1 rounded-lg border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:bg-emerald-50/40 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="font-medium text-slate-800">{ingredient.name}</p>
        <p className="text-sm text-slate-500">{ingredient.inciName}</p>
      </div>
      <div className="flex items-center gap-3 text-xs text-slate-400">
        {ingredient.category && (
          <span className="rounded-full bg-slate-100 px-2 py-1 text-slate-600">
            {ingredient.category.name}
          </span>
        )}
        <time dateTime={ingredient.updatedAt.toISOString()}>
          {ingredient.updatedAt.toLocaleDateString("ja-JP")}
        </time>
      </div>
    </Link>
  );
}
