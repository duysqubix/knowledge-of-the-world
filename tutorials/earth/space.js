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
 const top=small?$('story').getBoundingClientRect().bottom:document.querySelector('header').getBoundingClientRect().bottom;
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
 const col=(t<1.1+f*.8)?(rad<.39?4:i%3):i%2+3;
 g.globalAlpha=opacity*(.04+.21*f)*(.24+.65*flat);
 if(f>.5)mist(u,v,k*(.065+.082*(1-flat)),col);
 g.globalAlpha=opacity*(.12+f*.85);
 g.fillStyle=i%2?'#ffe9c9':'#cff4ff';g.fillRect(u,v,.45+f*1.1,.45+f*1.1)
 }
 g.globalAlpha=1-zoom;
 const sun=sz*(.008+.14*ease((t-.55)/2.55));
 if(t>.5){mist(0,0,sun*4,3);mist(0,0,sun*2,4);
 glow(0,0,sun*1.1,['#ffffed','#fff7ad','#ffca4a','#ff8a18','#ff520000'])}
 g.globalCompositeOperation='source-over';
 if(form>0) ['#bd9984','#f1ac50','#ff632c','#bf5239','#e2aa77','#fee0a3','#70ffff','#497ffa'].forEach((color,i)=>{
 g.globalAlpha=form*(1-zoom);g.beginPath();
 for(let j=0;j<=100;j++){let [u,v]=proj(.245+i*.106,j*tau/100);g.lineTo(u,v)}
 g.strokeStyle=i===2?'#90efd9':'#ffffff43';g.stroke();
 const [a,b,k]=orbit(i),s=k*[.014,.023,.027,.018,.061,.049,.032,.029][i]*form;
 if(i===5){g.beginPath();g.ellipse(a,b,s*1.65,s*.45,-.28,0,tau);g.strokeStyle='#ffdfad';g.stroke()}
 if(i!==2||t<=4)ball(a,b,s,color)
 });
 g.restore();return [x+ex*(1-zoom),y+ey*(1-zoom),mix(.037,1,zoom)*r]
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
function terrain(n){
 if(maps[n])return maps[n];
 const pixels=new Uint8ClampedArray(N*4),land=new Float32Array(N),d=cl((n-14)/4),old=Math.max(14-n,0);
 const regions=[[-26-75*d,36,36,25],[-16-44*d,-16,19,30],[13,-3,23,32],[27+48*d,46,54,24],[42+90*d,-33,20,14],[0,-81,165,16],[29+48*d,-19+40*d,10,14]];
 regions.forEach(([a,b,u,v],i)=>{
 a+=old*18*sin(2*i+old*.16);b+=Math.min(30,old*9)*cos(i*2+old*.3);
 for(let j=Math.max(0,floor((90-b-v*1.4)*H/180));j<Math.min(H,(90-b+v*1.4)*H/180);j++){
 const dy=((90-j*180/H)-b)/v;
 for(let l=floor((180+a-u*1.4)*W/360);l<(180+a+u*1.4)*W/360;l++){
 const dx=(l*360/W-180-a)/u,k=j*W+((l+W)%W);
 land[k]=Math.max(land[k],1.65-dx*dx-dy*dy)
 }}
 });
 for(let i=0;i<N;i++){
 const f=noise[i],q=noise[(i*7)%N],p=4*i,lat=abs(floor(i/W)/H*2-1),z=land[i]+f*.93+q*.24-(n<10?1.28:.73);
 let a,b,c;
 if(n<7){
 const heat=cl((.14-abs(f+.14*q))*8 + (n===5?.31:0)+.24*q);
 a=65+210*heat;b=20+165*heat**3;c=22+32*heat
 }else if(n===10||lat+f*.19>(n===12?.53:.91)){
 a=180+f*90;b=218+f*55;c=245+f*32
 }else if(z>0){
 const green=n>=13&&n!==14;
 a=(green?63:156)+f*80+q*32;b=(green?111:96)+f*62;c=52+q*42;
 if(n===14||n===15){if(abs(q)<.038&&f>.25){a=255;b=77;c=9}}
 }else{
 const coast=cl(1+z*3);
 a=8+coast*40;b=49+35*f+coast*112+(n===8||n===13?38:0);c=108+54*f+coast*84+(n===13?-37:0)
 }
 pixels[p]=a;pixels[p+1]=b;pixels[p+2]=c
 }
 return maps[n]=pixels
}

