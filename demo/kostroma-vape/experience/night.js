(()=>{
'use strict'
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],root=document.documentElement
const texts={
 ru:['К содержанию','Главная','Локация','Часы работы','Звук','Россия','Концепт','Посмотреть адрес','Часы работы','Пример локации','Скопировать адрес','Скопировано','Карта центра','Пример графика','Выходной','Сегодня','Предыдущая сцена','Следующая сцена','Пауза','Включить анимацию','Цвет неона','Лёд','Закат','Лазер','Показать адрес','Маршрут','Местное время','График на неделю','ДЕМО'],
 en:['Skip to content','Home','Location','Hours','Sound','Russia','Concept','View location','Opening hours','Sample location','Copy address','Copied','City map','Sample hours','Closed','Today','Previous scene','Next scene','Pause motion','Enable motion','Neon colour','Ice','Sunset','Laser','Show address','Directions','Local time','Weekly hours','DEMO'],
 tr:['İçeriğe geç','Ana sayfa','Konum','Saatler','Ses','Rusya','Konsept','Konumu gör','Çalışma saatleri','Örnek konum','Adresi kopyala','Kopyalandı','Merkez haritası','Örnek saatler','Kapalı','Bugün','Önceki sahne','Sonraki sahne','Hareketi durdur','Hareketi aç','Neon rengi','Buz','Gün batımı','Lazer','Adresi göster','Yol tarifi','Yerel saat','Haftalık saatler','DEMO']
}
const choice=new URLSearchParams(location.search).get('lang')
const lang=Object.hasOwn(texts,choice)?choice:'ru',s=window.shop
root.lang=lang
const t=Object.fromEntries('skip home place hours audio country concept find business loc copy done route local closed today prev next pause play neon ice sunset laser show directions zone week demo'.split(' ').map((k,i)=>[k,texts[lang][i]]))
const copy={
 ru:{products:'Витрина',check:'Смотреть товары',showcase:'Пример витрины',placeholder:'Здесь будут',yours:'ваши товары',devices:'Устройства',liquids:'Жидкости',deviceAlt:'Макеты трёх устройств без логотипов',liquidAlt:'Три флакона с пустыми этикетками'},
 tr:{products:'Vitrin',check:'Ürünleri incele',showcase:'Örnek vitrin',placeholder:'Burada sizin',yours:'ürünleriniz yer alacak',devices:'Cihazlar',liquids:'Likitler',deviceAlt:'Üç örnek cihaz',liquidAlt:'Etiketleri boş üç likit şişesi'},
 en:{products:'Products',check:'Check Products',showcase:'Sample showcase',placeholder:'Your products',yours:'will appear here',devices:'Devices',liquids:'E-liquids',deviceAlt:'Three unbranded device mockups',liquidAlt:'Three sample bottles with blank labels'}
}
Object.assign(t,copy[lang])
const extra={
ru:['Табаки','Другое','Табак для кальяна','Картриджи, испарители и кабели','Контакты','Позвонить','Здесь будут контакты вашего магазина.','Отзывы','Примеры отзывов','Оставить отзыв','Ваше имя','Ваш отзыв','Отзыв сохранится только в этом браузере.','Сохранить','Пример','На этом устройстве','Удалить','Закрыть','Аватар','Оценка','Заполните имя и текст отзыва.','Не удалось сохранить отзыв в браузере.','Быстро ответили в Telegram и подсказали, где вход со стороны площади.','На карте сразу нашла нужное здание. Удобно, что часы работы указаны на каждый день.','Вечером было многолюдно, но очередь прошла быстро.'],
tr:['Tütünler','Diğer','Nargile tütünleri','Kartuşlar, bobinler ve kablolar','İletişim','Telefon','Mağazanızın iletişim bilgileri burada yer alacak.','Yorumlar','Örnek yorumlar','Yorum yaz','Adınız','Yorumunuz','Yorumunuz yalnızca bu tarayıcıya kaydedilir.','Kaydet','Örnek','Bu cihazda','Sil','Kapat','Avatar','Puan','Adınızı ve yorumunuzu girin.','Bu tarayıcıda yorum kaydedilemedi.','Telegram’da hemen cevap verdiler. Meydan tarafındaki girişi tarif ettiler.','Haritadan binayı hemen buldum. Her günün çalışma saatlerini ayrı ayrı görmek işime yaradı.','Akşam kalabalıktı ama sıra hızlı ilerledi.'],
en:['Tobacco','Misc','Hookah tobacco','Cartridges, coils and cables','Contact','Phone','Your store’s contact details will appear here.','Reviews','Sample reviews','Write a review','Your name','Your review','Your review will only be saved in this browser.','Save','Sample','On this device','Delete','Close','Avatar','Rating','Enter your name and review.','This browser could not save your review.','Got a quick reply on Telegram with directions to the entrance on the square.','Found the building on the map right away. Having opening hours for each day helped.','There was a crowd in the evening, but the queue moved quickly.']
}
'tobacco misc hookah extras place phone demoContact reviews community write author message privacy save sample mine remove close avatar score empty failed quote1 quote2 quote3'.split(' ').forEach((key,i)=>t[key]=extra[lang][i])
const links=all('[data-contact]')
for(const button of links){
 const key=button.dataset.contact,value=s.contacts[key].trim().replace(/^@/,'')
 const digits=value.replace(/\D/g,'')
 const real=key==='vk'||key==='telegram'?/^[a-zA-Z0-9._-]+$/.test(value):digits.length>=7
 const address={vk:'https://vk.com/'+value,telegram:'https://t.me/'+value,phone:'tel:+'+digits,whatsapp:'https://wa.me/'+digits}
 if(real){
  const a=document.createElement('a')
  a.href=address[key];a.dataset.contact=key
  if(key!=='phone'){a.target='_blank';a.rel='noopener noreferrer'}
  a.replaceChildren(...button.childNodes);button.replaceWith(a)
 }else{
  $('.contactnote').textContent=t.demoContact
  button.onclick=()=>{
   links.forEach(b=>b.setAttribute('aria-pressed',b===button))
   $('.contactnote').textContent=button.textContent.trim()+' · '+t.demoContact
   pulse(.16)
  }
 }
}
const editor=$('#editor'),commentList=$('.comments'),storageKey='centaur.kostroma.comments.v1'
const examples=['Алексей Орлов','Анна Соколова','Дмитрий Волков'].map((name,i)=>({name,text:t['quote'+(i+1)],face:i,score:i===2?4:5}))
const create=(tag,cls,content)=>{const el=document.createElement(tag);el.className=cls;if(content!==undefined)el.textContent=content;return el}
let posts=[],score=5,face=3,mutedReviews=new Set(),managing=false
const reviewKey=item=>item.id||JSON.stringify([item.name,item.text,item.score,item.face])
try{
 const saved=JSON.parse(localStorage.getItem(storageKey)||'[]')
 if(Array.isArray(saved))posts=saved.filter(p=>typeof p?.name==='string'&&typeof p.text==='string'&&[0,1,2,3].includes(p.face)&&[1,2,3,4,5].includes(p.score))
}catch{}
function drawComments(){
 commentList.replaceChildren()
 for(const [index,item] of posts.concat(examples).entries()){
  if(mutedReviews.has(index<posts.length?reviewKey(item):'sample-'+(index-posts.length)))continue
  const local=index<posts.length,card=create('article','comment')
  const pic=create('div','avatar face'+item.face)
  const name=create('strong','',item.name),badge=create('small','',local?t.mine:t.sample)
  const rating=create('div','stars','★'.repeat(item.score)+'☆'.repeat(5-item.score))
  rating.setAttribute('aria-label',item.score+' / 5')
  const body=create('div','opinion')
  body.append(name,badge,rating,create('p','',item.text))
  if(local){
   const remove=create('button','erase',t.remove)
   remove.onclick=()=>{const next=posts.filter((_,k)=>k!==index);try{localStorage.setItem(storageKey,JSON.stringify(next));posts=next;drawComments()}catch{remove.textContent=t.failed}}
   body.append(remove)
  }
  card.append(pic,body);commentList.append(card)
 }
}
drawComments()
commentList.setAttribute('aria-label',t.reviews)
$('#editor .dismiss').setAttribute('aria-label',t.close)
$('.faces').setAttribute('aria-label',t.avatar);$('.rating').setAttribute('aria-label',t.score)
function choose(){
 all('.faces button').forEach((b,i)=>b.setAttribute('aria-pressed',i===face))
 all('.rating button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===score-1);b.classList.toggle('lit',i<score)})
}
for(let i=0;i<4;i++){
 const b=create('button','avatar face'+i)
 b.type='button';b.setAttribute('aria-label',t.avatar+' '+(i+1));b.onclick=()=>{face=i;choose()}
 $('.faces').append(b)
}
for(let i=1;i<=5;i++){
 const b=create('button','','★')
 b.type='button';b.setAttribute('aria-label',t.score+' '+i+'/5');b.onclick=()=>{score=i;choose()};$('.rating').append(b)
}
choose()
$('#compose').onclick=()=>{editor.showModal();$('#author').focus()}
$('#editor .dismiss').onclick=()=>editor.close()
$('#editor form').onsubmit=e=>{
 e.preventDefault()
 const name=$('#author').value.trim(),text=$('#message').value.trim()
 if(!name||!text){$('#privacy').textContent=t.empty;return}
 const next=[{id:'review-'+Date.now(),name,text,score,face},...posts]
 try{localStorage.setItem(storageKey,JSON.stringify(next))}catch{$('#privacy').textContent=t.failed;return}
 posts=next;drawComments();commentList.scrollTop=0;editor.close();e.target.reset();$('#privacy').textContent=t.privacy
 face=3;score=5;choose();pulse(.24)
}

const variants=all('.categories button'),productView=$('#item-view')
const langSlot=['ru','tr','en'].indexOf(lang)
const labels={
 ru:['Цены для примера','Все','Поиск','Порядок','По умолчанию','Сначала дешевле','Сначала дороже','По названию','На странице','Предыдущая страница','Следующая страница','Ничего не найдено','Сбросить фильтры','Страница','Адрес','Каталог'],
 tr:['Örnek fiyatlar','Tümü','Ürün ara','Sırala','Varsayılan','Önce en ucuz','Önce en pahalı','Ada göre','Sayfa başına','Önceki sayfa','Sonraki sayfa','Ürün bulunamadı','Filtreleri temizle','Sayfa','Konum','Katalog'],
 en:['Sample prices','All','Search','Sort by','Default order','Price, low to high','Price, high to low','Name A–Z','Per page','Previous page','Next page','No products found','Clear filters','Page','Location','Catalogue']
}
'showcase all search sort normal asc desc abc perPage prevPage nextPage emptyList reset page store catalog'.split(' ').forEach((key,i)=>t[key]=labels[lang][i])
$('.categories').setAttribute('aria-label',t.products)
$('#item-view .dismiss').setAttribute('aria-label',t.close)
$('#item-view .dismiss').onclick=()=>productView.close()
productView.onclick=e=>{if(e.target===productView)productView.close()}
const numberFormat=new Intl.NumberFormat(lang==='ru'?'ru-RU':lang,{useGrouping:true})
const field=$('#query'),ordering=$('#ordering'),perPage=$('#per-page'),pages=$('#pages'),list=$('#samples')
field.placeholder=t.search;field.setAttribute('aria-label',t.search)
ordering.setAttribute('aria-label',t.sort)
perPage.setAttribute('aria-label',t.perPage)
const inventory=s.catalogue.flatMap((rows,group)=>rows.map(row=>({row,group})))
let current=0,page=1,totalPages=1,boot=true
const normalized=str=>str.normalize('NFKC').toLocaleLowerCase(lang).replaceAll('ё','е').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
function pageChange(n,focus=false){
 if(n<1||n>totalPages||n===page)return
 page=n;paint();pulse(.13)
 if(focus)$('#samples').focus({preventScroll:true})
 if(scrollY>0)scrollTo({top:0,behavior:frozen?'instant':'smooth'})
}
function paint(){
 const size=+perPage.value,terms=normalized(field.value).split(' ')
 const results=inventory.filter(({row,group})=>{
  if(current&&group!==current-1)return false
  const corpus=normalized(row.slice(0,3).join(' ')+' '+t[variants[group+1].dataset.category])
  return terms.every(q=>corpus.includes(q))
 })
 if(ordering.value==='abc')results.sort((a,b)=>a.row[langSlot].localeCompare(b.row[langSlot],lang,{numeric:true}))
 else if(ordering.value!=='normal')results.sort((a,b)=>(a.row[3]-b.row[3])*(ordering.value==='asc'?1:-1))
 totalPages=Math.max(1,Math.ceil(results.length/size));page=Math.min(page,totalPages)
 const start=(page-1)*size,end=Math.min(results.length,start+size)
 $('#range').textContent=(results.length?start+1+'–'+end:'0')+' / '+results.length
 list.setAttribute('aria-label',t[variants[current].dataset.category])
 list.replaceChildren();$('#no-results').hidden=!!results.length
 list.hidden=!results.length
 for(const [i,{row,group}] of results.slice(start,end).entries()){
  const name=row[langSlot],price=numberFormat.format(row[3])+' ₽'
  const card=create('button','stock'),art=create('span','stock-art'),image=create('span','stock-image sheet'+group)
  image.style.backgroundPosition=(row[4]*50)+'% '+(group%2*100)+'%'
  if(row[5])image.style.background='center / contain no-repeat url("'+row[5]+'")'
  const note=create('span','stock-details'),zoom=create('span','zoom','↗')
  zoom.setAttribute('aria-hidden','true')
  art.append(image)
  note.append(create('strong','',name),create('span','cost',price))
  card.append(art,note,zoom)
  card.setAttribute('aria-haspopup','dialog')
  card.onclick=()=>{
   $('#item-name').textContent=name;$('#item-price').textContent=price
   $('#item-photo').replaceChildren(image.cloneNode())
   productView.showModal();pulse(.12)
  }
  list.append(card)
  if(!boot&&!frozen&&document.activeElement!==field)card.animate([{opacity:.1,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:280,delay:Math.min(i,7)*32,easing:'ease-out',fill:'backwards'})
 }
 pages.replaceChildren()
 function pageButton(text,label,n){
  const button=create('button','',text)
  button.setAttribute('aria-label',label)
  if(n===page){button.setAttribute('aria-current','page')}
  button.disabled=n<1||n>totalPages
  button.onclick=e=>pageChange(n,!e.detail)
  pages.append(button)
 }
 pages.hidden=totalPages===1
 if(totalPages===1)return
 pageButton('←',t.prevPage,page-1)
 const from=Math.min(Math.max(1,page-1),Math.max(1,totalPages-2)),to=Math.min(totalPages,from+2)
 if(totalPages>4&&from>1){pageButton('1',t.page+' 1',1);if(from>2)pages.append(create('span','','…'))}
 for(let i=totalPages<=4?1:from;i<=(totalPages<=4?totalPages:to);i++)pageButton(String(i),t.page+' '+i,i)
 if(totalPages>4&&to<totalPages){if(to<totalPages-1)pages.append(create('span','','…'));pageButton(String(totalPages),t.page+' '+totalPages,totalPages)}
 pageButton('→',t.nextPage,page+1)
}
function swap(index){
 current=index;page=1
 variants.forEach((v,i)=>v.setAttribute('aria-pressed',i===index))
 paint()
 if(!boot)pulse(.14)
}
variants.forEach((v,i)=>v.onclick=()=>swap(i))
field.oninput=ordering.onchange=()=>{page=1;paint()}
perPage.onchange=()=>{page=1;paint();if(scrollY>0)scrollTo({top:0,behavior:frozen?'instant':'smooth'})}
$('#reset-list').onclick=()=>{field.value='';ordering.value='normal';swap(0);field.focus()}
swap(0);boot=false



t.city=s.city[lang];t.address=s.address[lang];t.shop=t.city+' · '+t.country
if(!s.sample){t.loc=t.place;t.route=t.directions;t.local=t.zone;t.concept=s.brand}
for(const el of all('[data-t]'))el.textContent=t[el.dataset.t]
if(s.sample)$('#place em').textContent=s.landmark[lang]
document.title=s.brand+' · '+t.city+' — '+t.demo
$('#hours h2').textContent=t.business
$('#map').href=s.map
for(const el of all('h1,.logo'))el.setAttribute('aria-label',s.brand)
if(s.logo){const im=new Image();im.src=s.logo;im.alt=s.brand;$('h1').replaceChildren(im)}
else if(s.brand!=='Vape Shop'){$('h1').textContent=s.brand;$('h1').classList.add('alternate')}
if(s.brand!=='Vape Shop')$('.logo').textContent=s.brand
$('.days').setAttribute('aria-label',t.week)
$('.tints').setAttribute('aria-label',t.neon)
for(const [i,b] of all('button[data-tint]').entries()){
 b.title=[t.ice,t.sunset,t.laser][i];b.setAttribute('aria-label',b.title)
 b.onclick=()=>{
  root.dataset.tint=i
  for(const a of all('button[data-tint]'))a.setAttribute('aria-pressed',a===b)
  pulse(.18);burst()
 }
}
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let frozen=motion.matches,scene=0,frame,context,ambience,audible=false
function buttonLabel(q,label){$(q).title=label;$(q).setAttribute('aria-label',label)}
buttonLabel('#prev',t.prev);buttonLabel('#next',t.next)
function setFrozen(yes){
 frozen=yes;root.classList.toggle('freeze',yes)
 $('#motion path').setAttribute('d',yes?'M7 4L20 12 7 20Z':'M8 5v14M16 5v14')
 buttonLabel('#motion',yes?t.play:t.pause)
 if(yes){cancelAnimationFrame(frame);$('.world').style.cssText='';document.getAnimations().forEach(a=>a.effect?.getTiming().iterations!==Infinity && a.finish());ctx.clearRect(0,0,w,h)}
 else{last=0;cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}
}
$('#motion').onclick=()=>setFrozen(!frozen)
motion.addEventListener('change',()=>setFrozen(motion.matches))
// Filtered noise for rain and short synthetic switch sweeps. Silence until explicitly enabled.
function pulse(len=.38){
 if(!audible)return
 const now=context.currentTime,osc=context.createOscillator(),gain=context.createGain()
 osc.type='triangle';osc.frequency.setValueAtTime(380,now);osc.frequency.exponentialRampToValueAtTime(48,now+len)
 gain.gain.setValueAtTime(.055,now);gain.gain.exponentialRampToValueAtTime(.0001,now+len)
 osc.connect(gain).connect(context.destination);osc.start(now);osc.stop(now+len)
}
$('#sound').onclick=async()=>{
 if(!context){
  context=new AudioContext()
  const noise=context.createBuffer(1,context.sampleRate*3,context.sampleRate),data=noise.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  const src=context.createBufferSource(),filter=context.createBiquadFilter()
  ambience=context.createGain();ambience.gain.value=0;filter.type='lowpass';filter.frequency.value=1050
  src.buffer=noise;src.loop=true;src.connect(filter).connect(ambience).connect(context.destination);src.start()
 }
 await context.resume();audible=!audible
 $('#sound').setAttribute('aria-pressed',audible);ambience.gain.setTargetAtTime(audible?.065:0,context.currentTime,.09);pulse()
}
document.addEventListener('visibilitychange',()=>{if(context&&audible)(managing||document.hidden)?context.suspend():context.resume()})
// Time and timetable use Kostroma time even when viewed abroad.
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:s.zone,hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit'})
const weekday=new Intl.DateTimeFormat('en-US',{timeZone:s.zone,weekday:'short'})
let today=-1,selected=-1
function range(i){return s.schedule[i]?.join(' – ')||t.closed}
function selectDay(i){
 selected=i
 all('.days button').forEach((el,k)=>{el.setAttribute('aria-pressed',i===k);el.classList.toggle('today',k===today)})
 $('#interval').textContent=range(i)
 $('#day').textContent=i===today?t.today:$('.days').children[i].title
 if(!frozen) $('.schedule').animate([{opacity:.25,transform:'translateX(12px)'},{opacity:1,transform:'none'}],{duration:280})
}
for(let i=0;i<7;i++){
 const btn=document.createElement('button'),date=new Date(2024,0,1+i)
 btn.textContent=date.toLocaleDateString(lang,{weekday:'short'}).toUpperCase().replace('.','')
 btn.title=date.toLocaleDateString(lang,{weekday:'long'});btn.setAttribute('aria-label',btn.title)
 btn.onclick=()=>{pulse(.1);selectDay(i)};$('.days').append(btn)
}
for(let i=0;i<120;i++){
 const mark=document.createElementNS('http://www.w3.org/2000/svg','path')
 mark.setAttribute('d',i%5?'M200 14v8':'M200 9v22');mark.setAttribute('transform','rotate('+i*3+' 200 200)');$('#ticks').append(mark)
}
function tick(){
 const d=new Date(),str=clock.format(d),day=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(weekday.format(d))
 if(day!==today){
  today=day;selectDay(today)
  $('[data-status]').textContent=s.sample?t.hours:t.today+' '+range(today)
 }
 for(const time of all('[data-clock]'))time.textContent=str
 if(!frozen)$('#hand').setAttribute('transform','rotate('+Number(str.slice(-2))*6+' 200 200)')
}
tick();setInterval(tick,1000)
let copyTimer
$('#duplicate').onclick=async()=>{
 const span=$('#duplicate span'),address=t.city+', '+$('#place em').textContent
 try{await navigator.clipboard.writeText(address);span.textContent=t.done}
 catch{span.textContent=address;const r=document.createRange();r.selectNodeContents(span);getSelection().removeAllRanges();getSelection().addRange(r)}
 clearTimeout(copyTimer);copyTimer=setTimeout(()=>span.textContent=t.copy,2300)
}
// Overlapping electronic shutter strips mask the change of scene.
const blades=Array.from({length:16},()=>$('#cut').appendChild(document.createElement('i')))
const chapters=all('main section')
let busy=false
function show(i){
 if(managing)return
 if(scrollY)scrollTo(0,0);scene=i;root.dataset.view=i;root.style.setProperty('--scene',i)
 const relocate=chapters.some(panel=>panel.contains(document.activeElement))
 chapters.forEach((section,k)=>{section.hidden=k!==i;section.classList.toggle('live',k===i)})
 all('nav button').forEach((button,k)=>{if(k===i)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current')})
 $('#num').textContent='0'+(i+1)
 if(relocate)$('#main').focus({preventScroll:true})
 if(!frozen){
  $('.world').animate([{transform:'scale(1.24)',filter:'brightness(1.45)'},{transform:'scale(1)',filter:'brightness(1)'}],{duration:1050,easing:'cubic-bezier(.15,.83,.25,1)'})
  burst()
 }
}
function go(i,dir=1){
 if(managing||busy||i===scene)return
 pulse()
 if(frozen){show(i);return}
 busy=true
 blades.forEach((el,k)=>{
  const side=(k%4===0?-1:1)*dir
  el.animate([{transform:'translateX('+(-side*110)+'%)'},{transform:'translateX(0)',offset:.37},{transform:'translateX(0)',offset:.61},{transform:'translateX('+(side*110)+'%)'}],{duration:586,delay:(k*37)%95,easing:'linear'})
 })
 setTimeout(()=>show(i),325);setTimeout(()=>busy=false,690)
}
for(const b of all('[data-go]'))b.onclick=()=>go(+b.dataset.go,+b.dataset.go>scene?1:-1)
const step=dir=>go((scene+dir+chapters.length)%chapters.length,dir)
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1)
addEventListener('keydown',e=>{
 if(managing||e.target.closest('input,textarea,select')||editor.open||productView.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();if(e.target.closest('.categories')){const buttons=variants.filter(v=>!v.hidden);const next=buttons[(buttons.indexOf(e.target.closest('button'))+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length];swap(variants.indexOf(next));next.focus();return}if(scene===1){pageChange(page+(e.key==='ArrowRight'?1:-1),true);return}step(e.key==='ArrowRight'?1:-1)}
 if(e.key==='Escape')go(0,-1)
})
let start
addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true})
addEventListener('touchend',e=>{
 if(managing||!start||editor.open||productView.open)return
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6){if(scene===1){if(e.target.closest('#samples'))pageChange(page+(dx<0?1:-1));return}step(dx>0?-1:1)}
 start=null
},{passive:true})
// Project a separate layer of wind-driven rain and sparks over the key art.
const canvas=$('#rain'),ctx=canvas.getContext('2d')
let w,h,last=0,mx=0,my=0,px=0,py=0,drops=[],sparks=[]
function resize(){
 if(managing)return
 const dpi=Math.min(devicePixelRatio,1.5)
 w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*dpi;canvas.height=h*dpi;ctx.scale(dpi,dpi)
 drops=Array.from({length:Math.min(290,w*h/3800)},()=>({x:Math.random()*w,y:Math.random()*h,z:Math.random()}))
}
resize();new ResizeObserver(resize).observe(canvas)
addEventListener('pointermove',e=>{mx=e.clientX/w-.5;my=e.clientY/h-.5})
function burst(){
 if(frozen)return
 sparks=Array.from({length:95},()=>({x:w*.66,y:h*.4,vx:Math.random()*26-13,vy:Math.random()*20-10,a:Math.random()}))
}
function draw(now){
 frame=requestAnimationFrame(draw)
 if(now-last<20)return
 const dt=Math.min(2.5,(now-last)/16.67);last=now
 px+=(mx-px)*.075;py+=(my-py)*.075
 $('.world').style.setProperty('--x',(-px*w*.021)+'px');$('.world').style.setProperty('--y',(-py*h*.019)+'px')
 ctx.clearRect(0,0,w,h)
 ctx.strokeStyle='#c0faff'
 for(const d of drops){
  const v=6+d.z*15,wind=.75+px*1.6
  d.y+=dt*v;d.x-=dt*wind
  if(d.y>h+35||d.x<0){d.y=-35;d.x=Math.random()*w}
  ctx.globalAlpha=.05+d.z*.21;ctx.lineWidth=.4+d.z*.72
  ctx.beginPath();ctx.moveTo(d.x,d.y);ctx.lineTo(d.x+wind*1.3,d.y-v*1.3);ctx.stroke()
 }
 sparks=sparks.filter(p=>p.a>0)
 for(const p of sparks){
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.09*dt;ctx.globalAlpha=p.a;p.a-=.019*dt
  ctx.strokeStyle=p.vx>0?'#ff3ba1':'#23faff';ctx.lineWidth=1.5
  ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+p.vx,p.y+p.vy);ctx.stroke()
 }
}
setFrozen(frozen)
function entrance(){
 if(frozen||managing)return
 $('.world').animate([{transform:'scale(1.16)'},{transform:'scale(1)'}],{duration:1800,easing:'cubic-bezier(.12,.76,.28,1)'})
 burst()
}
addEventListener('message',e=>{if(e.source===parent&&e.origin===location.origin&&e.data==='studio-enter')entrance()})
// A tap on the illuminated surface sends out an extra short shockwave.
$('.stage').addEventListener('pointerup',e=>{
 if(frozen||busy||e.target.closest('button,a,header,footer,section'))return
 burst();pulse(.15)
 for(const spark of sparks){spark.x=e.clientX;spark.y=e.clientY+scrollY}
 const wave=document.createElement('span')
 wave.className='wave';wave.style.left=e.clientX+'px';wave.style.top=(e.clientY+scrollY)+'px'
 $('.world').append(wave)
 const ripple=wave.animate([{opacity:.95,transform:'scale(.06)'},{opacity:0,transform:'scale(1.7)'}],{duration:720,easing:'ease-out'})
 ripple.onfinish=()=>wave.remove()
})
if(window.mountShopPanel)window.mountShopPanel({
 lang,t,s,slot:langSlot,
 readReviews:()=>[...posts.map(item=>({...item,id:reviewKey(item)})),...examples.map((item,k)=>({...item,id:'sample-'+k,sample:true}))],
 apply(data,names){
  inventory.splice(0,inventory.length,...data.items.filter(item=>item.visible&&data.groups[item.group].visible))
  for(let i=0;i<names.length;i++){
   const button=variants[i+1]
   button.hidden=!data.groups[i].visible
   t[button.dataset.category]=names[i]
   button.querySelector('span').textContent=names[i]
  }
  if(variants[current].hidden)current=0
  variants.forEach((v,i)=>v.setAttribute('aria-pressed',i===current))
  paint()
  s.schedule=data.schedule;selectDay(selected)
  mutedReviews=new Set(data.muted);drawComments()
 },
 setMode(on){
  managing=on;$('.stage').hidden=on;$('.skip').hidden=on
  if(on){cancelAnimationFrame(frame);context?.suspend()}
  else{
   resize()
   if(!frozen){cancelAnimationFrame(frame);last=0;frame=requestAnimationFrame(draw)}
   if(audible)context?.resume()
  }
 },
 visit(i){
  if(i===1){field.value='';ordering.value='normal';swap(0)}
  if(i===3)selectDay(today)
  show(i)
  $('#main').focus({preventScroll:true})
 }
})

if(self===top)entrance()
})()
