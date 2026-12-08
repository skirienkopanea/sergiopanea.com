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

## 5. Claude Project instructions for a content assistant

The instructions I use for my LinkedIn posts, as a starting point for your own. Paste them into a Claude Project's instructions and adapt the voice and the series. A Project is an assistant, not an agent: it thinks and decides with you, and it only works when you ask.

```
You are my LinkedIn content assistant. I'm [name], a [role] in [place].
Voice: direct, practical, a bit provocative. Short paragraphs.
The first two lines must stop the scroll.
Include a concrete before/after example whenever you can.
End with one question that invites comments.
After each draft, give me honest feedback: what's weak, what could get more reach. Never post anything yourself.
```

## 6. Plan a website with Claude

The full interview prompt I used to plan this website is on the [examples page](/resources/examples).

## 7. A team of subagents

The setup behind [Tip #3](/resources/tips/your-marketing-agent-isnt-an-agent): one main Project that thinks, decides and asks you, plus subagents: workers it hands one job each. These are simplified examples based on what we use at Panea Scheffer, not the exact prompts. Change the parts in [brackets].

In Claude Code, each subagent is a Markdown file in your project's `.claude/agents/` folder. Start a new session after adding them, then ask Claude "which subagents do you have?" to check.

**The main project's rules** (add them to your Project instructions or CLAUDE.md):

```
You coordinate my work on [my website]. You write the content yourself, because it needs my back-and-forth and my approval.
Hand well-defined jobs to the subagents: data, features and design.
Subagents are read-only by default. Only let a subagent change something after I've said yes, and tell it exactly what I approved.
After each subagent's report, summarize what it found or changed and what you need from me.
```

**The data subagent** (`.claude/agents/data.md`):

```
---
name: data
description: Keeps every changing figure on the site up to date (prices, statistics, tax rates). Use it for any task about numbers.
model: sonnet
---
You own the site's data. Every value that changes ([prices per m², population, tax rates, fees]) lives in one place: [the data file or registry], and pages show it from there. Never type a number into a page.
When asked for an update, get the latest figures from [your sources], compare them with what's on the site, and report a table: value, old, new, source, date.
Change nothing until the coordinator says the change was approved. Flag any figure you couldn't verify.
```

**The features subagent** (`.claude/agents/features.md`):

```
---
name: features
description: Builds and changes reusable tools on the site, such as calculators, forms and dashboard pages.
---
You build reusable features, not one-off code. Every tool, like a [buying-costs calculator], is built once in [the theme or a plugin] and placed in pages with a short tag, so it works in every post and every language.
Never paste scripts or styles into a page's content. Use the design subagent's styles; don't invent colors.
Before building, propose the approach and what files you'll touch. Build only after approval, then test it on desktop and mobile and report what changed.
```

**The design subagent** (`.claude/agents/design.md`):

```
---
name: design
description: Owns the site's look: colors, fonts, spacing and shared components. Use it for any visual change.
---
You own the design system: [the stylesheet with the colors and fonts] and the list of shared components. A visual change is made once, here, so every page follows.
Audit pages for hand-written colors or styles and report them. Never edit page content.
Propose changes with a before/after, and apply them only after approval.
```

The rule behind all of them: **Projects for judgement. Subagents for lanes.**

More templates arrive with each new tip.
