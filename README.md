# alansaid.com

A static site generator for alansaid.com. Content lives in `content/`; the build writes the site to `docs/`. Pushing to `master` builds and publishes the site on GitHub. Requires Node.js; run `npm install` once to get the image converter.

```sh
npm run build   # build the site into docs/ (for checking locally)
npm run dev     # preview at http://127.0.0.1:4321
```

`docs/` is build output: it is emptied on every build and not committed.

## Content

| What | Where |
| --- | --- |
| Papers | `content/papers/<slug>/` |
| Talks | `content/talks/<slug>/` |
| Press | `content/press.json` |
| Service | `content/service.json` |
| Teaching | `content/teaching.json` |
| Homepage selections, research themes, projects | `content/site.json` |
| CSS, JS, images, fonts | `assets/` |
| Files for the site root (CNAME, `.nojekyll`) | `static/` |

## Add a paper

1. Create `content/papers/<year>-<firstauthor>-<word>/`. The folder name is the page address and the name used in `site.json`.
2. Save the BibTeX as `cite.bib` in it, as exported from the ACM DL, DBLP or Scholar.
3. Run `npm run build`.

Title, authors, venue, date, DOI and abstract come from the BibTeX. Export clutter (`copyright`, `keywords`, `urldate`, ISSN notes and similar) is stripped from the downloadable citation.

To override or add anything, create `paper.json` next to `cite.bib`:

```json
{
  "authors": ["Jane Doe", "alan"],
  "date": "2027-03-15",
  "publication_short": "RecSys",
  "links": [{ "name": "Preprint", "url": "https://arxiv.org/abs/2701.00000" }],
  "url_code": "https://github.com/alansaid/example",
  "note": "Shown under the paper in Recent updates."
}
```

- A date is shown only as precisely as it is given: `2027-01-01` shows as 2027, and `2027-03-01` shows as March 2027.
- Other fields: `title`, `abstract`, `publication`, `publication_types` (for example `["article-journal"]`), `doi`, `url_pdf`, `url_dataset`, `url_project`, `url_video`, `url_poster`.
- For an accepted paper that isn't published yet, set `date` to the publication date and add `"accepted": "YYYY-MM-DD"`. It then appears in Recent updates as "Accepted" from that date.
- To host a PDF, put it in the paper's folder and link to it by its file name, as in `"url": "paper.pdf"`.

## Add a talk

Create `content/talks/<YYYY-MM-DD>-<name>/talk.json`:

```json
{
  "title": "…",
  "event": "…",
  "location": "University of Gothenburg",
  "address": { "city": "Gothenburg", "country": "Sweden" },
  "date": "2026-11-03T10:00:00Z",
  "language": "English",
  "abstract": "…",
  "url_slides": "slides.pdf",
  "url_video": "https://…"
}
```

To list links on the talk page, add `links`. Each entry needs a `url` and either `paper` (a folder name in `content/papers`) or a `title`; `authors` and `source` describe links that aren't papers:

```json
"links": [
  { "paper": "2025-said-still", "url": "https://arxiv.org/abs/2509.09414" },
  { "title": "…", "authors": "…", "source": "Blog post, 2011", "url": "https://…" }
]
```

To show a thumbnail, add `preview.jpg`, `preview.png` or `preview.webp` at any size. The build crops it to 5:3 from the centre and saves it as a 900 × 540 WebP; smaller images are kept at their own size, never enlarged. Put slides and other files in the same folder and link to them by file name.

## Press

Add new entries at the top of `content/press.json`, with `date` (`"Nov. 9, 2026"`), `outlet`, `title`, `language`, `link` and `category`. Optional fields:

- `"selected": "true"` lists the entry under Highlights. The newest selected entry also appears in Recent updates on the homepage.
- `"homepage": "true"` pins the entry to Recent updates instead.
- `"category": "opinion"` lists the entry under Opinion articles.
- `"category": "commentary"` lists the entry under Commentary (where you were asked to comment as an expert).
- Everything else is coverage of your research. Give it a `topic` id from `media.topics` in `content/site.json`, which sets each topic's heading, order and optional related `paper`. Coverage without a known topic goes under Other coverage.
- When an article is republished elsewhere, give every copy the same `syndication_group` and mark one with `"syndication_lead": "true"`. The other copies are listed under it.
- `note` adds a line under the entry.

## Homepage and other pages

- `content/site.json` holds the featured paper, selected publications, research themes and projects. Papers are referred to by folder name, and the build stops if a name doesn't exist.
- Recent updates on the homepage fill in automatically from the newest paper, talk and press highlight.
- Theses go in `theses` in `content/teaching.json`. Add `"selected": true` to feature a thesis, with its `summary`, under Selected theses; the rest are listed under Further theses. `url` and `pdf` are optional. If a thesis led to a paper, add `paper` (its folder name) and `paperVenue`; featured theses show it, and the full list links to it.
- If the featured paper changes topic, update its illustration in `scripts/templates/home.mjs`.

## Code

```
scripts/build.mjs        renders every page into docs/
scripts/lib/             content loading, BibTeX, helpers, shared components, feeds
scripts/templates/       one file per page; layout.mjs wraps them all
```

Templates use the `` html` `` tag, which strips the whitespace between tags. Escape inserted values with `e()` unless they are HTML.

## Publishing

Push to `master`. `.github/workflows/publish.yml` runs `npm ci` and `npm run build` on GitHub and publishes `docs/` (see the Actions tab). In Settings → Pages, the source is **GitHub Actions** and the custom domain is alansaid.com.
