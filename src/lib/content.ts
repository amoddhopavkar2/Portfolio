import { parseFragment, serialize, type DefaultTreeAdapterTypes } from "parse5"
import { getCollection, type CollectionEntry } from "astro:content"

// Dates in lists and metadata: 2026-12-24. Prose and essay headers spell the month out.
export const isoDate = (d: Date) => d.toISOString().slice(0, 10)

export async function publishedPosts() {
  return (await getCollection("writing", ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
}

export const hasNotes = (book: CollectionEntry<"books">) => Boolean(book.body?.trim())

// Books with a `pick` line, most recently read first.
export async function pickedBooks() {
  return (await getCollection("books"))
    .flatMap((book) => {
      const { id, data: { title, pick, read } } = book
      return pick ? [{ href: hasNotes(book) ? `/books/${id}/` : `/books/#${id}`, title, pick, read }] : []
    })
    .sort((a, b) => b.read.valueOf() - a.read.valueOf() || a.title.localeCompare(b.title, "en"))
}

type Element = DefaultTreeAdapterTypes.Element

// Only transform trusted Markdown rendered by Astro. Keep code samples and raw text intact.
function transform(entry: CollectionEntry<"writing" | "books">, visit: (el: Element) => void) {
  if (!entry.rendered) throw new Error(`Missing rendered HTML for ${entry.id}`)
  const tree = parseFragment(entry.rendered.html)
  function walk(parent: Element | DefaultTreeAdapterTypes.DocumentFragment) {
    for (const node of parent.childNodes) {
      if ("tagName" in node) {
        walk(node)
        visit(node)
      }
    }
  }
  walk(tree)
  return serialize(tree)
}

// Notes are written with ### headings. On a book's own page they sit directly under the h1.
export function bookNotes(book: CollectionEntry<"books">) {
  return transform(book, el => {
    if (el.tagName === "h3") el.nodeName = el.tagName = "h2"
  })
}

function headingText(node: DefaultTreeAdapterTypes.ChildNode): string {
  if ("value" in node) return node.value
  return "childNodes" in node ? node.childNodes.map(headingText).join("") : ""
}

export function essay(post: CollectionEntry<"writing">) {
  return transform(post, el => {
    const id = el.attrs.find(a => a.name === "id")?.value
    if (!id || !/^h[2-6]$/.test(el.tagName)) return
    const [link] = parseFragment('<a class="permalink">#</a>').childNodes
    if ("tagName" in link) {
      link.attrs.push(
        { name: "href", value: "#" + id },
        { name: "aria-label", value: "Link to " + headingText(el) },
      )
      link.parentNode = el
      el.childNodes.push(link)
    }
  })
}

export function feedBody(post: CollectionEntry<"writing">, url: URL) {
  return transform(post, el => {
    for (const attr of el.attrs) {
      if (attr.name === "href" || attr.name === "src") attr.value = new URL(attr.value, url).href
    }
  })
}
