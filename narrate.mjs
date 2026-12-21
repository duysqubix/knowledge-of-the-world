// Run in a trusted environment only. Nothing in the reader calls a paid service.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
const dir=fileURLToPath(new URL('./tutorials/science/',import.meta.url));
const file=join(dir,'recordings.js');
const tracks=JSON.parse(readFileSync(file,'utf8').trim().slice('window.recordings = '.length,-1));
const {ELEVENLABS_API_KEY:key,VOICE_ID:voice}=process.env;
const id=process.env.LESSON||'sky',mode=process.env.MODE||'check';
if(!Object.hasOwn(tracks,id)||!['check','sample','record'].includes(mode))throw Error('Invalid lesson or mode');
function script({title,steps}){
 const punct=s=>/[.!?]$/.test(s)?s:s+'.';
 const chunks=steps.map(([h,p],i)=>(!i&&h!==title?punct(title)+' ':'')+punct(h)+' '+p);
 return {chunks,text:chunks.join('\n\n')}
}
function timings({alignment:a},chunks,duration){
 const chars=a?.characters;
 if(!chars||chars.join('')!==chunks.join('\n\n'))throw Error('Unmatched alignment');
 let offset=0;
 const times=chunks.map((s,i)=>{
  const start=i?a.character_start_times_seconds[offset]:0;
  offset+=Array.from(s).length+2;
  return start
 });
 times.push(duration);
 if(times.some((n,i)=>!Number.isFinite(n)||(i&&times[i-1]>=n)))throw Error('Invalid timestamps');
 return times
}
if(mode==='check'){
 for(const [name,track] of Object.entries(tracks)){
  const {text,chunks}=script(track);
  if(text.length>10000||!text.trim())throw Error('Review script length for '+name);
  const chars=Array.from(text);
  timings({alignment:{characters:chars,character_start_times_seconds:chars.map((_,i)=>i/12)}},chunks,chars.length/12);
  if(track.times&&(!existsSync(join(dir,name+'.mp3'))||track.times.length!==chunks.length+1))throw Error('Missing track or cue for '+name)
 }
 console.log('Validated scripts and simulated cue alignment for '+Object.keys(tracks).length+' titles.');
 process.exit(0)
}
if(!key||!voice||!/^[a-zA-Z0-9_-]{10,80}$/.test(voice))throw Error('Configure the ElevenLabs key and a valid voice ID');
const sample=mode==='sample';
const {text,chunks}=script(tracks[id]);
const speech=sample?chunks[0]:text;
const output=sample?'sample.mp3':join(dir,id+'.mp3');
if(existsSync(output)||(!sample&&tracks[id].times))throw Error('Recording already exists');
console.log('Rendering '+id+' · '+speech.length+' characters');
const response=await fetch('https://api.elevenlabs.io/v1/text-to-speech/'+voice+'/with-timestamps?output_format=mp3_44100_128',{
 method:'POST',redirect:'error',signal:AbortSignal.timeout(240000),
 headers:{'xi-api-key':key,'Content-Type':'application/json'},
 body:JSON.stringify({text:speech,model_id:'eleven_multilingual_v2',voice_settings:{stability:0.42,similarity_boost:0.75,speed:0.96}})
});
if(!response.ok)throw Error('ElevenLabs status '+response.status+'. Check credits, voice access and key scope.');
const result=await response.json(),mp3=Buffer.from(result.audio_base64,'base64');
if(mp3.length<4096||!(mp3.subarray(0,3).toString()==='ID3'||mp3[0]===255))throw Error('Unexpected audio response');
writeFileSync(output,mp3);
if(!sample){
 const times=timings(result,chunks,result.alignment.character_end_times_seconds.at(-1));
 tracks[id].times=times;
 writeFileSync(file,'window.recordings = '+JSON.stringify(tracks,null,1)+';\n');
 console.log('Created '+times.length+' cue boundaries')
}
