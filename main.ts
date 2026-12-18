// Writes the CSV dedupe Node program (under 1000 chars) to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const entry = "import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';\n// One pass: header once, first occurrence of each exact data row kept.\nconst name = readdirSync('/input')[0];\nconst lines = readFileSync('/input/' + name, 'utf8').split('\\n');\nif (lines.at(-1) === '') lines.pop(); // single trailing empty line\nconst seen = new Set();\nconst out = [lines[0]];\nfor (let i = 1; i < lines.length; i++) {\n  const row = lines[i];\n  if (!seen.has(row)) { seen.add(row); out.push(row); }\n}\nmkdirSync('/output', { recursive: true });\nwriteFileSync('/output/' + name.replace(/\\.in$/, '.out'), out.join('\\n') + '\\n');\n";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, 'utf8');
