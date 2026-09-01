import Link from "next/link";
import type { IngredientProduct, Product } from "@/app/generated/prisma";

const MEDALS = ["🥇", "🥈", "🥉"];

export type RankedProduct = IngredientProduct & { product: Product };

/**
 * "この成分の悩みにおすすめの化粧品 TOP3" ranking list. Each entry links
 * to this site's own /product/[id] page, which in turn links out to the
 * real product's official page (see Product.url).
 */
export default function ProductRanking({ items }: { items: RankedProduct[] }) {
  if (items.length === 0) return null;
  const sorted = [...items].sort((a, b) => a.rank - b.rank);

  return (
    <div className="flex flex-col gap-3">
      {sorted.map((item) => (
        <Link
          key={item.id}
          href={`/product/${item.product.id}`}
          className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:bg-emerald-50/40"
        >
          <div className="flex w-12 shrink-0 flex-col items-center justify-center text-2xl">
            {MEDALS[item.rank - 1] ?? `${item.rank}位`}
          </div>
          <div className="flex flex-1 flex-col gap-1">
            <p className="text-xs font-medium text-emerald-600">{item.concern}</p>
            <p className="font-semibold text-slate-900">
              <span className="text-slate-400">{item.product.brand} / </span>
              {item.product.name}
            </p>
            <p className="text-sm leading-relaxed text-slate-600">{item.reason}</p>
          </div>
        </Link>
      ))}
      <p className="text-xs text-slate-400">
        ※
        実在する商品の紹介です。価格・販売状況は変動するため、購入前に商品ページで最新情報をご確認ください(当サイトはアフィリエイト・販売を行っていません)。
      </p>
    </div>
  );
}
