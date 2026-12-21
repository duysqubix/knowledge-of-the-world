// Everyday mysteries. All positions follow the playhead in both directions.
(()=>{
const group='Everyday Mysteries', {sin,cos,abs,PI}=Math;
const mint='#8cf4dc', gold='#ffdb88', blue='#98d6ff', white='#f4f9ff';
function grad(c,x,y,X,Y,...colors){
 const s=c.createLinearGradient(x,y,X,Y);
 colors.forEach((color,i)=>s.addColorStop(i/(colors.length-1),color));return s
}
function oval(c,x,y,w,h,fill,angle=0){
 c.fillStyle=fill;c.beginPath();c.ellipse(x,y,w,h,angle,0,TAU);c.fill()
}
function fade(c,k,fn){
 if(k<=0)return;c.save();c.globalAlpha*=clamp(k);fn();c.restore()
}
function dash(c,x,y,u,v,color){
 c.save();c.setLineDash([6,6]);line(c,x,y,u,v,color,2);c.restore()
}
function space(c,top,bottom){
 c.fillStyle=grad(c,0,0,0,500,top,bottom);c.fillRect(0,0,800,500)
}
function bracket(c,x,y,Y,text){
 line(c,x,y,x,Y,white,2);
 for(const z of [y,Y])line(c,x-7,z,x+7,z,white,2);
 label(c,text,x-16,(y+Y)/2,23,white,'right')
}
lesson({id:'ice',title:'Why does ice float?',group,
 control:['Cube edge',3,8,6,'cm'],
 sources:[['USGS · Water density','https://www.usgs.gov/water-science-school/science/water-density'],['US Naval Academy · Buoyancy','https://www.usna.edu/NAOE/_files/documents/Courses/EN400/02.02_Ch_2_AY23.pdf#page=7']],
 steps:[
 ['An icy surprise','An ice cube is solid, yet it bobs at the top of a drink. Look closely at the waterline. How much of the cube actually sticks out?'],
 ['Zoom into the water','All water is made of tiny pieces called molecules. In liquid water they move around and slip past one another. Watch them in the round window.'],
 ['Freezing leaves spaces','As water freezes, its molecules link into an open pattern. See the gaps in the ice crystal? This close-up exaggerates the gaps to help us spot them.'],
 ['The same water spreads out','A batch of water takes up about nine percent more space when frozen. Density tells us how much mass fits into a space. Ice has a lower density.'],
 ['A push from below','Gravity pulls the cube down. Water presses against it from every side, but the pressure is stronger deeper down. That gives the ice an upward push called buoyancy.'],
 ['A floating balance','The cube pushes water out of its way. When that water would weigh as much as the ice, the upward push balances gravity. The cube can float.'],
 ['A bigger cube','Watch the ice grow. It weighs more, so it must push more water aside. About nine tenths still sits underwater, even when the cube changes size.'],
 ['A lid on a lake','Ice floats for the same reason on a lake. As the surface freezes, the ice forms a lid that slows heat loss. Fish can keep swimming below.']
 ],
 draw(c,t,v){
  space(c,'#091735','#70bdd4');
  for(let row=0;row<2;row++)for(let i=0;i<10;i++){
   const x=i*100-45,y=58+row*42+22*sin(i*83+row);
   poly(c,[[x-160,200],[x,y],[x+130,200]],row?'#33729a':'#285484');
   poly(c,[[x,y],[x-42,y+(200-y)*.26],[x-14,y+16],[x+5,y+28],[x+11,y+17],[x+42,y+(200-y)*.32]],'#d4eff6')
  }
  const water=159, lake=ease((t-6.86)*2.1);
  const size=(72+v*19)*(1+.16*sin((t-6.5)*TAU)*ease((t-5.96)*7)*ease((7-t)*8));
  const x=mix(380,217,ease((t-.8)*3)) , y=water-size*.083+sin(t*15)*2;
  spaceBelow();
  function spaceBelow(){
   c.fillStyle=grad(c,0,159,0,500,'#148caf','#0a4a73','#041733');c.fillRect(0,159,800,341);
   for(let i=0;i<18;i++){
    const p=50*i+18*cos(t*3+i);
    poly(c,[[p,159],[p+18,159],[p-20,500],[p-178,500]],'#6de4ff0a')
   }
   for(let i=0;i<35;i++){
    const p=12+i*23+4*sin(t*6+i),h=485-(i*47+t*27)%322;
    circle(c,p,h,1.5+i%5,'#b0edff14','#b0edff50',1)
   }
  }
  fade(c,1-lake,()=>{
   box(c,x-size/2,y,size,size,13,grad(c,x-70,y,x+65,y+size,'#fff','#97efff','#57bcdb','#c1f4ff'),'#ebffff',3);
   box(c,x-size/2+10,y+11,size-20,size-22,10,'#67bddd6b','#eaffffbb',2);
   for(let i=0;i<18;i++){
    const u=x+size*.35*sin(74*i),w=y+size*(.52+.31*cos(39*i));
    circle(c,u,w,2+i%5,'#ffffff2a','#ecfbff88',1)
   }
   poly(c,[[x-size*.35,y+size*.8],[x+size*.25,y+9],[x+size*.34,y+9],[x-size*.35,y+size*.94]],'#ffffff36');
   bracket(c,x-size/2-15,y,y+size*.995,'Ice')
  });
  for(let i=0;i<800;i+=4){
   const k=p=>water+sin(p/31+t*6)*1.8;
   line(c,i,k(i),i+4,k(i+4),'#e8ffff',3)
  }
  fade(c,1-ease((t-.75)*4),()=>{
   label(c,'Above water',608,61,26,white);arrow(c,597,82,x+size*.44,y+5,gold,3);
   label(c,'Mostly below',628,365,28,mint);arrow(c,596,340,x+size*.5,y+size*.72,mint,3)
  });
  fade(c,ease((t-.81)*5)*(1-ease((t-3.85)*5)),()=>{
   const k=ease((t-1.82)*1.7)*(1-ease((t-3.4)*3));
   const X=580,Y=239;
   line(c,337,243,404,243,white,3);
   circle(c,X,Y,174,'#0c2847','#aff6ff',4);
   circle(c,X,Y,165,'#16415a','#4086a5',1);
   // Six-member rings in a 2-D slice of the lattice.
   const pts=[],pairs=[];
   for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
    const u=1.5*i,w=Math.sqrt(3)*(j+i*.5);
    if(Math.hypot(u,w)>2)continue;
    const ids=[];
    for(let n=0;n<6;n++){
     const a=u+cos(n*PI/3),b=w+sin(n*PI/3);
     let id=pts.findIndex(([x,y])=>abs(x-a)+abs(y-b)<.01);
     if(id<0){id=pts.length;pts.push([a,b])}
     ids.push(id)
    }
    ids.forEach((p,n)=>pairs.push([p,ids[(n+1)%6]]))
   }
   const dots=pts.map(([x,y],i)=>[X+x*(39+12*k)+(1-k)*14*sin(i*32+9*t),Y+y*(39+12*k)+(1-k)*14*cos(i*57+7*t)]);
   fade(c,k,()=>{for(const [a,b] of pairs)line(c,...dots[a],...dots[b],'#8bf3ff',3)});
   for(const [i,[u,w]] of dots.entries()){
    c.save();c.translate(u,w);c.rotate(i*17+t*(1-k));circle(c,0,0,11,'#32bcef','#9af0ff',1.5);
    for(const s of [-1,1])circle(c,9*s,-7,5.4,'#f1fbff');c.restore()
   }
   label(c,k>.5?'Open crystal pattern':'Moving molecules',X,451,26,white)
  });
  fade(c,ease((t-3.83)*5)*(1-lake),()=>{
   const len=size*.47;
   for(let i=0;i<2;i++){
    const u=477+i*177,dir=i?-1:1;
    label(c,i?'Water':'Gravity',u,92,28,i?mint:gold);
    const span=len*(1+.02*sin(t*8));
    arrow(c,u,260-dir*span*.5,u,260+dir*span*.5,i?mint:gold,9);
    label(c,i?'Pushes up':'Pulls down',u,392,25,i?mint:gold)
   }
   label(c,'Balanced forces',563,450,25,white)
  });
  fade(c,lake,()=>{
   for(let i=-1;i<9;i++)box(c,i*104,151,109,62+4*cos(i),8,'#b9f0fc','#eaffff',2);
   label(c,'Floating ice',400,181,26,'#16344b');
   for(let i=0;i<5;i++){
    const px=56+i*145+(t-7)*48,py=317+56*sin(i*344+t*3);
    poly(c,[[px-20,py],[px-56,py-20],[px-56,py+20]],'#ed8850','#df7743',1);
    oval(c,px,py,41,19,'#ffb661');circle(c,px+24,py-4,4,'#061930');
    oval(c,px-6,py+7,13,6,'#eb7441',-.42)
   }
   label(c,'Liquid water',400,450,28,white)
  })
 }
});

lesson({id:'magnets',title:'How do magnets stick?',group,
 control:['Gap between ends',0,12,3,'cm'],
 sources:[['Science World · Magnets','https://www.scienceworld.ca/resource/magnets/'],['NASA · Magnetic domains','https://science.gsfc.nasa.gov/attic/sunearthday.nasa.gov/Mapping_Magnetic_Influence.pdf#page=4']],
 steps:[
 ['The invisible tug','Two magnets can pull together across empty space. Even before they touch, each feels a force from the other. The yellow arrows show the direction of that force.'],
 ['Two special ends','A bar magnet has two poles. We call one north and the other south. Look at the letters on the ends facing each other. Which ones meet?'],
 ['Map the field','The tiny needles show the direction a compass would point nearby. Together they map an invisible magnetic field. The field is strongest near the ends of each bar.'],
 ['Turn one around','Watch the right bar turn over. Two north poles now face each other. The pull turns into a push. Two south poles would push apart too.'],
 ['Distance matters','As the bars move apart, their push gets weaker. Notice the force arrows shortening. Flip one bar back and the opposite poles pull toward each other again.'],
 ['Inside a fridge door','A fridge magnet can stick to a steel door. Inside the steel are tiny magnetic regions called domains. Imagine each one as a little magnet with its own direction.'],
 ['A temporary magnet','The nearby magnet makes more domains line up with its field. The closest part of the steel acts like an opposite pole. That makes the two pull together.'],
 ['A magnet test','Even an unmagnetized steel door can attract either end of a magnet. Wood and plastic hardly respond. Watch what changes when the steel gives way to wood.']
 ],
 draw(c,t,v){
  space(c,'#06172e','#122e46');
  const turn=PI*(ease((t-2.95)*2.5)-ease((t-4.62)*2.8));
  const steel=ease((t-4.9)*4),wood=ease((t-7.24)*2.6);
  const align=ease((t-5.84)*2.3)*(1-wood);
  const gap=22*abs(sin(turn))+v*18+90*ease((t-3.74)*3)*ease((4.88-t)*4)*(1-v/12);
  const d=gap*.5+101,x=400-d,u=400+d,y=238;
  const pull=cos(turn);
  // Field direction from pairs of opposite point poles, in a plane.
  const poles=[[x+88,y,1],[x-88,y,-1],[u-88*pull,y-88*sin(turn),-mix(1,align,steel)],[u+88*pull,y+88*sin(turn),mix(1,align,steel)]];
  for(let a=25;a<800;a+=26)for(let b=79;b<405;b+=26){
   let fx=0,fy=0;
   for(const [px,py,k] of poles){
    const r=Math.hypot(a-px,b-py)+.1;
    fx+=(a-px)*k/r**3;fy+=(b-py)*k/r**3
   }
   const r=Math.hypot(fx,fy),z=5+4*clamp(r*4800);
   c.save();c.translate(a,b);c.rotate(Math.atan2(fy,fx));
   c.globalAlpha=.38+.32*clamp(r*4500)+.14*sin(a*.03+b*.08-t*6);
   poly(c,[[-z,0],[0,-2],[0,2]],'#5f92d5');
   poly(c,[[z,0],[0,-2],[0,2]],mint);c.restore()
  }
  function magnet(mid,angle){
   c.save();c.translate(mid,y);c.rotate(angle);
   for(const dir of [-1,1]){
    const x=dir===1?0:-100;
    const array=dir===1?['#fb9082','#ef4e52','#af1b45']:['#6cf5eb','#06a7cf','#195a9e'];
    box(c,x,-44,100,88,6,grad(c,x,-44,x,44,...array),'#08152c',2);
    box(c,x+5,-40,90,4,2,'#fff7');
    c.save();c.translate(x+50,0);c.rotate(-angle);label(c,dir===1?'N':'S',0,0,38,white);c.restore()
   }
   c.restore()
  }
  magnet(x,0);
  fade(c,1-steel,()=>magnet(u,turn));
  fade(c,steel,()=>{
   box(c,u-100,y-60,200,120,11,grad(c,u,y-60,u,y+60,'#a5c1df','#446784','#a1b7ca'),white,2);
   for(let j=0;j<3;j++)for(let i=0;i<5;i++){
    const X=u-76+i*38,Y=y-38+j*38,a=(1-align*(1-v*.035))*(PI*sin(i*12+j*31));
    circle(c,X,Y,17,'#12364c');
    arrow(c,X-10*cos(a),Y-10*sin(a),X+10*cos(a),Y+10*sin(a),mint,3)
   }
   fade(c,wood,()=>{
    box(c,u-100,y-60,200,120,11,grad(c,u,y-60,u,y+60,'#ffe2af','#bf7941','#fdd48c'),'#ffd497',2);
    for(let i=0;i<13;i++)for(let j=-88;j<88;j+=4)line(c,u+j,y-52+i*8+4*cos(j/23+i),u+j+4,y-52+i*8+4*cos((j+4)/23+i),'#9d583d99',1.5)
   })
  });
  const amount=(1/(1+gap/68))*(78+7*sin(t*10)),force=pull*mix(1,align,steel);
  if(abs(force)>.12)for(const dir of [-1,1]){
   const mid=400+dir*d;
   arrow(c,mid+dir*amount*force*.66,347,mid-dir*amount*force*.66,347,gold,7)
  }
  label(c,steel>.5?(wood>.5?'Magnet + wood':'Magnet + steel'):'Two bar magnets',400,39,30,white);
  const caption=wood>.65?'Almost no pull':t>=5&&t<6?'Tiny magnetic regions':abs(pull)<.25?'Turning…':pull>0?'Attract  ·  pull together':'Repel  ·  push apart';
  label(c,caption,400,452,30,gold)
 }
});

lesson({id:'sound',title:'What is sound, actually?',group,
 control:['Pitch',120,600,300,'Hz'],
 sources:[['Science Learning Hub · Sound waves','https://www.sciencelearn.org.nz/resources/2814-sound-visualising-sound-waves'],['Science Learning Hub · Amplitude and frequency','https://www.sciencelearn.org.nz/images/graphs-of-sound-waves'],['NASA · Pressure waves','https://science.nasa.gov/wp-content/uploads/2023/09/Electromagnetic_Math.pdf#page=24']],
 steps:[
 ['A moving speaker','Inside a speaker is a cone that wiggles back and forth. That motion starts a sound wave. This silent, slow-motion view makes the wiggles easy to follow.'],
 ['A crowd of air','Air is made of tiny moving particles. As the cone pushes forward, it crowds the nearby air together. Watch the bright bands form in front of the speaker.'],
 ['Push, then spread','When the speaker moves back, the air spreads out. Crowded bands and spread-out bands travel along. The crowded parts have higher air pressure.'],
 ['Follow one dot','Follow the yellow dot between its marks. It moves to and fro while the wave travels across the screen. Each group of particles nudges the next group.'],
 ['A wave reaches your ear','The changing air pressure wiggles a thin skin in your ear called the eardrum. The ear turns vibrations into signals your brain recognizes as sound.'],
 ['What makes a high note?','More wiggles each second give a higher pitch. Hertz, written Hz, means cycles per second. In the same air, higher notes have more closely spaced bands.'],
 ['Louder or softer?','Now watch the size of the wiggles change. Bigger wiggles make stronger pressure changes. We usually hear those as louder sounds, even when the pitch stays the same.'],
 ['The traveling pattern','A sound wave needs matter to carry it. Here the particles are air. Waves can also move through water or solid rock. They cannot cross a perfect vacuum.']
 ],
 draw(c,t,v,volume){
  space(c,'#07192c','#10334d');
  const high=ease((t-5.02)*3)*ease((5.97-t)*3);
  const freq=volume===undefined?v*(1+.43*high):v,k=TAU*freq/67000;
  const phase=TAU*(1+v/240)*(t+.43*ease((t-5)*1.03)),amp=volume??(.67+.2*sin(t*TAU*1.4)*ease((t-5.95)*5)*ease((7.1-t)*8));
  const motion=x=>amp/k*sin(phase-(x-140)*k),pressure=x=>amp*cos(phase-(x-140)*k);
  label(c,'Speaker',100,55,26,white);label(c,'Air',400,55,26,blue);label(c,'Eardrum',693,55,26,white);
  arrow(c,235,101,590,101,mint,4);
  c.save();c.beginPath();c.rect(108,125,577,191);c.clip();
  for(let i=96;i<722;i+=4){
   const o=clamp(pressure(i))*.4;
   c.fillStyle='rgba(66,220,255,'+o+')';c.fillRect(i,126,4,190)
  }
  for(let i=0;i<41;i++)for(let j=0;j<11;j++){
   const x=140+i*13,y=141+j*16;
   const marked=i===20&&j===5;
   circle(c,x+motion(x),y,marked?8:3.9,marked?gold:mint)
  }
  c.restore();
  for(const s of [-1,1])dash(c,400+s*amp/k,188,400+s*amp/k,254,gold);
  const push=motion(140);
  box(c,27,134,63,174,9,grad(c,27,134,90,134,'#98bdd5','#305371','#101e38'),'#7a9db5');
  poly(c,[[70,188],[138+push,125],[138+push,317],[70,254]],grad(c,70,0,130+push,0,'#173653','#9bb6ca','#335376'));
  oval(c,138+push,221,14,96,'#253850');
  oval(c,138+push,221,9,88,'#53a7c5');
  oval(c,141+push,221,10,34,'#c7f7f8');
  const drum=motion(674)*.4;
  c.beginPath();c.moveTo(676,124);c.quadraticCurveTo(675+drum*2,221,676,318);c.lineWidth=8;c.strokeStyle=gold;c.stroke();
  c.beginPath();c.moveTo(685,148);c.bezierCurveTo(758,77,803,179,735,242);c.bezierCurveTo(711,256,750,302,685,309);c.lineWidth=18;c.strokeStyle='#db8d77';c.stroke();
  c.beginPath();c.moveTo(695,180);c.bezierCurveTo(732,140,754,188,705,211);c.quadraticCurveTo(689,217,708,245);c.lineWidth=11;c.strokeStyle='#ffcf9c';c.stroke();
  box(c,48,345,704,134,22,'#071728aa','#70cdf744');
  label(c,'Air pressure',70,379,23,blue,'left');
  label(c,Math.round(freq)+' Hz  ·  slowed down',728,379,22,white,'right');
  dash(c,70,430,728,430,'#829ab3');
  c.beginPath();for(let x=70;x<=728;x+=2)c.lineTo(x,430-36*pressure(140+(x-70)*536/658));
  c.lineWidth=4;c.strokeStyle=mint;c.stroke()
 }
});

const spectrum=['#ff6c69','#ffad59','#ffe377','#80eb9a','#61d8ff','#8186ea','#c99aff'];
function rainbowSky(c,t,v){
 space(c,'#1c4978','#8fcde8');
 for(let i=0;i<9;i++){
  const x=((i*113+t*17+100)%1030)-90,y=45+35*sin(i*5);
  for(let j=-2;j<=2;j++)oval(c,x+j*39,y+abs(j)*16,64,49-j*j*6,'#c7efff33')
 }
 for(let i=0;i<220;i++){
  const x=(87*i+30*t)%815-5,y=(i*137+t*306)%428;
  line(c,x,y,x+1.6,y+12,'#d7f2ff66',1.7)
 }
 const horizon=392,cy=horizon+v*7.4;
 c.save();c.beginPath();c.rect(0,0,800,horizon);c.clip();
 for(let i=0;i<7;i++){
  c.shadowBlur=8;c.shadowColor=spectrum[i];c.strokeStyle=spectrum[i];c.lineWidth=6.7;
  c.beginPath();c.arc(400,cy,42*7.4-i*5.5,PI,TAU);c.stroke()
 }
 c.restore();
 for(let i=0;i<4;i++){
  const pts=[[0,500]];
  for(let x=0;x<=800;x+=5)pts.push([x,404+i*22+17*cos(x*.018+i*4)+11*sin(x*.033+i*3)-abs(x-400)*.15]);
  pts.push([800,500]);poly(c,pts,['#416a8a','#265475','#154662','#0e3245'][i],null)
 }
 for(let i=0;i<21;i++){
  const x=(i%2===0?i*9:800-i*9),y=470+15*sin(i),h=50+60*cos(i*5)**2;
  for(let j=0;j<4;j++){
   const a=y-h+j*h*.2,b=h*(.09+.038*j);
   poly(c,[[x,a],[x-b,a+h*.4],[x+b,a+h*.4]],'#082438')
  }
 }
 box(c,199,20,402,45,23,'#091b37d9');label(c,'Sun behind you  ·  '+v+'° high',400,42,24,gold);
 const angle=Math.max(0,42-v);
 label(c,v>=42?'Below the horizon':'Bow height  ≈  '+angle+'°',400,460,26,white);
 if(t>5.6&&v<42){
  dash(c,400,cy-42*7.4+4,400,horizon,white);
  dash(c,245,horizon,555,horizon,white);
  circle(c,400,cy-42*7.4,5,white)
 }
}
function rainbowDrop(c,t,v){
 space(c,'#0b1730','#0b3454');
 const X=435,Y=225,R=137,angle=v*PI/180;
 const rot=(x,y)=>[X+x*cos(angle)-y*sin(angle),Y+x*sin(angle)+y*cos(angle)];
 const b=.86,ix=-Math.sqrt(1-b*b),A=[R*ix,-b*R];
 const origin=[X+cos(angle)*A[0]-sin(angle)*A[1],Y+sin(angle)*A[0]+cos(angle)*A[1]];
 const start=[42,origin[1]-(origin[0]-42)*Math.tan(angle)];
 // A ray enters the upper half of the drop. Snell's law, a single
 // internal reflection, and refraction back into air give the arc.
 const back=ease((t-1)*1.8),leave=ease((t-2)*1.8),out=ease((t-3)*1.5);
 const drop=c.createRadialGradient(X-70,Y-80,6,X,Y,R);
 drop.addColorStop(0,'#538bab');drop.addColorStop(.62,'#194470');drop.addColorStop(.9,'#15517b');drop.addColorStop(1,'#61afcf');
 circle(c,X,Y,R,drop,'#9bedff',3);
 oval(c,X-93,Y-61,32,8,'#c8f9ff8c',-.93);
 oval(c,X-114,Y-26,8,4,'#f1fbffb0',-1.2);
 const beam=(a,b,color,size,portion)=>{
  if(portion<=0)return;
  const pt=f=>[mix(a[0],b[0],f),mix(a[1],b[1],f)];
  line(c,...a,...pt(portion),color,size);
  const fraction=(t*3)%1;
  if(fraction<portion)circle(c,...pt(fraction),size+.8,color)
 };
 beam(start,origin,'#fff3c8',4,1);
 label(c,'Sunlight',95,151,26,gold);
 for(let j=0;j<7;j++){
  const n=1.331+j*.012/6,i=Math.asin(b),r=Math.asin(b/n),d=i-r;
  const B=[A[0]+2*R*cos(r)*cos(d),A[1]+2*R*cos(r)*sin(d)];
  const norm=B.map(a=>a/R),proj=cos(d)*norm[0]+sin(d)*norm[1];
  const reflected=[cos(d)-2*proj*norm[0],sin(d)-2*proj*norm[1]];
  const C=[B[0]+2*R*cos(r)*reflected[0],B[1]+2*R*cos(r)*reflected[1]];
  const exit=PI+2*i-4*r;
  const [x,y]=rot(...C);
  const length=Math.min((x-36)/-cos(exit+angle), (436-y)/sin(exit+angle));
  const D=rot(C[0]+cos(exit)*length,C[1]+sin(exit)*length);
  beam(origin,rot(...B),spectrum[j],2,back);
  beam(rot(...B),rot(...C),spectrum[j],2,leave);
  beam([x,y],D,spectrum[j],2.1,out);
  if(j===3){
   circle(c,...origin,6,gold);
   if(back===1)circle(c,...rot(...B),6,white);
   if(leave===1)circle(c,x,y,6,white)
  }
 }
 label(c,'Water drop',X,Y-176,26,blue);
 const note=t<2?'1  Bend in':t<3?'2  Reflect':t<4?'3  Bend out':'Colors split';
 label(c,note,679,212,26,gold);
 label(c,'Side view  ·  one drop enlarged',400,470,23,white)
}
lesson({id:'rainbow',title:'Where do rainbows come from?',group,
 control:['Sun height',6,32,14,'°'],
 sources:[['NOAA SciJinks · What causes a rainbow?','https://scijinks.gov/about/k-12-education/optical-phenomena/what-causes-rainbow']],
 steps:[
 ['Sunshine meets rain','Look toward the rain with the Sun behind you. When the light and drops line up just right, you can see a bright band of colors.'],
 ['Inside one drop','Zoom in on one round drop. Sunlight looks white but contains a whole mix of colors. Light slows down and bends when it enters the water.'],
 ['A tiny mirror','Some light passes out through the far side. Some reflects off the inside surface, like a ball bouncing off a wall. Follow that returning light.'],
 ['Back into the air','The reflected light leaves the water and bends again. Red and violet bend by slightly different amounts. Look for the narrow fan of colors leaving the drop.'],
 ['Different paths','A single drop can send different colors in slightly different directions. From your spot, your eye catches one main rainbow color from that particular drop.'],
 ['Millions of drops','Higher drops send red light to your eyes. Lower ones send violet. All the drops at the right angles work together to make a rainbow.'],
 ['Why an arch?','The drops sending one color to you lie in a circle in your view. Usually the ground hides the lower part, so we see an arch.'],
 ['The Sun sets the height','The red edge is about 42 degrees from the direction opposite the Sun. A lower Sun gives a taller bow. Notice how the arch rises as the Sun drops.']
 ],
 draw(c,t,v){
  const sun=Math.round(mix(v,6,ease((t-7)*1.1)*ease((8-t)*6)));
  rainbowSky(c,t,sun);
  fade(c,ease((t-.76)*4)*ease((5.54-t)*2.3),()=>rainbowDrop(c,t,sun))
 }
});

if(typeof experiment==="function"){
experiment('ice','Float or sink',[['Cube density',50,130,92,' % of water'],['Edge length',3,8,5,' cm']],
 [['Ice',92,5],['Same as water',100,5],['Heavier',119,5]],
 (d,n)=> (d===92?'Ice is about 92% as dense as fresh water. ':d<100?'This pretend cube is less dense than water. ':'')+
 (d<100?d+'% of its volume stays below the surface. Try changing the size. The fraction stays the same.':d===100?'The cube can stay suspended anywhere underwater. The two forces balance.':'Even underwater, the upward push cannot balance the weight. The cube sinks until the bottom supports it.'),
 (c,s,d,n)=>{
  const a=23*n,y=176;
  const top=d<100?y-a*(1-d/100)+sin(s*2):d===100?y+25:465-a;
  box(c,0,0,800,500,0,grad(c,0,0,0,500,'#496c98','#143659','#07142d'));
  box(c,0,y,800,500-y,0,grad(c,0,y,0,500,'#147da4','#0a2543'));
  for(let i=0;i<19;i++)poly(c,[[i*50,y],[i*50+20,y],[i*50-120,469],[i*50-150,469]],'#c1f9ff0a');
  box(c,270-a/2,top,a,a,10,grad(c,195,top,340,top+a,'#efffff','#86e3ff99','#4792c9','#c1efff'),'#ecfeff',4);
  for(let j=0;j<16;j++)circle(c,270+a*.41*sin(j*24),top+a*(.5+.38*cos(j*13)),1+j%4,'#e8fcff66');
  line(c,0,y,800,y,'#a7f5ff',3);box(c,0,465,800,35,0,'#203345');
  label(c,d===92?'Ice':'Test cube',270,53,28,white);
  label(c,d<100?(100-d)+'% above':d===100?'Suspended':'On the bottom',270,97,25,mint);
  label(c,'Mass',598,69,24,white);label(c,+(n**3*d/100).toFixed(1)+' grams',598,113,29,mint);
  arrow(c,515,281,515,281+d*.89,gold,9);arrow(c,679,281,679,281-Math.min(d,100)*.89,mint,9);
  label(c,'Weight',515,417,23,gold);label(c,'Buoyancy',679,417,23,mint)
 },(x,y,set)=>set(0,50+80*y/500));
experiment('magnets','Flip a magnet',[['Gap',0,12,3,' cm'],['Right end facing in',0,3,0,i=>['South','North','Steel','Wood'][i]]],
 [['Attract',2,0],['Repel',2,1],['Steel',1,2]],
 (g,k)=>['Opposite poles face each other. They pull together. Tap the right magnet to flip it.','Two north poles push apart. Pull them farther apart and watch the force arrows shrink.','The magnet can line up tiny magnetic regions in steel. That makes the steel act like a temporary magnet.','Wood responds very weakly. Try changing it back to steel at the same distance.'][k],
 (c,s,g,k)=>science.get('magnets').draw(c,[1,3.51,6.8,8][k],g),
 (x,y,set,v)=>{if(x>400&&y<320)set(1,v[1]===1?0:1);else set(0,Math.abs(x-400)/31)});
experiment('sound','Hear a wave',[['Pitch',120,600,300,' Hz'],['Vibration strength',0,100,48,'%']],
 [['Low',160,45],['High',520,45],['Quiet',300,10]],
 (f,v)=>'The speaker moves '+f+' times a second. '+(v===0?'With no movement there is silence.':'Follow the gold dot. It moves back and forth as the wave passes. Change pitch to change spacing, or strength to change loudness.'),
 (c,s,f,v)=>science.get('sound').draw(c,s*.24,f,.82*v/100),
 (x,y,set)=>{set(0,120+.6*x);set(1,100-y/5)});
experiment('rainbow','Lift the rainbow',[['Sun height',0,48,20,'°'],['View',0,1,0,i=>i?'One drop':'Sky']],
 [['Low Sun',5,0],['High Sun',43,0],['Inside',17,1]],
 (v,k)=>k?'Follow light into the drop. It bends, reflects once, then bends again. Each color leaves in a slightly different direction.':v>=42?'The bow has slipped below the horizon. From level ground you usually cannot see it now. Lower the Sun behind you.':'The top of the bow is about '+(42-v)+' degrees above a flat horizon. Drag up or down to move the bow. The Sun is behind you.',
 (c,s,v,k)=>k?rainbowDrop(c,4.6+s*.22,v):rainbowSky(c,6+s*.14,v),
 (x,y,set)=>set(0,(y-82)/7.4));

}
})();
