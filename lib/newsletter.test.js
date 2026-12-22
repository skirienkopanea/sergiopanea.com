import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickIssueFile, parseIssue, checkIssue, absoluteLinks, sendTime, plan, alreadyThere } from './newsletter.js';

const md = `---
layout: ../../layouts/Prose.astro
title: "Sergio's Claude Notes #1: stop explaining yourself"
issue: 1
date: 2026-12-12
summary: Three tips and the week in AI.
---

Hi, it's Sergio.

Read [the cheat sheet](/resources/cheat-sheet) and [Anthropic](https://www.anthropic.com/news).
`;

test('picks the one issue file and ignores others', () => {
  assert.equal(pickIssueFile(['README.md', 'src/pages/newsletter/2026-12-12.md']), 'src/pages/newsletter/2026-12-12.md');
});

test('refuses zero or two issue files', () => {
  assert.throws(() => pickIssueFile(['src/pages/newsletter/welcome.md']));
  assert.throws(() => pickIssueFile(['src/pages/newsletter/2026-12-12.md', 'src/pages/newsletter/2026-12-19.md']));
});

test('parses frontmatter with quotes', () => {
  const { data, body } = parseIssue(md);
  assert.equal(data.title, "Sergio's Claude Notes #1: stop explaining yourself");
  assert.equal(data.date, '2026-12-12');
  assert.ok(body.startsWith("Hi, it's Sergio."));
});

test('checks the issue and makes links absolute', () => {
  const issue = checkIssue('src/pages/newsletter/2026-12-12.md', md);
  assert.equal(issue.subject, "Sergio's Claude Notes #1: stop explaining yourself");
  assert.match(issue.body, /\(https:\/\/sergiopanea\.com\/resources\/cheat-sheet\)/);
  assert.match(issue.body, /\(https:\/\/www\.anthropic\.com\/news\)/);
  assert.doesNotMatch(issue.body, /layout:/);
});

test('rejects a date that is not the file date or not a real date', () => {
  assert.throws(() => checkIssue('src/pages/newsletter/2026-12-19.md', md));
  assert.throws(() => checkIssue('src/pages/newsletter/2026-02-30.md', md.replace('2026-12-12', '2026-02-30')));
  assert.throws(() => checkIssue('src/pages/newsletter/welcome.md', md));
});

test('accepts any day of the week', () => {
  const issue = checkIssue('src/pages/newsletter/2026-12-15.md', md.replace('2026-12-12', '2026-12-15'));
  assert.equal(issue.date, '2026-12-15');
  assert.equal(plan(issue, new Date('2026-12-14T20:00:00Z')).publish_date, '2026-12-15T08:00:00Z');
});

test('leaves protocol-relative links alone', () => {
  assert.equal(absoluteLinks('[x](//cdn.example.com/a)'), '[x](//cdn.example.com/a)');
});

test('09:00 Madrid is 08:00 UTC in winter and 07:00 UTC in summer', () => {
  assert.equal(sendTime('2026-12-12').toISOString(), '2026-12-12T08:00:00.000Z');
  assert.equal(sendTime('2027-06-12').toISOString(), '2027-06-12T07:00:00.000Z');
});

test('schedules when approved before 09:00', () => {
  const issue = checkIssue('src/pages/newsletter/2026-12-12.md', md);
  const p = plan(issue, new Date('2026-12-11T20:00:00Z'));
  assert.equal(p.status, 'scheduled');
  assert.equal(p.publish_date, '2026-12-12T08:00:00Z');
  assert.deepEqual(p.metadata, { source: 'sergiopanea.com', issue: '2026-12-12' });
});

test('sends now when approved after 09:00', () => {
  const issue = checkIssue('src/pages/newsletter/2026-12-12.md', md);
  const p = plan(issue, new Date('2026-12-12T10:30:00Z'));
  assert.equal(p.status, 'about_to_send');
  assert.equal(p.publish_date, undefined);
});

test('finds an existing copy by metadata or subject, ignoring deleted ones', () => {
  const issue = { date: '2026-12-12', subject: 'S' };
  assert.equal(alreadyThere([{ id: 'a', status: 'deleted', subject: 'S' }], issue), null);
  assert.equal(alreadyThere([{ id: 'b', status: 'scheduled', metadata: { issue: '2026-12-12' } }], issue).id, 'b');
  assert.equal(alreadyThere([{ id: 'c', status: 'sent', subject: 'S' }], issue).id, 'c');
  assert.equal(alreadyThere([{ id: 'd', status: 'sent', subject: 'Other' }], issue), null);
});
