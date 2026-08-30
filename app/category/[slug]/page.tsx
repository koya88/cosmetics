import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import IngredientListItem from "@/components/IngredientListItem";
import SearchBox from "@/components/SearchBox";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

async function getCategory(slug: string) {
  return prisma.category.findUnique({
    where: { slug },
    include: {
      ingredients: {
        orderBy: { name: "asc" },
        include: { category: true },
      },
    },
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await prisma.category.findUnique({ where: { slug } });
  return {
    title: category ? `${category.name} | 化粧品成分データベース` : "カテゴリ",
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getCategory(slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 flex flex-col gap-6">
      <Suspense fallback={<div className="h-10 w-full sm:max-w-sm" />}>
        <SearchBox />
      </Suspense>

      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-emerald-700">
          トップ
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-600">{category.name}</span>
      </nav>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-slate-900">{category.name}</h1>
        {category.description && (
          <p className="text-slate-600">{category.description}</p>
        )}
        <p className="text-sm text-slate-400">
          {category.ingredients.length}件の成分
        </p>
      </div>

      {category.ingredients.length === 0 ? (
        <p className="text-sm text-slate-500">
          このカテゴリにはまだ成分が登録されていません。
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {category.ingredients.map((ingredient) => (
            <IngredientListItem key={ingredient.id} ingredient={ingredient} />
          ))}
        </div>
      )}
    </div>
  );
}
