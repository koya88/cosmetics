/**
 * "この成分の悩みにおすすめの化粧品 TOP3" data — real, currently sold
 * Japanese cosmetic products, researched via web search (brand, product
 * name, and a link to the brand's own official product page wherever
 * one exists). Unlike the ingredient content in sample-ingredients.ts,
 * these are NOT written by us — they're real products, so verify
 * current price/availability on the linked page before relying on it.
 *
 * A product can legitimately appear for more than one ingredient (e.g.
 * a vitamin-C serum that also contains vitamin E and an anti-inflammatory
 * — that's realistic, not a data error). Products are de-duplicated by
 * `url` when seeded (see prisma/seed.ts), so the same product entry can
 * be reused across ingredients without creating duplicate rows.
 *
 * This site is not an affiliate and does not sell these products —
 * links point to each brand's own official page.
 */

export type ProductLink = {
  ingredientInciName: string;
  rank: number;
  concern: string;
  reason: string;
  product: {
    name: string;
    brand: string;
    url: string;
    retailer: string;
    description: string;
    priceRange?: string;
  };
};

// Reused across a few ingredients since it genuinely contains all of
// them (ロート製薬 メラノCC 薬用しみ集中対策美容液 の有効成分: アスコルビン酸/
// トコフェロール酢酸エステル/グリチルリチン酸ジカリウム/イソプロピルメチルフェノール)。
const melanoCcEssence: ProductLink["product"] = {
  name: "メラノCC 薬用しみ集中対策 美容液",
  brand: "ロート製薬",
  url: "https://www.shop.rohto.co.jp/category/skincare/melanocc/169658.html",
  retailer: "ロート製薬オンライン(公式)",
  description:
    "活性型ビタミンC・ビタミンE誘導体・グリチルリチン酸ジカリウムを配合した医薬部外品の美容液。しみ・そばかす予防とニキビ対策を兼ねる定番アイテムです。",
};

const curelLotion: ProductLink["product"] = {
  name: "キュレル 潤浸保湿 化粧水 III とてもしっとり",
  brand: "花王",
  url: "https://www.kao-kirei.com/ja/item/kbb/curel/4901301236180/",
  retailer: "My Kao Mall(花王公式通販)",
  description:
    "有効成分アラントインとセラミド機能成分を配合した、乾燥性敏感肌向けの化粧水。無香料・無着色・アルコールフリー。",
};

