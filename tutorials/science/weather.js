// Earth and Weather • scene coordinates are illustrative. All motion follows lesson time.
(()=>{
const group='Earth and Weather', {sin,cos,abs,sqrt,floor}=Math;
const part=x=>x-floor(x),rand=i=>part(sin(i*131.7+2)*4312.3);
function stream(p){return [603-306*p+31*sin(p*12),341+106*p+3*sin(p*10)]}
function paint(c,y1,y2,...colors){
 const g=c.createLinearGradient(0,y1,0,y2);
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
}
function ellipse(c,x,y,rx,ry,col,rot=0){
 c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fillStyle=col;c.fill()
}
function stroke(c,points,color,w=3){
 c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
 c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;c.lineWidth=w;c.stroke()
}
function tag(c,s,x,y,color='#ecfbff',size=23){
 const w=s.length*size*.57+35;
 box(c,x-w/2,y-20,w,40,14,'#071526eb','#f2ffff35',1);
 label(c,s,x,y,size,color)
}
function wash(c,top,mid,low){
 c.fillStyle=paint(c,0,480,top,mid,low);c.fillRect(0,0,800,500)
}
function ridge(c,y,h,col,seed){
 const pts=[[0,500]];
 for(let i=0;i<=100;i++){
  const x=i*8;pts.push([x,y-h*(.5+.31*sin(x*.018+seed)+.2*cos(x*.047+seed)+rand(i+seed)*.1)])
 }
 poly(c,[...pts,[800,500]],col)
}
function pine(c,x,y,h,col){
 line(c,x,y-h*.64,x,y,col,h*.066);
 for(let i=0;i<4;i++){
  const w=h*(.12+i*.04),a=y-h+i*h*.16;
  poly(c,[[x,a],[x-w,a+h*.39],[x,a+h*.32],[x+w,a+h*.39]],col)
 }
}
function cloud(c,x,y,s,dark=false){
 c.save();c.translate(x,y);c.scale(s,s);
 const colors=dark?['#8183ab','#454772','#20233f']:['#fffdf6','#e5f5ff','#aacce1'];
 for(const [x1,y1,r] of [[-99,4,42],[-58,-24,58],[15,-41,75],[78,-14,51],[118,9,33],[-24,7,60],[45,9,55]]){
  const g=c.createRadialGradient(x1-r*.25,y1-r*.7,2,x1,y1,r*1.2);
  colors.forEach((v,i)=>g.addColorStop(i/2,v));circle(c,x1,y1,r,g)
 }
 ellipse(c,0,23,143,29,paint(c,-20,58,colors[1],colors[2]));
 c.restore()
}
function sun(c,x,y,r){
 c.save();c.globalAlpha=.37;glow(c,x,y,r*3,'#ffdc6b');c.restore();
 circle(c,x,y,r,paint(c,y-r,y+r,'#fffddc','#ffbd44'))
}
function water(c,x,y,r){
 circle(c,x,y,r,paint(c,y-r,y+r,'#b1ffff','#238ded','#0a568f'),'#ccfbff',1);
 ellipse(c,x-r*.35,y-r*.44,r*.27,r*.14,'#fff',-.6)
}
lesson({id:'rain',title:'Where does rain come from?',group,control:['Sun warmth',1,5,3,''],
 sources:[['USGS · Water in the atmosphere','https://www.usgs.gov/water-science-school/science/atmosphere-and-water-cycle'],['USGS · Condensation','https://www.usgs.gov/water-science-school/science/condensation-and-water-cycle'],['USGS · Precipitation','https://www.usgs.gov/water-science-school/science/precipitation-and-water-cycle']],
 steps:[
 ['A puddle goes missing','Yesterday a puddle filled a dip in the road. Today the road is dry. Where could the water have gone? Follow some water from this lake.'],
 ['The Sun lends energy','Sunlight warms the lake. Some water escapes from its surface as an invisible gas called water vapor. This change is evaporation. The little dots let us track it.'],
 ['A ride on rising air','Warm air carrying water vapor can rise. Higher up, there is less air pressing down. The rising air spreads out and gets cooler.'],
 ['A cloud appears','As the air cools enough, some vapor turns back into tiny liquid drops on specks of dust. That change is condensation. A crowd of drops makes a visible cloud.'],
 ['Small drops team up','Look inside this warm cloud. Larger droplets fall faster than smaller ones. When they bump together, they can join into one bigger drop.'],
 ['Gravity wins','Gravity pulls on every drop. Rising air can carry tiny ones along. When drops grow big enough to fall through the rising air, down comes rain!'],
 ['The journey downhill','Some rain soaks into soil. Some lands on the lake. On the hillside, water runs downhill into streams and rivers that bring it back to the lake.'],
 ['Around again','The Sun can lift water from the lake again. This repeating journey is part of the water cycle. Can you spot where liquid becomes invisible gas?']
 ],draw(c,t,v,manual){
 const heat=v/5,rain=.1+.9*ease((t-4.85)*2)*(1-.56*ease(t-6.5)),cx=380+125*ease((t-1)/4)+7*sin(2*t);
 wash(c,'#116597','#5fbde2','#ffe1a2');
 sun(c,103,88,30+heat*16);
 cloud(c,706-23*sin(t),68,.4);
 ridge(c,358,96,'#518e99',1);
 poly(c,[[350,375],[512,269],[548,281],[638,167],[780,302],[800,284],[800,455]],'#496885');
 poly(c,[[638,167],[697,223],[643,213],[627,229],[616,215],[587,232]],'#e9f8ff');
 poly(c,[[638,167],[647,233],[723,340],[800,345],[800,285],[777,297]],'#132f5144');
 ridge(c,402,70,'#39786e',3);
 for(let i=0;i<41;i++)pine(c,i*20,370-13*sin(i),20+36*rand(i),'#225d60');
 c.fillStyle=paint(c,364,500,'#42bcce','#197ea4','#0b456e');c.fillRect(0,364,800,140);
 for(let i=0;i<86;i++){
  const x=rand(i)*780+sin(i+t*6)*8,y=368+rand(3*i)*128;
  line(c,x,y,x+rand(i+12)*55,y,x<170?'#fff8b484':'#b6ffff69',2)
 }
 const slope=x=>422-.31*(x-353)+8*sin(x*.024);
 const land=[[256,500]];for(let x=260;x<=800;x+=5)land.push([x,slope(x)]);
 poly(c,[...land,[800,500]],paint(c,270,475,'#95cb76','#2c8b65','#104452'));
 for(let i=0;i<21;i++){const x=432+rand(i)*376;if(abs(x-597)>47)pine(c,x,slope(x)+3,24+rand(i+7)*52,'#124e45')}

 for(let i=0;i<90;i++){
  const p=i/90;stroke(c,[stream(p),stream(p+.014)],'#47c9df',7+15*p)
 }
 for(let i=0;i<17;i++){const p=part((manual??t)*1.45+i/17);stroke(c,[stream(p),stream(p+.025)],'#d4fffd',2.5)}
 const n=12+heat*35,clock=manual??t;
 for(let i=0;i<n;i++){
  const p=part(i*.391+clock*(.23+heat*.32)),x=mix(68+rand(i)*174,cx-86+rand(i)*96,p*p)+14*sin(p*13+i),y=380-252*p;
  c.globalAlpha=.95*sin(p*Math.PI);circle(c,x,y,2+rand(i)*4,'#c9ffff','#ffffff',1)
 }
 c.globalAlpha=1;
 arrow(c,192,324,209,208,'#d9ffff',4);
 cloud(c,cx,128,.62+.31*ease(t-2.6)+.09*heat);
 for(let i=0;i<155*rain;i++){
  const p=part(clock*3.4+i*.618),x=cx+rand(i)*233-110-p*17,y=mix(171,Math.min(373,slope(x)+17),p);
  c.globalAlpha=.44+.52*rand(i+79);line(c,x,y,x-1.4,y+8,'#d8faff',2.3)
 }
 c.globalAlpha=1;
 if(t<3||t>=7)tag(c,'Evaporation',149,277);
 if(t>=2.8&&t<4)tag(c,'Condensation',cx,133);
 if(t>=4&&t<5.15){
  const a=part((manual??(t-4))*2.1);c.save();c.translate(379,224);
  circle(c,0,0,97,'#16436dee','#dbfdff',4);
  for(let i=0;i<23;i++)water(c,(rand(i+43)-.5)*132,(rand(i+7)-.5)*110,2+3*rand(i));
  const q=ease(a/.65);water(c,0,-43+71*a,17+6*q);
  if(q<1){water(c,-48+48*q,12,12);water(c,47-47*q,19,10)}
  c.restore();tag(c,'Cloud close-up',375,340)
 }
 if(t>=5.15)tag(c,'Rain',539,250);
 if(t>=6)tag(c,'Runoff',511,435);
 tag(c,'Lake',114,447)
}});

lesson({id:'thunder',title:'What makes thunder so loud?',group,control:['Storm distance',1,5,3,'mi'],
 sources:[['National Weather Service · Thunder','https://www.weather.gov/safety/lightning-science-thunder'],['National Weather Service · Lightning safety','https://www.weather.gov/safety/lightning-tips']],
 steps:[
 ['A flash, then a boom','A storm lights up the sky above a house. The people inside hear thunder a little later. The sound and the light started together. Why the wait?'],
 ['Lightning makes a path','Electric charges can build up in a storm. When electricity rushes along a narrow path through the air, we see a brilliant streak of lightning.'],
 ['The air heats up','Lightning makes the air along its path incredibly hot in a tiny fraction of a second. That sudden heating is the key to the enormous sound.'],
 ['A powerful shove','Hot air suddenly needs more room. It expands so fast it shoves the air around it, making a strong pressure wave called a shock wave.'],
 ['Sound crosses the sky','The wave travels outward. Air squeezes together and spreads apart as it passes. When the pressure changes reach your ears, you hear thunder.'],
 ['Why is there a delay?','Light races ahead of sound. Sound takes about five seconds to travel one mile through air. Slide the house farther away. How long is the wait now?'],
 ['A crack or a rumble?','Nearby thunder can sound like a sharp crack. Sound from farther parts of a long lightning bolt reaches you later, stretching the sound into a rumble.'],
 ['Listen from safety','Thunder means lightning is close enough to be dangerous. Get inside a sturdy building right away. Stay inside for at least thirty minutes after the last thunder.']
 ],draw(c,t,v,manual){
 const seconds=manual??part(t*23/30+.025)*30,delay=v*5;
 const x=112,home=x+v*116,y=330,rad=seconds*116/5,received=seconds>=delay;
 wash(c,'#090c29','#342e60','#926985');
 ridge(c,391,117,'#3b3960',12);ridge(c,404,77,'#262446',9);
 for(let i=0;i<140;i++){const x=rand(i)*845,y=part(i*.352+t*1.7)*417;line(c,x,y,x-4,y+10,'#ccddff42',1.4)}
 for(let j=0;j<4;j++)cloud(c,60+j*244+12*sin(t+j),51+15*sin(j*5),1.15,true);
 c.save();c.globalAlpha=.27+.66*Math.exp(-seconds*.62);
 glow(c,140,172,195,'#a59dff');c.restore();
 const bolt=[[139,78],[111,135],[145,121],[106,195],[123,187],[90,249],[117,240],[101,304],[112,357]];
 c.save();c.shadowBlur=19;c.shadowColor='#9cacff';c.globalAlpha=.49+.51*Math.exp(-seconds*.5);
 stroke(c,bolt,'#899aff',10);stroke(c,bolt,'#fafcff',4);
 stroke(c,[[106,195],[59,210],[77,219],[25,256]],'#bdc4ff',2);
 stroke(c,[[123,187],[175,196],[167,221],[215,244]],'#c5dbff',2);c.restore();
 for(let i=0;i<4;i++){
  const r=rad-i*14;if(r<0)continue;
  c.save();c.globalAlpha=(1-i*.16)*(.33+.65/(1+r/340));c.strokeStyle='#7cffe8';c.lineWidth=i===0?5:2;
  c.beginPath();c.arc(x,y,r,-1.22,.35);c.stroke();c.restore()
 }
 for(let i=0;i<32;i++){
  const xx=x+17+i*19,r=rad-xx+x;
  const push=abs(r)<38?sin(r*.082)*7:0;
  circle(c,xx+push,y,3.2,'#b6ffef')
 }
 box(c,0,366,800,150,0,'#0a142a');
 for(let i=0;i<47;i++){
  const x1=i*18;if(abs(x1-home)>60&&abs(x1-x)>20)pine(c,x1,377,21+rand(i)*57,'#0a142a')
 }
 const lit=received&&seconds-delay<2;
 if(lit)glow(c,home,y,74,'#fdc474');
 box(c,home-39,303,78,63,0,'#d6b090');
 box(c,home+16,272,13,30,0,'#934545');
 poly(c,[[home-53,305],[home,260],[home+53,305]],'#ce5857','#59283a',4);
 box(c,home-27,314,23,25,2,'#ffe18c','#644357',2);line(c,home-15,314,home-15,339,'#765132',2);
 box(c,home+5,315,21,50,1,'#543041');circle(c,home+21,340,2,'#ffdca9');
 if(t>=2&&t<4){
  box(c,291,52,469,185,21,'#08172fee','#a7bcf1',2);
  label(c,'Air close-up',525,84,25,'#fff');
  const p=part(t*2.5);
  for(let i=0;i<20;i++)for(let j=0;j<4;j++){
   const a=(i-9.5)*20;
   const sign=Math.sign(a),d=abs(a),offset=Math.exp(-((d-180*p)**2)/1800)*35;
   circle(c,525+a+sign*offset,119+j*29+3*sin(t*31+i+j),6,d<40?'#ffae6a':'#9feffe')
  }
  line(c,525,110,525,220,'#fff7c4',5)
 }else{
  tag(c,lit?'Thunder arrives!':received?'After the boom':'Sound travels',502,160,lit?'#ffdb84':'#9ff7e7',25);
  tag(c,'Lightning',112,46,'#edefff')
 }
 line(c,x,397,home,397,'#8aa4cd',2);
 for(let i=0;i<=v;i++)line(c,x+116*i,389,x+116*i,405,'#fff',2);
 label(c,v+' mile'+(v===1?'':'s'),(x+home)/2,422,22,'#e6f5ff');
 label(c,'Delay ≈ '+delay+' s',30,466,25,'#ffdf93','left');
 label(c,'Since flash  '+seconds.toFixed(1)+' s',766,466,25,'#a1f8e7','right')
}});
lesson({id:'volcano',title:'Why do volcanoes erupt?',group,control:['Magma stickiness',1,5,4,''],
 sources:[['USGS · How volcanoes erupt','https://www.usgs.gov/faqs/how-do-volcanoes-erupt'],['USGS · Volcanic gases','https://www.usgs.gov/programs/VHP/volcanic-gases-and-water-include-chemical-signatures-magma']],
 steps:[
 ['A mountain with a vent','A volcano is an opening where hot material can escape from inside Earth. Let’s look through the rock to find out what can push that material upward.'],
 ['Hot rock below','Much of the rock below us is solid. In some places, a little of it melts. Underground, this hot mixture of melted rock, crystals and gas is called magma.'],
 ['A path to the surface','Magma is often lighter than the solid rock around it. It can squeeze through cracks, gather underground, and sometimes rise along a passage toward the surface.'],
 ['Hidden gas appears','Deep underground, pressure keeps gases dissolved in the magma. As magma rises, there is less rock pressing down on it. Gas starts coming out as bubbles.'],
 ['Watch the bubbles grow','Think of bubbles growing when a fizzy drink opens. In rising magma, gas bubbles can expand and push the mixture upward. How easily can gas get out?'],
 ['A flowing eruption','Runny magma lets bubbles escape more easily. Move the slider to the low end and look at the slope. Magma that reaches the surface is called lava.'],
 ['A burst of ash','Sticky magma can trap gas. Turn the stickiness up. Pressure can build until the magma bursts into tiny pieces. Flying bits of rock and glass form volcanic ash.'],
 ['Two different paths','Compare the long glowing flow with the high ash cloud. Stickiness makes a difference, and so does how much gas the magma contains. Both kinds of eruption can be dangerous.']
 ],draw(c,t,v,manual){
 const sticky=(v-1)/4,preview=1-ease(t),rise=preview+ease((t-1.9)*.66),burst=preview+ease((t-4.23)*1.22);
 wash(c,'#111939','#6c5368','#ff9659');sun(c,687,159,46);ridge(c,302,110,'#484266',5);ridge(c,318,80,'#252b44',8);
 const mountain=[[0,312],[91,302],[178,269],[283,222],[357,166],[386,171],[418,171],[439,163],[503,208],[575,249],[682,289],[800,312],[800,500],[0,500]];
 poly(c,mountain,paint(c,159,490,'#553e45','#2b2432','#141527'));
 c.save();c.clip();
 for(let j=0;j<11;j++){
  const stone=[];
  for(let x=0;x<=800;x+=8)stone.push([x,210+j*37-117*Math.exp(-((x-400)**2)/47000)+3*sin(x*.063+j)+3*rand(x+j)]);
  stroke(c,stone,j%2?'#7e525786':'#583c4777',10+rand(j)*13)
 }
 for(let i=0;i<260;i++)ellipse(c,rand(i)*800,159+rand(i+50)*345,1+rand(i+2)*3,1.5,'#ffab6a39');
 c.restore();
 stroke(c,mountain.slice(0,-2),'#151826',9);
 const vent=[[376,405],[414,362],[395,329],[408,272],[393,234],[404,170]];
 stroke(c,vent,'#191323',41);
 stroke(c,[[400,335],[355,302],[333,263],[292,250]],'#1b1627',12);
 c.save();c.beginPath();c.rect(0,365-rise*213,800,169+rise*213);c.clip();
 stroke(c,vent,'#fb4826',30);stroke(c,vent,'#ffb030',15);stroke(c,vent,'#fff68d',5);
 stroke(c,[[400,335],[355,302],[333,263],[292,250]],'#fc5d1d',6);
 c.restore();
 c.save();c.globalAlpha=.52;glow(c,395,411,154,'#fb481b');c.restore();
 const chamber=[];
 for(let i=0;i<=80;i++){
  const a=TAU*i/80,m=1+.07*sin(a*5+t*3)+.045*sin(a*9);
  chamber.push([394+148*m*cos(a),411+47*m*sin(a)])
 }
 poly(c,chamber,paint(c,360,464,'#ffab20','#ff5424','#ac2230'),'#ff7b26',4);
 for(let i=0;i<34;i++){
  const p=part(t*(.4+rand(i)*.62)+rand(i+8)),x=397+(rand(i+7)-.5)*234;
  circle(c,x,411+(p-.5)*65*sqrt(1-((x-397)/120)**2),3+rand(i+19)*4,'#d33323','#ffbf31',2)
 }
 for(let i=0;i<17*(manual??1);i++){
  const p=part(t*(1.24-.69*sticky)+i/17),y=355-p*180;
  if(y<366-rise*205)continue;
  const x=400+10*sin((y-333)*.089)+rand(i)*10;
  circle(c,x,y,2+p*(4+sticky*7),'#ac312e','#ffed98',2)
 }
 // Spill over the rim, then break into flowing incandescent channels.
 c.save();c.globalAlpha=ease((rise-.9)*10);
 const left=mountain.slice(0,6).reverse(),length=(.31+.69*burst)*(1-.74*sticky);
 for(let i=0;i<5;i++){
  const start=left[i],end=left[i+1],f=clamp(5*length-i),pt=[mix(start[0],end[0],f),mix(start[1],end[1],f)];
  if(!f)continue;
  stroke(c,[start,pt],'#e33e1a',15);stroke(c,[start,pt],'#ffad25',8);
  const p=part(t*2.9-i*.18);circle(c,mix(start[0],pt[0],p),mix(start[1],pt[1],p),3,'#fff58d')
 }
 const strength=burst*sticky*(manual??1);
 c.save();c.globalAlpha=.27+strength*.62;
 for(let i=0;i<56;i++){
  const p=part(t*.66+rand(i)),x=404+(rand(i+13)-.35)*p*(56+178*strength),y=163-p*(47+91*strength);
  const r=4+p*(8+rand(i)*32)*(.57+strength);
  circle(c,x,y,r,paint(c,y-r,y+r,'#c4afaa','#544854','#342d43'))
 }
 c.restore();c.save();c.globalAlpha=.2+.46*burst;glow(c,403,170,65,'#ff5519');c.restore();
 for(let i=0;i<48;i++){
  const p=part(t*1.4+rand(i+7)),d=rand(i)-.5;
  if(i>7+strength*40)break;
  const x=401+d*(105+215*strength)*p,y=169-(12+strength*111)*4*p*(1-p)*(.45+.55*rand(i+32))+p*p*abs(d)*98;
  circle(c,x,y,1+3*rand(i),'#ffab2b')
 }
 c.restore();tag(c,'Magma',392,413,'#ffda8a');
 if(rise>.98){tag(c,'Lava',121,190,'#ffd297');line(c,162,209,329,190,'#ffc370',2)}
 if(t<3){tag(c,'Vent',270,111);arrow(c,314,128,391,163,'#fff',3)}
 else{tag(c,'Gas bubbles',567,309);arrow(c,487,309,427,309,'#fff6c8',3)}
 tag(c,sticky<.5?'Runny':sticky>.5?'Sticky':'In between',679,457,'#ffe4bc')
}});

function dino(c,t,scan){
 const down=ease((t-.68)/.68),decay=ease((t-1.21)/1.26),mineral=ease((t-3.5)/2.1);
 const y=270+down*55,sway=sin(t*7)*(1-down)*7;
 const spine=[];
 for(let i=0;i<=53;i++){
  const x=90+11*i;
  let h=i<=22?mix(52,-24,ease(i/22))+sway*(1-i/22):i<=34?-24-10*sin((i-22)/12*Math.PI):-24-(155+sway)*(1-down)*ease((i-34)/17)+down*40*ease((i-34)/18);
  spine.push([x,y+h])
 }
 const [X,Y]=spine[53],bone=mineral>.55?'#ffcf79':'#ffeebf';
 const legs=[];
 for(let j=0;j<4;j++){
  const x=[350,441,327,464][j],side=j%2?1:-1,offset=12*sin(t*9+j*3)*(1-down);
  legs.push([[x,y+3],[x+offset+side*(down*35+6),y+48-down*24],[x+side*(down*76+7)+offset,387-32*down]])
 }
 c.save();c.globalAlpha=1-decay;
 for(let i=0;i<2;i++)stroke(c,legs[i],'#155d59',33);
 for(let i=0;i<53;i++){
  const w=i<23?4+1.65*i:i<=34?45:18+34*(1-ease((i-34)/13));
  stroke(c,[spine[i],spine[i+1]],'#35a897',w)
 }
 ellipse(c,392,y,106,67,paint(c,y-60,y+45,'#54b9a5','#209386','#76c599'));
 for(let i=2;i<4;i++){
  stroke(c,legs[i],'#369f8d',36);
  ellipse(c,legs[i][2][0]+4,legs[i][2][1],23,11,'#389f8f')
 }
 for(let i=0;i<7;i++)ellipse(c,331+i*20,y-37+sin(i*2)*8,8,5,'#106e6b');
 ellipse(c,X+9,Y,36,23,'#44b49e');ellipse(c,X+31,Y+6,21,14,'#6fc8aa');
 circle(c,X+7,Y-6,6,'#f6d764');circle(c,X+9,Y-6,3,'#152742');
 line(c,X+22,Y+12,X+46,Y+9,'#184657',2);
 c.restore();
 c.save();c.globalAlpha=decay+(1-decay)*scan*.7;
 function joint(a,b,w){
  stroke(c,[a,b],'#563a2a',w+3);stroke(c,[a,b],bone,w);
  for(const point of [a,b])circle(c,...point,w*.72,bone)
 }
 for(const leg of legs){joint(leg[0],leg[1],11);joint(leg[1],leg[2],8);joint(leg[2],[leg[2][0]+17,leg[2][1]],6)}
 for(let i=0;i<53;i++)joint(spine[i],spine[i+1],i<21?3+i*.27:i>34?7:12);
 for(let i=0;i<10;i++){
  const x=331+i*14,h=35+40*sin(Math.PI*i/10);
  const rib=[[x,y-27],[x+12,y-10],[x+17,y+9],[x+13,y+h-36],[x+7,y+h-28]];
  stroke(c,rib,'#664632',8);stroke(c,rib,bone,5)
 }
 ellipse(c,X+14,Y,30,18,bone);box(c,X+12,Y,40,14,5,bone);
 circle(c,X+8,Y-5,7,'#443125');circle(c,X+40,Y+6,3,'#443125');
 line(c,X+15,Y+9,X+43,Y+10,'#75462a',2);
 c.restore()
}
lesson({id:'fossil',title:'How does a dinosaur become a fossil?',group,control:['See through rock',0,100,55,'%'],
 sources:[['Natural History Museum · How fossils form','https://www.nhm.ac.uk/discover/how-are-fossils-formed.html'],['Natural History Museum · Discovering fossils','https://www.nhm.ac.uk/discover/what-happens-when-you-find-a-dinosaur.html']],
 steps:[
 ['One lucky find','Millions of years ago, a dinosaur walks by a river. Most animals leave no fossils behind. Let’s follow one dinosaur whose bones have an unusual journey.'],
 ['The river covers the bones','After the dinosaur dies, a flood washes sand and mud over it. Quick burial can protect its remains from hungry animals and from being carried away.'],
 ['What stays behind?','Soft parts usually rot away. Hard parts such as teeth and bones last longer. Move the slider to peek through the mud and spot the backbone.'],
 ['More layers pile up','Every flood can leave a new layer of tiny pieces called sediment. Over a very long time, weight presses the grains closer together. Minerals can cement them into rock.'],
 ['Water sneaks inside','Even a hard bone has tiny spaces in it. Underground water carrying dissolved minerals seeps into those spaces. The circle shows a much bigger view inside the bone.'],
 ['Crystals keep the shape','Minerals left by the water can grow into crystals inside the bone. They help preserve its shape and even tiny details. This is one way a fossil forms.'],
 ['Rock wears away','Moving water and wind slowly wear away the rock above the bones. This wearing away is erosion. After millions of years, part of a fossil can poke out.'],
 ['A story in stone','A scientist spots a piece of bone and records where it lies. Many finds are just fragments. Even a small piece can tell us about life long ago.']
 ],draw(c,t,v,manual){
 const scan=v/100,bury=ease((t-1)/1.05)*130+ease((t-2.55)/1.6)*171;
 const erode=ease((t-6)/1.7),flood=ease((t-.95)*3)*(1-ease((t-2.45)*1.4));
 wash(c,'#175a83','#7bc1c5','#ffdb88');sun(c,134,94,39);
 cloud(c,535+sin(t)*65,90,.56);
 ridge(c,375,157,'#54797d',18);ridge(c,403,93,'#28535c',13);
 const top=x=>399-bury+erode*(160+117*Math.exp(-((x-484)**2)/28000))+5*sin(x*.024+2)+4*sin(x*.04);
 box(c,0,397,800,103,0,paint(c,397,500,'#b06a45','#542e32'));
 c.save();c.globalAlpha=1-ease(t-1);
 for(const x of [62,754]){
  stroke(c,[[x,399],[x-12,321],[x+13,232]],'#443f30',18);
  for(let i=0;i<11;i++){
   const a=TAU*i/11;ellipse(c,x+13+cos(a)*43,231+sin(a)*26,52,10,i%2?'#28826d':'#166558',a)
  }
 }
 ellipse(c,392,395,182,8,'#16312d88');c.restore();
 dino(c,t,scan);
 const rim=[];for(let i=0;i<=160;i++)rim.push([i*5,top(i*5)]);
 c.save();c.globalAlpha=1-scan*.88;poly(c,[[0,500],...rim,[800,500]],'#764031');c.clip();
 const colors=['#995440','#d39155','#ca734e','#9a5843','#dbab74','#ae7858','#935440','#c9996a','#dfa474','#cf7c4c','#b07146','#88504a'];
 for(let i=0;i<12;i++){
  const contour=[];for(let x=0;x<=800;x+=8)contour.push([x,48+i*37+7*sin(x*.018+i)+2*rand(i+x)]);
  stroke(c,contour,colors[i],35);
  stroke(c,contour,'#44291834',3)
 }
 for(let i=0;i<460;i++)ellipse(c,rand(i)*800,rand(i+52)*420+78,rand(i+32)*4+1,2,'#f9d4955d');
 c.restore();stroke(c,rim,'#ffd99b',4);
 if(flood>0){
  c.save();c.globalAlpha=flood*.79;
  const h=top(0)-56;
  box(c,0,h,800,59,0,paint(c,h,h+59,'#79ccdf','#6b7466'));
  for(let i=0;i<95;i++){
   const x=part(t*.79+rand(i))*800;
   ellipse(c,x,h+rand(i+7)*57,4+rand(i+9)*9,2,i%2?'#ce8242':'#ddffff')
  }c.restore()
 }
 if(t>=3.65&&t<6.15){
  for(let i=0;i<17;i++){
   const x=151+rand(i)*424,p=part(t*.72+rand(i+3));
   water(c,x,top(x)+(282-top(x))*p,4+rand(i)*3)
  }
  line(c,442,292,561,178,'#ffeec3',3);
  circle(c,612,137,99,'#ecd3a3','#fff8cf',4);
  const growth=ease((t-4.77)/1.05);
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   if(i*i+j*j>5)continue;
   const x=612+33*i+3*sin(j),y=137+33*j+3*cos(i);
   circle(c,x,y,14,'#216883','#986844',2);
   const r=13*growth;
   poly(c,[[x-r,y],[x-r*.45,y-r],[x+r*.55,y-r],[x+r,y],[x,y+r]],'#e9b436');
   poly(c,[[x-r,y],[x-r*.45,y-r],[x,y]],'#fff4af')
  }
  tag(c,growth>.3?'Mineral crystals':'Tiny spaces',277,165)
 }else if(t<1)tag(c,'Millions of years ago',373,46);
 else if(t<3)tag(c,t<2?'River sediment':'Buried bones',379,100);
 else if(t<6.15)tag(c,'Layer upon layer',375,43);
 else{
  tag(c,'Erosion',393,68);
  for(let i=0;i<29;i++){
   const p=part(t*.87+rand(i)),x=315+p*460;
   circle(c,x,top(x)-6-50*sin(Math.PI*p)*rand(i+3),1+rand(i)*4,'#ecba72')
  }
 }
 tag(c,'See through rock  '+roundScan(scan)+'%',399,462)
}});
function roundScan(v){return Math.round(v*100)}

if(typeof experiment==="function"){
experiment('rain','Ride a drop',[['Journey',0,100,20,p=>p<39?'Vapor':p<60?'Cloud':p<80?'Rain':'River'],['Sun warmth',1,5,4,' / 5']],
 [['Rise',20,5],['Fall',70,3],['Flow',94,2]],
 (p,h)=>'Follow the gold ring. '+(p<39?'The Sun warms the lake. More warmth can speed evaporation. The dots stand for invisible water vapor.':p<60?'Cooling air turns vapor into tiny drops. Drops join inside a cloud.':p<80?'A bigger drop can fall through the rising air. Follow it toward the hill.':'Gravity carries water downhill toward the lake. Slide back to see where your drop started.'),
 (c,s,p,h)=>{
  const t=p<39?1+p/22:p<60?3+(p-39)/10:p<80?5.2+(p-60)/25:6+(p-80)/11;
  science.get('rain').draw(c,t,h,s);
  const pos=p<39?[145+327*(p/39)**2,380-248*p/39]:p<60?[472+24*sin(s*2),115]:p<80?[480,139+(p-60)*12]:stream(.34+.66*(p-80)/20);
  circle(c,...pos,21+3*sin(s*4),null,'#ffe779',5);circle(c,...pos,6,'#fff')
 },(x,y,set)=>set(0,x/8));
experiment('thunder','Race the boom',[['Storm distance',1,5,3,' mi'],['Since flash',0,26,12,' s']],
 [['Flash',3,0],['Arrives',3,15],['Farther',5,15]],
 (m,d)=>'Hot air expands suddenly and pushes hard on nearby air. That pressure wave makes the boom. '+(d<5*m?'About '+(5*m-d)+' seconds to the house. Move time forward.':'The wave reached the house after about '+5*m+' seconds.')+' In a real storm, stay indoors.',
 (c,s,m,d)=>science.get('thunder').draw(c,4.1+s*.02,m,d),
 (x,y,set)=>set(0,(x-112)/116));
experiment('volcano','Run an eruption',[['Stickiness',1,5,4,' / 5'],['Trapped gas',0,100,85,'%']],
 [['Flow',1,18],['Fizzy',3,63],['Ash cloud',5,97]],
 (v,g)=>v<3?'Runny lava can travel far. Gas can escape more easily. Try trapping more gas and thickening the magma.':g<43?'Thick magma alone does not guarantee a big blast. Add trapped gas and watch the ash cloud.':'Expanding bubbles can break thick magma into ash. Lower the gas while keeping the stickiness the same. This model simplifies real eruptions.',
 (c,s,v,g)=>science.get('volcano').draw(c,5.8+s*.31,v,g/100),
 (x,y,set)=>set(1,(455-y)/4));
experiment('fossil','Uncover bones',[['Passage of time',0,80,51,v=>v<10?'Life':v<35?'Burial':v<60?'Minerals':'Erosion'],['See through rock',0,100,38,'%']],
 [['Bury',24,12],['Minerals',52,76],['Erode',78,0]],
 (p,v)=>p<10?'Find the dinosaur beside the river. Move time forward to see what can happen after it dies.':p<35?'Sediment covers the bones. Increase the see-through setting to find the skeleton under the riverbed.':p<60?'Water brings dissolved minerals into tiny spaces in bone. Look inside the circle to see crystals form.':'Rock wears away. Set the rock to solid and watch for the first bone to appear. Only part of the skeleton may be visible.',
 (c,s,p,v)=>science.get('fossil').draw(c,p/10,v),(x,y,set)=>set(1,100-y/5));

}
})();

