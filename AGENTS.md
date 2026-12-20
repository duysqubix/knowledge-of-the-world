# Adding interactive tutorials

Keep new lessons in this collection unless the requester specifies another destination. Treat all repository files as public. Keep credentials, private data, chat transcripts, hosting manifests for other projects and personal stories out of commits.

## Structure

- Use one folder per tutorial at `tutorials/<slug>/`. Give each lesson a stable, lowercase, hyphenated slug. Keep existing chapter links working.
- Each folder has an `index.html` and relative assets. Use `../../index.html` for the link back to the collection. Keep paths usable on a project site under a URL prefix.
- The homepage reads `catalog.js`. Use `node manage.mjs new <slug> "Title" "Category"` for a new draft. When revising a lesson, update its existing entry.
- Keep catalog entries as JSON inside the `window.TUTORIALS` assignment. Supply a title, category, description, positive integer minutes, keywords, chapters and images. Each chapter needs a title and a hash without a leading #. Use an empty list when chapters or images are absent. Images use paths relative to the lesson folder. Supply one cover or a fan of two or three images.

## Teaching and verification

- Start with a concrete question. Let the reader change something, see the result and learn why it happened.
- Make the controls usable by touch and keyboard. Check small screens. Favor short sections and optional detail.
- Link sources for factual claims. Distinguish measured data from illustrative models. Credit outside assets and preserve their notices.
- Use a lesson-specific storage key for browser progress. Keep each lesson functional when storage is unavailable.
- Run `node manage.mjs check`, then test search, chapter links, main interactions, reset states and the way back to the library. The checker covers direct references and syntax. Dynamically computed URLs and interactions need a browser test.
