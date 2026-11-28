import { getCollection } from "astro:content";
import { site, businesses } from "../site-config";

// 公開中の記事を新しい順に返す。draft: true の記事は本番ビルドでは除外する（pnpm dev では見える）。
export async function getJournalPosts() {
  const posts = await getCollection(
    "journal",
    ({ data }) => !import.meta.env.PROD || !data.draft,
  );
  return posts.sort(
    (a, b) =>
      b.data.publishedAt.getTime() - a.data.publishedAt.getTime() ||
      a.id.localeCompare(b.id),
  );
}

// 2026.11.28 の形。frontmatter の日付は UTC の0時として読まれるので、UTC で取り出す。
export function formatJournalDate(date: Date) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}.${m}.${d}`;
}

// <time datetime> と構造化データ用（2026-11-28）
export function isoJournalDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

// カテゴリの表示名と、記事末尾の問い合わせ帯の内容
export const journalCategories = {
  accessory: {
    label: "アクセサリーのこと",
    cta: {
      eyebrow: "Anty",
      title: "Antyのアクセサリー",
      text: "パールやクリスタルを使用した、右左で違うアシンメトリーなデザインの耳飾りをお作りしております。金具の変更やアレルギー対応のご相談は、公式オンラインストアより承っております。",
      actions: [
        { label: `${site.store.name} ↗`, href: site.store.url, external: true },
        { label: "アクセサリーについて", href: businesses.accessory.path },
      ],
    },
  },
  maker: {
    label: "つくり手の方へ",
    cta: {
      eyebrow: "For makers & shops",
      title: "パーツの卸・お取り扱いのご相談",
      text: "アクセサリーパーツの卸、店舗でのお取り扱い、イベントやポップアップへの出展についてのご相談を承っております。",
      actions: [
        {
          label: "お取り扱い・出展について相談する",
          href: businesses.accessory.contactPath,
        },
      ],
    },
  },
} as const;
