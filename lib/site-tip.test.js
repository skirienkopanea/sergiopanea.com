import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkSitePage, fillLink } from './site-tip.js';

const md = `---
layout: ../../../layouts/Prose.astro
title: A tip
tip: 9
---

Read it on [LinkedIn]({{LINKEDIN_URL}}).
`;

test('accepts a valid tip page', () => {
  assert.deepEqual(checkSitePage({ slug: 'give-it-the-raw-thing', markdown: md }), { slug: 'give-it-the-raw-thing', markdown: md });
});

test('no tip page is fine', () => {
  assert.equal(checkSitePage(undefined), null);
});

test('rejects bad slugs', () => {
  for (const slug of ['../x', 'Has-Caps', 'a_b', '', 'x/y', '-x']) {
    assert.throws(() => checkSitePage({ slug, markdown: md }));
  }
});

test('rejects markdown without the tip layout', () => {
  assert.throws(() => checkSitePage({ slug: 'ok', markdown: '---\ntitle: x\n---\n' }));
  assert.throws(() => checkSitePage({ slug: 'ok', markdown: 'no frontmatter' }));
});

test('fills the LinkedIn link', () => {
  assert.match(fillLink(md, 'https://www.linkedin.com/feed/update/urn:li:share:1/'), /\(https:\/\/www\.linkedin\.com\/feed\/update\/urn:li:share:1\/\)/);
});
