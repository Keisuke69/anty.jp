# anty.jp

株式会社Anty のコーポレートサイト。Astro で作り、静的ファイルとして書き出しています。Cloudflare Workers の静的アセット配信でホスティングしています。ビルド出力に JavaScript は含まれません（GA4 の計測タグを除く）。

## 開発

Node.js 22.12 以上が必要です。

```sh
pnpm install
pnpm dev     # http://localhost:4321
pnpm build   # dist/ に静的ファイルを書き出す
pnpm preview # dist/ をローカルで配信して確認する
```

## デプロイ

`master` に入ると、Cloudflare の Workers Builds がビルドして本番（`https://www.anty.jp`）へデプロイします。配信の設定は `wrangler.jsonc` にあり、`dist/` を静的アセットとして配信するだけの構成です。リダイレクトは `public/_redirects` に書きます。プルリクエストを作ると、同じく Workers Builds が `wrangler preview` でプレビューを作ります（`wrangler.jsonc` の `previews` がそのための設定です）。手元では `pnpm build` と `pnpm preview` で確認できます。

Workers Builds は、GitHub の anty-inc 組織に入れた「Cloudflare Workers and Pages」アプリを通してこのリポジトリにつながっています。リポジトリのオーナーや名前を変えたときは、Cloudflare のダッシュボード（Worker `anty-jp` の Settings → Builds）でつなぎ直します。つなぎ直すとビルドの設定が空に戻るので、入れ直します。設定は「プロダクション」と「プレビューのベース」の2つのタブに分かれています。

| タブ | ビルドコマンド | デプロイコマンド |
| --- | --- | --- |
| プロダクション | `pnpm build` | `npx wrangler deploy` |
| プレビューのベース | `pnpm build` | `npx wrangler preview` |

プレビューのビルドでは、ダッシュボードに入れたビルドコマンドが実行されませんでした。`dist/` がないままデプロイに進むと、「`assets.directory` のディレクトリがない」というエラーで失敗します。そこで `wrangler.jsonc` の `build.command` にも `pnpm build` を書き、デプロイの直前に wrangler 自身がビルドするようにしています。

## ページ構成

| パス | 内容 | ファイル |
| --- | --- | --- |
| `/` | トップ | `src/pages/index.astro` |
| `/business/accessory/` | アンティーク調ハンドメイドアクセサリー（ハンドメイドアクセサリー事業） | `src/pages/business/accessory.astro` |
| `/business/technology/` | 技術顧問・社外CTO（テクノロジー事業） | `src/pages/business/technology.astro` |
| `/about/` | 会社概要 | `src/pages/about.astro` |
| `/contact/` | お問い合わせ（総合） | `src/pages/contact/index.astro` |
| `/contact/accessory/` | お取り扱い・出展のご相談（noindex） | `src/pages/contact/accessory.astro` |
| `/contact/technology/` | 技術顧問のご相談（noindex） | `src/pages/contact/technology.astro` |
| `/contact/thanks/` | 送信完了（noindex） | `src/pages/contact/thanks.astro` |
| `/journal/` | 読みもの（記事一覧） | `src/pages/journal/index.astro` |
| `/journal/<記事>/` | 読みものの記事 | `src/pages/journal/[slug].astro`、本文は `src/content/journal/*.md` |
| `/eraby/` `/eraby/terms/` `/eraby/privacy/` `/eraby/support/` と、その英語版 `/eraby/en/…` | アプリ「Eraby」の仮のトップ、利用規約、プライバシーポリシー、サポート | `src/pages/eraby/[...path].astro`、規約類の本文は `src/content/eraby/<ja\|en>/*.md` |

お問い合わせの3ページは、本体を `src/components/ContactBody.astro` にまとめています。事業別の2ページは「お問い合わせ種別」を選択済みで開き、文面とチェックリストだけが変わります。出し分けを URL パラメータと JavaScript ではなく静的なページで行っているのは、クライアント側の JavaScript を増やさないためです。

