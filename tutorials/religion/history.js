'use strict';
(()=>{
 const $=s=>document.querySelector(s);
 const {steps,times}=recordings.religion;
 const locations=[
 ['street','Today','Across the world','Belonging'],
 ['evidence','Before writing','Archaeology','Place'],
 ['land','Across generations','North America','Place'],
 ['paths','Over thousands of years','South Asia','Belonging'],
 ['travel','From ancient times','Across Asia','Movement'],
 ['temple','70 CE and after','Jerusalem and beyond','Change'],
 ['roots','First centuries CE','Eastern Mediterranean','Belonging'],
 ['lead','7th century onward','Arabia and beyond','Change'],
 ['mali','14th century','West Africa to Arabia','Movement'],
 ['reform','Around 1500','Punjab and Europe','Change'],
 ['cuba','Atlantic slave trade','West Africa to Cuba','Movement'],
 ['practice','Modern life','China','Belonging'],
 ['snapshot','2020','Across the world','Belonging'],
 ['return','Today','Your neighborhood','Change']
 ];
 function el(tag,text){const node=document.createElement(tag);node.textContent=text;return node}
 const cards=steps.map(([title,text],i)=>{
  const [id,era,region,theme]=locations[i],card=el('section','');
  card.id=id;card.append(el('small',era+'   /   '+region),el('h2',title),el('p',text));
  if(times){
   const b=el('button','Listen from here');b.onclick=()=>{audio.currentTime=times[i];audio.play()};card.append(b)
  }
  if(i===12){const a=el('a','Explore the numbers ↓');a.href='#numbers';card.append(a)}
  $('#stories').append(card);return card
 });
 const audio=$('audio');if(times){audio.src='../science/religion.mp3';audio.hidden=false;
  audio.ontimeupdate=()=>cards.forEach((c,i)=>c.classList.toggle('listening',audio.currentTime>=times[i]&&audio.currentTime<times[i+1]))}
 const prompts={
  'All stories':'Follow the timeline or choose a theme.',
  Place:'How does a place change what people remember or protect?',
  Movement:'Compare a merchant, a pilgrim and someone forced from home. Who could choose where to go?',
  Change:'Who gets to decide what stays the same after a crisis or disagreement?',
  Belonging:'Could two people share a label and practice differently? Could different labels hide a shared story?'
 };
 let visible=[],index=0;
 const era=$('#era');
 function focus(n){
  index=Math.max(0,Math.min(visible.length-1,n));era.value=index;
  const i=visible[index],[id,date,region,theme]=locations[i];
  $('#summary').replaceChildren(el('small',(index+1)+' / '+visible.length+'   ·   '+date),el('h3',steps[i][0]),el('strong',region),el('p',prompts[theme]));
  era.setAttribute('aria-valuetext',date+' · '+steps[i][0]);
  $('#back').disabled=index===0;$('#next').disabled=index===visible.length-1;
  cards.forEach((c,j)=>c.classList.toggle('chosen',i===j))
 }
 function filter(name){
  for(const b of $('nav').children)b.setAttribute('aria-pressed',b.textContent===name);
  visible=[];cards.forEach((card,i)=>{
   card.hidden=name!=='All stories'&&locations[i][3]!==name;
   if(!card.hidden)visible.push(i)
  });
  era.max=visible.length-1;focus(0)
 }
 for(const name of Object.keys(prompts)){
  const b=el('button',name);b.onclick=()=>filter(name);$('nav').append(b)
 }
 era.oninput=()=>focus(+era.value);$('#next').onclick=()=>focus(index+1);$('#back').onclick=()=>focus(index-1);
 $('#go').onclick=()=>cards[visible[index]].scrollIntoView();
 const groups=[
  ['Christian',28.8,'#e9a66b','This includes Orthodox, Catholic, Protestant and other Christian communities. A total cannot show which languages they pray in.'],
  ['Muslim',25.6,'#72ddc6','This includes Sunni and Shia communities, as well as Muslims who choose no branch.'],
  ['No affiliation',24.2,'#abb7fb','Someone can choose no religion and still believe in God, honor ancestors or pray.'],
  ['Hindu',14.9,'#f4d481','A single label brings together many traditions of worship, philosophy and family practice.'],
  ['Buddhist',4.1,'#f28f99','The category includes many schools, among them Theravada, Mahayana and Vajrayana traditions.'],
  ['Other religions',2.2,'#c89be8','This survey category groups distinct communities, including Sikhs, Jains and followers of many local traditions.'],
  ['Jewish',.2,'#90c8f6','Jewish identity can include religion, ancestry and culture. The way a survey asks the question matters.']
 ];
 function select(i){
  const [title,share,color,desc]=groups[i];
  $('#detail').replaceChildren(el('strong',title+' · '+share+'%'),el('p',desc));
  $('#detail').style.borderColor=color;
  [...$('#key').children].forEach((b,k)=>b.setAttribute('aria-pressed',i===k));
  [...$('#bar').children].forEach((s,k)=>s.style.opacity=k===i?'1':'.45')
 }
 groups.forEach(([name,share,color],i)=>{
  const strip=el('span','');strip.style.cssText='width:'+share+'%;background:'+color;strip.onclick=()=>select(i);$('#bar').append(strip);
  const b=el('button',name+' '+share+'%');b.style.borderBottomColor=color;b.onclick=()=>select(i);$('#key').append(b)
 });
 select(2);
 const refs=[
 ['Harvard · Understanding religious diversity','https://rpl.hds.harvard.edu/resource/core-principles'],
 ['Smarthistory · Interpreting early art','https://smarthistory.org/theme-religion/'],
 ['National Park Service · Black Hills and Wind Cave','https://parkplanning.nps.gov/showFile.cfm?projectID=46063&sfid=219999#page=118'],
 ['The Pluralism Project · South Asia','https://pluralism.org/a-context-for-diversity'],
 ['UNESCO · People and ideas on the Silk Roads','https://www.unesco.org/en/silk-roads/about-silk-roads'],
 ['The Pluralism Project · Jewish life after the Temple','https://pluralism.org/sites/g/files/omnuum10836/files/pluralism/files/post-biblical_religion.pdf'],
 ['The Pluralism Project · Christian traditions','https://pluralism.org/a-worldwide-tradition'],
 ['The Pluralism Project · Islam','https://pluralism.org/islam'],
 ['The Pluralism Project · Sunni and Shia interpretations','https://pluralism.org/sites/g/files/omnuum10836/files/pluralism/files/sunni_and_shii_interpretations_1.pdf'],
 ['The Met · Mansa Musa and trade','https://artistproject.metmuseum.org/toah/ht/07/afu.html'],
 ['The Pluralism Project · Sikh teachers','https://pluralism.org/the-word-of-god'],
 ['The Pluralism Project · Protestant reform','https://pluralism.org/protestant'],
 ['The Pluralism Project · Lucumí','https://pluralism.org/lucumi'],
 ['Pew Research Center · Measuring religion in China','https://www.pewresearch.org/religion/2023/08/30/measuring-religion-in-china/'],
 ['Pew Research Center · World estimates','https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/'],
 ['Pew Research Center · Population table, 2020 column','https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/pr_2026.11.18_religious-projections_a-b.pdf#page=1']
 ];
 for(const [label,url] of refs){const a=el('a',label+' ↗');a.href=url;$('#reading').append(a)}
 function deepLink(){
  const id=location.hash.slice(1),i=locations.findIndex(a=>a[0]===id);
  if(i>=0){filter('All stories');focus(i)}
  if(id)document.getElementById(id)?.scrollIntoView()
 }
 filter('All stories');window.addEventListener('hashchange',deepLink);deepLink()
})();
