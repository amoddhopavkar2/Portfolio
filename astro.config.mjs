// @ts-check
import sitemap from "@astrojs/sitemap"
import { defineConfig } from "astro/config"

export default defineConfig({
  site: "https://amoddhopavkar.com",
  integrations: [
    sitemap({
      filter: page => {
        const { pathname } = new URL(page)
        return pathname === "/books/" || !pathname.startsWith("/books/")
      },
    }),
  ],
  trailingSlash: "ignore",
  build: {
    // Inline small stylesheets so the page renders in a single request.
    inlineStylesheets: "auto",
  },
})
