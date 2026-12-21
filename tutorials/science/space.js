(() => {
'use strict';
const {sin,cos,PI,round,floor,min,max}=Math;
const hash=n=>{const x=sin(n*11.1727+42.76)*9521.115;return x-floor(x)};
const cycle=n=>n-floor(n);
const rise=(t,a,b)=>ease((t-a)/(b-a));
function gradient(c,y,h,...colors){
 const g=c.createLinearGradient(0,y,0,h);
 colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g;
}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha*=clamp(a);fn();c.restore()}
function tag(c,x,y,s,color='#fff',size=23){
 c.save();c.font='bold '+size+'px Inter, sans-serif';
 const w=c.measureText(s).width+36;
 box(c,x-w/2,y-size*.86,w,size*1.72,15,'#061328e8','#c8eaff35',1);
 label(c,s,x,y,size,color);c.restore()
}
function stars(c,t){
 for(let i=0;i<155;i++){
  const x=hash(i)*800,y=hash(i+400)*500;
  fade(c,.5+.36*sin(t*7+i),()=>circle(c,x,y,hash(i+710)**3*1.75+.45,'#c7e5ff'))
 }
}
function ridge(c,base,H,col,seed){
 const p=[[0,500]];
 for(let i=0;i<=100;i++)p.push([i*8,base+H*(.5*sin(i*.17+seed)+.25*sin(i*.37+seed)+.17*hash(i+seed))]);
 p.push([800,500]);poly(c,p,col)
}
function wave(c,x,y,length,angle,pitch,color,t,amp=9,width=4){
 c.save();c.translate(x,y);c.rotate(angle);c.beginPath();
 for(let i=0;i<length;i+=2)c.lineTo(i,amp*sin(TAU*(i/pitch-t*4)));
 c.lineWidth=width;c.strokeStyle=color;c.stroke();c.restore()
}
function pupil(c,x,y){
 c.save();c.translate(x,y);
 c.beginPath();c.moveTo(-50,0);c.quadraticCurveTo(0,-54,50,0);c.quadraticCurveTo(0,54,-50,0);
 c.fillStyle='#f3fcff';c.fill();c.strokeStyle='#192d53';c.lineWidth=4;c.stroke();
 circle(c,0,0,23,'#30c5ce');circle(c,0,0,14,'#08192b');circle(c,6,-8,5,'white');c.restore()
}
lesson({id:'sky',title:'Why is the sky blue?',group:'Space',control:['Air around Earth',0,100,100,'%'],
 sources:[['NASA Space Place · Why is the sky blue?','https://spaceplace.nasa.gov/blue-sky/en/'],['Met Office · Sky colors and sunsets','https://weather.metoffice.gov.uk/learn-about/weather/optical-effects/why-is-the-sky-blue']],
 steps:[
 ['Look away from the Sun','Imagine a clear day on a mountain. The Sun shines from one place. So why is the sky bright blue in all the other directions too?'],
 ['Inside a sunbeam','Sunlight looks almost white. A glass prism spreads it into a whole rainbow. Pick out two colors to follow on their way through the air.'],
 ['Count the wiggles','Look at the same length of each wave. Blue light has more wiggles than red light. We say that blue light has a shorter wavelength.'],
 ['A tiny turn','Air contains tiny groups of atoms called molecules. Light can make them send light out in new directions. This change of direction is called scattering.'],
 ['Blue takes more turns','Blue light scatters more easily than red. A little of that scattered blue reaches your eyes from all over the sky. That gives the sky its color.'],
 ['Why not violet?','Violet light scatters even more. But sunlight has less violet, and our eyes notice blue more easily. All the scattered colors mix to look blue to us.'],
 ['The long way through','At sunset, sunlight travels through much more air. Lots of blue scatters away along the path. The light that gets through looks warmer, often orange or red.'],
 ['Take away the air','Watch the air fade away. Without molecules to scatter sunlight, even a sunny sky looks black. As the air comes back, watch for the blue to return.']
 ],
 draw(c,t,v){
 const dusk=rise(t,5.8,6.5)*(1-rise(t,6.84,7.15));
 const air=v/100*(1-rise(t,7,7.37)+rise(t,7.64,8));
 const stage=rise(t,.8,1.1)*(1-rise(t,5.82,6.13));
 const x=122+6*sin(t*3),y=119+188*dusk;
 box(c,0,0,800,500,0,'#071027');stars(c,t);
 fade(c,air,()=>{
  box(c,0,0,800,500,0,gradient(c,0,390,'#104ab2','#288eed','#80d9ff','#e6fcff'));
  fade(c,dusk,()=>box(c,0,0,800,500,0,gradient(c,0,377,'#35285b','#c45665','#ffa744','#ffd287')))
 });
 fade(c,stage*.74,()=>box(c,0,0,800,500,0,'#021330'));
 glow(c,x,y,116,'#ffd275');circle(c,x,y,43,dusk>.6&&air>.5?'#ffdaa0':'#fffde0');
 for(let j=0;j<16;j++){
  const a=j*TAU/16+t*.5;line(c,x+51*cos(a),y+51*sin(a),x+62*cos(a),y+62*sin(a),'#fff7c899',3)
 }
 ridge(c,393,53,'#446396',33);ridge(c,419,53,'#283c69',106);ridge(c,461,50,'#102a45',91);
 for(let i=0;i<45;i++){
  const tx=i*19+hash(i)*13,h=20+hash(i+77)*64,base=485+14*cos(tx/32);
  for(let j=0;j<4;j++)poly(c,[[tx,base-h+j*h*.19],[tx-h*(.12+.024*j),base-h+j*h*.19+h*.52],[tx+h*(.12+.024*j),base-h+j*h*.19+h*.52]],'#081d30')
 }
 box(c,0,486,800,14,0,'#081d30');
 fade(c,1-stage,()=>{
  const ex=670,ey=345;
  if(t>5.8&&t<7.28){
   line(c,x+40,y,ex-46,ey,'#ffe8a9',6);
   for(let i=0;i<27;i++){
    const d=cycle(i*.136+t*2),u=mix(x+40,ex-46,d),w=mix(y,ey,d);
    circle(c,u,w,4,'#fff2c4')
   }
  }
  fade(c,air,()=>{
   for(let i=0;i<11;i++){
    const u=247+hash(i)*373,w=68+hash(i+27)*204;
    const fromY=mix(y,ey,(u-x)/(ex-x));
    const a=cycle(t*2.6+hash(i));
    const p=dusk>.55?[u,fromY,u+30,w]:[u,w,ex,ey];
    line(c,...p,'#aeedff77',2);
    circle(c,mix(p[0],p[2],a),mix(p[1],p[3],a),4,'#b4f6ff')
   }
  });
  pupil(c,ex,ey);
  tag(c,541,46,air<.04?'No air to scatter light':dusk>.45?'More air along the path':'Scattered light',air<.04?'#fff':'#b0eaff')
 });
 const colors=['#ff6554','#ff9948','#ffe75c','#53f8ae','#6ec8ff','#a999ff','#d98aff'];
 fade(c,stage*(1-rise(t,1.84,2.12)),()=>{
  line(c,x+45,y,349,217,'#ffffe9',11);
  poly(c,[[368,87],[244,323],[492,323]],'#d3f6ff48','#defeff',4);
  for(let i=0;i<7;i++){
   const end=76+i*41;
   line(c,349,217,428,199+i*7,colors[i],5);
   line(c,428,199+i*7,743,end,colors[i],10);
   const d=cycle(t*2.7+i*.03);circle(c,mix(428,743,d),mix(199+i*7,end,d),6,'white')
  }
  tag(c,354,369,'Glass prism')
 });
 fade(c,rise(t,1.84,2.12)*(1-rise(t,2.82,3.1)),()=>{
  for(let j=0;j<2;j++){
   const yy=155+145*j;
   wave(c,219,yy,515,0,j?46:81,j?'#7ddcff':'#ff7968',t,24,6);
   tag(c,477,yy-57,j?'Blue • shorter waves':'Red • longer waves')
  }
 });
 fade(c,rise(t,2.82,3.1)*(1-rise(t,4.87,5.17)),()=>{
  tag(c,468,47,air>.04?'Air molecules • enlarged':'Empty space');
  const center=[384,206];line(c,x+44,y+14,...center,'#fff3c8',7);
  wave(c,...center,352,.10,68,'#ff806c',t);
  fade(c,1-air,()=>wave(c,384,214,352,.10,40,'#72d5ff',t));
  fade(c,air,()=>{
   for(let i=0;i<15;i++){
    const a=i*TAU/15;
    if(i===0||i===8||i===9)continue;
    const d=cycle(t*2.9+i*.24)*159;
    line(c,384,206,384+cos(a)*159,206+sin(a)*159,i===13?'#ff8a7444':'#51ceff77',2);
    circle(c,384+d*cos(a),206+d*sin(a),5,i===13?'#ff806c':'#79deff')
   }
   for(let i=0;i<34;i++){
    const px=224+hash(83+i)*506+4*sin(t*8+i),py=86+hash(i+8)*278+4*cos(t*9+i);
    circle(c,px,py,5,'#a4e3fa88');circle(c,px+7,py-4,5,'#83adc9aa')
   }
   glow(c,384,206,58,'#47bdff');circle(c,374,211,17,'#54ddff','#e6faff');circle(c,398,199,17,'#689fff','#dbffff');
   arrow(c,414,223,605,337,'#9ee7ff',4)
  });
  pupil(c,660,353)
 });
 fade(c,rise(t,4.87,5.17)*(1-rise(t,5.82,6.13)),()=>{
  for(let j=0;j<2;j++){
   const yy=147+126*j;
   tag(c,321,yy-40,j?'Violet':'Blue',j?'#dfa7ff':'#8bdfff');
   fade(c,air,()=>{for(let i=0;i<(j?2:6);i++)wave(c,245,yy+i*6,334,0,j?29:36,j?'#cd83ff':'#65d4ff',t+i*.12,8,3)});
  }
  pupil(c,648,231);tag(c,454,361,'Our eyes notice blue more')
 })
 }});


// Same launch speed in both panels. Time is slowed by the same factor.
function jumper(c,x,y,u,t){
 c.save();c.translate(x,y);c.lineCap='round';
 const navy='#16243b',ice='#f4fafb',shadow='#b7cbe4';
 box(c,-36,-105,38,64,7,navy);box(c,-32,-102,25,53,6,shadow);
 for(const side of [-1,1]){
  const armX=side*(30+16*u),armY=-51-39*u;
  line(c,side*11,-45,side*15,-10,navy,23);
  line(c,side*11,-45,side*15,-10,shadow,16);
  line(c,side*11,-44,side*13,-26,ice,15);
  line(c,side*14,-17,side*14,-21,'#f48448',16);
  box(c,side*15-11,-12,25,12,4,navy);
  line(c,side*17,-82,side*30,-64-15*u,navy,20);
  line(c,side*30,-64-15*u,armX,armY,navy,19);
  line(c,side*17,-82,side*30,-64-15*u,ice,14);
  line(c,side*30,-64-15*u,armX,armY,shadow,14);
  circle(c,armX,armY,9,ice,navy,3)
 }
 box(c,-23,-93,46,53,13,ice,navy,4);box(c,-23,-54,46,8,3,navy);
 box(c,-12,-75,24,15,3,navy);line(c,-6,-69,1,-69,'#6fd9ff',3);circle(c,6,-66,2,'#ff934f');
 circle(c,0,-108,32,ice,navy,4);
 box(c,-23,-126,49,37,16,gradient(c,-126,-89,'#11395d','#365c78','#ec9e55','#452237'),navy,3);
 line(c,-14,-112,-6,-119,'#d1ffff',4);line(c,0,-119,5,-119,'#fff',3);
 box(c,-34,-112,9,15,3,shadow,navy,2);c.restore()
}
lesson({id:'mars',title:'How high could you jump on Mars?',group:'Space',control:['Earth jump height',10,60,30,'cm'],
 sources:[['NASA · Gravity on Earth and Mars','https://mars.nasa.gov/files/mep/robotics_activities.pdf'],['NASA · Mars facts','https://science.nasa.gov/wp-content/uploads/2024/03/45585_mars_2020_landing_press_kit.pdf'],['The Physics Classroom · Projectile motion','https://www.physicsclassroom.com/getattachment/Physics-Video-Tutorial/Vectors-and-Projectiles/Mathematics-of-Projectiles/Lecture-Notes/LessonNotes.pdf?lang=en-US']],
 steps:[
 ['One jump, two planets','Two explorers push off together at exactly the same speed. Watch their boots. Which explorer gets higher, and who comes back down to the ground first?'],
 ['The invisible pull','Gravity pulls both explorers toward their planets. The longer arrow on Earth means a stronger pull. On Mars, gravity is only about 38 percent as strong.'],
 ['A fair race upward','Match their starting speeds. Once their boots leave the ground, gravity slows their climb. The explorer on Mars loses upward speed more slowly and keeps going.'],
 ['The very top','At the highest point, each explorer stops moving up for just an instant. Gravity still pulls downward. Watch the boots meet the dotted marks before they fall.'],
 ['Compare the heights','A jump of 30 centimeters on Earth would rise about 79 centimeters on Mars. For the same starting speed, that’s a little over two and a half times as high.'],
 ['Extra air time','Now watch the clocks. On Mars it takes longer to reach the top and longer to fall back. Both jumps play in the same slow motion.'],
 ['What if you jumped higher?','Change the Earth jump height. Both explorers now start with a different speed. Even if you double the height, Mars still wins by the same amount for every centimeter.'],
 ['Could you jump into space?','Even our biggest jump comes back down. Real spacesuits can make jumping harder. Our comparison ignores air resistance and gives both explorers the same starting speed.']
 ],
 draw(c,t,v){
 const gE=9.81,gM=3.71,launch=Math.sqrt(2*gE*v/100),long=2*launch/gM;
 const cycleTime=cycle(t*4+.2),time=clamp((cycleTime-.07)/.8)*long;
 for(const i of [0,1]){
  c.save();c.beginPath();c.rect(i*400,0,400,500);c.clip();
  const g=i?gM:gE,H=v*gE/g,flight=2*launch/g,dt=min(flight,time),height=max(0,dt*(launch-.5*g*dt)*100),x=192+400*i;
  const ground=403,top=ground-H*1.06,y=ground-height*1.06,tint=i?'#ffcd8e':'#85f3ff';
  c.fillStyle=i?gradient(c,0,420,'#301c35','#a45140','#ffc082'):gradient(c,0,420,'#07245c','#216aa3','#94e9df');
  c.fillRect(i*400,0,400,500);
  if(i){
   glow(c,719,147,64,'#ffb176');circle(c,719,147,17,'#fff3db');
   ridge(c,300,59,'#ae5644',14);ridge(c,356,48,'#823729',8)
  }else{
   for(let j=0;j<4;j++){
    const a=cycle(t*.056+hash(j))*560-95,b=160+j*29;
    for(let k=0;k<4;k++)circle(c,a+k*18,b+sin(k*2)*7,13+hash(k+12)*15,'#bceaff42')
   }
   ridge(c,316,90,'#307890',17);ridge(c,361,58,'#15465a',5)
  }
  c.fillStyle=gradient(c,ground,500,i?'#c35f42':'#269190',i?'#542834':'#0b3246');c.fillRect(i*400,ground,400,97);
  for(let j=0;j<42;j++){
   const a=hash(j)*400+i*400,b=ground+94*hash(j+7),r=3+hash(j+2)*12;
   poly(c,[[a-r,b],[a-r*.4,b-r*.52],[a+r*.5,b-r*.45],[a+r,b]],i?'#e88e6599':'#8ad6b344')
  }
  label(c,i?'MARS':'EARTH',x,39,27,tint);
  const mode=floor(t),timed=mode===5;
  tag(c,x,86,timed?dt.toFixed(2)+' s':mode===1?(i?'38% gravity':'100% gravity'):round(H)+' cm peak',tint,25);
  c.save();c.globalAlpha=.4-height/710;c.beginPath();c.ellipse(x,ground+1,42-height*.1,8,0,0,TAU);c.fillStyle='#0a1226';c.fill();c.restore();
  c.setLineDash([6,6]);line(c,x-74,top,x+118,top,'#fffc',2);c.setLineDash([]);
  line(c,x+111,ground,x+111,top,tint,3);line(c,x+102,top,x+120,top,tint);line(c,x+102,ground,x+120,ground,tint);
  for(let j=10;j<H;j+=10)line(c,x+105,ground-1.06*j,x+111,ground-1.06*j,tint,1.7);
  c.save();c.translate(x,y);c.scale(.87,.87);jumper(c,0,0,height/H,t);c.restore();
  const gravityPhase=mode===1||mode===3||mode===7;
  if(gravityPhase)arrow(c,x-77,y-112,x-77,y-112+94*g/gE,tint,6);
  else if(time<flight&&Math.abs(launch-g*dt)>.36)arrow(c,x-77,y-66,x-77,y-66-(launch-g*dt)*17,'#ffea9a',5);
  tag(c,x,454,timed?'Flight '+flight.toFixed(2)+' s':mode===1?'Gravity ↓':height<.05?'On the ground':round(height)+' cm up',tint);
  c.restore()
 }
 line(c,400,0,400,500,'#10172b',5)
 }});


function sunDisk(c,x,y,r,t){
 c.save();c.translate(x,y);
 const corona=c.createRadialGradient(0,0,r*.95,0,0,r*1.29);
 corona.addColorStop(0,'#ff955599');corona.addColorStop(.27,'#ff570d44');corona.addColorStop(1,'#ff5a1300');
 circle(c,0,0,r*1.29,corona);
 for(let i=0;i<26;i++){
  const a=i*2.4+.03*t,b=.03+hash(92+i)*.09,end=r*(1+.05*hash(i+8)+.08*hash(i+71)*(.6+.4*sin(8*t+i)));
  if(x+r*cos(a)<-180||x+r*cos(a)>980||y+r*sin(a)<-180||y+r*sin(a)>680)continue;
  for(let j=0;j<4;j++){
   const e=end-j*2;
   c.beginPath();c.moveTo(r*cos(a-b),r*sin(a-b));
   c.bezierCurveTo(e*cos(a-b),e*sin(a-b),e*cos(a+b),e*sin(a+b),r*cos(a+b),r*sin(a+b));
   c.strokeStyle=j?'#ff681f5c':'#ffd16b';c.lineWidth=1.6;c.stroke()
  }
 }
 const surf=c.createRadialGradient(-.15*r,-.12*r,.05*r,0,0,r);
 ['#fff09d','#ffc744','#ff9a1c','#f96016','#ba280d'].forEach((col,i)=>surf.addColorStop([0,.53,.8,.965,1][i],col));
 circle(c,0,0,r,surf,'#ffcc56',2);
 c.beginPath();c.arc(0,0,r,0,TAU);c.clip();
 for(let i=0;i<740;i++){
  const d=r*Math.sqrt(hash(i+3)),a=i*2.4+.023*t;
  const u=d*cos(a),v=d*sin(a);
  if(x+u<-30||x+u>830||y+v<-30||y+v>530)continue;
  c.beginPath();c.ellipse(u,v,min(22,r*.033)*(.8+.24*cos(i+t*9)),min(11,r*.017)*(.75+.24*sin(i+t*13)),a+.5*PI,0,TAU);
  c.fillStyle=i%3?'#ffffc22c':'#c4310d25';c.fill()
 }
 for(let i=0;i<7;i++){
  const a=.5*PI+i*2.32+t*.073,d=r*(.46+.43*hash(i));
  const u=d*cos(a),v=d*sin(a);
  circle(c,u,v,r*.027,'#a6341566');circle(c,u,v,r*.013,'#833219');
  circle(c,u+r*.031,v-r*.025,r*.008,'#962b18')
 }
 c.restore()
}
function earthDisk(c,x,y,r,t){
 if(r<7){circle(c,x,y,r,'#5deaff','#032852',.8);return}
 c.save();c.translate(x,y);c.scale(r/100,r/100);
 circle(c,0,0,100,gradient(c,-100,100,'#7cedff','#0985d0','#183977'),'#cffdff',2);
 c.beginPath();c.arc(0,0,100,0,TAU);c.clip();
 for(let offset=-1;offset<=1;offset++){
  c.save();c.translate(270*(offset+cycle(t*.1)-.5),0);
  poly(c,[[-36,-46],[-5,-55],[14,-36],[50,-22],[22,23],[5,48],[-14,58],[-22,14],[-57,-6]],'#8fcc79');
  poly(c,[[-82,-74],[-16,-99],[88,-78],[107,-34],[72,-16],[46,-36],[31,-44],[26,-25],[7,-57],[-26,-55],[-51,-42]],'#63b988');
  poly(c,[[50,52],[87,17],[107,60],[68,74]],'#eac168');c.restore()
 }
 for(let i=0;i<32;i++){
  const u=cycle(hash(i)+t*.14)*260-130,v=hash(i+369)*185-92;
  line(c,u,v,u+21,v+7*sin(i),'#ffffff92',4)
 }
 const shade=c.createRadialGradient(-52,-25,0,0,0,104);shade.addColorStop(0,'#103c5622');shade.addColorStop(.68,'#05143130');shade.addColorStop(1,'#06122ebd');
 circle(c,0,0,100,shade);c.restore()
}
lesson({id:'sun',title:'How big is the Sun, really?',group:'Space',control:['Magnification',1,5,1,'×'],
 sources:[['NASA · Sun facts','https://science.nasa.gov/sun/facts/'],['NASA · Sun and Earth scale model','https://assets.science.nasa.gov/content/dam/science/hpd/heat/nasa-helio-club/Handout_Activity%203_Sun-Earth%20Scale%20Model_Session%201_%20NASA%20Helio-Club.pdf']],
 steps:[
 ['A small circle in a huge sky','The Sun looks small because it is so far away. Imagine moving Earth beside it for a size check. We’ll use drawings, because looking straight at the Sun hurts your eyes.'],
 ['Our planet becomes a ruler','A diameter goes straight across a ball through its middle. Instead of using inches, let’s measure the Sun with one whole Earth as our unit.'],
 ['Ten Earths in a row','Watch ten Earths line up edge to edge along the middle of the Sun. Notice how little of the way across they reach. How many more will we need?'],
 ['Counting by tens','Each group of ten has its own shade of blue. Count ten groups. That makes a hundred Earths, and there’s still a little space on the right.'],
 ['About 109 across','Another nine Earths finish the row. It takes about 109 Earth diameters to cross the Sun. Change the magnification. The two sizes change together, so the count stays the same.'],
 ['What about the inside?','A row only measures width. A ball also has height and depth. Imagine a tiny Sun growing twice as wide, twice as tall and twice as deep. That’s eight times the space inside!'],
 ['A million and more','For our Sun, use 109 in all three directions. That gives about 1.3 million Earths’ worth of space. We are comparing volumes, like how much water two balls could hold.'],
 ['A star far away','Now imagine pushing the Sun back to its real distance, about 93 million miles from Earth. It looks tiny again. The Sun stayed the same size all along.']
 ],
 draw(c,t,v){
 box(c,0,0,800,500,0,gradient(c,0,500,'#050918','#12273e','#071123'));stars(c,t);
 const approach=rise(t,.22,1.24),retreat=rise(t,7.06,7.94);
 const ratio=approach*(1-retreat);
 const zoom=v*(1+1.5*rise(t,1.46,2.33)*(1-rise(t,2.5,3.44)));
 const r=(42+136*ratio)*zoom;
 const x=mix(585,400,ratio)+r*(1-1/zoom),y=248;
 sunDisk(c,x,y,r,t);
 // Near the beginning and end, Earth is the much nearer foreground object.
 const near=1-ratio;
 const R=mix(r/109,103,near);
 const ex=mix(x-r-r/109-23,167,near);
 earthDisk(c,ex,y,R,t);
 fade(c,ease(1-ratio*2),()=>{
  tag(c,168,90,'Earth • near','#84e3ff');
  tag(c,585,90,'Sun • far away','#ffcc69');
  tag(c,400,444,'View from space • distance compressed','#d5e5ff',21)
 });
 fade(c,ease(2*ratio-1),()=>{
  const count=t<2?1:round(1+9*rise(t,2,2.87)+90*rise(t,3,3.89)+9*rise(t,4,4.6));
  const d=2*r/109,start=x-r,end=start+d*count;
  box(c,start,y-d*.85,2*r,d*1.7,2,'#351527b0');
  for(let i=0;i<count;i++)circle(c,start+(i+.5)*d,y,d*.47,floor(i/10)%2?'#4d98ff':'#81faff','#03172b',min(1,d*.13));
  if(count<109)arrow(c,min(end,766),y-62,min(end,766),y-12,'#fff4cb',3);
  if(t<2){
   line(c,start,y+52,min(778,x+r),y+52,'#fff9d7',2);
   line(c,start,y+42,start,y+62,'#fff9d7',2);
   if(x+r<778)line(c,x+r,y+42,x+r,y+62,'#fff9d7',2);
   tag(c,400,y+93,'Sun’s diameter','#fff1c7');
  }
  if(t>=5&&t<7.1){
   const vert=rise(t,5,5.68)*(1-rise(t,6.85,7.1));
   fade(c,vert,()=>{
    if(x<790){
     line(c,x,max(62,y-r),x,min(437,y+r),'#fff9cc',2.5);
     c.beginPath();c.ellipse(x,y,r,min(180,r*(.21+.13*cos(6*t))),0,0,TAU);c.strokeStyle='#fff6d5a8';c.lineWidth=2;c.stroke();
     c.beginPath();c.ellipse(x,y,r*.34,r,0,0,TAU);c.stroke()
    }
   })
  }
  tag(c,400,40,t<2?'One Earth as a ruler':t<5?count+(count===1?' Earth':' Earths')+' across':t<6?'Width × height × depth':'109 × 109 × 109', '#fff5cf',26);
  tag(c,400,460,t<5?(zoom>1.001?'Enlarged view • same ratio':'Same scale • moved together'):t<6?'2 × 2 × 2 = 8':'≈ 1,300,000 Earth volumes','#8fe8ff',24)
 })
 }});

if(typeof experiment==="function"){
// Drag the solar disk. The optical path through a thin shell grows near the horizon.
experiment('sky','Move the Sun',[['Sun height',0,80,52,'°'],['Air',0,100,100,'%']],
 [['Noon',76,100],['Sunset',2,100],['No air',32,0]],
 (h,a)=>a===0?'Even with the Sun up, space looks black. Add some air. Where do you see blue appear?':
 h<12?'At a low angle, sunlight passes through more air. Blue scatters out of the direct beam, leaving warmer colors. Try removing the air.':
 'Drag the Sun down toward the mountains. Follow the sparkling blue paths. Air sends some blue light sideways into your eyes, even when you face away from the Sun.',
 (c,s,h,a)=>{
  const angle=h*PI/180,path=1/Math.sqrt(.009+sin(angle)**2),air=a/100;
  const warm=1-Math.exp(-air*Math.max(0,path-1.4)*.39);
  const x=147+h*4.9,y=350-3.48*h;
  stars(c,s*.15);
  fade(c,air**.55,()=>{
   box(c,0,0,800,500,0,gradient(c,0,365,'#092970','#217be6','#5ebfff','#ccefff'));
   fade(c,warm,()=>box(c,0,0,800,500,0,gradient(c,0,365,'#261e53','#70558a','#f18360','#ffc15b')))
  });
  glow(c,x,y,174,'#ffc57c');glow(c,x,y,78,'#fff6bf');circle(c,x,y,33,'#fffde5');
  fade(c,warm,()=>circle(c,x,y,33,'#ff9439'));
  fade(c,air,()=>{
   for(let i=0;i<17;i++){
    const u=40+hash(i+2)*700,w=92+hash(i+342)*191,q=cycle(s*.34+hash(i));
    const px=q<.52?mix(x,u,q/.52):u+(q-.52)*210*cos(i*1.39),py=q<.52?mix(y,w,q/.52):w+(q-.52)*210*sin(i*1.39);
    line(c,x,y,u,w,'#fff0ca25',2);
    line(c,u,w,u+100*cos(i*1.39),w+100*sin(i*1.39),'#9feeef7c',2);
    circle(c,px,py,q<.52?3:5,q<.52?'#fffde1':'#adffff')
   }
  });
  ridge(c,362,62,'#344679',16);ridge(c,387,49,'#182d51',42);
  box(c,0,407,800,94,0,gradient(c,407,94,'#426992','#142844'));
  for(let j=0;j<90;j++){
   const y0=411+hash(j)*90,x0=x+sin(j*9+s)*(.6*(y0-400));
   line(c,x0-12,y0,x0+16,y0,warm>.5?'#ffb37b99':'#c3e9ff77',2)
  }
  tag(c,410,452,air===0?'No air • no scattered light':warm>.5?'Long path • warmer light':'Short path • blue sky','#fff',26);
  tag(c,142,41,'Drag the Sun','#aef5ed',24)
 },(x,y,set)=>set(0,(350-y)/3.48));

}

if(typeof experiment==="function"){
experiment('mars','Freeze a jump',[['Jump on Earth',10,60,30,' cm'],['Mars flight',0,100,50,'%']],
 [['Lift off',30,0],['Earth lands',30,38],['Mars peak',30,50]],
 (v,f)=>{
  const speed=Math.sqrt(2*9.81*v/100),dt=speed*2*f/371;
  return 'At '+dt.toFixed(2)+' seconds, '+(f===0?'both jumpers leave the ground at the same speed. Drag across the sky to move time forward.':f<38?'both pairs of boots are in the air. The greater pull on Earth slows the climb sooner.':f<51?'the Earth jumper is back down. The Mars jumper is '+(f===50?'at the top!':'still rising!'):'the Earth jumper has landed. Gravity brings the Mars jumper back down too.')+' The same push gives peaks of '+v+' cm and '+round(v*9.81/3.71)+' cm.'
 },
 (c,s,v,f)=>science.get('mars').draw(c,4+(1+.07+.80*f/100-.2)/4,v),
 (x,y,set)=>set(1,x/8));
experiment('sun','Build a star',[['Width in Earths',1,109,10,'×'],['Turn the grid',0,90,24,'°']],
 [['Earth',1,0],['Double',2,30],['Our Sun',109,45]],
 (d,a)=>'Turn the grid to see depth. A ball '+d+' Earth diameter'+(d===1?'':'s')+' wide has '+(d**3).toLocaleString('en-US')+' Earth volume'+(d===1?'':'s')+'. '+(d<109?'Try doubling the width. How many times bigger is the space inside?':'The Sun is about this wide. We’re measuring space, ignoring gaps between balls.'),
 (c,s,d,a)=>{
  stars(c,s*.06);
  const r=174,x=405,y=244,angle=a*PI/180;
  sunDisk(c,x,y,r,s*.07);
  c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();
  for(let j=-3;j<=3;j++){
   const off=j*r/4,len=Math.sqrt(r*r-off*off);
   c.beginPath();c.ellipse(x,y+off*cos(angle),len,Math.max(.1,len*sin(angle)),0,0,TAU);
   c.lineWidth=2;c.strokeStyle='#fffa';c.stroke()
  }
  c.restore();
  const w=348/d;
  for(let i=0;i<d;i++){
   const q=x-r+w*(i+.5);
   if(d<14)earthDisk(c,q,y,w*.48,s*.08);
   else circle(c,q,y,w*.48,i%2?'#164d89':'#95f5eb','#081533',.8)
  }
  tag(c,400,36,d+' across','#fff',26);
  tag(c,400,460,d+' × '+d+' × '+d+' = '+(d**3).toLocaleString('en-US'),'#90f4eb',27)
 },(x,y,set)=>set(0,1+108*clamp((x-231)/348)));

}
})();

