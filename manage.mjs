#!/usr/bin/env node
// Run from any directory. Reading the catalog never executes browser code.
import { mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = dirname(fileURLToPath(import.meta.url));
const catalog = join(root, 'catalog.js');
const read = file => readFileSync(file, 'utf8');
const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const validSlug = s => typeof s === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const requireThat = (ok, msg) => { if (!ok) throw new Error(msg); };

function loadCatalog() {
  const match = read(catalog).match(/^\s*window\.TUTORIALS\s*=\s*(\[[\s\S]*\])\s*;\s*$/);
  requireThat(match, 'Expected window.TUTORIALS = [ ... ]; in catalog.js');
  const entries = JSON.parse(match[1]);
  const seen = new Set();
  for (const entry of entries) {
    const slug = entry?.slug;
    requireThat(validSlug(slug), 'Invalid tutorial slug. Use lowercase letters, digits and hyphens.');
    requireThat(!seen.has(slug), 'Duplicate slug ' + slug);
    seen.add(slug);
    for (const key of ['title', 'category', 'description']) {
      requireThat(nonempty(entry[key]), slug + ' needs a ' + key);
    }
    requireThat(Number.isInteger(entry.minutes) && entry.minutes > 0, slug + ' needs positive integer minutes');
    for (const key of ['images', 'keywords']) {
      requireThat(Array.isArray(entry[key]) && entry[key].every(nonempty), slug + ' has invalid ' + key);
    }
    requireThat(Array.isArray(entry.chapters), slug + ' needs a chapters array');
    const hashes = new Set();
    for (const chapter of entry.chapters) {
      requireThat(nonempty(chapter?.title) && nonempty(chapter.hash) && !/[#\s]/.test(chapter.hash),
        slug + ' needs chapter titles and hashes without # or spaces');
      requireThat(!hashes.has(chapter.hash), slug + ' repeats chapter ' + chapter.hash);
      hashes.add(chapter.hash);
    }
  }
  return entries;
}

function check(entries) {
  const visited = new Set();
  function scan(file) {
    if (visited.has(file)) return;
    requireThat(file.startsWith(root + sep) && statSync(file, {throwIfNoEntry: false})?.isFile(),
      'Missing or invalid file ' + file);
    visited.add(file);
    if (/\.m?js$/i.test(file)) {
      const result = spawnSync(process.execPath, ['--check', file], {encoding: 'utf8'});
      requireThat(result.status === 0, result.stderr || 'Could not check ' + file);
    }
    if (!/\.(?:css|html)$/i.test(file)) return;
    const source = read(file);
    // Only follow literal local links. Computed paths still need a browser test.
    const refs = /\.css$/i.test(file)
      ? /url\(\s*['"]?([^'")]+)['"]?\s*\)/gi
      : /<(?:script|link|a|img|video|audio|source)\b[^>]*?\s(?:href|src)=["']([^"']+)["']/gi;
    for (const [, ref] of source.matchAll(refs)) {
      if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#|\?)/i.test(ref)) continue;
      const path = decodeURIComponent(ref.split(/[?#]/)[0]);
      scan(resolve(dirname(file), path, path.endsWith('/') ? 'index.html' : ''));
    }
  }
  scan(join(root, 'index.html'));
  scan(catalog);
  for (const entry of entries) {
    const directory = join(root, 'tutorials', entry.slug);
    scan(join(directory, 'index.html'));
    for (const image of entry.images) scan(resolve(directory, image));
  }
  console.log('Checked ' + entries.length + ' tutorial(s) and ' + visited.size + ' local files.');
}

function starter(title) {
  const safeTitle = title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${safeTitle}</title>
  <style>
    body { max-width: 40rem; margin: auto; padding: 8vh 6vw; font: 1.1rem/1.6 system-ui; }
    summary { cursor: pointer; font-weight: 650; padding-block: .8rem; }
  </style>
</head>
<body>
  <a href="../../index.html">All tutorials</a>
  <main>
    <p>Draft</p>
    <h1>${safeTitle}</h1>
    <!-- Replace this prompt and answer with a concrete prediction and demonstration. -->
    <details>
      <summary>What do you predict will happen?</summary>
      <p>Add the result and explain why it happens.</p>
    </details>
    <!-- Include sources for facts and credits for media. -->
  </main>
</body>
</html>
`;
}

function create(entries, [slug, title, category]) {
  requireThat(validSlug(slug), 'Use a lowercase slug with letters, digits and single hyphens.');
  requireThat(nonempty(title) && nonempty(category), 'Provide a title and category.');
  requireThat(!entries.some(t => t.slug === slug), 'Duplicate slug ' + slug);
  const directory = join(root, 'tutorials', slug);
  const temporary = catalog + '.' + process.pid + '.tmp';
  const entry = {slug, title: title.trim(), category: category.trim(), minutes: 1,
    description: 'Draft. Replace this summary before publishing.', keywords: [], chapters: [], images: []};
  const amended = 'window.TUTORIALS = ' + JSON.stringify([...entries, entry], null, 2) + ';\n';
  mkdirSync(join(root, 'tutorials'), {recursive: true});
  mkdirSync(directory); // Never overwrite an existing tutorial.
  try {
    writeFileSync(join(directory, 'index.html'), starter(entry.title), {flag: 'wx'});
    writeFileSync(temporary, amended, {flag: 'wx'});
    renameSync(temporary, catalog);
  } catch (error) {
    rmSync(temporary, {force: true});
    rmSync(directory, {recursive: true, force: true});
    throw error;
  }
  console.log('Created tutorials/' + slug + '/index.html. Complete the draft and catalog entry before publishing.');
}

try {
  const [command, ...args] = process.argv.slice(2);
  if (command === 'new' && args.length === 3) create(loadCatalog(), args);
  else if (command === 'check' && args.length === 0) check(loadCatalog());
  else throw new Error('Use node manage.mjs check or node manage.mjs new <slug> "Title" "Category"');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
