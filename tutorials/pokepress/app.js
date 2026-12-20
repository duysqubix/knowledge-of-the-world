const $ = (q,el=document)=>el.querySelector(q);
const app=$('#app'), modal=$('dialog');
const icons={
  play:'<path d="M6 4a1.4 1.4 0 0 1 2-1.2l13 8a1.4 1.4 0 0 1 0 2.4l-13 8A1.4 1.4 0 0 1 6 20Z" fill="currentColor" stroke="none"/>',
  stars:'<path d="m10 4 2.3 6.7L19 13l-6.7 2.3L10 22l-2.3-6.7L1 13l6.7-2.3Z"/><path d="M19 1v6m-3-3h6M20 18v4m-2-2h4"/>',
  chapters:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
  book:'<path d="M12 6q-4-3-10-1.5v14q6-1.5 10 1.5 4-3 10-1.5v-14Q16 3 12 6Zm0 0v14"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  time:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  zoom:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5.3 5.3M7.5 10.5h6m-3-3v6"/>',
  done:'<path stroke-width="2.5" d="m5 12 4.5 5L20 6"/>',
  design:'<path d="M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7M16 5l3 3M8 16l1-4L18.5 2.5a2.1 2.1 0 1 1 3 3L12 15Z"/>',
  rarity:'<path d="M12 2.3 15 9l7 .8-5.1 4.9 1.3 7-6.2-3.5-6.2 3.5 1.3-7L2 9.8 9 9Z"/>',
  print:'<path d="M6 8V3h12v5M6 17H4a2 2 0 0 1-2-2v-5q0-2 2-2h16q2 0 2 2v5q0 2-2 2h-2M6 14h12v7H6zM18 11h.1"/>',
  texture:'<path d="M3 10a9.2 9.2 0 0 1 18-1M20 14c0-3-1-8-8-8-5 0-6 4-6 6s-1 4-2 5M7 20c5-5 0-10 5-10s1 5 6 10M12 14q0 4-1.8 8m5.3-.5-1-2.3"/>',
  cut:'<path d="M3 7V3h4m10 0h4v4m0 10v4h-4M7 21H3v-4"/><rect x="7.5" y="6" width="9" height="12" rx="1.5"/>',
  pack:'<path d="M5 2.5h14v19H5zM5 6h14M5 18h14"/><circle cx="12" cy="12" r="3"/><path d="M9 12h6"/>',
  odds:'<path d="M4 20V10m5 10V4m6 16v-6m5 6V7" stroke-width="2.7"/>',
  shop:'<path d="m3 10 2-7h14l2 7m-18 0a3 3 0 1 0 6 0 3 3 0 0 0 6 0 3 3 0 1 0 6 0M5 13v8h14v-8M10 21v-5h4v5"/>',
  layers:'<path d="m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>'
}
const icon=(key,w=20)=>`<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`
$('#menu').innerHTML=icon('chapters',17)+'Chapters'
$('#sources').innerHTML=icon('book',19)+'Sources'
$('.close').innerHTML=icon('close',22)
const chapters=[
 ['Design','design','#97c4ff','From Japan to a new set'],
 ['Rarity','rarity','#ffda60','Read the rarity mark'],
 ['Printing','print','#7adde8','Four inks, one picture'],
 ['Holo lab','stars','#c3a2ff','Where does the shine go?'],
 ['Texture','texture','#ffadcf','The ridges you can feel'],
 ['Cutting','cut','#8cdebd','Cutting & quality checks'],
 ['Packing','pack','#ffaf75','Inside a booster pack'],
 ['Pull rates','odds','#98b9ff','How rare is that pull?'],
 ['Retail','shop','#e5b0ff','From factory to buyer']
]
const names={1:'Bulbasaur',2:'Ivysaur',4:'Charmander',5:'Charmeleon',6:'Charizard ex',7:'Squirtle',8:'Wartortle',16:'Pidgey',25:'Pikachu',26:'Raichu',54:'Psyduck',129:'Magikarp',150:'Mewtwo',173:'Pikachu',183:'Charizard ex',198:'Venusaur ex',199:'Charizard ex',200:'Blastoise ex',205:'Mew ex'}
const number=id=>String(id).padStart(3,'0')+'/165'
const cardLabel=id=>names[id]+' '+number(id)
const art=(id,cl='')=>`<img class="${cl}" src="cards/${id}.webp" alt="${cardLabel(id)}" draggable="false" width="733" height="1024">`
const star=(x,y,s,fill)=>`<svg class="flare" viewBox="0 0 48 48" aria-hidden="true" style="left:${x}%;top:${y}%;width:${s}%;color:${fill}"><path fill="currentColor" d="M24 0C27 19 29 21 48 24 29 27 27 29 24 48 21 29 19 27 0 24 19 21 21 19 24 0Z"/></svg>`
const inspect=(id,cl='')=>`<button class="inspect ${cl}" data-zoom="${id}" aria-label="Inspect ${cardLabel(id)}">${art(id)}</button>`
let progress={visited:[],last:1}
try{const prev=JSON.parse(localStorage.getItem('pokePress151'));if(Array.isArray(prev?.visited)&&chapters[prev.last-1])progress=prev}catch{}
function save(){try{localStorage.setItem('pokePress151',JSON.stringify(progress))}catch{}}
let page=0
function tile(c,i,menu=false){
 const visited=progress.visited.includes(i+1)
 return `<a class="tile ${visited?'seen':''}" style="--c:${c[2]}" href="#chapter-${i+1}" ${page===i+1?'aria-current="step"':''}>
 <span class="coin">${icon(c[1],menu?20:24)}${visited?'<i aria-label="Visited">'+icon('done',11)+'</i>':''}</span>
 <span>${menu?c[3]:c[0]}</span></a>`
}
const navigation=(inMenu=false)=>`<div class="${inMenu?'chapterList':'route'}">${chapters.map((c,i)=>tile(c,i,inMenu)).join('')}</div>`
function front(){
 const count=progress.visited.length, resume=count>0&&count<9
 return `<section class="intro">
 <div class="introText">
 <div class="eyebrow"><span class="setBall"></span>Pokémon TCG <span class="rule"></span> English 151</div>
 <h1>How Pokémon<br>cards are <em>made.</em></h1>
 <p>Follow a card from the first sketch to the shop counter. Explore how printers create holographic finishes and how rare cards get into packs.</p>
 </div>
 <div class="gallery">
  <div class="aura"></div><div class="dust" aria-hidden="true"></div>
  <div class="spread">${inspect(198,'side left')+inspect(200,'side right')+inspect(199,'center')}
  ${star(8,13,5,'#e6f7ff')+star(14,9,1.9,'#e9daff')+star(80,4,3.9,'#fff2c0')+star(98,67,4.7,'#e5efff')+star(91,81,1.7,'#fff')+star(8,83,2.2,'#ffdea7')}</div>
  <div class="hint">${icon('zoom',16)} Select a card to inspect</div>
 </div>
 <div class="introActions">
 <div class="actions"><a href="#chapter-${resume?progress.last:1}" class="primary">${icon('play',17)}${resume?'Resume tour':'Start tour'}</a>
 <a href="#chapter-4" class="secondary">${icon('stars',19)}Holo lab</a></div>
 <div class="time">${icon('time',16)} About 8 minutes <span>·</span> 9 chapters</div>
 </div>
 </section>
 <section class="trail" aria-label="Chapters"><div class="trailTop"><h2>Explore the process</h2><span>${count} of 9 visited</span></div>${navigation()}</section>`
}
function openModal(html,cl=''){
 modal.className=cl;$('#inside').innerHTML=html;
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function zoom(id){
 const detail=({198:'Illustrator · Yoriyuki Ikegami',199:'Illustrator · miki kudo',200:'Illustrator · Mitsuhiro Arita'})[id]
 openModal(`<h2 id="dialogTitle">${cardLabel(id)}</h2>${art(id,'largeCard')}${detail?`<p class="photoCaption"><b>★★</b> Special illustration rare</p><p class="credit">${detail}</p>`:''}
 <a href="#chapter-2" class="secondary">${icon('rarity',18)}Explore rarity symbols</a>`,'lightbox')
}
function go(){
 if(modal.open)modal.close()
 const dest=location.hash.slice(1)
 page=/^chapter-[1-9]$/.test(dest)?Number(dest.split('-')[1]):0
 document.body.className=page?'reading':'cover'
 if(!page){app.innerHTML=dest==='recap'?recap():front();document.title='PokéPress · How Pokémon cards are made'}
 else {
  if(!progress.visited.includes(page))progress.visited.push(page)
  progress.last=page;save()
  const ch=chapters[page-1]
  document.title=ch[3]+' · PokéPress'
  app.style.setProperty('--accent',ch[2])
  app.innerHTML=`<section class="lesson">
    <div class="kicker">${icon(ch[1],18)} Chapter ${page} of 9 <span class="rule"></span> ${ch[0]}</div>
    <h1>${ch[3]}</h1>
    <div class="lab" id="lab"></div>
    <div class="pager"><a class="back" href="${page===1?'#home':'#chapter-'+(page-1)}">${page===1?'Home':'Back'}</a>
    <div class="steps">${chapters.map((v,i)=>`<a aria-label="${v[0]}" title="${v[0]}" href="#chapter-${i+1}" ${i+1===page?'aria-current="step"':''} class="${progress.visited.includes(i+1)?'visited':''}"></a>`).join('')}</div>
    <a class="primary" href="${page<9?'#chapter-'+(page+1):'#recap'}">${page<9?'Next · '+chapters[page][0]:'Review'}</a></div>
  </section>`
  showLab()
 }
 app.focus({preventScroll:true});window.scrollTo(0,0)
}
window.addEventListener('hashchange',go)
document.addEventListener('click',e=>{
 const btn=e.target.closest('button,a')
 if(e.target===modal && (e.clientX<modal.getBoundingClientRect().left||e.clientX>modal.getBoundingClientRect().right||e.clientY<modal.getBoundingClientRect().top||e.clientY>modal.getBoundingClientRect().bottom))modal.close()
 if(!btn)return
 if(btn.hasAttribute('data-zoom'))return zoom(+btn.dataset.zoom)
 if(btn.getAttribute('href')?.startsWith('#')&&modal.open)modal.close()
 const action=btn.dataset.do
 if(action==='close')modal.close()
 if(action==='menu')openModal(`<h2 id="dialogTitle">Chapters</h2>${navigation(true)}<a href="#home" class="secondary">Tour overview</a>`,'contents')
 if(action==='sources')openModal(sources(),'sources')
 if(action==='pressRun')pressRun()
 if(action==='example')example(btn.dataset.pic)
 if(btn.dataset.pick){
  const [prop,n]=btn.dataset.pick.split(':')
  if(prop==='ink')state.inks^=1<<Number(n)
  else state[prop]=Number(n)
  if(prop==='finish'&&state.finish===0)state.layer=3
  showLab(btn.dataset.pick)
 }
})

