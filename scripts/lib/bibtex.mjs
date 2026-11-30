// Reading BibTeX: a small parser and LaTeX-to-text conversion, enough for citation files from ACM, DBLP and Scholar.
export function parseBib(text) {
  const head = /@(\w+)\s*[{(]\s*([^,\s]*)\s*,/.exec(text);
  if (!head) return null;
  const fields = {};
  let i = head.index + head[0].length;
  while (i < text.length) {
    const name = /^[\s,]*([\w:-]+)\s*=\s*/.exec(text.slice(i));
    if (!name) break;
    i += name[0].length;
    let value = '';
    if (text[i] === '{') {
      let depth = 0, j = i;
      for (; j < text.length; j++) { if (text[j] === '{') depth++; else if (text[j] === '}' && --depth === 0) break; }
      value = text.slice(i + 1, j); i = j + 1;
    } else if (text[i] === '"') {
      let j = i + 1, depth = 0;
      for (; j < text.length; j++) { if (text[j] === '{') depth++; else if (text[j] === '}') depth--; else if (text[j] === '"' && depth === 0 && text[j - 1] !== '\\') break; }
      value = text.slice(i + 1, j); i = j + 1;
    } else {
      const bare = /^[^,}\s]+/.exec(text.slice(i)); value = bare ? bare[0] : ''; i += value.length;
    }
    fields[name[1].toLowerCase()] = value.trim();
  }
  return { type: head[1].toLowerCase(), key: head[2], fields };
}
const accentMap = { '"': { a: 'ä', o: 'ö', u: 'ü', e: 'ë', i: 'ï', A: 'Ä', O: 'Ö', U: 'Ü' }, "'": { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', y: 'ý', c: 'ć', n: 'ń', s: 'ś', z: 'ź', E: 'É', A: 'Á' }, '`': { a: 'à', e: 'è', i: 'ì', o: 'ò', u: 'ù' }, '^': { a: 'â', e: 'ê', i: 'î', o: 'ô', u: 'û' }, '~': { a: 'ã', n: 'ñ', o: 'õ', N: 'Ñ' }, c: { c: 'ç', s: 'ş', C: 'Ç' }, v: { c: 'č', s: 'š', z: 'ž', r: 'ř', e: 'ě', C: 'Č', S: 'Š', Z: 'Ž' } };
export const latex = value => String(value ?? '')
  .replace(/\\(["'`^~])\s*\{?\\?([A-Za-z])\}?/g, (m, a, c) => accentMap[a]?.[c] ?? c)
  .replace(/\\([cv])\s*\{([A-Za-z])\}/g, (m, a, c) => accentMap[a]?.[c] ?? c)
  .replace(/\\(aa|AA|ss|ae|AE|o|O|l|L)(?![A-Za-z])\s?/g, (m, c) => ({ aa: 'å', AA: 'Å', ss: 'ß', ae: 'æ', AE: 'Æ', o: 'ø', O: 'Ø', l: 'ł', L: 'Ł' }[c]))
  .replace(/\\(?:emph|textit|textbf|textsc|text|mathrm)\s*\{([^}]*)\}/g, '$1')
  .replace(/\\([&%_$#])/g, '$1').replace(/---/g, '—').replace(/--/g, '–').replace(/(?<!\\)~/g, ' ')
  .replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();
const bibTypes = { article: 'article-journal', inproceedings: 'paper-conference', conference: 'paper-conference', incollection: 'chapter', inbook: 'chapter', book: 'book', proceedings: 'Edited Volume', phdthesis: 'thesis', mastersthesis: 'thesis' };
const months = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
export function paperFromBib(bib, slug) {
  const f = bib.fields;
  const name = n => { const parts = latex(n).split(/\s*,\s*/); const full = parts.length > 1 ? `${parts.slice(1).join(' ')} ${parts[0]}` : parts[0]; return /^alan said$/i.test(full) ? 'alan' : full; };
  const month = f.month ? (Number(f.month) || months[latex(f.month).slice(0, 3).toLowerCase()] || 1) : 1;
  const pad = n => String(n).padStart(2, '0');
  const result = {
    title: latex(f.title),
    authors: (f.author || f.editor || '').split(/\s+and\s+/i).filter(Boolean).map(name),
    date: `${latex(f.year).slice(0, 4)}-${pad(month)}-${pad(Number(f.day) || 1)}`,
    publication_types: [bibTypes[bib.type] || 'manuscript'],
    publication: latex(f.booktitle || f.journal || f.howpublished || f.school || f.institution || (bib.type === 'proceedings' || bib.type === 'book' ? f.publisher : '')),
    doi: latex(f.doi).replace(/^https?:\/\/(dx\.)?doi\.org\//, ''),
    abstract: latex(f.abstract)
  };
  if (!result.title || !/^\d{4}/.test(result.date)) throw new Error(`content/papers/${slug}/cite.bib needs at least a title and a year`);
  if (!result.doi && f.url) result.links = [{ name: 'Paper', url: f.url }];
  return result;
}

// Fields that reference-manager and Scholar exports add but that don't belong in a citation someone copies.
// Removed from the downloadable citations/<slug>.bib only; content/papers/*/cite.bib is left as it is.
const exportFields = new Set(['copyright', 'keywords', 'urldate', 'language', 'shorttitle', 'file', 'annote', 'mendeley-tags']);
const exportNote = /^\s*(ISSN|Publisher|Number|Place|Num Pages|Series):|^\s*Just Accepted\s*$/i;
export function cleanBib(text) {
  const head = /@(\w+)\s*[{(]\s*([^,\s]*)\s*,/.exec(text);
  if (!head) return text;
  const cuts = [];
  let i = head.index + head[0].length;
  while (i < text.length) {
    const name = /^[\s,]*([\w:-]+)\s*=\s*/.exec(text.slice(i));
    if (!name) break;
    const start = i + /^[\s,]*/.exec(name[0])[0].length;
    i += name[0].length;
    let value;
    if (text[i] === '{') {
      let depth = 0, j = i;
      for (; j < text.length; j++) { if (text[j] === '{') depth++; else if (text[j] === '}' && --depth === 0) break; }
      value = text.slice(i + 1, j); i = j + 1;
    } else if (text[i] === '"') {
      let j = i + 1, depth = 0;
      for (; j < text.length; j++) { if (text[j] === '{') depth++; else if (text[j] === '}') depth--; else if (text[j] === '"' && depth === 0 && text[j - 1] !== '\\') break; }
      value = text.slice(i + 1, j); i = j + 1;
    } else {
      value = (/^[^,}\s]+/.exec(text.slice(i)) || [''])[0]; i += value.length;
    }
    const field = name[1].toLowerCase();
    if (exportFields.has(field) || (field === 'note' && exportNote.test(value))) {
      let from = start, to = i;
      const comma = /^\s*,/.exec(text.slice(to)); if (comma) to += comma[0].length;
      const lineStart = text.lastIndexOf('\n', from - 1) + 1;
      if (/^[ \t]*$/.test(text.slice(lineStart, from))) { from = lineStart; const eol = /^[ \t]*\n/.exec(text.slice(to)); if (eol) to += eol[0].length; }
      cuts.push([from, to]);
    }
  }
  let out = text;
  for (const [from, to] of cuts.reverse()) out = out.slice(0, from) + out.slice(to);
  return out;
}
