import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
// One pass: header once, first occurrence of each exact data row kept.
const name = readdirSync('/input')[0];
const lines = readFileSync('/input/' + name, 'utf8').split('\n');
if (lines.at(-1) === '') lines.pop(); // single trailing empty line
const seen = new Set();
const out = [lines[0]];
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  if (!seen.has(row)) { seen.add(row); out.push(row); }
}
mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + name.replace(/\.in$/, '.out'), out.join('\n') + '\n');
