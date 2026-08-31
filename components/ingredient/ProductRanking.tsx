import type { RecommendedProduct } from "@/lib/ingredient-detail";

const MEDALS = ["🥇", "🥈", "🥉"];

/**
 * "この成分の悩みにおすすめの化粧品 TOP3" ranking list.
 *
 * IMPORTANT: product/brand names here are illustrative sample content
 * written for this project (see prisma/sample-ingredients.ts), not real
 * products. This is called out both in code and in the on-page
 * disclaimer below so the ranking is never mistaken for a real,
 * researched product comparison.
 */
export default function ProductRanking({ items }: { items: RecommendedProduct[] }) {
  if (items.length === 0) return null;
  const sorted = [...items].sort((a, b) => a.rank - b.rank);

  return (
    <div className="flex flex-col gap-3">
      {sorted.map((product) => (
        <div
          key={product.rank}
          className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4"
        >
          <div className="flex w-12 shrink-0 flex-col items-center justify-center text-2xl">
            {MEDALS[product.rank - 1] ?? `${product.rank}位`}
          </div>
          <div className="flex flex-1 flex-col gap-1">
            <p className="text-xs font-medium text-emerald-600">{product.concern}</p>
            <p className="font-semibold text-slate-900">
              {product.brand && (
                <span className="text-slate-400">{product.brand} / </span>
              )}
              {product.productName}
            </p>
            <p className="text-sm leading-relaxed text-slate-600">{product.reason}</p>
          </div>
        </div>
      ))}
      <p className="text-xs text-slate-400">
        ※
        商品名・ブランド名はこのサイト用に作成したサンプルであり、実在する製品の売上・評価データに基づくランキングではありません。成分の特徴をもとにした製品タイプの例としてご参考ください。
      </p>
    </div>
  );
}
