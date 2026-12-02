// Fails the build if src/data references an image or PDF that isn't in public/.
// Catches typos in file names before they show up as blank cards on the site.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dataDir = 'src/data';
const missing = [];

for (const file of readdirSync(dataDir)) {
  const text = readFileSync(join(dataDir, file), 'utf8')
    .split('\n').filter(line => !line.trim().startsWith('//')).join('\n');
  for (const [, path] of text.matchAll(/\$\{b\}([^`'"]+)/g)) {
    if (!existsSync(join('public', path))) missing.push(`${file}: ${path}`);
  }
}

if (missing.length) {
  console.error('Missing files referenced in src/data:\n  ' + missing.join('\n  '));
  process.exit(1);
}
console.log('All referenced assets exist.');
