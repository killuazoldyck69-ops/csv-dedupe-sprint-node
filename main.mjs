import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
// Single pass: header first, then every exact row only once, in order.
const file = readdirSync('/input')[0];
const rows = readFileSync('/input/' + file, 'utf8').split('\n');
if (rows.at(-1) === '') rows.pop();
const kept = new Set();
const result = [rows[0] ?? ''];
for (const row of rows.slice(1)) {
  if (!kept.has(row)) { kept.add(row); result.push(row); }
}
mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + file.replace(/\.in$/, '.out'), result.join('\n') + '\n');
