(()=>{
const c=$('space'),g=c.getContext('2d'),pi=Math.PI,tau=pi*2,{sin,cos,sqrt,abs,floor}=Math;
let seed=12345;
const rand=()=> (seed=seed*16807%2147483647)/2147483647,cl=x=>Math.max(0,Math.min(x,1)),mix=(a,b,f)=>a+(b-a)*f;
function ease(x){x=cl(x);return x*x*(3-2*x)}
function surface(w,h=w){const a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d')}
function glow(x,y,r,col,ctx=g){
 const grad=ctx.createRadialGradient(x,y,0,x,y,r);
 col.forEach((v,i)=>grad.addColorStop(i/(col.length-1),v));ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2)
}
const sprites=['#634fff','#15ccff','#ec639d','#ff7231','#ffc878','#f9faff'].map(v=>{
 const s=surface(96);glow(48,48,48,[v+'57',v+'2a',v+'0e',v+'00'],s);return s.canvas
});
function mist(x,y,r,i){g.drawImage(sprites[i],x-r,y-r,r*2,r*2)}
const dust=Array.from({length:3600},(_,i)=>[rand()**.75,rand()*tau,(rand()+rand()+rand()-1.5),rand(),i%5]);
let w,h,x,y,r,sky,spin=0,pitch=0,clock=0,drag;
const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Reserve a stable camera viewport across all caption lengths.
let reserve=0;
function measure(){
 const story=$('story'),box=story.cloneNode(true);
 box.removeAttribute('aria-live');
 box.style.cssText='position:absolute;visibility:hidden;inset:0 0 auto;width:'+story.offsetWidth+'px';
 const [when,title,copy]=box.children;
 story.after(box);reserve=0;
 stops.forEach(([ageValue,name,text],i)=>{
  when.textContent=(losses.includes(i)?'Mass extinction':'Stop '+(i+1)+' / 19')+' · '+age(ageValue);
  title.textContent=name;copy.textContent=text;
  reserve=Math.max(reserve,box.offsetHeight)
 });
 box.remove();
}
window.addEventListener('resize',measure);
document.fonts.ready.then(measure);
measure();
function layout(){
 const rect=c.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);
 if(rect.width!==w||rect.height!==h){
 w=rect.width;h=rect.height;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);
 sky=surface(c.width,c.height);sky.scale(d,d);sky.fillStyle='#030715';sky.fillRect(0,0,w,h);
 glow(.68*w,.44*h,.65*w,['#182956','#101932','#03071500'],sky);
 for(let i=0;i<w*h/490;i++){
 const a=rand()*w,b=rand()*h;sky.globalAlpha=.15+rand()*.75;sky.fillStyle='#e1f2ff';
 if(i%29===0)glow(a,b,6,['#e2faff','#539afa44','#3488e000'],sky);
 sky.fillRect(a,b,i%29?1:2,i%29?1:2)
 }}
 const small=matchMedia('(max-width:760px),(orientation:portrait)').matches&&!matchMedia('(max-height:590px) and (orientation:landscape)').matches;
 const top=small?$('story').getBoundingClientRect().top+reserve:document.querySelector('header').getBoundingClientRect().bottom;
 const bottom=document.querySelector(small?'.extras':'footer').getBoundingClientRect().top;
 x=w*(small?.5:.685);y=(top+bottom)/2;r=Math.max(25,Math.min(w*(small?.33:.194),(bottom-top)*.39))
}
function turn(dx,dy){spin+=dx;pitch=Math.max(-1,Math.min(1,pitch+dy))}
c.onpointerdown=e=>{drag=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(drag){turn((e.clientX-drag[0])/r,(e.clientY-drag[1])/r);drag=[e.clientX,e.clientY]}};
c.onlostpointercapture=()=>drag=null;
c.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();turn(({ArrowLeft:-.2,ArrowRight:.2})[e.key]||0,({ArrowUp:-.2,ArrowDown:.2})[e.key]||0)}};
function ball(a,b,size,color){
 if(size<=0)return;
 const grad=g.createRadialGradient(a-.34*size,b-.4*size,0,a,b,size);
 grad.addColorStop(0,'#fff2ca');grad.addColorStop(.46,color);grad.addColorStop(1,'#230f16');
 g.fillStyle=grad;g.beginPath();g.arc(a,b,size,0,tau);g.fill()
}
function disk(){
 const flat=ease(t/2.3),tilt=.43+pitch,sz=r*1.37,form=ease(t-3),zoom=ease(t-4);
 function proj(rad,a,z=0){
 const u=rad*cos(a),v=rad*sin(a),depth=v*cos(tilt)-z*sin(tilt),k=sz/(1-depth*.23);
 return [u*k,(v*sin(tilt)+z*cos(tilt))*k,k]
 }
 const orbit=i=>proj(.245+i*.106,spin+i*2.39+(.14*clock+t)*3/(i+1));
 let [ex,ey]=orbit(2);
 g.save();g.translate(x-ex*zoom,y-ey*zoom);
 g.globalCompositeOperation='lighter';
 const opacity=(1-.93*form)*(1-zoom);
 for(const [rad,a,z,f,i] of dust){
 const angle=a*.65*(1-flat)+flat*a+spin+(.056*clock+2.8*t)/(.55+rad)+i*1.26+rad*3;
 const [u,v,k]=proj(rad*(1.03-.12*flat),angle,z*(.92-.88*flat));
 const warm=ease((t-.95-f*.8)*3);
 g.globalAlpha=opacity*(.04+.21*f)*(.24+.65*flat);
 if(f>.5){
  const alpha=g.globalAlpha,size=k*(.065+.082*(1-flat));
  if(warm<1){g.globalAlpha=alpha*(1-warm);mist(u,v,size,rad<.39?4:i%3)}
  if(warm>0){g.globalAlpha=alpha*warm;mist(u,v,size,i%2+3)}
 }
 g.globalAlpha=opacity*(.12+f*.85);
 g.fillStyle=i%2?'#ffe9c9':'#cff4ff';g.fillRect(u,v,.45+f*1.1,.45+f*1.1)
 }
 g.globalAlpha=1-zoom;
 const sun=sz*(.148*ease((t-.5)/2.6));
 if(t>.5){mist(0,0,sun*4,3);mist(0,0,sun*2,4);
 glow(0,0,sun*1.1,['#ffffed','#fff7ad','#ffca4a','#ff8a18','#ff520000'])}
 g.globalCompositeOperation='source-over';
 if(form>0) ['#bd9984','#f1ac50','#ff632c','#bf5239','#e2aa77','#fee0a3','#70ffff','#497ffa'].forEach((color,i)=>{
 g.globalAlpha=form*(1-zoom);g.beginPath();
 for(let j=0;j<=100;j++){let [u,v]=proj(.245+i*.106,j*tau/100);g.lineTo(u,v)}
 g.strokeStyle=i===2?'#90efd9':'#ffffff43';g.stroke();
 const [a,b,k]=orbit(i),s=k*[.014,.023,.027,.018,.061,.049,.032,.029][i]*form;
 if(i===5){g.beginPath();g.ellipse(a,b,s*1.65,s*.45,-.28,0,tau);g.strokeStyle='#ffdfad';g.stroke()}
 if(i!==2)ball(a,b,s,color)
 });
 g.restore();return [x+ex*(1-zoom),y+ey*(1-zoom),mix(orbit(2)[2]*.027*form,r,zoom)]
}
// Equirectangular surfaces. Generate low-frequency relief once, then drift the land masses.
const W=1024,H=W/2,N=W*H,noise=new Float32Array(N);
for(let scale=8;scale<=512;scale*=2){
 const field=Float32Array.from({length:scale*scale},()=>rand()-.5);
 for(let j=0;j<H;j++){
 const b=j*scale/W,v=floor(b)*scale;
 for(let i=0;i<W;i++){
 const a=i*scale/W,l=floor(a),m=(l+1)%scale;
 noise[j*W+i]+=mix(mix(field[v+l],field[v+m],a-l),mix(field[v+scale+l],field[v+scale+m],a-l),b%1)*(8/scale)**.58
 }}
}
const maps={},buf=surface(W,H);
function load(file,key){let im=new Image();im.onload=()=>{buf.clearRect(0,0,W,H);buf.drawImage(im,0,0,W,H);maps[key]=buf.getImageData(0,0,W,H).data};im.src=file}
load('earth.jpg',18);load('cloud.png','cloud');load('moon.jpg','moon');
buf.strokeStyle='#ffdd75';buf.lineWidth=1.65;
for(const line of boundaries){buf.beginPath();let prev=500;for(const [lon,lat] of line){
 buf[abs(lon-prev)>180?'moveTo':'lineTo']((lon+180)*W/360,(90-lat)*H/180);prev=lon
}buf.stroke()}
const edges=buf.getImageData(0,0,W,H).data;
// Move overlapping blocks in map coordinates, then shade the new coastline.
// Reuse a half-resolution working grid instead of allocating maps during a drag.
const land=new Float32Array(N/4),surfaceMap=new Uint8ClampedArray(N);
const blocks=[[-26,-101,36,36,25],[-16,-60,-16,19,30],[13,13,-3,23,32],
 [27,75,46,54,24],[42,132,-33,20,14],[0,0,-81,165,16],[29,77,-19,10,14]];
