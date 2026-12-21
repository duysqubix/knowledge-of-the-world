'use strict';
(()=>{
const phases=[
 ['New Moon','The Moon is on the Sun’s side of Earth. Its bright half faces away from us, so it usually disappears into the daytime sky.'],
 ['Waxing crescent','A thin sunlit slice comes into view. Waxing means the bright part we see is growing.'],
 ['First quarter','Why does the Moon look cut in half? Sunlight hits it from the side. We see half of the sunlit side and half of the dark side.'],
 ['Waxing gibbous','We can see most of the sunlit half. Gibbous means the bright part looks bigger than a half circle.'],
 ['Full Moon','The Sun is behind us as we look toward the Moon. Almost the entire side facing Earth is bathed in sunlight.'],
 ['Waning gibbous','The bright part is shrinking. That’s called waning. Look for the curved line where lunar night begins.'],
 ['Last quarter','Half of the disk looks bright again. Compare it with first quarter. The sunlight now comes from the other side.'],
 ['Waning crescent','Only a silver sliver remains. The Moon is swinging back toward the Sun’s direction in our sky.']
];
const $=id=>document.getElementById(id),canvas=$('sky'),g=canvas.getContext('2d'),mini=$('preview').getContext('2d'),bar=$('time'),dialog=$('panel');
const {sin,cos,sqrt,atan2,asin,PI,min,max,floor,round}=Math,turn=2*PI;
const clamp=v=>max(0,min(1,v)),smooth=x=>(x=clamp(x),x*x*(3-2*x)),mix=(a,b,f)=>a+(b-a)*f;
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k);
let seed=7127;
const random=()=> (seed=seed*16807%2147483647)/2147483647;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let phase=/^#phase-[0-7]$/.test(location.hash)?+location.hash.slice(-1):2;
let guided=false,elapsed=0;
let goal=phase,flight=0,destination=0,playing=false,speed=1,previous=0,dirty=true,oldIndex=-1;
let W,H,X,Y,areaW,areaH,portrait,baseRadius,skyline,stars=[],density;
function surface(w,h=w){
 const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')
}
const maps={};
for(const key of ['earth','moon']){
 const img=new Image();
 img.onload=()=>{
  const ctx=surface(1024,512);ctx.drawImage(img,0,0,1024,512);
  try{maps[key]=ctx.getImageData(0,0,1024,512).data}catch{}
  dirty=true
 };
 img.src='../earth/'+key+'.jpg'
}
function glow(cx,cy,r,colors){
 const grad=g.createRadialGradient(cx,cy,0,cx,cy,r);
 colors.forEach((c,i)=>grad.addColorStop(i/(colors.length-1),c));disc(cx,cy,r,grad)
}
function disc(x,y,r,c){
 g.beginPath();g.arc(x,y,r,0,turn);g.fillStyle=c;g.fill()
}
// The same surface normals are used in both cameras. The Sun is along -X.
// Local longitude zero on the Moon always points toward Earth.
function sphere(D,kind){
 const ctx=surface(D),im=ctx.createImageData(D,D),d=im.data,raw=[];
 for(let j=0;j<D;j++)for(let i=0;i<D;i++){
  const a=(i+.5)*2/D-1,b=1-(j+.5)*2/D,z=sqrt(1-a*a-b*b);
  if(z>0)raw.push(4*(j*D+i),a,b,z,(1-z)**2)
 }
 const samples=new Float32Array(raw),moon=kind==='moon';
 let lastKey='',lastMap;
 return function(draw,x,y,r,right,up,forward,theta,key){
  const map=maps[kind];
  if(lastKey!==key||lastMap!==map){
   const co=cos(theta),si=sin(theta);
   for(let i=0;i<samples.length;i+=5){
    const p=samples[i],a=samples[i+1],b=samples[i+2],z=samples[i+3],rim=samples[i+4];
    const nx=a*right[0]+b*up[0]-z*forward[0],ny=a*right[1]+b*up[1]-z*forward[1],nz=a*right[2]+b*up[2]-z*forward[2];
    const u=moon?atan2(-nx*si-nz*co,nx*co-nz*si):atan2(nx,nz)+1.26;
    const j=4*((floor(512+1024*u/turn)&1023)+1024*min(511,floor(512*(.5-asin(max(-1,min(1,ny)))/PI))));
    if(moon){
     const light=.073+1.28*sqrt(sqrt(max(0,-nx)));
     const v=(map?map[j]:170)*light;
     d[p]=v+8+rim*9;d[p+1]=v*.975+12+rim*12;d[p+2]=v*.92+21+rim*17
    }else{
     const l=.16+1.14*sqrt(max(0,-nx));
     d[p]=(map?map[j]:28)*l+80*rim;d[p+1]=(map?map[j+1]:95)*l+149*rim;d[p+2]=(map?map[j+2]:180)*l+240*rim+14
    }
    d[p+3]=255
   }
   ctx.putImageData(im,0,0);lastKey=key;lastMap=map
  }
  draw.drawImage(ctx.canvas,x-r,y-r,2*r,2*r)
 }
}
const moon=sphere(360,'moon'),earth=sphere(228,'earth'),little=sphere(104,'moon');
function mountains(){
 const m=surface(round(W*density),round(H*density));m.scale(density,density);
 seed=2891;
 const start=Y+baseRadius*1.16;
 for(let i=0;i<4;i++){
  const color=['#434566','#292f51','#131e3a','#070e1e'][i];
  m.fillStyle=color;m.beginPath();m.moveTo(-4,H);
  const knots=[];
  let noise=0;
  for(let x=-4;x<=W+5;x+=4){
   noise=noise*.85+random()*5-2.5;
   const side=Math.abs(x-X)/W;
   const y=start+i*areaH*.052+noise-(.08+.05*i)*areaH*side*3+areaH*(.021*sin(x/43+i)+.027*sin(x/112+i*4));
   m.lineTo(x,y);knots.push([x,y]);
  }
  m.lineTo(W,H);m.fill();
  if(i===3)for(const [x,y] of knots){
   const h=areaH*(.025+random()**3*.14);
   m.beginPath();for(let j=0;j<4;j++){
    const top=y-h+j*h*.2,span=h*(.06+j*.027);
    m.moveTo(x,top);m.lineTo(x-span,top+h*.46);m.lineTo(x+span,top+h*.46)
   }
   m.fill()
  }
 }
 return m.canvas
}
function resize(){
 W=canvas.clientWidth;H=canvas.clientHeight;
 density=min(2,devicePixelRatio);canvas.width=round(W*density);canvas.height=round(H*density);g.setTransform(density,0,0,density,0,0);
 portrait=getComputedStyle($('actions')).position==='fixed';
 const top=portrait?$('lesson').getBoundingClientRect().top+min(169,max(127,W*.36)):document.querySelector('header').getBoundingClientRect().bottom;
 const bottom=(portrait?$('actions'):document.querySelector('footer')).getBoundingClientRect().top;
 areaH=max(92,bottom-top);areaW=W*(portrait?.96:.59);
 X=W*(portrait?.5:.687);Y=top+areaH*.46;
 baseRadius=min(areaW*.28,areaH*.3);
 skyline=mountains();
 stars=Array.from({length:round(W*H/415)},()=>[random()*W,random()*H,.4+random()**5*1.4,random()*.8+.15]);
 dirty=true
}
window.addEventListener('resize',resize);document.fonts.ready.then(resize);
function scenery(t,day){
 const sky=g.createLinearGradient(0,0,0,Y+baseRadius*1.53);
 sky.addColorStop(0,'#060b1f');sky.addColorStop(.6,'#142b50');sky.addColorStop(.88,'#514d79');sky.addColorStop(1,'#ffac83');
 g.fillStyle=sky;g.fillRect(0,0,W,H);
 g.globalAlpha=day*(1-t)*.87;glow(X,Y,areaW,['#badaff','#6288ac','#1c386411']);
 g.globalAlpha=smooth(t*2);g.fillStyle='#040915';g.fillRect(0,0,W,H);
 g.globalAlpha=1;glow(X,Y,areaW*.76,['#40569b42','#242d6520','#08081900']);
 g.fillStyle='#edf4ff';
 for(const [x,y,size,opacity] of stars){
  g.globalAlpha=opacity*(1-day*(1-t)*.95);g.fillRect(x,y,size,size)
 }
 g.globalAlpha=1
}
function label(text,x,y,color='#f3f7ff'){
 g.save();g.font='600 '+(areaW<460?11:13)+'px Inter, sans-serif';g.textAlign='center';
 const w=g.measureText(text).width+16;
 x=max(w/2+4,min(W-w/2-4,x));y=min(Y+areaH*.49,max(Y-areaH*.4,y));
 g.fillStyle='#071122dd';g.beginPath();g.roundRect(x-w/2,y-12,w,23,10);g.fill();
 g.fillStyle=color;g.fillText(text,x,y+4);g.restore()
}
function line(a,b,color,width=1,dashes=[]){
 g.strokeStyle=color;g.lineWidth=width;g.setLineDash(dashes);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();g.setLineDash([])
}
function render(){
 const theta=phase*PI/4,co=cos(theta),si=sin(theta),M=[-co,0,si],center=mul(M,4);
 const groundRight=[-si,0,-co],groundUp=[0,1,0],fraction=(1-co)*.5;
 const p=smooth(flight),tilt=p*1.19,turning=smooth((flight-.22)/.7);
 const groundYaw=PI-theta,yaw=groundYaw+atan2(sin(-PI/2-groundYaw),cos(-PI/2-groundYaw))*turning;
 const forward=[cos(tilt)*cos(yaw),-sin(tilt),cos(tilt)*sin(yaw)],right=[-sin(yaw),0,cos(yaw)],up=[sin(tilt)*cos(yaw),cos(tilt),sin(tilt)*sin(yaw)];
 // Rise from the observer on Earth toward lunar north. The aim point
 // leaves the Moon only after the ground has slipped below the camera.
 const wide=smooth((flight-.18)/.82),dist=3+19*wide;
 const aim=center.map((v,i)=>mix(v,i===0?-1.74:0,wide));
 const camera=sub(aim,mul(forward,dist));
 const unit=min(areaW/14.2,areaH/10.9),focal=mix(3*baseRadius/.54,unit*22,smooth(flight*1.27));
 function project(point,radius=0){
  const delta=sub(point,camera),depth=dot(delta,forward);
  if(depth<=.15)return null;
  const mag=focal/depth;
  return {x:X+dot(delta,right)*mag,y:Y+areaH*.04*p-dot(delta,up)*mag,r:radius*mag}
 }
 scenery(p,clamp(1-fraction*2));
 const E=project([0,0,0],1),L=project(center,.54),S=project([-7.43,0,0],1.05);
 const annotations=smooth((flight-.78)/.2);
 if(annotations&&E&&L&&S){
  g.save();g.globalAlpha=annotations;
  g.strokeStyle='#a9c9fa77';g.lineWidth=1.25;g.setLineDash([4,5]);g.beginPath();
  for(let i=0;i<=120;i++){const pt=project([-4*cos(i*turn/120),0,4*sin(i*turn/120)]);g.lineTo(pt.x,pt.y)}
  g.stroke();g.setLineDash([]);
  for(let j=-2;j<=2;j++){
   const a=project([-6,0,1.56*j]),b=project([4.6,0,1.56*j]);
   line(a,b,'#ffd88a40');
   for(const x of [-4.95,-1.85,2.4]){
    const pt=project([x,0,1.56*j]);
    line({x:pt.x-5,y:pt.y-3},pt,'#ffd989aa',1.4);line({x:pt.x-5,y:pt.y+3},pt,'#ffd989aa',1.4)
   }
  }
  line(E,L,'#87e4fa',1.6,[3,4]);g.restore()
 }
 if(S&&wide>.35){
  g.save();g.globalAlpha=smooth((wide-.35)/.42);
  glow(S.x,S.y,S.r*2.8,['#ffba45','#ff853969','#ff672100']);
  disc(S.x,S.y,S.r,'#ffad41');glow(S.x,S.y,S.r,['#fffdee','#fff5bb','#ffdf68','#ff9c32']);g.restore()
 }
 if(E&&E.r<max(W,H)*3){
  glow(E.x,E.y,E.r*1.33,['#0000','#0000','#4cbaff67','#4cbaff00']);
  earth(g,E.x,E.y,E.r,right,up,forward,0,yaw+':'+tilt)
 }
 if(L){
  g.save();g.globalAlpha=fraction*(1-p)*.54;glow(L.x,L.y,L.r*1.66,['#d3dcffbb','#d0e4ff4d','#a5caff00']);g.restore();
  moon(g,L.x,L.y,L.r,right,up,forward,theta,phase+':'+flight)
 }
 if(annotations&&E&&L&&S){
  g.save();g.globalAlpha=annotations;
  const eye=project(M);disc(eye.x,eye.y,4.5,'#71edff');disc(eye.x,eye.y,2,'#10223a');
  label('Sun',S.x,S.y+S.r+17,'#ffdf91');
  label('Earth',E.x,E.y+E.r+17);
  label('Moon',L.x,L.y+(L.y<E.y?1:-1)*(L.r+17));
  if(areaW>330&&areaH>258)label('Sunlight →',S.x+unit*.9,Y-areaH*.31,'#ffdc92');
  g.restore()
 }
 if(flight<.43){
  g.save();g.globalAlpha=1-smooth(flight/.43);
  g.drawImage(skyline,0,smooth(flight/.43)*areaH*.78,W,H);g.restore()
 }
 mini.clearRect(0,0,104,104);little(mini,52,52,51,groundRight,groundUp,M,theta,String(phase))
}

function stop(){
 guided=false;$('tour').textContent='3 min tour';
 playing=false;$('play').textContent='▶ Play'
}
function navigate(n){
 stop();goal=max(0,min(8,n));
 if(reduced)phase=goal;
 dirty=true
}
function save(){
 const n=round(goal)%8;
 try{history.replaceState(null,'','#phase-'+n)}catch{}
}
function update(){
 const n=round(phase)%8,lit=round((1-cos(phase*PI/4))*50);
 if(n!==oldIndex){
  oldIndex=n;$('phase').textContent=phases[n][0];$('explain').textContent=phases[n][1];
  document.querySelectorAll('#names button').forEach(b=>b.classList.toggle('current',+b.dataset.n===round(phase)))
 }
 const d=(phase*29.53/8).toFixed(1);
 $('fraction').textContent=lit+'% lit from Earth';
 $('age').textContent='Day '+d+' of 29.5';
 $('place').textContent=flight===0?'View from Earth':flight===1?'Space  ·  Follow the light':destination?'Leaving Earth':'Returning to Earth';
 bar.value=goal;bar.setAttribute('aria-valuetext',phases[n][0]+', '+lit+'% lit from Earth');
 $('ticks').style.setProperty('--pct',100*goal/8+'%');
 [...$('ticks').children].forEach((tick,i)=>tick.classList.toggle('past',goal>=i));
 $('fly').textContent=destination?'↓ Back to Earth':'↑ Fly to space'
}
$('ticks').innerHTML=Array.from({length:9},(_,i)=>'<i style="left:'+i*12.5+'%"></i>').join('');
$('names').innerHTML=['New','First quarter','Full','Last quarter','New'].map((v,i)=>'<button data-n="'+2*i+'">'+v+'</button>').join('');
$('tour').onclick=()=>{
 if(guided){stop();save();return}
 stop();elapsed=0;guided=true;playing=true;$('tour').textContent='End tour';$('play').textContent='Ⅱ Pause'
};
$('play').onclick=()=>{
 if(guided){playing=!playing;$('play').textContent=playing?'Ⅱ Pause':'▶ Play';return}
 if(playing){stop();save();return}
 if(goal>=8)phase=goal=0;
 playing=true;$('play').textContent='Ⅱ Pause'
};
$('speed').onclick=()=>{speed=speed===1?2:speed===2?.5:1;$('speed').textContent=speed+'×'};
$('fly').onclick=()=>{
 stop();phase=goal;destination=1-destination;
 if(reduced)flight=destination;
 dirty=true
};
bar.oninput=()=>navigate(+bar.value);
bar.onchange=save;
bar.onkeydown=e=>{
 const v={ArrowRight:.04,ArrowLeft:-.04,ArrowUp:.04,ArrowDown:-.04,Home:-8,End:8,PageUp:1,PageDown:-1}[e.key];
 if(v){e.preventDefault();navigate(goal+v);save()}
};
let drag;
canvas.onpointerdown=e=>{
 if(!e.isPrimary)return;
 stop();canvas.setPointerCapture(e.pointerId);drag=[e.clientX,goal]
};
canvas.onpointermove=e=>{
 if(drag&&e.isPrimary)navigate(drag[1]+(e.clientX-drag[0])*8/areaW)
};
canvas.onlostpointercapture=()=>{drag=null;save()};
function panel(title,html){
 stop();$('content').innerHTML='<h2 id="heading">'+title+'</h2>'+html;dialog.showModal();dialog.scrollTop=0
}
$('why').onclick=()=>panel('One Moon, two views',
 '<p>The Moon is a ball of rock. The Sun lights half of it, just as a flashlight lights one side of a ball. We see the sunlight that bounces back to us.</p>'+
 '<p>Fly to space. Yellow arrows trace sunlight. The blue dot is the observer, and the dotted blue line shows where they look. Watch the little Moon by the slider. It always shows their view.</p>'+
 '<p><b>Is Earth blocking the light?</b> Usually the Moon passes above or below Earth’s shadow because its orbit tilts. A lunar eclipse happens when it does pass through that shadow.</p>'+
 '<button data-n="2">Try first quarter <span>50% lit →</span></button>');
$('guide').onclick=()=>panel('Moon explorer',
 '<a href="../science/transcript.html#moon">Transcript ↗</a><p>The 3 min tour visits each phase from Earth and space. You can also drag the sky or move the slider. Choose a phase, then fly between views. During a flight the phase stays still. Tap the flight button again to turn around.</p>'+
 phases.map(([title],i)=>'<button data-n="'+i+'">'+title+' <span>Day '+(i*29.53/8).toFixed(1)+'</span></button>').join('')+
 '<h3>Try a prediction</h3><p>From space, move the Moon to the side opposite the Sun. How much of its bright half will you see from Earth? Fly down to check.</p>'+
 '<h3>About this model</h3><p>A phase cycle averages 29.53 days. Earth also moves around the Sun, so this takes a little longer than one trip around Earth relative to the stars.</p>'+
 '<p>Sizes and distances are exaggerated. The Sun icon shows the direction of parallel light. The orbit is flattened and eclipses are omitted. The mountain scene follows the Moon with north up, like a telescope. Sky brightness and viewing position are illustrative. The dark side is brightened so you can trace the circle. A real new Moon is usually invisible.</p>'+
 '<a href="https://science.nasa.gov/svs/lunar-near-and-far-side-phases/" target="_blank" rel="noopener">NASA · Moon phases ↗</a>'+
 '<a href="https://science.nasa.gov/moon/eclipses/" target="_blank" rel="noopener">NASA · Eclipses ↗</a>'+
 '<a href="https://science.nasa.gov/moon/top-moon-questions/" target="_blank" rel="noopener">NASA · The lunar month ↗</a>'+
 '<a href="https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets" target="_blank" rel="noopener">Earth and Moon textures · Three.js ↗</a>');
document.onclick=e=>{
 const b=e.target.closest('[data-n]');if(!b)return;
 if(dialog.open)dialog.close();navigate(+b.dataset.n);save()
};
const narration=createNarrator('moon',$('voice'),()=>0,stop,(i,f)=>{
 const local=f*23;
 phase=goal=i+smooth((local-18)/5);
 destination=+(local>=5&&local<14);
 flight=reduced?destination:clamp((local-5)/3)-clamp((local-14)/3);
 dirty=true
});
function loop(now){
 requestAnimationFrame(loop);
 const dt=previous?min(.11,(now-previous)/1000):0;previous=now;
 if(dialog.open)return;
 if(guided){
  if(!playing)return;
  elapsed=min(184,elapsed+dt*speed);
  const i=min(7,floor(elapsed/23)),local=elapsed-23*i;
  phase=goal=i+smooth((local-18)/5);
  destination=+(local>=5&&local<14);
  flight=reduced?destination:clamp((local-5)/3)-clamp((local-14)/3);
  dirty=true;
  if(elapsed>=184){stop();save()}
 }else if(playing){phase=goal=(goal+dt*speed*.31)%8;dirty=true}
 else if(phase!==goal){phase=Math.abs(goal-phase)<.0001?goal:mix(phase,goal,-Math.expm1(-dt/.049));dirty=true}
 if(!guided&&!narration.active&&flight!==destination){
  flight=clamp(flight+(destination?1:-1)*dt/2.8);dirty=true
 }
 if(dirty){update();render();dirty=false}
}
update();resize();requestAnimationFrame(loop);
})();

