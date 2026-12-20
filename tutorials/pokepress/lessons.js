const state={positions:1,copies:3,design:0,rarity:6,inks:15,sheet:0,finish:2,layer:3,light:40,texture:1,cut:-6,pack:0,odds:3,packs:32,retail:0,answer:0}
const pick=(key,n,label,cls='')=>`<button data-pick="${key}:${n}" class="pill ${cls}" aria-pressed="${state[key]===n}">${label}</button>`
const choices=(key,list,cl='')=>`<div class="choices ${cl}">${list.map((label,i)=>pick(key,i,label)).join('')}</div>`
const note=(label,blurb)=>`<details><summary>${label}</summary><p>${blurb}</p></details>`
const field=(label,content)=>`<div class="field">${label}</div>${content}`
const textBlock=(title,body)=>`<div class="explain" aria-live="polite"><h3>${title}</h3><p>${body}</p></div>`
const stage=(demo,caption='',cls='')=>`<div class="stage ${cls}"><div class="display">${demo}</div>${caption?`<div class="caption">${caption}</div>`:''}</div>`
const lab=(intro,view,controls)=>`<p class="lead">${intro}</p>${view}<div class="controls">${controls}</div>`
const photoLink=(photo,words)=>`<button class="photoLink" data-do="example" data-pic="${photo}">${icon('zoom',18)} ${words}</button>`
const viewCard=(id,cl='',inner='')=>`<div class="viewcard ${cl}">${art(id)}${inner}</div>`
const slide=(id,label,min,max,val,disp,legend='')=>`<div class="slider"><label class="field" for="${id}">${label}<output id="${id}Value" for="${id}">${disp}</output></label><input type="range" id="${id}" min="${min}" max="${max}" value="${val}">${legend}</div>`
const legend=(a,b)=>`<div class="legend"><span>${a}</span><span>${b}</span></div>`
const examples={
 gengar:['The shifted holo window','Look at the straight line across Gengar’s ears. The sparkly area starts too low and extends below the picture. CGC traced this Fossil card’s error to the white mask being out of alignment. The foil underneath stayed in place.','1999 Fossil Gengar · CGC Cards'],
 texture:['Texture without the picture','On this Crown Zenith Zamazenta V, the front is missing its normal printed image. Look closely at the fine lines over the diagonal bands of foil. The texture survived as a separate layer.','2023 Crown Zenith Zamazenta V · CGC Cards']
}
function example(photo){
 const [title,descr,source]=examples[photo]
 openModal(`<h2 id="dialogTitle">${title}</h2><img class="largeCard" src="cards/${photo}.jpg" alt="${source}"><p>${descr}</p><a class="credit" target="_blank" rel="noopener" href="https://www.cgcgrading.com/news/articles/error-card-types-7BTxQvTdkDljvlD4xAGVoR/">Photo and analysis by ${source.split('· ')[1]}</a>`,'lightbox')
}
function design(){
 const n=state.design
 const ideas=[
 ['Start with the game','Designers at Creatures choose the set’s Pokémon, write attacks and assign HP. Playtesters try combinations and flag problems. Here Pikachu has 60 HP, Charge and Pika Punch for 50 damage.'],
 ['Two artists, same attacks','Illustrators work from a brief, submit sketches and revise with art directors. Hiroyuki Yamamoto’s street scene fills the card. Compare it with Naoyo Kimura’s woodland Pikachu. Both play the same way.'],
 ['Get the wording right','The English team translates the effects, checks familiar move names and fits the text into the layout. They review proofs for legibility and color before approving the print run.']
 ]
 const id=n===1?173:25
 return lab('The Pokémon card game launched in Japan in October 1996 and reached the US in January 1999. In 2023, <i>Scarlet &amp; Violet—151</i> brought all 151 original Pokémon back together.',stage(inspect(id),icon('zoom',16)+cardLabel(id)),
 field('Explore Pikachu’s design',choices('design',['Game rules','Illustration','English proof']))+textBlock(...ideas[n])+note('What stays the same across versions?','Compare 025/165 with 173/165. The artwork, number, rarity mark and finish can change while the HP, attack costs and damage stay the same. A rarer printing gives a collector another choice without giving a player a stronger Pikachu.'))
}
const rarities=[
 ['Common',25,'●','black','A black circle marks a common. This Pikachu can have a plain or reverse holo finish. Both copies keep the circle and 025/165.'],
 ['Uncommon',5,'◆','black','The black diamond marks an uncommon. Like a common, this Charmeleon has both regular and reverse holo printings.'],
 ['Rare',26,'★','black','One black star marks a rare. Raichu’s standard printing shines in the art and border. Its reverse holo keeps the same black star.'],
 ['Double rare',6,'★★','black','Two black stars identify the regular Pokémon ex tier. Compare this Charizard ex with 183 and 199. All three share 330 HP and the same attacks.'],
 ['Ultra rare',183,'★★','silver','Two silver stars mark this full-art, textured Charizard ex. Pokémon calls this an etched finish. Compare its bold orange background with the scene on 199.'],
 ['Illustration rare',173,'★','gold','One gold star marks a full-card illustration. The scene and number change from Pikachu 025, but Pika Punch still does 50 damage. This version has foil without the heavy ridges of an etched card.'],
 ['Special illustration rare',199,'★★','gold','Two gold stars mark this textured scene. Its landscape extends behind the attacks. This Charizard ex plays just like 006/165.'],
 ['Hyper rare',205,'★★★','gold','Three gold stars identify the gold etched treatment. Only three designs in 151 use it. The count describes the designs. Each design can have many printed copies.']
]
function rarity(){
 const n=state.rarity,[name,id,,,why]=rarities[n]
 return lab('Look beside the collector number at the bottom left. The publisher assigns the rarity tier when planning the set. The printed mark identifies it. How the card catches light tells you its finish.',
 stage(`<div class="readMark">${inspect(id)}<div class="crop"><img src="cards/${id}.webp" alt="Enlarged ${name} mark on ${number(id)}"></div></div>`,icon('zoom',16)+cardLabel(id),'markStage'),
 field('Select a rarity',`<div class="ranks">${rarities.map(([label,,mark,color],i)=>pick('rarity',i,`<span class="mark ${color}">${mark}</span>${label}`)).join('')}</div>`)+textBlock(name,why)+printLink()+note('Why can a number exceed 165?','The main list ends at 165. Additional designs continue from 166 to 207. So 199/165 identifies a design in this set. It does not mean there are only 199 copies. The same symbols can work differently in another era or language.'))
}
function printing(){
 const group=['Cyan','Magenta','Yellow','Black']
 return lab('Printers arrange many card fronts on one sheet and align the backs. In offset printing, each ink travels from a plate to a rubber cylinder, then onto the sheet. The dots of ink combine into a picture.',
 stage(`<canvas id="press" width="733" height="1024" class="${state.sheet?'sheet':''}" role="img" aria-label="Color separation model of a printed Squirtle ${state.sheet?'sheet':'card'}"></canvas>`,state.sheet?'11 × 11 example layout · repeated artwork':'Squirtle 007/165 · simulated color proof'),
 field('Switch inks on and off',`<div class="choices inks">${group.map((name,i)=>`<button class="pill" data-pick="ink:${i}" aria-pressed="${!!(state.inks&(1<<i))}"><i></i>${name}</button>`).join('')}</div>`)+choices('sheet',['One card','Full sheet'])+
 textBlock(state.inks===15?'All four inks line up':!state.inks?'Bare stock':group.filter((_,i)=>state.inks&(1<<i)).join(' + '),
 state.inks===15?'Try switching off cyan. Watch what happens to Squirtle’s blue skin. On press, even a small shift between plates can leave a colored edge around the artwork.':!state.inks?'The white card stock is all you see. Add cyan, then magenta, to build the blue tones.':'This model removes the inks you turned off. Black adds depth and crisp detail. Real presses can also use extra units for white ink and coatings.')+
 note('How many cards fit on a sheet?','A documented English production line used 121 card positions. Layouts vary. This illustration repeats one Squirtle to show the scale. The printer checks a proof on the intended card stock before running stacks of sheets.'))
}
const cardImage=new Image()
cardImage.src="cards/7.webp"
function colorProof(){
 const cnv=$('#press')
 if(!cnv)return
 if(!cardImage.complete||!cardImage.naturalWidth){cardImage.onload=colorProof;return}
 let b=document.createElement('canvas');b.width=540;b.height=754
 const ctx=b.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,b.width,b.height);ctx.drawImage(cardImage,0,0,b.width,b.height)
 let data=ctx.getImageData(0,0,b.width,b.height), a=data.data
 const flags=state.inks
 for(let i=0;i<a.length;i+=4){
   const mx=Math.max(a[i],a[i+1],a[i+2]), k=(flags&8)?mx:255
   for(let j=0;j<3;j++)a[i+j]=(flags&(1<<j))&&mx?k*a[i+j]/mx:k
 }
 ctx.putImageData(data,0,0)
 const p=cnv.getContext('2d')
 if(state.sheet){
  cnv.width=1100;cnv.height=1540;p.fillStyle='#fff';p.fillRect(0,0,1100,1540)
  for(let i=0;i<121;i++)p.drawImage(b,i%11*100,Math.floor(i/11)*140,100,140)
 }else p.drawImage(b,0,0,733,1024)
}
const finishes=[
 [25,'Plain','White stock scatters light. A normal surface coating can still give a small glare, but there is no patterned foil under this Pikachu.'],
 [26,'Holo','On Raichu’s standard holo, the picture and silver border catch the light. Opaque white under the text helps keep those areas readable.'],
 [26,'Reverse holo','On the same Raichu, the pattern shines around the picture instead. The art box stays flat. It keeps the same number and black star.'],
 [25,'Reverse holo','The background now shines around Pikachu. Check the black circle. A reverse holo common is still a common, even though it came from a foil slot.']
]
function holo(){
 const f=state.finish, [id,kind,why]=finishes[f],l=state.layer, isHolo=f===1
 const stages=[
 ['Card stock','The base is stiff paperboard called card stock. For a foil run the printer bonds a thin reflective film to the face. This bonding step is called lamination.'],
 ['Foil film','Microscopic grooves in the foil send different colors of light in different directions. This is called diffraction. Move the light to see the rainbow shift across the sheet.'],
 ['Selective white ink',isHolo?'White ink covers the body of the card while leaving the art window and edge reflective. The mask is the map that tells the press where to print that white.':'White ink hides the foil under the illustration. The exposed background reflects light. Patterned coverage can make shapes appear within the shine.'],
 [kind+' · '+names[id],why]]
 const film=l===1?'raw':isHolo?'regular':'reverse'
 const foil=`<div class="film ${film}"></div>`
 const img=`<div id="specimen" role="img" aria-label="${names[id]} ${kind}, ${stages[l][0]}" class="viewcard sample pass${l} ${f?'foilBase':'plain'}" style="--light:${state.light}%">${l===3?art(id):''}${l>0&&f?foil:''}</div>`
 return lab('For many holos, the shine starts underneath the art. Factory footage shows separate runs on foil-laminated stock. Opaque white ink blocks the shine in selected areas. Switch between the two Raichu cards, then try the white mask.',
 stage(img+slide('light','Light position',0,100,state.light,state.light+'%'),(l===3?number(id)+' · ':'')+'Simplified effect','foilstage'),
 field('Compare finishes',`<div class="choices finish">${['Pikachu · Plain','Raichu · Holo','Raichu · Reverse','Pikachu · Reverse'].map((v,i)=>pick('finish',i,v)).join('')}</div>`)+
 (f?field('Build the layers',choices('layer',['Stock','Film','White mask','Color'],'build')):'')+
 textBlock(...stages[l])+photoLink('gengar','See a real shifted mask')+
 note('What does the model leave out?','The white layer can vary in opacity across individual details. The simple shapes here show where light comes through. The reverse simulation uses the standard card image. It leaves small details such as the set-code box unchanged. Patterns and exact ink recipes vary.'))
}
function texture(){
 let n=state.texture
 let words=[
 ['Color and foil','Imagine stopping after the picture has printed. Under a lamp the foil reflects light, but the fine raised lines that catch your fingertip are missing.'],
 ['A separate texture pass','Artists plan a pattern that follows the artwork. A later pass applies the relief over the color. Turn it off here to see that the foil still shines.'],
 ['What builds a ridge?','One industry method deposits a thicker clear coating along selected lines, then ultraviolet light hardens it. The raised lines change how light reflects and how the surface feels. Pokémon does not publish a coating recipe for this card.']]
 const profile=`<div class="profile" role="img" aria-label="Illustrative side view from paperboard at bottom to raised coating on top">
 <svg viewBox="0 0 330 225" width="100%" aria-hidden="true"><defs>
 <linearGradient id="colors"><stop stop-color="#ffa57d"/><stop offset=".45" stop-color="#ff6736"/><stop offset="1" stop-color="#8e5aa2"/></linearGradient>
 <linearGradient id="foil"><stop stop-color="#89efff"/><stop offset=".28" stop-color="#e2a7ff"/><stop offset=".6" stop-color="#ffdd78"/><stop offset="1" stop-color="#78fcd1"/></linearGradient></defs>
 <g font-size="14.5" font-weight="500" fill="#f1f4ff">
 <text x="165" y="23" text-anchor="middle">Raised coating</text>
 <path d="M165 32V50" stroke="#f8faff"/>
 ${Array.from({length:8},(_,i)=>`<path d="M${10+i*39} 87v-6a14 23 0 0 1 28 0v6Z" fill="#eecbff66" stroke="#efdaff" stroke-width="1.6"/>`).join('')}
 <rect x="5" y="87" width="320" height="33" rx="3" fill="url(#colors)"/>
 <text x="165" y="109" text-anchor="middle" fill="#171427">Color inks</text>
 <rect x="5" y="122" width="168" height="25" rx="2" fill="#fff"/><text x="89" y="140" text-anchor="middle" fill="#101824">White mask</text>
 <path d="M174 122h151v25H174" fill="#b68dff22"/><text x="250" y="140" text-anchor="middle">Foil visible</text>
 <rect x="5" y="149" width="320" height="25" rx="2" fill="url(#foil)"/><text x="165" y="167" text-anchor="middle" fill="#101824">Foil film</text>
 <rect x="5" y="176" width="320" height="44" rx="3" fill="#94a4b8"/><text x="165" y="203" text-anchor="middle" fill="#101824">Paperboard</text></g></svg></div>`
 return lab('Texture and foil are separate effects. Pokémon describes the 151 ultra rares as etched full-art cards. The fine surface lines on Charizard ex sit above the printed image.',
 stage(n===2?profile:viewCard(183,'shine',n?'<div class="ridges"></div>':''),n===2?'Illustrative cross section · thickness exaggerated':'Charizard ex 183/165 · simulated finish'),
 field('Inspect the surface',choices('texture',['Foil only','With texture','Side view']))+textBlock(...words[n])+photoLink('texture','See a real texture-only card')+
 note('Why does alignment matter?','Printers call the alignment of separate passes registration. When a texture pattern lands a little to one side, its lines can miss the illustration they were designed to trace. CGC has documented Pokémon cards with misplaced, missing and even wrong-card textures.'))
}

