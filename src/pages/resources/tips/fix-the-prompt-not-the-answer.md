---
layout: ../../../layouts/Prose.astro
title: Fix the prompt, not the answer
tip: 5
date: 2026-12-07
prompt: $ cat tip-05.md
kicker: "Tip #5"
summary: Every "no, not like that" stays in the chat and makes the next answer worse. Rewind to the prompt that went wrong and fix it there.
description: Stop stacking corrections in a Claude chat. Rewind to the prompt that went wrong, fix it and run it again.
---

You keep patching the answer instead of fixing the prompt. Every "no, not like that" you type makes the next answer worse.

## The loop

We all fall into it:

- Ask for something.
- It goes the wrong way.
- "Shorter." "No, more formal." "Keep the intro from before." "Why did you drop the table?"

Ten messages later the chat is full of instructions that contradict each other, and Claude is trying to follow all of them at once.

## Why it happens

**Every correction stays in the context.** Claude rereads the whole conversation on every turn, including the wrong draft and every half-instruction you added to fix it.

## The fix: rewind, don't patch

Go back to the message where things went wrong, fix that prompt and run it again.

- **In the Claude app:** edit your earlier message.
- **In Claude Code:** type /rewind, or press Esc twice.

## Before and after

Before (message 7):

```
Ok but shorter, and not so salesy, and keep the bullet points from version 2, and in English not Spanish
```

After (message 1, edited):

```
Write a 120-word product update for customers, in English. Plain and factual, not salesy. Three bullet points: what changed, why, and what they need to do.
```

## The rule of thumb

- **Small fix?** Just say it.
- **Wrong direction?** Rewind and fix the original prompt.
- **The chat is a mess?** Start a fresh one.

What's the longest correction loop you've been stuck in?
