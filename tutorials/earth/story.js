const stops=[
[4600,"Before the Sun","There’s no Earth yet. Just a huge, cold cloud of gas and tiny specks of dust. Some of those specks will become part of you.","Where did the dust come from?","Earlier stars made many of the elements in rocks and in our bodies. Dying stars scattered those ingredients through space."],
[4570,"Gravity gathers the cloud","Gravity pulls gas inward. As the cloud shrinks, it spins faster, like a skater pulling in their arms.","What started the spin?","The cloud already had tiny swirling motions. As gravity pulled material closer to the center, even a little rotation became important."],
[4567,"A disk takes shape","The spinning cloud flattens into a disk. A hot ball of gas grows in the middle. Out in the disk, grains bump together and stick.","Why a flat disk?","Gas moving up and down collides and loses energy. The cloud keeps spinning around the middle, so most of the material settles into a thin disk."],
[4565,"Our baby Sun","Gas falls onto the young Sun and heats it up. Much later, its center gets hot enough to join hydrogen atoms together. That releases starlight.","Is the Sun on fire?","The young Sun glows as it shrinks under gravity. Over tens of millions of years, nuclear fusion takes over. It does not need oxygen like a campfire."],
[4550,"Dust becomes worlds","Clumps grow into rocks, then into small worlds. The bigger they get, the more pieces gravity can pull in. Find the third orbit from the Sun.","Why are the planets different?","Near the hot Sun, rock and metal could survive. Farther away, ice could also gather. Some big outer planets collected enormous blankets of gas."],
[4540,"A red-hot Earth","Our planet grows through enormous crashes. Much of its rock melts. Heavy iron sinks toward the center and helps form Earth’s core.","Why does a crash make heat?","Moving rocks carry energy. When they hit, some of that energy becomes heat. Radioactive elements inside the young planet also release heat."],
[4500,"Meet the Moon","A young world may have crashed into Earth. Hot rock flew into orbit. Gravity gathered some of the pieces into our Moon.","Could we watch that again?","Tap ↻ Impact to see a possible collision again in slow motion. Melted rock spreads into a disk before some gathers into the Moon. Scientists are still testing exactly how it happened."],
[4000,"Rain fills the oceans","As the surface cools, a rocky crust forms. Water vapor turns into rain. Water collects in low places and oceans grow.","Where did water come from?","Some water was already in the material that built Earth. Water-rich space rocks brought more. Volcanoes released water vapor from inside the planet."],
[3500,"Tiny ocean pioneers","Long before dinosaurs, tiny living things called microbes lived in water. Some built rocky layers that we can still find today.","Was this the first life?","These are some of the oldest widely accepted traces of life. The very first living things may have been much older."],
[2400,"Oxygen changes the sky","Tiny living things use sunlight to make food and release oxygen. After a long time, oxygen starts building up in the air.","Why did oxygen take so long?","At first, oxygen reacted with iron and other materials. Eventually more oxygen was being made than those reactions could use up."],
[650,"An icy planet","Ice spreads almost to the equator. Bright ice reflects sunlight, which makes the planet even colder. Life holds on.","How did Earth thaw?","Volcanoes kept releasing carbon dioxide. This gas traps heat. Over a very long time, it helped warm the planet enough to melt the ice."],
[520,"Oceans full of animals","Strange swimmers and hard-shelled animals fill the seas. Continents ride on huge moving pieces of Earth’s outer shell called plates.","What moves a plate?","Hot rock deep below the crust creeps slowly. Cold, heavy sections of plates can sink, pulling the rest along. New crust forms where plates separate."],
[444,"An ocean freeze","Mass extinction 1 of 5. Ice sheets grow and sea levels fall. Many shallow seas disappear, taking the homes of countless animals with them.","What is a mass extinction?","Many different kinds of living things disappear worldwide in a short time by geological standards. Even a fast change in geology can take thousands of years."],
[372,"Reefs in trouble","Mass extinction 2 of 5. Over several waves of change, parts of the ocean lose oxygen. Many reef builders and armored fish die out.","What took the oxygen away?","Scientists are investigating several causes. Extra nutrients washing into the sea may have fed huge blooms of algae. As they decayed, microbes used up oxygen."],
[252,"The Great Dying","Mass extinction 3 of 5. Land is gathered into a giant continent called Pangaea. Huge eruptions heat the climate and the oceans lose oxygen.","Did everything die?","No. This was the biggest of the five extinctions, but survivors gradually gave rise to new kinds of animals and plants."],
[201,"Pangaea starts to split","Mass extinction 4 of 5. Enormous eruptions release gases as the land begins to break apart. Many animals vanish. Surviving dinosaurs spread.","How fast did the land move?","About as fast as fingernails grow. Over millions of years, even that tiny motion can pull a continent apart."],
[120,"A new ocean opens","The Atlantic grows between Africa and South America. Hot rock rises at an underwater ridge, cools and makes new ocean floor.","Do the coastlines fit?","Compare the east side of South America with the west side of Africa. Matching fossils and rocks on both sides also tell us they were once joined."],
[66,"The asteroid strike","Mass extinction 5 of 5. An asteroid hits near today’s Mexico. Dust and soot block sunlight. Plants struggle, and food chains collapse.","Did any dinosaurs survive?","Yes. Birds are living dinosaurs. The non-bird dinosaurs died out, along with many other creatures. Later, mammals spread into new habitats."],
[0,"Our moving home","Earth is still changing. The glowing lines mark the edges of tectonic plates. Drag the globe to see where plates meet, pull apart or slide past each other.","Why do plates matter today?","Many earthquakes and volcanoes happen near these boundaries. At one edge a plate can dive beneath another. Elsewhere two plates can push mountains upward."]
];
const $=id=>document.getElementById(id),bar=$('time'),dialog=$('sheet'),losses=[12,13,14,15,17];
let target=0,t=0,playing=false,rate=1,last=-1,read=false,showPlates=true;
function age(v){return v<.01?'Today':(v>=1000?+(v/1000).toFixed(3)+' billion':+v.toFixed(1)+' million')+' years ago'}
let replayEnd=0;
function pause(){replayEnd=0;playing=false;$('play').innerHTML='▶ &nbsp; Play'}
// Keep the handle under the finger while the scene catches up between input events.
bar.step='any';
function aim(v){
 if(playing)pause();
 target=Math.max(0,Math.min(18,v));
 bar.value=target*100;
 $('dots').style.setProperty('--pct',100*target/18+'%');
}
function bookmark(){
 const hash='#stop-'+Math.round(target);
 if(location.hash!==hash)history.replaceState(null,'',hash)
}
function jump(v){aim(v);bookmark()}
// Stretch the impact interval, keeping geological dates monotonic either way.
function datedPosition(v){
 for(const [n,start,end] of [[6,5.58,6.44],[17,16.91,17.58]]){
  if(v<n-1||v>n+1)continue;
  if(v<start)return n-1+(v-n+1)/(start-n+1);
  if(v<=end)return n;
  return n+(v-end)/(n+1-end)
 }
 return v
}
function seek(v){
 t=v;
 if(playing){
  target=t;bar.value=t*100;
  $('dots').style.setProperty('--pct',100*t/18+'%')
 }
 const date=datedPosition(t),a=Math.floor(date),b=Math.min(a+1,18),i=replayEnd?(replayEnd<10?6:17):Math.round(t),d=stops[i],time=age(stops[a][0]*(1-date+a)+stops[b][0]*(date-a));
 if($('date').textContent!==time){$('date').textContent=time;bar.setAttribute('aria-valuetext',time)}
 if(i!==last){
 const story=$('story');
 if(last>=0&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  story.getAnimations().forEach(a=>a.cancel());
  story.animate([{opacity:.45},{opacity:1}],{duration:170,easing:'ease-out'})
 }
 last=i;if(read)stopReading();
 $('title').textContent=d[1];$('copy').textContent=d[2];$('when').textContent=losses.includes(i)?'Mass extinction · '+age(d[0]):'Stop '+(i+1)+' / 19 · '+age(d[0]);
 $('when').style.color=losses.includes(i)?'#ffab8a':'';
 $('hint').textContent=i<2?'Drag to turn the cloud':i<5?'Drag to tilt the disk':i===6||i===17?'Tap ↻ Impact for slow motion':'Drag to spin the globe';
 $('plates').hidden=i!==18;
 $('replay').hidden=i!==6&&i!==17;
 }

 if(t===18&&playing)pause()
}
function stopReading(){if(window.speechSynthesis)speechSynthesis.cancel();read=false;$('voice').textContent='Listen'}
$('voice').onclick=()=>{
 if(read)return stopReading();pause();
 const u=new SpeechSynthesisUtterance(age(stops[last][0])+'. '+stops[last][1]+'. '+stops[last][2]);u.rate=.91;u.lang='en-US';read=true;$('voice').textContent='Stop';
 u.onend=u.onerror=()=>{read=false;$('voice').textContent='Listen'};speechSynthesis.speak(u)
};
if(!window.speechSynthesis)$('voice').hidden=true;
$('play').onclick=()=>{if(playing)return pause();stopReading();if(target>=18){aim(0);seek(0)}else seek(target);playing=true;$('play').textContent='Ⅱ Pause'}
$('replay').onclick=()=>{
 const lunar=last===6;
 stopReading();pause();aim(lunar?5.12:16.51);
 replayEnd=lunar?6.44:17.49;seek(target);playing=true;$('play').textContent='Ⅱ Pause'
};
$('speed').onclick=()=>{rate=rate===1?2:rate===2?.5:1;$('speed').textContent=rate+'×'}
$('prev').onclick=()=>jump(Math.round(target)-1);$('next').onclick=()=>jump(Math.round(target)+1);
bar.oninput=()=>aim(+bar.value/100);
bar.onchange=bookmark;
// Native range controls can round positions to whole CSS pixels.
// Pointer capture preserves subpixel touch samples, including reversals.
let tracking=null,track;
function scrub(e){
 if(e.pointerId!==tracking)return;
 aim(18*(e.clientX-track.left)/track.width)
}
bar.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 e.preventDefault();bar.focus({preventScroll:true});
 tracking=e.pointerId;track=$('dots').getBoundingClientRect();
 bar.setPointerCapture(tracking);scrub(e)
};
bar.onpointermove=scrub;
bar.onpointerup=e=>{scrub(e);if(e.pointerId===tracking)bar.releasePointerCapture(tracking)};
bar.onlostpointercapture=()=>{tracking=null;bookmark()};
bar.onkeydown=e=>{
 const delta={ArrowLeft:-.02,ArrowRight:.02,ArrowDown:-.02,ArrowUp:.02,PageUp:1,PageDown:-1,Home:-18,End:18}[e.key];
 if(delta){e.preventDefault();jump(target+delta)}
};
$('dots').innerHTML=stops.map((d,i)=>`<i style="left:${100*i/18}%" class="${losses.includes(i)?'loss':''}"></i>`).join('');
function openPanel(html){pause();stopReading();$('inside').innerHTML=html;dialog.showModal();dialog.scrollTop=0}
$('wonder').onclick=()=>openPanel('<h2>'+stops[last][3]+'</h2><p>'+stops[last][4]+'</p><button data-n="'+Math.min(18,last+1)+'">'+(last===18?'Back to Earth':'Next stop')+'</button>');
$('guide').onclick=()=>openPanel(`<h2>Explore time</h2><p>Slide in either direction. Orange dots mark the five big extinctions. Play takes about two minutes. Drag the sky to change your view.</p><p>Tap ↻ Impact at the Moon or asteroid stop to replay the collision slowly. The dates hold during the impact close-ups. The asteroid, plume and shock front are enlarged for visibility. These are illustrations of possible events. Dates are approximate. Sizes, distances and speeds are changed for visibility. The early landscapes, impacts and drifting continents are illustrations, not measured maps. Today’s plate outlines use mapped data.</p>
${stops.map((s,i)=>`<button data-n="${i}">${s[1]} <small>${s[0]===0?'Today':s[0]+' Ma'}</small></button>`).join('')}
<p>Ma means million years ago.</p><h2>Sources & credits</h2>
${[['NASA · Birth of the Sun','https://science.nasa.gov/sun/facts/'],['NASA · Moon formation','https://science.nasa.gov/moon/formation/'],['NASA · Chicxulub and the dust cloud','https://science.nasa.gov/earth/earth-observatory/sediment-swirls-off-the-yucatan-149114/'],['NASA · Rising oxygen','https://astrobiology.nasa.gov/news/aerobic-nitrogen-cycling-at-the-surface-of-paleoproterozoic-oceans/'],['USGS · Pangaea','https://www.usgs.gov/faqs/what-was-pangea'],['Curtin University · Mass extinctions','https://wa-oigc.curtin.edu.au/wp-content/uploads/sites/6/2024/04/Mass-Extinctions-Teaching-Resource.pdf'],['Earth, cloud and Moon maps · Three.js examples','https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets'],['PB2002 · Peter Bird, Hugo Ahlenius / Nordpil. Simplified boundaries','https://github.com/fraxen/tectonicplates'],['Open Data Commons Attribution 1.0','https://opendatacommons.org/licenses/by/1-0/'],['Cover · NASA Apollo 17','https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg']].map(a=>`<a target="_blank" rel="noopener" href="${a[1]}">${a[0]}</a>`).join('')}`);
document.onclick=e=>{const b=e.target.closest('[data-n]');if(b){dialog.close();jump(+b.dataset.n)}};
$('plates').onclick=()=>{$('plates').textContent=(showPlates=!showPlates)?'Hide plates':'Show plates'};
aim(Number(location.hash.split('stop-')[1])||0);seek(target)