let painted=-1;
function terrain(time){
 const epoch=Math.max(5,time);
 if(epoch===painted)return surfaceMap;
 painted=epoch;
 const d=ease((epoch-14)/4),old=Math.max(14-epoch,0);
 land.fill(0);
 blocks.forEach(([from,to,b,u,v],i)=>{
  const a=mix(from,to,d)+old*18*sin(2*i+old*.16);
  b+=30*ease(old*.19)*cos(i*2+old*.3)+(i===6?40*d:0);
  const left=floor((180+a-u*1.4)*512/360),right=(180+a+u*1.4)*512/360;
  for(let row=Math.max(0,floor((90-b-v*1.4)*256/180));row<Math.min(256,(90-b+v*1.4)*256/180);row++){
   const dy=(90-row*180/256-b)/v;
   for(let col=left;col<right;col++){
    const dx=(col*360/512-180-a)/u,k=row*512+(col&511);
    land[k]=Math.max(land[k],1.65-dx*dx-dy*dy)
   }
  }
 });
 const peak=n=>ease(1-abs(epoch-n));
 const freeze=.91-1.08*peak(10)-.38*peak(12),green=ease(epoch-12)*(1-peak(14));
 const vents=ease(epoch-13)*ease(16-epoch),bloom=peak(8)+peak(13);
 const water=epoch-6,threshold=1.28-.55*ease((epoch-8)/3);
 const cooling=.31*cl(6-epoch),poison=peak(13);
 for(let i=0;i<land.length;i++){
  const idx=(i>>9)*2048+(i&511)*2;
  const f=noise[idx],q=noise[(idx*7)%N],p=i*4,lat=abs((i>>9)/128-1);
  const z=land[i]+f*.93+q*.24-threshold;
  const sea=ease(water*1.6-.22-.32*z-.23*f);
  const heat=cl((.14-abs(f+.14*q))*8+cooling+.24*q);
  let a=65+210*heat,b=20+165*heat*heat*heat,c=22+32*heat;
  if(sea>0){
   const coast=cl(1+z*3),dry=ease(z*16+.5);
   const lava=vents*ease((.065-abs(q))*30)*ease((f-.18)*12);
   const ice=ease((lat+f*.19-freeze)*12+.5);
   const red=mix(8+coast*40,mix(156-green*93+f*80+q*32,255,lava),dry);
   const gr=mix(49+35*f+coast*112+bloom*38,mix(96+green*15+f*62,77,lava),dry);
   const bl=mix(108+54*f+coast*84-poison*37,mix(52+q*42,9,lava),dry);
   a=mix(a,mix(red,180+f*90,ice),sea);
   b=mix(b,mix(gr,218+f*55,ice),sea);
   c=mix(c,mix(bl,245+f*32,ice),sea)
  }
  surfaceMap[p]=a;surfaceMap[p+1]=b;surfaceMap[p+2]=c
 }
 return surfaceMap
}
// Orthographic sphere projection. Sample the map at each visible surface normal.
function sphere(D){
 const ctx=surface(D),frame=ctx.createImageData(D,D),pixels=frame.data,points=[];
 for(let j=0;j<D;j++)for(let i=0;i<D;i++){
 const a=(i+.5)*2/D-1,b=(j+.5)*2/D-1,z=sqrt(1-a*a-b*b);
 if(z>0)points.push((j*D+i)*4,a,b,z,.15+cl(-.54*a-.46*b+.71*z)*.99,(1-z)**3)
 }
 const data=new Float32Array(points);
 let old,uv=new Float32Array(D*D),lastView='';
 return (cx,cy,size,A,B,f,angle,tilt,isMoon=false,event=null)=>{
 const viewKey=[angle,tilt,t,isMoon,showPlates,!!maps[18],!!maps.cloud,floor(clock*1.7)].join('/');
 if(viewKey===lastView){g.drawImage(ctx.canvas,cx-size,cy-size,size*2,size*2);return}
 lastView=viewKey;
 const ct=cos(tilt),st=sin(tilt),offset=angle*W/tau,air=isMoon?0:ease(datedPosition(t)-6),edge=!isMoon&&showPlates?ease(2*t-35):0;
 const clouds=maps.cloud,cloudOffset=floor(clock*1.7),amount=isMoon?0:.32*air+.43*f;
 const q=event?.age||0,giant=event?.giant,fade=event?.fade||0;
 const wave=2*sin(1.56*cl(q*1.77)),shockStrength=ease(q*32)*ease(1-q/.56),initialHeat=ease(q*30)*fade;
 const low=A===surfaceMap,red=mix(255,66,air),green=mix(70,151,air),blue=mix(9,255,air);
 for(let i=0;i<data.length;i+=6){
 const p=data[i],a=data[i+1],b=data[i+2],z=data[i+3],rim=data[i+5];
 if(tilt!==old){
 const u=W*(.5+Math.atan2(a,z*ct+b*st)/tau),v=Math.min(H-1,floor(H*(.5+Math.asin(Math.max(-1,Math.min(1,b*ct-z*st)))/pi)));
 uv[p>>2]=v*W+Math.min(W-.05,u)
 }
 const k=uv[p>>2],row=floor(k/W),lon=k-row*W-offset,ix=floor(lon),fx=lon-ix;
 const j=(row*W+(ix&1023))*4,j2=(row*W+((ix+1)&1023))*4;
 const left=low?((row>>1)*512+((ix>>1)&511))*4:j;
 const right=low?((row>>1)*512+(((ix>>1)+1)&511))*4:j2;
 const frac=low?((ix&1)+fx)*.5:fx;
 const light=isMoon?data[i+4]:mix(.54+.59*data[i+4],data[i+4],air);
 const cloud=clouds&&amount?clouds[(row*W+((ix+cloudOffset)&1023))*4+3]*amount/255:0;
 // Chord distance across the sphere keeps the shock front on the curved surface.
 let heat=0,veil=0,shock=0;
 if(q>0){
  const distance=sqrt(Math.max(0,2-2*(a*event.x+b*event.y+z*event.z)));
  const rough=noise[j>>2];
  const behind=wave-distance+.032*rough;
  shock=ease(1-abs(behind)/.058)*shockStrength;
  heat=ease((behind+.06)*12)*initialHeat;
  if(giant)heat*=cl(1.13-distance*.46+rough*.55-q*.41);
  else{
   heat*=ease(1-distance/.35)*ease(1-q/.48);
   veil=ease((q*4.6-distance+rough*.36)*1.42)*fade*cl(.79+.26*rough)
  }
 }
 const line=edge*mix(edges[j+3],edges[j2+3],fx)/255;
 for(let l=0;l<3;l++){
 let color=mix(A[left+l],A[right+l],frac);
 if(low&&f>0)color=mix(color,mix(B[j+l],B[j2+l],fx),f);
 let val=mix(color,255,cloud)*light+rim*(isMoon?24:l===0?red:l===1?green:blue);
 if(heat||veil||shock){
  val=mix(val,l===0?255:l===1?93+110*heat:18+65*heat,heat);
  val+=shock*(event.giant?(l===0?160:l===1?80:23):72);
  val=mix(val,l===0?72*light:l===1?63*light:61*light,veil)
 }
 pixels[p+l]=mix(val,l===0?255:l===1?225:98,line)
 }
 pixels[p+3]=255
 }
 old=tilt;ctx.putImageData(frame,0,0);g.drawImage(ctx.canvas,cx-size,cy-size,size*2,size*2)
 }
}
const earth=sphere(Math.min(360,Math.max(240,Math.round(innerWidth*.72)))),moon=sphere(80);
// All collision phases depend on timeline time, including the debris orbits.
// Local coordinates are in Earth radii. The camera follows the impact site.
const fragments=Array.from({length:640},()=>[rand(),rand(),rand(),rand(),rand()]);
const plumeSprites=['#fff5cd','#ff932e','#9d705c','#554b49','#e1c8a5'].map(color=>{
 const ctx=surface(96),image=ctx.createImageData(96,96);
 for(let j=0;j<96;j++)for(let i=0;i<96;i++){
  const p=4*(j*96+i),d=Math.hypot(i-48,j-48)/48;
  const n=noise[(j*3+85)*W+i*3+135]+.35*noise[j*5*W+i*5];
  for(let l=0;l<3;l++)image.data[p+l]=parseInt(color.slice(1+l*2,3+l*2),16)*(.94+.24*n);
  image.data[p+3]=255*ease(1-d+.28*n)*ease((1-d)*4)
 }
 ctx.putImageData(image,0,0);return ctx.canvas
});
function puff(u,v,r,color,alpha){
 if(r<=0||alpha<=0)return;
 g.globalAlpha=cl(alpha);g.drawImage(plumeSprites[color],u-r,v-r,2*r,2*r)
}
function eventAt(time){
 const giant=time<10,dt=time-(giant?5.61:16.955);
 if(dt<-.56||dt>(giant?.84:.78))return null;
 const x=giant?-.81:-.56,y=giant?-.55:-.36;
 return {giant,dt,x,y,z:sqrt(1-x*x-y*y),age:Math.max(0,dt),fade:ease(((giant?.84:.78)-dt)/.28)}
}
// A textured, partly molten protoplanet. The smaller asteroid is irregular.
const impactor=surface(192),rock=surface(96);
for(const ctx of [impactor,rock]){
 const D=ctx.canvas.width,im=ctx.createImageData(D,D),big=D===192;
 for(let j=0;j<D;j++)for(let i=0;i<D;i++){
  const x=2*i/D-1,y=2*j/D-1,n=noise[j*2*W+i*2],q=noise[(j*5*W+i*7)%N];
  const rr=x*x+y*y,rad=big?1:.73+.22*n+.09*sin(5*Math.atan2(y,x));
  if(rr>rad)continue;
  const z=sqrt(rad-rr),light=cl(.29+.65*z-.5*x-.42*y+n*.5+q*.45);
  const hot=big?cl((.075-abs(n+.08*q))*14)+.38*(1-z)**3:0;
  const p=4*(j*D+i);
  im.data[p]=light*152+hot*234;im.data[p+1]=light*103+hot*81;
  im.data[p+2]=light*83+hot*15;im.data[p+3]=255
 }
 ctx.putImageData(im,0,0)
}
function approach(e){
 const {x,y,dt,giant}=e;
 if(dt>(giant?.16:.018))return;
 const radius=giant?.46:.039,run=dt*(giant?3.7:2.45);
 const u=x*(1+radius)+run,v=y*(1+radius)+run*(giant?.34:.86);
 const visible=ease((dt+.56)/.19)*ease(1-Math.max(0,dt)/(giant?.16:.018));
 g.save();g.translate(u,v);
 if(!giant){
  const burn=ease((dt+.19)/.18);
  g.globalCompositeOperation='lighter';
  for(let i=1;i<30;i++){
   const d=i*.013; puff(-d,-.86*d,.065*(1-i/32),1,burn*visible*.48)
  }
  g.globalCompositeOperation='source-over'
 }
 g.rotate(dt*1.6);g.globalAlpha=visible;
 g.drawImage((giant?impactor:rock).canvas,-radius,-radius,2*radius,2*radius);
 g.restore()
}
// Split the orbit at the limb so Earth hides the far side of the disk.
function orbitalDebris(e,front,ma){
 const {age:q,fade}=e;
 if(q<=0)return;
 const spread=ease(q/.49),gather=ease((q-.36)/.47),opacity=ease(q*11)*fade;
 g.save();g.globalCompositeOperation='lighter';
 for(const [i,j,k,l,m] of fragments){
  const phase=3.72+q*(4+10*i)+.21*(j-.5);
  const rad=1.31+.26*k+.09*cos(phase*2),depth=sin(phase);
  const collecting=gather*(.78+.22*l);
  const z=mix(mix(e.z,depth,spread),sin(ma),collecting);
  if((z>=0)!==front)continue;
  const u=mix(mix(e.x,rad*cos(phase),spread)+q*3.2*i*(1-spread),1.34*cos(ma),collecting);
  const v=mix(mix(e.y,rad*.43*depth,spread)-q*(1.3+3*j)*(1-spread)+(l-.5)*.25*ease(q*8),.59*sin(ma),collecting);
  const size=.003+.011*m**4;
  if(m>.49)puff(u,v,size*7,1,.22*opacity);
  g.globalAlpha=opacity*(.38+.58*k);g.fillStyle=l>.65?'#ffdf8d':'#ec6022';
  g.fillRect(u-size/2,v-size/2,size,size)
 }
 g.restore()
}
function eruption(e){
 const {x,y,age:q,giant,fade}=e;
 if(!q)return;
 const size=giant?1:.42,flash=ease(q*41)*ease(1-q/(giant?.32:.21));
 g.save();g.translate(x,y);
 // Ballistic curtains expand away from contact, then bend back under gravity.
 g.globalCompositeOperation='lighter';
 for(let i=0;i<240;i++){
  const [a,b,c,d,h]=fragments[i],p=(q-.055*h)/(.23+.29*d);
  if(p<=0||p>=1)continue;
  const speed=size*(.3+.97*c),side=(a-.5)*2.6,up=.38+b*.9;
  const dx=giant?.93:-.62,dy=giant?-.44:-.78;
  const X=speed*(dx*up-dy*side),Y=speed*(dy*up+dx*side);
  const u=X*p-x*speed*p*p*.89,v=Y*p-y*speed*p*p*.89;
  g.globalAlpha=ease(p*12)*ease((1-p)*2)*.83;
  g.lineWidth=.002+.005*h**3;g.strokeStyle=d>.43?'#ffb946':'#fff7cb';
  g.beginPath();g.moveTo(u,v);g.lineTo(u-(X-2*x*speed*p)*.032,v-(Y-2*y*speed*p)*.032);g.stroke()
 }
 // Hot vapor cools into a turbulent, sunlit cloud.
 g.globalCompositeOperation='source-over';
 for(let i=0;i<105;i++){
  const [a,b,c,d,h]=fragments[i],p=cl((q-h*.052)/.49);
  const rise=(1-(1-p)**2)*(.19+.68*b);
  const u=(giant?.54:-.57)*rise+(a-.5)*(.2+.83*p);
  const v=-(giant?.88:.65)*rise+(d-.5)*(.16+.59*p);
  const radius=((.08+.24*c)*ease(p*9)+.23*p)*(giant?1:.71);
  const alpha=ease(p*11)*ease(1-p)*.58;
  puff(u,v,radius,giant?1:d>.69?4:d>.36?2:3,alpha);
  puff(u,v,radius*.89,c>.74?0:1,alpha*ease(1-p*2.6))
 }
 g.globalCompositeOperation='lighter';g.globalAlpha=flash*fade;
 glow(0,0,size*(.28+q*4),['#ffffef','#ffcd75','#ff58058c','#ff320000']);
 glow(0,0,size*(.12+q*2),['#ffffff','#fff7bd','#ff9c1800']);
 g.restore()
}

