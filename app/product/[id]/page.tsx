import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import SearchBox from "@/components/SearchBox";
import SectionHeading from "@/components/ingredient/SectionHeading";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

async function getProduct(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: {
      ingredients: {
        orderBy: { rank: "asc" },
        include: { ingredient: { include: { category: true } } },
      },
    },
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id } });
  return {
    title: product ? `${product.name} (${product.brand}) | 化粧品成分データベース` : "商品",
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 flex flex-col gap-6">
      <Suspense fallback={<div className="h-10 w-full sm:max-w-sm" />}>
        <SearchBox />
      </Suspense>

      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-emerald-700">
          トップ
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-600">{product.name}</span>
      </nav>

      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col gap-4">
        {product.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageUrl}
            alt={product.name}
            className="mx-auto max-h-64 w-auto rounded-lg object-contain"
          />
        )}

        <div>
          <p className="text-sm font-medium text-emerald-600">{product.brand}</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            {product.name}
          </h1>
        </div>

        {product.description && (
          <p className="leading-relaxed text-slate-700">{product.description}</p>
        )}

        <dl className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 text-sm">
          {product.priceRange && (
            <div>
              <dt className="font-medium text-slate-400">参考価格</dt>
              <dd className="mt-1 text-slate-700">{product.priceRange}</dd>
            </div>
          )}
          {product.retailer && (
            <div>
              <dt className="font-medium text-slate-400">掲載元</dt>
              <dd className="mt-1 text-slate-700">{product.retailer}</dd>
            </div>
          )}
        </dl>

        <a
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-700 px-5 py-3 text-sm font-medium text-white hover:bg-emerald-800"
        >
          商品ページで見る
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4"
          >
            <path
              fillRule="evenodd"
              d="M4.25 5.5a.75.75 0 0 0-.75.75v9c0 .414.336.75.75.75h9a.75.75 0 0 0 .75-.75v-4a.75.75 0 0 1 1.5 0v4A2.25 2.25 0 0 1 13.25 17.5h-9A2.25 2.25 0 0 1 2 15.25v-9A2.25 2.25 0 0 1 4.25 4h4a.75.75 0 0 1 0 1.5h-4Z"
              clipRule="evenodd"
            />
            <path
              fillRule="evenodd"
              d="M12.5 2a.75.75 0 0 1 .75-.75h4a.75.75 0 0 1 .75.75v4a.75.75 0 0 1-1.5 0V3.81l-6.72 6.72a.75.75 0 1 1-1.06-1.06L15.44 2.75h-2.19a.75.75 0 0 1-.75-.75Z"
              clipRule="evenodd"
            />
          </svg>
        </a>
        <p className="text-xs text-slate-400">
          外部サイト(公式サイト等)に移動します。価格・在庫・販売状況は変動するため、購入前に最新情報をご確認ください。当サイトはアフィリエイト・販売を行っていません。
        </p>
      </div>

      {product.ingredients.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionHeading icon="🧪">関連する成分</SectionHeading>
          <div className="flex flex-col gap-3">
            {product.ingredients.map(({ ingredient, concern, reason }) => (
              <Link
                key={ingredient.id}
                href={`/ingredient/${ingredient.id}`}
                className="flex flex-col gap-1 rounded-lg border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:bg-emerald-50/40"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-slate-800">{ingredient.name}</p>
                  {ingredient.category && (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                      {ingredient.category.name}
                    </span>
                  )}
                </div>
                <p className="text-xs text-emerald-600">{concern}</p>
                <p className="text-sm text-slate-600">{reason}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
