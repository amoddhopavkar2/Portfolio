import { readFileSync, readdirSync } from "node:fs"
import { parse } from "parse5"

const files = new Set(readdirSync("dist", { recursive: true }))
const pages = new Map()
const links = []
const errors = []
const site = "https://amoddhopavkar.com"

for (const file of files) {
  if (!file.endsWith(".html")) continue
  const ids = new Set()
  pages.set(file, ids)
  let headings = 0
  function visit(node) {
    const attrs = Object.fromEntries((node.attrs ?? []).map(a => [a.name, a.value]))
    if (node.tagName === "h1") headings++
    if (attrs.id) {
      if (ids.has(attrs.id)) errors.push(`${file} repeats #${attrs.id}`)
      ids.add(attrs.id)
    }
    if (node.tagName === "script" && attrs.type !== "application/ld+json") {
      errors.push(`${file} contains client JavaScript`)
    }
    const target = attrs.href ?? attrs.src ?? (attrs.property === "og:image" ? attrs.content : undefined)
    if (target) links.push({ file, target })
    // Astro emits comma-separated local image candidates with width or density descriptors.
    for (const candidate of attrs.srcset?.split(",") ?? []) {
      const [src] = candidate.trim().split(/\s+/)
      if (src.startsWith("/")) links.push({ file, target: src })
    }
    node.childNodes?.forEach(visit)
  }
  visit(parse(readFileSync(`dist/${file}`, "utf8")))
  if (headings !== 1) errors.push(`${file} has ${headings} h1 elements`)
}

for (const { file, target } of links) {
  const url = new URL(target, site + "/" + file.replace(/index\.html$/, ""))
  if (url.origin !== site) continue
  let path = decodeURIComponent(url.pathname.slice(1))
  if (!path || path.endsWith("/")) path += "index.html"
  if (!files.has(path) || (url.hash && !pages.get(path)?.has(decodeURIComponent(url.hash.slice(1))))) {
    errors.push(`${file} has a broken link to ${target}`)
  }
}

if (errors.length) throw new Error(errors.join("\n"))
console.log(`Checked ${pages.size} pages for headings, unique IDs, static HTML and internal links.`)
