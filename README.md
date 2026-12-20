# でんき見直しナビ

家庭向けの新電力・電気代見直し比較サイトです。紹介サービスは次の4件です。

- オクトパスエナジー（A8: `s00000026570001`）
- リボンエナジー（A8: `s00000026564001`）
- アルカナエナジー（A8: `s00000025617001`）
- エネピ（電気料金比較）（A8: `s00000013511010`）

公開URL: https://hodlandgiggles.github.io/denki-minaoshi-navi/

## 開発

```bash
npm install
npm run dev
```

開発サーバーは `http://localhost:3000/denki-minaoshi-navi/` で起動します。

## 静的ビルド

フレームワークは Next.js です。静的書き出しのビルドコマンドは次のとおりです。

```bash
npm install
npm run build
```

成果物は `out/` です。各ページは `/compare/` のように末尾スラッシュ付きの HTML として出力されます。`public/_redirects` は、存在しないパスを 404 にするための Netlify / Cloudflare Pages 向け設定です。`public/.nojekyll` は GitHub Pages で `_next` などのファイルをそのまま配信するために使います。

## GitHub Pages

このリポジトリは GitHub Pages のサブパス `https://hodlandgiggles.github.io/denki-minaoshi-navi/` で公開します。`next.config.ts` では次を設定しています。

- `basePath: "/denki-minaoshi-navi"`
- `output: "export"`
- `images: { unoptimized: true }`
- `trailingSlash: true`

`main` への push、または Actions からの手動実行で `.github/workflows/deploy-pages.yml` が `out/` をビルドし、GitHub Pages へデプロイします。リポジトリの Pages 設定では、ソースを GitHub Actions にしてください。

## アフィリエイトリンクの差し替え

すべての CTA と計測ピクセルは `src/config/affiliateLinks.ts` で管理しています。A8.net の提携承認後は、各プログラム ID の `affiliateUrl` を発行リンクへ差し替え、必要なら `impressionPixelUrl` を設定してください。承認前の既定値は各公式サイトです。

## 掲載方針

- 全ページ上部に PR / 広告表記を出します。
- 削減額の断定や架空の体験談は掲載しません。
- 料金・対象条件は公式情報の確認日付きで記載し、申し込み前の公式確認を案内します。
