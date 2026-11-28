// サイト全体で使う会社情報。文言や連絡先の変更はこのファイルだけで済むようにしています。
export const site = {
  name: "株式会社Anty",
  nameEn: "Anty, Inc.",
  shortName: "Anty",
  url: "https://anty.jp",
  description:
    "株式会社Anty（横浜市）は、アンティーク調ハンドメイドアクセサリーの製作・販売と、技術顧問・アドバイザリーを中心としたITシステム・ソフトウェアプロダクトの技術支援を行っています。卸・お取り扱い、技術のご相談はお問い合わせフォームから承ります。",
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

// フォーム運用中かどうか。表示の切り替えはすべてこのフラグを見る。
export const contactFormEnabled = Boolean(site.contactFormAction);

// ヘッダーのナビ。TOPへはロゴから戻れるので、そのぶん二つの事業ページへ直接リンクする
// （全ページからの内部リンクになり、検索エンジンにも利用者にも事業ページが伝わりやすい）。
// cta: true の項目はボタンとして目立たせる。
export const nav: { href: string; label: string; cta?: boolean }[] = [
  { href: "/business/accessory/", label: "アクセサリー" },
  { href: "/business/technology/", label: "技術顧問・開発支援" },
  { href: "/about/", label: "会社概要" },
  { href: "/contact/", label: "お問い合わせ", cta: true },
];