export const PRODUCT_LINKS: ProductLink[] = [
  // グリセリン
  {
    ingredientInciName: "GLYCERIN",
    rank: 1,
    concern: "乾燥によるつっぱり感が気になる人に",
    reason: "グリセリン・セラミド・ヒアルロン酸を配合した高保湿タイプで、乾燥が気になる肌のうるおいケアに。",
    product: {
      name: "敏感肌用化粧水 高保湿",
      brand: "無印良品",
      url: "https://www.muji.com/jp/ja/store/cmdty/detail/4550583434991",
      retailer: "無印良品 公式サイト",
      description:
        "天然由来成分にこだわった敏感肌用化粧水シリーズの高保湿タイプ。グリセリンに加えセラミドや5種のアミノ酸を配合しています。",
    },
  },
  {
    ingredientInciName: "GLYCERIN",
    rank: 2,
    concern: "さっぱりからしっとりまで肌に合わせて選びたい人に",
    reason: "同シリーズのしっとりタイプで、グリセリンによる保湿を大容量で続けやすいアイテムです。",
    product: {
      name: "化粧水・敏感肌用・しっとりタイプ(大容量)",
      brand: "無印良品",
      url: "https://www.muji.com/jp/ja/store/cmdty/detail/4548076448334",
      retailer: "無印良品 公式サイト",
      description: "岩手県釜石の天然水をベースにした敏感肌用化粧水。グリセリンなどの保湿成分を配合しています。",
    },
  },
  {
    ingredientInciName: "GLYCERIN",
    rank: 3,
    concern: "保湿と肌荒れケアを同時にしたい人に",
    reason: "グリセリンに加えてアラントインなどの有効成分も配合されており、乾燥しやすい季節のケアに向いています。",
    product: curelLotion,
  },

  // ヒアルロン酸Na
  {
    ingredientInciName: "SODIUM HYALURONATE",
    rank: 1,
    concern: "うるおい不足によるハリの無さが気になる人に",
    reason: "4種のヒアルロン酸を配合したヒアルロン酸特化の化粧水で、シンプルな保湿ケアの定番です。",
    product: {
      name: "肌ラボ 極潤ヒアルロン液",
      brand: "ロート製薬",
      url: "https://www.shop.rohto.co.jp/category/skincare/hadalabo/gokujyun/155712.html",
      retailer: "ロート製薬オンライン(公式)",
      description:
        "4種のヒアルロン酸(うるおい成分)を配合した化粧水。弱酸性・無香料・無着色・オイルフリー・アルコールフリー・パラベンフリー。",
      priceRange: "1,000円前後",
    },
  },
  {
    ingredientInciName: "SODIUM HYALURONATE",
    rank: 2,
    concern: "しっかりうるおいを補いたい人に",
    reason: "8種のヒアルロン酸を配合した上位ラインで、より高い保湿力を求める人向けです。",
    product: {
      name: "肌ラボ 極潤プレミアムヒアルロン液",
      brand: "ロート製薬",
      url: "https://www.shop.rohto.co.jp/category/skincare/hadalabo/gokujyun-premium/167012.html",
      retailer: "ロート製薬オンライン(公式)",
      description: "8種類のヒアルロン酸を配合した高保湿化粧水。極潤シリーズの上位ラインです。",
      priceRange: "1,300円前後",
    },
  },

  // セラミドNP
  {
    ingredientInciName: "CERAMIDE NP",
    rank: 1,
    concern: "肌がゆらぎやすく乾燥性敏感肌の人に",
    reason: "天然由来成分100%で、セラミドと5種のアミノ酸を配合した低刺激設計のクリームです。",
    product: {
      name: "敏感肌用クリーム",
      brand: "無印良品",
      url: "https://www.muji.com/jp/ja/store/cmdty/detail/4550584935381",
      retailer: "無印良品 公式サイト",
      description:
        "天然由来成分100%にこだわった敏感肌用クリーム。セラミドや5種のアミノ酸、3種の植物エキスを配合しています。",
    },
  },
  {
    ingredientInciName: "CERAMIDE NP",
    rank: 2,
    concern: "乾燥性敏感肌をクリームでしっかりケアしたい人に",
    reason: "セラミド機能成分を配合した花王のロングセラーライン。無香料・無着色設計です。",
    product: {
      name: "キュレル 潤浸保湿 フェイスクリーム",
      brand: "花王",
      url: "https://www.kao-kirei.com/ja/item/kbb/curel/4901301236210/",
      retailer: "My Kao Mall(花王公式通販)",
      description: "セラミド機能成分を配合した乾燥性敏感肌向けのフェイスクリーム。",
    },
  },
  {
    ingredientInciName: "CERAMIDE NP",
    rank: 3,
    concern: "べたつかずセラミドケアをしたい人に",
    reason: "クリームよりも軽い使用感の乳液タイプで、日常使いしやすいセラミドケア製品です。",
    product: {
      name: "キュレル 潤浸保湿 乳液",
      brand: "花王",
      url: "https://www.kao-kirei.com/ja/item/kbb/curel/4901301236173/",
      retailer: "My Kao Mall(花王公式通販)",
      description: "セラミド機能成分を配合した乾燥性敏感肌向けの乳液。",
    },
  },

  // ナイアシンアミド
  {
    ingredientInciName: "NIACINAMIDE",
    rank: 1,
    concern: "シワ・シミ・肌あれをまとめてケアしたい人に",
    reason: "ナイアシンアミドを5%配合し、シワ改善・シミ予防・抗肌あれの3効能が認められた医薬部外品です。",
    product: {
      name: "ちふれ 薬用リンクル美容液",
      brand: "ちふれ化粧品",
      url: "https://onlineshop.chifure-group.jp/shop/g/g2967/",
      retailer: "My CHIFURE Online(公式)",
      description: "ナイアシンアミド5%配合の薬用美容液。シワ改善・シミ予防・抗肌あれの効能が認められています。",
      priceRange: "3,080円",
    },
  },
  {
    ingredientInciName: "NIACINAMIDE",
    rank: 2,
    concern: "高濃度のナイアシンアミドを試したい人に",
    reason: "ナイアシンアミドを10%配合した化粧水で、乾燥・ごわつき・くすみが気になる年齢肌向けです。",
    product: {
      name: "メディショット NA10 リンクル濃化粧水",
      brand: "明色化粧品",
      url: "https://www.meishoku.co.jp/product/medishot/335",
      retailer: "明色化粧品 公式サイト",
      description: "ナイアシンアミドを10%配合した高濃度美容シリーズの化粧水。",
    },
  },
  {
    ingredientInciName: "NIACINAMIDE",
    rank: 3,
    concern: "美容液でしっかりケアしたい人に",
    reason: "ナイアシンアミドをさらに高濃度で配合した美容液タイプです。",
    product: {
      name: "メディショット NA15 リンクル濃美容液",
      brand: "明色化粧品",
      url: "https://www.meishoku.co.jp/product/medishot/176",
      retailer: "明色化粧品 公式サイト",
      description: "ナイアシンアミドを高濃度配合した美容液。年齢肌のシワ・くすみ対策ラインです。",
    },
  },

  // アルブチン
  {
    ingredientInciName: "ARBUTIN",
    rank: 1,
    concern: "さっぱりした使用感で美白ケアしたい人に",
    reason: "ビタミンC誘導体とアルブチンの2つの美白有効成分を配合した医薬部外品化粧水です。",
    product: {
      name: "美白化粧水 VC&AR さっぱりタイプ",
      brand: "ちふれ化粧品",
      url: "https://www.chifure.co.jp/products/skinlotion/2975",
      retailer: "ちふれ 公式サイト",
      description: "ビタミンC誘導体とアルブチンを配合した医薬部外品の美白化粧水(さっぱりタイプ)。",
    },
  },
  {
    ingredientInciName: "ARBUTIN",
    rank: 2,
    concern: "乾燥する時期に美白ケアもしたい人に",
    reason: "同じ美白有効成分をしっとりタイプで配合。乾燥が気になる季節にも使いやすい処方です。",
    product: {
      name: "美白化粧水 VC&AR しっとりタイプ",
      brand: "ちふれ化粧品",
      url: "https://www.chifure.co.jp/products/skinlotion/2977",
      retailer: "ちふれ 公式サイト",
      description: "ビタミンC誘導体とアルブチンを配合した医薬部外品の美白化粧水(しっとりタイプ)。",
    },
  },
  {
    ingredientInciName: "ARBUTIN",
    rank: 3,
    concern: "美容液で集中的に美白ケアしたい人に",
    reason: "化粧水と同じ美白有効成分を美容液タイプで配合。気になる部分への重ねづけにも使いやすい設計です。",
    product: {
      name: "美白美容液 VC&AR",
      brand: "ちふれ化粧品",
      url: "https://www.chifure.co.jp/products/essence/2981",
      retailer: "ちふれ 公式サイト",
      description: "ビタミンC誘導体とアルブチンを配合した医薬部外品の美白美容液。",
    },
  },

  // トラネキサム酸
  {
    ingredientInciName: "TRANEXAMIC ACID",
    rank: 1,
    concern: "シミ・そばかすを化粧水でケアしたい人に",
    reason: "トラネキサム酸を美白有効成分として配合した、トラネキサム酸スキンケアの代表的なシリーズです。",
    product: {
      name: "トランシーノ 薬用ホワイトニングクリアローションEX",
      brand: "第一三共ヘルスケア",
      url: "https://www.daiichisankyo-hc.co.jp/products/details/transino_lotion/",
      retailer: "第一三共ヘルスケア 公式サイト",
      description: "トラネキサム酸を美白有効成分として配合した薬用化粧水。",
    },
  },
  {
    ingredientInciName: "TRANEXAMIC ACID",
    rank: 2,
    concern: "美容液でシミ対策をしたい人に",
    reason: "メラニンが作られてから沈着するまでの過程に着目した薬用美容液です。",
    product: {
      name: "トランシーノ 薬用メラノシグナルエッセンス",
      brand: "第一三共ヘルスケア",
      url: "https://www.daiichisankyo-hc.co.jp/products/details/transino_essence-melano/",
      retailer: "第一三共ヘルスケア 公式サイト",
      description: "トラネキサム酸を配合し、メラニンの生成連鎖に着目した薬用美容液。",
    },
  },
  {
    ingredientInciName: "TRANEXAMIC ACID",
    rank: 3,
    concern: "クリームでシミ・乾燥をまとめてケアしたい人に",
    reason: "トラネキサム酸配合の薬用クリームで、保湿とシミ対策を同時に行いたい人向けです。",
    product: {
      name: "トランシーノ 薬用ホワイトニングリペアクリームEX",
      brand: "第一三共ヘルスケア",
      url: "https://www.daiichisankyo-hc.co.jp/products/details/transino_repair-cream/",
      retailer: "第一三共ヘルスケア 公式サイト",
      description: "トラネキサム酸を配合した薬用クリーム。トランシーノ スキンケアシリーズの一つです。",
    },
  },

  // アラントイン
  {
    ingredientInciName: "ALLANTOIN",
    rank: 1,
    concern: "肌が荒れやすい乾燥性敏感肌の人に",
    reason: "有効成分アラントインとセラミド機能成分を配合した、敏感肌向けの化粧水です。",
    product: curelLotion,
  },
  {
    ingredientInciName: "ALLANTOIN",
    rank: 2,
    concern: "化粧水の後に乳液でも肌荒れケアしたい人に",
    reason: "同シリーズの乳液で、化粧水と合わせて使うことでバリアケアを続けやすくなります。",
    product: {
      name: "キュレル 潤浸保湿 乳液",
      brand: "花王",
      url: "https://www.kao-kirei.com/ja/item/kbb/curel/4901301236173/",
      retailer: "My Kao Mall(花王公式通販)",
      description: "セラミド機能成分を配合した乾燥性敏感肌向けの乳液。",
    },
  },

  // グリチルリチン酸2K
  {
    ingredientInciName: "DIPOTASSIUM GLYCYRRHIZATE",
    rank: 1,
    concern: "ニキビ・肌荒れを繰り返しやすい人に",
    reason: "グリチルリチン酸ジカリウムなど複数の有効成分を配合した、しみ・ニキビ対策を兼ねる医薬部外品美容液です。",
    product: melanoCcEssence,
  },
  {
    ingredientInciName: "DIPOTASSIUM GLYCYRRHIZATE",
    rank: 2,
    concern: "拭き取りタイプでニキビ予防したい人に",
    reason: "有効成分イソプロピルメチルフェノールとグリチルリチン酸ジカリウムを配合した薬用化粧水です。",
    product: {
      name: "メンソレータムアクネス 薬用クリア化粧水",
      brand: "ロート製薬",
      url: "https://jp.rohto.com/acnes/clear-lotion/",
      retailer: "ロート製薬 商品情報サイト(公式)",
      description:
        "殺菌成分イソプロピルメチルフェノールと抗炎症成分グリチルリチン酸ジカリウムを配合した薬用ふきとり化粧水。",
    },
  },

  // トコフェロール(ビタミンE)
  {
    ingredientInciName: "TOCOPHEROL",
    rank: 1,
    concern: "紫外線ダメージやエイジングが気になる人に",
    reason: "ビタミンE誘導体を含む有効成分を配合し、抗酸化ケアと美白ケアを同時に行える美容液です。",
    product: melanoCcEssence,
  },
  {
    ingredientInciName: "TOCOPHEROL",
    rank: 2,
    concern: "オイルでビタミンEケアをしたい人に",
    reason: "天然ビタミンEを配合した美容オイルで、乾燥肌・年齢肌のケアに使われています。",
    product: {
      name: "オリーブマノン ナチュラルE オイル",
      brand: "日本オリーブ",
      url: "https://www.nippon-olive.co.jp/fs/ushimado/10049",
      retailer: "日本オリーブ 公式通販",
      description: "オリーブオイルとハトムギオイルに天然ビタミンE(トコフェロール)を配合した美容オイル。",
    },
  },
  {
    ingredientInciName: "TOCOPHEROL",
    rank: 3,
    concern: "クリームでビタミンEケアをしたい人に",
    reason: "オイルよりもこっくりとしたテクスチャーで、乾燥が気になる部分のケアに向いています。",
    product: {
      name: "オリーブマノン ナチュラルE クリーム",
      brand: "日本オリーブ",
      url: "https://www.nippon-olive.co.jp/fs/ushimado/10048",
      retailer: "日本オリーブ 公式通販",
      description: "植物由来の保湿成分とビタミンEを配合した美容クリーム。",
    },
  },

  // アスコルビン酸(ビタミンC)
  {
    ingredientInciName: "ASCORBIC ACID",
    rank: 1,
    concern: "高濃度ビタミンCでしみ・毛穴をケアしたい人に",
    reason: "活性型ビタミンCを高濃度で配合した濃密テクスチャーの美容液です。",
    product: {
      name: "メラノCC 薬用しみ集中対策 プレミアム美容液",
      brand: "ロート製薬",
      url: "https://www.shop.rohto.co.jp/category/skincare/melanocc/168583.html",
      retailer: "ロート製薬オンライン(公式)",
      description: "活性型ビタミンCを美白有効成分として高濃度配合した薬用美容液。",
    },
  },
  {
    ingredientInciName: "ASCORBIC ACID",
    rank: 2,
    concern: "化粧水でビタミンCケアを始めたい人に",
    reason: "持続型ビタミンC誘導体を配合した化粧水で、毎日の美白ケアに取り入れやすいアイテムです。",
    product: {
      name: "メラノCC 薬用しみ対策 美白化粧水",
      brand: "ロート製薬",
      url: "https://www.shop.rohto.co.jp/category/skincare/melanocc/169665.html",
      retailer: "ロート製薬オンライン(公式)",
      description: "持続型ビタミンC誘導体を配合した医薬部外品の美白化粧水。",
      priceRange: "990円",
    },
  },
  {
    ingredientInciName: "ASCORBIC ACID",
    rank: 3,
    concern: "プチプラでビタミンCケアを続けたい人に",
    reason: "安定型ビタミンC誘導体を配合した化粧水で、続けやすい価格帯です。",
    product: {
      name: "ちふれ 薬用化粧水 VC",
      brand: "ちふれ化粧品",
      url: "https://www.chifure.co.jp/products/skinlotion/6956",
      retailer: "ちふれ 公式サイト",
      description: "安定型ビタミンC誘導体を配合した医薬部外品の薬用化粧水。",
    },
  },

  // フェノキシエタノール
  {
    ingredientInciName: "PHENOXYETHANOL",
    rank: 1,
    concern: "防腐剤の種類を確認しながら製品を選びたい人に",
    reason: "全成分表示にフェノキシエタノールが防腐剤として記載されている、シンプル処方の保湿化粧水です。",
    product: {
      name: "ちふれ 保湿化粧水",
      brand: "ちふれ化粧品",
      url: "https://onlineshop.chifure-group.jp/shop/chmoisture/g/g2920/",
      retailer: "My CHIFURE Online(公式)",
      description: "BG・トレハロース・ヒアルロン酸Naなどの保湿成分と、防腐剤フェノキシエタノールを配合した化粧水。",
    },
  },
  {
    ingredientInciName: "PHENOXYETHANOL",
    rank: 2,
    concern: "定番のヒアルロン酸化粧水で成分表示を確認したい人に",
    reason: "全成分表示の末尾にフェノキシエタノールが記載されている、防腐剤の役割を確認しやすい定番製品です。",
    product: {
      name: "肌ラボ 極潤ヒアルロン液",
      brand: "ロート製薬",
      url: "https://www.shop.rohto.co.jp/category/skincare/hadalabo/gokujyun/155712.html",
      retailer: "ロート製薬オンライン(公式)",
      description: "4種のヒアルロン酸を配合した化粧水。防腐剤としてフェノキシエタノールが配合されています。",
      priceRange: "1,000円前後",
    },
  },

  // ラウリル硫酸Na
  {
    ingredientInciName: "SODIUM LAURYL SULFATE",
    rank: 1,
    concern: "歯磨き粉での洗浄成分の役割を確認したい人に",
    reason: "発泡剤としてラウリル硫酸ナトリウムが配合された、日本で広く使われている薬用歯みがきです。",
    product: {
      name: "クリニカアドバンテージ ハミガキ",
      brand: "ライオン",
      url: "https://www.lion.co.jp/ja/products/1",
      retailer: "ライオン 公式サイト",
      description: "むし歯予防を目的とした薬用歯みがき。発泡剤としてラウリル硫酸ナトリウムが使用基準内で配合されています。",
    },
  },
  {
    ingredientInciName: "SODIUM LAURYL SULFATE",
    rank: 2,
    concern: "洗顔石鹸でしっかり洗浄したい人に",
    reason: "全成分表示にラウレス硫酸Na・ラウリル硫酸Naが記載されている、洗浄力の高い手作り石鹸です。",
    product: {
      name: "魔女のブラック手作り洗顔石鹸",
      brand: "ペリカン石鹸",
      url: "https://pelicansoap.net/Form/Product/ProductDetail.aspx?shop=0&pid=PMJBKSP",
      retailer: "ペリカン石鹸 公式オンラインショップ",
      description: "活性炭・竹炭・松炭を配合した洗顔石鹸。全成分にラウレス硫酸Na・ラウリル硫酸Naが含まれています。",
      priceRange: "1,650円",
    },
  },
];
