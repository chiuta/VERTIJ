// Acoperirea traducerilor: fiecare lang/<cod>.js (VL('cod',{...})) este JSON valid, are codul corect
// și acoperă cel puțin 90% din cheile uniunii (textele sursă românești). Rulare: node tests/lang-coverage.test.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'lang');
let ok = 0, fail = 0;
const t = (c, m) => { if (c) ok++; else { fail++; console.log('  FAIL ' + m); } };
const langs = {};
for (const f of readdirSync(dir).filter(f => /^[a-z]{2,3}\.js$/.test(f))) {
  const src = readFileSync(join(dir, f), 'utf8').trim();
  const m = src.match(/^VL\('([a-z]+)',([\s\S]*)\);?$/);
  t(!!m, f + ': format VL(cod,{...})'); if (!m) continue;
  t(m[1] === f.slice(0, -3), f + ': cod ' + m[1]);
  let j; try { j = JSON.parse(m[2]); } catch (e) { t(false, f + ': JSON invalid'); continue; }
  const keys = new Set(); for (const sec of Object.values(j)) if (sec && typeof sec === 'object') for (const k of Object.keys(sec)) keys.add(sec === j ? k : k);
  langs[f] = keys;
}
const all = new Set(); for (const s of Object.values(langs)) for (const k of s) all.add(k);
t(Object.keys(langs).length >= 20, 'cel puțin 20 de limbi');
for (const [f, s] of Object.entries(langs)) {
  const cov = s.size / all.size;
  t(cov >= 0.9, `${f}: acoperire ${(cov * 100).toFixed(1)}% < 90%`);
}
console.log(`${ok} ok, ${fail} fail`);
process.exit(fail ? 1 : 0);
