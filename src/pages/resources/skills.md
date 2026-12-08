---
layout: ../../layouts/Prose.astro
title: Claude skills
prompt: $ ls ./resources/skills
description: Free Claude skills to copy and reuse, starting with the skill I use to draft my LinkedIn posts.
---

A skill is a folder of instructions Claude loads when a task needs it, so you explain a workflow once and reuse it forever.

## LinkedIn post drafts

The skill I use every time I ask Claude for my next LinkedIn post. It reads my content calendar, picks the next post that isn't done yet, and writes a draft I can paste straight into LinkedIn, followed by honest feedback.

What it handles:

- **Two series that take turns:** standalone tips and an ongoing story told in parts.
- **A content calendar** with three sheets: Calendar (dates and statuses), Tip bank (ideas) and Story plan (episodes).
- **Paste-ready formatting:** bold key phrases, and a line containing only `&nbsp;` between paragraphs, because a normal blank line gets lost when you copy into LinkedIn.
- **Your voice:** hook, short paragraphs, a before/after example, one question at the end.

This is a simplified version of mine. Change the parts in [brackets].

### How to install it

1. Create a folder called `linkedin-post-drafts` with a file called `SKILL.md` inside, and paste the text below into it.
2. **Claude Code:** put the folder in `.claude/skills/` in your project (or `~/.claude/skills/` for all projects).
3. **Claude app:** zip the folder and upload it in the Skills section of your settings.
4. Ask Claude for "my next LinkedIn post". It should pick up the skill on its own.

### The skill

````
---
name: linkedin-post-drafts
description: Use when I ask for my next LinkedIn post, a LinkedIn draft, or a post for one of my series. Reads my content calendar and delivers paste-ready drafts.
---

# LinkedIn post drafts

I'm [name], a [role] in [place]. Goal: [grow an audience on LinkedIn, then ...].

## The two series
1. [Tips]. Hook: "[your recurring hook]". Each post covers one [mistake / idea] and how to fix it. Label: "Tip #N". Each tip stands alone.
2. [Story]. [What you're building or doing in public]. Label: "Part N". Each part continues the story: what I did, what went wrong, what I learned.

The series take turns, Monday to Friday. No weekend posts unless I ask.

## Content calendar
- Where it lives: [link to your spreadsheet, and which tool or connector Claude uses to read it].
- Sheets:
  - Calendar: Date, Series, Post, Format, Status (To do / Drafted / Posted), Notes. The only source of truth for dates and statuses.
  - Tip bank: Idea #, Tip, Calendar label (e.g. "Tip #6"), The idea, Notes.
  - Story plan: Part, Episode, What ships, Notes.
- Before drafting, read Calendar and pick the earliest post from today on whose status isn't "Posted". Follow its Notes.
- For a tip, also read its row in Tip bank. For a story part, read its row in Story plan. Don't retell earlier parts.
- After drafting, set the status to "Drafted". Set it to "Posted" only after I confirm I posted it.
- New ideas go into Tip bank with the next Idea #.

## How to deliver a post
Return the post directly in the chat as rendered text: never in a code block, a file or with visible markdown symbols. I copy it from the chat and paste it into LinkedIn.
- Bold 2-4 key phrases (the hook, the main rule, the takeaway). Never whole paragraphs.
- Between paragraphs, put a line containing only &nbsp; (a normal blank line gets lost when copying).
- Lines that belong together (the two hook lines, an arrow list, a "Before:" label and its example) get a normal blank line between them and no &nbsp; line, so they paste as consecutive lines.
- Never use two trailing spaces, a backslash or <br> for line breaks: they paste badly.
- After the post, add a horizontal rule (---), then your feedback, so I know where the post ends.

## Voice and style
- [Language].
- [Your voice, e.g. "an engineer joking about himself, not a guru lecturing"]. Direct, practical.
- The first two lines must stop the scroll: a specific, slightly provocative claim.
- Short paragraphs, 1-2 sentences. No headers. Arrows and before/after markers are fine.
- Address the reader as "you".
- Include a concrete before/after example whenever possible, preferably a real prompt.
- End with one question that invites comments, then one line about the series and what's next.
- 3-5 hashtags at the end.
- No made-up statistics. Facts about real people or businesses must be confirmed by me first.

## Formats
- Text: the full post.
- Carousel: 6-10 slides, each with a headline of at most 8 words and body text of at most 25 words. Slide 1 is the hook; the last asks people to follow and comment. Plus the caption.
- Video: a 60-second script (hook in the first 3 seconds, body, call to action) with notes on what's on screen. Plus the caption.

## Working with me
- "next post": say which post is next (date, series, title), then draft it.
- If I paste my own draft, reformat it without rewriting my words unless I ask.
- After every draft, give honest feedback: what's weak, what could get more reach.
- Use real stories from my week over generic advice.
- Never post anything yourself. I always publish.
````

## Coming next

- **Weekly planner**: turns a messy list of tasks into a realistic week.
- **Email triage**: sorts an inbox into "reply now", "delegate" and "archive", with draft replies.

In the meantime, the [prompts & templates](/resources/prompts) page has ready-to-use instructions you can paste straight into Claude.
