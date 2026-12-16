import { eraby } from "../site-config";

// アプリ「Eraby」のページ（/eraby/ 以下）の文言と URL。日本語が /eraby/、英語が /eraby/en/。
export const erabyLangs = ["ja", "en"] as const;
export type ErabyLang = (typeof erabyLangs)[number];

export const erabyPages = ["home", "terms", "privacy", "support"] as const;
export type ErabyPage = (typeof erabyPages)[number];

// 規約類の本文（src/content/eraby/<言語>/<名前>.md）を持つページ
export const erabyDocPages: readonly ErabyPage[] = ["terms", "privacy"];

// 公開前の確認が残っている箇所の印
export const erabyUnconfirmedMark = /【要確認|\[TO CONFIRM/;

export function erabyPath(lang: ErabyLang, page: ErabyPage) {
  return `/eraby/${lang === "en" ? "en/" : ""}${page === "home" ? "" : `${page}/`}`;
}

// 2026年12月16日 / December 16, 2026。frontmatter の日付は UTC の0時として読まれるので、UTC で取り出す。
export function formatErabyDate(date: Date, lang: ErabyLang) {
  return date.toLocaleDateString(lang === "en" ? "en-US" : "ja-JP", {
    timeZone: "UTC",
    dateStyle: "long",
  });
}

export const erabyText = {
  ja: {
    titles: {
      home: eraby.name,
      terms: "利用規約",
      privacy: "プライバシーポリシー",
      support: "サポート",
    },
    descriptions: {
      home: `${eraby.name} は、現在地や選んだ地点から、指定した距離のランニングコースを作る iPhone 向けのアプリです。`,
      terms: `ランニングコース作成アプリ「${eraby.name}」の利用規約です。`,
      privacy: `ランニングコース作成アプリ「${eraby.name}」のプライバシーポリシーです。`,
      support: `ランニングコース作成アプリ「${eraby.name}」のサポートと問い合わせ先です。`,
    },
    home: "TOP",
    updated: "最終更新日",
    updatedUnset: "【要確認: 公開日】",
    draft: "公開前の下書きです。【要確認】の付いた箇所は確認中です。",
    switchLabel: "English",
    intro: `${eraby.name} は、現在地や選んだ地点から、指定した距離のランニングコースを作る iPhone 向けのアプリです。`,
    contactHeading: "お問い合わせ",
    contactLead: "不具合の報告や質問は、次のメールアドレスで受け付けています。",
    emailLabel: "メール",
    askHeading: "お問い合わせに書いていただきたいこと",
    askItems: ["起きたこと", "アプリのバージョン", "iPhone の機種と iOS のバージョン"],
    askNote:
      "アプリの「設定」＞「お問い合わせ」から送ると、アプリのバージョン、iOS のバージョン、端末の言語が本文に自動で入ります。",
    linksHeading: "規約",
    homeLinksHeading: "規約とサポート",
  },
  en: {
    titles: {
      home: eraby.name,
      terms: "Terms of Use",
      privacy: "Privacy Policy",
      support: "Support",
    },
    descriptions: {
      home: `${eraby.name} is an iPhone app that creates running courses of the distance you choose, starting from your current location or a point you pick.`,
      terms: `Terms of Use for ${eraby.name}, the running course app.`,
      privacy: `Privacy Policy for ${eraby.name}, the running course app.`,
      support: `Support and contact information for ${eraby.name}, the running course app.`,
    },
    home: "Home",
    updated: "Last updated",
    updatedUnset: "[TO CONFIRM: publication date]",
    draft: "Draft, not yet published. Points marked [TO CONFIRM] are still under review.",
    switchLabel: "日本語",
    intro: `${eraby.name} is an iPhone app that creates running courses of the distance you choose, starting from your current location or a point you pick.`,
    contactHeading: "Contact",
    contactLead: "Send bug reports and questions to the email address below.",
    emailLabel: "Email",
    askHeading: "What to include in your message",
    askItems: ["What happened", "The app version", "Your iPhone model and iOS version"],
    askNote:
      'If you write to us from Settings > "Contact us" in the app, the app version, iOS version and device language are added to the message automatically.',
    linksHeading: "Terms",
    homeLinksHeading: "Terms and support",
  },
} as const;
