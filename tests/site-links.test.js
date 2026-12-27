// The home page's App Store button pointed at "#" from launch until
// 2026-12-27: everyone who came for the app hit a dead end.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

for (const page of ['index.html', 'play/index.html']) {
  test(`${page}: every App Store link opens TEWGO in the App Store`, () => {
    const html = readFileSync(new URL(`../${page}`, import.meta.url), 'utf8');
    const links = [...html.matchAll(/<a\b([^>]*)>([^<]*App Store[^<]*)<\/a>/g)];
    assert.ok(links.length > 0, 'no App Store link on the page');
    for (const [, attrs, text] of links) {
      assert.match(attrs, /href="https:\/\/apps\.apple\.com\/app\/id6763025917"/, text);
    }
  });
}

// TEWGO sells nothing since 2026-12-27. The tip on the home page is not a sale.
test('no page offers anything for sale', () => {
  for (const page of ['index.html', 'about.html', 'contact.html', 'terms.html', 'privacy.html', 'play/index.html', 'play/game.js']) {
    const text = readFileSync(new URL(`../${page}`, import.meta.url), 'utf8');
    assert.doesNotMatch(text, /\$2\.59|Unlock all worlds|unlock code|startCheckout/i, page);
  }
});