`src/pages/404.astro` が404ページです。旧URL `/business/handmade/` は `public/_redirects` の301で `/business/accessory/` に転送しています。`astro.config.ts` の `redirects` にも同じ転送がありますが、こちらは meta refresh のHTMLを書き出すだけです（`_redirects` が効かない手元の `pnpm preview` 用）。全ページ共通の枠組み（head、ヘッダー、フッター）は `src/layouts/Base.astro` にあり、ヘッダーとフッター、パンくず、問い合わせへの導線は `src/components/` にあります。

## 内容を変更するとき

**`src/site-config.ts` を直すと、複数のページにまとめて反映されます。**

| 変えたいもの | 項目 |
| --- | --- |
| 会社名、設立、代表者、所在地、メールアドレス | `site` の各項目 |
| ブランドのカタカナ読み | `site.reading`（入れると構造化データの `alternateName` に追加されます。空なら出力しません） |
| トップページのタイトルと、ヒーローの小さな一行 | `site.tagline` |
| 事業の呼び名（タイトル、見出し、リンク文言、パンくず、構造化データ）、事業ページと事業別お問い合わせのパス | `businesses` |
| フォームの「お問い合わせ種別」と「お問い合わせの例」 | `contactTopics`（並びがそのまま選択肢になります） |
| お問い合わせフォームの送信先 | `contactFormAction`（下の「お問い合わせフォーム」を参照） |
| 資本金、決算期、電話番号 | `capital`、`fiscalYearEnd`、`phone`（空にすると会社概要から行ごと消えます） |
| 公式オンラインストアのリンク | `store` |
| minne と Creema のリンク | `shops` |
| Instagram のリンク | `instagram` |
| 定款上の事業内容 | `purposes` |
| ヘッダーのナビの項目と順番 | `nav`（`cta: true` の項目は枠つきになります。フッターのリンクは `src/components/Footer.astro` の `footerNav`） |
| GA4 の測定ID、Search Console の確認コード | `gaId`、`googleSiteVerification` |

### お問い合わせフォーム

