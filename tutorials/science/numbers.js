// Numbers and size. Every position follows the playhead in both directions.
// Game figures are Minecraft: Java Edition defaults. One block is one meter, so the game
// world can be measured against real places. All drawings are original illustrations.
(()=>{
'use strict';
const group='Numbers and Size',{sin,cos,PI,floor,ceil,round,min,max,log10}=Math;
const mint='#90eed6',gold='#ffdb88',blue='#98d6ff',white='#f4f9ff',soft='#b8c9e0';
const BORDER=29999984,WALK=4.317,SPRINT=5.612,DAY=86400,EARTH=6378137;
const notice='Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.';
const hash=n=>{const x=sin(n*12.9898+78.233)*43758.5453;return x-floor(x)};
const cycle=n=>n-floor(n);
const rise=(t,a,b)=>ease((t-a)/(b-a));
const commas=n=>round(n).toLocaleString('en-US');
function grad(c,y,Y,...colors){
 const g=c.createLinearGradient(0,y,0,Y);
 colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g
}
function fade(c,k,fn){if(k<=0)return;c.save();c.globalAlpha*=clamp(k);fn();c.restore()}
function tag(c,x,y,text,color=white,size=23,align='center'){
 c.save();c.font='600 '+size+'px Inter,system-ui,sans-serif';
 const w=c.measureText(text).width+34;
 if(align!=='center')x+=align==='left'?w/2:-w/2;
 x=min(800-w/2-10,max(w/2+10,x));
 box(c,x-w/2,y-size*.86,w,size*1.72,15,'#061328e8','#c8eaff35',1);
 label(c,text,x,y,size,color);c.restore()
}
function duration(seconds){
 const say=(n,unit)=>n+' '+unit+(n===1?'':'s');
 if(seconds<.95)return 'under a second';
 if(seconds<59.5)return say(round(seconds),'second');
 const minutes=seconds/60;
 if(minutes<57.5)return say(minutes<20?round(minutes):5*round(minutes/5),'minute');
 const hours=minutes/60;
 if(hours<47.5)return say(round(hours),'hour');
 return say(round(hours/24),'day')
}
const about=time=>time==='under a second'?time:'about '+time;
function stars(c,t){
 for(let i=0;i<120;i++){
  const x=hash(i)*800,y=hash(i+300)*500;
  fade(c,.45+.35*sin(t*6+i),()=>circle(c,x,y,hash(i+600)**3*1.7+.4,'#cfe6ff'))
 }
}

// Plain colored cubes: front, top, side and an optional band of grass.
const PAL={
 grass:['#8a5b3d','#7cc95c','#6b442f','#5db044'],
 dirt:['#8a5b3d','#a26c49','#6b442f'],
 stone:['#8b939d','#a7afb8','#6d747e'],
 deep:['#4b5262','#5f6779','#3b4150'],
 bedrock:['#2f3239','#43474f','#23252b'],
 plank:['#c08f58','#d6ab72','#9a7043'],
 log:['#7a5533','#9c7a52','#5e4027'],
 leaf:['#3f9a4f','#55bb64','#2f7a3e'],
 rack:['#7d2f2f','#97443c','#5b2124'],
 row:['#7fe3cb','#b6fbea','#4fb59d'],
 row2:['#86c6ff','#bfe3ff','#5a98d0']
};
function cube(c,x,y,b,kind){
 const [front,top,side,band]=PAL[kind],d=b*.32,e=b*.26;
 poly(c,[[x,y],[x+d,y-e],[x+b+d,y-e],[x+b,y]],top);
 poly(c,[[x+b,y],[x+b+d,y-e],[x+b+d,y+b-e],[x+b,y+b]],side);
 c.fillStyle=front;c.fillRect(x,y,b,b);
 if(band){c.fillStyle=band;c.fillRect(x,y,b,b*.24)}
 if(b>7){c.lineWidth=max(.7,b*.025);c.strokeStyle='#0a142640';c.strokeRect(x,y,b,b)}
}
// A long box drawn like one stretched cube.
function slab(c,x,X,y,h,front,top,side){
 const d=h*.32,e=h*.26;
 poly(c,[[x,y-h],[x+d,y-h-e],[X+d,y-h-e],[X,y-h]],top);
 poly(c,[[X,y-h],[X+d,y-h-e],[X+d,y-e],[X,y]],side);
 c.fillStyle=front;c.fillRect(x,y-h,X-x,h)
}

// An explorer drawn for this lesson, seen from the side. Feet at (x,y). h is the height in pixels.
function miner(c,x,y,h,step=0){
 const u=h/33,swing=.55*sin(step);
 c.save();c.translate(x,y);c.scale(u,u);
 const limb=(px,py,angle,w,len,col,end)=>{
  c.save();c.translate(px,py);c.rotate(angle);box(c,-w/2,0,w,len,1.2,col);
  if(end)box(c,-w/2-.2,len-2.6,w+.4,2.6,1,end);c.restore()
 };
 limb(0,-15,-swing,4,15,'#25314f','#151b2b');
 limb(0,-25,swing*.8,3.4,11,'#c8722f','#e0ab84');
 box(c,-3.2,-26,6.4,12,1.6,'#ec8a3a');
 box(c,-3.2,-20.5,6.4,1.6,0,'#ffe36e');
 limb(0,-15,swing,4,15,'#2f3f63','#1c2438');
 box(c,-3.6,-33,7.2,7.4,1.6,'#f0bf96');
 box(c,1.4,-30.4,1.3,1.6,.3,'#1b2235');
 box(c,-4.3,-35,8.6,3.4,1.4,'#ffcf3a');
 box(c,2.6,-32.4,3.5,1.2,.5,'#e9b628');
 circle(c,3.4,-33.5,1.1,'#fff6c8');
 limb(0,-25,-swing*.8,3.4,11,'#ec8a3a','#f0bf96');
 c.restore()
}
// A child for comparison, drawn front-on. Feet at (x,y).
function kid(c,x,y,h){
 const u=h/100;c.save();c.translate(x,y);c.scale(u,u);
 box(c,-11,-48,9,46,4,'#3d4f7d');box(c,2,-48,9,46,4,'#3d4f7d');
 box(c,-13,-5,12,5,2.5,'#f4f9ff');box(c,1,-5,12,5,2.5,'#f4f9ff');
 box(c,-24,-80,9,33,4.5,'#5cc2aa');box(c,15,-80,9,33,4.5,'#5cc2aa');
 circle(c,-19.5,-46,4.5,'#c98f6b');circle(c,19.5,-46,4.5,'#c98f6b');
 box(c,-17,-82,34,38,10,'#6fd6bd');
 circle(c,0,-89,11,'#c98f6b');
 c.beginPath();c.arc(0,-90,11.6,PI*1.02,PI*1.98);c.fillStyle='#3b2a20';c.fill();
 circle(c,-4,-89,1.5,'#1b2235');circle(c,4,-89,1.5,'#1b2235');
 c.beginPath();c.arc(0,-86,4,.15*PI,.85*PI);c.strokeStyle='#7a3f2c';c.lineWidth=1.4;c.stroke();
 c.restore()
}
// A full-size school bus, 12 meters long and 3.2 meters tall. w is its length in pixels.
function bus(c,x,y,w){
 const u=w/120;c.save();c.translate(x,y);c.scale(u,u);
 box(c,0,-32,120,25,4,'#f5c330');
 for(let i=0;i<8;i++)box(c,8+i*11.4,-29,8.6,8.6,1.5,'#24395e');
 box(c,110,-29,8,11,1.5,'#24395e');
 box(c,0,-15,120,1.6,0,'#1d2433');box(c,0,-19.5,120,1.2,0,'#1d2433');
 box(c,-1,-10,4,3,1,'#1d2433');box(c,117,-10,4,3,1,'#1d2433');
 for(const wx of [22,96]){circle(c,wx,-6,6.2,'#1d2433');circle(c,wx,-6,2.6,'#9aa3b5')}
 c.restore()
}
// A soccer field 105 meters long and 68 meters wide, seen at an angle. w is its length in pixels.
// Far away, the depth can be drawn larger than scale so the field stays visible.
function field(c,x,y,w,depth=0){
 const m=w/105,k=max(m,depth/(68*.26)),at=(a,z)=>[x+a*m+z*k*.32,y-z*k*.26];
 for(let i=0;i<10;i++)poly(c,[at(i*10.5,0),at(i*10.5+10.5,0),at(i*10.5+10.5,68),at(i*10.5,68)],i%2?'#46b25a':'#54c468');
 if(w<30){poly(c,[at(0,0),at(105,0),at(105,68),at(0,68)],null,'#f4f9ffcc',1.2);return}
 c.save();c.strokeStyle='#f4f9ffcc';c.lineWidth=max(w<120?1.2:.6,w*.005);
 const path=points=>{c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};
 path([at(0,0),at(105,0),at(105,68),at(0,68),at(0,0)]);
 path([at(52.5,0),at(52.5,68)]);
 path(Array.from({length:33},(_,i)=>at(52.5+9.15*cos(i*TAU/32),34+9.15*sin(i*TAU/32))));
 path([at(0,13.85),at(16.5,13.85),at(16.5,54.15),at(0,54.15)]);
 path([at(105,13.85),at(88.5,13.85),at(88.5,54.15),at(105,54.15)]);
 for(const a of [0,105]){
  const p=at(a,30.34),q=at(a,37.66),post=2.44*m;
  line(c,p[0],p[1],p[0],p[1]-post,'#ffffff',max(.8,m*.25));line(c,q[0],q[1],q[0],q[1]-post,'#ffffff',max(.8,m*.25));
  line(c,p[0],p[1]-post,q[0],q[1]-post,'#ffffff',max(.8,m*.25))
 }
 c.restore()
}
// The Eiffel Tower outline: 330 meters to the tip and about 125 meters wide at the base.
function eiffel(c,cx,base,sc,col){
 const outline=[[62,0],[52,14],[44,28],[38,42],[33,57],[37,57],[37,63],[29,63],[25,80],[21,98],[18,115],[21,115],[21,120],[16,120],[13,150],[10,185],[7.5,220],[5.5,250],[4,276],[7,276],[7,282],[3.5,282],[2,300],[1.2,315],[0,330]];
 const arch=[[36,0],[30,18],[18,32],[0,38]];
 const P=([x,y],s)=>[cx+s*x*sc,base-y*sc];
 c.save();c.beginPath();
 outline.forEach((p,i)=>i?c.lineTo(...P(p,-1)):c.moveTo(...P(p,-1)));
 for(let i=outline.length-2;i>=0;i--)c.lineTo(...P(outline[i],1));
 c.closePath();
 arch.forEach((p,i)=>i?c.lineTo(...P(p,1)):c.moveTo(...P(p,1)));
 for(let i=arch.length-2;i>=0;i--)c.lineTo(...P(arch[i],-1));
 c.closePath();
 c.fillStyle=col;c.fill('evenodd');c.clip('evenodd');
 c.strokeStyle='#ffffff1c';c.lineWidth=1;
 for(let i=-40;i<40;i++){
  c.beginPath();c.moveTo(cx+i*9,base);c.lineTo(cx+i*9+330*sc,base-330*sc);c.stroke();
  c.beginPath();c.moveTo(cx+i*9,base);c.lineTo(cx+i*9-330*sc,base-330*sc);c.stroke()
 }
 c.restore()
}
// Earth seen from space. The land shapes are simplified.
function globe(c,x,y,r,t){
 glow(c,x,y,r*1.3,'#5ec8ff');
 const sea=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);
 sea.addColorStop(0,'#6fe0ff');sea.addColorStop(.55,'#1a88d1');sea.addColorStop(1,'#0c3a7a');
 circle(c,x,y,r,sea);
 c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();
 const spin=cycle(t*.08);
 for(const shift of [-1,0,1]){
  const ox=x+(shift+spin-.5)*2.6*r;
  poly(c,[[ox-.75*r,y-.55*r],[ox-.25*r,y-.7*r],[ox+.05*r,y-.35*r],[ox-.15*r,y+.05*r],[ox-.35*r,y+.55*r],[ox-.55*r,y+.2*r]],'#7cc46e');
  poly(c,[[ox+.35*r,y-.6*r],[ox+.95*r,y-.45*r],[ox+.85*r,y+.1*r],[ox+.55*r,y+.35*r],[ox+.4*r,y-.05*r]],'#62b27a');
  poly(c,[[ox+.3*r,y+.45*r],[ox+.7*r,y+.4*r],[ox+.6*r,y+.75*r]],'#d9c07a')
 }
 for(let i=0;i<9;i++){
  const u=x+(cycle(hash(i)+t*.1)*2.4-1.2)*r,v=y+(hash(i+40)*1.6-.8)*r;
  line(c,u,v,u+r*.3,v+r*.05*sin(i),'#ffffffa0',max(1,r*.045))
 }
 const shade=c.createRadialGradient(x-r*.45,y-r*.35,r*.2,x,y,r*1.02);
 shade.addColorStop(0,'#00000000');shade.addColorStop(.75,'#04122e30');shade.addColorStop(1,'#04122ec0');
 circle(c,x,y,r,shade);c.restore();
 circle(c,x,y,r,null,'#cfefff',1.5)
}
// The world border, drawn as a glowing striped wall.
function wall(c,x,top,bottom,t){
 c.save();c.beginPath();c.rect(x-8,top,16,bottom-top);c.clip();
 box(c,x-8,top,16,bottom-top,0,'#5fd8ff38');
 const shift=(t*23*14)%20;
 for(let y=top-30+shift;y<bottom+20;y+=20)line(c,x-12,y+12,x+12,y-12,'#a6f3ff90',3);
 c.restore();
 line(c,x-8,top,x-8,bottom,'#a6f3ff',1.5);line(c,x+8,top,x+8,bottom,'#a6f3ff',1.5)
}
function pin(c,x,y,text,col){
 line(c,x,y,x,y-26,col,2.5);circle(c,x,y-32,7,col,'#061328',2);
 tag(c,x+12,y-32,text,col,17,'left')
}
function vbracket(c,x,y,Y,text,col,side){
 line(c,x,y,x,Y,col,2.5);line(c,x-6,y,x+6,y,col,2.5);line(c,x-6,Y,x+6,Y,col,2.5);
 tag(c,x+side*12,(y+Y)/2,text,col,19,side<0?'right':'left')
}
function hbracket(c,x,X,y,text,col){
 line(c,x,y,X,y,col,2.5);line(c,x,y-6,x,y+6,col,2.5);line(c,X,y-6,X,y+6,col,2.5);
 tag(c,(x+X)/2,y-24,text,col,19)
}

// Parts 1 and 2: a small landscape, then a close look at one block.
function landscape(c,t){
 const k=rise(t,1.02,1.32),s=36*(105/36)**k,ox=mix(230,340,k),gy=mix(372,398,k);
 const X=x=>ox+x*s,Y=y=>gy-y*s,e=s*.13;
 box(c,0,0,800,500,0,grad(c,0,gy,'#2a66b8','#68b2ea','#cdeeff'));
 for(let i=0;i<6;i++){
  const cx=cycle(hash(i)+t*.03)*1000-120,cy=36+hash(i+9)*110,w=50+hash(i+20)*60;
  box(c,cx,cy,w,16,8,'#ffffffb0');box(c,cx+w*.25,cy-10,w*.5,14,7,'#ffffffb0')
 }
 for(const [h,col,seed] of [[95,'#8dbde0',4],[60,'#6fa9d1',17]]){
  c.fillStyle=col;
  for(let i=0;i<21;i++){const hh=h*(.35+.65*hash(i+seed));c.fillRect(i*40,gy-hh,41,hh+1)}
 }
 const first=floor(-ox/s)-1,last=ceil((800-ox)/s),depth=ceil((500-gy)/s);
 const hill={5:1,6:2,7:2,8:1};
 for(let i=first;i<=last;i++){
  for(let j=-depth;j<0;j++)cube(c,X(i),Y(j+1),s,j===-1&&!hill[i]?'grass':j>-4?'dirt':'stone');
  const tall=hill[i]||0;
  for(let j=0;j<tall;j++)cube(c,X(i),Y(j+1),s,j===tall-1?'grass':'dirt');
  if(i===12)for(let j=0;j<4;j++)cube(c,X(i),Y(j+1),s,'log');
  if(i>=11&&i<=13)for(let j=4;j<(i===12?7:6);j++)cube(c,X(i),Y(j+1),s,'leaf');
  if(i===0)cube(c,X(0),Y(1),s,'grass')
 }
 miner(c,X(-1.35),gy-e,1.8*s,0);
 fade(c,k,()=>kid(c,X(2.75),gy-e,1.3*s));
 fade(c,1-k*3,()=>{
  tag(c,560,56,'How far away is the edge?',gold,24);
  arrow(c,700,96,770,96,gold,5)
 });
 fade(c,rise(t,1.3,1.42),()=>{
  c.save();c.setLineDash([7,7]);line(c,X(1)+s*.32,Y(1),X(3.3),Y(1),'#ffffffb0',2);c.restore();
  vbracket(c,X(1)+s*.32+16,Y(1),Y(0),'1 m',gold,1);
  hbracket(c,X(0),X(1),Y(1)-s*.26-14,'1 m',gold);
  vbracket(c,X(-1.35)-s*.42,gy-e-1.8*s,gy-e,'1.8 blocks',white,-1);
  tag(c,X(2.75),gy-e-1.3*s-30,'You?',mint,22);
  tag(c,400,40,'1 block = 1 meter, a little more than 3 feet',white,22)
 })
}

// Part 3: the tallest possible tower beside the Eiffel Tower, drawn to the same scale.
function towerScene(c,t){
 box(c,0,0,800,500,0,grad(c,0,500,'#0f2546','#2a5687','#d8a77d'));
 const base=455,sc=1,grow=rise(t,2.05,2.5),h=384*grow,tx=180,tw=46,d=tw*.32,e=tw*.26;
 box(c,0,base,800,45,0,'#101d31');line(c,0,base,800,base,'#c8eaff66',2);
 for(let m=0;m<=400;m+=100){
  const y=base-m*sc;line(c,94,y,106,y,'#c8eaffa0',2);label(c,m+' m',86,y,15,'#c8eaffcc','right')
 }
 line(c,106,base,106,base-400*sc,'#c8eaff60',2);
 const layers=[[0,5,'bedrock'],[5,64,'deep'],[64,124,'stone'],[124,127,'dirt'],[127,128,'grass'],[128,384,'plank']];
 for(const [y0,y1,kind] of layers){
  if(h<=y0)continue;
  const top=min(h,y1),[front,,side]=PAL[kind];
  c.fillStyle=front;c.fillRect(tx,base-top*sc,tw,(top-y0)*sc);
  poly(c,[[tx+tw,base-top*sc],[tx+tw+d,base-top*sc-e],[tx+tw+d,base-y0*sc-e],[tx+tw,base-y0*sc]],side)
 }
 if(h>0)poly(c,[[tx,base-h*sc],[tx+d,base-h*sc-e],[tx+tw+d,base-h*sc-e],[tx+tw,base-h*sc]],PAL[h>128?'plank':'deep'][1]);
 for(let m=8;m<h;m+=8)line(c,tx,base-m*sc,tx+tw,base-m*sc,'#0a14262e',1);
 fade(c,rise(t,2.16,2.26),()=>{
  label(c,'Bedrock',tx+tw+d+12,base-10,16,soft,'left');
  if(h>140)label(c,'Ground level',tx+tw+d+12,base-128*sc,16,soft,'left')
 });
 fade(c,rise(t,2.28,2.48),()=>{
  eiffel(c,560,base,sc,'#33264a');
  c.save();c.setLineDash([6,7]);
  line(c,566,base-330*sc,600,base-330*sc,blue,2);
  c.restore();
  tag(c,692,base-330*sc,'Eiffel Tower · 330 m',blue,20)
 });
 if(grow<1)tag(c,tx+tw/2,max(40,base-h*sc-40),commas(h)+' blocks',gold,22);
 fade(c,rise(t,2.5,2.58),()=>{
  c.save();c.setLineDash([6,7]);line(c,tx+tw+d+6,base-384*sc,560,base-384*sc,gold,2);c.restore();
  tag(c,672,base-384*sc,'Tallest tower · 384 blocks',gold,20)
 });
 label(c,'Heights drawn to scale',784,482,15,'#c8eaffb0','right')
}

// Parts 4 to 7: a row of blocks. Each zoom shows ten times as many.
const zoomKeys=[[3,1],[3.42,1],[3.75,2],[4.05,2],[4.3,3],[4.55,3],[4.8,4],[5.02,4],[5.2,5],[5.24,5],[5.42,6],[5.46,6],[5.64,7],[5.7,7],[5.85,log10(BORDER)]];
function zoomAt(t){
 if(t<=zoomKeys[0][0])return zoomKeys[0][1];
 for(let i=1;i<zoomKeys.length;i++){
  const [a,p]=zoomKeys[i-1],[b,q]=zoomKeys[i];
  if(t<=b)return mix(p,q,ease((t-a)/(b-a)))
 }
 return zoomKeys.at(-1)[1]
}
const MARKS=[10,100,1e3,1e4,1e5,1e6,1e7,BORDER];
const NAMES=['10','100','1,000','10,000','100,000','1 million','10 million','30 million'];
function rulerName(z){
 const i=MARKS.findIndex(m=>Math.abs(log10(m)-z)<.004);
 return i<0?commas(10**z)+' blocks':i===7?'About 30 million blocks':NAMES[i]+' blocks'
}
function tripLog(c,z,v){
 const shown=MARKS.filter(m=>z>=log10(m)-.12),x=20,y=14,w=332,rowH=28;
 if(!shown.length)return;
 box(c,x,y,w,44+shown.length*rowH,16,'#061328e6','#c8eaff35',1);
 label(c,'Blocks in the row',x+18,y+25,16,soft,'left');
 label(c,'Walking time',x+w-18,y+25,16,soft,'right');
 shown.forEach((m,i)=>{
  const yy=y+54+i*rowH,current=i===shown.length-1;
  fade(c,(z-(log10(m)-.12))/.12,()=>{
   label(c,NAMES[i],x+18,yy,20,current?gold:white,'left');
   label(c,about(duration(m/(WALK*v))),x+w-18,yy,20,current?gold:mint,'right')
  })
 })
}
function rowScene(c,t,v){
 const z=zoomAt(t),L=10**z,k=rise(t,6.02,6.22);
 const s=mix(500/L,360/BORDER,k),ox=mix(110,400,k),gy=mix(352,430,k);
 const X=x=>ox+x*s;
 const space=rise(z,4.4,6.2);
 box(c,0,0,800,500,0,grad(c,0,gy,'#2a66b8','#68b2ea','#cdeeff'));
 fade(c,space,()=>{box(c,0,0,800,500,0,grad(c,0,500,'#050918','#0d1c34','#16294a'));stars(c,t)});
 box(c,0,gy,800,500-gy,0,grad(c,gy,500,'#6b5a3e','#4a3d2b','#2a2620'));
 fade(c,space,()=>box(c,0,gy,800,500-gy,0,grad(c,gy,500,'#1f3550','#0c1626')));
 line(c,0,gy,800,gy,'#ffffff40',1.5);
 // Real things, drawn to the same scale as the row.
 fade(c,clamp((12*s-30)/60)*(1-k),()=>bus(c,X(0),gy-s*.2,12*s));
 fade(c,rise(z,1.8,1.95)*clamp((105*s-8)/20)*(1-k),()=>{
  const lift=rise(z,2.15,2.55),y=mix(gy-s*.25,gy-max(s,6)*1.26-1,lift);
  for(let i=0;i<10;i++){
   const show=i?rise(z,2.35,2.75):1;
   if(show>0&&X(i*105)<820)fade(c,show,()=>field(c,X(i*105),y,105*s,20*lift))
  }
 });
 fade(c,clamp((1.8*s-6)/10),()=>miner(c,X(-.9),gy-s*.13,1.8*s,0));
 // The row of blocks, colored in groups of ten.
 const thick=max(s,6),zc=min(z,7),f=cycle(zc),g=10**(floor(zc+1e-9)-1),end=min(L,BORDER);
 const segments=(size,alpha,from,to)=>fade(c,alpha,()=>{
  const a=max(from,floor((-ox/s)/size)*size);
  for(let x=a;x<to&&X(x)<810;x+=size){
   if(X(x+size)<-10)continue;
   const n=round(x/size);c.fillStyle=n%2?PAL.row2[0]:PAL.row[0];
   c.fillRect(X(x),gy-thick,min(X(to),X(x+size))-X(x),thick)
  }
 });
 if(s>=6){
  const a=max(0,floor(-ox/s)),b=min(end,ceil((810-ox)/s));
  for(let i=a;i<b;i++)cube(c,X(i),gy-s,s,floor(i/g)%2?'row2':'row')
 }else{
  slab(c,X(0),X(end),gy,thick,PAL.row[0],PAL.row[1],PAL.row[2]);
  segments(g,1-f,0,end);segments(g*10,f,0,end);
  fade(c,k,()=>{
   slab(c,X(-BORDER),X(0),gy,thick,PAL.row[0],PAL.row[1],PAL.row[2]);
   segments(1e6,1,-BORDER,0)
  })
 }
 // Markers at the start and at the border.
 fade(c,clamp((3-s)/1.5)*(1-k),()=>pin(c,X(0),gy-thick-4,'Start',mint));
 const wx=X(BORDER);
 if(wx<830)fade(c,rise(z,7.25,7.45),()=>{
  wall(c,wx,gy-260,gy+30,t);
  fade(c,1-k,()=>tag(c,wx,gy-290,'World border',blue,21));
  fade(c,k,()=>wall(c,X(-BORDER),gy-260,gy+30,t))
 });
 // The ruler under the row.
 fade(c,1-k,()=>{
  const y=gy+30;line(c,X(0),y,X(end),y,white,2.5);line(c,X(0),y-7,X(0),y+7,white,2.5);
  if(X(end)<800)line(c,X(end),y-7,X(end),y+7,white,2.5);
  tag(c,mix(X(0),min(X(end),790),.5),y+36,rulerName(z),gold,23)
 });
 fade(c,rise(t,3.1,3.2)*(1-rise(z,1.3,1.5)),()=>tag(c,X(6),gy-3.2*s-56,'A big school bus',white,21));
 fade(c,rise(z,1.85,1.97)*(1-rise(z,2.2,2.4)),()=>tag(c,X(60),gy-68*.26*s-48,'A soccer field',white,21));
 fade(c,rise(z,2.85,2.97)*(1-rise(z,3.2,3.4)),()=>tag(c,X(525),gy-56,'About 10 soccer fields',white,21));
 fade(c,rise(t,3.98,4.06)*(1-k),()=>tripLog(c,z,v));
 fade(c,1-k,()=>label(c,'Lengths drawn to scale',784,482,15,'#ffffffb0','right'));
 if(k>0)wrap(c,t,v,k,s,ox,gy,thick)
}
// Part 7: lay the whole row around Earth. Earth is drawn to the same scale.
function wrap(c,t,v,k,s,ox,gy,thick){
 const R=EARTH*s,cx=400,cy=205,w=rise(t,6.32,6.85),length=2*BORDER*s,left=ox-BORDER*s;
 fade(c,rise(t,6.16,6.3),()=>{
  globe(c,cx,cy,R,t);
  tag(c,400,62,'Earth, drawn to the same scale',blue,21)
 });
 fade(c,k*(1-rise(t,6.3,6.36)),()=>tag(c,400,gy+44,'60 million blocks from border to border',gold,22));
 if(w<=0)return;
 // Cover the flat row, then draw it as a ribbon that winds around Earth.
 box(c,left-2,gy-thick*1.6,length+8,thick*1.6+2,0,grad(c,gy-thick*1.6,gy+2,'#050918','#0c1a30'));
 box(c,left-2,gy-1,length+8,3,0,'#1f3550');
 const n=360,pts=[],turn=TAU*R;let done=0;
 for(let i=0;i<=n;i++){
  const u=i/n*length,q=ease(clamp(w*1.7-.7*i/n));
  const a=PI/2+u/R,r=R+5+9*u/turn;
  pts.push([mix(left+u,cx+r*cos(a),q),mix(gy-thick/2,cy+r*sin(a),q),i]);
  if(q>.98)done=u
 }
 c.save();c.lineCap='butt';
 for(let i=1;i<pts.length;i++){
  const [x,y]=pts[i-1],[X,Y,j]=pts[i];
  line(c,x,y,X,Y,floor(j/n*60)%2?PAL.row2[0]:PAL.row[0],7)
 }
 c.restore();
 const turns=done/turn;
 tag(c,400,gy+44,turns<.98?'Wrapping around Earth…':turns<1.45?'Once around Earth…':'1½ times around Earth!',turns<1.45?white:gold,24)
}

// Part 8: count the days of walking to the border.
function walkScene(c,t,v){
 const speed=WALK*v,days=BORDER/speed/DAY,total=max(1,round(days)),p=rise(t,7.12,7.85);
 box(c,0,0,800,500,0,grad(c,0,500,'#0c1a33','#16305a','#1d3d66'));
 const x0=78,x1=722,py=92,px=mix(x0,x1,p);
 line(c,x0,py,x1,py,'#ffffff26',10);line(c,x0,py,px,py,mint,10);
 for(const [x,text] of [[x0,'Middle of the world'],[x1,'World border']])label(c,text,x,py+34,16,soft);
 wall(c,x1+14,py-46,py+16,t);
 slab(c,x0-30,x0-6,py+4,16,PAL.plank[0],PAL.plank[1],PAL.plank[2]);
 poly(c,[[x0-34,py-12],[x0-18,py-26],[x0-2,py-12]],'#b8554a');
 miner(c,px,py-6,40,t*23*5);
 const cols=10,rows=ceil(total/cols),cell=min(26,300/rows-5),gap=max(2,cell*.2);
 const gx=60,gyy=168,filled=p*total;
 for(let i=0;i<total;i++){
  const x=gx+(i%cols)*(cell+gap),y=gyy+floor(i/cols)*(cell+gap);
  box(c,x,y,cell,cell,min(5,cell*.2),i<floor(filled)?mint:i<filled?gold:'#ffffff14')
 }
 label(c,'1 square = 1 day',gx,gyy+rows*(cell+gap)+18,16,soft,'left');
 const day=min(total,max(1,ceil(filled)));
 label(c,p<1?'Day '+day:'About '+total+' days',590,190,p<1?46:40,p<1?white:gold);
 label(c,'Walking '+(v===1?'at normal speed':v+' times as fast'),590,238,19,soft);
 fade(c,rise(t,7.86,7.92),()=>label(c,'More than '+floor(days/7)+' weeks',590,276,22,mint));
 const ground=430,b=34,shift=(t*23*60)%b;
 c.save();c.beginPath();c.rect(470,300,300,200);c.clip();
 for(let i=-1;i<11;i++){cube(c,470+i*b-shift,ground+b,b,'dirt');}
 for(let i=-1;i<11;i++){cube(c,470+i*b-shift,ground,b,'grass')}
 c.restore();
 miner(c,610,ground-4,112,t*23*5)
}

lesson({id:'minecraft',title:'How big is a Minecraft world?',group,notice,
 control:['Walking speed',1,5,1,'×'],
 sources:[
  ['Minecraft Wiki · Blocks are 1 meter','https://minecraft.wiki/w/Block'],
  ['Minecraft Wiki · Player height','https://minecraft.wiki/w/Player'],
  ['Minecraft Wiki · World height','https://minecraft.wiki/w/Altitude'],
  ['Minecraft Wiki · World border','https://minecraft.wiki/w/World_boundary'],
  ['Minecraft Wiki · Walking speed','https://minecraft.wiki/w/Walking'],
  ['Wikipedia · Eiffel Tower height','https://en.wikipedia.org/wiki/Eiffel_Tower'],
  ['Wikipedia · School bus length','https://en.wikipedia.org/wiki/School_bus'],
  ['IFAB · Soccer field size','https://www.theifab.com/laws/latest/the-field-of-play/'],
  ['NASA · Earth fact sheet','https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html']
 ],
 steps:[
 ['A world of blocks','Everything in a Minecraft world is built from blocks: the ground, the trees, even the water. Far, far away, the world comes to an end. How many blocks away do you think the edge is?'],
 ['One block, one meter','The game makes every block 1 meter tall, 1 meter wide and 1 meter deep. That’s a little more than 3 feet. A player is 1.8 blocks tall, about as tall as a grown-up. Are you taller than one block?'],
 ['A tower to the sky','Imagine a tower from the deepest bedrock up to the highest spot where you can place a block. It would be 384 blocks tall! That’s even taller than the Eiffel Tower in Paris, which is 330 meters tall.'],
 ['Counting by tens','Now lay blocks in a row along the ground. Ten blocks is a bit shorter than a big school bus. A hundred blocks is about as long as a soccer field. Each time we zoom out, the row gets ten times longer.'],
 ['Add a zero','A player walks about 4 blocks every second, so 1,000 blocks takes about 4 minutes. Guess how long 10,000 blocks takes. Ten times as far takes ten times as long: about 40 minutes!'],
 ['All the way to the border','Keep adding zeros: 100,000 blocks, then a million, then ten million. About 30 million blocks from the middle, you reach the world border. In the Java Edition of the game, you can’t go any farther.'],
 ['Bigger than our planet','From one border to the other, the world is 60 million blocks across. Imagine wrapping that row around Earth like a ribbon. It goes all the way around once, then halfway around again!'],
 ['How long is the walk?','Walking from the middle all the way to the border, without ever stopping, would take about 80 days. That’s more than 11 weeks! Make the player twice as fast. What happens to the number of days?']
 ],
 draw(c,t,v){
  if(t<2.05)landscape(c,t);
  if(t>=1.9&&t<3.06)fade(c,rise(t,1.9,2.05),()=>towerScene(c,t));
  if(t>=2.92&&t<7.1)fade(c,rise(t,2.92,3.06),()=>rowScene(c,t,v));
  if(t>=6.95)fade(c,rise(t,6.95,7.1),()=>walkScene(c,t,v))
 }
});

// Explore: plan a trip and compare walking, sprinting and the Nether shortcut.
const TRIPS=[[1,'1 block'],[10,'10 blocks'],[100,'100 blocks'],[1e3,'1,000 blocks'],[1e4,'10,000 blocks'],[1e5,'100,000 blocks'],[1e6,'1 million blocks'],[1e7,'10 million blocks'],[BORDER,'To the border']];
const COMPARE=['One block is 1 meter','A bit shorter than a big school bus','About as long as a soccer field','About 10 soccer fields in a row','About 100 soccer fields in a row','About 1,000 soccer fields in a row','About 10,000 soccer fields in a row','Almost as wide as planet Earth','From the middle of the world'];
const MODES=[['Walk',WALK,1],['Sprint',SPRINT,1],['Nether shortcut',WALK,8]];
function tripTime(d,m){const [blocks]=TRIPS[d],[,speed,shrink]=MODES[m];return blocks/shrink/speed}
function tripScene(c,s,d,m){
 const [blocks,name]=TRIPS[d],[mode,speed]=MODES[m],nether=m===2,seconds=tripTime(d,m),days=seconds/DAY;
 box(c,0,0,800,500,0,nether?grad(c,0,500,'#1c0a14','#4a1520','#7d2c22'):grad(c,0,500,'#2a66b8','#68b2ea','#cdeeff'));
 if(nether)for(let i=0;i<40;i++){const x=hash(i)*800,y=380-hash(i+50)*300;circle(c,x,y-cycle(s*.05+hash(i+9))*60,1.6,'#ffb46a88')}
 const gy=404,b=46;
 for(let i=0;i<19;i++)cube(c,i*b-20,gy+b,b,nether?'rack':'dirt');
 for(let i=0;i<19;i++)cube(c,i*b-20,gy,b,nether?'rack':'grass');
 const home=96,goal=712,y=gy-14;
 slab(c,home-46,home+10,y+2,50,PAL.plank[0],PAL.plank[1],PAL.plank[2]);
 poly(c,[[home-54,y-48],[home-18,y-80],[home+18,y-48]],'#b8554a');box(c,home-26,y-26,14,26,2,'#6b442f');
 if(d===8)wall(c,goal+20,y-150,y+10,s/23);
 else{line(c,goal,y,goal,y-96,'#e9eef7',4);poly(c,[[goal,y-96],[goal+46,y-82],[goal,y-68]],nether?'#ffcf5a':'#ff6f61')}
 c.save();c.setLineDash([3,12]);line(c,home+26,y-4,goal-12,y-4,'#ffffffaa',4);c.restore();
 const q=cycle(s/7);
 miner(c,mix(home+40,goal-40,q),y,84,s*7);
 tag(c,404,y-114,name,white,20);
 tag(c,400,58,about(duration(seconds)),gold,34);
 label(c,mode+' · '+(nether?'every block counts as 8':speed.toFixed(1)+' blocks a second'),400,112,19,white);
 label(c,COMPARE[d],400,146,19,mint);
 let top=180;
 if(nether){
  const x0=272;
  cube(c,x0,top-6,24,'rack');label(c,'=',x0+50,top+6,24,white);
  for(let i=0;i<8;i++)cube(c,x0+72+i*25,top-4,21,'grass');
  top+=36
 }
 if(days>=.5){
  const total=round(days),cols=min(total,27),cell=14,width=cols*(cell+3)-3,x0=400-width/2;
  for(let i=0;i<total;i++)box(c,x0+(i%cols)*(cell+3),top+floor(i/cols)*(cell+3),cell,cell,3,mint);
  label(c,'1 square = 1 day',400,top+ceil(total/cols)*(cell+3)+10,15,soft)
 }
}
if(typeof experiment==="function"){
experiment('minecraft','Plan a trip',[['Distance',0,8,3,d=>TRIPS[d][1]],['Travel',0,2,0,m=>MODES[m][0]]],
 [['Walk to the border',8,0],['Sprint there',8,1],['Nether shortcut',8,2]],
 (d,m)=>{
  const time=about(duration(tripTime(d,m))),what=d===8?'to the world border':TRIPS[d][1];
  if(m===2)return 'With the Nether shortcut, going '+what+' takes '+time+'. In the Nether, every block you walk counts as 8 blocks back home. Try walking the same trip.';
  if(m===1)return 'Sprinting '+what+' takes '+time+'. Sprinting is about 30 percent faster than walking. Compare it with the Nether shortcut.';
  return 'Walking '+what+' takes '+time+'. '+(d<8?'Drag right to add a zero. What happens to the time?':'That’s the long walk from the story. Now try the Nether shortcut.')
 },
 (c,s,d,m)=>tripScene(c,s,d,m),
 (x,y,set)=>set(0,(x-96)/616*8));
}
})();
