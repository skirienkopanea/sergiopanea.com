---
layout: ../../../layouts/Prose.astro
title: "Stop moving your projects every time a new model comes out"
tip: 10
date: 2026-12-22
kicker: "Tip #10"
summary: "Keep your instructions, your log and your design file in the cloud, and point Claude, ChatGPT and Gemini to them."
description: "Copying your context from one AI tool to the next is wasted work. Keep it in the cloud and use Claude, ChatGPT and Gemini on the same project."
---

You're using Claude wrong: you move your projects by hand every time a new model comes out.

You went from Opus 5.5 to Gemini Neon. Then to ChatGPT Astra 6.3. Now you're back with Claude on Opus 5.6.

That's totally fine. I did the same.

But you copied your context from one tool to the next. Your rules, your tone, your project history, pasted again and again.

I didn't. **My context doesn't live in any AI tool. It lives in the cloud.**

## The setup

It's almost embarrassingly simple:

- **One instructions file in the cloud,** with my rules and how I work.
- **The project instructions in Claude, ChatGPT and Gemini** all point to that file.
- **A log and a design file,** also in the cloud. All agents are instructed to log their changes there.

## Before and after

Before:

```
Compact the whole project into a handoff file for Astra 6.3. Then compact again the whole project for Opus 5.6
```

After, with the project instructions in a shared cloud repository:

```
Hi Claude/ChatGPT/Gemini, continue the work of the last agent.
```

So switching costs me nothing. And I don't even have to switch: I can use all three at the same time without losing the thread.

## The rule

**Models change every few weeks. Your context shouldn't have to move with them.**

Where does your context live right now: in your files, or trapped in one chat app?

Want to set up a shared project? Start with the [prompts page](/resources/prompts).
