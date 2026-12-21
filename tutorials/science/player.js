'use strict';
(()=>{
const $=id=>document.getElementById(id),dialog=$('sheet'),slider=$('timeline'),knob=$('variable');
const order=['sky','moon','mars','sun','swallow','burp','goosebumps','eyes','chameleon','fish','strength','glow','rain','thunder','volcano','fossil','ice','magnets','sound','rainbow'];
const url=id=>id==='moon'?'../moon/index.html':'#'+id;
const title=id=>id==='moon'?'Why does the Moon change shape?':science.get(id)?.title||'All questions';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let data,playing,speed=1,t=0,goal=0,v,i=-1,last=0,dirty=true,narrate=false,utterance;
function play(value){
 playing=value;
 $('play').textContent=value?'Ⅱ Pause':goal===8?'↻ Replay':'▶ Play';
 if(narrate&&utterance){
  if(value)speechSynthesis.resume();else speechSynthesis.pause()
 }
}
function silence(){
 if(utterance){utterance=null;speechSynthesis.cancel()}
}
function speak(){
 silence();if(!narrate)return;
 const u=new SpeechSynthesisUtterance((i===0?data.title+' ':'')+data.steps[i].join('. '));
 u.rate=.95;u.lang='en-US';utterance=u;
 u.onend=()=>{if(utterance===u)utterance=null};
 u.onerror=()=>{if(utterance===u){narrate=false;utterance=null;$('voice').textContent='Listen'}};
 speechSynthesis.resume();speechSynthesis.speak(u)
}
if(!('speechSynthesis' in window))$('voice').hidden=true;
$('voice').onclick=()=>{
 narrate=!narrate;$('voice').textContent=narrate?'Mute':'Listen';
 if(narrate){if(goal===8){t=goal=0;dirty=true}else speak();play(true)}else silence()
};
function pick(n,instant=false){
 silence();goal=Math.max(0,Math.min(8,n));if(instant||reduced)t=goal;
 play(false);dirty=true;
}
function adjust(){
 v=+knob.value;const suffix=data.control[4];
 $('value').textContent=v+(suffix?(suffix==='%'?'':' ')+suffix:'');dirty=true
}
function init(){
 const [key,part]=location.hash.slice(1).split('/');
 if(key==='moon'){location.replace(url(key));return}
 data=science.get(key)||science.get('sky');
 if(dialog.open)dialog.close();
 const start=science.has(key)&&/^[1-8]$/.test(part)?Number(part)-1:0;
 silence();t=goal=start;last=0;i=-1;dirty=true;speed=1;$('speed').textContent='1×';
 document.title=data.title+' · Kids’ science';
 $('subject').textContent=data.group+'   /   Kids’ science';
 $('question').textContent=data.title;
 $('model').setAttribute('aria-label',data.title+' Animated explanation');
 const [name,min,max,initial]=data.control;
 $('parameter').textContent=name;knob.min=min;knob.max=max;knob.step=Number.isInteger(min)&&Number.isInteger(max)&&Number.isInteger(initial)?1:.1;knob.value=initial;adjust();
 $('parts').replaceChildren(...data.steps.map(([caption],j)=>{
  const b=document.createElement('button');b.textContent=j+1;b.title=caption;
  b.setAttribute('aria-label','Part '+(j+1)+' · '+caption);b.onclick=()=>pick(j,true);return b
 }));
 const next=order[(order.indexOf(data.id)+1)%order.length];
 $('after').href=url(next);$('after').textContent=title(next)+' →';
 play(!reduced);window.scrollTo(0,0)
}
function draw(){
 const step=Math.min(7,Math.floor(t));
 if(step!==i){
  i=step;
  $('step').textContent=data.steps[i][0];$('words').textContent=data.steps[i][1];
  Array.from($('parts').children).forEach((b,n)=>{
   if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')
  });
  if(playing)speak()
 }
 const secs=Math.floor(t*23);
 $('time').textContent=Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0')+' / 3:04';
 slider.value=goal;slider.setAttribute('aria-valuetext',data.steps[i][0]+', '+$('time').textContent);
 paintLesson($('model'),data,t,v)
}
function tick(now){
 requestAnimationFrame(tick);
 const dt=last?Math.min(.25,(now-last)/1000):0;last=now;
 if(dialog.open||document.hidden)return;
 if(playing){
  goal=t=Math.min(8,t+dt*speed/23);dirty=true;
  if(t>=8){play(false);silence()}
 }else if(t!==goal){t=Math.abs(goal-t)<.0001?goal:mix(t,goal,1-Math.exp(-dt/.05));dirty=true}
 if(dirty){dirty=false;draw()}
}
$('play').onclick=()=>{
 if(playing){play(false);return}
 if(goal>=8){goal=t=0;i=-1}
 if(narrate&&!utterance&&i>=0)speak();
 play(true)
};
$('prev').onclick=()=>pick(Math.ceil(t-.001)-1,true);
$('next').onclick=()=>pick(Math.floor(t+.001)+1,true);
$('speed').onclick=()=>{speed=speed===1?2:speed===2?.5:1;$('speed').textContent=speed+'×'};
slider.oninput=()=>pick(+slider.value);
slider.onkeydown=e=>{
 const amount={ArrowLeft:-.04,ArrowDown:-.04,ArrowRight:.04,ArrowUp:.04,PageDown:-1,PageUp:1,Home:-8,End:8}[e.key];
 if(amount){e.preventDefault();pick(goal+amount)}
};
knob.oninput=adjust;$('reset').onclick=()=>{knob.value=data.control[3];adjust()};
$('again').onclick=()=>{i=-1;t=goal=0;silence();play(true);dirty=true};
function panel(name){
 play(false);$('heading').textContent=name;$('body').replaceChildren();dialog.showModal();dialog.scrollTop=0
}
function add(tag,txt,href){
 const item=document.createElement(tag);item.textContent=txt;if(href)item.href=href;
 $('body').append(item);return item
}
$('list').onclick=()=>{
 panel('All 20 questions');
 let group='';
 for(const id of order){
  const category=id==='moon'?'Space':science.get(id)?.group;
  if(category!==group){add('h3',category);group=category}
  add('a',title(id),url(id)).onclick=()=>dialog.close()
 }
};
$('sources').onclick=()=>{
 panel('Explore the science');
 add('p','These animations simplify size, distance and speed to make the process easier to see. Follow the links to learn more.');
 for(const [name,href] of data.sources){
  const a=add('a',name+' ↗',href);a.target='_blank';a.rel='noopener noreferrer'
 }
};
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden&&playing)play(false)});
window.addEventListener('pagehide',silence);window.addEventListener('hashchange',init);
document.fonts.ready.then(()=>dirty=true);
init();requestAnimationFrame(tick)
})();
