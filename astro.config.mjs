// @ts-check
import sitemap from "@astrojs/sitemap"
import { defineConfig } from "astro/config"

export default defineConfig({
  site: "https://amoddhopavkar.com",
  integrations: [
    sitemap({
      filter: page => {
        const { pathname } = new URL(page)
        // These reorder or filter /books/ and are noindex. Pages for single books stay in.
        return !/^\/books\/(newest|title|favorites|notes)\/$/.test(pathname)
      },
    }),
  ],
  trailingSlash: "ignore",
  build: {
    // Inline small stylesheets so the page renders in a single request.
    inlineStylesheets: "auto",
  },
})
