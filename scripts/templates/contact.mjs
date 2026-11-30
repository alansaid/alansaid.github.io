// Contact page.
import { html } from '../lib/html.mjs';
export function contactPage() {
  const contact = html`<div class="wrap">
      <header class="page-head">
        <span class="eyebrow">Contact</span>
        <h1>Contact</h1>
        <p class="lede">For research collaboration, invited talks and media enquiries.</p>
      </header>
      <div class="contact-page">
        <div>
          <a class="email" data-mail-user="nala" data-mail-domain="es.ug">alan [at] gu [dot] se</a>
          <p>Professor of Computer Science<br>Department of Applied Information Technology<br>University of Gothenburg</p>
          <h2>Visiting address</h2>
          <address>Medicinaregatan 7B<br>417 56 Gothenburg<br>Sweden</address>
          <a class="text-link" style="margin-top:15px" href="https://maps.app.goo.gl/P1Li9jNZUKZCoJqT8">Find the department</a>
          <h2>Elsewhere</h2>
          <div class="contact-profiles">
            <a href="https://scholar.google.se/citations?user=j4cTzn0AAAAJ">Google Scholar</a>
            <a rel="me" href="https://orcid.org/0000-0002-2929-0529">ORCID</a>
            <a href="https://dblp.uni-trier.de/pid/71/7413.html">DBLP</a>
            <a rel="me" href="https://github.com/alansaid">GitHub</a>
            <a href="https://www.linkedin.com/in/alansaid">LinkedIn</a>
            <a rel="me" href="https://bsky.app/profile/alansaid.com">Bluesky</a>
            <a rel="me" href="https://recsys.social/@alansaid">Mastodon</a>
            <a href="https://dl.acm.org/profile/81413593442">ACM Digital Library</a>
            <a href="https://www.scopus.com/authid/detail.uri?authorId=27868044600">Scopus</a>
            <a href="https://www.webofscience.com/wos/author/rid/AAC-4905-2019">Web of Science</a>
          </div>
        </div>
        <aside>
          <div class="about-note">
            <h3>Prospective PhD students</h3>
            <p>All available PhD positions are advertised through the University of Gothenburg’s formal recruitment process. Please check for an advertised position that lists me as a contact person before getting in touch.</p>
            <a class="text-link" style="margin-top:18px" href="https://www.gu.se/en/work-at-the-university-of-gothenburg/vacancies">University vacancies</a>
          </div>
          <div class="about-note">
            <h3>Event organisers &amp; media</h3>
            <p>A short biography and a full-resolution portrait are available to download.</p>
            <a class="text-link" style="margin-top:18px" href="about.html#short-bio">Biography &amp; photograph</a>
          </div>
        </aside>
      </div>
    </div>`;
  return contact;
}
