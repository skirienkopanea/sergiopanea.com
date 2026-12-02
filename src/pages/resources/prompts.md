---
layout: ../../layouts/Prose.astro
title: Prompts & templates
prompt: $ ls ./resources/prompts
description: Copy-paste prompts and templates for Claude, from project briefs to interview-me prompts.
---

Copy them, change the parts in [brackets], and make them yours.

## 1. The project brief ("done means")

Use it for any task bigger than a quick question. From [Tip #1](/resources/tips/prompt-like-a-manager).

```
Goal: [what you want to achieve]
Why: [why it matters, who it's for]
Constraints: [budget, tools, tone, deadlines, what it must not touch]
Outcome: [what the finished result looks like]
Done means: [how we'll both know the task is complete]
```

## 2. Interview me first

Most bad answers come from missing context. Let Claude ask for it.

```
Before you start, ask me the questions you need to do this well. Ask them one at a time, and suggest a default answer for each one so I can just say "default" when I don't care.
```

## 3. Challenge my plan

Claude is more useful as a critic than as a yes-man.

```
Here's my plan: [plan]. Before we build anything, tell me what's wrong with it, give me 3 alternative approaches with their trade-offs as a table, and recommend one.
```

## 4. Handover to a fresh chat

When a chat gets long or you want to switch models, start clean.

```
Write a handover summary I can paste into a new chat: the goal, the decisions we made and why, the current state, and the next steps. Leave out anything we tried and dropped.
```

## 5. Claude Project instructions for a content agent

The instructions I use for my LinkedIn posts, as a starting point for your own. Paste them into a Claude Project's instructions and adapt the voice and the series.

```
You are my LinkedIn content agent. I'm [name], a [role] in [place].
Voice: direct, practical, a bit provocative. Short paragraphs.
The first two lines must stop the scroll.
Include a concrete before/after example whenever you can.
End with one question that invites comments.
After each draft, give me honest feedback: what's weak, what could get more reach. Never post anything yourself.
```

## 6. Plan a website with Claude

The full interview prompt I used to plan this website is on the [examples page](/resources/examples).

More templates arrive with each new tip.
