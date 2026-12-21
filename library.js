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

const allTopics=window.TUTORIALS.flatMap(t=>t.slug!=='science'?[t]:t.chapters.map(ch=>{
  const content=science.get(ch.hash);
  return {...t,slug:'science-'+ch.hash,lesson:ch.hash,category:ch.category,title:ch.title,
    description:content?.steps[0][1]||t.description,notice:content?.notice,keywords:['kids','science',...((content?.steps||[]).flat())],chapters:(content?.steps||[]).map(([title],index)=>({
      title, hash:ch.hash+'/'+(index+1)
    }))}
}));
const pathFor=t=>t.lesson?'tutorials/science/index.html#'+t.lesson:'tutorials/'+t.slug+'/index.html';
const categories=['All','Space','Your Body','Animals','Earth and Weather','Everyday Mysteries','Numbers and Size','Space & Earth','Manufacturing','World history'];
let category='All';
const nav=document.querySelector('#categories');
for(const text of categories){
 const b=el('button','filter',text==='Space & Earth'?'Earth history':text);
 b.setAttribute('aria-pressed',text===category);
 b.onclick=()=>{category=text;for(const pill of nav.children)pill.setAttribute('aria-pressed',pill===b);render()};
 nav.append(b)
}
const kids=allTopics.filter(t=>t.lesson||t.slug==='moon'),checkedKey='knowledge-world:explored';
let done=new Set();
try{done=new Set(JSON.parse(localStorage.getItem(checkedKey)||'[]'))}catch{}
function total(){document.getElementById('total').textContent=kids.filter(t=>done.has(t.slug)).length+' / '+kids.length}
for(const name of categories){
 const subset=kids.filter(t=>t.category===name);
 if(!subset.length)continue;
 const section=el('section','topicGroup');section.append(el('h3','',name));
 for(const topic of subset){
  const row=el('div','task'),tick=el('input','');tick.type='checkbox';tick.checked=done.has(topic.slug);
  tick.setAttribute('aria-label','Explored · '+topic.title);
  tick.onchange=()=>{
   if(tick.checked)done.add(topic.slug);else done.delete(topic.slug);
   try{localStorage.setItem(checkedKey,JSON.stringify([...done]))}catch{}
   total()
  };
  row.append(tick,link(pathFor(topic),topic.title,''));section.append(row)
 }
 document.querySelector('#questions').append(section)
}
total();
function item(tutorial) {
  const {title,slug,description,category,minutes,chapters,images} = tutorial;
  const dir = 'tutorials/' + slug + '/';
  const path=pathFor(tutorial);
  const card = el('article', 'tutorial');
  const section = el('div', 'feature');
  const cover = link(path, '', 'cover');
  cover.setAttribute('aria-label', 'Open ' + title);
  if(tutorial.lesson&&science.has(tutorial.lesson)){
    const preview=el('canvas','preview'),data=science.get(tutorial.lesson);
    preview.width=640;preview.height=400;cover.append(preview);
    try{paintLesson(preview,data,2.6,data.control[3])}catch{cover.textContent=title}
  }else if (images.length) {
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
  const track=tutorial.lesson||slug;
  if(Object.hasOwn(window.recordings||{},track)){
    const transcript=link('tutorials/science/transcript.html#'+track,'Transcript','transcript');
    transcript.setAttribute('aria-label','Transcript · '+title);
    actions.append(transcript)
  }
  actions.append(star);
  info.append(meta,h2,el('p','',description),actions);
  if(tutorial.notice) info.append(el('p','notice',tutorial.notice));
  section.append(cover,info);
  card.append(section);
  if (chapters.length) {
    const nav = el('nav',tutorial.lesson?'chapters science-chapters':'chapters');
    nav.setAttribute('aria-label',title+' chapters');
    for (const chapter of chapters) {
      const jump = link(path.split('#')[0]+'#'+chapter.hash,chapter.title,'chapter');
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
  const entries = allTopics.filter(t => {
    if(category!=='All'&&t.category!==category)return false;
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
      query.value='';nav.firstElementChild.click();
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

