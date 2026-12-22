---
layout: ../../../layouts/Prose.astro
title: "Give Claude the recording, not your description"
tip: 9
date: 2026-12-14
kicker: "Tip #9"
summary: "Your description is already your interpretation. Give Claude the raw thing: the audio, the spreadsheet, the error log."
description: "A driver gave Claude two minutes of car noise instead of describing it, and got the right diagnosis. Why raw input beats your description."
---

You're using Claude right. Yes, for once.

Well, not you. A driver on Reddit. But you can steal the move.

## The story

The car made a "low throbbing sound". Most of us would type exactly that into Claude and hope for the best.

This driver recorded two minutes of the noise at a steady 30 km/h and gave Claude the audio file.

Claude ran a spectrogram, split the sound into frequencies, and about 18 minutes later said: rear wheel bearing.

The next day, a mechanic checked the car without knowing what Claude had said. Same diagnosis.

## Why it worked

**Claude didn't get smarter. It got better input.**

Your description of a noise is already your interpretation. "Throbbing", "grinding", "kind of a hum": Claude has to guess what you heard. The recording leaves nothing to guess.

## Before and after

Before:

```
My car makes a low throbbing noise at low speed. What could it be?
```

After, with the audio file attached:

```
2 minutes recorded at a steady 30 km/h. Analyze the frequencies, rank the likely causes, and tell me what a mechanic should check to confirm.
```

## Same move at work

- Paste the actual bug or error log, not "the program doesn't work".
- Upload the real spreadsheet, not "the numbers look off".
- Share the screenshot, not "the button is broken".

## The rule

**Give Claude the raw thing, then let an expert confirm.** Claude narrowed it down. A mechanic confirmed it. One right answer doesn't make Claude your mechanic.

What's the strangest thing you've handed Claude raw instead of describing it?
