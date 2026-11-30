// 404 page (GitHub Pages serves it for any missing address, so links are root-relative).
import { html } from '../lib/html.mjs';
export function notFoundPage() {
  return html`<div class="wrap">
        <header class="page-head">
          <span class="eyebrow">404</span>
          <h1>Page not found</h1>
          <p class="lede">This page could not be found. The research, publications and talks are a good place to start.</p>
          <div class="buttons">
            <a class="button" href="/">Return to the homepage</a>
          </div>
        </header>
      </div>`;
}
