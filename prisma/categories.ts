// Shared category definitions used by both the sample-data seed script and
// the CosIng CSV importer, so the two always agree on slugs/names.

export type CategoryDef = {
  slug: string;
  name: string;
  description: string;
};

export const CATEGORIES: CategoryDef[] = [
  {
    slug: "moisturizing",
    name: "保湿成分",
    description: "肌の水分を保持し、乾燥から守る働きを持つ成分です。",
  },
  {
    slug: "whitening",
    name: "美白成分",
    description: "メラニンの生成を抑え、シミ・そばかすを予防する働きを持つ成分です。",
  },
  {
    slug: "anti-inflammatory",
    name: "抗炎症成分",
    description: "肌荒れや炎症を鎮め、刺激から肌を守る働きを持つ成分です。",
  },
  {
    slug: "antioxidant",
    name: "抗酸化成分",
    description: "活性酸素の働きを抑え、肌の老化を防ぐ働きを持つ成分です。",
  },
  {
    slug: "preservative",
    name: "防腐剤",
    description: "製品中での微生物の繁殖を防ぎ、品質を保つための成分です。",
  },
  {
    slug: "surfactant",
    name: "界面活性剤",
    description: "洗浄・乳化・可溶化などの働きを持ち、多くの化粧品に配合される成分です。",
  },
  {
    slug: "other",
    name: "その他成分",
    description: "上記のいずれにも分類されない、その他の化粧品成分です。",
  },
];

/**
 * CosIng's "Function" column uses fixed English keywords (e.g.
 * "SKIN CONDITIONING", "ANTIOXIDANT", "PRESERVATIVE"). This maps the most
 * common ones to our category slugs. Anything unmatched falls back to
 * the "other" category.
 */
export const FUNCTION_TO_CATEGORY_SLUG: Record<string, string> = {
  "SKIN CONDITIONING": "moisturizing",
  "HUMECTANT": "moisturizing",
  "EMOLLIENT": "moisturizing",
  "SKIN CONDITIONING - HUMECTANT": "moisturizing",
  "SKIN CONDITIONING - EMOLLIENT": "moisturizing",
  "SKIN LIGHTENING": "whitening",
  "SKIN LIGHTENING AGENT": "whitening",
  "ANTI-INFLAMMATORY AGENT": "anti-inflammatory",
  "SOOTHING": "anti-inflammatory",
  "ANTIOXIDANT": "antioxidant",
  "PRESERVATIVE": "preservative",
  "SURFACTANT": "surfactant",
  "SURFACTANT - CLEANSING": "surfactant",
  "SURFACTANT - EMULSIFYING": "surfactant",
  "SURFACTANT - FOAM BOOSTING": "surfactant",
};

export function categorySlugForFunction(functionField: string | undefined): string {
  if (!functionField) return "other";
  const first = functionField
    .split(/[,;]/)[0]
    ?.trim()
    .toUpperCase();
  if (first && FUNCTION_TO_CATEGORY_SLUG[first]) {
    return FUNCTION_TO_CATEGORY_SLUG[first];
  }
  return "other";
}
