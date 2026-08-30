import { prisma } from "@/lib/prisma";
import CategoryCard from "@/components/CategoryCard";
import IngredientListItem from "@/components/IngredientListItem";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [categories, latestIngredients] = await Promise.all([
    prisma.category.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { ingredients: true } } },
    }),
    prisma.ingredient.findMany({
      orderBy: { updatedAt: "desc" },
      take: 8,
      include: { category: true },
    }),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 flex flex-col gap-14">
      <section className="text-center flex flex-col items-center gap-4 py-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          化粧品成分データベース
        </h1>
        <p className="max-w-2xl text-slate-600">
          化粧品に配合される成分の名称・INCI名・カテゴリ・効果や安全性に関する情報を検索できるデータベースサイトです。
          成分名で検索するか、カテゴリから気になる成分を探してみてください。
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-semibold text-slate-800">
            カテゴリから探す
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              slug={category.slug}
              name={category.name}
              description={category.description}
              count={category._count.ingredients}
            />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-semibold text-slate-800">
            新着・更新された成分
          </h2>
        </div>
        {latestIngredients.length === 0 ? (
          <p className="text-sm text-slate-500">
            まだ成分が登録されていません。
            <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5">
              npm run seed
            </code>
            を実行してサンプルデータを投入してください。
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {latestIngredients.map((ingredient) => (
              <IngredientListItem key={ingredient.id} ingredient={ingredient} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
