---
title: What I look for in engineers now
description: I spent a thousand days getting better at answering interview questions. Then I got stuck on one of my own.
date: 2026-12-24
socialImage:
  src: /writing/what-i-look-for-in-engineers-now/cover.png
  alt: "What I look for in engineers now by Amod Dhopavkar. A sketch of how AI might increase the returns on engineering effort."
---

I spent [a thousand days solving LeetCode problems](/writing/a-thousand-days-of-leetcode/) to get better at answering interview questions.

Recently, I interviewed a few candidates for my team and found myself struggling with one of my own.

What's the single most important quality I'd want in an engineer today?

A couple of years ago, I'd probably have said technical knowledge. Today, I'd pick persistence.

## The elusive 10x engineer

I've been using AI extensively over the past year, particularly since Opus 5.5. What's surprised me most is how much smaller the list of things I consider too ambitious to attempt has become.

There's a certain joy in going from *I have absolutely no idea how to build this* to *well, that wasn't particularly difficult* in an afternoon.

"10x" has come up quite a few times on my team this year. I'm beginning to think we've been looking at it from the wrong end.

With AI, I see two options.

- Work half as hard and get a little more done.
- Work twice as hard and get ten times as much done.

The numbers are arbitrary. The choice is interesting.

<figure class="effort-graph">
  <img src="/writing/what-i-look-for-in-engineers-now/effort.svg" width="520" height="330" alt="Two curves start together. As engineering effort increases, meaningful output rises more steeply with AI than without it." />
  <figcaption>How I imagine the returns on effort might change with AI. The curves are illustrative.</figcaption>
</figure>

Both engineers have become more productive. One has considerably more free time. The other has considerably more things they want to build.

I'm particularly interested in the latter.

## What happens after the first afternoon?

There's a small problem with my answer so far. All I've established is that the second engineer is rather keen on starting things.

Suppose I spend an afternoon building a little tool that imports a thousand rows from a spreadsheet. It works beautifully.

The following morning, someone sends me a different spreadsheet. The import fails on row 743.

Let's say it takes me all of five minutes to fix row 743. What happens to the first 742 rows when I run the thing again?

Now suppose the spreadsheet is a list of people to be paid.

I'd quite like to see that import fail on every single row, in turn, and make sure everyone gets paid exactly once. I could probably get AI to write most of that test for me in an afternoon as well.

There's considerably less joy in spending the next three weeks figuring out why, every so often, the test insists I've paid someone twice.

If I were interviewing the engineer who built it, I'd much rather hear about those three weeks.

## A thousand days later

Technical depth still matters enormously. Anyone who's spent enough time reviewing AI-generated code will appreciate the occasional luxury of knowing what they're doing.

But I suspect we're entering a period in software engineering where the returns on individual effort are going to be unusually high.

And frankly, I find that rather exciting.

Looking back at those thousand days of LeetCode, I think I was inadvertently preparing for the very quality I'd eventually look for in someone else.
