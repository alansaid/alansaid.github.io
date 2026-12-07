// About page, with the short bio for organisers.
import { intro } from './home.mjs';
import { html } from '../lib/html.mjs';
export function aboutPage() {
  const bio = 'Alan Said is a Professor of Computer Science at the University of Gothenburg, Sweden. He studies how AI systems are evaluated, what they cost compared with what they deliver, and how they affect people and society, with most of his work in recommender systems and personalization. His work connects evaluation and reproducibility with questions about human preferences, trust, fairness and sustainability. He led the development of the university’s MSc programme in Human-Centered Artificial Intelligence.';
  const about = html`<div class="wrap">
      <header class="page-head">
        <span class="eyebrow">About</span>
        <h1>About <em>Alan Said</em>
        </h1>
        <p class="lede">I’m Alan Said, Professor of Computer Science at the University of Gothenburg, Sweden.</p>
      </header>
      <div class="about-layout">
        <div class="prose">
          <p>${intro}</p>
          <p>My research connects evaluation and reproducibility with questions about human preferences, interaction and trust. I examine how experimental choices shape our conclusions, and how those conclusions relate to what people need from recommendation systems.</p>
          <p>I investigate fairness, accountability and the environmental costs of personalization. These questions inform how we design systems, what we measure, and what we count as progress.</p>
          <p>My background spans academia and industry, including positions at Centrum Wiskunde &amp; Informatica, Delft University of Technology and the University of Skövde, and work as a machine learning engineer at Recorded Future.</p>
          <p>I chair the <a href="https://recsys.acm.org/steering-committee/">ACM RecSys Steering Committee</a> and have served as General Co-Chair of ACM RecSys and ACM UMAP. I led the development of the <a href="https://www.gu.se/en/study-gothenburg/human-centered-artificial-intelligence-masters-programme-t2hai">MSc programme in Human-Centered Artificial Intelligence</a> at Gothenburg.</p>
          <p>
            <a class="text-link" href="teaching.html">Teaching &amp; supervision</a>
          </p>
          <h2>Education</h2>
          <div class="education-row">
            <time>2013</time>
            <div>
              <strong>PhD in Computer Science</strong>
              <span>Technische Universität Berlin</span>
            </div>
          </div>
          <div class="education-row">
            <time>2008</time>
            <div>
              <strong>MSc in Engineering (Civilingenjör), Computer Science</strong>
              <span>Chalmers University of Technology</span>
            </div>
          </div>
          <div class="education-row">
            <time>2008</time>
            <div>
              <strong>MSc in Algorithms and Logic</strong>
              <span>Chalmers University of Technology</span>
            </div>
          </div>
        </div>
        <aside class="about-sidebar">
          <figure>
            <div class="about-portrait">
              <img src="assets/alan-said.webp" alt="Portrait of Alan Said" width="1000" height="1149">
            </div>
            <figcaption class="caption">For event organisers and media: <a href="assets/alan-said-original.jpg" download>download the full-resolution portrait</a>.<br>Photo: Johan Wingborg, University of Gothenburg.</figcaption>
          </figure>
          <div class="about-note">
            <h3>Based in Gothenburg</h3>
            <p>Department of Applied Information Technology<br>University of Gothenburg<br>Sweden</p>
            <a class="text-link" style="margin-top:15px" href="https://www.gu.se/en/about/find-staff/alansaid">University profile</a>
          </div>
        </aside>
      </div>
      <section class="bio-block">
        <span class="eyebrow" style="margin-bottom:15px">For event organisers &amp; media</span>
        <h2>A short biography.</h2>
        <p id="short-bio">${bio}</p>
        <div class="buttons">
          <button type="button" class="button secondary" id="copy-bio" hidden>Copy biography</button>
          <a class="text-link" href="assets/alan-said-original.jpg" download>Download portrait</a>
        </div>
        <p class="caption photo-credit">Photo: Johan Wingborg, University of Gothenburg. Please credit the photographer when using the portrait.</p>
        <p class="citation-status" id="bio-status" role="status">
        </p>
      </section>
    </div>`;
  return about;
}