function cutText(n){
 return n===0?'Centered':Math.abs(n)===1?'Almost centered':'Shifted '+(n<0?'left':'right')
}
function cutting(){
 return lab('After UV light hardens the final layers, cutting equipment divides a sheet into individual cards and rounds the corners. If the cut misses its target, one border can be wider than the other.',
 stage(`<div class="trim"><div class="cutout">${art(4)}</div></div>${slide('cut','Move the sheet',-10,10,state.cut,cutText(state.cut),legend('Left','Right'))}`,'Charmander 004/165 · exaggerated trim model','trimstage'),
 textBlock('Try to center Charmander','Move the sheet behind the fixed cutting guides. Compare the silver margins on the two sides. The artwork can be perfectly printed and still end up off-center.')+
 textBlock('What gets checked?','Millennium Print Group compares early sheets to the approved file. Sensors compare later samples with a signed-off sheet. Inspectors can also look for cut errors, scratches and damaged edges.')+
 note('Is every flaw a cutting error?','No. A color fringe points to misaligned inks. A shifted shiny window can come from the white mask. A chip in a surface can occur if sheets stack before the coating fully cures and stick together.'))
}
function setCut(){
 $('.cutout img').style.left=(state.cut*.36)+'%'
 $('#cutValue').textContent=cutText(state.cut)
 $('.trim').classList.toggle('aligned',state.cut===0)
}
const packChoices=[
 [5,150,'Two reverses and a rare','Reverse holo Pikachu and Charmeleon occupy the first two foil positions. A holo rare Mewtwo fills the last one.'],
 [199,150,'A special illustration rare','Charizard ex 199 takes the second reverse position. Mewtwo stays in the rare slot. A special pull can coexist with a regular holo rare.'],
 [5,183,'An ultra rare','Charizard ex 183 takes the rare position. Both reverse holos remain. That’s a different path into the pack from Charizard ex 199.']
]
function sampleSlots(which){
 let [second,third]=packChoices[which]
 return `<div class="slotGrid">${[1,7,16,54,2,5,8,25,second,third].map((id,i)=>`<div class="slot ${i>=7?'special':''} ${(i===8&&which===1||i===9&&which===2)?'swap':''}">${art(id)}<span>${i<4?'C':i<7?'U':i===7?'Rev.':i===8?which===1?'SIR':'Rev.':which===2?'Ultra':'Rare'}</span></div>`).join('')}</div>`
}
function packing(){
 const n=state.pack
 const slots=`<div class="packDemo">${sampleSlots(n)}<div class="foilrow"><div>${viewCard(25,'pass3','<div class="film reverse"></div>')}<small>Reverse</small></div>
 <div>${viewCard(packChoices[n][0],n===1?'shine':'pass3',n===1?'':'<div class="film reverse"></div>')}<small>${n===1?'Special art':'Reverse'}</small></div>
 <div>${viewCard(packChoices[n][1],n===2?'shine':'pass3',n===2?'':'<div class="film regular"></div>')}<small>${n===2?'Ultra rare':'Holo rare'}</small></div></div></div>`
 return lab('Collation is how the factory assembles a pack from groups of printed cards. A typical English 151 booster has four commons, three uncommons and three foils. At least one foil is rare or higher.',
 stage(slots,'Example pack · three foil positions enlarged','packstage'),
 field('Change the pack example',choices('pack',['Standard','Special art','Ultra rare']))+textBlock(...packChoices[n].slice(2))+
 textBlock('Seal the pack','One Basic Energy and a Pokémon TCG Live code card accompany the ten game cards. The wrapping line encloses the stack in printed film and seals the seams. Some 151 packs even have a foil Energy.')+
 printLink()+note('How do the stacks become packs?','Picture separate stacks of common, uncommon and foil cards. Mechanical feeders take a set number from each group. A special card can enter one foil position less often than a standard reverse. This example explains the principle. Exact 151 factory settings are not public in the sources here.'))
}
const rates=[
 ['Double rare',13.28,6],['Ultra rare',6.44,183],['Illustration rare',8.5,173],['Special illustration rare',3.11,199],['Hyper rare',1.94,205],['Charizard ex 199',.44,199]
]
const pct=p=>(p*100).toFixed(1)+'%'
function odds(){
 const n=state.odds, [label,rate,id]=rates[n]
 return lab('A pull rate estimates how often a card shows up in packs. TCGplayer opened more than 1,500 English 151 boosters. Use those results to compare a whole rarity tier with one particular card.',
 stage(`<div class="prob"><div class="probTop">${viewCard(id,'shine')}<div><span>${label}</span><b>${rate.toFixed(2)}%</b><span>estimate per pack</span></div></div>
 <div class="result"><span>Chance of at least one in <strong id="howMany"></strong></span><strong id="chance"></strong><div class="track"><i></i></div><div id="miss"></div></div>
 ${slide('packs','Number of packs',1,225,state.packs,state.packs,legend('1','225'))}</div>`,'TCGplayer sample · independent pack model','oddsStage'),
 field('Choose a tier or a single card',choices('odds',rates.map(r=>r[0]),'ratePills'))+textBlock(n===5?'One specific design':'Any card in this tier',n===5?'151 has seven special illustration rare designs. Assuming equal frequency, dividing 3.11% by seven gives roughly 0.44% per pack for this Charizard. Actual frequencies may differ.':'The card shown is one example. The percentage includes every design in this rarity tier. Try 32 packs, then compare any special illustration rare with Charizard ex 199 alone.')+
 note('What does this calculation assume?','We assume each pack is independent and has the same estimated chance. Multiply the chance of missing once by itself for each pack, then subtract that result from 100%. For example, at 3.11% per pack, even 32 packs can miss. The sample has uncertainty, and real batches can vary. These are estimates, never guaranteed box contents.'))
}
function setOdds(){
 const n=state.packs,r=rates[state.odds][1]/100,miss=(1-r)**n,win=1-miss
 $('#packsValue').textContent=n;$('#howMany').textContent=n+(n===1?' pack':' packs')
 $('#chance').textContent=win>=.9995?'>99.9%':pct(win);$('.track i').style.width=100*win+'%'
 $('#miss').textContent=(miss<.0005?'<0.1%':pct(miss))+' chance of none'
}
function wrapper(){
 return `<div class="wrapper" role="img" aria-label="Illustrative sealed Pokémon 151 booster pack"><div class="seal"></div><div class="packLogo"><span class="bigball"></span><img src="cards/logo.png" alt="Scarlet and Violet 151"><small>10 GAME CARDS</small></div><div class="seal"></div></div>`
}
function retail(){
 const n=state.retail
 const choicesText=['Sealed','Open pack','Buy a single']
 const display=[
 [wrapper(),'Illustrative wrapper · six packs per 151 Booster Bundle'],
 [`<div class="packDemo purchased">${sampleSlots(1)}<div class="reveal">${viewCard(25,'pass3','<div class="film reverse"></div>')}${viewCard(199,'shine')}${viewCard(150,'pass3','<div class="film regular"></div>')}</div></div>`,'Illustrative pack · fixed example'],
 [viewCard(25,'pass3','<div class="film reverse"></div>'),'Pikachu 025/165 · simulated finish']][n]
 const info=[
 ['At the register','A buyer chooses a sealed product. The 151 Booster Bundle includes six packs. They know the pack count, but the outside art cannot tell them which cards are inside.'],
 ['The buyer opens a pack','Here the three foils are reverse Pikachu, special illustration rare Charizard ex and holo rare Mewtwo. The buyer could keep them, trade them or sell them individually as singles.'],
 ['At a card show','A seller puts that Pikachu in a display case. To buy the right copy, check the set, language, collector number, finish and condition. Demand can make two versions with the same number sell for different prices.']
 ][n]
 return lab('The factory groups sealed packs into products, boxes the products for shipping and sends them into distribution. Distributors supply retailers. A customer can also order directly from Pokémon Center.',stage(display[0],display[1],'retailstage'),
 field('Follow the buyer',choices('retail',choicesText))+textBlock(...info)+
 (n===2?`<div class="check">${field('How would you list this Pikachu?',`<div class="choices">${['Rare holo','Common reverse','Illustration rare'].map((v,i)=>pick('answer',i+1,v)).join('')}</div>`)}
 <p aria-live="polite">${['Look for the symbol and the area that shines.','The shine surrounds the illustration, and the rarity mark is a circle. Try again.','Exactly. The circle means common, and the reflective background makes it a reverse holo.','The illustration rare has a gold star and the number 173. This one has a circle and the number 025.'][state.answer]}</p></div>`:`<button class="primary shopAction" data-pick="retail:${n+1}">${n?'Inspect the single':'Open example pack'}</button>`))
}
const lessons=[design,rarity,printing,holo,texture,cutting,packing,odds,retail]
function showLab(focus){
 $('#lab').innerHTML=lessons[page-1]()
 if(page===3)colorProof()
 if(page===6)setCut()
 if(page===8)setOdds()
 if(focus){
  const button=$('[data-pick="'+focus+'"]')
  button?.focus({preventScroll:true})
  const figure=$('.stage'), bounds=figure.getBoundingClientRect()
  if(!focus.startsWith('answer:') && window.matchMedia('(max-width:740px)').matches && bounds.top < -20 && innerHeight > 500){
   window.scrollBy({top:bounds.top-8,behavior:'instant'})
  }
 }
}
app.addEventListener('input',e=>{
 let id=e.target.id
 if(!['light','cut','packs'].includes(id))return
 state[id]=Number(e.target.value)
 if(id==='light'){
 $('#specimen').style.setProperty('--light',state.light+'%')
 $('#lightValue').textContent=state.light+'%'
 }else if(id==='cut')setCut()
 else setOdds()
})
function recap(){
 const remaining=chapters.findIndex((_,i)=>!progress.visited.includes(i+1))
 return `<section class="finishPage"><div class="kicker">${icon('stars',20)} Tour review</div><h1>Three things to check</h1>
 <div class="reviewList">${[
 [25,'Read the mark.','A black circle means common. The reverse holo Pikachu still has that circle and 025/165.'],
 [183,'Look at the light.','The foil underneath creates shine. White ink controls where you see it. A separate surface pattern can add texture.'],
 [199,'Check the pack slot.','In English 151, a special illustration rare can replace a reverse holo. The pack can still contain a separate holo rare.']
 ].map(([id,title,body])=>`<div>${inspect(id)}<div><h2>${title}</h2><p>${body}</p></div></div>`).join('')}</div>
 <div class="actions">${remaining!==-1?`<a class="primary" href="#chapter-${remaining+1}">Continue tour</a>`:'<a class="primary" href="#home">Tour overview</a>'}<a class="secondary" href="#chapter-4">${icon('stars',18)} Holo lab</a></div></section>`
}
function sources(){
 const links=[
 ['Design & card history',['The Pokémon Company · Timeline','https://corporate.pokemon.co.jp/en/aboutus/history/'],['Creatures · Development process (Japanese)','https://recruit.creatures.co.jp/job/introduction/'],['Illustration Contest · From sketch to print','https://www.ptcgic-cr.com/2024/en/column/article-2/'],['Pokémon · English 151 set checklist (PDF)','https://www.pokemon.com/static-assets/content-assets/cms2/pdf/trading-card-game/checklist/mew_web_cardlist_en.pdf'],['Pokémon · 151 rarities and products','https://press.pokemon.com/en/MEDIA-ALERT-The-Pokemon-Company-International-Launches-151-to-151-Camp']],
 ['Manufacturing & foil',['Millennium Print Group · Prepress and checks','https://mprintgroup.com/company-overview/'],['Millennium Print Group · Equipment and processes','https://mprintgroup.com/capabilities/'],['Hypebeast · English Pokémon factory footage','https://hypebeast.com/2022/9/how-pokemon-trading-cards-are-made-video-watch-info'],['CGC · Pokémon error photos and white ink masks','https://www.cgcgrading.com/news/articles/error-card-types-7BTxQvTdkDljvlD4xAGVoR/'],['CGC · Sheets, UV curing and sticking','https://www.cgcgrading.com/news/articles/cgc-clarifies-stance-on-sheet-sticking-and-pok-mon-cards-2BVd4lRp9JFEjG4C3Tzxom/']],
 ['How the simulations work',['Cartamundi · Offset printing','https://cartamundi.com/en/offset-printing-best-bet/'],['Foilco · How patterned film diffracts light','https://www.foilco.com/holographic-foil/'],['Sihan · Raised spot UV coating example','https://www.sihancard.com/news/spot-uv-finishing-for-premium-card-board-game-packaging/']],
 ['From pack to purchase',['Pokémon Support · Standard booster contents','https://support.pokemon.com/hc/en-us/articles/360000981613-What-can-I-expect-in-a-Pok%C3%A9mon-Trading-Card-Game-booster-pack'],['TCGplayer · English 151 pull rates and slots','https://www.tcgplayer.com/content/article/Pok%C3%A9mon-TCG-Scarlet-Violet%E2%80%94151-Pull-Rates/b237df74-fbb0-40d0-9e13-d69ee6e804d9/'],['Pokémon · US distribution relationship','https://press.pokemon.com/en/The-Pokemon-Company-International-to-Acquire-Excell-Brands'],['Pokémon Support · Where products are sold','https://support.pokemon.com/hc/en-us/articles/360000634514-How-can-I-find-where-Pok%C3%A9mon-products-are-available-to-buy'],['Pokémon Support · Secondary market value','https://support.pokemon.com/hc/en-us/articles/360001000614-What-are-my-cards-worth']]
 ]
 return `<h2 id="dialogTitle">Sources &amp; notes</h2><p>This independent guide focuses on English <i>Scarlet &amp; Violet—151</i>. Earlier error cards show how printing layers work. Other sets and countries can use different marks, finishes and pack formats.</p>
 <p>The effects, sheet layout, wrapper and example packs are teaching models. The exact factory settings, print counts and insertion sequence are not available here.</p>
 ${links.map(([group,...list])=>`<h3>${group}</h3>${list.map(([title,url])=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${title}</a>`).join('')}`).join('')}
 <small>Pokémon and card artwork © Pokémon / Nintendo / Creatures Inc. / GAME FREAK inc. Card images and the 151 logo via the Pokémon TCG API. Error photos © CGC Cards. This tutorial is unaffiliated with The Pokémon Company.</small>`
}
go()


function printLink(){return `<button class="photoLink" data-do="pressRun">${icon('layers',18)}Try a print run</button>`}
function pressRun(){
 openModal(`<h2 id="dialogTitle">What makes a pull scarce?</h2>
 <p>Imagine filling one slot in each of 1,000 packs. Your target card is the gold star. The printer can repeat it on the sheet or run more sheets.</p>
 <div class="toySheet" id="sheetPlan" aria-hidden="true"></div>
 ${slide('positions','Stars on each 10-card sheet',1,5,state.positions,state.positions)}
 ${slide('copies','Sheets printed',1,10,state.copies,state.copies)}
 <div class="math" id="supply" aria-live="polite"></div>
 <p>Other cards fill the remaining slots. This assumes every star goes into a different pack, with no waste. These are teaching numbers. Pokémon’s actual 151 sheet layouts and print totals aren’t specified in the public sources here.</p>`,'runModal')
 updateRun()
}
function updateRun(){
 const {positions,copies}=state,total=positions*copies
 $('#sheetPlan').innerHTML=Array.from({length:10},(_,i)=>`<i class="${i<positions?'target':''}">${icon(i<positions?'rarity':'pack',19)}</i>`).join('')
 $('#positionsValue').textContent=positions;$('#copiesValue').textContent=copies
 $('#supply').innerHTML=`<strong>${positions} × ${copies} = ${total} ${total===1?'copy':'copies'}</strong><span>${total} of 1,000 packs · ${(total/10).toFixed(1)}% of packs</span>`
}
modal.addEventListener('input',e=>{
 const key=e.target.id
 if(key==='positions'||key==='copies'){state[key]=Number(e.target.value);updateRun()}
})

