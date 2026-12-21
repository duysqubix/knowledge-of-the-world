// An original print proof keeps the same artwork throughout the production line.
let stopFactory=()=>{},printPosition=0,printSettings={reverse:false,raised:true,cut:0,inks:15};
const lineStops=[
 ['How Pokémon cards are made','Why does one card shine in the picture and another around it? Drag this sample to tilt it. Run the line to see how it’s made.',1,'Design & artwork'],
 ['A sheet of card stock','A printer lays out many cards on one sheet. Follow the center position as paperboard becomes a finished card.',3,'Sheet layout'],
 ['Bond the foil','A roller presses a thin reflective film onto the stock. Tiny grooves split light into colors that shift as you tilt the sheet.',4,'Foil film'],
 ['Choose what shines','Opaque white ink hides part of the foil. Switch the mask to move the shine between the picture and the rest of the card.',4,'White ink mask'],
 ['Build the colors','Cyan and magenta go down first in this model. Toggle the inks below to see how each one changes the picture.',3,'Color separation'],
 ['Finish the print','Yellow fills in the warm tones. Black adds shadows and sharp lettering. Turn off a color to see what it contributes.',3,'Four-color print'],
 ['Feel the ridges','A precision coating can add raised lines. Move the light to pick out their edges. Turn the ridges off and the foil still shines.',5,'Surface texture'],
 ['Cut & check','The sheet separates and the corners are rounded. Shift the cut and compare the borders. An uneven cut can leave one edge too thin.',6,'Cutting & inspection'],
 ['Build the stack','In this English 151 example, seven ordinary slots and three foil slots make ten game cards. Watch where your sample lands.',7,'Pack assembly'],
 ['Seal the booster','The wrapper closes around the stack and the ends are sealed. Packs go into products that travel to stores. The outside hides the pull.',9,'Factory to store'],
 ['Open your pack','The buyer opens the wrapper. The star marks a rare on this sample. Compare both finishes. The shine moves, but the rarity stays put.',2,'Inspect the pull']
];
function startFactory(dest){
 const clamp=v=>Math.max(0,Math.min(1,v)),mix=(a,b,x)=>a+(b-a)*x;
 const ease=x=>(x=clamp(x),x*x*(3-2*x)),PI=Math.PI;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let t=/^line-\d+$/.test(dest)?Math.min(10,+dest.slice(5)):dest==='home'?0:printPosition;
 let goal=t,playing=false,speed=1,idx=-1,frame,clock=0,previous=0,tilt=.25,lean=-.15,holding=false,auto=!reduce;
 let {reverse,raised,cut,inks}=printSettings,spread=0,separate=false;
 document.body.classList.add('mill');
 app.innerHTML=`<section class="line" aria-label="Interactive card factory">
 <div class="lineText"><div class="lineCaption"><small id="lineStep"></small> <button id="factoryVoice" style="margin-left:8px;font-size:.82rem;min-height:32px;border:1px solid #617585;border-radius:20px;padding-inline:12px">Listen</button><h1 id="lineTitle"></h1><p id="lineCopy"></p><a class="lineLink" id="more"></a></div>
 <div class="lineTools" id="tools" aria-label="Station controls"></div></div>
 <div class="lineViewport"><canvas id="lineCanvas" tabindex="0" aria-label="Original sample trading card in production. Drag or use the arrow keys to move the light."></canvas></div>
 <div class="linePanel">
 <div class="lineNav"><button id="run">▶ Run</button><button class="arrow" id="earlier" aria-label="Previous station">‹</button><span id="read" class="lineRead"></span><button class="arrow" id="later" aria-label="Next station">›</button><button id="pace" aria-label="Playback speed">1×</button></div>
 <div class="lineTrack">${lineStops.map((_,i)=>`<i style="left:${i*10}%"></i>`).join('')}<input id="scrub" type="range" min="0" max="10" step="any" value="${t}" aria-label="Move through the factory"></div>
 <div class="lineNames">${[[0,'Proof'],[1,'Stock'],[2,'Foil'],[3,'Mask'],[5,'Print'],[6,'Texture'],[7,'Cut'],[8,'Stack'],[9,'Seal'],[10,'Open']].map(([n,s])=>`<button data-seek="${n}">${s}</button>`).join('')}</div></div></section>
 <section class="wrap lineBelow"><h2>Explore the real cards</h2><p>The live press uses an original sample. It combines steps to show how they work, including an optional texture pass. The nine labs below use actual Pokémon cards from English Scarlet &amp; Violet—151. Sheet layouts, pack order and coatings are illustrative.</p>
 ${navigation()}<a class="secondary" href="#recap">Try the review</a></section>`;
 const el=id=>document.getElementById(id),cv=el('lineCanvas'),g=cv.getContext('2d'),bar=el('scrub');
 const width=360,height=504;
 function layer(w=width,h=height){const a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d',{willReadFrequently:true})}
 function rect(c,x,y,w,h,r,fill,stroke,weight=1){
  c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.lineWidth=weight;c.strokeStyle=stroke;c.stroke()}
 }
 function grad(c,x,y,X,Y,colors){
  const l=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>l.addColorStop(i/(colors.length-1),v));return l
 }
 function label(c,s,x,y,size,color,align='left',font='Space,Arial'){
  c.fillStyle=color;c.textAlign=align;c.font=`700 ${size}px ${font}`;c.fillText(s,x,y)
 }
 function path(c,points,col,fill=false,size=1){
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  if(fill){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=size;c.stroke()}
 }
 function disc(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,2*PI);c.fillStyle=color;c.fill()}
 let seed=342;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 const master=layer(),a=master;
 function artwork(){
 seed=342;
 rect(a,0,0,360,504,0,'#d8dddf');rect(a,10,10,340,484,13,grad(a,0,0,300,480,['#97dbf6','#edf8ff','#8cbdd9','#e3effb']),'#263648',3);
 label(a,'AURORA RIDGE',25,48,28,'#0f253b');label(a,'✦',331,49,31,'#172844','right','Arial');
 a.save();rect(a,24,63,312,260,4,'#132b5d');a.clip();
 rect(a,24,63,312,260,0,grad(a,0,65,0,310,['#121345','#394abb','#cc4e9e','#ffb14d','#ffd987','#9d457c','#111948']));
 for(let j=0;j<116;j++)disc(a,24+rnd()*312,65+rnd()*105,.35+rnd()*1.3,'#ffe9c8');
 for(let j=0;j<55;j++){
  const x=30+rnd()*340,y=80+rnd()*77;path(a,[[x,y],[x-160,y+62]],'#b2fafa26',false,1+rnd()*4)
 }
 const sun=grad(a,0,100,0,211,['#fffbd7','#ffca49','#ff7162']);
 disc(a,224,164,54,sun);
 for(let j=0;j<8;j++)path(a,[[165,163+j*6],[283,163+j*6]],'#ff647c',false,1+j*.35);
 for(let j=0;j<3;j++){
  const points=[[15,238]];
  for(let x=15;x<=350;x+=6)points.push([x,163+19*j+25*Math.sin(x*.036+j*2)+11*Math.sin(x*.08)+rnd()*10]);
  points.push([350,240]);path(a,points,['#844798','#3d338b','#171e54'][j],true)
 }
 path(a,[[10,238],[58,191],[122,103],[174,181],[219,219],[264,169],[344,213],[344,247]],'#172756',true);
 path(a,[[122,103],[115,135],[127,138],[151,186],[165,188],[181,215],[217,220],[174,181]],'#f89583',true);
 path(a,[[122,103],[83,164],[109,145],[99,172],[124,137],[143,151]],'#fff6da',true);
 path(a,[[264,169],[247,192],[257,189],[271,197],[264,183],[290,186]],'#afbbff',true);
 rect(a,20,221,326,65,0,grad(a,0,220,0,285,['#ffcb8d','#dd5283','#252969']));
 for(let j=0;j<92;j++){let y=222+rnd()*61,x=215+(rnd()-.5)*121;path(a,[[x,y],[x+rnd()*37,y]],'#ffedab99',false,1+rnd()*2)}
 for(let i=0;i<43;i++){
  const x=i%2?rnd()*130:335-rnd()*68,h=(25+rnd()*84)*(x<180?1-x/191:.72);
  for(let j=0;j<5;j++){let y=290-h+j*h*.17;path(a,[[x,y-10],[x-h*(.08+j*.023),y+h*.35],[x+h*(.08+j*.023),y+h*.35]],'#0c1939',true)}
 }
 a.restore();rect(a,24,63,312,220,3,null,'#15253d',4);
 rect(a,24,290,312,24,3,'#14283e');label(a,'FIELD SERIES    /    ALPINE',36,307,13,'#c8e8ff');label(a,'01',321,307,13,'#ffdc55','right');
 label(a,'Northern lights',28,360,25,'#13283f');label(a,'80',330,360,25,'#13283f','right');
 path(a,[[28,376],[332,376]],'#405c72');
 label(a,'Glacier glow',28,411,23,'#13283f');label(a,'120',330,411,23,'#13283f','right');
 path(a,[[28,435],[332,435]],'#405c72');
 label(a,'PRESS SAMPLE',28,470,14,'#13283f');label(a,'001   /   001     ★',329,470,17,'#13283f','right','Arial');
 }
 artwork();
 const source=layer(),faces=new Map();
 function prepare(){
  artwork();faces.clear();
  source.drawImage(master.canvas,0,0);
 }
 document.fonts.ready.then(prepare);prepare();
 function face(mask){
  if(faces.has(mask))return faces.get(mask);
  const c=layer(),im=source.getImageData(0,0,width,height),d=im.data;
  for(let i=0;i<d.length;i+=4){
   const max=Math.max(d[i],d[i+1],d[i+2])||1;
   for(let j=0;j<3;j++)d[i+j]=((mask&(1<<j))?d[i+j]/max:1)*((mask&8)?max:255)
  }
  c.putImageData(im,0,0);faces.set(mask,c.canvas);return c.canvas
 }
 const relief=layer();
 for(let i=-120;i<650;i+=6){
  const points=[];
  for(let j=0;j<=360;j+=3)points.push([j,i+19*Math.sin(j*.035+i*.013)+7*Math.sin(j*.081+i*.019)]);
  path(relief,points,'#05112f70',false,1.6);path(relief,points.map(([x,y])=>[x,y-1.55]),'#ffffffb0',false,1.4)
 }
 const plate=layer(),spectrum=['#ff94ca','#a589ff','#5fdfff','#53ffd0','#fff58d','#ff905e','#fb7ed8'];
 function rainbow(c,offset){
  const fill=c.createLinearGradient(-280+offset,-90,600+offset,440);
  for(let i=0;i<=28;i++)fill.addColorStop(i/28,spectrum[i%7]);
  return fill
 }
 const pass=(v,start,end)=>clamp((v-start)/(end-start));
 function wipe(c,n,fn){
  if(n<=0)return;c.save();c.beginPath();c.rect(0,0,360,504*clamp(n));c.clip();fn();c.restore()
 }
 function shine(c,light,amount,rev){
  c.save();c.beginPath();
  if(rev){c.rect(11,11,338,482);c.rect(24,63,312,220)}
  else{c.rect(0,0,360,504);c.rect(11,11,338,482);c.rect(24,63,312,220)}
  c.clip('evenodd');c.globalCompositeOperation='color-dodge';c.globalAlpha=amount*.52;
  c.fillStyle=rainbow(c,light*270);c.fillRect(0,0,360,504);
  c.globalCompositeOperation='screen';c.globalAlpha=amount*.58;
  const line=light*270;
  c.fillStyle=grad(c,-120+line,0,390+line,370,['#fff0','#ffffff02','#fff9','#fff0','#fff0']);c.fillRect(0,0,360,504);
  for(let i=0;i<52;i++){let x=(i*97)%340+10,y=(i*151)%478+10;
   c.globalAlpha=amount*Math.max(0,Math.sin(i*4+light*6))**7;
   path(c,[[x,y-7],[x+1.5,y-1],[x+6,y],[x+1,y+1],[x,y+7],[x-1,y+1],[x-6,y],[x-1,y-1]],'#fff',true)
  }
  c.restore()
 }
 const colors=['#00c5f1','#ff428b','#ffdd37','#222c3a'];
 function compose(light,t=printPosition){
  const c=plate;
  const proof=1-ease(t),film=proof+pass(t,1,2),mask=proof+pass(t,2,3);
  c.fillStyle='#f6f2e6';c.fillRect(0,0,360,504);
  if(t<1){c.drawImage(face(inks),0,0);shine(c,light,1,reverse)}
  else{
   wipe(c,film,()=>{c.fillStyle=rainbow(c,light*270);c.fillRect(0,0,360,504)});
   wipe(c,mask,()=>{
    c.fillStyle='#f8f8f6';c.beginPath();
    if(reverse){c.rect(24,63,312,220);c.rect(0,0,360,504);c.rect(11,11,338,482)}
    else{c.rect(11,11,338,482);c.rect(24,63,312,220)}
    c.fill('evenodd')
   });
   if(t>3){
    const n=clamp((t-3)/2)*4,k=Math.floor(n);
    function transfer(bits){
     c.drawImage(face(inks&bits),0,0);shine(c,light,1,reverse)
    }
    if(k>0)transfer((1<<k)-1);
    wipe(c,n-k,()=>transfer((1<<(k+1))-1))
   }
  }
  if(raised)wipe(c,proof+pass(t,5,6),()=>{
   c.globalAlpha=.3+.19*Math.cos(light*4);c.drawImage(relief.canvas,0,0)
  });
  if(t<1){c.fillStyle=`rgba(247,245,235,${1-proof})`;c.fillRect(0,0,360,504)}
 }
 function stamp(x,y,round,center=false){
  g.save();g.translate(x,y);
  rect(g,-180,-252,360,504,round,'#eee');g.clip();
  const dx=center?cut*pass(t,6,6.85):0;
  g.drawImage(plate.canvas,-180+dx,-252);
  if(dx)g.drawImage(plate.canvas,-540+dx,-252);
  g.restore()
 }
 function drum(y,color,name){
  g.save();g.translate(0,y);
  g.shadowColor='#030a19aa';g.shadowBlur=13;g.shadowOffsetY=6;
  rect(g,-251,-12,502,24,7,'#637691');g.shadowColor='transparent';
  rect(g,-208,-23,416,46,8,grad(g,0,-23,0,23,['#111928',color,'#f4ffff',color,'#152235']),'#b6cede');
  for(const dir of [-1,1]){
   rect(g,dir*215-12,-31,24,62,6,grad(g,0,-31,0,31,['#a0bbd5','#243649','#61748d']),'#1e303f');
   disc(g,dir*215,0,6,'#081625')
  }
  rect(g,-56,-15,112,30,6,'#08121ff2');label(g,name,0,6,16,'#fff','center');g.restore()
 }
 function machine(light){
  const sheet=ease(t/.87)*(1-ease((t-2.72)/.28));
  const die=ease((t-6)/.43)*(1-ease((t-6.55)/.45));
  const grid=Math.max(sheet,die);
  const peel=ease((t-6.5)/.48);
  if(grid>0){
   g.save();g.globalAlpha=grid;
   if(t<6){
    rect(g,-562,-786,1124,1572,0,'#e4e7e6');
    for(let j=0;j<4;j++){disc(g,-532+j*20,-771,8,colors[j]);disc(g,470+j*20,770,8,colors[j])}
   }
   for(const row of [-1,1,0]){
    if(t>=1&&t<3)compose(light,Math.floor(t)+clamp((t%1)*3-row-1));
    for(let col=-1;col<=1;col++){
     if(row||col)stamp((366+peel*225)*col,(510+peel*250)*row,peel*20)
    }
   }
   g.restore()
  }
  const rounded=(1-ease(t*2)+peel)*20;
  g.save();g.shadowColor='#0009';g.shadowBlur=19;g.shadowOffsetY=10;
  rect(g,-180,-252,360,504,rounded,'#2c4052');g.restore();
  stamp(0,0,rounded,true);
  if(t>6&&t<7){
   g.save();g.globalAlpha=die;g.setLineDash([8,6]);
   rect(g,-180,-252,360,504,16,null,'#ffdc55',4);g.setLineDash([]);
   const pos=pass(t,6.13,6.74);
   for(const dir of [-1,1]){
    const x=180*dir;
    rect(g,x-5,-252,10,504*pos,1,'#182330');
    const y=504*pos-252;disc(g,x,y,28,grad(g,x-28,y-28,x+28,y+28,['#c8ebfb','#465671','#fbffff']));
    disc(g,x,y,15,'#203249');disc(g,x,y,6,'#ffdc55')
   }
   g.restore()
  }
  if(t>1&&t<6&&(raised||t<5)){
   const n=t<3?Math.floor(t)-1:Math.min(6,2+Math.floor((t-3)*2));
   let p=t<3?t%1:t<5?((t-3)*2)%1:t-5;
   const color=['#90baff','#eee',...colors,'#e4aaff'][n];
   g.save();g.globalAlpha=ease(p*12)*ease((1-p)*12);
   if(t<3){
    g.translate(0,p*1530-765);g.scale(2.72,2.2);
    drum(0,color,n?'WHITE':'FOIL')
   }else drum(504*p-252,color,['','','CYAN','MAGENTA','YELLOW','BLACK','RELIEF'][n]);
   g.restore()
  }
 }
 // Separate physical layers for inspection, retaining the current mask.
 function stackView(light){
  const layers=['Stock','Foil','White','Color','Relief'];
  const total=raised?5:4;
  g.save();g.scale(1-.41*spread,1-.41*spread);
  for(let i=0;i<total;i++){
   const n=i-(total-1)/2;
   g.save();g.translate(n*113*spread,-n*98*spread);
   g.transform(1,-.13*spread,.37*spread,1-.36*spread,0,0);
   rect(g,-180,-252,360,504,18,i===0?'#f6eee0':i===1?rainbow(g,light*200):'#3045609e','#e1f2ff',2);
   g.clip();
   if(i===2){
    g.beginPath();g.rect(-156,-189,312,220);if(!reverse)g.rect(-169,-241,338,482);
    g.fillStyle='white';g.fill('evenodd')
   }
   if(i===3){g.globalAlpha=.8;g.drawImage(face(inks),-180,-252)}
   if(i===4)g.drawImage(relief.canvas,-180,-252);
   g.restore()
  }
  for(let i=0;i<total;i++){
   const n=i-(total-1)/2,x=n*113*spread-139,y=-n*98*spread-113;
   rect(g,x-58,y-23,116,46,9,'#081222','#85d4e5');
   label(g,layers[i],x,y+8,24,'#fff','center')
  }
  g.restore()
 }
 function pack(light){
  const join=ease((t-7)/.86),fold=ease((t-8.14)/.8),open=ease((t-9.22)/.78);
  const fan=join*(1-fold)*(1-open);
  const slot=reverse?8:9;
  for(let i=0;i<10;i++){
   if(i===slot)continue;
   const enter=ease((t-7-i*.028)/.55);
   if(!enter)continue;
   g.save();g.globalAlpha=enter*(1-open);
   g.translate((i-4.5)*62*fan+(i%2?-1:1)*740*(1-enter),10+Math.abs(i-4.5)*10*fan);
   g.rotate((i-4.5)*.067*fan);
   rect(g,-180,-252,360,504,19,'#dae4ef','#13253d',3);
   rect(g,-171,-243,342,486,14,i>=7?rainbow(g,light*210):i<4?'#295777':'#585199');
   rect(g,-162,-234,324,468,11,'#0d253ae0');
   label(g,i<4?'●':i<7?'◆':i<9?'R':'★',-143,-188,34,'#fff','center','Arial');
   for(let j=0;j<8;j++)rect(g,-147,-151+j*7,294,1,0,'#91c6de66');
   g.restore()
  }
  g.save();g.translate((slot-4.5)*62*fan,-38*fan-150*Math.sin(open*PI));
  g.rotate((slot-4.5)*.067*fan);
  stamp(0,0,20,true);g.restore();
  if(t<8.14)return;
  g.save();g.translate(0,open*756);g.globalAlpha=1-ease((open-.46)/.54);
  const close=ease((t-8.14)/.73);
  for(const sign of [-1,1]){
   g.save();g.translate(sign*650*(1-close),0);
   g.beginPath();g.rect(sign<0?-220:-1,-335,221,670);g.clip();
   rect(g,-210,-326,420,652,2,grad(g,-210,0,210,0,['#24416b','#95a7c5','#183058','#12172b','#355684','#12152a','#8295ab','#253c5b']));
   g.save();g.beginPath();g.rect(-203,-266,406,532);g.clip();
   g.drawImage(master.canvas,26,65,308,215,-210,-207,420,415);
   g.restore();
   rect(g,-210,-263,420,82,0,'#0b1a31');label(g,'FIELD SERIES',0,-215,44,'#eff7ff','center');
   rect(g,-210,151,420,105,0,'#0b1a31');label(g,'AURORA',0,210,59,'#ffda66','center');
   label(g,'10 GAME CARDS   /   SAMPLE',0,243,18,'#fff','center');
   for(let x=-207;x<210;x+=7){
    const band=grad(g,x,0,x+7,0,['#0002','#fff2','#0001']);rect(g,x,-326,7,652,0,band)
   }
   for(const side of [-1,1]){
    const crimp=ease((t-8.83)/.17);
    rect(g,-210,side*301-24,420,48,1,'#8195ae');
    for(let x=-209;x<208;x+=6)rect(g,x,side*301-24,3,48,0,`rgba(12,22,44,${crimp*.68})`)
   }
   g.restore()
  }
  g.restore()
 }
 function setPlay(on){
  playing=on;el('run').textContent=on?'Ⅱ Pause':goal>=9.999?'↻ Replay':'▶ Run'
 }
 function seek(v){goal=Math.max(0,Math.min(10,v));if(separate){separate=false;modes()}setPlay(false);sync()}
 function sync(){
  bar.value=goal;bar.parentElement.style.setProperty('--pct',goal*10+'%')
 }
 const modes=()=>{
  const button=(key,text,active)=>`<button data-tool="${key}" ${active==null?'':`aria-pressed="${active}"`}>${text}</button>`;
  const maskBtns=button('holo','Holo',!reverse)+button('reverse','Reverse',reverse);
  let html='';
  if(idx===0||idx===10)html=maskBtns+button('layers',separate?'Rebuild':'Layers',separate);
  if(idx===1)html=button('feed','Feed sheet →');
  if(idx===2||idx===3)html=maskBtns+button('apply',idx===2?'Mask →':'Print →');
  if(idx===4||idx===5)html=colors.map((col,i)=>button('ink'+i,`<span class="chip" style="--chip:${col}"></span>${'CMYK'[i]}`,!!(inks&(1<<i)))).join('')+button('reset','Reset');
  if(idx===6)html=button('ridges',raised?'Ridges on':'Ridges off',raised)+button('layers',separate?'Rebuild':'Layers',separate);
  if(idx===7)html=button('center','Centered',!cut)+button('shift','Off-center',!!cut)+button('recut','Re-cut');
  if(idx===8)html=button('reverse','Reverse slot',reverse)+button('holo','Rare slot',!reverse)+button('odds','Odds ↗');
  if(idx===9)html=button('open','Tear open ↑')+button('odds','Pull rates ↗');
  el('tools').innerHTML=html
 };
 const descriptions=['Tilt the proof','9-up sample sheet','Reflective film','Selective white','Cyan + magenta','Yellow + black','Clear relief','Trim & round','7 base + 3 foil','Crimp & seal','Rare  ★'];
 function station(){
  const i=t>3.03&&t<4.01?4:t>=4.01&&t<5?5:Math.round(t);
  if(idx!==i){
   idx=i;const [title,body,chapter]=lineStops[i];
   el('lineStep').textContent=`Pokémon TCG  /  ${String(i+1).padStart(2,'0')} of 11`;
   el('lineTitle').textContent=title;el('lineCopy').textContent=body;
   el('more').href='#chapter-'+chapter;el('more').textContent=chapters[chapter-1][3]+'  →';
   document.querySelectorAll('[data-seek]').forEach(b=>b.classList.toggle('active',Math.round(+b.dataset.seek)===i));
   [...bar.parentElement.querySelectorAll('i')].forEach((m,j)=>m.classList.toggle('past',j<=i));
   modes()
  }
  let message=descriptions[i];
  if(t>3&&t<5){
   const n=Math.floor((t-3)*2);
   message=['Cyan','Magenta','Yellow','Black'][n]+((inks&(1<<n))?' · '+Math.floor(((t-3)*2-n)*100)+'%':' · Off')
  }else if(i===3)message=reverse?'White on art':'White on body';
  else if(i===6&&!raised)message='Flat foil';
  else if(i===7&&cut)message='Uneven border';
  else if(i===10)message=reverse?'Reverse  ★':'Holo  ★';
  if(separate)message='Layer view';
  if(el('read').textContent!==message){el('read').textContent=message;bar.setAttribute('aria-valuetext',message)}
 }
 let destination=10;
 function run(to){
  if(goal>=9.999&&to===10)t=goal=0;
  destination=to;separate=false;t=goal;setPlay(true);modes()
 }
 el('run').onclick=()=>playing?setPlay(false):run(10);
 el('earlier').onclick=()=>seek(Math.ceil(goal-.001)-1);
 el('later').onclick=()=>seek(Math.floor(goal+.001)+1);
 el('pace').onclick=e=>{speed=speed===1?2:speed===2?.5:1;e.currentTarget.textContent=speed+'×'};
 document.querySelectorAll('[data-seek]').forEach(b=>b.onclick=()=>seek(+b.dataset.seek));
 el('tools').onclick=e=>{
  const key=e.target.closest('button')?.dataset.tool;if(!key)return;
  setPlay(false);
  if(key==='holo'||key==='reverse'){reverse=key==='reverse';if(idx===2)seek(3)}
  if(key==='layers')separate=!separate;
  if(key==='feed'||key==='apply')run(idx===3?5:idx+1);
  if(key.startsWith('ink')){inks^=1<<Number(key.slice(-1));if(t<5)seek(5)}
  if(key==='reset'){inks=15;seek(5)}
  if(key==='ridges')raised=!raised;
  if(key==='shift'||key==='center'){cut=key==='shift'?19:0;seek(7)}
  if(key==='recut'){t=goal=6;run(7)}
  if(key==='open')run(10);
  if(key==='odds')location.hash='chapter-8';
  modes();el('tools').querySelector(`[data-tool="${key}"]`)?.focus({preventScroll:true})
 };
 bar.oninput=()=>seek(+bar.value);
 bar.onkeydown=e=>{
  const v=({ArrowLeft:-.015,ArrowRight:.015,ArrowUp:.015,ArrowDown:-.015,PageDown:-1,PageUp:1,Home:-10,End:10})[e.key];
  if(v){e.preventDefault();seek(goal+v)}
 };
 function move(e){
  const box=cv.getBoundingClientRect();
  tilt=clamp((e.clientX-box.left)/box.width)*2-1;lean=clamp((e.clientY-box.top)/box.height)*2-1;auto=false
 }
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);holding=true;move(e)};
 cv.onpointermove=e=>{if(holding||e.pointerType==='mouse')move(e)};
 cv.onlostpointercapture=()=>{holding=false};
 cv.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();auto=false;tilt=Math.max(-1,Math.min(1,tilt+(['ArrowUp','ArrowRight'].includes(e.key)?.13:-.13)))};
 let W,H,scale;
 function resize(){
  W=cv.clientWidth;H=cv.clientHeight;const d=Math.min(2,devicePixelRatio);
  cv.width=Math.round(W*d);cv.height=Math.round(H*d);g.setTransform(d,0,0,d,0,0)
 }
 const observer=new ResizeObserver(resize);observer.observe(cv);resize();
 let prevDraw='';
 function render(now){
  frame=requestAnimationFrame(render);
  const dt=previous?Math.min((now-previous)/1000,.12):0;previous=now;
  if(modal.open||!W||!H)return;
  if(!reduce)clock+=dt;
  if(playing){
   goal=t=Math.min(destination,t+dt*speed/(t>8.98?2.3:3.65));sync();
   if(t>=destination)setPlay(false)
  }else t=reduce||Math.abs(t-goal)<.0001?goal:mix(t,goal,-Math.expm1(-dt/.065));
  printPosition=goal;
  spread=reduce?+separate:mix(spread,+separate,-Math.expm1(-dt/.09));
  station();
  const light=auto?tilt+.72*Math.sin(clock*1.18):tilt;
  const key=[t,spread,tilt,lean,light,reverse,raised,cut,inks,W,H].join('|');
  if(prevDraw===key)return;
  prevDraw=key;
  const zoomSheet=ease(t)*(1-ease((t-2.72)/.28)),trim=ease((t-6)/.4)*(1-ease((t-6.58)/.42));
  const fan=ease((t-7)/.75)*(1-ease((t-8.15)/.73)),seal=ease((t-8.1)/.7)*(1-ease((t-9.6)/.4));
  const z=Math.max(zoomSheet,trim),maxW=540+800*z+560*fan+28*seal,maxH=589+1110*z+215*fan+148*seal;
  scale=Math.min(W/(maxW+spread*130),H/maxH,1.26);
  g.clearRect(0,0,W,H);g.save();g.translate(W/2,H/2);g.scale(scale,scale);
  // Roller bed and recessed rails.
  const active=ease(t*2)*(1-ease((t-7)/.72));
  if(active>0){
   g.save();g.globalAlpha=active;
   const side=226+352*z;
   rect(g,-side,-H/scale,side*2,H*2/scale,0,'#101c27');
   for(let j=-12;j<=12;j++){
    const y=j*84+(t*504)%84;
    rect(g,-side,y,side*2,81,5,grad(g,0,y,0,y+81,['#0c1a27','#25394a','#162635','#121f2b']),'#08131f')
   }
   for(let dir of [-1,1]){
    const x=side*dir;
    rect(g,x-16,-H/scale,32,H*2/scale,0,grad(g,x-16,0,x+16,0,['#0e1925','#617a90','#263c51','#102235']));
    for(let j=-12;j<=12;j++){disc(g,x,j*97,5,'#0b1625');disc(g,x-1,j*97-1,2,'#7191a3')}
   }
   g.restore()
  }
  const display=1-active-seal;
  g.rotate(-.072*display+light*.034);g.transform(1-.075*light*light,lean*.046,light*.066,1-.04*lean*lean,0,0);
  compose(light);
  g.save();g.globalAlpha=1-spread;
  if(spread<.997){if(t<=7)machine(light);else pack(light)}
  g.restore();
  if(spread>.002){g.globalAlpha=spread;stackView(light)}
  g.restore()
 }
 const narration=createNarrator('pokepress',el('factoryVoice'),()=>idx===10?0:idx,
  ()=>{setPlay(false);separate=false;modes()},
  (i,f)=>{
   const edges=[0,.5,1.5,2.5,3.031,4.011,5.5,6.5,7.5,8.5,9.5,10];
   t=goal=reduce?(edges[i]+edges[i+1])/2:mix(edges[i],edges[i+1],f);
   sync()
  });
 sync();station();frame=requestAnimationFrame(render);
 stopFactory=()=>{narration.destroy();printSettings={reverse,raised,cut,inks};cancelAnimationFrame(frame);observer.disconnect();stopFactory=()=>{}}
}
