import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseIngredientDetail } from "@/lib/ingredient-detail";
import SearchBox from "@/components/SearchBox";
import SectionHeading from "@/components/ingredient/SectionHeading";
import Chips from "@/components/ingredient/Chips";
import StepFlowDiagram from "@/components/ingredient/StepFlowDiagram";
import RelationDiagram from "@/components/ingredient/RelationDiagram";
import PointCard from "@/components/ingredient/PointCard";
import SkinTypeGrid from "@/components/ingredient/SkinTypeGrid";
import ComparisonTable from "@/components/ingredient/ComparisonTable";
import FaqAccordion from "@/components/ingredient/FaqAccordion";
import ProductRanking from "@/components/ingredient/ProductRanking";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

async function getIngredient(id: string) {
  return prisma.ingredient.findUnique({
    where: { id },
    include: {
      category: true,
      recommendedProducts: {
        orderBy: { rank: "asc" },
        include: { product: true },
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
  const [ingredient, allIngredients] = await Promise.all([
    getIngredient(id),
    prisma.ingredient.findMany({ select: { id: true, name: true } }),
  ]);

  if (!ingredient) {
    notFound();
  }

  const detail = parseIngredientDetail(ingredient.detail);
  const idByName = new Map(allIngredients.map((i) => [i.name, i.id]));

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

      {/* Hero */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col gap-4">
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
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {ingredient.name}
          </h1>
          <p className="mt-1 text-slate-500">INCI名: {ingredient.inciName}</p>
        </div>

        <dl className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="font-medium text-slate-400">CAS番号</dt>
            <dd className="mt-1 text-slate-700">{ingredient.casNumber ?? "情報なし"}</dd>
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
      </div>

      {!detail && (
        <p className="rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-500">
          この成分の詳しい解説(仕組み・メリット・FAQなど)は現在準備中です。以下は基本情報です。
        </p>
      )}

      {/* 概要 */}
      {detail?.overview && (
        <section className="flex flex-col gap-3">
          <SectionHeading icon="🔍">概要</SectionHeading>
          <p className="leading-relaxed text-slate-700">{detail.overview}</p>
        </section>
      )}

      {/* 図解: 成分 → 化粧品 → 肌への作用 */}
      {detail && (
        <section className="flex flex-col gap-3">
          <SectionHeading icon="🗺️">
            図解:「成分 → 化粧品 → 肌」の関係
          </SectionHeading>
          <RelationDiagram
            ingredientName={ingredient.name}
            inciName={ingredient.inciName}
            products={detail.usedInProducts ?? []}
            categoryName={ingredient.category?.name}
            effect={detail.mainEffects?.[0]}
          />
        </section>
      )}

      {/* どのような成分なのか */}
      {detail?.whatItIs && (
        <section className="flex flex-col gap-3">
          <SectionHeading icon="🧪">どのような成分なのか</SectionHeading>
          <p className="leading-relaxed text-slate-700">{detail.whatItIs}</p>
        </section>
      )}

      {/* 主な役割・効果 */}
      {detail?.mainEffects && detail.mainEffects.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionHeading icon="⭐">主な役割・効果</SectionHeading>
          <Chips items={detail.mainEffects} />
        </section>
      )}

      {/* 化粧品の中でどのように働くのか + 図解(ステップ) */}
      {(detail?.howItWorks || (detail?.howItWorksSteps?.length ?? 0) > 0) && (
        <section className="flex flex-col gap-4">
          <SectionHeading icon="⚙️">化粧品の中でどのように働くのか</SectionHeading>
          {detail?.howItWorks && (
            <p className="leading-relaxed text-slate-700">{detail.howItWorks}</p>
          )}
          {detail?.howItWorksSteps && detail.howItWorksSteps.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
                図解: 成分が肌に作用する仕組み
              </p>
              <StepFlowDiagram steps={detail.howItWorksSteps} />
            </div>
          )}
        </section>
      )}

      {/* どんな化粧品に使用されるのか */}
      {detail?.usedInProducts && detail.usedInProducts.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionHeading icon="🧴">
            どんな化粧品に使用されるのか
          </SectionHeading>
          <p className="text-sm text-slate-500">代表的な製品カテゴリ</p>
          <Chips items={detail.usedInProducts} />
        </section>
      )}

      {/* メリット / 注意点 / おすすめ */}
      {((detail?.merits?.length ?? 0) > 0 ||
        (detail?.cautions?.length ?? 0) > 0 ||
        (detail?.recommendedFor?.length ?? 0) > 0) && (
        <section className="flex flex-col gap-3">
          <SectionHeading icon="⚖️">メリットと注意点</SectionHeading>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {detail?.merits && (
              <PointCard tone="point" title="メリット" items={detail.merits} />
            )}
            {detail?.cautions && (
              <PointCard tone="caution" title="注意点・デメリット" items={detail.cautions} />
            )}
          </div>
          {detail?.recommendedFor && detail.recommendedFor.length > 0 && (
            <PointCard tone="recommend" title="こんな人におすすめ" items={detail.recommendedFor} />
          )}
        </section>
      )}

      {/* 安全性情報(公的な注意書き) */}
      {ingredient.safetyInfo && (
        <section className="flex flex-col gap-2 rounded-lg bg-amber-50 p-4">
          <h2 className="text-lg font-semibold text-amber-900">安全性情報</h2>
          <p className="whitespace-pre-line leading-relaxed text-amber-900/90">
            {ingredient.safetyInfo}
          </p>
        </section>
      )}

      {/* 肌質との相性 */}
      {detail?.skinTypeFit && detail.skinTypeFit.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionHeading icon="💧">肌質との相性</SectionHeading>
          <SkinTypeGrid items={detail.skinTypeFit} />
          <p className="text-xs text-slate-400">
            ◎ 相性がよい　○ 相性は普通　△ 使用感に注意
          </p>
        </section>
      )}

      {/* 類似成分・関連成分との違い */}
      {detail?.relatedIngredients && detail.relatedIngredients.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionHeading icon="🔄">類似成分・関連成分との違い</SectionHeading>
          <ComparisonTable items={detail.relatedIngredients} idByName={idByName} />
        </section>
      )}

      {/* FAQ */}
      {detail?.faq && detail.faq.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionHeading icon="❓">よくある質問</SectionHeading>
          <FaqAccordion items={detail.faq} />
        </section>
      )}

      {/* まとめ */}
      {detail?.summary && (
        <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
          <SectionHeading icon="📝">まとめ</SectionHeading>
          <p className="mt-2 leading-relaxed text-emerald-900">{detail.summary}</p>
        </section>
      )}

      {/* おすすめの化粧品 TOP3(ページの最後に配置) */}
      {ingredient.recommendedProducts.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionHeading icon="🏆">
            「{ingredient.name}」の悩みにおすすめの化粧品 TOP3
          </SectionHeading>
          <ProductRanking items={ingredient.recommendedProducts} />
        </section>
      )}

      {/* description フォールバック(detail が無い成分向け) */}
      {!detail && ingredient.description && (
        <section className="flex flex-col gap-2">
          <SectionHeading icon="📄">効果・説明</SectionHeading>
          <p className="whitespace-pre-line leading-relaxed text-slate-700">
            {ingredient.description}
          </p>
        </section>
      )}

      <p className="text-xs text-slate-400">
        ※ 掲載情報は一般的な公的データベース等をもとにした参考情報であり、個別の製品における効果・安全性を保証するものではありません。ご使用の際は製品表示や医師・専門家の指示に従ってください。
      </p>
    </div>
  );
}
