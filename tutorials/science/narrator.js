// The MP3 owns the clock. Each chapter maps onto one segment of the model.
window.createNarrator=function(id,button,start,prepare,show,keep=''){
 const track=window.recordings?.[id];
 button.hidden=false;
 if(!track?.times){button.hidden=true;return {destroy(){},stop(){},get active(){return false}}}
 const audio=new Audio(),events=new AbortController(),signal=events.signal;
 const source=new URL('../science/'+id+'.mp3',location.href);
 const {times,steps}=track;
 let active=false,frame=0,request=0;
 function label(text){
  button.textContent=text;
  button.setAttribute('aria-label',text+' · Recorded narration');
  button.title='Recorded narration · '+track.title
 }
 function stop(){
  request++;active=false;audio.pause();cancelAnimationFrame(frame);label('Listen')
 }
 function pause(){
  request++;audio.pause();cancelAnimationFrame(frame);
  if(active)label('Resume')
 }
 function tick(){
  if(!active||audio.paused)return;
  const seconds=audio.currentTime;
  let i=0;
  while(i+1<steps.length&&times[i+1]<=seconds)i++;
  const progress=Math.max(0,Math.min(1,(seconds-times[i])/(times[i+1]-times[i])));
  show(i,progress,seconds,times.at(-1));
  frame=requestAnimationFrame(tick)
 }
 function failed(){
  stop();label('Retry');button.title='Audio unavailable. Tap to retry.'
 }
 function toggle(){
  if(active&&!audio.paused){pause();return}
  if(!active){
   const i=Math.max(0,Math.min(steps.length-1,start()));
   prepare();active=true;
   if(!audio.src||audio.error)audio.src=source.href;
   audio.currentTime=times[i]
  }
  const n=++request;
  label('Pause');
  audio.play().then(()=>{if(n===request)tick()}).catch(()=>{if(n===request)failed()})
 }
 function interrupt(e){
  if(!active||button.contains(e.target)||keep&&e.target.closest(keep))return;
  if(e.target.closest('button,a,input,canvas'))stop()
 }
 for(const name of ['pointerdown','click','input'])document.addEventListener(name,interrupt,{capture:true,signal});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)pause()},{signal});
 window.addEventListener('pagehide',stop,{signal});
 button.addEventListener('click',toggle,{signal});
 audio.onended=()=>{if(active){show(steps.length-1,1,times.at(-1),times.at(-1));stop()}};
 audio.onerror=()=>{if(active)failed()};
 label('Listen');
 return {get active(){return active},stop,destroy(){stop();events.abort();audio.removeAttribute('src');audio.load()}}
};
