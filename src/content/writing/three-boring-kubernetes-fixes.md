---
title: Three boring Kubernetes fixes
description: How my team's deploys went from over 30 minutes to under 5, without a rewrite.
date: 2026-11-29
illustration:
  src: /writing/three-boring-kubernetes-fixes/illustration.svg
  alt: "Three deployment packages travel in parallel, each trailing a set of speed lines."
socialImage:
  src: /writing/three-boring-kubernetes-fixes/cover.png
  alt: "Three boring Kubernetes fixes by Amod Dhopavkar"
---

A deploy of one of our production services used to take more than 30 minutes. Push a change, start the pipeline, go do something else. If it failed near the end, you lost the afternoon.

Now it takes under 5. Build times across the team's Kubernetes services dropped by 40–50%. None of it came from a new platform or a rewrite. It came from three fixes that are, honestly, a bit boring.

## 1. Stop installing Java on every build

Every build started by pulling a plain base image and setting up the JDK on top of it. Same JDK, same steps, every time, for every service.

So I built a base image with the JDK already in it and pointed our services at it. The setup now happens once, when the base image is built, instead of on every commit. Builds went from over 200 seconds to under 80.

## 2. Stop making steps wait for each other

Rollouts were slow for a quieter reason. The pipeline ran its steps one after another, each waiting for the last to finish. But many of them didn't depend on each other at all. They were in a line because that's how they had been written, not because they had to be.

I mapped out what actually needed what, and let the independent steps run in parallel. Nothing about the steps themselves changed. They just stopped standing in a queue.

## 3. Reload passwords instead of restarting

Database passwords rotate on a schedule, which is good. But our services only read them at startup, so every rotation meant a restart.

Now the services watch the secret in Vault and pick up the new password when it changes. Rotation went from a chore to something nobody has to think about.

## Why boring is the point

None of it was clever. Each one was a small change to something everyone had stopped noticing because it had always been slow.

That's usually where the time goes. Not in the hard problems, but in the waits people have quietly accepted. If a step in your pipeline makes you go get coffee, it's worth asking why it does that every single time.
