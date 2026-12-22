import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import en from '../app/[lang]/_content/copy.en.js';
import ar from '../app/[lang]/_content/copy.ar.js';
import ku from '../app/[lang]/_content/copy.ku.js';
import { CLIENTS, logo } from './clients.js';
import { JOBS } from './jobs.js';
import { NEEDS } from './needs.js';
import { SHAPES } from '../components/showroom/shapes.js';

const COPY = { en, ar, ku };
const langs = Object.entries(COPY);

// Every key path of a copy file, lists by their length.
function paths(value, at = '') {
  if (Array.isArray(value)) return [`${at}[${value.length}]`, ...value.flatMap((v, i) => paths(v, `${at}[${i}]`))];
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => paths(v, `${at}.${k}`));
  return [at];
}

test('the three languages say the same things in the same places', () => {
  assert.deepEqual(paths(ar), paths(en));
  assert.deepEqual(paths(ku), paths(en));
});

test('no text is empty', () => {
  const texts = (v) => (v && typeof v === 'object' ? Object.values(v).flatMap(texts) : [v]);
  for (const [lang, t] of langs) for (const s of texts(t)) if (typeof s === 'string') assert.ok(s.trim(), `empty text in ${lang}`);
});

test('each need on the first screen has its blocks, its words and a choice in the request', () => {
  assert.deepEqual(NEEDS.map((n) => n.id), Object.keys(SHAPES));
  for (const { id, need } of NEEDS) {
    for (const [lang, t] of langs) {
      assert.ok(t.showroom.needs[id]?.tile, `${lang}: ${id} has no tile`);
      assert.ok(t.showroom.needs[id]?.title, `${lang}: ${id} has no title`);
      assert.ok(t.ticket.jobs[need], `${lang}: the request has no "${need}"`);
    }
  }
});

test('each client has a name, a line and a logo file in every language', () => {
  for (const c of CLIENTS) {
    for (const [lang, t] of langs) {
      assert.ok(t.clients.items[c.id]?.name && t.clients.items[c.id]?.work, `${lang}: ${c.id}`);
      assert.ok(existsSync(new URL(`../public${logo(c, lang)}`, import.meta.url)), `${lang}: no file ${logo(c, lang)}`);
    }
  }
});

test('each job is worded in every language', () => {
  for (const j of JOBS) for (const [lang, t] of langs) assert.ok(t.jobs[j.id]?.done, `${lang}: ${j.id}`);
});

test('the search menu lists every group that lib/menu.js puts a section in', () => {
  const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
  const listed = read('../components/command/CommandMenu.jsx').match(/const GROUPS = \[([^\]]+)\]/)[1];
  const used = [...read('./menu.js').matchAll(/group: '(\w+)'/g)].map((m) => m[1]);
  assert.ok(used.length > 0);
  for (const group of used) assert.ok(listed.includes(`'${group}'`), `the menu never shows "${group}"`);
});
