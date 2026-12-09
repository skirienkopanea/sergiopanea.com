// Schedules one newsletter issue in Buttondown. Run by .github/workflows/schedule-newsletter.yml
// after Sergio merges a newsletter PR. Usage:
//   BUTTONDOWN_API_KEY=... node scripts/schedule-newsletter.mjs src/pages/newsletter/2026-12-12.md
// Add --dry-run to print what would be sent without calling Buttondown.

import { readFile } from 'node:fs/promises';
import { checkIssue, plan, alreadyThere } from '../lib/newsletter.js';

const API = 'https://api.buttondown.com/v1';
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const path = args.find((a) => !a.startsWith('--'));
if (!path) {
  console.error('Usage: node scripts/schedule-newsletter.mjs <issue file> [--dry-run]');
  process.exit(2);
}

const issue = checkIssue(path, await readFile(path, 'utf8'));
const request = plan(issue);
console.log(`Issue ${issue.date}: "${issue.subject}"`);
console.log(request.status === 'scheduled' ? `Scheduling for ${request.publish_date} (Saturday 09:00 Madrid).` : 'Send time has passed: sending now.');

if (dryRun) {
  console.log(JSON.stringify({ ...request, body: `${request.body.slice(0, 300)}…` }, null, 2));
  process.exit(0);
}

const key = process.env.BUTTONDOWN_API_KEY;
if (!key) {
  console.error('BUTTONDOWN_API_KEY is not set. Add it as a GitHub Actions secret, then re-run this job.');
  process.exit(1);
}

async function call(method, url, body, extraHeaders = {}) {
  const res = await fetch(url.startsWith('http') ? url : `${API}${url}`, {
    method,
    headers: {
      authorization: `Token ${key}`,
      'user-agent': 'sergiopanea.com-newsletter',
      ...(body ? { 'content-type': 'application/json' } : {}),
      ...extraHeaders,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = { raw: text.slice(0, 300) }; }
  if (!res.ok) throw new Error(`Buttondown ${method} ${url} answered ${res.status}: ${JSON.stringify(data).slice(0, 400)}`);
  return data;
}

// Duplicate check: look through recent emails (first 3 pages, newest first).
let emails = [];
let next = '/emails?ordering=-creation_date';
for (let page = 0; next && page < 3; page++) {
  const data = await call('GET', next);
  emails = emails.concat(data.results || []);
  next = data.next || null;
}
const existing = alreadyThere(emails, issue);
if (existing) {
  const fine = ['scheduled', 'about_to_send', 'in_flight', 'throttled', 'sent'].includes(existing.status);
  console.log(`Buttondown already has this issue (id ${existing.id}, status ${existing.status}). Not creating another.`);
  if (!fine) {
    console.error('It is not scheduled or sent. Open it in Buttondown and schedule it by hand, or delete it and re-run this job.');
    process.exit(1);
  }
  process.exit(0);
}

// Sending right away needs a one-time confirmation header per API key (Buttondown API 2026-04-01).
const headers = request.status === 'about_to_send' ? { 'X-Buttondown-Live-Dangerously': 'true' } : {};
const created = await call('POST', '/emails', request, headers);
console.log(`Done: Buttondown email ${created.id}, status ${created.status}${created.publish_date ? `, publish ${created.publish_date}` : ''}.`);
if (created.status !== request.status) {
  console.error(`Expected status ${request.status} but Buttondown answered ${created.status}. Check it in Buttondown.`);
  process.exit(1);
}
