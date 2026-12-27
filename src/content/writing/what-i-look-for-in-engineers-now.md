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

Suppose I type *I can make it on Friday* in an email, glance at my calendar and change *can* to *can't*. I wait for the word *Saved* to appear and close the tab.

When I reopen the draft, I can make it on Friday again.

Both engineers spend an afternoon trying to reproduce this. Between them, they've made and cancelled several hundred plans for Friday. The draft is correct every single time.

At five, the first engineer closes the ticket. *Unable to reproduce.*

The second comes back the following morning determined to make it fail every single time.

They try slowing down the network. All this does is make them wait considerably longer for the correct draft.

Then it occurs to them that they've been slowing down *both* saves.

They write a little test that holds up the first autosave until the second one has gone through. The older draft overwrites the newer one.

I'm free on Friday.

They get the editor to wait for each save to finish before sending the next one. The test passes. A few days later, the bug turns up again.

It turns out I had the same draft open in two tabs. Each was rather diligently sending one save at a time.

Eventually, they give each draft a version number. If a tab tries to overwrite a newer version, the server rejects the save and the editor lets me choose between the two drafts.

They try it again with two tabs open and the saves arriving in the wrong order. This time, my *can't* survives.

If I were interviewing the second engineer, I'd quite like to know what they tried between five o'clock that afternoon and their first failing test.

## A thousand days later

Technical depth still matters enormously. Anyone who's spent enough time reviewing AI-generated code will appreciate the occasional luxury of knowing what they're doing.

But I suspect we're entering a period in software engineering where the returns on individual effort are going to be unusually high.

And frankly, I find that rather exciting.

Looking back at those thousand days of LeetCode, I think I was inadvertently preparing for the very quality I'd eventually look for in someone else.