// Orthographic sphere projection. Sample the map at each visible surface normal.
function sphere(D){
 const ctx=surface(D),frame=ctx.createImageData(D,D),pixels=frame.data,points=[];
 for(let j=0;j<D;j++)for(let i=0;i<D;i++){
 const a=(i+.5)*2/D-1,b=(j+.5)*2/D-1,z=sqrt(1-a*a-b*b);
 if(z>0)points.push((j*D+i)*4,a,b,z,.15+cl(-.54*a-.46*b+.71*z)*.99,(1-z)**3)
 }
 const data=new Float32Array(points);
 let old,uv=new Int32Array(D*D);
 return (cx,cy,size,A,B,f,angle,tilt,isMoon=false)=>{
 const ct=cos(tilt),st=sin(tilt),offset=floor(angle*W/tau),air=isMoon?0:ease(t-6),edge=!isMoon&&showPlates?ease(2*t-35):0;
 const clouds=maps.cloud,cloudOffset=floor(clock*1.7),amount=.32*air+(t>=17?.43*f:0);
 for(let i=0;i<data.length;i+=6){
 const p=data[i],a=data[i+1],b=data[i+2],z=data[i+3],rim=data[i+5];
 if(tilt!==old){
 const u=floor(W*(.5+Math.atan2(a,z*ct+b*st)/tau))&1023,v=Math.min(H-1,floor(H*(.5+Math.asin(Math.max(-1,Math.min(1,b*ct-z*st)))/pi)));
 uv[p>>2]=v*W+u
 }
 const k=uv[p>>2],j=((k&~1023)+((k-offset)&1023))*4;
 const light=isMoon?data[i+4]:mix(.54+.59*data[i+4],data[i+4],air);
 const cloud=clouds&&amount?clouds[((k&~1023)+((k-offset+cloudOffset)&1023))*4+3]*amount/255:0;
 const line=edge*edges[j+3]/255;
 for(let l=0;l<3;l++){
 let val=mix(mix(A[j+l],B[j+l],f),255,cloud)*light;
 val+=rim*(isMoon?24:mix([255,70,9][l],[66,151,255][l],air));
 pixels[p+l]=mix(val,[255,225,98][l],line)
 }
 pixels[p+3]=255
 }
 old=tilt;ctx.putImageData(frame,0,0);g.drawImage(ctx.canvas,cx-size,cy-size,size*2,size*2)
 }
}
const earth=sphere(416),moon=sphere(96);
function worlds([a,b,s]){
 const n=Math.max(5,floor(t)),f=ease(t-n),A=terrain(n),B=terrain(Math.min(18,n+1));
 const ma=clock*.16+spin+1.3*(t-6),mx=a+s*1.34*cos(ma),my=b+s*.59*sin(ma),ms=s*.16*ease((t-5.62)*3);
 function satellite(){if(ms&&maps.moon)moon(mx,my,ms,maps.moon,maps.moon,0,ma,0,true)}
 if(sin(ma)<0)satellite();
 glow(a,b,s*1.28,['#0000','#0000',t<6.6?'#ff6b2166':'#368aff66','#0000']);
 earth(a,b,s,A,B,f,spin+clock*.016+.37*cos(t*.72)+.42,pitch);
 if(sin(ma)>=0)satellite();
 for(const impact of [5.62,17]){
 const dt=t-impact;
 if(abs(dt)>.55)continue;
 const u=a-s*(.43-Math.min(0,dt)*2.5),v=b-s*(.33-Math.min(0,dt)*2);
 g.save();g.globalAlpha=ease((.55-abs(dt))*4);
 if(dt<=0){
 for(let j=1;j<=18;j++)mist(u-s*j*.039,v-s*j*.031,s*.12*(1-j/20),3);
 ball(u,v,s*(impact===17?.055:.24),'#b36a45')
 }
 if(dt>-.09){
 g.globalCompositeOperation='lighter';const power=ease((dt+.09)*13)*ease((.55-dt)*2);
 g.globalAlpha*=power;mist(u,v,s*1.12,3);mist(u,v,s*.7,4);mist(u,v,s*.31,5);
 for(let j=0;j<140;j++){
 const d=s*(.08+Math.max(0,dt)*3)*dust[j][0];g.fillStyle='#ffc58c';g.fillRect(u+d*cos(j),v+d*sin(j),2,2)
 }}
 g.restore()
 }
}
let before=0;
function loop(now){
 requestAnimationFrame(loop);if(now-before<32)return;
 const dt=Math.min(.1,(now-before)/1000);before=now;
 if(playing)seek(t+dt*rate/7);
 if(!drag&&!dialog.open&&(!quiet||playing))clock+=dt;
 layout();g.drawImage(sky.canvas,0,0,w,h);
 const pos=t<5?disk():[x,y,r];
 if(t>4)worlds(pos)
}
requestAnimationFrame(loop);
})();
