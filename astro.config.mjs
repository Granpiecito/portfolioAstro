import { defineConfig } from 'astro/config';

import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://ljean.is-a.dev",
  // One canonical form per URL ("/es/", never "/es"). vercel.json redirects the other form.
  trailingSlash: "always",
  integrations: [
    tailwind(),
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", es: "es" },
      },
    }),
  ],
  i18n: {
    locales: ["es", "en"],
    defaultLocale: "en",
    routing: {
        prefixDefaultLocale: false
    }
  }
});
