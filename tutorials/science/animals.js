// Wildlife gallery. Each scene is drawn at the requested moment, including backwards.
(()=>{
const {sin,cos,PI,abs,round,floor}=Math;
const wrap=x=>x-floor(x),rand=i=>wrap(sin(i*198.51+1)*616.01);
function gradient(c,y,h,...colors){
 const g=c.createLinearGradient(0,y,0,y+h);
 colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g
}
function ellipse(c,x,y,w,h,color,angle=0){
 c.beginPath();c.ellipse(x,y,w,h,angle,0,TAU);c.fillStyle=color;c.fill()
}
function shape(c,d,fill,stroke,w=2){
 const p=new Path2D(d);
 if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
 return p
}
function set(c,x,y,scale,angle=0){
 c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(angle);c.lineCap=c.lineJoin='round'
}
function badge(c,s,x,y,col='#c3f4ff',size=23){
 const w=s.length*size*.61+28;
 box(c,x-w/2,y-22,w,44,22,'#051323dd',col+'55',1.4);
 label(c,s,x,y,size,col)
}
function water(c,t,deep=false){
 c.fillStyle=deep?gradient(c,0,500,'#102e52','#061329','#030818'):gradient(c,0,500,'#087085','#094669','#051830');
 c.fillRect(0,0,800,500);
 for(let i=-2;i<9;i++){
  const x=i*121+sin(t+i)*35;
  poly(c,[[x,0],[x+26,0],[x-72,500],[x-198,500]],deep?'#99e8ff04':'#b0faff0a')
 }
 for(let i=1;i<149;i++)circle(c,rand(i)*800,wrap(rand(i+300)-.13*t)*500,rand(i+25)*2+.2,i%3?'#dafbff31':'#a9ebff88')
}
function eye(c,x,y,r,t,tint){
 circle(c,x,y,r,'#0d2033',tint,3);
 circle(c,x+cos(t*2)*r*.3,y+sin(t*2)*r*.3,r*.68,'#030814');
 circle(c,x-r*.26,y-r*.28,r*.25,'#fff');
 circle(c,x+r*.23,y+r*.14,r*.08,'#d6f5ff')
}
function leaf(c,x,y,s,angle,fg){
 set(c,x,y,s,angle);
 shape(c,'M0 0Q45 -56 132 0Q53 57 0 0',fg?'#075147':'#104438');
 line(c,0,0,109,0,'#51a96e55',2);
 for(let i=1;i<6;i++)for(const d of [-1,1])line(c,i*16,0,i*16+20,d*(19-abs(i-3)*3),'#60ca8e33',2);
 c.restore()
}
lesson({
 id:'chameleon',title:'How do chameleons change color?',group:'Animals',
 control:['Crystal spacing',0,100,38,'%'],
 sources:[['Nature · How chameleons tune their colors','https://www.nature.com/articles/519265d'],['Teyssier and colleagues · Panther chameleon skin','https://www.nature.com/articles/ncomms7368']],
 steps:[
 ['A puzzle on a branch','Watch the stripes on this male panther chameleon. The leaf behind him stays green. How can his skin turn golden without a drop of paint?'],
 ['A message in color','A male may show bright colors when he meets a rival. His skin can send a message to another chameleon, even from a different branch.'],
 ['Zoom in on the skin','Look at the little diamonds in the window below. They stand for tiny crystals, packed inside special skin cells. Each one is much smaller than a grain of sand.'],
 ['Sunlight is a mix','White sunlight contains many colors. When it hits those crystals, some colors bounce back more strongly than others. The distance between the crystals makes a difference.'],
 ['Packed together','Close crystals reflect more blue light. Yellow coloring in the skin also plays a part. Together, these effects can make the skin we see look green.'],
 ['Spread apart','Now watch the spaces open up. The light bouncing back shifts toward longer waves, like yellow and red. Look for the orange patch by his shoulder.'],
 ['A different kind of color','A pigment is a material that absorbs some colors of light. A crystal pattern can change the reflected color just by changing the spacing. Both tricks happen in skin.'],
 ['Can you predict the color?','Where should the crystals move to bring back the green? Look for smaller gaps. Real chameleons have different patterns and a limited range of colors.']
 ],
 draw(c,t,v,manual){
 const cycle=t<4?.5-.46*cos(t*PI):t<7?ease((t-4.8)/1.05)*(1-ease((t-6.25)/.72)):1-ease(t-7);
 const p=manual??clamp(cycle+(v-38)*.014);
 const skin=(l,delta=0)=>'hsl('+(128-105*p+delta)+' 74% '+l+'%)';
 c.fillStyle=gradient(c,0,500,'#082332','#154941','#061929');c.fillRect(0,0,800,500);
 for(let i=0;i<26;i++)circle(c,rand(i)*810,rand(91+i)*310,15+rand(3+i)*48,'#b7ffc60b');
 for(let i=0;i<10;i++)leaf(c,i%2?821:-10,i*34,1.35,(i%2?PI:0)+sin(i*3+t)*.51,i%3===0);
 set(c,391,173,1);
 shape(c,'M-430 130Q-102 111 450 79',null,'#1e2833',34);
 shape(c,'M-430 129Q-102 110 450 78',null,'#874a38',26);
 shape(c,'M-430 121Q-102 102 450 70',null,'#db935b',8);
 for(const x of [-133,74]){
  shape(c,'M'+x+' 20q36 13 18 77',null,skin(25),24)
 }
 // The tail winds from the back into a narrowing spiral.
 let prev=[-127,-4];
 for(let i=0;i<180;i++){
  const a=i*.069-1.41,r=92-i*.49;
  const point=[-229-r*cos(a),10+r*sin(a)*.96+sin(t*2)*4];
  line(c,...prev,...point,skin(44+sin(i*.17)*9,8),36-i*.17);prev=point
 }
 set(c,0,0,1);
 c.scale(1,1+.02*sin(t*TAU));
 for(let i=0;i<29;i++){
  const x=i*10-162,y=-106+.00385*(x-12)**2;
  poly(c,[[x,y+9],[x+5,y-11],[x+13,y+9]],skin(51,6))
 }
 const torso=shape(c,'M-195 3Q-138 -108 4 -110Q85 -115 158 -51L153 8Q99 74 -31 65Q-136 62 -195 3Z',gradient(c,-105,173,skin(64),skin(47),skin(32),'#e8e679'),'#102528',3);
 c.save();c.clip(torso);
 for(let i=0;i<7;i++){
  set(c,-175+i*53,-110,1,.1);
  shape(c,'M-17 0L14 0Q-2 58 24 88L5 144Q-41 78 -17 0',skin(31,34));
  c.restore()
 }
 for(let i=0;i<390;i++)circle(c,rand(i)*350-191,rand(i+540)*175-112,rand(i+83)*3+1,i%4?'#fffbad44':'#081b3033');
 for(let x=-180;x<120;x+=10)circle(c,x,12+sin(x/47)*5,4,'#ffe1a9');
 c.restore();c.restore();
 // Turret eye, helmet and grasping feet.
 shape(c,'M100 9Q137 -51 109 -129L259 -32Q296 -12 266 7L152 38Z',gradient(c,-112,151,skin(64,-10),skin(48),skin(32,17)),'#122f32',3);
 shape(c,'M163 1Q211 13 276 -10',null,'#092236',4);
 for(let i=0;i<22;i++)circle(c,144+rand(i)*83,-8+rand(i+13)*18,2.2,'#fff1b7aa');
 for(let r=42;r>17;r-=5)circle(c,188,-45,r,skin(41+(r%10)*2,12),'#1738357a',2);
 eye(c,191,-45,17,t,'#fbe8a0');
 for(const x of [-109,96]){
  const y=x<0?107:94;
  shape(c,'M'+x+' 9q-52 30 -19 52l30 '+(y-66),null,'#153230',31);
  shape(c,'M'+x+' 9q-52 30 -19 52l30 '+(y-66),null,skin(48,-10),24);
  for(const d of [-1,1])for(let k=0;k<2;k++)line(c,x+9,y-9,x+11+d*(11+k*8),y+10-k*6,skin(67,-22),7)
 }
 c.restore();
 box(c,26,328,748,153,25,'#061729ee','#a3ffc342',2);
 label(c,'Inside the skin',50,361,24,'#fff','left');
 label(c,p>.6?'Wider gaps':p<.35?'Smaller gaps':'Changing gaps',50,414,23,'#9bddd2','left');
 const spacing=21+19*p;
 c.save();box(c,263,345,216,117,13,'#18354b');c.clip();
 for(let row=0;row<3;row++)for(let i=-6;i<=6;i++){
  const x=366+(i+.5*(row%2))*spacing,y=377+row*29;
  poly(c,[[x-9,y],[x,y-11],[x+9,y],[x,y+11]],'#d3f8ff','#7ba4d1',1)
 }
 c.restore();
 const reflected='hsl('+(210-190*p)+' 98% 68%)';
 label(c,'Reflected light',621,362,23,'#fff');
 for(let j=1;j<=225;j++){
  const wave=x=>419+19*sin((x/(27+41*p)-t*4)*TAU);
  line(c,511+j,wave(j-1),512+j,wave(j),reflected,4)
 }
 }});


lesson({
 id:'fish',title:'How do fish breathe underwater?',group:'Animals',
 control:['Oxygen in water',0,100,76,'%'],
 sources:[['De Anza College · Gills and countercurrent exchange','https://www.deanza.edu/faculty/heyerbruce/b6a_pdf/6A%20Manual%2022F.pdf#page=137'],['USGS · Dissolved oxygen','https://www.usgs.gov/special-topics/water-science-school/science/dissolved-oxygen-and-water']],
 steps:[
 ['A mouthful of water','Watch this fish open its mouth. It needs oxygen, just like you. But there’s no air tank or snorkel. Where can a fish find oxygen?'],
 ['Hidden in the water','Oxygen gas can dissolve in water. The bright dots stand for tiny oxygen molecules mixed into the water. A fish can use them without swallowing bubbles.'],
 ['Follow the flow','Water comes in through the mouth. It washes over the gills behind the head and leaves through a gap under each gill cover. Watch the blue arrows.'],
 ['A feathery filter?','Gills have rows of thin threads covered in tiny folds. All those folds make a huge surface where water can come very close to blood.'],
 ['A tiny crossing','Zoom in below. There’s more oxygen in the incoming water than in the nearby blood. Oxygen moves across a thin wall into blood. This spreading is called diffusion.'],
 ['Two ways at once','The water and blood flow in opposite directions. This lets the blood keep meeting water with more oxygen, so oxygen can move across along the whole path.'],
 ['Deliver the oxygen','Blood carries oxygen to muscles and other body parts. Another gas, carbon dioxide, makes the return trip. It moves from the blood into water at the gills.'],
 ['What if oxygen runs low?','Turn down the oxygen supply. Fewer bright dots can cross into the blood. A fish can struggle to breathe even with plenty of water around it.']
 ],
 draw(c,t,v,manual){
 water(c,t);
 const pulse=.5+.5*sin(t*TAU*2),amount=round(v*.25);
 for(let i=0;i<12;i++){
  const x=28+rand(i)*770,y=22+rand(i+80)*230;
  ellipse(c,x,y,26,8,'#01233948');poly(c,[[x+20,y],[x+35,y-11],[x+35,y+11]],'#01233948')
 }
 set(c,384,153+sin(t*TAU)*6,1);
 set(c,135,-10,1,.12*sin(t*TAU*2));
 shape(c,'M-8 6 Q93 -83 155 -89 L118 -7 L158 68 Q83 63 -8 6',gradient(c,-85,149,'#ffe8a1','#ef7140','#e34f53'),'#ffe39a',2);
 for(let i=0;i<12;i++)line(c,10,0,130+abs(i-6)*3,-78+i*12,'#ffdfa892',2);
 c.restore();
 shape(c,'M-100 -48Q6 -164 126 -65L148 -25Z','#f4924e','#ffd988');
 for(let i=0;i<10;i++)line(c,6+i*12,-45,rand(i)*9+i*12-21,-99+(.008*(i*12-16)**2),'#fff1be55',3);
 shape(c,'M7 36Q86 128 125 52L101 14Z','#f58f57');
 const body=shape(c,'M-229 7Q-121 -138 66 -63Q115 -41 172 -27L172 10Q102 18 62 52Q-108 134 -229 7',gradient(c,-81,166,'#125694','#19cbd8','#91f0de','#ffcf82'),'#13426a',3);
 c.save();c.clip(body);
 for(let i=0;i<11;i++)for(let j=0;j<17;j++){
  const x=-75+16*j+i%2*8,y=i*16-85;
  c.beginPath();c.arc(x,y,9,-1.2,1.2);c.strokeStyle='#025e8940';c.lineWidth=2;c.stroke()
 }
 for(let i=0;i<7;i++){
  const x=-55+i*33;
  poly(c,[[x,-88],[x+27,-90],[x+22,-29],[x+12,10]],'#06478668')
 }
 c.restore();
 eye(c,-165,-24,19,t,'#ffeb9e');
 shape(c,'M-75 11Q-2 0 38 48Q-42 79 -75 11','#ffa545','#ffce81');
 shape(c,'M-117 -47Q-63 -3 -104 58Q-138 24 -117 -47','#722e58','#ffd4a2',3);
 for(let i=0;i<10;i++)line(c,-114,-41+i*9,-98+9*sin(i*.35)+pulse*5,-36+i*9,'#ff766b',4);
 poly(c,[[-235,-pulse*8],[-190,10],[-219,18+pulse*6]],'#072339');
 arrow(c,-336,7,-248,7,'#8eeaff',6);
 arrow(c,-97,62,-34,109,'#8eeaff',5);
 for(let i=0;i<amount;i++){
  const f=wrap(t*1.7+i*.38196);
  if(f<.74)circle(c,-350+f*320,9+sin(i*23)*7,4.3,'#fff9ab')
 }
 c.restore();
 label(c,'Water in',86,116,23,'#bdf7ff');label(c,'Out',409,251,22,'#bdf7ff');
 line(c,276,214,208,303,'#a6d8ff99',2);
 badge(c,'Gills',236,251,'#ffcc94');
 box(c,35,301,730,176,21,'#081b35','#386285',2);
 box(c,175,321,564,56,11,'#126489');
 box(c,175,400,564,56,11,gradient(c,400,55,'#953053','#662956'));
 label(c,'Water',102,346,23,'#99efff');label(c,'Blood',102,430,23,'#ffb0ab');
 arrow(c,197,350,711,350,'#78e8ff',3);arrow(c,710,428,197,428,'#ff999e',3);
 for(let i=0;i<13;i++)ellipse(c,202+wrap(i/13-t*.65)*498,419+sin(i*4)*7,12,7,'#ff926777',-.2);
 line(c,177,389,736,389,'#d1c4d4',5);
 const co2=manual??(t>=6&&t<7);
 for(let i=0;i<(co2?13:amount);i++){
  const f=wrap(t*1.09+i*.38196),x=201+rand(400+i)*491;
  const travel=f<.42?mix(182,x,f/.42):f<.66?x:mix(x,182,(f-.66)/.34);
  const h=ease((f-.42)/.24);
  circle(c,co2?909-travel:travel,(co2?mix(433,353,h):mix(353,433,h))+sin(i*38)*12,5.5,co2?'#d4b8ff':'#fff7a9','#0c1936',1)
 }
 badge(c,co2?'Carbon dioxide':'Oxygen',647,264,co2?'#d4b8ff':'#fff7a9',21);
 }});

lesson({
 id:'strength',title:'Which animal is strongest for its size?',group:'Animals',
 control:['Pulling force',0,1200,580,'×'],
 sources:[['Natural History Museum · Dung beetles','https://www.nhm.ac.uk/discover/how-dung-beetles-keep-the-world-clean.html'],['Knell and Simmons · Measuring beetle strength','https://research.sbcs.qmul.ac.uk/r.knell/pdfs/Knell_and_Simmons_2010.pdf'],['Journal of Insect Science · Comparing strength tests','https://pmc.ncbi.nlm.nih.gov/articles/PMC4011365/']],
 steps:[
 ['A very tiny champion','Imagine a tug-of-war where points depend on how much you weigh. A little horned dung beetle is one of the champions. How could a beetle earn that title?'],
 ['What counts as strong?','An elephant can move a much heavier object than a beetle can. To compare them another way, we can ask how much each can pull compared with its own weight.'],
 ['Count in beetle weights','Suppose the tug on the string equals the weight of ten beetles the same size. The score is ten times body weight. We write that as 10×.'],
 ['A tunnel tug-of-war','Researchers put a beetle in a tunnel and attached a thread to its back. The beetle could brace its legs against the tunnel walls. Where would you put your feet?'],
 ['A bucket for a challenger','The thread went over a pulley to a little hanging container. The scientists added water. A heavier container made the string tug harder on the beetle.'],
 ['The biggest pull','One horned dung beetle held against a pull equal to 1,141 times its own weight. That’s more than a thousand beetle weights pulling on a single beetle!'],
 ['Grip matters','The beetle had tunnel walls to push against. On a smooth, open floor, the same beetle might slip much sooner. How you test strength changes what you measure.'],
 ['A record with a rule','This was a pulling contest. Carrying something on your back would be a different event. Our gauge compares your chosen tug with one remarkable result, not every beetle’s limit.']
 ],
 draw(c,t,v,manual){
 c.fillStyle=gradient(c,0,500,'#211730','#56372f','#1f1c2d');c.fillRect(0,0,800,500);
 const reading=round(v),ratio=reading/1200,lift=ratio*4;
 for(let i=0;i<290;i++)ellipse(c,800*rand(i),500*rand(i+422),2+rand(i+76)*10,2+rand(i+58)*5,i%4?'#ffeab016':'#150f204f',i);
 box(c,-20,93,551,238,48,'#170f1c','#885636',12);
 for(let i=0;i<58;i++)for(const d of [-1,1])ellipse(c,9*i,212+d*(119+rand(i+7)*7),9,5,'#ba7e4e88',i*.7);
 badge(c,'Tunnel test',144,46,'#ffe2a6');
 const stage=clamp((t-3.9)/1.65),tow=round(1141*stage),reference=!manual&&t>=3.9&&t<6;
 label(c,reference?'Example trial':'Your pull',614,46,23,'#f0e0cb');
 const load=reference?tow:reading,pressure=load/1200,slip=ease((load-1141)/58);
 const x=267+slip*70+sin(t*TAU*3)*pressure*2,y=212;
 // Rope follows the top and right tangencies of the pulley.
 const dy=138+slip*44;
 line(c,x+30,y-32,650,180,'#f0d6a6',5);
 circle(c,650,214,34,'#62758a','#c4cdd7',5);
 for(let i=0;i<5;i++){
  const a=i*TAU/5+slip*1.3;line(c,650,214,650+27*cos(a),214+27*sin(a),'#132536',8)
 }
 circle(c,650,214,8,'#edf6ff');
 line(c,685,214,685,dy+100,'#f0d6a6',5);
 set(c,685,dy+100,1);
 line(c,0,0,-56,27,'#e6d7ad',3);line(c,0,0,56,27,'#e6d7ad',3);
 box(c,-56,27,112,81,8,'#c1f6ff20','#b6d7e9',3);
 box(c,-52,103-71*pressure,104,71*pressure,3,'#55c8e4');
 line(c,-61,26,61,26,'#ecfaff',7);
 label(c,load+'×',0,67,23,'#fff');
 c.restore();
 set(c,x,y,1);
 for(const side of [-1,1])for(let i=0;i<3;i++){
  const h=(i-1)*80,bend=sin(t*TAU*2+i)*4;
  const end=h*1.74-16;
  const joints=[[h,side*32],[h*1.43+12,side*72],[end,side*(102+bend)],[end-17,side*113]];
  path2(c,joints,'#0a0c17',20);path2(c,joints,'#456777',10);path2(c,joints,'#7baca5',3);
  for(let n=0;n<3;n++)line(c,end-8+n*5,side*109,end-20+n*5,side*117,'#cba471',4)
 }
 const carapace=gradient(c,-71,137,'#16213a','#598b94','#254a57','#0c1727','#355761');
 ellipse(c,48,0,105,66,carapace);
 for(let d of [-1,1])for(let b=1;b<7;b++){
  const h=d*b*9;shape(c,'M-14 '+h+'Q105 '+h*1.5+' '+(151-b*b)+' '+h*.46,null,'#0616268f',3)
 }
 line(c,0,0,150,0,'#061020',3);
 ellipse(c,-42,0,64,64,carapace);
 ellipse(c,-105,0,43,43,carapace);
 for(const d of [-1,1]){
  set(c,-96,d*21,1);c.scale(1,d);
  shape(c,'M-7 4Q-63 58 -90 19Q-74 45 -11 -8Z','#57747e','#9cb0aa');
  circle(c,-23,2,6,'#0a0f19','#d6ab69',2);
  c.restore()
 }
 c.restore();
 line(c,x+32,y-32,x+48,y-20,'#edd9ae',5);
 box(c,27,375,746,108,20,'#0c1729','#d5b57f55',2);
 label(c,'Your pull   '+reading+'×',53,406,23,'#8df2e4','left');
 label(c,'Beetle record   1,141×',742,406,22,'#ffdb89','right');
 box(c,55,437,690,18,9,'#293753');if(reading)box(c,55,437,690*ratio,18,9,reading>1141?'#ff967c':'#4acebc');
 line(c,55+690*1141/1200,426,55+690*1141/1200,465,'#ffdb89',5);
 if(reference)circle(c,55+690*tow/1200,446,8,'#fff');
 if(t>=4&&t<5.55)for(let i=0;i<6;i++)circle(c,720,110+wrap(i/6+t*2)*146,4,'#99eaff');
 }});
function path2(c,points,col,w){
 c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.strokeStyle=col;c.lineWidth=w;c.stroke()
}


function angler(c,t,shine){
 set(c,282,265+sin(t*TAU)*12,1);
 const tail=sin(t*TAU*2)*17;
 shape(c,'M-102 9Q-180 '+(-25+tail)+' -222 '+(-88+tail)+'L-208 '+tail+'L-230 '+(73+tail)+'Q-145 14 -101 46','#466590','#6685a3');
 for(let i=0;i<9;i++)line(c,-116,24,-199,-58+14*i+tail,'#24365899',3);
 shape(c,'M-87 -18L-133 -108L-96 -76L-100 -130L-56 -86L-47 -122L12 -69Z','#42648b');
 const body=shape(c,'M-138 -15Q-81 -94 -28 -106Q127 -153 170 -35L112 21L188 31Q119 130 5 112Q-98 94 -138 34Z',gradient(c,-90,210,'#6278a8','#354776','#18284e','#254579'),'#87a9ba',3);
 c.save();c.clip(body);
 for(let i=0;i<210;i++)ellipse(c,rand(i)*330-145,rand(i+300)*235-119,6,3,'#8eedef21',.65);
 c.restore();
 shape(c,'M-17 16Q-54 54 -96 31Q-34 119 25 35Z','#3a6a8a','#7489a4');
 eye(c,92,-52,26,t,'#97ccde');
 for(let i=0;i<6;i++){
  const x=121+i*8,y=12-i*7;
  poly(c,[[x,y],[x+6,y-6],[x+10,y+7+i*2]],'#f7ebd6');
  poly(c,[[x,23+i],[x+6,24+i],[x+8,14-i]],'#c5d9df')
 }
 const ex=211+14*cos(t*TAU),ey=-78+12*sin(t*TAU);
 shape(c,'M26 -93Q89 -237 197 -174Q233 -152 '+ex+' '+ey,null,'#7b9da7',7);
 circle(c,ex,ey,14,'#334c65');
 if(shine>.001){
  c.save();c.globalAlpha*=shine;glow(c,ex,ey,125,'#1edbff');glow(c,ex,ey,49,'#76faff');circle(c,ex,ey,13,'#e7ffff');c.restore()
 }
 const baitX=408-126*shine+sin(t*4)*18;
 set(c,baitX,-65+cos(t*TAU)*20,.7);
 poly(c,[[28,0],[77,-32],[67,0],[77,32]],'#85a8c5');ellipse(c,0,0,51,23,'#acc7d8');
 circle(c,-29,-5,6,'#091335');c.restore();c.restore();
 badge(c,'Anglerfish',197,432,'#a1faff');
}
function shrimp(c,t,shine){
 const burst=wrap(t*1.1);
 set(c,461+burst*70,240+sin(t*TAU)*26,1);
 for(let i=0;i<10;i++){
  const x=i*15-63;shape(c,'M'+x+' 20q-27 42 '+(-11+sin(t*11+i)*15)+' 62',null,'#fb8c7b',4)
 }
 for(let i=0;i<3;i++)shape(c,'M-82 -10Q-188 '+(-154+30*i)+' -290 '+(-38+i*32),null,'#ffac8c',3);
 for(let i=7;i>=0;i--){
  const a=i*.25;
  ellipse(c,131*sin(a),72*(1-cos(a)),41-i*2,44-i*3,gradient(c,-42,135,'#ffba8f','#d74569','#663c67'),a)
 }
 shape(c,'M-155 -24L-82 -35Q-44 -61 13 -42L0 39Q-56 61 -103 0Z',gradient(c,-46,94,'#ffa586','#c83858','#653660'),'#ffad91');
 eye(c,-88,-20,11,t,'#ffca99');
 for(let i=0;i<3;i++)ellipse(c,115+i*14,124-i*4,13,37,'#e37274',.75-.4*i);
 c.save();c.globalAlpha*=shine*(1-ease((burst-.69)/.31));
 for(let i=0;i<120;i++){
  const d=burst*(45+rand(i)*211);
  const x=-85-d,y=13+(rand(i+51)-.5)*d*.87;
  glow(c,x,y,17+rand(i)*25,'#106ed0');circle(c,x,y,rand(i)*3,'#acffff')
 }
 c.restore();c.restore();badge(c,'Glowing cloud',393,433,'#98edff')
}
function squid(c,t,shine){
 for(let j=0;j<6;j++)poly(c,[[j*160,0],[j*160+90,0],[j*180+50,427],[j*180-130,427]],'#96e8ff12');
 set(c,396,204+8*sin(t*TAU),1.12);
 for(const d of [-1,1]){
  set(c,0,0,1);c.scale(1,d);shape(c,'M-43 0Q-191 147 -193 7Z','#427591','#b2e0df');
  c.restore()
 }
 shape(c,'M-193 0Q-105 -81 38 -57L38 56Q-101 79 -193 0Z',gradient(c,-56,112,'#4b9cb1','#1e4a69','#081a2e'));
 for(let i=0;i<8;i++){
  const y=i*9-35;
  shape(c,'M105 '+y+' Q156 '+(y*1.63+sin(t*10+i)*12)+' 181 '+y+'T'+(220+17*sin(i))+' '+(y+sin(i+t*9)*18),null,'#6aafd0',6)
 }
 ellipse(c,81,0,58,51,'#285978');eye(c,98,-6,22,t,'#a6e1ff');
 for(let i=0;i<12;i++){
  const x=i*19-122,y=48-17*(x/138)**2;
  circle(c,x,y,5,'#5085a4');
  c.save();c.globalAlpha*=shine;glow(c,x,y,29,'#6bd5ff');circle(c,x,y,5,'#e6ffff');c.restore()
 }
 c.restore();
 for(let i=0;i<3;i++)arrow(c,329+i*68,375,329+i*68,308,'#93cbef99',3);
 badge(c,'Seen from below',396,435,'#94eaff')
}
lesson({
 id:'glow',title:'Why do some animals glow in the dark?',group:'Animals',
 control:['Glow brightness',0,100,85,'%'],
 sources:[['NOAA · What is bioluminescence?','https://oceanexplorer.noaa.gov/ocean-fact/bioluminescence/'],['Smithsonian Ocean · Bioluminescence','https://ocean.si.edu/ocean-life/fish/bioluminescence']],
 steps:[
 ['A light in the dark','Down where sunlight barely reaches, a little blue light is moving. A small fish swims closer. Can you spot the animal holding that tiny lantern?'],
 ['Living light','Making light with a chemical reaction inside a living thing is called bioluminescence. Energy from the reaction escapes as light. No battery or sunshine is needed.'],
 ['A glowing fishing rod','This deep-sea anglerfish has a lure hanging near its mouth. Tiny bacteria inside the lure make light. A curious fish might come close enough to become lunch.'],
 ['An escape trick','Another animal uses light to get away. Some deep-sea shrimp squirt out a cloud of glowing liquid. A hunter may follow the flash while the shrimp escapes.'],
 ['Watch the cloud','Can you track two things at once? Follow the bright cloud, then find the shrimp again. Look how the cloud spreads out while the shrimp moves away.'],
 ['A glowing disguise','Imagine looking up toward the brighter water above. A squid swimming overhead would look like a dark shape. Could adding lights to its belly help it hide?'],
 ['Matching the sky','Some squid match their belly lights to the faint light from above. Seen from below, the dark outline becomes harder to spot. The lights here are enlarged.'],
 ['One trick, different jobs','An anglerfish can lure dinner. A shrimp can distract a hunter. A squid can hide. The same big idea, making light, solves three different problems.']
 ],
 draw(c,t,v,manual){
 water(c,t,true);
 const pulse=(.83+.17*sin(t*TAU*2))*v/100;
 const scene=(fn,alpha)=>{if(alpha>0){c.save();c.globalAlpha=alpha;fn(c,t,pulse);c.restore()}};
 scene(angler,1-ease((t-2.8)*3)+ease((t-7.53)*3));
 scene(shrimp,ease((t-2.8)*3)*(1-ease((t-4.8)*3)));
 scene(squid,ease((t-4.8)*3)*(1-ease((t-7.53)*3)));
 badge(c,t<3?'Lure':t<5?'Escape':t<7.7?'Camouflage':'Lure',400,47,'#9ceaff')
 }});

if(typeof experiment==="function"){
experiment('chameleon','Tune the skin',[['Crystal gaps',0,100,30,'%'],['Magnifier',1,3,1,'×']],
 [['Close',4,1],['Wider',92,1],['Look inside',52,3]],
 (gap,z)=>'Drag sideways across the chameleon. '+(gap<42?'Closely packed crystals reflect shorter waves. A layer of yellow pigment helps the skin look green.':'More space between crystals reflects longer waves. Look at the distance between the crests.')+' Zoom in on the crystals to compare.',
 (c,s,gap,z)=>{
  science.get('chameleon').draw(c,s*.24,38,gap/100);
  if(z===1)return;
  c.save();circle(c,398,213,128,'#12243b','#bcf8ed',4);c.clip();
  const d=(21+19*gap/100)*z;
  for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
   const x=398+d*(i+.5*(j%2)),y=213+47*j,r=9*z;
   poly(c,[[x-r,y],[x,y-r],[x+r,y],[x,y+r]],'#a1dff6','#fff')
  }c.restore();badge(c,'Crystal gaps',398,50)
 },(x,y,set)=>set(0,x/8));
experiment('fish','Track the gases',[['Oxygen in water',0,100,80,'%'],['Follow',0,1,0,v=>v?'Carbon dioxide':'Oxygen']],
 [['Fresh water',95,0],['Low oxygen',9,0],['Waste gas',75,1]],
 (o,g)=>g?'The purple dots travel from blood into water. Carbon dioxide leaves the fish through the same thin gills.':o<20?'There is still water flowing through the mouth. Fewer yellow dots cross into the blood. The fish needs oxygen dissolved in the water.':'Watch one yellow dot travel right with the water, cross the pale line, then turn left with the blood. Try following the gas that travels the other way.',
 (c,s,o,g)=>science.get('fish').draw(c,s*.32,o,!!g),
 (x,y,set)=>set(1,y>389?1:0));
experiment('strength','Test a pull',[['Pull',0,1200,300,'×'],['Model mass',1,10,2,' g']],
 [['Ten times',10,2],['Record',1141,2],['Beyond',1200,2]],
 (v,m)=>'For a '+m+' gram model, that pull equals the weight of '+(v*m).toLocaleString('en-US')+' grams. '+(v===1141?'You matched the measured record!':v>1141?'That’s past the measured record for this test.':'Drag along the meter to match the gold mark. Double the model mass. The ratio stays the same.')+' Actual beetles vary.',
 (c,s,v,m)=>{science.get('strength').draw(c,s*.12,v,true);badge(c,(v*m).toLocaleString('en-US')+' g load',330,345,'#fcda94')},
 (x,y,set)=>set(0,1200*(x-55)/690));
experiment('glow','Try a glow',[['Animal',0,2,0,v=>['Anglerfish','Shrimp','Squid'][v]],['Glow',0,100,86,'%']],
 [['Lure',0,95],['Escape',1,86],['Hide',2,68]],
 (k,v)=>['A bright lure draws prey close. Dim it and watch the little fish move farther away.','A cloud of glowing material can distract a hunter while the shrimp escapes. See what happens with the light off.','Light from above can reveal a dark outline. Some squid light up their undersides to blend in. Too much light can also give them away.'][k],
 (c,s,k,v)=>{water(c,s*.16,true);[angler,shrimp,squid][k](c,s*.45,v/100);badge(c,['Lure','Escape','Camouflage'][k],400,47,'#9ceaff')},
 (x,y,set)=>set(1,100-y/5));

}
})();
