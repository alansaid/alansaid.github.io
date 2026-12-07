// Homepage.
import { recentUpdates } from '../lib/components.mjs';
import { papers, site } from '../lib/content.mjs';
import { authors, bySlug, e, safeURL, themes } from '../lib/helpers.mjs';
import { drawings, orbit } from '../lib/illustrations.mjs';
import { html } from '../lib/html.mjs';
// The one-sentence research summary, also used on the About page.
export const intro = 'I study how AI systems are evaluated, what they cost in computation and energy compared with what they deliver, and how they affect people and society. Most of my work builds on recommender systems and personalization.';
export function homePage() {
  const home = html`<div class="wrap">
      <section class="hero">
        <div class="hero-copy reveal">
          <span class="eyebrow">Alan Said · University of Gothenburg</span>
          <h1>Measuring progress
            <em>in AI</em>
          </h1>
          <p class="hero-intro">${intro}</p>
          <div class="buttons">
            <a class="button" href="research.html">Explore my research</a>
            <a class="button secondary" href="papers.html">Browse publications</a>
          </div>
        </div>
        <figure class="hero-art reveal reveal-delay">
          <div class="portrait-frame">
            <img src="assets/alan-said.webp" width="1000" height="1149" alt="Alan Said, Professor of Computer Science" fetchpriority="high">
          </div>
          <div class="orbit-badge">${orbit}</div>
          <figcaption class="portrait-label">
            <strong>Alan Said</strong>
            <span>Professor of Computer Science</span>
            <span>University of Gothenburg, Sweden</span>
          </figcaption>
        </figure>
      </section>
      <div class="hero-meta">
        <span>Evaluation. Human experience. Costs and consequences.</span>
        <div class="meta-links">
          <a href="https://scholar.google.se/citations?user=j4cTzn0AAAAJ">Google Scholar</a>
          <a href="https://www.gu.se/en/about/find-staff/alansaid">University profile</a>
        </div>
      </div>
      <section class="section research-home" aria-labelledby="home-research">
        <div class="section-top">
          <div>
            <span class="eyebrow">Research</span>
            <h2 id="home-research">Research areas</h2>
          </div>
          <a class="text-link" href="research.html">Research in more detail</a>
        </div>
        <div class="research-grid">${themes.map(t => `<a class="theme-card" href="research.html#${t.id}"><div class="theme-art">${drawings[t.id]}</div><h3>${e(t.name)}</h3><p>${e(t.short)}</p><span class="card-link">Read more</span></a>`).join('')}</div>
      </section>
      <section class="section selected-section" aria-labelledby="selected-work">
        <div class="section-top">
          <div>
            <span class="eyebrow">Publications</span>
            <h2 id="selected-work">Selected publications</h2>
          </div>
          <a class="text-link" href="papers.html">All ${papers.length} publications</a>
        </div>
        <div class="selected-grid">
          <article class="feature-paper">
            <span class="eyebrow">${e(site.home.featured.label)}</span>
            <div class="carbon-art" aria-hidden="true">
              <svg viewBox="0 0 470 138" fill="none">
                <ellipse cx="235" cy="70" rx="185" ry="48" stroke="#b2c39e" stroke-dasharray="3 6"/>
                <ellipse cx="235" cy="70" rx="100" ry="57" stroke="#b2c39e"/>
                <path d="M214 101c-15-45 3-70 56-75 6 50-8 79-51 73M206 111l49-65m-29 39-3-28m18 7 20 1" stroke="#537744" stroke-width="2"/>
                <circle cx="52" cy="70" r="7" fill="#d9ef8b" stroke="#537744"/>
                <circle cx="333" cy="56" r="7" fill="#d9ef8b" stroke="#537744"/>
                <circle cx="176" cy="107" r="5" fill="#537744"/>
              </svg>
            </div>
            <h3>
              <a href="papers/${site.home.featured.paper}.html">${e(site.home.featured.title || bySlug(site.home.featured.paper).title)}</a>
          </h3>
          <p class="paper-authors">${authors(bySlug(site.home.featured.paper))}</p>
          <p>${e(site.home.featured.text)}</p>
          <div class="paper-actions">
            <a href="papers/${site.home.featured.paper}.html">Read about the paper</a>${(site.home.featured.links || []).map(l => `<a href="${safeURL(l.url)}">${e(l.name)}</a>`).join('')}</div>
      </article>
      <div>${site.home.selected.map(({ paper: slug, label, text }) => `<article class="mini-paper"><span class="eyebrow">${e(label)}</span><h3><a href="papers/${slug}.html">${e(bySlug(slug).title)}</a></h3><p class="paper-authors">${authors(bySlug(slug))}</p><p>${e(text)}</p></article>`).join('')}</div>
    </div>
    </section>
    </div>
    <section class="activity-band">
      <div class="wrap activity-layout">
        <div>
          <span class="eyebrow">Updates</span>
          <h2>Recent updates</h2>
          <p>New papers, talks and media coverage.</p>
        </div>
        <div>${recentUpdates()}</div>
      </div>
    </section>`;
  return home;
}
