'use strict';
(()=>{
 const $=s=>document.querySelector(s),audio=$('audio');
 const key=location.hash.slice(1);
 const id=Object.hasOwn(recordings,key)?key:'sky';
 const {title,steps,times,notice}=recordings[id];
 const special=['earth','moon','pokepress','religion'].includes(id);
 document.title=title+' · Transcript';
 $('h1').textContent=title;
 if(notice){const note=document.createElement('p');note.className='notice';note.textContent=notice;$('h1').after(note)}
 $('#lesson').href=special?'../'+id+'/index.html':'index.html#'+id;
 if(times){audio.src=id+'.mp3';
 $('#mp3').href=audio.src;
 $('#mp3').download=id+'-elevenlabs.io.mp3';document.title+=' · elevenlabs.io'}else{audio.remove();$('nav label').remove();$('#mp3').remove();$('.hint').remove()}
 const lines=notice?[title,notice]:[title];
 const clock=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
 const rows=steps.map(([heading,text],i)=>{
  const row=document.createElement('section'),h=document.createElement('h2'),b=document.createElement('button');
  const stamp=document.createElement('time'),p=document.createElement('p');
  stamp.textContent=times?clock(times[i]):String(i+1).padStart(2,'0');b.append(stamp,heading);
  if(times)b.setAttribute('aria-label','Play '+heading+' from '+stamp.textContent);
  b.onclick=()=>{audio.currentTime=times[i];audio.play().catch(showError)};
  if(times)h.append(b);else h.append(stamp,' ',heading);p.textContent=text;row.append(h,p);$('#chapters').append(row);
  lines.push(stamp.textContent+'  '+heading+'\n'+text);
  return row
 });
 $('#text').href=URL.createObjectURL(new Blob([lines.join('\n\n')],{type:'text/plain;charset=utf-8'}));
 $('#text').download=id+'.txt';
 $('#print').onclick=()=>window.print();
 if(!times)return;function showError(){$('.hint').textContent='Audio could not play. You can still read, print or save the text.'}
 audio.onerror=showError;
 let last=-1;
 function highlight(){
  const index=steps.reduce((n,_,i)=>times[i]<=audio.currentTime+.005?i:n,0);
  if(last===index)return;
  rows[last]?.classList.remove('active');last=index;rows[index].classList.add('active');
  if($('#follow').checked)rows[index].scrollIntoView({block:'start'})
 }
 $('#follow').onchange=()=>{last=-1;highlight()};
 audio.ontimeupdate=highlight;
 window.addEventListener('hashchange',()=>location.reload())
})();
