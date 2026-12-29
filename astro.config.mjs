import sitemap from "@astrojs/sitemap"
// @ts-check
import { defineConfig } from "astro/config"

export default defineConfig({
  site: "https://amoddhopavkar.com",
  integrations: [sitemap({ filter: page => !new URL(page).pathname.startsWith("/books/") || new URL(page).pathname === "/books/" })],
  trailingSlash: "ignore",
  build: {
    // Inline small stylesheets so the page renders in a single request.
    inlineStylesheets: "auto",
  },
})
