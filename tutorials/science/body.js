// Cutaway models. Coordinates are illustrative, and time is compressed.
(()=>{
const {sin,cos,PI,exp,floor}=Math;
const group='Your Body',gold='#ffd675',mint='#8bf3e6',blue='#81d9ff',pink='#ff998e',white='#fff4da',ink='#101f35';
const digest=['NIDDK · Your digestive system','https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works'];
function gradient(c,x,y,X,Y,...colors){
 const p=c.createLinearGradient(x,y,X,Y);
 colors.forEach((color,i)=>p.addColorStop(i/(colors.length-1),color));return p
}
function shape(c,d,fill,stroke,w=2){
 const p=new Path2D(d);
 if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(p)}
 return p
}
function oval(c,x,y,rx,ry,color){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=color;c.fill()
}
function particle(c,x,y,r,color){
 circle(c,x,y,r,color);circle(c,x-.24*r,y-.32*r,.27*r,'#ffffffe0')
}
function bubble(c,x,y,r){
 circle(c,x,y,r,'#55ceff55','#b6f8ff',1.6);
 oval(c,x-.26*r,y-.47*r,.31*r,.15*r,'#ffffffce')
}
function glowDot(c,x,y,r,color){
 glow(c,x,y,r*2.35,color);particle(c,x,y,r,color)
}
function tube(c,d,w,wall,inside){
 shape(c,d,null,'#33162a',w+4);shape(c,d,null,wall,w);shape(c,d,null,inside,w*.63)
}
function track(points,p){
 const a=clamp(p)*(points.length-1),i=Math.min(points.length-2,floor(a)),b=a-i;
 return [mix(points[i][0],points[i+1][0],b),mix(points[i][1],points[i+1][1],b)]
}
function marker(c,x,y,x2,y2,name,color){
 line(c,x,y,x2,y2+3,color,2);circle(c,x,y,4,color);
 c.save();c.font='600 23px Inter,system-ui,sans-serif';const width=c.measureText(name).width;
 box(c,x2<x?x2-3:x2-width-4,y2-32,width+8,29,7,'#0c1a30ed');c.restore();
 label(c,name,x2,y2-17,23,color,x2<x?'left':'right')
}
function head(c){
 shape(c,'M94 466 Q111 387 80 301 L87 191 Q90 158 164 147 L168 114 L146 114 Q126 115 131 94 L122 84 L131 71 L114 67 L132 46 Q140 10 192 10 C249 8 266 71 234 101 L240 145 Q325 150 337 192 L357 298 Q321 363 332 466 Z','#5e819636','#588eabb0',2);
 shape(c,'M135 50 Q145 44 154 48 M138 55 Q145 58 151 55',null,'#a7c8d5',2.5);
 shape(c,'M201 58 Q218 41 216 65 Q215 79 203 81',null,'#98b7cc',2);
 shape(c,'M128 81 Q183 62 201 83 L211 99 L197 111 Q198 88 177 88 L130 91Z','#843746','#eb9289');
 shape(c,'M133 91 Q158 75 184 89 Q158 96 133 91','#fc8777');
 for(let i=0;i<4;i++)box(c,132+i*8,76-i,7,7,2,white);
 // The windpipe branches in front of the food pipe.
 shape(c,'M182 101 Q177 130 179 172',null,'#497f9e',13);
 for(let j=0;j<8;j++)line(c,172,116+j*7,185,116+j*7,'#78a6b9',2);
 tube(c,'M200 90 C218 120 197 170 215 216',19,'#f59d8c','#8e4459')
}
const gut='M172 250 Q140 262 160 292 Q167 309 200 309 L264 309 C290 309 291 338 265 338 L158 338 C133 338 133 367 158 367 L266 367 C290 367 291 397 266 397 L163 397 Q128 397 111 409';
const colon='M111 415 L111 319 Q109 281 136 281 Q200 292 285 281 Q317 277 317 306 L317 390 Q319 425 280 425 H232 Q209 425 209 461';
const bitePath=[[133,84],[165,80],[196,86],[204,111],[205,146],[206,178],[216,214]];
const stomachPath='M203 187 L224 187 Q225 201 237 191 C296 155 332 224 279 259 Q245 281 204 259 Q175 242 161 269 L142 261 Q157 223 190 231 Q215 233 203 187Z';
function belly(c,t,gas=0){
 const p=shape(c,stomachPath,gradient(c,211,183,258,264,'#f98f7e','#b0475c','#e4836b'),'#ffb296',4);
 c.save();c.clip(p);
 const level=gas?212+gas*17:232;
 c.beginPath();c.moveTo(130,280);
 for(let x=130;x<330;x+=2)c.lineTo(x,level+4*sin(x*.11+t*10)+2*sin(x*.24-t*7));
 c.lineTo(330,280);c.fillStyle='#ffbc6299';c.fill();
 for(let j=0;j<12;j++)circle(c,223+j*6+4*sin(j+t*5),246+9*sin(2*j+t*7),1.7,'#ffe78f');
 if(gas>0){
  const r=gas*19;oval(c,252,195+r*.76,r*1.65,r,'#87e7ffdc');
  oval(c,246,194+r*.28,r*.56,r*.19,'#ecffff')
 }
 c.restore()
}
function bite(c,x,y,size,num,amount,t){
 for(let j=0;j<num;j++){
  const radius=amount*Math.sqrt(j/num),angle=j*2.4+t*5;
  particle(c,x+cos(angle)*radius,y+sin(angle)*radius,size*(1-.23*(j%2)),gold)
 }
}
const gutPoints=[[171,250],[153,269],[161,295],[192,309],[231,309],[267,309],[281,323],[268,338],[228,338],[190,338],[151,338],[139,352],[156,367],[209,367],[261,367],[283,380],[267,397],[210,397],[164,397],[111,409]];
const bowelPoints=[[111,409],[111,355],[113,302],[131,282],[180,285],[253,284],[302,285],[317,320],[317,386],[302,417],[269,425],[221,426],[209,461]];
function inset(c,x,y,r,title){
 circle(c,x,y,r,gradient(c,x,y-r,x,y+r,'#183d53','#0a1729'),'#487c94',3);
 label(c,title,x,y-r-42,27,white)
}
function organDetail(c,i,t,num){
 const x=590,y=243,r=133,ph=t%1;
 const names=['Chewing','Muscle wave','Mixing','Digestive juices','Absorption','Water recovery','Waste storage','Two paths'];
 inset(c,x,y,r,names[i]);
 c.save();c.translate(x,y);c.beginPath();c.arc(0,0,r-2,0,TAU);c.clip();
 if(i===0){
  const gap=30+16*cos(t*TAU*4);
  for(const dir of [-1,1])for(let j=-2;j<=2;j++)
   box(c,j*45-22,dir>0?gap:-gap-66,44,66,12,white,'#b9948f',2);
  for(let j=0;j<num;j++)particle(c,74*sin(j*5.8+t*.6),sin(j*2.4+t*12)*gap*.49,10-5*ph,gold);
  for(let j=0;j<7;j++)bubble(c,100*cos(j*1.4+t),55*sin(j*1.4+t),3+j%4)
 }else if(i===1){
  const z=-99+210*((t*2)%1);
  for(const dir of [-1,1]){
   for(let j=-140;j<140;j+=8){
    const w=60-43*exp(-(((j-z+51)/26)**2));
    line(c,dir*w,j,dir*(w+57),j,'#b7576a',10);line(c,dir*w,j,dir*(w+22),j,'#fb9880',7)
   }
  }
  bite(c,0,z,11,num,28,t)
 }else if(i===2||i===3){
  for(let j=0;j<3;j++){
   const angle=t*3+j*TAU/3;
   c.beginPath();c.arc(0,0,112-8*j,angle,angle+1.56);c.strokeStyle='#f69e84';c.lineWidth=12;c.stroke()
  }
  for(let j=0;j<num*2;j++){
   const a=t*6+j*2.31,rr=32+40*Math.sin(j*1.2+t*4);
   particle(c,rr*cos(a),rr*sin(a),i===2?9:5,gold);
   bubble(c,84*cos(a+.3),84*sin(a+.3),i===2?3:7)
  }
 }else if(i===4||i===5){
  box(c,-140,44,280,94,0,'#b1435b');
  if(i===4)for(let j=-2;j<=2;j++){
   box(c,48*j-21,-29,42,98,21,'#ff9077');box(c,48*j-10,-11,20,74,10,'#ba3a5a')
  }else box(c,-140,21,280,28,8,'#ff937a');
  for(let j=0;j<num;j++){
   const p=(t*1.8+j/num)%1;
   const px=48*((j%5)-2)+9*sin(j+6*p),py=-96+p*187;
   if(i===4)particle(c,px,py,5,gold);else bubble(c,px,py,6)
  }
 }else if(i===6){
  shape(c,'M-50 -139 Q-22 -55 -65 -15 Q-77 29 -26 66 L-24 155 H24 L26 66 Q77 29 65 -15 Q22 -55 50 -139', '#8b4347','#ff9e83',22);
  for(let j=0;j<9;j++)oval(c,33*sin(j),-60+11*j+6*sin(t*6+j),17,17,'#b88051');
 }else{
  for(const dir of [-1,1]){
   arrow(c,0,-57,dir*72,31,dir===1?pink:gold,6);
   label(c,dir===1?'Waste':'Fuel',dir*61,58,23,dir===1?pink:gold)
  }
  glowDot(c,0,-60,11+sin(t*8)*2,gold)
 }
 c.restore();
 label(c,['Teeth + saliva','Squeeze from behind','Acid + enzymes','Smaller pieces','Nutrients pass through','Water moves out','Ready to leave','Keep what helps'][i],x,425,24,i===5?blue:gold)
}
lesson({id:'swallow',title:'Where does food go after you swallow it?',group,control:['Pieces in a bite',4,19,12,''],
 sources:[digest,['NIH · Villi in the small intestine','https://www.ncbi.nlm.nih.gov/books/NBK607444/']],
 steps:[
 ['One bite, one long trip','Imagine biting into a sandwich. Your teeth break it up. Spit makes it slippery and starts breaking down starch in the bread. Follow the golden pieces.'],
 ['A moving squeeze','You swallow. The bite slides into your food pipe, or esophagus. Muscles squeeze behind it in a traveling wave. That push has a big name, peristalsis.'],
 ['A stretchy mixing bag','The bite reaches your stomach. Its muscles churn the pieces around with acid and special helpers called enzymes. The sandwich slowly turns into a thick soup.'],
 ['A winding tube','Little squirts of that soup enter your small intestine. Juices from your pancreas and bile made by your liver help break the food into tiny parts.'],
 ['Tiny fingers collect fuel','Millions of tiny bumps called villi line the small intestine. They give nutrients lots of places to pass through the wall. Your blood carries many of them away.'],
 ['Saving water','The leftovers reach the wider tube around the outside. That’s your large intestine. It takes back more water, so the leftovers get thicker as they travel.'],
 ['The last stop','The leftovers become poop. The end of the large intestine, called the rectum, holds it until you’re ready to go. Then it leaves through an opening called the anus.'],
 ['Where did lunch go?','Some of your lunch became fuel and building material for your body. The leftovers traveled all the way out. This speedy trip can take a day or more in real life.']
 ],draw(c,t,v){
 const i=Math.min(7,floor(t)),num=Math.round(v);
 c.lineJoin=c.lineCap='round';head(c);
 tube(c,gut,24,'#ffab89','#bd4d61');tube(c,colon,35,'#ed8282','#913d58');
 for(const [x,y] of [[111,337],[111,375],[317,318],[317,355],[317,390]])line(c,x-13,y,x+13,y,'#ffb7937d',4);
 for(let x=135;x<=297;x+=26)line(c,x,272,x,294,'#ffb7937d',4);
 belly(c,t);
 const pt=i<2?track(bitePath,t<1?.25*t:.25+.75*(t-1)):i<3?[248+27*sin(t*9),231+19*cos(t*9)]:i<5?track(gutPoints,(t-3)/2):i<7?track(bowelPoints,(t-5)/2):[207,343];
 if(i===1){
  const [x,y]=pt;for(const d of [-1,1])arrow(c,x+d*40,y-16,x+d*11,y-16,gold,3)
 }
 if(i<7){
  if(i>=6)particle(c,...pt,10,'#c28653');else bite(c,...pt,i<3?4:3,num,i===2?18:7,t);
  circle(c,...pt,19+3*sin(7*t),null,gold,2)
 }
 if(i===4||i===5||i===7)for(let j=0;j<num;j++){
  const p=(t*1.4+j/num)%1;
  const x=i===5?317:203,y=i===5?351:336;
  particle(c,x+(i===5?1:-1)*(14+49*p),y+33*sin(j)+22*p,3.8,i===5?blue:gold)
 }
 marker(c,214,150,342,150,'Food pipe',i===1?gold:pink);
 marker(c,279,227,438,209,'Stomach',i===2?gold:pink);
 marker(c,262,365,510,393,'Small intestine',i===3||i===4?gold:pink);
 marker(c,299,420,527,480,'Large intestine',i===5?gold:pink);
 organDetail(c,i,t,num)
}});
lesson({id:'burp',title:'Why do we burp?',group,control:['Air bubbles',2,12,7,''],
 sources:[['UCLA Health · How a burp works','https://www.uclahealth.org/medical-services/gastro/esophageal-health/diseases-we-treat/belching-disorders'],['Cleveland Clinic · Belching','https://my.clevelandclinic.org/health/symptoms/belching']],
 steps:[
 ['A hidden passenger','Ever heard a burp sneak out after a big gulp? Every time you swallow, a little air can hitch a ride. Watch the blue bubbles take that trip.'],
 ['Down the food pipe','The air travels down a stretchy tube called the esophagus. That’s the same food pipe your lunch uses. Another tube carries the air you breathe to your lungs.'],
 ['A ring closes','The swallowed air passes through a ring of muscle at the entrance to the stomach. The ring usually squeezes shut again, like the top of a drawstring bag.'],
 ['An air pocket grows','Gas collects near the top of the stomach. A fizzy drink can add extra gas. Its bubbles contain carbon dioxide, which leaves the drink as it warms up.'],
 ['Stretch sends a message','More gas means a bigger pocket. The top of the stomach stretches. Your body senses that stretch and starts an automatic response called a reflex.'],
 ['The way out opens','The ring above the stomach relaxes briefly. Now the trapped gas has a way out. Watch the little blue bubbles move back up the food pipe.'],
 ['Out comes a burp','As the gas reaches the throat, another muscle ring relaxes. The gas rushes out through your mouth. Sometimes it makes a little rumble, and sometimes it’s quiet.'],
 ['Less gas, less stretch','After a burp, the pocket is smaller and the stomach feels less stretched. The muscle rings close again. A burp is one way your body lets extra gas escape.']
 ],draw(c,t,v){
 const i=Math.min(7,floor(t)),num=Math.round(v);
 const gas=(.45+.55*num/12)*ease((t-1.65)/2.8)*(1-ease((t-5)/.85));
 const lower=ease((t-1.54)*5)*(1-ease((t-2.2)*5))+ease((t-4.83)*4)*(1-ease((t-5.53)*3));
 const upper=ease((t-.68)*4)*(1-ease((t-1.3)*4))+ease((t-5.9)*5)*(1-ease((t-6.6)*5));
 c.lineJoin=c.lineCap='round';
 c.save();c.translate(-75,4);c.scale(1.68,1.68);
 head(c);belly(c,t,gas);
 for(const [x,y,n] of [[204,112,upper],[211,188,lower]]){
  for(let d of [-1,1])oval(c,x+d*(5+n*9),y,6,7,'#ffa681')
 }
 const route=[[56,83],...bitePath.slice(0,-1),[212,188],[226,206],[251,201]];
 for(let j=0;j<num;j++){
  const p=t<4?(t-.3*j/num)/2.1:1-(t-5-.34*j/num)/1.61;
  if(p>=0&&p<=1){const [x,y]=track(route,p);bubble(c,x+2*cos(j),y+2*sin(j),4+j%3)}
 }
 if(t>6.45&&t<7.42){
  for(let j=0;j<3;j++){
   const p=((t-6.45)*2+j/3)%1;c.globalAlpha=(1-p)*ease((7.42-t)*3);
   c.beginPath();c.arc(118,83,10+p*42,PI-.65,PI+.65);c.lineWidth=2.6;c.strokeStyle=mint;c.stroke()
  }
 }
 c.restore();
 marker(c,278,253,430,252,'Food pipe',pink);marker(c,381,389,565,465,'Stomach',pink);
 const names=['A gulp','Swallowed air','Closed ring','Extra gas','Stretch','Open ring','A burp','Back to rest'];
 inset(c,618,230,119,names[i]);c.save();c.translate(618,230);c.beginPath();c.arc(0,0,118,0,TAU);c.clip();
 if(i===0||i===3){
  const glass=shape(c,'M-65 -75 H65 L50 82 H-50Z','#5297dc44',blue,4);c.clip(glass);
  box(c,-69,-37,138,131,0,'#0582b9');
  for(let j=0;j<num*2;j++)bubble(c,41*cos(j*4.9+t),79-116*((t*1.8+j*.37)%1),4+j%4)
 }else if(i===4||i===7){
  const n=gas+.03*cos(t*12);
  oval(c,0,0,81+31*n,74+37*n,'#ca627b');
  oval(c,0,0,63+31*n,56+37*n,'#452842');
  bubble(c,0,-17,13+49*n);
  if(i===4)for(const d of [-1,1])arrow(c,d*48,5,d*90,5,gold,5)
 }else{
  const gap=i===2||i===5?lower:i===6?upper:1;
  for(const d of [-1,1]){
   box(c,d*52-18,-130,36,260,6,'#ffb091');
   oval(c,d*(45+33*gap),0,45,37,'#d75764');
   oval(c,d*(43+33*gap),-12,29,11,'#ff9b8d')
  }
  for(let j=0;j<num;j++){
   const p=(t*1.45+j/num)%1,depth=i===1?200*p-100:105-p*(gap*119+70);
   bubble(c,17*cos(j*7),depth,7+j%5)
  }
 }
 c.restore();
 label(c,['Air joins in','Going down','Air stays in','Fizz adds gas','More room','Going up','Out it goes','Less stretch'][i],618,402,23,mint)
}});
lesson({id:'goosebumps',title:'Why do you get goosebumps?',group,control:['Nerve signal',0,100,75,'%'],
 sources:[['NIH · What goosebumps are for','https://www.nih.gov/news-events/nih-research-matters/what-goosebumps-are'],['Cleveland Clinic · Goosebumps','https://health.clevelandclinic.org/why-do-you-get-goosebumps']],
 steps:[
 ['A chilly breeze','Imagine a cool breeze brushing your arm. Suddenly you see tiny bumps where your hairs grow. Let’s zoom in beneath the skin to find out what moved.'],
 ['A pocket for a hair','Each hair grows from a tiny pocket called a follicle. The dark strand sticks out above your skin. Follow it down to see where it starts.'],
 ['A message arrives','Your body senses the cold. Nerves carry a signal to tiny muscles under your skin. These messages travel automatically, even if you’re busy thinking about something else.'],
 ['The tiny tug','Each little muscle connects a hair follicle to the skin nearby. When the muscle gets the signal, it shortens and pulls. Watch the pink band get thicker.'],
 ['Up pops a bump','The tug makes the hair stand up straighter. It also pulls the skin into a small bump. Many muscles tugging together make a whole patch of goosebumps.'],
 ['A furry coat','On an animal with thick fur, raised hairs hold a layer of still air close to the skin. That helps keep heat in. Our thin arm hair traps much less air.'],
 ['A song can do it too','Cold is just one trigger. A surprising sound, a scary story or even a beautiful song can send a similar nerve signal. The very same muscles tug again.'],
 ['And down again','When the signal fades, the muscles relax and the skin smooths out. The hairs lean over again. Now you know what was hiding underneath those little bumps.']
 ],draw(c,t,v){
 const i=Math.min(7,floor(t)),s=v/100;
 const impulse=.08+.92*(ease((t-1.9)/1.37)*(1-ease((t-5.63)/.55))+ease((t-6.2)/.45)*(1-ease((t-7.08)/.74)));
 const pull=clamp(impulse*s*1.2);
 const xs=[166,418,670],base=221;
 const title=['Cold air','Hair follicle','Nerve impulse','Muscle contracts','Hairs rise','Air caught in fur','A musical chill','Muscles relax'][i];
 c.lineJoin=c.lineCap='round';
 label(c,s===0?'Relaxed muscle':title,400,31,26,white);
 for(let k=0;k<6;k++){
  const x=830-(t*220+k*177)%1020,y=70+16*(k%3);
  if(i===6){label(c,'♫',x,y+16*sin(t*8+k),26,gold);continue}
  const alpha=clamp(1-t/3);
  c.save();c.globalAlpha=.16+.72*alpha;
  shape(c,'M'+x+' '+y+'q-54 -12 -125 3q-40 4 -24 -13q10 -9 17 0',null,blue,3);c.restore()
 }
 const surface=x=>base-37*pull*xs.reduce((n,h)=>n+exp(-(((x-h)/36)**2)),0)+2*sin(x/23);
 const contour=[];
 for(let x=0;x<=800;x+=4)contour.push([x,surface(x)]);
 poly(c,[...contour,[800,508],[0,508]],gradient(c,0,base-42,0,500,'#ffc38b','#df896e','#8f4460','#54274e'));
 for(let j=0;j<2;j++)for(let k=0;k<22;k++)oval(c,k*40-16*j,474+j*34+5*cos(k*2),20,18,'#e4965988');
 for(let layer=0;layer<3;layer++){
  const p=new Path2D();
  contour.forEach(([x,y],k)=>k?p.lineTo(x,y+layer*9):p.moveTo(x,y+layer*9));
  c.strokeStyle=['#ffdcc1','#ffac86','#af5962'][layer];c.lineWidth=10;c.stroke(p)
 }
 for(let j=0;j<3;j++){
  const x=xs[j],y=surface(x),a=.68-pull*.61,tip=137;
  const rootX=x+Math.sin(a)*111,rootY=y+Math.cos(a)*143;
  const anchor=x-99,joinX=mix(rootX,x,.33),joinY=mix(rootY,y,.33);
  const ax=anchor,ay=surface(anchor)+33;
  const nx=mix(ax,joinX,.47),ny=mix(ay,joinY,.47);
  const nerve='M'+(x-104)+' 500 C'+(x-108)+' 401 '+(x-166)+' 359 '+nx+' '+ny;
  shape(c,nerve,null,'#69384c',9);shape(c,nerve,null,'#ffcf62',4);
  for(let k=0;k<3;k++){
   const p=(t*2.95+k*.33)%1,b=1-p;
   const X=b**3*(x-104)+3*b*b*p*(x-108)+3*b*p*p*(x-166)+p**3*nx;
   const Y=b**3*500+3*b*b*p*401+3*b*p*p*359+p**3*ny;
   glowDot(c,X,Y,2+4*s*impulse,gold)
  }
  line(c,ax,ay,joinX,joinY,'#a3234d',15+9*pull);
  line(c,ax,ay,joinX,joinY,'#ff556b',11+9*pull);
  line(c,ax,ay-3,joinX,joinY-3,'#ffa8a6',3);
  line(c,x,y+6,rootX,rootY,'#963948',43);line(c,x,y+6,rootX,rootY,'#ffd0a7',36);
  oval(c,rootX,rootY,22,27,'#ffbc9c');oval(c,rootX,rootY,13,17,'#483045');
  line(c,rootX,rootY,x,y,'#432f40',14);
  const tipX=x-sin(a)*tip,tipY=y-cos(a)*tip;
  shape(c,'M'+(x-7)+' '+(y+3)+' Q'+(x-62*sin(a)-13)+' '+(y-55)+' '+tipX+' '+tipY+' Q'+(x-62*sin(a))+' '+(y-54)+' '+(x+7)+' '+(y+3)+'Z','#432f40','#ffb184',1);
  if(i===5){
   for(let k=-8;k<=8;k++){
    const h=96+14*sin(k);
    line(c,x+11*k,surface(x+11*k),x+11*k-h*sin(a),surface(x+11*k)-h*cos(a),k%2?'#d79568':'#855756',5)
   }
   for(let k=0;k<4;k++)bubble(c,x+49*cos(k*2+t),y-42+16*sin(k+t*4),7)
  }
 }
 for(const [x,txt,color] of [[119,'Nerve',gold],[391,'Muscle','#ffb7c3'],[667,'Follicle',white]]){
  box(c,x-84,417,168,48,15,'#24182ace');label(c,txt,x,441,23,color)
 }
 // Pointers identify parts of three neighboring hair units.
 line(c,119,417,64,388,gold,2);circle(c,64,388,4,gold);
 const x=418,y=surface(x),angle=.68-pull*.61;
 const mx=mix(x-99,x+.67*111*sin(angle),.47),my=mix(surface(x-99)+33,y+.67*143*cos(angle),.47);
 line(c,391,417,mx,my,'#ffb7c3',2);circle(c,mx,my,4,'#ffb7c3');
 line(c,667,417,670+111*sin(angle),surface(670)+143*cos(angle),white,2)
}});
lesson({id:'eyes',title:'How do your eyes see color?',group,control:['Light wavelength',420,680,575,' nm'],
 sources:[['National Eye Institute · How the eyes work','https://www.nei.nih.gov/eye-health-information/healthy-vision/how-eyes-work'],['NIH · Cones and color vision','https://www.ncbi.nlm.nih.gov/books/NBK11059/']],
 steps:[
 ['A moving beam','What turns a ray of light into a color you can see? Follow the glowing dots from a lamp into this sideways view of an eye.'],
 ['Light comes in waves','Light can bounce off things and into your eyes. Waves of light come in different lengths. Watch the lamp sweep from shorter blue waves toward longer red ones.'],
 ['Through the pupil','The clear front of your eye bends the light. Then it goes through a round opening called the pupil. The colored ring around that opening is the iris.'],
 ['Bringing light into focus','A clear lens behind the pupil helps focus the light on the retina. That’s a thin layer of light sensors along the inside back wall of your eye.'],
 ['Meet the cones','Most people have three kinds of color sensors called cones. Each kind responds best to a different range of wavelengths. Watch the three bars change with the light.'],
 ['A pattern of signals','Yellow light can wake up both medium and long wavelength cones quite strongly. Short wavelength cones hardly respond. The pattern across all three is a clue to the color.'],
 ['A message to your brain','The retina compares signals from different cones. Messages travel along the optic nerve to the brain. Your brain uses those clues to build the colors you see.'],
 ['Why colors fade at night','In dim light, other sensors called rods do most of the work. They pick up faint light well. Without much help from cones, colors become harder to tell apart.']
 ],draw(c,t,v,light){
 const scan=ease((t-.7)/.4)*(1-ease((t-1.81)/.48))+.8*ease((t-3.75)/.45)*(1-ease((t-4.8)/.35));
 const wavelength=light!==undefined?v:mix(v,434+211*(.5-.5*cos(TAU*(t-1))),scan*.9);
 const day=light??1-ease((t-7.03)/.8)*.91;
 const hue=wavelength<490?mix(270,182,(wavelength-420)/70):wavelength<560?mix(182,78,(wavelength-490)/70):mix(78,0,clamp((wavelength-560)/79));
 const color='hsl('+hue+' 98% 64%)';
 const strengths=[443,534,565].map((peak,i)=>day*exp(-.5*((wavelength-peak)/[27,41,50][i])**2));
 c.lineJoin=c.lineCap='round';
 shape(c,'M519 207 C580 211 598 183 655 188',null,'#ce836c',34);
 shape(c,'M519 207 C580 211 598 183 655 188',null,'#ffd699',19);
 circle(c,400,185,136,gradient(c,396,48,396,319,'#f7efda','#b0cce2','#6a89a9'));
 circle(c,400,185,123,'#ae4c53');
 circle(c,400,185,115,gradient(c,356,77,418,310,'#144268','#0b1a36','#244568'),'#ffa881',7);
 shape(c,'M288 111 Q225 185 288 260 Q309 248 309 185 Q310 124 288 111Z','#75d8ff87','#d7f9ff',5);
 for(const d of [-1,1])line(c,300,185+d*84,300,185+d*(35+13*(1-day)),mint,12);
 oval(c,335,185,25,70,'#97d3ed');oval(c,339,185,16,66,'#d7f5ff');
 c.save();c.globalAlpha=.37+.63*day;
 for(const d of [-1,0,1]){
  const ray=[[80,185],[258,185+35*d],[335,185+19*d],[510,185]];
  for(let j=0;j<3;j++)line(c,...ray[j],...ray[j+1],color,2.8);
  for(let j=0;j<6;j++)particle(c,...track(ray,(t*1.34+j/6)%1),4,color)
 }
 glowDot(c,510,185,8,gold);c.restore();
 box(c,25,143,62,84,14,'#6e8b9e','#eaffff');oval(c,84,185,16,42,color);
 label(c,'Light',74,104,24,white);
 for(let x=29;x<228;x+=2){
  const wave=u=>282+14*sin((u-t*140)*.125*500/wavelength);
  line(c,x,wave(x),x+2,wave(x+2),color,3)
 }
 label(c,Math.round(wavelength)+' nm',128,320,21,color);
 marker(c,334,118,237,61,'Lens',white);
 marker(c,493,118,570,63,'Retina',pink);
 label(c,'Optic nerve',585,254,21,gold);
 shape(c,'M648 157 C627 132 644 103 674 105 C691 75 729 90 733 103 C771 101 789 136 770 157 C794 190 755 207 742 204 C717 238 681 214 671 206 Q621 215 648 157Z',gradient(c,650,93,748,230,'#ffbba0','#c45670'),'#ffc3b0',4);
 for(const d of ['M651 154 Q675 157 675 118 M671 143 Q698 137 699 166 Q700 187 680 191','M714 103 Q697 117 720 139 Q747 156 727 186 Q721 202 699 196','M755 118 Q740 141 758 147 M765 173 Q739 171 749 191'])shape(c,d,null,'#903959',6);
 for(let j=0;j<5;j++)particle(c,...track([[531,207],[573,204],[610,191],[647,187],[686,168]],(t*1.67+j/5)%1),3+3*day,gold);
 label(c,'Brain',707,55,23,white);
 const coneColors=['#90b0ff','#82f6bf','#ff897e'];
 for(let j=0;j<3;j++){
  const x=29+254*j,col=coneColors[j],val=strengths[j];
  box(c,x,355,234,120,17,'#122742','#2f4f6a');
  poly(c,[[x+22,376],[x+31,376],[x+42,421],[x+12,421]],col);
  oval(c,x+27,427,15,19,col);line(c,x+27,438,x+27,458,col,6);
  label(c,['Short','Medium','Long'][j]+' cones',x+57,392,21,col,'left');
  box(c,x+56,420,160,18,9,'#04111d');
  if(val>.005)box(c,x+56,420,160*val,18,9,col)
 }
}});

if(typeof experiment==="function"){
experiment('swallow','Follow a bite',[
 ['Food journey',0,699,234,v=>['Mouth','Food pipe','Stomach','Small intestine','Small intestine','Large intestine','Rectum'][floor(v/100)]],
 ['Pieces',4,19,12,'']],
 [['Swallow',144,6],['Mix',255,12],['Absorb',445,15]],
 (p,n)=>['Chewing breaks food apart. Slide forward to watch the bite move, or tap an organ.','The food pipe squeezes behind your bite. It can push food along even when you lie down.','Muscles mix the pieces with juices. The stomach sends out a little at a time.','Food is turning into tiny building blocks. Look for the gold dots.','Tiny folds take in nutrients. Some pass into your blood while leftovers keep moving.','The larger outer tube collects water. Follow the blue drops moving out.','Waste waits here until you go to the bathroom. The real journey can take a day or more.'][floor(p/100)],
 (c,s,p,n)=>science.get('swallow').draw(c,p/100,n),
 (x,y,set)=>{if(x<360)set(0,y<104?40:y<188?150:y<265?245:y>408?655:x<137||x>295||y<302?560:450);else set(0,y*1.398)});
experiment('burp','Trace a bubble',[['Air bubbles',2,12,9,''],['Trip',0,700,420,p=>p<210?'Going down':p<500?'Inside':p<665?'Going up':'Out']],
 [['Gulp',4,110],['Stretch',12,465],['Burp',12,618]],
 (n,p)=>p<210?'Air can hitch a ride when you swallow. Slide the trip forward and watch the rings open.':p<500?'Compare two bubbles with twelve. More gas stretches the stomach. Watch the lower ring as you move toward a burp.':p<665?'The ring relaxes. Air travels up the same tube the food went down.':'The gas escapes through your mouth. The stomach can relax again.',
 (c,s,n,p)=>science.get('burp').draw(c,p/100,n),(x,y,set)=>set(1,x*7/8));
experiment('goosebumps','Raise the hairs',[['Nerve signal',0,100,64,'%'],['Hair cover',0,1,0,v=>v?'Thick fur':'Sparse']],
 [['Relax',0,0],['Chill',86,0],['Add fur',86,1]],
 (v,fur)=>v<8?'The red muscle is relaxed. Drag up on the hairs and look just below the skin.':fur?'Raised fur traps a layer of air that slows heat loss. Compare it with our sparse hair at the same signal strength.':'A nerve tells each tiny red muscle to shorten. It tips the hair upright and pulls the skin into a bump. Try adding fur.',
 (c,s,v,fur)=>science.get('goosebumps').draw(c,(fur?5.1:4.1)+.49*(.5-.5*cos(s*2)),v/1.2),
 (x,y,set)=>set(0,(390-y)/3));
experiment('eyes','Mix light signals',[['Wavelength',420,680,530,' nm'],['Light level',0,100,93,'%']],
 [['Blue',455,100],['Yellow',580,100],['Dim',580,7]],
 (v,l)=>l<15?'In very dim light the cone signals fade. Rods help us see shapes, but tell us little about color.':
 'Sweep left to right across the eye. '+(v<485?'Short waves excite the short-wave cones most here.':v<595?'Notice how two or more bars can rise together. Your brain compares their signals.':'The long-wave cones respond more than the other two.')+' Lower the light. What changes?',
 (c,s,v,l)=>science.get('eyes').draw(c,6+s*.25,v,l/100),
 (x,y,set)=>set(0,420+260*x/800));

}
})();
