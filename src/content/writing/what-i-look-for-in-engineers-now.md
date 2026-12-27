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

Suppose I start an email with *Friday works for me.*

I check my calendar, change *Friday* to *Monday*, wait for the word *Saved* to appear and close the tab.

I reopen the draft. *Friday works for me.*

Two engineers spend the afternoon trying to get this to happen again. Between them, they reschedule the meeting a few hundred times. It stays on Monday.

At five, the first engineer closes the ticket. *Unable to reproduce.*

The second comes back the next morning and looks at how the app saves drafts. It automatically sends a copy to the server after each edit. In my case, that's one copy saying *Friday* and another saying *Monday*.

*What if Friday arrived after Monday?*

The engineer tries slowing down the connection. Both copies take longer to arrive, but they still arrive in order.

So they write a test that delays only the first copy.

The server saves *Monday*. A moment later, the older copy arrives and overwrites it with *Friday*.

They can now reproduce the bug every single time.

They make the app wait for the first save to finish before sending the next one. The test passes.

A few days later, I report the same bug.

This time I had the draft open in two tabs. I changed Friday to Monday in one tab. Then I fixed a typo in the other, which still said Friday.

Saving the typo correction put the meeting back on Friday.

The first fix kept the saves in order within a single tab. Neither tab knew what the other was doing.

So the engineer gives each draft a version number. Now the server can tell when a tab is editing an old copy.

I try it again. This time, when I fix the typo in the old tab, the app shows me the newer draft and asks me to make the correction there. The meeting stays on Monday.

If I were interviewing that engineer, I'd quite like to hear what they did when Friday came back the second time.

## A thousand days later

Technical depth still matters enormously. Anyone who's spent enough time reviewing AI-generated code will appreciate the occasional luxury of knowing what they're doing.

But I suspect we're entering a period in software engineering where the returns on individual effort are going to be unusually high.

And frankly, I find that rather exciting.

Looking back at those thousand days of LeetCode, I think I was inadvertently preparing for the very quality I'd eventually look for in someone else.
