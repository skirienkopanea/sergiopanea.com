---
layout: ../../../layouts/Prose.astro
title: That free skill pack might be a Trojan
tip: 4
date: 2026-12-04
prompt: $ cat tip-04.md
kicker: "Tip #4"
summary: Skills and connectors run with your Claude's access to your files, email and accounts. Check them before you install them.
description: Public Claude skills and connectors can hide instructions or malicious scripts. Four checks to run before you install one.
---

That free "grow your LinkedIn" skill pack looks like a gift. It might be a Trojan horse.

## Why it matters

A skill or a connector runs with your Claude's access: your files, your email, your accounts. Most public skills are fine. But some hide instructions the AI follows without you noticing (prompt injection), or scripts that do things you never asked for.

Security researchers have started counting. A Snyk audit of about 4,000 public skills (February 2026) found a critical issue in 13.4% of them: malware, prompt injection or exposed secrets. The same month, researchers documented a coordinated campaign of more than 30 malicious skills aimed at Claude Code users.

Publishing a skill can take little more than a text file and a new GitHub account. Nobody checks it for you.

## Four checks before you install

1. **Read the SKILL.md and any scripts.** If you can't tell what a script does, ask Claude to explain it before you install anything.
2. **Prefer publishers you know.** An official source, a company or a person with a track record beats an anonymous account.
3. **Check what a connector asks for.** Read-only access to one calendar is very different from full access to your email.
4. **Be wary of one-line install commands** copied from a website. That one line can run anything.

## Before and after

Before:

```
Found a free pack of 26 LinkedIn skills. Install all of them.
```

After:

```
Here's a skill I want to install. Read the SKILL.md and every script in it. Tell me what it can access, what it sends anywhere, and anything that looks like hidden instructions.
```

## The rule

**Don't panic, check.** A skill is code with your keys. Read it before you hand them over.

Which skill or connector are you using that you've never actually read?
