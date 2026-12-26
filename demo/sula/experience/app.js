const imagePath=n=>n+'.webp'
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
const nav=$('#nav'),toggle=$('.navtoggle')
function openMenu(open){
 nav.classList.toggle('expanded',open)
 toggle.setAttribute('aria-expanded',open)
 toggle.setAttribute('aria-label',open?'Закрыть навигацию':'Открыть навигацию')
 toggle.querySelector('svg').setAttribute('viewBox','0 0 24 24')
 toggle.querySelector('path').setAttribute('d',open?'M4 4l16 16M20 4 4 20':'M2 7h20M2 16h20')
 document.querySelector('main').inert=open
 $('footer').inert=open
}
openMenu(false)
toggle.onclick=()=>openMenu(!nav.classList.contains('expanded'))
nav.onclick=()=>openMenu(false)
$('.location').onclick=()=>openMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('expanded')){openMenu(false);toggle.focus()}})
matchMedia('(max-width:850px)').addEventListener('change',()=>openMenu(false))
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close()
 d.addEventListener('click',e=>{if(e.target!==d)return;let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})
})
$('#sources').onclick=()=>$('#credits').showModal()
const menu=[
 ['Закуски','food',[
 ['Волжские намазки','Щучья икра, свёкла с козьим сыром, лук с гороховым мисо и яичная намазка',610],
 ['Тартар из телятины','Печёный перец и чёрный чеснок',980],
 ['Паштет из гусиной печени','Мармелад из свёклы и брусники',880],
 ['Костромские сыры','Четыре местных сорта',920]]],
 ['Горячее','oven',[
 ['Хуран кукли','Щука, жареная капуста и крем из кефира',810],
 ['Осётр из печи','Горох, корень петрушки и пирожок с травами',1720],
 ['Томлёный гусь','Вяленая свёкла и чернослив',1290],
 ['Котлеты из телятины','Картофельное пюре, соленья и грибной соус',1150]]],
 ['Выпечка','dish1',[
 ['Калитка','Чёрные грузди и топинамбур',440],
 ['Ржаной загибник','Сыр и маслята',440],
 ['Пончики','Раковые шейки и судак',560],
 ['Треугольник','Картофель и телятина',360]]],
 ['Десерты','dish2',[
 ['Свёкла','',620],['Мёд и молоко','',560],['Гречневый ягодник','',740],['Три молока','',690]]]
]
let activeCat=0;const likes=new Map();function showMenu(index){activeCat=index;
 const [category,img,rows]=menu[index]
 $('#items').innerHTML=rows.map(([name,detail,cost])=>'<li><span>'+name+(detail?'<small>'+detail+'</small>':'')+'</span><strong>'+cost.toLocaleString('ru-RU')+' ₽</strong></li>').join('')
 attachHearts(index);$('#foodPhotos').classList.toggle('pair',index<2)
 $('#second').hidden=index>1
 if(index<2){
  $('#second').src=imagePath(index?'food':'oven')
  $('#second').alt=index?'Блюда ресторана «Сула»':'Русские печи на открытой кухне'
 }
 $('#dish').src=imagePath(img)
 $('#foodPhotos').classList.remove('fade');void $('#dish').offsetWidth;$('#foodPhotos').classList.add('fade');$('#dish').alt=index===1?'Русские печи в открытой кухне ресторана':'Подача блюд в «Суле»'
 all('#categories button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
}
menu.forEach(([name],index)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>showMenu(index);$('#categories').append(b)})
showMenu(0)
const photos=[['v0','Вечерний свет в зале'],['v5','Стол в зале ресторана'],['v8','Уголок с подвесными светильниками'],['v7','Цветы у входа'],['v3','Открытая кухня'],['v9','Сумерки над Волгой']]
let galleryReady=false
function gallery(){
 if(!galleryReady)photos.forEach(([photo,alt])=>{
  const button=document.createElement('button'),pic=new Image()
  pic.src=imagePath(photo);pic.alt=alt;button.append(pic)
  button.onclick=()=>{const image=$('#zoom img');image.src=pic.src;image.alt=alt;$('#zoom').showModal()}
  $('#pictures').append(button)
 })
 galleryReady=true;$('#gallery').showModal()
}
all('[data-gallery]').forEach(btn=>btn.onclick=gallery)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const head=$('header'),stick=()=>head.classList.toggle('solid',scrollY>45)
stick();addEventListener('scroll',stick,{passive:true})
$('.brand').onclick=()=>openMenu(false)
const day=new Date().toLocaleDateString('en-US',{weekday:'short',timeZone:'Europe/Moscow'})
$('.hours span').textContent='Сегодня с 07:00 до '+(['Fri','Sat'].includes(day)?'01:00':'00:00')
if('IntersectionObserver' in window&&!motion.matches){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');io.unobserve(e.target)}}),{threshold:.05})
 all('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>=innerHeight){el.classList.add('waiting');io.observe(el)}})
}
const film=$('#film'),stage=$('#movie'),hold=$('#hold')
const cuts=[['v9','Сумерки над Волгой'],['v7','У входа в «Сулу»'],['v3','На открытой кухне'],['v1','Вечерний свет'],['v8','Столик для двоих']]
let pos=0,elapsed=0,start=0,frame=0,paused=true
function scene(){
 Array.from(stage.children).forEach((el,i)=>el.classList.toggle('on',i===pos))
 Array.from($('#timeline').children).forEach((el,i)=>el.className=i<pos?'past':i===pos?'playing':'')
 $('#caption').textContent=cuts[pos][1]
 if(!motion.matches)$('#caption').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:730,easing:'ease-out'})
 elapsed=0;start=performance.now()
 $('#timeline').style.setProperty('--progress','0%')
}
function tick(t){
 if(paused||!film.open)return
 const ms=Math.max(0,elapsed+t-start)
 $('#timeline').style.setProperty('--progress',Math.min(ms/49,100)+'%')
 if(ms>=4900){if(pos===cuts.length-1){film.close();return}pos++;scene()}
 frame=requestAnimationFrame(tick)
}
function playback(stop){
 cancelAnimationFrame(frame)
 if(!paused)elapsed+=performance.now()-start
 paused=stop
 hold.setAttribute('aria-label',paused?'Продолжить':'Пауза')
 hold.querySelector('use').setAttribute('href',paused?'#play':'#pause')
 stage.querySelectorAll('img').forEach(im=>im.style.animationPlayState=paused?'paused':'running')
 if(!paused){start=performance.now();frame=requestAnimationFrame(tick)}
}
$('#playFilm').onclick=()=>{
 if(!stage.children.length)cuts.forEach(([file,label])=>{let im=new Image();im.src=imagePath(file);im.alt=label;stage.append(im);$('#timeline').append(document.createElement('i'))})
 film.showModal();pos=0;scene();playback(motion.matches)
}
hold.onclick=()=>playback(!paused)
$('#cut').onclick=()=>{pos=(pos+1)%cuts.length;scene()}
film.onclose=()=>{playback(true);stage.querySelectorAll('img').forEach(i=>i.classList.remove('on'))}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&film.open)playback(true)})


