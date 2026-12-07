// The frame around every page: <head>, header and menu, contact band and footer.
import { SITE, e } from '../lib/helpers.mjs';
import { html } from '../lib/html.mjs';
function nav(active, base) {
  return html`<header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="${base}index.html" aria-label="Alan Said, home">
          <span class="brand-mark" aria-hidden="true">
          </span>
          <span>alan said.</span>
        </a>
        <nav class="desktop-nav" id="main-nav" aria-label="Main navigation">${[['research', 'Research'], ['papers', 'Publications'], ['teaching', 'Teaching'], ['talks', 'Talks'], ['about', 'About'], ['service', 'Service'], ['media', 'Media']].map(([id, label]) => `<a href="${base}${id}.html"${active === id ? ' aria-current="page"' : ''}>${label}</a>`).join('')}<a class="nav-contact" href="${base}contact.html"${active === 'contact' ? ' aria-current="page"' : ''}>Get in touch</a>
        </nav>
        <div class="header-tools">
          <div class="theme-control" hidden>
            <label class="sr-only" for="color-theme">Color theme</label>
            <svg class="theme-icon theme-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <circle cx="12" cy="12" r="4"/>
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
            </svg>
            <svg class="theme-icon theme-icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M20.5 14.2A9 9 0 0 1 9.8 3.5a9 9 0 1 0 10.7 10.7Z"/>
            </svg>
            <select id="color-theme" class="theme-select" data-theme-select title="Color theme">
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
          <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="main-nav">Menu</button>
        </div>
      </div>
    </header>`;
}
function contactBand(base) {
  return html`<section class="contact-band">
      <div class="wrap contact-inner">
        <div>
          <span class="eyebrow">Research and collaboration</span>
          <h2>Contact</h2>
          <p>For research collaboration, invited talks or media enquiries, please get in touch.</p>
        </div>
        <a class="button" href="${base}contact.html">Get in touch</a>
      </div>
    </section>`;
}
function footer(base) {
  return html`<footer class="site-footer">
      <div class="wrap">
        <div class="footer-top">
          <div class="footer-name">Alan Said<span>Professor of Computer Science · University of Gothenburg</span>
          </div>
          <nav class="footer-links" aria-label="Academic profiles and contact">
            <a href="https://scholar.google.se/citations?user=j4cTzn0AAAAJ">Google Scholar</a>
            <a rel="me" href="https://orcid.org/0000-0002-2929-0529">ORCID</a>
            <a href="https://dblp.uni-trier.de/pid/71/7413.html">DBLP</a>
            <a href="https://www.gu.se/en/about/find-staff/alansaid">University profile</a>
            <a rel="me" href="https://bsky.app/profile/alansaid.com">Bluesky</a>
            <a href="https://www.linkedin.com/in/alansaid">LinkedIn</a>
            <a href="${base}contact.html">Contact</a>
          </nav>
        </div>
        <div class="footer-bottom">
          <span>© 2026 Alan Said · Gothenburg, Sweden</span>
          <span>AI evaluation and recommender systems.</span>
        </div>
      </div>
    </footer>`;
}
function citationDialog() {
  return html`<dialog class="citation-dialog" id="citation-dialog" aria-labelledby="citation-heading">
      <div class="dialog-header">
        <h2 id="citation-heading">Cite this work</h2>
        <button type="button" class="close-dialog">Close</button>
      </div>
      <pre id="citation-text" tabindex="0">
      </pre>
      <div class="buttons">
        <button type="button" class="button" id="copy-citation">Copy BibTeX</button>
        <a class="button secondary" id="download-citation">Download .bib</a>
      </div>
      <p class="citation-status" role="status" id="citation-status">
      </p>
    </dialog>`;
}
export function layout(title, content, active = '', base = '', options = {}) {
  const description = options.description || 'Alan Said is Professor of Computer Science at the University of Gothenburg. Research on the evaluation, costs and consequences of AI, with a focus on recommender systems.';
  const cites = options.citations ? citationDialog() : '';
  return html`<!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <meta name="theme-color" content="#173f35">
        <title>${e(title)}${title === 'Alan Said' ? ' — Evaluation, costs and consequences of AI' : ' — Alan Said'}</title>
        <meta name="description" content="${e(description)}">${options.noIndex ? '<meta name="robots" content="noindex">' : '<link rel="canonical" href="%%PAGE_URL%%"><meta property="og:url" content="%%PAGE_URL%%">'}<meta property="og:type" content="${options.ogType || 'website'}">
        <meta property="og:site_name" content="Alan Said">
        <meta property="og:title" content="${e(title)}">
        <meta property="og:description" content="${e(description)}">
        <meta property="og:image" content="${SITE}assets/social-card.jpg">
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <meta property="og:image:alt" content="Alan Said, Professor of Computer Science at the University of Gothenburg">
        <meta name="twitter:card" content="summary_large_image">
        <link rel="alternate" type="application/rss+xml" title="Alan Said: new papers and talks" href="${base}feed.xml">${options.head || ''}<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
        <script src="${base}assets/theme.js">
        </script>
        <link rel="stylesheet" href="${base}assets/site.css">
        <link rel="stylesheet" href="${base}assets/theme.css">${(options.styles || []).map(style => `<link rel="stylesheet" href="${base}assets/${style}.css">`).join('')}<script src="${base}assets/site.js" defer>
        </script>
      </head>
      <body>
        <a class="skip-link" href="#main">Skip to content</a>${nav(active, base)}<main id="main">${content}</main>${options.noContact ? '' : contactBand(base)}${footer(base)}${cites}</body>
    </html>`;
}
