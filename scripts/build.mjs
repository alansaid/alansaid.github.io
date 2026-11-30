// Builds the website: reads content/ (lib/content.mjs), renders each page (templates/), and writes everything to docs/.
// docs/ is emptied first so removed pages never linger. GitHub Pages publishes docs/.
import fs from 'node:fs';
import path from 'node:path';
import { cleanBib } from './lib/bibtex.mjs';
import { scholarMeta } from './lib/components.mjs';
import { contentDir, papers, root, talks, teaching } from './lib/content.mjs';
import { writeFeeds } from './lib/feeds.mjs';
import { writeThumbnail } from './lib/images.mjs';
import { bySlug, e, jsonLD, pageURL, person, plain, summarize } from './lib/helpers.mjs';
import { aboutPage } from './templates/about.mjs';
import { contactPage } from './templates/contact.mjs';
import { homePage } from './templates/home.mjs';
import { layout } from './templates/layout.mjs';
import { mediaPage } from './templates/media.mjs';
import { notFoundPage } from './templates/not-found.mjs';
import { paperPage } from './templates/paper.mjs';
import { papersPage } from './templates/papers.mjs';
import { researchPage } from './templates/research.mjs';
import { servicePage } from './templates/service.mjs';
import { talkPage } from './templates/talk.mjs';
import { talksPage } from './templates/talks.mjs';
import { teachingPage } from './templates/teaching.mjs';

const out = path.join(root, 'docs');
fs.rmSync(out, { recursive: true, force: true });
const sitemapFiles = [];
function write(file, html) {
  const target = path.join(out, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  if (file.endsWith('.html')) {
    if (html.includes('%%PAGE_URL%%')) sitemapFiles.push(file);
    html = html.replaceAll('%%PAGE_URL%%', pageURL(file));
  }
  fs.writeFileSync(target, html);
}

write('index.html', layout('Alan Said', homePage(), '', '', { head: jsonLD({ '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: person }) }));
write('research.html', layout('Research', researchPage(), 'research'));
write('teaching.html', layout('Teaching & supervision', teachingPage(teaching, { e, bySlug }), 'teaching', '', { styles: ['teaching'], description: 'Teaching, programme development and student research supervised by Alan Said at the University of Gothenburg. Human-centered AI, information systems and society.' }));
write('papers.html', layout('Publications', papersPage(), 'papers', '', { citations: true }));
// Abstracts for the publication search, loaded by site.js only when someone starts searching.
write('papers/abstracts.json', JSON.stringify(Object.fromEntries(papers.filter(p => p.abstract).map(p => [p.slug, plain(p.abstract)]))));
for (const p of papers) {
  write(`papers/${p.slug}.html`, layout(p.title, paperPage(p), 'papers', '../', { citations: [p], description: summarize(p.abstract || p.title), ogType: 'article', head: scholarMeta(p) }));
  if (p.bibtex) write(`citations/${p.slug}.bib`, cleanBib(p.bibtex));
}
write('talks.html', layout('Talks', talksPage(), 'talks'));
for (const t of talks) write(`talks/${t.slug}.html`, layout(t.title, talkPage(t), 'talks', '../', { description: summarize(t.abstract || t.summary || t.title) }));
write('about.html', layout('About', aboutPage(), 'about', '', { head: jsonLD({ '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: person }), description: 'About Alan Said, Professor of Computer Science at the University of Gothenburg: biography, education, short bio and portrait for event organisers and media.' }));
write('service.html', layout('Community service', servicePage(), 'service'));
write('media.html', layout('Press & media', mediaPage(), 'media'));
write('contact.html', layout('Contact', contactPage(), 'contact', '', { noContact: true }));
write('404.html', layout('Page not found', notFoundPage(), '', '/', { noContact: true, noIndex: true }));
writeFeeds(write, sitemapFiles);
const copyDir = (from, to) => { if (fs.existsSync(from)) fs.cpSync(from, to, { recursive: true, filter: src => !path.basename(src).startsWith('.') || path.basename(src) === '.nojekyll' }); };
copyDir(path.join(root, 'assets'), path.join(out, 'assets'));
copyDir(path.join(root, 'static'), out);
for (const p of papers) for (const f of p.files) { fs.mkdirSync(path.join(out, 'papers', 'files', p.slug), { recursive: true }); fs.copyFileSync(path.join(contentDir, 'papers', p.slug, f), path.join(out, 'papers', 'files', p.slug, f)); }
for (const t of talks) {
  const dir = path.join(contentDir, 'talks', t.slug);
  fs.mkdirSync(path.join(out, 'assets', 'talks'), { recursive: true });
  if (t.preview) await writeThumbnail(t.previewSource, path.join(out, t.preview));
  for (const f of t.files) { fs.mkdirSync(path.join(out, 'assets', 'talks', t.slug), { recursive: true }); fs.copyFileSync(path.join(dir, f), path.join(out, 'assets', 'talks', t.slug, f)); }
}
console.log(`Built 9 main pages, ${papers.length} publication pages and ${talks.length} talk pages into docs/.`);