function attachHearts(index){
 all('#items li').forEach((el,k)=>{
 const row=menu[index][2][k],title=row[0]
 const b=document.createElement('button')
 b.className='like'
 b.innerHTML='<svg><use href="#heart"/></svg>'
 const set=()=>{b.setAttribute('aria-pressed',likes.has(title));b.setAttribute('aria-label',(likes.has(title)?'Убрать из выбора — ':'Запомнить — ')+title)}
 set()
 b.onclick=()=>{if(likes.has(title))likes.delete(title);else likes.set(title,{cost:row[2],qty:1});set();likeSum()}
 el.append(b)
 })
}
function likeSum(){
 let total=0,count=0
 likes.forEach(({cost,qty})=>{total+=cost*qty;count+=qty})
 $('#faves').hidden=!count
 $('#faves').textContent='Мой выбор ('+count+') · '+total.toLocaleString('ru-RU')+' ₽'
 $('#sum').textContent='Итого  '+total.toLocaleString('ru-RU')+' ₽'
}
function renderLiked(){
 let box=$('#chosen');box.replaceChildren()
 likes.forEach((v,name)=>{
 const el=document.createElement('div')
 el.innerHTML='<span>'+name+'<small>'+v.cost+' ₽ за порцию</small></span><button aria-label="Уменьшить — '+name+'">−</button><b>'+v.qty+'</b><button aria-label="Добавить — '+name+'">+</button>'
 el.querySelectorAll('button').forEach((b,i)=>{b.disabled=i&&v.qty>=20;b.onclick=()=>{
 v.qty+=i?1:-1;if(!v.qty)likes.delete(name)
 likeSum();renderLiked();showMenu(activeCat)
 if(!likes.size)$('#shortlist').close()
 }})
 box.append(el)
 })
}
$('#faves').onclick=()=>{renderLiked();$('#shortlist').showModal()}
$('#backMenu').onclick=()=>$('#shortlist').close()
const dayMs=86400000
function today(){
 const ms=Date.now()+10800000
 return Math.floor(ms/dayMs)*dayMs
}
const stamp=(ms,format)=>new Date(ms).toLocaleDateString('ru-RU',{timeZone:'UTC',...format})
const shortDay=ms=>stamp(ms,{day:'numeric',month:'short'}).replace('.','')
const longDay=ms=>stamp(ms,{day:'numeric',month:'long'})
const clockString=mins=>String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0')
const people=i=>i+(i===1?' гость':i<5?' гостя':' гостей')
const later=(d,t)=>d+t*60000>Date.now()+10800000
const pref={date:today()+dayMs,time:1140,guests:2,place:-1}
const zones=[
 {img:'v0',title:'У окна',desc:'Панорамные окна и отражения вечерних огней. За стеклом — Волга.',x:55,y:65},
 {img:'v5',title:'На диване',desc:'Полукруглый диван с цветочным узором. Отсюда хорошо видно, как живёт зал.',x:73,y:68},
 {img:'v8',title:'В нише',desc:'Небольшой стол у резной стены. Две лампы освещают только ваш уголок.',x:52,y:63}
]
let zone=0
const op=$('#options'),body=$('#optionsBody'),book=$('#booking'),tour=$('#tour'),invite=$('#invitation')
function sync(){
 ;['q','r'].forEach(p=>{
 $('#'+p+'dateVal').textContent=shortDay(pref.date)
 $('#'+p+'timeVal').textContent=clockString(pref.time)
 $('#'+p+'guestsVal').textContent=people(pref.guests)
 })
 $('#plan').textContent=[longDay(pref.date),clockString(pref.time),people(pref.guests)].join('  ·  ')
 $('#prefName').textContent=zones[pref.place]?.title||'Любое место'
 $('#seatMini').src=imagePath(zones[pref.place]?.img||'v1')
 $('#err').textContent=''
}
function choose(field,value){
 pref[field]=value
 if(!later(pref.date,pref.time)){
 const start=Array.from({length:33},(_,i)=>(i+14)*30).find(m=>later(pref.date,m))
 if(start)pref.time=start
 }
 op.close();sync()
}
const newButton=(name,action,selected=false,off=false)=>{
 const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=action;b.disabled=off
 if(selected)b.setAttribute('aria-pressed','true')
 return b
}
function picker(field,month){
 $('#optionTitle').textContent=({date:'Дата визита',time:'Время визита',guests:'Сколько гостей?'})[field]
 body.replaceChildren()
 const grid=document.createElement('div');grid.className='optionsGrid '+field
 if(field==='date'){
 const d=new Date(month??pref.date),m=d.getUTCMonth(),y=d.getUTCFullYear()
 const mo=Date.UTC(y,m,1),nm=Date.UTC(y,m+1,1)
 const bar=document.createElement('div');bar.className='month'
 const left=newButton('‹',()=>picker(field,Date.UTC(y,m-1,1)),false,mo<=today());left.setAttribute('aria-label','Предыдущий месяц')
 const right=newButton('›',()=>picker(field,nm));right.setAttribute('aria-label','Следующий месяц')
 bar.append(left,stamp(mo,{month:'long',year:'numeric'}),right)
 body.append(bar)
 for(const h of ['Пн','Вт','Ср','Чт','Пт','Сб','Вс']){const el=document.createElement('small');el.textContent=h;grid.append(el)}
 for(let i=0;i<(new Date(mo).getUTCDay()+6)%7;i++)grid.append(document.createElement('span'))
 for(let v=mo;v<nm;v+=dayMs){
 const b=newButton(new Date(v).getUTCDate(),()=>choose(field,v),pref.date===v,!later(v,1380))
 b.setAttribute('aria-label',longDay(v));grid.append(b)
 }
 }else if(field==='time'){
 for(let t=420;t<=1380;t+=30)grid.append(newButton(clockString(t),()=>choose(field,t),pref.time===t,!later(pref.date,t)))
 }else{
 for(let g=1;g<=10;g++)grid.append(newButton(people(g),()=>choose(field,g),pref.guests===g))
 }
 body.append(grid)
 const note=document.createElement('small');note.textContent=field==='time'?'Время по Костроме. Доступность не проверяется.':field==='date'?'Выберите день по местному времени Костромы.':'Для большой компании можно связаться с рестораном по телефону.'
 body.append(note)
 if(!op.open)op.showModal()
}
all('.picker').forEach(b=>b.onclick=()=>picker(b.dataset.field))
const look=$('.look'),pin=$('#mark')
zones.forEach(({img,title,x,y},i)=>{
 const big=new Image();big.src=imagePath(img);big.alt=title;big.style.objectPosition=x+'% '+y+'%';$('#seatViews').append(big)
 const thumb=newButton('',()=>setZone(i));thumb.innerHTML='<img alt="" src="'+imagePath(img)+'"><span>'+title+'</span>'
 thumb.setAttribute('aria-label',title);$('#locations').append(thumb)
})
function setZone(i){
 zone=(i+zones.length)%zones.length
 let z=zones[zone]
 Array.from($('#seatViews').children).forEach((im,k)=>im.classList.toggle('on',zone===k))
 Array.from($('#locations').children).forEach((btn,k)=>btn.setAttribute('aria-pressed',k===zone))
 $('#zoneName').textContent=z.title;$('#zoneBlurb').textContent=z.desc
 if(!motion.matches)['#zoneName','#zoneBlurb'].forEach(s=>$(s).animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'}))
 pin.style.left=z.x+'%';pin.style.top=z.y+'%';pin.setAttribute('aria-label','Выбрать место — '+z.title)
}
let sw
look.addEventListener('touchstart',e=>{sw=e.touches[0].clientX},{passive:true})
look.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-sw;if(Math.abs(dx)>55)setZone(zone+(dx<0?1:-1))},{passive:true})
$('#prev').onclick=()=>setZone(zone-1);$('#next').onclick=()=>setZone(zone+1)
tour.onkeydown=e=>{if(e.key==='ArrowRight')setZone(zone+1);if(e.key==='ArrowLeft')setZone(zone-1)}
function goTour(){
 openMenu(false);sync()
 if(!tour.open)tour.showModal()
 setZone(Math.max(pref.place,0));tour.scrollTop=0
}
all('[data-tour]').forEach(b=>b.onclick=()=>{
 if(b.hasAttribute('data-anniversary')){pref.guests=2;$('#occasion').value='Годовщина';pref.place=2}
 goTour()
})
function review(on){
 $('#request').hidden=on;$('#review').hidden=!on
 $('#bookTitle').textContent=on?'Ваш вечер':'Бронь столика'
 book.scrollTop=0
}
function details(){
 openMenu(false);sync();review(false)
 if(!book.open)book.showModal()
}
all('[data-book]').forEach(b=>b.onclick=details)
$('#changeSeat').onclick=goTour
function pick(n){pref.place=n;tour.close();details()}
$('#anySeat').onclick=()=>pick(-1)
pin.onclick=$('#pickSeat').onclick=()=>pick(zone)
$('#request').onsubmit=e=>{
 e.preventDefault()
 if(!later(pref.date,pref.time)){$('#err').textContent='Выберите будущую дату и время.';return}
 $('#details').textContent=[longDay(pref.date)+' в '+clockString(pref.time),people(pref.guests),$('#occasion').value].join(' · ')
 $('#reviewPlace').textContent=zones[pref.place]?.title||'Любое место'
 $('#reviewImage').src=$('#seatMini').src
 $('#note').textContent=$('#wishes').value.trim()
 review(true);$('#makeCard').focus({preventScroll:true})
}
$('#edit').onclick=()=>{review(false);$('#rdate').focus({preventScroll:true})}
$('#finish').onclick=()=>book.close()
sync()
const card=$('#postcard'),ctx=card.getContext('2d'),greeting=$('#message'),river=new Image()
let rendered=false,manual=false
const cardName=$('#to')
const labels={'Годовщина':'С годовщиной! Хочу провести этот вечер с тобой.','Свидание':'Хочу пригласить тебя на свидание у Волги.','День рождения':'С днём рождения! Давай отпразднуем вместе.'}
function linewrap(text,w){
 let lines=[],line=''
 for(const word of text.trim().split(/\s+/)){
 if(ctx.measureText(line+' '+word).width>w&&line){lines.push(line);line=''}
 if(line)line+=' '
 for(const char of word){if(ctx.measureText(line+char).width>w){lines.push(line);line=''}line+=char}
 }
 if(line)lines.push(line)
 return lines
}
function paint(){
 if(!river.naturalWidth||!invite.open)return
 const g=ctx
 const H=1440,W=1080
 g.drawImage(river,0,0,W,H)
 function arch(m){
 const r=351-m,y=497
 g.beginPath();g.moveTo(540-r,1285-m);g.lineTo(540-r,y);g.arc(540,y,r,Math.PI,2*Math.PI);g.lineTo(540+r,1285-m);g.closePath()
 }
 g.fillStyle='#fffaee';arch(0);g.fill();g.strokeStyle='#b78454';g.lineWidth=3;arch(16);g.stroke();g.lineWidth=1.5;arch(23);g.stroke()
 const burg='#5a1223',bronze='#97683d'
 g.textAlign='center'
 const text=(s,y,font,col=burg,w=599)=>{g.fillStyle=col;g.font=font;g.fillText(s,540,y,w)}
 g.save();g.globalCompositeOperation='multiply';g.drawImage($('.welcome img'),383,249,314,160);g.restore()
 const divider=y=>{g.fillStyle=bronze;g.fillRect(392,y,120,2);g.fillRect(568,y,120,2);g.save();g.translate(540,y+1);g.rotate(Math.PI/4);g.fillRect(-8,-8,16,16);g.restore()}
 divider(466)
 text(cardName.value.trim()||'Приглашение',583,'italic 500 84px CG, Georgia')
 let size=49,lines
 do{ctx.font='500 '+size+'px CG,Georgia';lines=linewrap(greeting.value||'Проведём этот вечер вместе?',548);if(lines.length<5)break;size-=2}while(size>28)
 let dy=size*1.14
 lines.forEach((s,i)=>text(s,726+(i-(lines.length-1)/2)*dy,'500 '+size+'px CG,Georgia','#311716',565))
 divider(873)
 text(longDay(pref.date)+'  ·  '+clockString(pref.time),985,'500 65px CG,Georgia')
 text('Кострома, ул. 1 Мая, 15',1063,'32px Golos,Arial','#472b26')
 text('Ресторан «Сула»',1114,'32px Golos,Arial','#472b26')
 text('Приглашение не подтверждает бронь',1205,'24px Golos,Arial','#735c50')
 rendered=true;$('#saveCard').disabled=false
}
river.onload=paint
river.onerror=()=>{$('#saveCard').textContent='Не удалось загрузить открытку'}
$('#makeCard').onclick=()=>{
 if(!manual)greeting.value=labels[$('#occasion').value]||'Давай проведём этот вечер вместе на берегу Волги.'
 invite.showModal();invite.scrollTop=0;$('#saveCard').disabled=true
 if(!river.src)river.src=imagePath('river')
 paint()
 Promise.all([document.fonts.load('italic 500 84px CG','Приглашение'),document.fonts.load('500 49px CG','Ужин'),document.fonts.ready]).then(paint)
}
cardName.oninput=paint;greeting.oninput=()=>{manual=true;paint()}
$('#backCard').onclick=()=>invite.close()
$('#saveCard').onclick=()=>{
 if(!rendered)return
 const a=document.createElement('a');a.href=card.toDataURL('image/png');a.download='Sula-'+new Date(pref.date).toISOString().slice(0,10)+'.png';a.click()
}