function worlds([a,b,s]){
 const event=eventAt(t);
 const focus=event?ease((event.dt+.56)*3)*event.fade:0;
 const giant=event?.giant;
 const view=spin+clock*.016+.37*cos(t*.72)+.42;
 const delta=(giant?.21:.89)-view;
 const angle=focus===1?(giant?.21:.89):view+Math.atan2(sin(delta),cos(delta))*focus;
 // Pull back to keep the incoming world and its debris in frame.
 const original=s;
 s*=1-(giant?.22:.08)*focus;
 a+=original*(giant?.08:.035)*focus;b+=original*.055*focus;
 function local(draw){g.save();g.translate(a,b);g.scale(s,s);draw();g.restore()}

 const surfaceTime=datedPosition(t);
 const f=maps[18]?ease((surfaceTime-17)*1.05):0,A=f===1?maps[18]:terrain(surfaceTime),B=maps[18]||A;
 const orbit=clock*.16+spin+1.3*(t-6);
 const alignment=t<10?-.55+(t-6)*1.5:2.85+(t-17)*.45;
 const lock=t<10?ease((t-5.3)*3)*ease((7.5-t)*.9):focus;
 const ma=orbit+Math.atan2(sin(alignment-orbit),cos(alignment-orbit))*lock,mx=a+s*1.34*cos(ma),my=b+s*.59*sin(ma),ms=s*.16*ease((t-5.98)*2.35);
 function satellite(){if(ms&&maps.moon)moon(mx,my,ms,maps.moon,maps.moon,0,ma,0,true)}
 if(giant)local(()=>orbitalDebris(event,false,ma));
 if(sin(ma)<0)satellite();
 const blue=ease(datedPosition(t)-6);
 g.save();g.globalAlpha=1-blue;glow(a,b,s*1.28,['#0000','#0000','#ff6b2166','#0000']);
 g.globalAlpha=blue;glow(a,b,s*1.28,['#0000','#0000','#368aff66','#0000']);g.restore();
 earth(a,b,s,A,B,f,angle,pitch*(1-focus),false,event);
 if(event)local(()=>{
  approach(event);
  if(giant)orbitalDebris(event,true,ma);
  eruption(event)
 });
 if(sin(ma)>=0)satellite()
}
let before=0;
document.addEventListener('visibilitychange',()=>{before=0});
function loop(now){
 requestAnimationFrame(loop);
 const dt=before?Math.min(.24,(now-before)/1000):0;before=now;
 if(playing){
  const pace=replayEnd?1.6:1;
  seek(Math.min(replayEnd||18,t+dt*rate/(7*pace)));
  if(replayEnd&&t>=replayEnd)pause()
 }
 else if(t!==target){
  // A short exponential filter fills the gaps between pointer samples.
  const gap=target-t;
  seek(quiet||abs(gap)<.00015?target:t+gap*(-Math.expm1(-dt/.052)))
 }
 if(!drag&&!dialog.open&&(!quiet||playing))clock+=dt;
 layout();g.drawImage(sky.canvas,0,0,w,h);
 const pos=t<5?disk():[x,y,r];
 if(t>3&&pos[2]>.01)worlds(pos)
}
requestAnimationFrame(loop);
})();
