import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import SearchBox from "@/components/SearchBox";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

async function getIngredient(id: string) {
  return prisma.ingredient.findUnique({
    where: { id },
    include: { category: true },
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const ingredient = await prisma.ingredient.findUnique({ where: { id } });
  return {
    title: ingredient
      ? `${ingredient.name} (${ingredient.inciName}) | 化粧品成分データベース`
      : "成分",
  };
}

export default async function IngredientPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ingredient = await getIngredient(id);

  if (!ingredient) {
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
        {ingredient.category && (
          <>
            <span className="mx-2">/</span>
            <Link
              href={`/category/${ingredient.category.slug}`}
              className="hover:text-emerald-700"
            >
              {ingredient.category.name}
            </Link>
          </>
        )}
        <span className="mx-2">/</span>
        <span className="text-slate-600">{ingredient.name}</span>
      </nav>

      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {ingredient.category && (
              <Link
                href={`/category/${ingredient.category.slug}`}
                className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-100"
              >
                {ingredient.category.name}
              </Link>
            )}
          </div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {ingredient.name}
          </h1>
          <p className="text-slate-500">INCI名: {ingredient.inciName}</p>
        </div>

        <dl className="grid grid-cols-1 gap-4 border-y border-slate-100 py-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-medium text-slate-400">CAS番号</dt>
            <dd className="mt-1 text-slate-700">
              {ingredient.casNumber ?? "情報なし"}
            </dd>
          </div>
          <div>
            <dt className="font-medium text-slate-400">更新日</dt>
            <dd className="mt-1 text-slate-700">
              {ingredient.updatedAt.toLocaleDateString("ja-JP")}
            </dd>
          </div>
          {ingredient.source && (
            <div>
              <dt className="font-medium text-slate-400">データ出典</dt>
              <dd className="mt-1 text-slate-700">{ingredient.source}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-slate-800">
            効果・説明
          </h2>
          <p className="whitespace-pre-line leading-relaxed text-slate-700">
            {ingredient.description || "情報がありません。"}
          </p>
        </div>

        <div className="flex flex-col gap-2 rounded-lg bg-amber-50 p-4">
          <h2 className="text-lg font-semibold text-amber-900">
            安全性情報
          </h2>
          <p className="whitespace-pre-line leading-relaxed text-amber-900/90">
            {ingredient.safetyInfo || "情報がありません。"}
          </p>
        </div>

        <p className="text-xs text-slate-400">
          ※ 掲載情報は一般的な公的データベース等をもとにした参考情報であり、個別の製品における効果・安全性を保証するものではありません。ご使用の際は製品表示や医師・専門家の指示に従ってください。
        </p>
      </div>
    </div>
  );
}
