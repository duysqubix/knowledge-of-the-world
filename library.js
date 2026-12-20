'use strict';
const library = document.querySelector('#library');
const query = document.querySelector('#query');
const saved = document.querySelector('#saved');
const storageKey = 'knowledge-world:saved';
let bookmarks = new Set();
try {
  bookmarks = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'));
} catch { /* Storage may be disabled. */ }

function plain(value) {
  return String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}

function el(tag, name, text) {
  const element = document.createElement(tag);
  element.className = name;
  if (text) element.textContent = text;
  return element;
}

function link(href, label, name) {
  const a = el('a', name, label);
  a.href = href;
  return a;
}

function item(tutorial) {
  const {title,slug,description,category,minutes,chapters,images} = tutorial;
  const dir = 'tutorials/' + slug + '/';
  const path = dir + 'index.html';
  const card = el('article', 'tutorial');
  const section = el('div', 'feature');
  const cover = link(path, '', 'cover');
  cover.setAttribute('aria-label', 'Open ' + title);
  if (images.length) {
    const stack = el('div','stack stack-' + images.length);
    for (const src of images.slice(0,3)) {
      const img = el('img','coverImage');
      img.alt = '';
      img.src = dir + src;
      stack.append(img);
    }
    cover.append(stack);
  } else {
    const globe = document.querySelector('.identity svg').cloneNode(true);
    globe.setAttribute('width','100');
    globe.setAttribute('height','100');
    cover.append(globe);
  }
  const info = el('div','info');
  const meta = el('div','meta');
  meta.append(el('span','tag',category), el('span','duration',minutes+' min'));
  if (chapters.length) meta.append(el('span','duration',chapters.length+' chapters'));
  const h2 = el('h2','');
  h2.append(link(path,title,''));
  const actions = el('div','actions');
  actions.append(link(path,'Open tutorial','primary'));
  const star = el('button','bookmark');
  star.append(saved.querySelector('svg').cloneNode(true));
  function updateBookmark(){
    const active = bookmarks.has(slug);
    const label = (active ? 'Remove from saved' : 'Save tutorial');
    star.setAttribute('aria-pressed',String(active));
    star.setAttribute('aria-label',label+' · '+title);
    star.title = label;
  }
  updateBookmark();
  star.onclick = () => {
    if (bookmarks.has(slug)) bookmarks.delete(slug);
    else bookmarks.add(slug);
    try {localStorage.setItem(storageKey, JSON.stringify([...bookmarks]));}
    catch {document.querySelector('#notice').textContent = 'Saving is available for this session only.';}
    updateBookmark();
    if (saved.getAttribute('aria-pressed') === 'true') render();
  };
  actions.append(star);
  info.append(meta,h2,el('p','',description),actions);
  section.append(cover,info);
  card.append(section);
  if (chapters.length) {
    const nav = el('nav','chapters');
    nav.setAttribute('aria-label',title+' chapters');
    for (const chapter of chapters) {
      const jump = link(path+'#'+chapter.hash,chapter.title,'chapter');
      const term = plain(query.value);
      if(term && plain(chapter.title).includes(term)) jump.classList.add('match');
      nav.append(jump);
    }
    card.append(nav);
  }
  return card;
}

function render() {
  const onlySaved = saved.getAttribute('aria-pressed') === 'true';
  document.querySelector('#title').textContent = onlySaved ? 'Saved tutorials' : 'Interactive tutorials';
  const terms = plain(query.value).split(' ');
  const entries = window.TUTORIALS.filter(t => {
    if (onlySaved && !bookmarks.has(t.slug)) return false;
    const content = plain([t.title,t.description,t.category,t.slug,...t.keywords,...t.chapters.map(c => c.title)].join(' '));
    return terms.every(term => content.includes(term));
  });
  document.querySelector('#count').textContent = entries.length+' tutorial'+(entries.length===1?'':'s');
  library.replaceChildren(...entries.map(item));
  if(!entries.length) {
    const empty = el('section','empty');
    const noneSaved = onlySaved && !bookmarks.size;
    empty.append(el('h2','',noneSaved?'No saved tutorials yet':'No matching tutorials'));
    empty.append(el('p','',noneSaved?'Use the bookmark beside a tutorial to keep it here.':'Try a shorter search or browse the full collection.'));
    const reset = el('button','primary','Show all tutorials');
    reset.onclick = () => {
      query.value='';
      saved.setAttribute('aria-pressed','false');
      render();
      query.focus();
    };
    empty.append(reset);
    library.append(empty);
  }
}
saved.onclick = () => {
  saved.setAttribute('aria-pressed', String(saved.getAttribute('aria-pressed')!=='true'));
  render();
};
query.addEventListener('input',render);
render();

