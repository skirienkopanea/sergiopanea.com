---
layout: ../../../layouts/Prose.astro
title: Your "marketing agent" isn't an agent
tip: 3
date: 2026-12-03
prompt: $ cat tip-03.md
kicker: "Tip #3"
summary: It's a chat with a job title, and it gives you more work, not less. Use a Project to decide and subagents to do the work.
description: Most "agents" are one chat doing everything. Learn the difference between a Claude Project and a subagent, with a real example from Panea Scheffer.
---

Your "marketing agent" isn't an agent. It's a chat with a job title. And it's giving you more work, not less.

## Project vs subagent

Claude works best as a team, not an assistant.

- A **Project** is where you think and decide with Claude.
- A **subagent** is a worker it hands one job to, with its own tools and model, so you don't watch every step.

Not sure where agents, subagents and skills fit? See the [cheat sheet](/resources/cheat-sheet).

## A real example: Panea Scheffer

At [Panea Scheffer](https://paneascheffer.com/en/), the buyer's agent service run by Magdalena Panea Scheffer, everything used to run in one Claude Project: fetching market data, writing posts, tweaking the CSS and pasting calculators into posts.

So I split it into a team:

- **Main project:** writes the content, gets her approval, then delegates.
- **Data subagent:** keeps every town's market data and tax rates up to date.
- **Features subagent:** builds reusable tools, like buying-costs and mortgage calculators.
- **Design subagent:** owns the website's look.

Before, every figure was typed into each post by hand. Now Magdalena approves one report, and every page updates.

I also moved the repetitive work to Sonnet, a cheaper model. She compared her usage before and after: about 75% fewer tokens.

## The bigger win: every subagent stays in its lane

- New colour palette? Change it once, and every post follows.
- New buying-costs calculator? Built once, reusable in any post, in all 8 languages of the site.

## Before and after

Before:

```
You're my marketing agent. Handle my posts, my website and my numbers.
```

After:

```
Create a data subagent on Sonnet. Get the latest figures for every town from the INE, the notaries and our other market sources. Read-only: report the changes for my approval.
```

## The rule

**Projects for judgement. Subagents for lanes.**

The point isn't getting Claude to do more. It's spending less of your time on work that never needed you.

What's the most repetitive task you'd love to hand off?

[Read the original post on LinkedIn →](https://www.linkedin.com/feed/update/urn:li:activity:7534360056709050370/)
