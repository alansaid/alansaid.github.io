// Reads everything in content/: papers, talks, press, service, teaching and the hand-picked lists in site.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseBib, paperFromBib } from './bibtex.mjs';

export const root = fileURLToPath(new URL('../../', import.meta.url));
export const contentDir = path.join(root, 'content');
const readJSON = file => JSON.parse(fs.readFileSync(path.join(contentDir, file), 'utf8'));
export const site = readJSON('site.json');
export const serviceData = readJSON('service.json');
export const teaching = readJSON('teaching.json');
export const pressData = readJSON('press.json');

// ---------- Reading papers and talks ----------
// A paper is a folder in content/papers/<slug>/ holding cite.bib (required), paper.json (optional) and any files
// to host (PDFs, posters). Fields in paper.json take precedence; anything it leaves out is read from cite.bib.
const readIf = file => fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
const folders = dir => fs.readdirSync(path.join(contentDir, dir), { withFileTypes: true }).filter(d => d.isDirectory() && !d.name.startsWith('.')).map(d => d.name);
const extraFiles = (dir, skip) => fs.readdirSync(dir).filter(f => !skip.includes(f) && !f.startsWith('.'));
const byDateThenSlug = (a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0) || a.slug.localeCompare(b.slug);
export const papers = folders('papers').map(slug => {
  const dir = path.join(contentDir, 'papers', slug);
  const bibtex = readIf(path.join(dir, 'cite.bib')).trim() ? readIf(path.join(dir, 'cite.bib')).trimEnd() + '\n' : '';
  const json = readIf(path.join(dir, 'paper.json'));
  if (!bibtex && !json) throw new Error(`content/papers/${slug}/ needs a cite.bib or a paper.json`);
  const bib = bibtex ? parseBib(bibtex) : null;
  const fromBib = bib ? paperFromBib(bib, slug) : {};
  const own = json ? JSON.parse(json) : {};
  if (json) delete fromBib.links; // links come from paper.json when it exists
  const merged = { ...Object.fromEntries(Object.entries(fromBib).filter(([, v]) => v !== '' && !(Array.isArray(v) && !v.length))), ...own };
  if (merged.abstract) merged.abstract = String(merged.abstract).replace(/\\(?:emph|textit|textbf|textsc)\s*\{([^}]*)\}/g, '$1');
  return { ...merged, slug, bibtex, files: extraFiles(dir, ['cite.bib', 'paper.json']) };
}).sort(byDateThenSlug);
// A talk is a folder in content/talks/<slug>/ holding talk.json, an optional thumbnail (preview.webp, .jpg, .jpeg or .png,
// any size; lib/images.mjs converts it), and any files it links to.
export const talks = folders('talks').map(slug => {
  const dir = path.join(contentDir, 'talks', slug);
  const t = { ...JSON.parse(fs.readFileSync(path.join(dir, 'talk.json'), 'utf8')), slug };
  const previews = fs.readdirSync(dir).filter(f => /^preview\.(webp|jpe?g|png)$/i.test(f));
  if (previews.length > 1) throw new Error(`content/talks/${slug}/ has more than one thumbnail (${previews.join(', ')}); keep one.`);
  t.files = extraFiles(dir, ['talk.json', ...previews]);
  if (previews.length) { t.previewSource = path.join(dir, previews[0]); t.preview = `assets/talks/${slug}.webp`; }
  for (const key of ['url_slides', 'url_video', 'url_pdf']) if (t[key] && t.files.includes(t[key])) t[key] = `assets/talks/${slug}/${t[key]}`;
  return t;
}).sort(byDateThenSlug);
for (const t of talks) for (const l of t.links || []) {
  if (!/^https?:/.test(l.url || '')) throw new Error(`content/talks/${t.slug}/talk.json has a link without a web address.`);
  if (l.paper ? !papers.some(p => p.slug === l.paper) : !l.title) throw new Error(`content/talks/${t.slug}/talk.json links to ${l.paper ? `a paper that does not exist: ${l.paper}` : `${l.url} without a title`}`);
}
for (const ref of [site.home.featured.paper, ...site.home.selected.map(x => x.paper), ...site.themes.flatMap(t => t.papers.map(x => x.paper))]) if (!papers.some(p => p.slug === ref)) throw new Error(`content/site.json mentions a paper that does not exist: ${ref}`);
// Press entries with a working link; the media page and the homepage use these.
export const usablePress = pressData.filter(p => /^https?:/.test(p.link || '') && !['broken', 'dead'].includes(p.link_status?.toLowerCase()));
