---
layout: ../../../layouts/Prose.astro
title: Let Claude interview you before it builds anything
tip: 2
date: 2026-12-03
prompt: $ cat tip-02.md
kicker: "Tip #2"
summary: Managers leave out context their team already knows. Claude doesn't know it. Let it ask.
description: Managers delegate well, but they leave out context their team already has. The fix is to let Claude interview you first.
---

In [Tip #1](/resources/tips/prompt-like-a-manager) I said engineers should prompt like managers. Once they do, they have both skills: the big picture and the details. Now managers need to catch up.

## The manager's blind spot

When you delegate to your team, you leave out a lot. It works, because your team already knows the client, the history and what "good" looks like.

Claude knows none of that. So a brief that works perfectly for someone you've worked with for years gets you a generic answer from Claude.

## The fix: let Claude interview you

Before a big task, add one line:

```
Before you start, ask me the questions you need to do this well.
```

Then answer them, and let Claude challenge your ideas before it builds anything.

## It works on real projects

I used this to build this website. I didn't write a single line of code: I answered Claude's questions, Claude did the building and the clicking, and I approved each step. About an hour of answering questions, and the site was live the same evening.

Along the way, one question changed my domain name, another one cut my hosting bill to zero, and one saved me from a legal mistake I didn't know I was making.

You don't need to know anything about code, Git, domains, email or DNS. You need good answers to good questions.

The full interview prompt I used is on the [examples page](/resources/examples).

[Read the original post and the carousel on LinkedIn →](https://www.linkedin.com/feed/update/urn:li:activity:7534043482135416832/)
