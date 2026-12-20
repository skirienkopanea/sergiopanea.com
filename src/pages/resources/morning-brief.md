---
layout: ../../layouts/Prose.astro
title: Copy my morning brief
prompt: $ cat morning-brief.md
kicker: "Free guide"
description: The prompt I use to get a daily morning brief from AI, in my inbox before coffee. Copy it, change the brackets, set it up in 10 minutes.
---

Every morning at 7:18, an email lands in my inbox before I've made coffee. It tells me what's on my calendar, which emails need me, what's still open on my to-do lists, and what happened in AI yesterday. Then it suggests a plan for the day.

I didn't write any code for it. AI does the work every morning in the cloud, so my laptop can stay off.

Here's how to copy it.

## What you need

- An AI tool that can access your apps and send scheduled emails. If yours can’t, run the prompt manually and read the brief in chat.
- Your email and calendar connected to AI. I use Gmail and Google Calendar for personal things, and Microsoft 365 (Outlook) for work.
- Optional: your to-do list in a document your assistant can read.

## Set it up in 4 steps

1. **Connect your apps.** Connect your email and calendar in your AI tool’s settings. Check which permissions it requests.
2. **Copy the prompt below.** Change everything in [brackets]. Delete any section you don't need.
3. **Ask your assistant to schedule it.** Paste this into a new chat: *"Set this up as a scheduled task that runs every day at [7:15] in my timezone:"*, followed by the prompt.
4. **Run it once now.** Run the task right away, read the brief and tell your assistant what to change. My brief got good after three or four rounds of tweaks.

## The prompt

```
Generate my morning brief. I'm [name], based in [city], timezone [timezone]. Write it in [English], concise and easy to scan. Skip any section with nothing worth mentioning instead of writing "nothing to report".

Read only: never send, reply to, forward, post or delete anything, with ONE exception: when the brief is finished, email it to me as described under DELIVERY.

SOURCES
1. Calendar: [Google Calendar / Outlook]. Today's events, plus tomorrow's for anything I should prepare today.
2. Email: [Gmail / Outlook], account [your address]. Also check these folders or labels: [list them], because a lot of mail gets filtered there and I miss it. Ignore mail from [senders you never care about]. Ignore previous morning briefs sent by this task.
3. To-do list: [link to your to-do doc or task tool]. Open items only.
4. Web: news about [your field or topic] from the last day or so. Prefer official sources and link to each item.

SECTIONS
1. Today's schedule: events with times, who's in them, and any prep needed.
2. Email: unread mail that needs me, grouped by urgency. Conversations waiting for my reply. Suggested follow-ups.
3. Open to-dos: the open items from my list.
4. Plan for the day: a short suggested plan that combines all of the above, with rough times.
5. News: [topic] news, one line and a link per item.
6. One tip: one practical tip about [something you want to get better at].

DELIVERY
Email the full brief to [your address] and to nobody else, with the subject "Morning brief – <weekday> <day> <month>". Format it to read well in an email. If sending fails, retry once.
```

## Tips from running it every day

- **Be strict about what it may do.** "Read only, except sending the brief to me" is the most important line in the prompt. The brief reads your inbox. It should never send anything except the brief, and only to you.
- **Name your folders.** Filters hide email. If you don't list the folders, the brief misses the same emails you do.
- **Split work and personal.** I get two separate emails: a work brief on weekdays and a personal one every day. On weekends I only get the personal one.
- **Ask for a plan, not just a list.** A list of 20 things is noise. "Do these three things before lunch" is what you actually need at 7 am.
- **Fix it in words.** When something's wrong, don't edit the prompt by hand. Tell your assistant what bothered you and let it update the scheduled task.

## What it looks like

A made-up example, close to a real Saturday brief:

> **Today:** Beach soccer tournament, all day, through Sunday. Nothing else on the calendar.
>
> **Email (needs you):** A security alert from Google about a new sign-in on a Windows laptop on Friday night. If that was you setting up the new laptop, you can ignore it. Your insurance renewal reminder arrived too; the policy renews next month.
>
> **Open to-dos:** Draft the page for the January workshop. Fix the contact form that sent six emails on Tuesday.
>
> **Plan for the day:** Over coffee, confirm the Windows sign-in (5 min). Before the tournament, reply to the insurance email (10 min). This weekend, if you have time, draft the workshop page.
>
> **AI news:** Three short items, one line and a link each.
>
> **Tip:** Sell with something useful, not a pitch. Like this guide.

Built something better with it? Tell me on [LinkedIn](https://www.linkedin.com/in/sergiopanea/).
