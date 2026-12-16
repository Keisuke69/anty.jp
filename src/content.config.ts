import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// 読みもの（/journal/）。src/content/journal/ に Markdown を置くと記事になる。
// ファイル名（拡張子を除く）がそのままURLになる: foo-bar.md → /journal/foo-bar/
const journal = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/journal" }),
  schema: z.object({
    title: z.string(),
    // 検索結果に出る説明文。80〜120字が目安。
    description: z.string(),
    // accessory = 身に付ける方向け / maker = つくり手（ハンドメイド作家）の方向け
    category: z.enum(["accessory", "maker"]),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    // true の間は本番ビルドに出さない（pnpm dev では見える）
    draft: z.boolean().default(false),
  }),
});

// アプリ「Eraby」の利用規約とプライバシーポリシー（/eraby/ 以下）。
// 正は route-designer リポジトリの docs/legal/。本文はそこから写す（README を参照）。
const eraby = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/eraby" }),
  schema: z.object({
    title: z.string(),
    // 最終更新日。公開日が決まったら入れる。
    updatedAt: z.coerce.date().optional(),
  }),
});

export const collections = { journal, eraby };
