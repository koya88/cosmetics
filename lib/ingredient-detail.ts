import type { Prisma } from "@/app/generated/prisma";

/**
 * Structured content that powers the expanded ingredient detail page
 * (overview, how it works, merits/cautions, FAQ, etc). Stored as a single
 * JSON column (`Ingredient.detail`) rather than one column per field,
 * since most of it is prose/lists authored by hand in prisma/seed.ts
 * and doesn't need to be queried or filtered on individually.
 *
 * Every field is optional: ingredients imported from a CosIng CSV have
 * no `detail` at all, and the page falls back to a simpler layout using
 * just `description` / `safetyInfo` in that case.
 */
export type SkinTypeFit = {
  skinType: string;
  fit: "good" | "neutral" | "caution";
  note?: string;
};

export type RelatedIngredientDiff = {
  /** Ingredient display name as it should appear in the comparison table. */
  name: string;
  difference: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type RecommendedProduct = {
  /** 1〜3位 */
  rank: number;
  /** 製品名(このプロジェクト用の架空のサンプル名。実在の商品ではありません) */
  productName: string;
  /** ブランド名(同上、架空のサンプル) */
  brand?: string;
  /** どんな悩みに向くか(検索した成分に関連するユーザーの課題) */
  concern: string;
  /** おすすめする理由 */
  reason: string;
};

export type IngredientDetail = {
  /** 概要: 1〜2文の要約 */
  overview?: string;
  /** どのような成分なのか */
  whatItIs?: string;
  /** 主な役割・効果 */
  mainEffects?: string[];
  /** 化粧品の中でどのように働くのか(文章での解説) */
  howItWorks?: string;
  /** 図解用: 成分が肌に作用する仕組みをステップで表したもの */
  howItWorksSteps?: string[];
  /** どんな化粧品に使用されるのか(代表的な製品カテゴリ) */
  usedInProducts?: string[];
  /** メリット */
  merits?: string[];
  /** 注意点・デメリット */
  cautions?: string[];
  /** こんな人におすすめ */
  recommendedFor?: string[];
  /** 肌質との相性 */
  skinTypeFit?: SkinTypeFit[];
  /** 類似成分・関連成分との違い */
  relatedIngredients?: RelatedIngredientDiff[];
  /** よくある質問 */
  faq?: FaqItem[];
  /** この成分でアプローチできる悩みにおすすめの化粧品(上位3件) */
  recommendedProducts?: RecommendedProduct[];
  /** まとめ */
  summary?: string;
};

/**
 * Safely reads Ingredient.detail (a Prisma.JsonValue) as an
 * IngredientDetail. The data is only ever written by our own seed/import
 * scripts, so this is a light shape-check rather than full validation.
 */
export function parseIngredientDetail(
  value: Prisma.JsonValue | null | undefined
): IngredientDetail | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }
  return value as IngredientDetail;
}
