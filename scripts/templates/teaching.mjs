import { bySlug, e } from '../lib/helpers.mjs';
export function teachingPage(data, { e, bySlug }) {
  const names = students => students.map(e).join(' &amp; ');
  const courses = data.courses.filter(course => course.featured);

  return `<div class="wrap teaching-page">
    <header class="page-head teaching-head">
      <span class="eyebrow">University of Gothenburg</span>
      <h1>Teaching <em>and supervision</em></h1>
      <p class="lede">I teach across human-centered AI, information systems and society, and supervise student research on how people understand and experience intelligent systems.</p>
    </header>

    <nav class="topic-nav" aria-label="Teaching and supervision sections">
      <a class="chip" href="#programme">Programme development</a>
      <a class="chip" href="#courses">Courses</a>
      <a class="chip" href="#student-research">Student research</a>
      <a class="chip" href="#supervision">Supervision enquiries</a>
    </nav>

    <section class="programme-feature" id="programme" aria-labelledby="programme-title">
      <div>
        <span class="eyebrow">Programme development · University of Gothenburg</span>
        <h2 id="programme-title">Human-Centered<br>Artificial Intelligence</h2>
        <p class="programme-lead">${e(data.programme.role)}</p>
        <p>${e(data.programme.description)}</p>
        <a class="text-link" href="${e(data.programme.url)}">Programme information</a>
      </div>
      <div class="programme-facts">
        <span class="eyebrow">Master’s programme</span>
        <span class="programme-credits">${data.programme.credits}<span>ECTS</span></span>
        <p>Two years · Taught in ${e(data.programme.language)}</p>
        <div class="programme-disciplines"><span>People &amp; interaction</span><span>AI &amp; information systems</span><span>Society &amp; responsibility</span></div>
      </div>
    </section>

    <section class="teaching-section" id="courses" aria-labelledby="courses-title">
      <div class="section-top"><div><span class="eyebrow">Teaching</span><h2 id="courses-title">Courses and curriculum</h2></div></div>
      <p class="section-intro">My teaching experience includes course development, coordination, lecturing and examination at bachelor’s and master’s levels. These are selected courses I have been involved in over the years.</p>
      <div class="course-grid">${courses.map(course => `<article class="course-card">
        <span class="eyebrow">${e(course.code)} · ${e(course.level)} level · ${course.credits} ECTS</span>
        <h3>${e(course.title)}</h3>
        <p>${e(course.description)}</p>
        <div class="course-roles"><span class="sr-only">My involvement: </span>${course.roles.map(e).join(' · ')}</div>
        <a class="text-link" href="${e(course.url)}">${e(course.linkLabel)}</a>
      </article>`).join('')}</div>

      <details class="teaching-history">
        <summary>Full teaching overview (${data.courses.length} courses)</summary>
        <p class="history-intro">A record of course involvement over the years at the University of Gothenburg.</p>
        <table class="course-history-table">
          <caption class="sr-only">Courses, study levels and my teaching responsibilities</caption>
          <thead><tr><th scope="col">Course</th><th scope="col">Level</th><th scope="col">Involvement</th></tr></thead>
          <tbody>${data.courses.map(course => `<tr><th scope="row"><span class="course-code">${e(course.code)}</span>${e(course.title)}</th><td>${e(course.level)}${course.programme ? ` · ${e(course.programme)}` : ''}</td><td>${course.roles.map(e).join(' · ')}</td></tr>`).join('')}</tbody>
        </table>
      </details>
    </section>

    <section class="teaching-section" id="student-research" aria-labelledby="student-research-title">
      <div class="section-top"><div><span class="eyebrow">Supervision</span><h2 id="student-research-title">Selected theses</h2></div></div>
      <p class="section-intro">Selected bachelor’s and master’s theses I have supervised that led to published papers, on trust, fairness and the evaluation of recommender systems.</p>
      <div class="thesis-list">${data.theses.filter(thesis => thesis.selected).map(thesis => {
        const paper = thesis.paper ? bySlug(thesis.paper) : null;
        return `<article class="thesis-entry" id="${e(thesis.id)}">
          <div class="thesis-student"><span class="eyebrow">${thesis.year} · ${e(thesis.level)}</span><h3>${names(thesis.students)}</h3>${thesis.programme ? `<p>${e(thesis.programme)}</p>` : ''}${thesis.language ? `<p>Written in ${e(thesis.language)}</p>` : ''}</div>
          <div class="thesis-content"><h3>${e(thesis.title)}</h3><p>${e(thesis.summary)}</p>
            ${thesis.url || thesis.pdf ? `<div class="paper-actions">${thesis.url ? `<a href="${e(thesis.url)}">University record</a>` : ''}${thesis.pdf ? `<a href="${e(thesis.pdf)}">Thesis PDF</a>` : ''}</div>` : ''}
            ${paper ? `<div class="thesis-outcome"><span class="eyebrow">Related paper · ${e(thesis.paperVenue)}</span><a href="papers/${e(paper.slug)}.html">${e(paper.title)}</a>${thesis.paperPdf ? `<a class="thesis-paper-pdf" href="${e(thesis.paperPdf)}">Workshop paper PDF</a>` : ''}</div>` : ''}
          </div>
        </article>`;
      }).join('')}</div>

      <details class="teaching-history">
        <summary>Further theses (${data.theses.filter(t => !t.selected).length})</summary>
        <p class="history-intro">More bachelor’s and master’s theses I have supervised at the University of Gothenburg.</p>
        <table class="course-history-table thesis-history-table">
          <caption class="sr-only">Supervised theses with students, level and year</caption>
          <thead><tr><th scope="col">Thesis</th><th scope="col">Level</th><th scope="col">Year</th></tr></thead>
          <tbody>${data.theses.filter(thesis => !thesis.selected).map(thesis => `<tr id="thesis-${e(thesis.id)}"><th scope="row">${thesis.url ? `<a href="${e(thesis.url)}">${e(thesis.title)}</a>` : e(thesis.title)}<span class="thesis-history-students">${names(thesis.students)}</span>${thesis.paper && bySlug(thesis.paper) ? `<span class="thesis-history-paper">Led to the paper <a href="papers/${e(thesis.paper)}.html">${e(bySlug(thesis.paper).title)}</a> (${e(thesis.paperVenue)})</span>` : ''}</th><td>${e(thesis.level)}${thesis.programme ? `<br>${e(thesis.programme)}` : ''}${thesis.language ? `<br>In ${e(thesis.language)}` : ''}</td><td>${thesis.year}</td></tr>`).join('')}</tbody>
        </table>
      </details>
    </section>

    <section class="teaching-section supervision-section" id="supervision" aria-labelledby="supervision-title">
      <div><span class="eyebrow">Supervision enquiries</span><h2 id="supervision-title">Thesis and project<br>supervision</h2></div>
      <div><p>My supervision interests include recommender systems and personalization, evaluation and reproducibility, and human and societal perspectives on AI.</p><p>For thesis and project enquiries, get in touch with your programme and research interests.</p><div class="buttons"><a class="button" href="contact.html">Contact me</a></div><p class="phd-recruitment">PhD recruitment follows the university’s formal vacancy announcements. See <a href="https://www.gu.se/en/work-at-the-university-of-gothenburg/vacancies">University of Gothenburg vacancies</a> for advertised positions.</p></div>
    </section>
  </div>`;
}