const hall=$('#events'),formEv=$('#typeEv'),slider=$('#slideEv'),party=$('#numEv'),eventDay=$('#dayEv')
let mode=0
const oneOf=(n,one,two,many)=>n%100>=11&&n%100<=14?many:n%10===1?one:n%10>=2&&n%10<=4?two:many
const guestsRu=n=>n+' '+oneOf(n,'гость','гостя','гостей')
eventDay.min=new Date(today()).toISOString().slice(0,10)
eventDay.value=new Date(today()+dayMs*14).toISOString().slice(0,10)
function plot(){
 const svg=$('#mapEv'),n=+slider.value
 let parts=[],desc=''
 const put=(x,y,w,h,r,fill)=>parts.push('<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>')
 if(!mode){
  const count=Math.ceil(n/8),cols=count===5?3:Math.min(count,Math.ceil(Math.sqrt(count*2.7))),rows=Math.ceil(count/cols)
  const cell=Math.min(495/cols,174/rows,120),radius=.255*cell
  for(let k=0;k<count;k++){
   let ppl=Math.floor(n/count)+(k<n%count?1:0),row=Math.floor(k/cols),inrow=Math.min(cols,count-row*cols)
   let x=270+(k%cols-(inrow-1)/2)*cell,y=96+(row-(rows-1)/2)*cell
   parts.push('<circle cx="'+x+'" cy="'+y+'" r="'+radius+'" stroke="#b18654" fill="#efe0c8" stroke-width="1.25"/>')
   for(let j=0;j<ppl;j++){let a=Math.PI*2*j/ppl;put(x+.36*cell*Math.cos(a),y+.36*cell*Math.sin(a),cell*.108,cell*.108,cell*.06,'#6f2330')}
  }
  desc=count+' '+oneOf(count,'стол','стола','столов')
 }else{
  const cols=Math.min(n,Math.ceil(Math.sqrt(n*2.75))),rows=Math.ceil(n/cols),size=Math.min(472/cols,144/rows,40)
  put(270,15,160,4,2,'#b48451')
  for(let i=0;i<n;i++){
   let row=Math.floor(i/cols),len=Math.min(cols,n-row*cols),col=i%cols-(len-1)/2
   put(270+col*size+Math.sign(col)*10,105+(row-(rows-1)/2)*size,.67*size,.68*size,size*.16,'#712234')
  }
  desc=rows+' '+oneOf(rows,'ряд','ряда','рядов')
 }
 svg.innerHTML=parts.join('')
 $('#statEv').textContent=guestsRu(n)+'  ·  '+desc
 svg.setAttribute('aria-label','Пример рассадки, '+$('#statEv').textContent)
 all('#modes button').forEach((b,i)=>b.setAttribute('aria-pressed',mode===i))
}
function newMode(m){
 mode=m;plot()
 if(!motion.matches)$('#mapEv').animate([{opacity:.25,transform:'scale(.96)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'})
}
all('#modes button').forEach((b,i)=>b.onclick=()=>newMode(i))
formEv.onchange=()=>newMode([2,5].includes(formEv.selectedIndex)?1:0)
slider.oninput=()=>{party.value=slider.value;plot()}
party.oninput=()=>{if(party.value&&party.validity.valid){slider.value=party.value;plot()}}
party.required=true;eventDay.required=true
function hallOpen(){openMenu(false);if(!hall.open)hall.showModal();hall.scrollTop=0;plot()}
all('[data-hall]').forEach(b=>b.onclick=hallOpen)
if(location.hash==='#events')hallOpen()
window.addEventListener('hashchange',()=>{if(location.hash==='#events')hallOpen()})
$('#brief').onclick=()=>{
 if(!eventDay.reportValidity()||!party.reportValidity())return
 let when=stamp(Date.parse(eventDay.value+'T00:00:00Z'),{day:'numeric',month:'long',year:'numeric'})
 $('#briefText').value='Здравствуйте! Интересует ивент-холл «Русской реки» на '+when+'\n\n'+formEv.value+' · '+guestsRu(+party.value)+'\nПредпочтительная рассадка — '+(mode?'рядами':'за круглыми столами')+'.\n\nПодскажите, свободен ли зал на эту дату, подходит ли такая рассадка и какие варианты меню вы можете предложить?'
 $('#copyEv').textContent='Скопировать текст'
 $('#briefView').showModal()
}
$('#copyEv').onclick=async()=>{
 const el=$('#briefText')
 try{await navigator.clipboard.writeText(el.value);$('#copyEv').textContent='Скопировано'}catch{el.focus();el.select();$('#copyEv').textContent='Выделено для копирования'}
}
$('#briefText').oninput=()=>$('#copyEv').textContent='Скопировать текст'


// Keep in-page movement out of the parent portfolio history.
document.addEventListener("click",event=>{const a=event.target.closest("a[href^=\"#\"]");if(!a)return;const target=document.getElementById(a.hash.slice(1));if(!target)return;event.preventDefault();target.scrollIntoView({behavior:motion.matches?"instant":"smooth"})});
