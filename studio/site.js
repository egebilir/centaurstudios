(()=>{
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const here='/demo/sula/', path=here+'experience/', reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
const words={
ru:{skip:'К содержанию',work:'Портфолио',studio:'Студия',contact:'Связаться',type:'Независимая дизайн-студия',intro:'Проектируем и разрабатываем сайты, мобильные приложения и игры.',discover:'Наши работы',film:'Фильм о «Суле»',scroll:'Листайте вниз',featured:'Демо проекта',project:'Сула',place:'Портфолио · Кострома, Россия',concept:'Независимая концепция сайта',entrance:'Знакомство с залом',entranceP:'Прямо на первом экране укажите дату, время и число гостей.',seat:'Столик для двоих',seatP:'Сравните три уголка зала и выберите, где хотите провести вечер.',invite:'Личное приглашение',inviteP:'Впишите имя и пару тёплых слов в открытку с видом на Волгу.',launch:'Попробовать демо',ending:'Есть идея для проекта?',about:'Расскажите о задумке для сайта, приложения или игры. Начнём с рабочего прототипа, чтобы вы могли попробовать его в деле.',ask:'Напишите в студию.',copy:'Скопировать адрес',backtop:'Наверх',return:'Портфолио',copied:'Скопировано',language:'Выбрать язык',title:'Независимая дизайн-студия',demo:'ДЕМО',play:'Смотреть',pause:'Пауза',close:'Закрыть',menu:'Меню'},
tr:{skip:'İçeriğe geç',work:'Portföy',studio:'Stüdyo',contact:'İletişim',type:'Bağımsız dijital stüdyo',intro:'Web siteleri, mobil uygulamalar ve oyunlar tasarlayıp geliştiriyoruz.',discover:'Projeleri keşfet',film:'Sula filmi',scroll:'Aşağı kaydır',featured:'Canlı demo',project:'Sula',place:'Portföy · Kostroma, Rusya',concept:'Bağımsız konsept tasarım',entrance:'Restorana ilk bakış',entranceP:'İlk ekranda tarihi, saati ve kişi sayısını seçin.',seat:'İki kişilik bir masa',seatP:'Salonun üç farklı köşesini karşılaştırıp akşamınızı geçirmek istediğiniz yeri seçin.',invite:'Kişisel davetiye',inviteP:'Volga manzaralı karta bir isim ve birkaç satır ekleyin.',launch:'Canlı demoyu aç',ending:'Aklınızda bir proje mi var?',about:'Bir web sitesi, mobil uygulama ya da oyun için fikrinizi paylaşın. Önce birlikte deneyebileceğimiz çalışan bir prototip hazırlayalım.',ask:'Stüdyoya yazın.',copy:'Adresi kopyala',backtop:'Başa dön',return:'Portföy',copied:'Kopyalandı',language:'Dil seçin',title:'Bağımsız dijital stüdyo',demo:'DEMO',play:'Oynat',pause:'Duraklat',close:'Kapat',menu:'Menü'},
en:{language:'Select language',copied:'Copied',title:'Independent digital studio',demo:'DEMO',pause:'Pause',play:'Play',close:'Close',menu:'Menu'}
}
words.ru.vape='Вейп-шоп';words.ru.vapeDesc='Ночная Кострома под дождём. Выберите цвет неона, включите звук и посмотрите на город с высоты.'
words.tr.vape='Vape Shop';words.tr.vapeDesc='Kostroma’da yağmurlu bir gece. Neon rengini seçin, sesi açın ve şehri yukarıdan görün.'
words.ru.clay='Оборот';words.ru.clayDesc='Попробуйте виртуальный гончарный круг. Создайте вазу, подберите глазурь и сохраните эскиз перед выбором мастер-класса.'
words.tr.clay='Oborot';words.tr.clayDesc='Sanal tornada vazona şekil ver, sır rengini seç ve taslağını kaydet. Ardından sana uygun bir seramik atölyesi bul.'
const pottery='/demo/oborot/'
const night='/demo/kostroma-vape/'
const route=()=>location.pathname.replace(/index\.html$/,'')
const project=()=>route()===pottery?'clay':route()===night?'vape':'project'
const experience=()=>project()!=='project'?route()+'experience/index.html?lang='+lang():path+(lang()==='ru'?'index':lang())+'.html'
const lang=()=>document.documentElement.lang
for(const el of all('[data-i]'))words.en[el.dataset.i]=el.textContent
const w=key=>words[lang()][key]
function closeLang(){
 for(const el of all('.langs')){el.firstElementChild.setAttribute('aria-expanded','false');el.lastElementChild.hidden=true}
}
for(const el of all('.langs')){
 el.innerHTML='<button aria-expanded="false"><svg><use href="#globe"/></svg><span></span><svg viewBox="0 0 16 16"><path d="M3 6l5 5 5-5"/></svg></button><div hidden></div>'
 const [toggle,box]=el.children
 toggle.onclick=()=>{const open=box.hidden;closeLang();menu(false);box.hidden=!open;toggle.setAttribute('aria-expanded',open)}
 for(const [code,label] of Object.entries({ru:'Русский',en:'English',tr:'Türkçe'})){
  const b=document.createElement('button');b.lang=code;b.innerHTML=label+'<svg><use href="#check"/></svg>'
  b.onclick=()=>{closeLang();toggle.focus();if(code!==lang())pickLanguage(code)}
  box.append(b)
 }
}
const viewer=$('#viewer'),home=$('#home'),cover=$('#cover'),reel=$('#reel')
let frame,opener,active=false,transition=0
function menu(open){$('#mobileNav').hidden=!open;$('#burger').setAttribute('aria-expanded',open)}
$('#burger').onclick=()=>{closeLang();menu($('#mobileNav').hidden)}
document.addEventListener('click',e=>{if(!e.target.closest('.langs'))closeLang();if(!e.target.closest('#burger'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);closeLang()}})
$('#work').addEventListener('focusin',e=>{
 if(e.target.matches('a:focus-visible')){
   const r=e.target.getBoundingClientRect()
   if(r.top<12||r.bottom>innerHeight-12)e.target.scrollIntoView({block:'center',behavior:'instant'})
 }
})
function translate(){
 for(const el of all('[data-i]'))el.textContent=w(el.dataset.i)
 for(const el of all('.langs')){
  const toggle=el.firstElementChild
  toggle.querySelector('span').textContent=lang().toUpperCase()
  toggle.setAttribute('aria-label',w('language')+' · '+lang().toUpperCase())
  for(const b of el.lastElementChild.children)b.setAttribute('aria-pressed',b.lang===lang())
 }
 $('#burger').setAttribute('aria-label',w('menu'));$('#stop').setAttribute('aria-label',w('close'))
 $('#mark').dataset.word=w('demo')
 $('.rail .center span').textContent=active?w(project()):w('project')
 if(active)$('#cover span').textContent=w(project())
 document.title=(active?w(project())+' · '+w('demo')+' — Centaur Studios':'Centaur Studios — '+w('title'))
 if(frame&&frame.dataset.lang!==lang()){
  frame.dataset.lang=lang();frame.title=w(project())+' · '+w('demo')
  frame.contentWindow.location.replace(experience())
 }
}
addEventListener('studio-language',translate);translate()
function transitionTo(enter,source){
 if(active===enter)return
 active=enter
 const seq=++transition
 const duration=reduced()?0:enter?800:480
 const rect=source?.getBoundingClientRect()
 const box=rect?'inset('+[rect.top,innerWidth-rect.right,innerHeight-rect.bottom,rect.left].map(x=>Math.max(0,x)+'px').join(' ')+' round 12px)':'inset(0 0 0 0)'
 const full='inset(0 0 0 0 round 0px)'
 cover.getAnimations().forEach(a=>a.cancel())
 cover.hidden=false
 if(enter){
   opener=source
   const city=project()==='vape'
   viewer.classList.toggle('neon',city)
   cover.classList.toggle('neon',city)
   const clay=project()==='clay'
   cover.classList.toggle('clay',clay)
   $('#cover img').src=clay?pottery+'experience/thumb.webp':city?night+'experience/ronin-sm.webp':'/studio/v0-sm.webp'
   home.inert=true
   viewer.hidden=false
   frame=document.createElement('iframe')
   frame.setAttribute('allow','clipboard-write')
   frame.src=experience()
   frame.dataset.lang=lang();frame.title=w(project())+' · '+w('demo')
   $('.window').append(frame)
   viewer.style.visibility='hidden'
 }else{
   frame?.remove();frame=null;viewer.hidden=true;home.inert=false
 }
 translate()
 const go=cover.animate(enter?[{clipPath:box},{clipPath:full}]:[{opacity:1},{opacity:0}],{duration,easing:'cubic-bezier(.76,0,.19,1)',fill:'forwards'})
 go.onfinish=()=>{
   if(transition!==seq)return
   if(enter){viewer.style.visibility='visible';if(project()==='vape')frame.contentWindow.postMessage('studio-enter',location.origin);if(source)$('#back').focus({preventScroll:true})
     const fade=cover.animate([{opacity:1},{opacity:0}],{duration:duration*.6,fill:'forwards'})
     fade.onfinish=()=>{if(transition===seq)cover.hidden=true}
   }else{cover.hidden=true;opener?.focus({preventScroll:true})}
 }
}
for(const el of all('.open'))el.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 history.pushState({fromStudio:true},'',el.pathname+location.search)
 transitionTo(true,el)
}
$('#back').onclick=e=>{
 e.preventDefault()
 if(history.state?.fromStudio){history.back();return}
 const section=project()==='clay'?'#oborot':project()==='vape'?'#kostroma':'#work'; history.replaceState(null,'','/'+location.search+section)
 transitionTo(false)
 $(section).scrollIntoView({behavior:'instant'})
}
const inDemo=()=>[here,night,pottery].includes(route())
addEventListener('popstate',()=>transitionTo(inDemo()))
if(inDemo())transitionTo(true)
$('#copy').onclick=async()=>{
 const email=$('.email').textContent.trim()
 try{await navigator.clipboard.writeText(email);$('#copy').textContent=w('copied');setTimeout(()=>$('#copy').textContent=w('copy'),2000)}
 catch{const range=document.createRange();range.selectNodeContents($('.email'));const s=getSelection();s.removeAllRanges();s.addRange(range)}
}
const scenes=[['v9','place'],['v1','entrance'],['v5','seat'],['v8','invite'],['v0','project']]
let pos=-1,elapsed=0,stamp=0,paused=true,raf
function tick(now){
 const t=elapsed+(paused?0:Math.max(now-stamp,0))
 if(t>=scenes.length*3600){reel.close();return}
 const n=Math.floor(t/3600)
 if(n!==pos){
  pos=n
  all('.reelstage img').forEach((im,k)=>im.classList.toggle('live',k===pos))
  $('#line').textContent=w(scenes[n][1])
  if(!reduced())$('#line').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:720})
 }
 $('.track i').style.transform='scaleX('+t/(3600*scenes.length)+')'
 if(!paused)raf=requestAnimationFrame(tick)
}
function playback(next){
 const now=performance.now();cancelAnimationFrame(raf)
 if(!paused)elapsed+=now-stamp
 paused=next;stamp=now;$('#pause').textContent=paused?'▷':'Ⅱ';$('#pause').setAttribute('aria-label',w(paused?'play':'pause'))
 all('.reelstage img').forEach(im=>im.style.animationPlayState=paused?'paused':'running')
 tick(now)
}
$('#watch').onclick=()=>{
 if(!$('.reelstage').children.length)scenes.forEach(([file])=>{const img=new Image();img.src=path+file+'.webp';img.alt='';$('.reelstage').append(img)})
 pos=-1;elapsed=0;paused=true;reel.showModal();playback(false)
}
$('#stop').onclick=()=>reel.close();$('#pause').onclick=()=>playback(!paused)
reel.onclose=()=>{cancelAnimationFrame(raf);paused=true}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&reel.open)playback(true)})
import('./assets/moments/pinned-chapters/moment.js').then(({default:mount})=>mount($('#work'),{},{
 reduced,scrub(root,draw){let id;function refresh(){cancelAnimationFrame(id);id=requestAnimationFrame(()=>{const r=root.getBoundingClientRect();draw(Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-innerHeight))))})}
 addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);refresh()
 return {destroy(){removeEventListener('scroll',refresh);removeEventListener('resize',refresh);cancelAnimationFrame(id)}}}
}))
})()
