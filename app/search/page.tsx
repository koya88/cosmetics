import { Suspense } from "react";
import { searchIngredients } from "@/lib/search";
import IngredientListItem from "@/components/IngredientListItem";
import SearchBox from "@/components/SearchBox";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}): Promise<Metadata> {
  return searchParams.then(({ q }) => ({
    title: q ? `「${q}」の検索結果 | 化粧品成分データベース` : "検索",
  }));
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const results = query ? await searchIngredients(query) : [];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 flex flex-col gap-6">
      <Suspense fallback={<div className="h-10 w-full sm:max-w-sm" />}>
        <SearchBox />
      </Suspense>

      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-900">検索結果</h1>
        {query ? (
          <p className="text-slate-500">
            「<span className="font-medium text-slate-700">{query}</span>
            」の検索結果: {results.length}件
          </p>
        ) : (
          <p className="text-slate-500">
            成分名またはINCI名を入力して検索してください。
          </p>
        )}
      </div>

      {query && results.length === 0 && (
        <p className="text-sm text-slate-500">
          該当する成分が見つかりませんでした。別のキーワードでお試しください。
        </p>
      )}

      <div className="flex flex-col gap-3">
        {results.map((ingredient) => (
          <IngredientListItem key={ingredient.id} ingredient={ingredient} />
        ))}
      </div>
    </div>
  );
}
