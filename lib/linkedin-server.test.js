import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isSameOrigin } from './linkedin-server.js';

const req = (headers) => new Request('https://sergiopanea.com/linkedin/confirm/x', { method: 'POST', headers });

test('isSameOrigin accepts the site origin', () => {
  assert.equal(isSameOrigin(req({ origin: 'https://sergiopanea.com' })), true);
});

test('isSameOrigin accepts Origin: null from a same-origin form', () => {
  assert.equal(isSameOrigin(req({ origin: 'null', 'sec-fetch-site': 'same-origin' })), true);
});

test('isSameOrigin refuses other origins, even with a same-origin hint', () => {
  assert.equal(isSameOrigin(req({ origin: 'https://evil.example', 'sec-fetch-site': 'same-origin' })), false);
});

test('isSameOrigin refuses Origin: null from another site', () => {
  assert.equal(isSameOrigin(req({ origin: 'null', 'sec-fetch-site': 'cross-site' })), false);
  assert.equal(isSameOrigin(req({ origin: 'null' })), false);
});
