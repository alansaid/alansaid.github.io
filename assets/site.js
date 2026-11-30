(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  const closeMenu = () => { nav?.classList.remove('is-open'); menuButton?.setAttribute('aria-expanded', 'false'); };
  menuButton?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  window.matchMedia('(min-width:1101px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const rows = [...document.querySelectorAll('[data-publication]')];
  if (rows.length) {
    document.querySelector('[data-filter-controls]').hidden = false;
    const search = document.querySelector('#publication-search');
    const year = document.querySelector('#publication-year');
    const kind = document.querySelector('#publication-kind');
    const topicButtons = [...document.querySelectorAll('[data-topic]')];
    const reset = document.querySelector('#reset-filters');
    const count = document.querySelector('#publication-count');
    const headings = [...document.querySelectorAll('[data-year-heading]')];
    // Search covers title, authors and venue from the page; abstracts load from a separate file on the first search.
    const indexed = rows.map(row => ({ row, slug: row.querySelector('h3 a').getAttribute('href').replace(/^papers\/|\.html$/g, ''), text: normalize(['h3', '.authors', '.venue'].map(s => row.querySelector(s)?.textContent || '').join(' ')) }));
    let abstractsLoaded = false;
    const loadAbstracts = () => {
      if (abstractsLoaded || !search.dataset.abstracts) return;
      abstractsLoaded = true;
      fetch(search.dataset.abstracts).then(r => r.ok ? r.json() : {}).then(abstracts => {
        for (const item of indexed) if (abstracts[item.slug]) item.text += ' ' + normalize(abstracts[item.slug]);
        if (search.value.trim()) apply(false);
      }).catch(() => {});
    };
    let topic = '';
    function apply(updateURL = true) {
      const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
      let matches = 0;
      const visibleYears = new Set();
      for (const { row, text } of indexed) {
        const match = terms.every(term => text.includes(term)) && (!year.value || row.dataset.year === year.value) && (!kind.value || row.dataset.kind === kind.value) && (!topic || row.dataset.topics.split(' ').includes(topic));
        row.hidden = !match;
        if (match) { matches++; visibleYears.add(row.dataset.year); }
      }
      headings.forEach(h => { h.hidden = !visibleYears.has(h.dataset.yearHeading); });
      topicButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.topic === topic)));
      count.textContent = `${matches} ${matches === 1 ? 'publication' : 'publications'}${matches !== rows.length ? ` of ${rows.length}` : ''}`;
      document.querySelector('#no-results').hidden = matches !== 0;
      reset.hidden = !(search.value || year.value || kind.value || topic);
      if (updateURL) {
        const params = new URLSearchParams();
        if (search.value) params.set('q', search.value);
        if (year.value) params.set('year', year.value);
        if (kind.value) params.set('type', kind.value);
        if (topic) params.set('topic', topic);
        const query = params.toString();
        history.replaceState(null, '', location.pathname + (query ? '?' + query : '') + location.hash);
      }
    }
    function readURL() {
      const params = new URLSearchParams(location.search);
      search.value = params.get('q') || '';
      if (search.value) loadAbstracts();
      year.value = params.get('year') || '';
      kind.value = params.get('type') || '';
      topic = topicButtons.some(b => b.dataset.topic === params.get('topic')) ? params.get('topic') : '';
      apply(false);
    }
    function resetAll() { search.value = ''; year.value = ''; kind.value = ''; topic = ''; apply(); }
    search.addEventListener('focus', loadAbstracts);
    search.addEventListener('input', () => { loadAbstracts(); apply(); });
    year.addEventListener('change', () => apply());
    kind.addEventListener('change', () => apply());
    topicButtons.forEach(button => button.addEventListener('click', () => { topic = button.dataset.topic; apply(); }));
    reset.addEventListener('click', resetAll);
    document.querySelectorAll('[data-reset-filters]').forEach(button => button.addEventListener('click', resetAll));
    window.addEventListener('popstate', readURL);
    readURL();
  }

  const dialog = document.querySelector('#citation-dialog');
  let citationTrigger;
  // The BibTeX is fetched from citations/<slug>.bib when the dialog opens, so pages don't carry every citation inline.
  document.querySelectorAll('[data-cite]').forEach(button => button.addEventListener('click', async () => {
    const src = button.dataset.citeSrc;
    if (!src || !dialog) return;
    let text;
    try {
      const response = await fetch(src);
      if (!response.ok) throw new Error(response.status);
      text = await response.text();
    } catch { location.href = src; return; }
    citationTrigger = button;
    document.querySelector('#citation-text').textContent = text;
    document.querySelector('#citation-status').textContent = '';
    document.querySelector('#copy-citation').textContent = 'Copy BibTeX';
    const download = document.querySelector('#download-citation');
    download.href = src;
    download.download = button.dataset.cite + '.bib';
    dialog.showModal();
  }));
  dialog?.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  dialog?.addEventListener('close', () => citationTrigger?.focus());
  document.querySelector('#copy-citation')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector('#citation-text').textContent);
      document.querySelector('#copy-citation').textContent = 'Copied';
      document.querySelector('#citation-status').textContent = 'BibTeX copied to clipboard.';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(document.querySelector('#citation-text'));
      selection.removeAllRanges(); selection.addRange(range);
      document.querySelector('#citation-status').textContent = 'Select Copy from your browser, or use Download .bib.';
    }
  });
  const bioButton = document.querySelector('#copy-bio');
  if (bioButton) {
    bioButton.hidden = false;
    bioButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(document.querySelector('#short-bio').textContent);
        document.querySelector('#bio-status').textContent = 'Biography copied to clipboard.';
      } catch {
        const range = document.createRange(); range.selectNodeContents(document.querySelector('#short-bio'));
        const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
        document.querySelector('#bio-status').textContent = 'Biography selected. Use your browser’s Copy command.';
      }
    });
  }
  const talkSelect = document.querySelector('#talk-year');
  if (talkSelect) {
    document.querySelector('[data-talk-controls]').hidden = false;
    const talkCards = [...document.querySelectorAll('[data-talk-year]')];
    const applyTalks = () => {
      let n = 0;
      talkCards.forEach(card => { card.hidden = !!talkSelect.value && card.dataset.talkYear !== talkSelect.value; if (!card.hidden) n++; });
      document.querySelector('#talk-count').textContent = `${n} ${n === 1 ? 'talk' : 'talks'}`;
    };
    talkSelect.addEventListener('change', applyTalks);
  }
  const pressSearch = document.querySelector('#press-search');
  if (pressSearch) {
    document.querySelector('[data-press-controls]').hidden = false;
    const entries = [...document.querySelectorAll('[data-press-search]')];
    pressSearch.addEventListener('input', () => {
      const terms = normalize(pressSearch.value.trim()).split(/\s+/).filter(Boolean);
      let n = 0;
      entries.forEach(entry => { entry.hidden = !terms.every(t => normalize(entry.dataset.pressSearch).includes(t)); if (!entry.hidden) n++; });
      document.querySelector('#press-count').textContent = `${n} ${n === 1 ? 'story' : 'stories'}`;
      document.querySelectorAll('[data-press-topic]').forEach(topic => { topic.hidden = !topic.querySelector('[data-press-search]:not([hidden])'); });
      document.querySelector('#press-empty').hidden = n !== 0;
    });
  }
})();

// Links to something inside a closed <details> (e.g. a thesis in the full list) open it first.
const revealTarget = () => {
  const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  const details = target?.closest('details');
  if (details && !details.open) { details.open = true; target.scrollIntoView(); }
};
window.addEventListener('hashchange', revealTarget);
document.addEventListener('click', event => { const link = event.target.closest('a[href^="#"]'); if (link && link.hash === location.hash) setTimeout(revealTarget); });
revealTarget();

// Email addresses are not written in the HTML, so address-harvesting bots that read the page source find nothing.
// The address is stored reversed in two attributes and assembled here for people using a browser.
document.querySelectorAll('[data-mail-user][data-mail-domain]').forEach(link => {
  const flip = value => value.split('').reverse().join('');
  const address = flip(link.dataset.mailUser) + String.fromCharCode(64) + flip(link.dataset.mailDomain);
  link.href = 'mailto:' + address;
  link.textContent = address;
});
