import { defineConfig } from "astro/config";
import partytown from '@astrojs/partytown';

export default defineConfig({
  site: "https://straykerpl.github.io/blog/",
  base: "/blog",
  security: {
    csp: true,
  },
  integrations: [
    partytown({
      config: {
        forward: ["dataLayer.push"],
      }
    })
  ]
});