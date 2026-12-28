const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const lang=new URLSearchParams(location.search).get('lang')
const i=['ru','tr','en'].indexOf(lang)
document.documentElement.lang=i<0?'ru':lang
const t=(ru,tr,en)=>[ru,tr,en][Math.max(0,i)]
const copy={
 brand:t('Оборот','Oborot','Oborot'),name:t('Мастерская «Оборот»','Oborot Atölyesi','Oborot Studio'),
 classes:t('Мастер-классы','Atölyeler','Workshops'),design:t('Виртуальный круг','Sanal torna','Virtual wheel'),about:t('О студии','Hakkımızda','The studio'),
 book:t('Записаться','Yer ayır','Book a class'),label:t('Гончарная студия · Кострома','Seramik atölyesi · Kostroma','Pottery studio · Kostroma'),
 kostroma:t('Выберите занятие','Dersini seç','Choose a class'),explore:t('Выбрать мастер-класс','Atölyeleri keşfet','Explore workshops'),
 seal:t('СЛЕПИТЕ СВОЮ ВАЗУ  ✳  СЛЕПИТЕ СВОЮ ВАЗУ  ✳  ','VAZONA ŞEKİL VER  ✳  VAZONA ŞEKİL VER  ✳  ','SHAPE YOUR VASE  ✳  SHAPE YOUR VASE  ✳  '),
 form:t('Своя ваза','Kendi vazon','Your own vase'),tip:t('Меняйте пропорции, подберите глазурь и сохраните эскиз. Его можно показать мастеру на занятии.','Oranları ayarla, sır rengini seç ve taslağını kaydet. Derste ustaya gösterebilirsin.','Adjust the proportions, pick a glaze and save your sketch to show your teacher in class.'),
 neck:t('Горлышко','Ağız','Rim'),body:t('Ширина','Genişlik','Width'),height:t('Высота','Yükseklik','Height'),reset:t('Сбросить','Sıfırla','Reset'),save:t('Сохранить эскиз','Taslağı indir','Save sketch'),
 story:t('В нашей мастерской в Костроме за круг садятся по одному или вдвоём. В группе до шести человек, поэтому мастер успевает помочь каждому — от первого комка глины до последнего мазка.','Kostroma’daki atölyemizde tornanın başına tek başına ya da bir arkadaşınla geçebilirsin. Gruplar en fazla altı kişilik. Ustan ilk avuç çamurdan son fırça darbesine kadar yanında.','Come on your own or bring someone along to our Kostroma studio. With just six places per class, your teacher has time for everyone, from the first handful of clay to the final brushstroke.'),
 q1:t('Можно без опыта?','Deneyim gerekiyor mu?','Can I join as a beginner?'),a1:t('Да. Мастер покажет, как подготовить глину, удержать её в центре круга и вытянуть стенки.','İlk kez deneyebilirsin. Ustan çamuru hazırlamayı, ortalamayı ve yükseltmeyi adım adım gösterecek.','Yes. Your teacher will show you how to prepare the clay, centre it on the wheel and pull up the walls.'),
 q2:t('Что входит в стоимость?','Fiyata neler dahil?','What’s included?'),a2:t('Глина или заготовка для росписи, инструменты, фартук, глазурь и обжиг.','Çamur ya da boyanacak parça, aletler, önlük, sır ve fırınlama.','Clay or a piece to paint, tools, an apron, glaze and firing.'),
 q3:t('Когда забрать работу?','Eserimi ne zaman alabilirim?','When can I collect my piece?'),a3:t('На сушку и обжиг уйдёт около трёх недель. Забрать изделие можно в мастерской.','Kuruma ve fırınlama yaklaşık üç hafta sürer. Sonrasında eserini atölyeden alabilirsin.','Allow about three weeks for drying and firing. You can then pick up your piece at the studio.'),
 demo:t('Демо Centaur Studios. Студия вымышленная, заявки не отправляются.','Centaur Studios demosu. Atölye kurgusaldır, rezervasyon gönderilmez.','A Centaur Studios demo. The studio is fictional and no bookings are sent.'),
 up:t('Наверх','Yukarı','Top'),workshop:t('Мастер-класс','Atölye','Workshop'),people:t('Гостей','Katılımcı','Guests'),day:t('Дата','Tarih','Date'),time:t('Время · Кострома','Saat · Kostroma','Time · Kostroma'),total:t('Итого','Toplam','Total'),
 confirm:t('Посмотреть запись','Özeti gör','Preview booking'),edit:t('Изменить','Düzenle','Edit booking')
}
const workshops=[
 {img:'hands',name:t('Гончарный круг','Çömlek tornası','Wheel throwing'),title:[t('Всё в ваших','Kil senin','In your'),t('руках','ellerinde','hands')],desc:t('Из комка глины — в чашку или вазу. Сядьте за круг и сделайте свою первую работу вместе с мастером.','Bir avuç çamura şekil ver. Ustayla birlikte tornada ilk fincanını ya da vazonu yap.','Turn a handful of clay into a cup or vase. Take your first spin at the wheel with a potter by your side.'),duration:120,price:2600},
 {img:'date',name:t('Свидание за кругом','İki kişilik torna','Clay for two'),title:[t('Время для','İkinize','Time for'),t('двоих','özel','two')],desc:t('Два круга рядом, два фартука и вечер наедине. Сделайте друг для друга пару пиал под руководством мастера.','Yan yana iki torna ve size özel bir ders. Ustanın rehberliğinde birbiriniz için birer kâse yapın.','Two wheels side by side and a private lesson. Make a pair of bowls for each other with a little guidance from your teacher.'),duration:120,price:5400},
 {img:'paint',name:t('Роспись керамики','Seramik boyama','Ceramic painting'),title:[t('Штрих за','Fırça','Stroke by'),t('штрихом','izleri','stroke')],desc:t('Выберите готовую тарелку или кружку и распишите её кистью. После обжига рисунок останется под прозрачной глазурью.','Bir tabak ya da kupa seç, desenini fırçayla işle. Şeffaf sırın altındaki renkler fırında ortaya çıksın.','Pick a plate or mug and paint your own pattern. We’ll finish it with a coat of clear glaze and fire it in the kiln.'),duration:90,price:1900}
]
all('[data-t]').forEach(el=>el.textContent=copy[el.dataset.t])
document.title=copy.brand+' · '+copy.label
const money=n=>n.toLocaleString('ru-RU')+' ₽'
const per=k=>k===1?t('за двоих','iki kişi','per pair'):t('за человека','kişi başı','per person')
$('#list').innerHTML=workshops.map((item,k)=>`<article><button data-book="${k}"><div class="frame"><img loading="lazy" src="${item.img}.webp?v=2" alt=""><span>0${k+1}</span></div>
<h3>${item.name}<svg><use href="#arrow"/></svg></h3></button>
<p class="meta">${item.duration} ${t('мин','dk','min')} · ${money(item.price)} ${per(k)}</p><p class="desc">${item.desc}</p>
<button class="line" data-book="${k}">${copy.book} ↗</button></article>`).join('')
let current=0
function show(step){
 current=(current+step+3)%3
 const item=workshops[current]
 $('h1 span').textContent=item.title[0]
 $('h1 em').textContent=item.title[1]
 $('#scene p').textContent=item.desc
 $('#number').textContent='0'+(current+1)
 $('.meter').style.setProperty('--pos',current*100+'%')
 all('.photos img').forEach((el,k)=>el.classList.toggle('live',current===k))
 if(step && !matchMedia('(prefers-reduced-motion:reduce)').matches)$('#scene').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:540})
}
show(0)
$('#prev').ariaLabel=t('Назад','Önceki','Previous')
$('#next').ariaLabel=t('Далее','Sonraki','Next')
$('#prev').onclick=()=>show(-1)
$('#next').onclick=()=>show(1)
$('#menu').ariaLabel=t('Меню','Menü','Menu')
function menu(open){
 $('header').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
}
document.addEventListener('click',event=>menu(!!event.target.closest('#menu')&&!$('header').classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const modal=$('dialog'),type=$('#type'),people=$('#people'),day=$('#day')
$('#close').ariaLabel=t('Закрыть','Kapat','Close')
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{
 const b=modal.getBoundingClientRect()
 if(e.target===modal&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))modal.close()
}
// Keep navigation within the demo from adding entries to the portfolio history.
all('a[href^="#"]').forEach(link=>link.onclick=e=>{
 e.preventDefault()
 const target=$(link.hash)
 target.tabIndex=-1
 target.focus({preventScroll:true})
 target.scrollIntoView()
})
workshops.forEach((item,k)=>type.add(new Option(item.name,k)))
const local=new Date(Date.now()+3*3600000)
for(let d=1;d<=21;d++){
 const date=new Date(Date.UTC(local.getUTCFullYear(),local.getUTCMonth(),local.getUTCDate()+d))
 day.add(new Option(date.toLocaleDateString(document.documentElement.lang,{timeZone:'UTC',weekday:'short',day:'numeric',month:'long'}),d))
}
function total(){
 $('.total strong').textContent=money(workshops[type.value].price*(type.value==='1'?1:Number(people.value)))
}
function slots(){
 const hours=[['11:00','14:00','17:00'],['16:00','19:00'],['10:30','13:30','16:30']][type.value]
 $('.slots').innerHTML=hours.map((hour,n)=>`<label><input type="radio" name="hour" value="${hour}" ${n?'':'checked'}><span>${hour}</span></label>`).join('')
}
function change(){
 const pair=type.value==='1'
 $('#rate').textContent=money(workshops[type.value].price)+' '+per(Number(type.value))
 people.replaceChildren()
 for(let n=pair?2:1;n<=(pair?2:6);n++)people.add(new Option(n,n))
 people.disabled=pair
 slots();total()
}
type.onchange=change
people.onchange=total
function summary(done){
 $('form').hidden=done
 $('#result').hidden=!done
 $('dialog h2').textContent=done?t('Ваша встреча','Ders özeti','Your visit'):copy.book
 modal.scrollTop=0
}
all('[data-book]').forEach(button=>button.onclick=()=>{
 type.value=button.dataset.book||String(current)
 day.selectedIndex=0
 change();summary(false);modal.showModal()
})
$('form').onsubmit=e=>{
 e.preventDefault()
 $('#result p').textContent=[workshops[type.value].name,day.selectedOptions[0].text+' · '+$('input[name=hour]:checked').value+' (UTC+3)',copy.people+': '+people.value,copy.total+': '+$('.total strong').textContent].join('\n')
 summary(true);$('#result button').focus()
}
$('#result button').onclick=()=>{summary(false);type.focus()}
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches) target.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:750,easing:'cubic-bezier(.17,.8,.2,1)'})
  observer.unobserve(target)
 }
}),{threshold:.08})
all('article,.panel,#about>div,#about img').forEach(el=>observer.observe(el))
