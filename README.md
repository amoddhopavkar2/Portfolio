# Portfolio

Source for [amoddhopavkar.com](https://amoddhopavkar.com): a personal site with essays, projects and reading notes built with [Astro](https://astro.build) and plain CSS, deployed on Netlify.

## Stack

- **Astro**: static HTML at build time; no client-side JavaScript is shipped.
- **Plain CSS**: typography and UI modeled on [sive.rs](https://sive.rs) (Georgia at 20px, a 60ch column, warm paper background, automatic dark mode) in `src/styles/global.css`.
- **Fonts**: Georgia (a system font) for body text; headings in Spectral SC (a small-caps face, like sive.rs), self-hosted via Fontsource, so there are no third-party requests.
- **Netlify**: builds from `main`; every pull request gets a deploy preview. Settings live in `netlify.toml`.

## Editing content

Edit [`src/data/profile.ts`](src/data/profile.ts) for shared profile details, impact numbers, experience, projects and skills. Keep these consistent with LinkedIn and the résumé. Update the dated Now page and other personal writing in `src/pages/`.

## Content files

| Path | What it is |
| --- | --- |
| `src/pages/index.astro` | The home page: a hand-written intro, then lists that update themselves (see below) |
| `src/content/writing/*.md` | Essays with a title, description and date. Set `draft: true` to hide a post. Use site-root paths for images. Social previews are 1200 × 630 PNGs in `public/writing/<slug>/`. |
| `src/content/books/*.md` | One file per book, seeded from the Goodreads "read" shelf (rating = stars × 2). Use `pick:` for a short recommendation and `favorite: true` for the favorites view. Add `takeaway:` or a Markdown body for notes. Covers go in `covers/` (`cover: ./covers/<slug>.jpg`), resized at build |
| `src/pages/404.astro` | Not-found page |
| `src/layouts/Base.astro` | `<head>`: SEO, link-preview tags, structured data |
| `public/resume.pdf` | Resume linked from the site |
| `public/og-image.png` | 1200×630 link-preview card for LinkedIn, Slack and X |

## How Home stays current

Home reads the same files as the other pages, so publishing a change updates both:

- **Recent writing**: the three newest published essays, with their descriptions.
- **Things I've built**: the first three projects in `profile.ts`, each with its `tagline`.
- **From my bookshelf**: the three most recently read books that have a `pick:`, plus the total book count.

The build fails if one of these lists is empty or a project has no `tagline`. Only the intro needs editing by hand.

## Local development

Requires Node.js 22.23.4 or later.

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # Astro and TypeScript diagnostics
npm run build    # runs the diagnostics, builds dist/ and checks internal links, IDs, headings and scripts
npm run preview  # serves dist/ locally
```

After a deploy that changes the title, description or preview card, run the URL through [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to refresh LinkedIn's cache.

## Project images

The ClauseGuard screenshot comes from its Chrome Web Store listing. DevCV shows the editor with sample data and links to its Jake’s Resume template thumbnail. PowerUp shows its sidebar HTML and CSS with illustrative Two Sum content.
