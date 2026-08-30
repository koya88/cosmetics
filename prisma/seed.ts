/**
 * Sample data seed script.
 *
 * Populates the database with a handful of well-known cosmetic
 * ingredients so the site can be browsed and searched without needing to
 * download a CosIng CSV first. Descriptions below are original summaries
 * written for this project, not copied from any third-party site.
 *
 * Run with: npm run seed
 */
import { PrismaClient } from "../app/generated/prisma";
import { CATEGORIES } from "./categories";

const prisma = new PrismaClient();

type SampleIngredient = {
  name: string;
  inciName: string;
  casNumber?: string;
  categorySlug: string;
  description: string;
  safetyInfo: string;
};

const SAMPLE_INGREDIENTS: SampleIngredient[] = [
  {
    name: "グリセリン",
    inciName: "GLYCERIN",
    casNumber: "56-81-5",
    categorySlug: "moisturizing",
    description:
      "空気中の水分を引き寄せる吸湿性を持ち、化粧水・乳液・クリームなど幅広い製品に配合される代表的な保湿成分です。肌表面に水分の膜を作り、うるおいを保ちます。",
    safetyInfo:
      "古くから使用実績があり、一般的な配合濃度では安全性が高いとされています。高濃度では稀にべたつきや刺激を感じる場合があります。",
  },
  {
    name: "ヒアルロン酸Na",
    inciName: "SODIUM HYALURONATE",
    casNumber: "9067-32-7",
    categorySlug: "moisturizing",
    description:
      "自重の約6倍ともいわれる水分を保持できるとされる高い保水力を持つ成分で、肌にうるおいを与えハリ感をサポートします。もともと生体内にも存在する成分です。",
    safetyInfo:
      "刺激性は低く、幅広い肌質に使用されていますが、まれにアレルギー反応が報告されることがあります。",
  },
  {
    name: "セラミドNP",
    inciName: "CERAMIDE NP",
    casNumber: "100403-19-8",
    categorySlug: "moisturizing",
    description:
      "肌の角質層に存在する細胞間脂質の主成分で、水分の蒸散を防ぎバリア機能を支える働きがあるとされています。乾燥が気になる肌への保湿ケアに用いられます。",
    safetyInfo:
      "皮膚常在成分であり、一般的に低刺激とされています。",
  },
  {
    name: "ナイアシンアミド",
    inciName: "NIACINAMIDE",
    casNumber: "98-92-0",
    categorySlug: "whitening",
    description:
      "ビタミンB3の一種で、メラニンが表皮細胞に受け渡されるのを抑制する働きが報告されており、美白(メラニンの生成・沈着を抑える)ケア製品に広く配合されています。",
    safetyInfo:
      "比較的安定で低刺激とされますが、高濃度配合時にごくまれに一時的な赤みが生じることがあります。",
  },
  {
    name: "アルブチン",
    inciName: "ARBUTIN",
    casNumber: "497-76-7",
    categorySlug: "whitening",
    description:
      "メラニンを生成する酵素チロシナーゼの働きを抑えるとされる成分で、美白有効成分として医薬部外品にも配合されています。",
    safetyInfo:
      "厚生労働省が承認した美白有効成分の一つです。妊娠中の使用については製品の注意書きに従ってください。",
  },
  {
    name: "トラネキサム酸",
    inciName: "TRANEXAMIC ACID",
    casNumber: "1197-18-8",
    categorySlug: "whitening",
    description:
      "炎症を抑える作用と、メラニン生成に関わる情報伝達を抑制する作用が報告されており、美白・肌荒れ防止の両方の目的で配合される成分です。",
    safetyInfo:
      "医薬部外品の有効成分としても使用されており、一般的な配合量では安全性が確認されています。",
  },
  {
    name: "アラントイン",
    inciName: "ALLANTOIN",
    casNumber: "97-59-6",
    categorySlug: "anti-inflammatory",
    description:
      "肌荒れを防ぎ、炎症をしずめる働きがあるとされる成分で、敏感肌用製品や日焼け後のケア製品などに配合されます。皮膚の修復をサポートするとも言われています。",
    safetyInfo:
      "刺激性が低く、幅広い製品に使用されている成分です。",
  },
  {
    name: "グリチルリチン酸2K",
    inciName: "DIPOTASSIUM GLYCYRRHIZATE",
    casNumber: "68797-35-3",
    categorySlug: "anti-inflammatory",
    description:
      "甘草(かんぞう)由来の成分で、抗炎症作用があるとされ、ニキビケアや肌荒れ防止を目的とした製品に広く配合されています。",
    safetyInfo:
      "医薬部外品の有効成分としても使用され、長い使用実績があります。",
  },
  {
    name: "トコフェロール(ビタミンE)",
    inciName: "TOCOPHEROL",
    casNumber: "59-02-9",
    categorySlug: "antioxidant",
    description:
      "抗酸化作用を持つ脂溶性ビタミンで、皮脂の酸化を防ぎ、肌の老化対策(エイジングケア)を目的とした製品に配合されます。血行促進を目的として使われることもあります。",
    safetyInfo:
      "天然にも存在する成分で安全性は高いとされますが、高濃度では接触皮膚炎の報告も一部にあります。",
  },
  {
    name: "アスコルビン酸(ビタミンC)",
    inciName: "ASCORBIC ACID",
    casNumber: "50-81-7",
    categorySlug: "antioxidant",
    description:
      "強い抗酸化作用を持ち、コラーゲンの生成をサポートするとも言われるビタミンです。誘導体化して安定性を高めた形で配合されることも多い成分です。",
    safetyInfo:
      "酸性度が高いため、高濃度では刺激を感じる場合があります。パッチテストの実施が推奨されます。",
  },
  {
    name: "フェノキシエタノール",
    inciName: "PHENOXYETHANOL",
    casNumber: "122-99-6",
    categorySlug: "preservative",
    description:
      "化粧品に配合され微生物の繁殖を防ぐ防腐剤の一種で、パラベンの代替として使用されることが多い成分です。",
    safetyInfo:
      "EUの規制(化粧品規則)では配合上限が1%と定められています。高濃度での使用は推奨されません。",
  },
  {
    name: "ラウリル硫酸Na",
    inciName: "SODIUM LAURYL SULFATE",
    casNumber: "151-21-3",
    categorySlug: "surfactant",
    description:
      "洗浄力・起泡力に優れた界面活性剤で、シャンプーや洗顔料などの洗浄製品に配合される成分です。",
    safetyInfo:
      "洗浄力が強いため、肌が乾燥しやすい方や敏感肌の方は刺激を感じる場合があります。",
  },
];

async function main() {
  console.log("Seeding categories...");
  for (const category of CATEGORIES) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name, description: category.description },
      create: category,
    });
  }

  console.log("Seeding sample ingredients...");
  for (const item of SAMPLE_INGREDIENTS) {
    const category = await prisma.category.findUnique({
      where: { slug: item.categorySlug },
    });

    await prisma.ingredient.upsert({
      where: { inciName: item.inciName },
      update: {
        name: item.name,
        casNumber: item.casNumber,
        categoryId: category?.id,
        description: item.description,
        safetyInfo: item.safetyInfo,
        source: "サンプルデータ",
      },
      create: {
        name: item.name,
        inciName: item.inciName,
        casNumber: item.casNumber,
        categoryId: category?.id,
        description: item.description,
        safetyInfo: item.safetyInfo,
        source: "サンプルデータ",
      },
    });
  }

  console.log(
    `Done. Seeded ${CATEGORIES.length} categories and ${SAMPLE_INGREDIENTS.length} ingredients.`
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