お問い合わせは、メールアドレスを掲載する代わりにフォームで受け付けられます。HTMLフォームの POST を受けてメール通知してくれるサービス（[SSGform](https://ssgform.com/)、[Formspree](https://formspree.io/) など）でエンドポイントを発行し、そのURLを `src/site-config.ts` の `contactFormAction` に入れてください。

- `contactFormAction` にURLを入れると: お問い合わせページにフォームが表示され、メールアドレスの掲載（お問い合わせページ、会社概要、各ページ末尾の問い合わせ帯、構造化データ）がすべてフォームへの案内に切り替わります。
- 空のままなら: これまでどおり `email` のメールアドレスを表示します。

フォームは素の HTML `<form>` の POST だけで動くので、JavaScript を含めない方針はそのままです。スパム対策として `_gotcha` のハニーポット欄を入れていますが（Formspree はこれで自動で弾きます）、必要ならサービス側の設定（reCAPTCHA など）も併用してください。

送信後のサンキューページは `/contact/thanks/`（`src/pages/contact/thanks.astro`、noindex）です。SSGform 管理画面の「送信後転送URL」に `https://www.anty.jp/contact/thanks/` を設定すると、送信完了後にこのページへ転送されます。未設定の間は SSGform 標準の完了画面が表示されます。

そのほか。

- 各ページの本文は上の表のファイルに直接書いています。文章を直すならそこです。
- 色、余白、フォントは `src/styles/globals.css` の `:root` にまとめてあります。ページごとのスタイルは `src/styles/*.module.css`、コンポーネントのスタイルは `src/components/*.module.css` です（CSS Modules）。
- 本文に載せる写真とロゴは `src/assets/` に置き、`astro:assets` の `<Image>` で読み込みます。ビルド時に WebP へ変換し、画面幅に合わせた大きさ（srcset）を書き出します。`widths` と `sizes` は表示幅に合わせて決めているので、写真の表示幅を変えるときは一緒に直してください。
- `public/images/` に置くのは、URLを固定したい画像だけです（OG画像の `og-image.jpg` `og-image-technology.jpg` と、構造化データの `logo` が絶対URLで参照する `logo-anty.png`）。
- ファビコンは `public/` の `favicon.ico`（16・32・48px）`favicon.svg` `apple-touch-icon.png`（180px）と、`site.webmanifest` が参照する `icon-192.png` `icon-512.png` です。タブに出る小さいものはロゴの頭文字「A」、ホーム画面用の大きいものは花のマークです。差し替えるときは同じファイル名で上書きします。
- ページを増やすときは `src/pages/<パス>.astro` を作ります。サイトマップには自動で載ります。必要なら `src/site-config.ts` の `nav` にも追加してください（ヘッダーのナビはスマートフォンで1行に収めるため4項目にしています。TOPへはロゴから戻れます）。
- よくあるご質問は各事業ページの `faqs` に書いています。`src/components/Faq.astro` が、同じ配列から表示と `FAQPage` の構造化データの両方を出します。

### 文体

サイトの文面と読みものの記事は、同じ文体で書きます。丁寧さは「です・ます」で保ち、回りくどさを取ります。

- 「〜しております」「〜て頂けます」「ございます」「承っております」は使いません。「〜しています」「〜できます」「あります」「受け付けています」にします。
- 一文には一つのことだけを書きます。50字を超えたら切ります。
- 「等」「少しでも」「お気軽に」「心を込めて」のような、ぼかしと決まり文句は削ります。
- 作品の説明は、作品を主語にして、形・素材・重さを書きます。
- 相手の動作には普通の敬語を使います（ご覧ください、ご連絡ください、お聞かせください）。自分の動作は「です・ます」で足ります。
- 補助動詞はひらがなにします（ください、いただく）。
- 変えないもの: コンセプト文「誰とも被らない自分を輝かせたい時のアンティーク調アクセサリー」、見出し、作品名、ボタンや選択肢の文言（「〜のご相談」など）。

次のコマンドで、避ける表現が残っていないかを確かめられます（0件になれば合格です）。

```sh
grep -rnE "しており|頂[くけきい]|下さい|ございません|ございます|承って|ご用意|お作り|お引き受け|ご一緒|ご返信" src/pages src/components src/content src/lib src/site-config.ts
```

### 読みもの（記事）を書く

`src/content/journal/` に Markdown を置くと記事になります。文面は上の「文体」に合わせます。ファイル名（拡張子を除く）がそのままURLになります（`foo-bar.md` → `/journal/foo-bar/`）。一覧、トップページの新着（最大3件）、サイトマップには自動で載ります。

```md
---
title: "記事のタイトル"
description: "検索結果に出る説明文。80〜120字が目安。記事の冒頭にもリードとして表示されます。"
category: accessory
publishedAt: 2026-11-28
---

本文（Markdown）
```

| 項目 | 内容 |
| --- | --- |
| `title` | 記事のタイトル（必須） |
| `description` | 説明文（必須） |
| `category` | `accessory`（身に付ける方向け）か `maker`（つくり手の方向け）（必須）。表示名と記事末尾の問い合わせ帯が変わります |
| `publishedAt` | 公開日（必須）。新しい順に並びます |
| `updatedAt` | 更新日（任意）。入れると記事の末尾に「最終更新」が出ます |
| `draft` | `true` の間は本番ビルドに出ません（`pnpm dev` では見えます）。省略すると `false` |

項目の定義は `src/content.config.ts`、カテゴリの表示名と記事末尾の導線は `src/lib/journal.ts`、本文のスタイルは `src/styles/journal.module.css` にあります。

### アプリ「Eraby」のページ

`/eraby/` 以下の8ページは、アプリの設定画面と App Store Connect から開かれます。**URL はアプリに組み込み済みなので変えません。**

- 利用規約とプライバシーポリシーの本文は、アプリのリポジトリ `anty-inc/route-designer` の `docs/legal/` が正です（日本語が正、英語は内容をそろえたもの）。直すときは先にそちらを直し、冒頭の3つ（題、下書きの注記、最終更新日の行）を除いた本文を `src/content/eraby/<ja|en>/<terms|privacy>.md` へ写します。こちらだけを直さないでください。
- トップとサポートの文言は `src/lib/eraby.ts`、問い合わせ先のメールアドレスは `src/site-config.ts` の `eraby.supportEmail` にあります（アプリ側の値と合わせます）。
- `src/site-config.ts` の `eraby.published` が `false` の間は、8ページとも noindex にしてサイトマップから外し、冒頭に「公開前の下書き」の帯を出します。
- 公開するときは、本文から【要確認】（英語版は `[TO CONFIRM]`）を消し、各ファイルの frontmatter に `updatedAt: 2027-01-15` の形で最終更新日を入れてから、`eraby.published` を `true` にします。印か日付が残っていると、ビルドが失敗します。
- 英語のページも、ヘッダーとフッターはサイト共通の日本語のものです。

## SEO

- `src/components/BaseHead.astro` でタイトル、ディスクリプション、canonical、OGP を出力しています。各ページは `Base.astro` に `title` `description` `path` を渡すだけです。
- **`astro.config.ts` の `site` と `src/site-config.ts` の `url` は、実際に開けるホスト（`www.anty.jp`）と必ず一致させてください。** canonical、og:url、サイトマップ、構造化データがすべてこの値から作られます。`astro.config.ts` は `site-config.ts` の値を import しているので、直すのは `site-config.ts` の `url` だけです。`public/robots.txt` の Sitemap 行は静的ファイルなので、ホストを変えるときは一緒に直します。
- トップページ以外のタイトルには「｜株式会社Anty」が自動で付きます。noindex でないページには `max-image-preview:large` を出しています。
- 構造化データ: `Organization` は `src/layouts/Base.astro`（全ページ）、`WebSite` はトップページ、`Service` と `FAQPage` は各事業ページ、`Article` は記事ページ、`BreadcrumbList` は `src/components/Breadcrumb.astro` にあります。
- サイトマップは `@astrojs/sitemap` がビルド時に `sitemap-index.xml`（と `sitemap-0.xml`）を自動生成します。noindex のページ（事業別のお問い合わせ、送信完了）は `astro.config.ts` の `filter` で除いています。旧URLの `/sitemap.xml` は `sitemap-index.xml` へ301で転送しています。`robots.txt` は `public/robots.txt` の静的ファイルです。

## アクセス解析（Google Analytics）

- GA4 のタグ（gtag スニペット）は `src/layouts/Base.astro` に直接書いています。測定 ID は `src/site-config.ts` の `gaId` にまとめてあります。
- タグが入るのは本番ビルド（`pnpm build`）だけです。`pnpm dev` では出力しないので、開発中のアクセスは計測されません。
- `gaId` を空にすると、タグごと出力されなくなります。
- 送信完了ページ（`/contact/thanks/`）を表示すると、GA4 に `generate_lead` イベントを送ります（`Base.astro` の `gaEvent`）。再読み込みや「戻る」での再表示では送りません。**GA4 の管理画面で `generate_lead` をキーイベントに設定してください。** 問い合わせの件数と流入元を追えるようになります。SSGform の「送信後転送URL」が設定されていることが前提です。
- ページ間の移動は毎回フルリロードなので、どのページでも通常の page_view が送信されます。GA4 の拡張計測機能（履歴の変更に基づくページの変更）には依存していません。

## Search Console

- 所有権の確認は2通りあります。ドメインごとまとめて確認できる DNS の TXT レコード（ドメインの DNS に追加）のほうが堅く、コードの変更も要りません。
- meta タグで確認する場合は、Search Console が発行した確認コードを `src/site-config.ts` の `googleSiteVerification` に入れて再デプロイします。空のままなら meta タグは出力されません。確認が済んだあとも、外すと所有権が失われるので入れたままにしてください。
- 登録するサイトマップは `https://www.anty.jp/sitemap-index.xml` です。
