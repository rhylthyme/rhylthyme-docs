#!/usr/bin/env node
'use strict';
// Writes the inline SVG timelines on docs/getting-started/examples.md: one
// includes/example-timelines/<example>.html per example program, drawn by
// @rhylthyme/timeline's renderTimelineSvg from the plan its computeStepTimings
// makes. The page pulls each file in with a pymdownx.snippets line, so the SVG
// is inline in the built HTML and needs no script.
//
//   node tools/gen-example-timelines.js          write the snippet files
//   node tools/gen-example-timelines.js --check  exit 1 if any file is stale
//   node tools/gen-example-timelines.js --sync   first copy the programs from
//                                                rhylthyme-examples, then write
//
// The programs are vendored in includes/example-timelines/programs/ so the
// build and tests/example-timelines.test.js need no other checkout. --sync
// reads them from $RHYLTHYME_EXAMPLES (a rhylthyme-examples checkout) or the
// sibling ../rhylthyme-examples.
//
// Light and dark mode: the renderer writes literal colours. Each neutral one
// (ink, muted text, grid, row fill, arrows) becomes a style that reads a CSS
// variable, with the original colour as its fallback; docs/stylesheets/
// extra.css sets the variables for the default and slate schemes. Track
// colours, and the ink the renderer picked for a label inside a bar, are left
// as they are. A colour this file does not know stops the generation, so a
// renderer change cannot slip an unthemed colour onto the page.

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'includes', 'example-timelines');
const PROGRAM_DIR = path.join(OUT_DIR, 'programs');

// In page order. `file` is the program in rhylthyme-examples/programs/.
const EXAMPLES = [
  'breakfast_schedule',
  'academy_awards_ceremony',
  'lab_experiment',
  'airport_program_example',
  'bakery_program_example',
  'cookies_three_trays',
  'pcr_twelve_samples',
  'airport_landings_taxi_gate',
];

const RENDER = {
  style: 'web',
  title: false,
  subtitle: false,
  brand: false,
  // On by default up to 2.0.0-beta.8, opt-in since.
  legend: true,
  background: 'none',
  width: 760,
  // The SVG scales down to the content column; keep its labels legible.
  fontScale: 1.15,
};

// Neutral colours of the `web` style (and the legend glyphs) -> the CSS
// variable that themes them. Keys are lower case.
const NEUTRAL = {
  '#111827': 'ink',        // axis, tick labels, track labels, outside labels
  '#374151': 'ink-soft',   // legend text
  '#4b5563': 'arrow',      // dependency arrows, legend labels
  '#6b7280': 'muted',
  '#9ca3af': 'faint',      // unplanned steps, legend glyph strokes
  '#d1d5db': 'line',
  '#e5e7eb': 'grid',       // grid lines, row borders
  '#f9fafb': 'row',        // row fill, outside-label halo
};

// Colours drawn on a bar or used as an effect, which stay as they are.
const FIXED = new Set(['#ffffff', '#000000', '#dc2626', '#2563eb', '#16a34a']);

// node_modules (the version package.json pins), or $RHYLTHYME_TIMELINE, a
// rhylthyme-timeline checkout, to preview a renderer change locally. Files
// written from a checkout fail tests/example-timelines.test.js until the
// pin moves to a release that has the change.
function loadTimeline() {
  if (process.env.RHYLTHYME_TIMELINE) return require(path.resolve(process.env.RHYLTHYME_TIMELINE, 'src', 'index.js'));
  return require(require.resolve('@rhylthyme/timeline', { paths: [ROOT] }));
}

function examplesSource() {
  const dir = process.env.RHYLTHYME_EXAMPLES
    ? path.resolve(process.env.RHYLTHYME_EXAMPLES)
    : path.join(ROOT, '..', 'rhylthyme-examples');
  const programs = path.join(dir, 'programs');
  if (!fs.existsSync(programs)) {
    throw new Error(`no rhylthyme-examples checkout at ${dir} (set RHYLTHYME_EXAMPLES)`);
  }
  return programs;
}

function sync() {
  const from = examplesSource();
  fs.mkdirSync(PROGRAM_DIR, { recursive: true });
  for (const name of EXAMPLES) {
    fs.copyFileSync(path.join(from, `${name}.json`), path.join(PROGRAM_DIR, `${name}.json`));
  }
}

