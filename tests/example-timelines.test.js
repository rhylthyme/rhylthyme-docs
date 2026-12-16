'use strict';
// The inline SVG timelines on docs/getting-started/examples.md are generated
// by tools/gen-example-timelines.js from the vendored example programs; they
// must equal a fresh generation, be on the page, and follow light/dark mode.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { EXAMPLES, NEUTRAL, OUT_DIR, generate } = require('../tools/gen-example-timelines.js');

const ROOT = path.join(__dirname, '..');
const PAGE = path.join(ROOT, 'docs', 'getting-started', 'examples.md');
const CSS = path.join(ROOT, 'docs', 'stylesheets', 'extra.css');
const BUILT = path.join(ROOT, 'site', 'getting-started', 'examples', 'index.html');

const snippet = (name) => fs.readFileSync(path.join(OUT_DIR, `${name}.html`), 'utf8');

test('the committed timelines match a fresh generation', () => {
  for (const [file, text] of Object.entries(generate())) {
    const rel = path.relative(ROOT, file);
    assert.ok(fs.existsSync(file), `${rel} is missing: run node tools/gen-example-timelines.js`);
    assert.ok(fs.readFileSync(file, 'utf8') === text, `${rel} is stale: run node tools/gen-example-timelines.js`);
  }
});

test('every example timeline is on the examples page once, in order', () => {
  const page = fs.readFileSync(PAGE, 'utf8');
  const lines = [...page.matchAll(/^--8<-- "includes\/example-timelines\/([a-z0-9_]+)\.html"$/gm)].map((m) => m[1]);
  assert.deepEqual(lines, EXAMPLES);
});

test('neutral colours read the theme variables; only ink on a bar stays literal', () => {
  for (const name of EXAMPLES) {
    const svg = snippet(name);
    for (const tag of svg.match(/<[a-zA-Z][^>]*>/g)) {
      if (/\sclass="rt-label"/.test(tag) || /\sfill="#ffffff"/i.test(tag)) continue;
      for (const m of tag.matchAll(/\s(?:fill|stroke|flood-color|stop-color)="(#[0-9a-fA-F]{3,8})"/g)) {
        assert.ok(!NEUTRAL[m[1].toLowerCase()], `${name}: unthemed ${m[1]} in ${tag.slice(0, 100)}`);
      }
    }
  }
});

test('extra.css sets every variable the timelines use, for light and for dark', () => {
  const css = fs.readFileSync(CSS, 'utf8');
  const block = (selector) => {
    const at = css.indexOf(`${selector} {`);
    assert.ok(at >= 0, `extra.css has no ${selector} rule`);
    return css.slice(at, css.indexOf('}', at));
  };
  const light = block('.md-typeset .rt-example');
  const dark = block('[data-md-color-scheme="slate"] .md-typeset .rt-example');
  const used = new Set(EXAMPLES.flatMap((name) => [...snippet(name).matchAll(/var\((--rt-[a-z-]+),/g)].map((m) => m[1])));
  assert.ok(used.size > 0);
  for (const v of used) {
    assert.match(light, new RegExp(`${v}:`), `${v} is not set for light mode`);
    assert.match(dark, new RegExp(`${v}:`), `${v} is not set for dark mode`);
  }
});

test('no two timelines on the page share an id', () => {
  const ids = EXAMPLES.flatMap((name) => [...snippet(name).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  assert.equal(new Set(ids).size, ids.length, 'duplicate ids across the inline SVGs');
  for (const name of EXAMPLES) {
    for (const m of snippet(name).matchAll(/url\(#([^)]+)\)/g)) {
      assert.ok(ids.includes(m[1]), `${name}: url(#${m[1]}) points at no id`);
    }
  }
});

test('the built page inlines all the timelines', (t) => {
  if (!fs.existsSync(BUILT)) return t.skip('site/ not built (zensical build)');
  const html = fs.readFileSync(BUILT, 'utf8');
  assert.ok(!html.includes('--8<--'), 'a snippet line was not expanded');
  const figures = [...html.matchAll(/<figure class="?rt-example"? data-example="?([a-z0-9_]+)/g)].map((m) => m[1]);
  assert.deepEqual(figures, EXAMPLES);
});
