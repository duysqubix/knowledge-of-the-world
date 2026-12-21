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

## Interactive style

- Build the main lesson around a live visual model. Give the learner direct control over the change being explained and show the result immediately.
- For processes, keep the subject in view as it changes. Support continuous forward and backward scrubbing, pause, replay and meaningful intermediate states. For other topics choose an interaction that fits the question.
- Design polished visuals specific to the subject. Keep the main interaction easy to use on a phone, with short explanations, optional depth, keyboard access and reduced motion. Verify the experience on a small viewport.

## Kids’ science series

The 20-question checklist lives in QUESTIONS.md. Short lessons share the player in tutorials/science and have permanent links using #question-id. Keep their category, title and id aligned across catalog.js, the lesson module, the sequence in player.js and QUESTIONS.md. Give each question one big idea, an animated watch-through of 3–5 minutes for ages 6–10, optional controls and source links. The Moon lesson uses a dedicated 3D renderer in tutorials/moon.

## Quality pass for each question

Work through one question at a time. Before marking it ready, inspect the entire watch-through, then test the controls on a phone-sized screen. A child should be able to see a cause and predict its effect. Give the question an interaction shaped by the topic, an explanation of the result, an easy reset and a way back to the story. Compare the experience with Earth history and the card factory. Test the recording, chapter links and transcript against the lesson when present. Keep a review record in REVIEW.md.
