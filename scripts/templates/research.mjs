// Research page: the three themes, their key papers and research projects.
import { related } from '../lib/components.mjs';
import { site } from '../lib/content.mjs';
import { bySlug, e, themes } from '../lib/helpers.mjs';
import { drawings } from '../lib/illustrations.mjs';
import { html } from '../lib/html.mjs';
export function researchPage() {
  const research = html`<div class="wrap">
      <header class="page-head research-head">
        <span class="eyebrow">Research</span>
        <h1>AI evaluation<br>
          <em>and recommender systems</em>
        </h1>
        <p class="lede">I connect reliable experimental evidence with people’s experiences and the environmental and societal consequences of AI systems, mainly in recommender systems and personalization.</p>
      </header>
      <nav class="topic-nav" aria-label="Research themes">${themes.map(t => `<a class="chip" href="#${t.id}">${e(t.label)}</a>`).join('')}</nav>${themes.map(t => html`<section class="research-section" id="${t.id}">
      <div>
        <div class="theme-art">${drawings[t.id]}</div>
        <h2>${e(t.name)}</h2>
      </div>
      <div>
        <p class="question">
          <em>${e(t.question)}</em>
        </p>
        <p class="prose">${e(t.prose)}</p>
        <div class="related">${t.papers.map(({ paper, note }) => ({ p: bySlug(paper), note })).sort((a, b) => b.p.date.localeCompare(a.p.date)).map(({ p, note }) => related(p, note)).join('')}</div>
        <a class="text-link" href="papers.html?topic=${t.id}">Browse related publications</a>
      </div>
    </section>`).join('')}<section class="project-strip">
        <span class="eyebrow" style="margin-bottom:15px">Research projects</span>
        <h2>Selected research projects</h2>
        <ul>${site.projects.map(x => `<li>${e(x)}</li>`).join('')}</ul>
        <a class="text-link" style="margin-top:22px" href="https://www.gu.se/en/about/find-staff/alansaid">Projects on my university profile</a>
      </section>
    </div>`;
  return research;
}
