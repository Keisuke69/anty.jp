// サイト全体で使う会社情報。文言や連絡先の変更はこのファイルだけで済むようにしています。
export const site = {
  name: "株式会社Anty",
  nameEn: "Anty, Inc.",
  shortName: "Anty",
  // ブランドのカタカナ読み。入れると構造化データの alternateName に追加されます。空なら出力しません。
  reading: "",
  // トップページのタイトルと、ヒーローの小さな一行に使う説明。
  tagline: "アンティーク調ハンドメイドアクセサリーと技術顧問",
  // 正規ホスト。実際に開けるホスト（www あり）と必ず一致させる。astro.config.ts の site もこの値を参照する。
  url: "https://www.anty.jp",
  description:
    "Anty（株式会社Anty）は、アンティーク調ハンドメイドアクセサリーの製作・販売と、ITシステム・ソフトウェアプロダクトの技術顧問を行っています。パールやクリスタルを使用した、右左で違うアシンメトリーな耳飾りをつくっています。",
  // 問い合わせ先メールアドレス。contactFormAction が空の間だけサイトに表示されるフォールバック。
  email: "corporate@anty.jp",
  // お問い合わせフォームの送信先URL。SSGform や Formspree などのフォーム受付サービスで
  // 発行されたエンドポイント（例: https://ssgform.com/s/xxxxx）を入れると、
  // 全ページのメールアドレス表示がフォームへの案内に切り替わります。空なら従来どおりメール表示。
  contactFormAction: "https://ssgform.com/s/ZDqEZJCOTqzx",
  founded: "2021-02-24",
  foundedLabel: "2021年2月24日",
  ceo: "西谷 愛",
  capital: "1,000,000円",
  // 値を入れると会社概要ページに自動で表示されます。空のままなら行ごと非表示。
  fiscalYearEnd: "",
  phone: "",
  address: {
    region: "神奈川県",
    locality: "横浜市中区",
    street: "桜木町1-101-1 クロスゲート7階",
    full: "神奈川県横浜市中区桜木町1-101-1 クロスゲート7階",
  },
  // 公式オンラインストア（BASE。自社サイトとは別ドメインなので sameAs で関連付ける）
  store: {
    name: "Anty オンラインストア",
    url: "https://store.anty.jp/",
    domainLabel: "store.anty.jp",
  },
  shops: [
    {
      name: "minne",
      url: "https://minne.com/@anty-000",
      description: "ハンドメイドマーケット",
    },
    {
      name: "Creema",
      url: "https://www.creema.jp/c/anty",
      description: "クリエイター作品のマーケット",
    },
  ],
  // ハンドメイド事業のアカウント。会社全体ではなくアクセサリーの発信用。
  instagram: {
    name: "Instagram",
    handle: "@anty.accessory",
    url: "https://www.instagram.com/anty.accessory/",
    description: "出展予定・新作",
  },
  // アクセス解析。GA4の測定IDは本番ビルドのときだけ埋め込みます（pnpm dev では計測しない）。
  // Search Consoleの所有権をmetaタグで確認するときは、発行された確認コードをここに入れます。
  // DNSのTXTレコードで確認済みなら空のままで構いません。どちらも空ならタグごと出力しません。
  gaId: "G-2TJ2SZEJ77",
  googleSiteVerification: "",
  // 定款上の事業目的
  purposes: [
    "衣料品、衣料雑貨品、装身具、鞄、時計及び文房具の企画、製作並びにそれらの販売",
    "アクセサリーパーツ、チェーン、金具等の卸及び販売",
    "ECサイト、ウェブサイト等のITシステムの企画、開発、運用及びコンサルティング",
    "前各号に附帯関連する一切の事業",
  ],
};

// アプリ「Eraby」の規約類のページ（/eraby/ 以下）。URL はアプリと App Store Connect に登録済みなので変えない。
export const eraby = {
  name: "Eraby",
  // アプリの問い合わせ先（アプリ側の値は route-designer の src/config/links.ts）
  supportEmail: "support@anty.jp",
  // false の間は /eraby/ 以下を noindex にしてサイトマップから外し、下書きの帯を出す。
  // 本文に【要確認】（[TO CONFIRM]）が残ったまま、または最終更新日が空のまま true にすると、ビルドが失敗する。
  published: false,
};

// フォーム運用中かどうか。表示の切り替えはすべてこのフラグを見る。
export const contactFormEnabled = Boolean(site.contactFormAction);

// 事業ごとの呼び名。検索される言葉に合わせた「外向きの名前」をここで一元管理する。
// タイトル、見出し、ナビ、リンク文言、構造化データがすべてこの値を参照するので、
// 呼び名を変えたいときはここだけ直せば全ページに反映される。
// businessName は会社概要などで使う事業名（社内・登記寄りの呼び方）。
export const businesses = {
  accessory: {
    name: "アンティーク調ハンドメイドアクセサリー",
    shortName: "ハンドメイドアクセサリー",
    businessName: "ハンドメイドアクセサリー事業",
    path: "/business/accessory/",
    contactPath: "/contact/accessory/",
    contactLabel: "お取り扱い・出展のご相談",
  },
  technology: {
    name: "技術顧問・社外CTO",
    shortName: "技術顧問・社外CTO",
    businessName: "テクノロジー事業",
    path: "/business/technology/",
    contactPath: "/contact/technology/",
    contactLabel: "技術顧問のご相談",
  },
};

// フォームの「お問い合わせ種別」。並びがそのまま選択肢になる。
// key は事業別フォーム（/contact/accessory/ など）で初期選択に使う。
export const contactTopics = [
  {
    key: "product",
    title: "商品について",
    text: "アクセサリーの仕様やお届けについての質問。注文済みの商品は、購入したショップから連絡するのが確実です。",
  },
  {
    key: "accessory",
    title: "卸・お取り扱い・出展のご相談",
    text: "店舗での取り扱い、イベントやポップアップへの出展、アクセサリーパーツの卸の相談。",
  },
  {
    key: "technology",
    title: "技術顧問・開発のご相談",
    text: "技術顧問・社外CTOの依頼、システム開発やプロダクト開発の相談、開発チームへの参加。",
  },
  {
    key: "other",
    title: "取材・その他",
    text: "取材、協業の提案、採用についての問い合わせなど。",
  },
] as const;

export type ContactTopicKey = (typeof contactTopics)[number]["key"];

// ヘッダーのナビ。二つの事業ページへ直接リンクする。TOPへはロゴから戻れるので項目にしない。
// スマートフォンで1行に収めるため4項目まで、ラベルは短い呼び名にしている。
// cta: true の項目は枠で囲んで目立たせる。
export const nav: { href: string; label: string; cta?: boolean }[] = [
  { href: businesses.accessory.path, label: "アクセサリー" },
  { href: businesses.technology.path, label: "技術顧問" },
  { href: "/about/", label: "会社概要" },
  { href: "/contact/", label: "お問い合わせ", cta: true },
];
