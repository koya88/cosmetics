import Link from "next/link";
import type { IngredientProduct, Product } from "@/app/generated/prisma";

const MEDALS = ["🥇", "🥈", "🥉"];

export type RankedProduct = IngredientProduct & { product: Product };

function ProductThumbnail({ product }: { product: Product }) {
  if (product.imageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={product.imageUrl}
        alt={product.name}
        className="h-16 w-16 shrink-0 rounded-lg border border-slate-100 object-cover"
      />
    );
  }
  // No photo registered yet — a plain placeholder instead of a broken image.
  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-300">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-7 w-7"
        aria-hidden
      >
        <path d="M4 5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H4Zm0 2h16v7.59l-3.3-3.3a1 1 0 0 0-1.4 0L11 15.59l-2.3-2.3a1 1 0 0 0-1.4 0L4 16.59V7Zm4 3a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
      </svg>
    </div>
  );
}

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
          <div className="flex w-8 shrink-0 flex-col items-center justify-center text-2xl">
            {MEDALS[item.rank - 1] ?? `${item.rank}位`}
          </div>
          <ProductThumbnail product={item.product} />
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
