import { checkGameplay } from './gameplay.mjs';
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.match(html, /<!doctype html>/i);
assert.match(html, /<title>[^<]*NIGHTFALL[^<]*<\/title>/i);
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
assert.ok(scripts.length, 'No game script found');
for (const [, attrs, source] of scripts) {
  assert.doesNotMatch(attrs, /\bsrc\s*=/i, 'External script dependency');
  new Script(source, { filename: 'index.html' });
}
const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
const ids = [...markup.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate static HTML IDs');
console.log('HTML structure, static IDs and JavaScript syntax passed.');

checkGameplay(scripts.map(([, , code]) => code).join('\n'));