function loadProgram(name) {
  return JSON.parse(fs.readFileSync(path.join(PROGRAM_DIR, `${name}.json`), 'utf8'));
}

const COLOR_ATTR = /\s(fill|stroke|flood-color|stop-color)="([^"]*)"/g;

// Rewrites one start tag's neutral colour attributes as themed styles.
function themeTag(tag, palette) {
  const insideLabel = /\sclass="rt-label"/.test(tag);
  // The hand-off flag: a white triangle outlined in ink, drawn on a bar.
  const onBar = insideLabel || /\sfill="#ffffff"/i.test(tag);
  const styles = [];
  const out = tag.replace(COLOR_ATTR, (whole, attr, value) => {
    const v = value.toLowerCase();
    if (v === 'none' || v === 'transparent' || v.startsWith('url(')) return whole;
    if (onBar && (v === '#111827' || v === '#ffffff')) return whole;
    if (NEUTRAL[v]) {
      styles.push(`${attr}:var(--rt-${NEUTRAL[v]},${v})`);
      return '';
    }
    if (FIXED.has(v) || palette.has(v)) return whole;
    throw new Error(`unknown colour ${value} in ${tag.slice(0, 120)}`);
  });
  if (!styles.length) return out;
  if (/\sstyle="/.test(out)) return out.replace(/\sstyle="/, ` style="${styles.join(';')};`);
  return out.replace(/(\/?>)$/, ` style="${styles.join(';')}"$1`);
}

function theme(svg, palette) {
  return svg.replace(/<[a-zA-Z][^>]*>/g, (tag) => themeTag(tag, palette));
}

// Each SVG's ids get the example's name, so eight inline SVGs on one page
// do not share an id (a url(#rt-arrow) would otherwise resolve to the first).
function scopeIds(svg, name) {
  const prefix = `rt-${name.replace(/_/g, '-')}-`;
  return svg
    .replace(/\sid="rt-([^"]+)"/g, (_, id) => ` id="${prefix}${id}"`)
    .replace(/url\(#rt-([^)]+)\)/g, (_, id) => `url(#${prefix}${id})`);
}

const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function render(timeline, name, program) {
  const palette = new Set(Object.values(timeline.PALETTES).flat().map((c) => c.toLowerCase()));
  const raw = timeline.renderTimelineSvg(program, RENDER);
  if (!raw) throw new Error(`${name}: the renderer drew nothing`);
  const svg = scopeIds(theme(raw, palette), name);
  // The renderer's own summary ("3 tracks, 13m total. <description>"), so the
  // caption and the SVG's accessible description agree.
  const desc = /<desc>([^<]*?total)\./.exec(raw);
  if (!desc) throw new Error(`${name}: no "<n> tracks, <length> total" in the SVG's <desc>`);
  const caption = `Planned timeline: ${desc[1].replace(/&#39;/g, "'")}. Hover over a bar to see its times.`;
  // One line per element and no blank line, so Markdown keeps it as one
  // raw HTML block.
  return [
    `<!-- Generated by tools/gen-example-timelines.js from programs/${name}.json`
      + ` with @rhylthyme/timeline ${timeline.version}. Do not edit. -->`,
    `<figure class="rt-example" data-example="${name}">`,
    svg,
    `<figcaption>${escapeHtml(caption)}</figcaption>`,
    '</figure>',
    '',
  ].join('\n');
}

function generate() {
  const timeline = loadTimeline();
  const files = {};
  for (const name of EXAMPLES) files[path.join(OUT_DIR, `${name}.html`)] = render(timeline, name, loadProgram(name));
  return files;
}

function main(argv) {
  if (argv.includes('--sync')) sync();
  const files = generate();
  if (argv.includes('--check')) {
    const stale = Object.entries(files)
      .filter(([file, text]) => !fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text)
      .map(([file]) => path.relative(ROOT, file));
    if (stale.length) {
      console.error(`stale: ${stale.join(', ')}\nrun node tools/gen-example-timelines.js`);
      process.exit(1);
    }
    return;
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const [file, text] of Object.entries(files)) fs.writeFileSync(file, text);
  console.log(`wrote ${Object.keys(files).length} timelines to ${path.relative(ROOT, OUT_DIR)}/`);
}

module.exports = { EXAMPLES, NEUTRAL, OUT_DIR, PROGRAM_DIR, generate, theme, scopeIds };

if (require.main === module) main(process.argv.slice(2));
