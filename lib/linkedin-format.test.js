import { test } from 'node:test';
import assert from 'node:assert/strict';
import { draftToPost, escapeLittleText, toUnicodeBold } from './linkedin-format.js';

const draft = `**You're using Claude wrong.**

Here's why.

&nbsp;

You ask for "a post". Claude guesses.

&nbsp;

❌ Before:

"Write a LinkedIn post about AI."

&nbsp;

What would you add? (Be honest.)

&nbsp;

Tip #8 of You're using Claude wrong.

&nbsp;

#Claude #AI #Prompting

---

Feedback: the hook is fine.`;

test('groups lines, separates paragraphs, drops feedback', () => {
  const out = draftToPost(draft);
  assert.equal(out, [
    `${toUnicodeBold("You're using Claude wrong.")}\nHere's why.`,
    'You ask for "a post". Claude guesses.',
    '❌ Before:\n"Write a LinkedIn post about AI."',
    'What would you add? (Be honest.)',
    "Tip #8 of You're using Claude wrong.",
    '#Claude #AI #Prompting',
  ].join('\n\n'));
});

test('bold only touches letters and digits', () => {
  assert.equal(toUnicodeBold('Tip 7!'), '𝗧𝗶𝗽 𝟳!');
});

test('escapes reserved characters but keeps hashtags', () => {
  assert.equal(escapeLittleText('Tip #8 (yes) #Claude a@b'), 'Tip \\#8 \\(yes\\) #Claude a\\@b');
  assert.equal(escapeLittleText('C# is not a tag'), 'C\\# is not a tag');
  assert.equal(escapeLittleText('under_score * \\'), 'under\\_score \\* \\\\');
});
