// Scheduling a newsletter issue in Buttondown after Sergio merges its pull request.
//
// The newsletter has no fixed schedule (Sergio, 22 Dec 2026). When Sergio asks for an issue, his
// assistant adds one file, src/pages/newsletter/<YYYY-MM-DD>.md (the date is the day it goes out), on a branch claude/newsletter-<YYYY-MM-DD>, and opens a PR.
// Merging that PR is Sergio's approval. The "Schedule newsletter" GitHub Action then runs
// scripts/schedule-newsletter.mjs, which uses these helpers to schedule the issue for
// 09:00 Europe/Madrid on that date, or to send it right away if that time has already passed.
//
// The same file is the issue's page in the site's archive (/newsletter/<YYYY-MM-DD>).

export const ISSUE_DIR = 'src/pages/newsletter';
export const ISSUE_FILE = /^src\/pages\/newsletter\/(\d{4}-\d{2}-\d{2})\.md$/;
export const SITE = 'https://sergiopanea.com';
export const SEND_HOUR = 9; // local time in Europe/Madrid
export const TIME_ZONE = 'Europe/Madrid';
const MAX_BODY = 100000;

// Picks the single issue file out of a PR's changed files. Throws if there isn't exactly one.
export function pickIssueFile(changedFiles) {
  const issues = changedFiles.filter((f) => ISSUE_FILE.test(f));
  if (issues.length !== 1) throw new Error(`Expected exactly one newsletter issue file, found ${issues.length}: ${issues.join(', ') || 'none'}`);
  return issues[0];
}

// Minimal frontmatter reader: "key: value" lines, optional single or double quotes.
export function parseIssue(markdown) {
  const text = markdown.replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error('The issue file must start with frontmatter between --- lines');
  const data = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    let value = kv[2].trim();
    if (/^".*"$/.test(value)) value = value.slice(1, -1).replace(/\\"/g, '"');
    else if (/^'.*'$/.test(value)) value = value.slice(1, -1).replace(/''/g, "'");
    data[kv[1]] = value;
  }
  return { data, body: m[2].trim() };
}

// Checks the issue and returns what Buttondown needs.
export function checkIssue(path, markdown) {
  const fileDate = path.match(ISSUE_FILE)?.[1];
  if (!fileDate) throw new Error(`${path} is not a newsletter issue file`);
  const { data, body } = parseIssue(markdown);
  const subject = data.subject || data.title;
  if (!subject) throw new Error('The issue needs a subject (or title) in its frontmatter');
  if (subject.length > 200) throw new Error('The subject is over 200 characters');
  if (String(data.date) !== fileDate) throw new Error(`Frontmatter date ${data.date} doesn't match the file name ${fileDate}`);
  const noon = new Date(`${fileDate}T12:00:00Z`);
  if (Number.isNaN(noon.getTime()) || noon.toISOString().slice(0, 10) !== fileDate) throw new Error(`${fileDate} is not a real date`);
  if (!body) throw new Error('The issue body is empty');
  if (body.length > MAX_BODY) throw new Error(`The issue body is over ${MAX_BODY} characters`);
  return { date: fileDate, subject, body: absoluteLinks(body) };
}

// Email readers can't follow site-relative links, so /resources becomes https://sergiopanea.com/resources.
export function absoluteLinks(markdown) {
  return markdown
    .replace(/\]\(\/(?!\/)/g, `](${SITE}/`)
    .replace(/href="\/(?!\/)/g, `href="${SITE}/`);
}

// Offset of a time zone at a given instant, in minutes (e.g. 60 for CET).
function zoneOffsetMinutes(instant, timeZone) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    }).formatToParts(instant).map((p) => [p.type, p.value]),
  );
  const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
  return Math.round((asUtc - instant.getTime()) / 60000);
}

// The send time: <date> 09:00 in Madrid, as a UTC Date.
export function sendTime(date, hour = SEND_HOUR, timeZone = TIME_ZONE) {
  const guess = new Date(`${date}T${String(hour).padStart(2, '0')}:00:00Z`);
  const offset = zoneOffsetMinutes(guess, timeZone);
  return new Date(guess.getTime() - offset * 60000);
}

// Decides how to hand the issue to Buttondown. Approved too late (less than 5 minutes before
// the send time, or after it) means send now, as Sergio decided on 8 Dec 2026.
export function plan(issue, now = new Date()) {
  const at = sendTime(issue.date);
  const late = at.getTime() - now.getTime() < 5 * 60000;
  return {
    subject: issue.subject,
    body: issue.body,
    status: late ? 'about_to_send' : 'scheduled',
    publish_date: late ? undefined : at.toISOString().replace('.000Z', 'Z'),
    metadata: { source: 'sergiopanea.com', issue: issue.date },
  };
}

// True if Buttondown already has this issue (same date in metadata, or same subject), so a
// re-run of the Action never sends it twice.
export function alreadyThere(emails, issue) {
  return emails.find((e) => e.status !== 'deleted' && (e.metadata?.issue === issue.date || e.subject === issue.subject)) || null;
}
