---
layout: ../../../layouts/Prose.astro
title: Prompt like a manager, not like an engineer
tip: 1
date: 2026-12-01
prompt: $ cat tip-01.md
kicker: "Tip #1"
summary: Tell Claude what you need and when it's done, not how to do it.
description: Engineers tend to tell Claude how to do the job. Managers tell it what the job is. Here's why the second works better.
---

If you're a software engineer, there's a good chance your manager is better at using Claude than you are.

Managers have spent years learning how to delegate. They don't tell their team which function to write or which library to use. They explain what needs to happen, why it matters, when it's needed, and what success looks like. Then they let the team figure out how to get there.

That's exactly how Claude works best.

Engineers tend to do the opposite. We're so used to thinking in terms of implementation that we prompt Claude like it's a junior developer.

## Prompt like a manager

Tell Claude:

- **What** you want to achieve
- **Why** it matters
- What **constraints** it needs to respect
- What the expected **outcome** looks like
- How you'll know the task is **complete**

Be strict about the requirements. Be flexible about the implementation.

## Example

❌ The engineer's prompt:

```
Write a Python script that reads a CSV with pandas, loops through the rows, and sends an email using smtplib.
```

✅ The manager's prompt:

```
Every Monday, my 40 clients should receive a reminder about their unpaid invoices. The data is stored in this CSV. Emails must be sent from my Outlook account and sound friendly and personal, not robotic. The task is complete when I can run a single command, send all the reminders, and get a summary showing who received what.
```

Same task. Completely different approach. Much better starting point.

## What about the details?

I still make the big-picture architecture decisions myself. And as people pointed out in the comments on LinkedIn, in a real codebase the sweet spot is the manager's prompt plus your guardrails: approved libraries, conventions, and "check with me before big design decisions". Those are constraints, and constraints belong in the brief.

[Read the original post and the discussion on LinkedIn →](https://www.linkedin.com/in/sergio-kirienko/)
