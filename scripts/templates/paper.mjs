// One page per paper.
import { paperActions } from '../lib/components.mjs';
import { authors, clean, e, kind, paperDate, themes, topics, year } from '../lib/helpers.mjs';
import { html } from '../lib/html.mjs';
export function paperPage(p) {
  const pTopics = topics(p);
  const citation = p.bibtex ? html`<section style="margin-top:40px">
      <h2>Citation</h2>
      <div class="paper-actions">
        <button type="button" class="plain-button" data-cite="${p.slug}">View and copy BibTeX</button>
        <a href="../citations/${p.slug}.bib" download>Download BibTeX</a>
    </div>
    </section>` : '';
  const content = html`<div class="wrap">
      <header class="detail-head">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="../papers.html">Publications</a>
          <span aria-hidden="true">/</span>
          <span>${year(p)}</span>
        </nav>
        <span class="eyebrow">${kind(p)} · ${year(p)}</span>
        <h1>${e(p.title)}</h1>
        <p class="authors">${authors(p)}</p>
        <p class="venue">${e(clean(p.publication))}</p>
        <div class="buttons">${paperActions(p, '../', true)}</div>
      </header>
      <div class="detail-body">
        <div>${p.abstract ? `<h2>Abstract</h2><p class="abstract">${e(p.abstract)}</p>` : `<p>Publication metadata and available resources are linked above.</p>`}${citation}</div>
        <aside class="detail-aside">
          <dl>
            <dt>Published</dt>
            <dd>${paperDate(p.date)}</dd>
            <dt>Type</dt>
            <dd>${kind(p)}</dd>${p.doi ? `<dt>DOI</dt><dd><a href="https://doi.org/${e(p.doi)}">${e(p.doi)}</a></dd>` : ''}${pTopics.length ? `<dt>Related themes</dt><dd>${pTopics.map(t => `<a href="../papers.html?topic=${t}">${e(themes.find(x => x.id === t).name)}</a>`).join('<br>')}</dd>` : ''}</dl>
        </aside>
      </div>
    </div>`;
  return content;
}
