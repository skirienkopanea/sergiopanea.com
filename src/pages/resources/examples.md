---
layout: ../../layouts/Prose.astro
title: Examples
prompt: $ ls ./resources/examples
description: Real projects built with AI, including this website, built in public.
---

## sergiopanea.com: this website

Built in public with AI, from the first question to the first deploy.

- **The plan:** I didn't write it. AI interviewed me (goal, audience, constraints, what "done" means), and I made the decisions.
- **The domain:** I wanted kpanea.com. AI pushed back: people remember and search first names.
- **The hosting:** we compared WordPress, a VPS and Cloudflare Pages. A static site on Cloudflare Pages won: free hosting, nothing to maintain.
- **The design:** the first version looked like a dark terminal. In December I swapped it for this one, inspired by Alicante: the sea, the waves of the Explanada and the castle of Santa Bárbara.
- **The code:** an [Astro](https://astro.build) site in a [public repo](https://github.com/skirienkopanea/sergiopanea.com), with AI as co-author on the commits.

The full story is on LinkedIn, one part at a time.

### Build your own: the interview prompt

This is the prompt that started it all. Paste it into a new AI chat with your project files and let the assistant interview you before anything gets built.

```
I want to build a personal website. Don't build anything yet. First, interview me so you can plan it properly.

Group your questions by topic, number them, and suggest a default answer in brackets wherever you have one, so I can answer "default" and move on. Ask more questions rather than fewer: I can always skip some.

Cover at least:

1. The brief: what I want to achieve, why it matters, the constraints it needs to respect (budget per month and one-off, time I can spend, deadline, tools I won't use), what the expected outcome looks like the day it goes live, and how we'll know the first draft is complete ("done means").
2. Audience: who the site is for, and what I want a visitor to do.
3. Scope: which pages are real in the first version and which can wait.
4. Domain: which name, and whether it's easy to say, spell and remember. Push back if my idea isn't good.
5. Hosting and stack: compare at least a WordPress host, a VPS and free static hosting, with current prices, effort to maintain, and how easy it is to move later. Recommend one.
6. Brand: colors, fonts, the feeling I want, a photo, and whether you should propose design options.
7. Content: my bio or CV, what I offer, social links, and which clients or projects I can name publicly.
8. Languages.
9. Legal: what my country requires (legal notice, privacy policy, cookies), and whether I want analytics.
10. Email: which address visitors should write to.
11. Things only I can do (buy the domain, create accounts, send files), so I know my to-do list.

When I've answered, give me: a one-page brief with the decisions, a sitemap, a comparison table for the hosting options, and three different design directions to choose from. Only after I've chosen, build the first draft.
```

What changed for me because of this interview: my domain, my hosting (from a paid plan to free) and my design.

## Panea Scheffer: AI assistants for a family business

[Panea Scheffer](https://paneascheffer.com) is my family's personal buyer service on the Costa Blanca: we help people find a home across the whole market, not just the portals.

- The website runs on WordPress in 8 languages.
- Two AI assistants work on the site, each with its own account and its own boss: one works for me, the other for the managing director.
- Each assistant logs every change it makes, and the site is backed up to Git once a day, so every change can be traced and undone.

Lesson: give each AI assistant a clear role, clear permissions and a paper trail, the same way you would onboard a new colleague.

### From one Project to a team of subagents

At first, everything ran in one AI project: fetching market data, writing posts, tweaking the CSS and pasting calculators into posts. So I split it into a team:

- **Main project (the assistant):** writes the content, gets the managing director's approval, then delegates.
- **Data subagent:** keeps every town's market data and tax rates up to date, from one source of truth.
- **Features subagent:** builds reusable tools, like buying-costs and mortgage calculators.
- **Design subagent:** owns the website's look: one palette, one set of styles.

What changed:

- Figures used to be typed into each post by hand. Now she approves one report and every page updates.
- The repetitive work runs on a less expensive model. Measured before and after: about 75% fewer tokens.
- Every subagent stays in its lane. A new palette is changed once, and a calculator is built once and reused in every post, in all 8 languages.
- The subagents are read-only by default. They only change the site after the main project gets a yes.

Lesson: a Project is your assistant, where you think and decide; a subagent is a worker it hands one job to. More in [Tip #3](/resources/tips/your-marketing-agent-isnt-an-agent), and example subagent prompts on the [prompts page](/resources/prompts#7-a-team-of-subagents).
