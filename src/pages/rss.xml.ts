import rss from "@astrojs/rss"
import type { APIContext } from "astro"
import { publishedPosts, feedBody } from "../lib/content"
import { profile } from "../data/profile"

export async function GET(context: APIContext) {
  const posts = await publishedPosts()
  const site = context.site ?? new URL("https://amoddhopavkar.com")
  return rss({
    title: `${profile.name}: writing`,
    description: "Notes on software, habits and the things I build.",
    site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      content: feedBody(post, new URL(`/writing/${post.id}/`, site)),
      pubDate: post.data.date,
      link: `/writing/${post.id}/`,
    })),
  })
}
