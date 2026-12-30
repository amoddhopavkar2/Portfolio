---
title: What I look for in engineers now
description: I spent a thousand days getting better at answering interview questions. Then I got stuck on one of my own.
date: 2026-12-24
illustration:
  src: /writing/what-i-look-for-in-engineers-now/illustration.svg
  alt: "A magnifying glass reveals a bug hidden among lines of code."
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

## What happens after the first prompt?

Suppose both engineers sit down after lunch with the same AI model and a particularly difficult engineering problem. By two o'clock, they've both got something that *almost* works.

The first engineer tries a few more prompts, gets much the same result and moves on.

The second is rather bothered by the word *almost*.

Why does it work a hundred times in a row and fail on the hundred and first?

They show the AI what went wrong.

*Can you write a test that makes this fail every time? Leave the implementation alone for now.*

Once they can reproduce the failure, they ask for a fix. The test passes.

On reviewing the changes, they discover that the AI has rather helpfully changed what the test expects.

*Put the test back. Now fix the code.*

This time the original test passes. Reading through the new code, they spot an assumption they'd made themselves. What happens if it doesn't hold?

They write another test. It fails.

That edge case goes into the next prompt. A few rounds of this and the solution passes all their new tests as well as the entire existing test suite.

It's still the same afternoon.

If I were interviewing that engineer, I'd quite happily spend the entire hour finding out what it took to get rid of *almost*.

## A thousand days later

Technical depth still matters enormously. Anyone who's spent enough time reviewing AI-generated code will appreciate the occasional luxury of knowing what they're doing.

But I suspect we're entering a period in software engineering where the returns on individual effort are going to be unusually high.

And frankly, I find that rather exciting.

Looking back at those thousand days of LeetCode, I think I was inadvertently preparing for the very quality I'd eventually look for in someone else.
