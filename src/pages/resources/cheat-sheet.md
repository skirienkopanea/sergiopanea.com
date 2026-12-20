---
layout: ../../layouts/Prose.astro
title: "Cheat sheet: skills, Projects, agents and subagents"
prompt: $ cat cheat-sheet.md
kicker: "Free cheat sheet"
description: What's the difference between an AI skill, a Project, an agent and a subagent? One table, real examples, and how to keep agents safe.
---

**A skill describes how to do a task. A project holds the context. Agents and subagents carry out the work.**

People call almost anything an "agent", from a chat with a job title to a team of workers. The useful questions are simpler: who starts the work, who decides the steps, and what the worker may touch.

## The building blocks

| | What it is | Started by | Use it for |
| --- | --- | --- | --- |
| **Skill** | Know-how: a set of instructions | You or your assistant | Know-how you repeat |
| **Project** | A workspace where you think and decide with AI | You, in a chat | Work that needs your judgement |
| **Agent** | A worker that reaches a goal on its own, with tools | A schedule or a trigger | Work that runs without you |
| **Subagent** | A worker an agent hands one job to, with its own context | The main agent | Isolated, parallel or repetitive work |
| **Scheduled task** | How you run an agent on a schedule | A clock | Running an agent on time |
| **One-off reminder** | A message delivered later; decides nothing | A date and time | Not forgetting something |
| **Automation (no AI)** | Plain code that does the same thing every time | A schedule or an event | Repetitive work that needs no judgement |

They combine: an agent can hand jobs to subagents, and all of them can use the same skill.

## Real examples

- **Skill:** the steps and style rules for my LinkedIn posts, so any chat can draft one. [Copy it here](/resources/skills#draft-linkedin-post-drafts).
- **Project:** my LinkedIn content Project, where I pick the angle and approve every post.
- **Agent:** my morning brief. Every day at 07:18 it reads my email, calendar and to-do lists and sends me a summary. [Copy it here](/resources/morning-brief). More on the [agents page](/resources/agents).
- **Subagent:** the data worker for [Panea Scheffer](https://paneascheffer.com/en/). It reads market statistics on a cheaper model and reports changes for approval, read-only. See [Tip #3](/resources/tips/your-marketing-agent-isnt-an-agent).
- **Automation:** a free script that saves two electricity meters' readings every night, so an agent can split the bill when it arrives.

## Automation or subagent?

An automation follows fixed steps; a subagent decides its own steps.

- **Automation:** free, predictable, can't be tricked by what it reads. Breaks when something unexpected happens.
- **Subagent:** adapts to a new email layout or a missing field. Costs tokens on every run and can be tricked by what it reads.

Use an automation whenever the job needs no judgement. A good pattern: the automation collects the data, and an agent only steps in where judgement is needed.

## Keep your agents safe

An attack on an agent needs three things in one worker: your private data, content anyone can write (emails, web pages) and a way to send things out. Make sure no single worker has all three.

1. **Readers can't send.** Workers that read email or the web only report back.
2. **Limit tools, don't just instruct.** Give each worker only the tools its job needs. An instruction can be talked around; a missing tool can't.
3. **Fixed recipients.** Results only go to your own address.
4. **Never follow links from emails.** Summarize the email; don't open what it points to.
5. **Approve anything with consequences.** Emails to other people, payments and deletions wait for your yes.

I learned rule 2 the hard way: a helper in my own morning brief sent an email it was told never to send.

Got a question this sheet doesn't answer? Ask me on [LinkedIn](https://www.linkedin.com/in/sergiopanea/).
