# 化粧品成分データベース

化粧品に配合される成分を検索・カテゴリ別に閲覧できるデータベースサイトです。

- 成分名・INCI名での全文検索(SQLite FTS5)
- カテゴリ別一覧(保湿成分、美白成分、抗炎症成分 など)
- 成分ごとの詳細ページ(効果・安全性情報)
- 新着・更新順の成分一覧

## 技術スタック

- [Next.js](https://nextjs.org/)(App Router, TypeScript)
- [Prisma](https://www.prisma.io/) + SQLite
- SQLite FTS5 による全文検索
- [Tailwind CSS](https://tailwindcss.com/)

## セットアップ

```bash
npm install
```

初回セットアップ時、または `prisma/schema.prisma` を変更した後は、マイグレーションを適用してください。

```bash
npx prisma migrate deploy
```

## 開発サーバーの起動

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開くとサイトを確認できます。

## サンプルデータの投入

CSVを用意しなくても、すぐに動作確認できるようにサンプル成分データ(12件)を用意しています。

```bash
npm run seed
```

`prisma/seed.ts`(カテゴリ)と `prisma/sample-ingredients.ts`(成分)にサンプルデータが定義されています。データはこのプロジェクト用に書き下ろしたオリジナルの説明文で、参考サイトの文章はコピーしていません。

成分詳細ページは、概要・仕組みの図解・メリット/注意点・肌質との相性・類似成分比較・FAQなど、`Ingredient.detail`(JSONカラム、型は `lib/ingredient-detail.ts` の `IngredientDetail`)に登録された内容をもとに表示します。CSVインポートした成分など `detail` が無いものは、`description` / `safetyInfo` を使ったシンプルな表示にフォールバックします。

### 「おすすめの化粧品 TOP3」について

成分詳細ページの最後には、その成分の悩みにアプローチできる**実在の化粧品**を最大3件、`Product` / `IngredientProduct` テーブルから表示します(`prisma/seed-products.ts` にデータを定義)。

- 掲載しているのは実在するブランド・商品で、リンク先は各ブランドの公式サイト等です。当サイトはアフィリエイト・販売は一切行っていません。
- 商品名・URLはWeb検索で調査したものです。価格・在庫・販売状況・URLは変動するため、正確性を保証するものではありません。掲載内容に誤りがあれば `prisma/seed-products.ts` を修正して `npm run seed` を再実行してください。
- 同じ商品が複数の成分にひもづくことがあります(例: 実際に複数の有効成分を配合した製品)。`Product.url` を一意キーとして重複登録を防いでいます。
- 各商品は `/product/[id]` に自サイト内の商品ページを持ち、そこから「商品ページで見る」ボタンで外部の公式サイトへ遷移できます。

## CSVインポート(CosIngデータの取り込み)

成分データは公的データベースである **[CosIng](https://ec.europa.eu/growth/tools-databases/cosing/)**(欧州委員会 化粧品成分データベース)からダウンロードして取り込むことができます。

1. CosIng公式サイトの「Reference data」→「Annexes」(または「Export」)から、成分一覧のCSVファイルをダウンロードします。
2. ダウンロードしたファイルをプロジェクト内の任意の場所(例: `data/cosing.csv`)に保存します。
3. 以下のコマンドでインポートします。

   ```bash
   npm run import -- ./data/cosing.csv
   ```

動作確認用に、CosIngと同じ列構成の小さなサンプルCSV (`data/sample-cosing.csv`) も同梱しています。

```bash
npm run import -- ./data/sample-cosing.csv
```

インポートスクリプト (`scripts/import-csv.ts`) は、CSVの列名(INCI name / CAS No / Function など)を大文字小文字を区別せずに検出し、`Function` の値をもとに簡易的にカテゴリへ振り分けます。マッピングは `prisma/categories.ts` で管理しています。未対応の列名が見つかった場合はエラーメッセージに検出した列名一覧が表示されるので、`HEADER_CANDIDATES` に追記してください。

> 参考サイトの記事文章そのものはコピーせず、公的データベース(CosIngなど)の構造化データ、またはこのプロジェクト用に作成したオリジナルの説明文のみを使用しています。

## データベーススキーマの変更

`prisma/schema.prisma` を編集した後、マイグレーションを作成します。

```bash
npx prisma migrate dev --name <変更内容の説明>
```

`Ingredient` テーブルへの変更を含む場合、全文検索用のFTS5仮想テーブル・トリガー(`prisma/migrations/*_ingredient_fts5/migration.sql`)にも影響がないか確認してください。

## Prisma Studio(データの確認・編集)

```bash
npx prisma studio
```

ブラウザ上でデータベースの中身を直接確認・編集できます。

## デプロイ(Vercel)

このリポジトリには `vercel.json` を同梱しており、Vercelにリポジトリをインポートするだけで以下が自動設定されます。

```jsonc
{
  "buildCommand": "npx prisma migrate deploy && npm run seed && next build",
  "installCommand": "npm install"
}
```

手順:

1. [vercel.com](https://vercel.com/) で「Add New... → Project」からこのGitHubリポジトリをインポートします。
2. 環境変数 `DATABASE_URL` を `file:./dev.db` に設定します。
3. そのままDeployすれば、ビルド時にマイグレーション適用とサンプルデータ投入(`npm run seed`)が行われ、公開URLが発行されます。

### SQLiteをVercel(サーバーレス)で使う仕組みと注意点

Vercelのサーバーレス関数はデプロイ後ファイルシステムが読み取り専用になり、通常SQLiteのようなファイルベースDBは使えません。このプロジェクトでは、

- ビルド時(`vercel.json` の `buildCommand`)に `prisma/dev.db` を生成・データ投入し、
- `next.config.ts` の `outputFileTracingIncludes` でそのファイルを各サーバーレス関数のバンドルに含める

ことで、**読み取り専用のデモDB** として動作させています。本サイトはブラウザ側からの書き込み(検索・閲覧のみ)を行わないため、これで問題なく動作します。

ただし以下の点にご注意ください。

- デプロイ後に管理画面などからデータを追記・編集する用途には使えません(書き込みは反映されず、次回デプロイ時にリセットされます)。
- 成分データを更新したい場合は、`npm run seed` / `npm run import` の内容(または投入するCSV)を変更してから再デプロイしてください。
- 本格的に書き込みが必要な運用にする場合は、Turso・LibSQL・PostgreSQL(Vercel PostgresやNeonなど)といった永続的なデータベースへの切り替えを推奨します。その場合は `prisma/schema.prisma` の `datasource` を対象のDBに合わせて変更し、`npx prisma migrate deploy` でスキーマを反映してください(FTS5はSQLite固有の機能のため、他DBに移行する場合は検索実装 (`lib/search.ts`) も見直してください)。

## ディレクトリ構成

```
app/
  page.tsx                 トップページ
  category/[slug]/page.tsx カテゴリ別一覧ページ
  ingredient/[id]/page.tsx 成分詳細ページ
  product/[id]/page.tsx    商品詳細ページ(外部の公式サイトへのリンクを含む)
  search/page.tsx          検索結果ページ
components/                UIコンポーネント
  ingredient/                成分詳細ページ用(図解・カード・表・商品ランキングなど)
lib/
  prisma.ts                Prisma Clientのシングルトン
  search.ts                FTS5を使った全文検索
  ingredient-detail.ts      成分詳細コンテンツ(IngredientDetail)の型定義
prisma/
  schema.prisma            DBスキーマ定義
  seed.ts                  サンプルデータ投入スクリプト(カテゴリ・成分・商品)
  sample-ingredients.ts     サンプル成分データ(詳細コンテンツ含む)
  seed-products.ts          実在の化粧品データ(成分ごとのおすすめTOP3)
  categories.ts             カテゴリ定義・Function→カテゴリのマッピング
  migrations/               マイグレーション(FTS5仮想テーブル・トリガーを含む)
scripts/
  import-csv.ts             CosIng CSVインポートスクリプト
data/
  sample-cosing.csv          動作確認用のサンプルCSV
```
