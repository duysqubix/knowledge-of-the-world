'use strict';
// Each experiment is independent of the watch-through. Returning preserves its time.
const experiments={};
let toneContext;
function playSample(frequency,strength){
 const Context=window.AudioContext||window.webkitAudioContext;
 if(!Context)return;
 toneContext??=new Context();toneContext.resume();
 const t=toneContext.currentTime,osc=toneContext.createOscillator(),gain=toneContext.createGain();
 osc.frequency.value=frequency;
 gain.gain.setValueAtTime(0,t);
 gain.gain.linearRampToValueAtTime(.00055*strength,t+.05);
 gain.gain.linearRampToValueAtTime(0,t+.79);
 osc.connect(gain).connect(toneContext.destination);osc.start(t);osc.stop(t+.8)
}
function experiment(id,name,controls,presets,describe,scene,drag){
 experiments[id]={name,controls,presets,describe,scene,drag}
}
function explorer($,pause){
 let lab,lesson,values,outputs,sliders,age,active=false,dirty,mode,buttons;
 const canvas=$('model'),panel=$('lab');
 function refresh(){
  dirty=true;
  values.forEach((v,i)=>{
   const [name,min,max,initial,suffix]=lab.controls[i];
   sliders[i].value=v;outputs[i].textContent=typeof suffix==='function'?suffix(v):v+(suffix||'');
   sliders[i].setAttribute('aria-valuetext',outputs[i].textContent)
  });
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',mode===i));
  $('words').textContent=lab.describe(...values)
 }
 function change(i,v){
  const [,lo,hi]=lab.controls[i];values[i]=Math.min(hi,Math.max(lo,Math.round(v)));mode=-1;refresh()
 }
 function choose(i){
  values=i===-1?lab.controls.map(a=>a[3]):lab.presets[i].slice(1);
  mode=i;age=0;refresh()
 }
 function toggle(open){
  if(open&&!lab)return;
  active=open;pause();document.body.classList.toggle('exploring',open);
  for(const id of ['player','experiment','voice'])$(id).hidden=open;
  panel.hidden=!open;
  $('watch').setAttribute('aria-pressed',!open);
  $('explore').setAttribute('aria-pressed',open);
  canvas.setAttribute('aria-label',open?lab.name:lesson.title+' Animated explanation');
  if(!open)return;
  $('step').textContent=lab.name;refresh()
 }
 $('watch').onclick=()=>{if(active)toggle(false)};
 $('explore').onclick=()=>{if(!active)toggle(true)};
 function point(e){
  if(!active||!lab.drag)return;
  const rect=canvas.getBoundingClientRect();
  lab.drag(800*(e.clientX-rect.left)/rect.width,500*(e.clientY-rect.top)/rect.height,change,values)
 }
 canvas.onpointerdown=e=>{if(active){canvas.setPointerCapture(e.pointerId);point(e)}};
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))point(e)};
 return {
  get active(){return active},
  close(){if(active)toggle(false)},
  init(data){
   lesson=data;lab=experiments[data.id];$('tabs').hidden=!lab;
   if(!lab)return;
   panel.replaceChildren();sliders=[];outputs=[];buttons=[];
   $('explore').textContent=lab.name;
   lab.controls.forEach(([name,min,max],i)=>{
    const wrap=document.createElement('label'),output=document.createElement('output'),input=document.createElement('input');
    input.type='range';input.min=min;input.max=max;input.setAttribute('aria-label',name);
    input.oninput=()=>change(i,+input.value);
    wrap.append(name,output,input);panel.append(wrap);sliders.push(input);outputs.push(output)
   });
   const row=document.createElement('div');row.className='choices';
   for(const [i,[title]] of [...lab.presets,['Reset']].entries()){
    const b=document.createElement('button');b.textContent=title;
    b.onclick=()=>choose(i===lab.presets.length?-1:i);row.append(b);
    if(i<lab.presets.length)buttons.push(b)
   }
   if(data.id==='sound'){
    const b=document.createElement('button');b.textContent='♪ Play tone';
    b.onclick=()=>{playSample(...values);b.disabled=true;setTimeout(()=>b.disabled=false,800)};
    row.prepend(b)
   }
   panel.append(row);choose(-1)
  },
  frame(dt,reduced){
   if(reduced&&!dirty)return;
   dirty=false;if(!reduced)age+=dt;
   paintLesson(canvas,{draw:c=>lab.scene(c,age,...values)},0,0)
  }
 }
}
