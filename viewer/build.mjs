// Puts the viewer, your film and its music into one page that opens with a double click:
//   node build.mjs <film.js> <page.html>
// Images and fonts your film loads from files are not included: put them in film.js as data URLs.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [filmFile, pageFile] = process.argv.slice(2);
if (!filmFile || !pageFile) {
  console.error('Usage: node build.mjs <film.js> <page.html>');
  process.exit(1);
}
const KINDS = { '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg' };
const viewer = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'viewer.html'), 'utf8');
const film = readFileSync(filmFile, 'utf8').replace(/(\bmusic:\s*)(['"])([^'"]+)\2/, (_, start, quote, name) => {
  if (name.startsWith('data:')) return `${start}${quote}${name}${quote}`;
  const kind = KINDS[extname(name).toLowerCase()];
  if (!kind) throw new Error(`Unknown kind of music file: ${name}`);
  return `${start}'data:${kind};base64,${readFileSync(join(dirname(filmFile), name)).toString('base64')}'`;
});
const inPage = film.replace(/<\/script/gi, '<\\/script');
writeFileSync(pageFile, viewer.replace('<script src="film.js"></script>', () => `<script>\n${inPage}\n</script>`));
