import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site, eraby } from "./src/site-config";

export default defineConfig({
  // 正規ホストは src/site-config.ts の site.url に一本化している（canonical・サイトマップ・構造化データが同じ値を使う）。
  // 実際に開けるホスト（www.anty.jp）と必ず一致させること。
  site: site.url,
  integrations: [
    // ページ追加時の手動メンテを不要にするため sitemap は自動生成する。
    // noindex のページ（事業別のお問い合わせ、送信完了、公開前の Eraby のページ）は載せない。404 は Astro 側で除外される。
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        if (pathname.startsWith("/eraby/")) return eraby.published;
        return !/\/contact\/.+/.test(pathname);
      },
    }),
  ],
  // 旧 next.config.mjs の trailingSlash: true に合わせる
  trailingSlash: "always",
  // /about/index.html の形で書き出す
  build: { format: "directory" },
  // 旧URL。リニューアルで /business/accessory/ に改名した
  redirects: {
    "/business/handmade/": "/business/accessory/",
  },
});
