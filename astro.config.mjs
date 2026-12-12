import { defineConfig } from "astro/config";
import partytown from '@astrojs/partytown';

export default defineConfig({
  site: "https://straykerpl.github.io/blog/",
  base: "/blog",
  integrations: [
    partytown({
      config: {
        forward: ["dataLayer.push"],
      }
    })
  ],
  security: {
    csp: {
      scriptDirective: {
        resources: ["'self'", 'https://www.googletagmanager.com/gtm.js', 'https://straykerpl.github.io/blog/gtm.js', 'https://skrypt-cookies.pl/id/95b3adf4cbe9d456.js']
      },
    }
  },
});