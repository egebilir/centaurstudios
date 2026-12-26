// Browser-only demo. No server or credentials.
window.mountShopPanel=function({lang,t,s,slot,readReviews,apply,visit,setMode}){
 const translations={
 admin:['Управление','Yönetim','Admin'],panel:['Панель управления','Yönetim paneli','Admin panel'],preview:['На витрину','Vitrini gör','View store'],
 products:['Товары','Ürünler','Products'],groups:['Категории','Kategoriler','Categories'],hours:['График','Çalışma saatleri','Opening hours'],reviews:['Отзывы','Yorumlar','Reviews'],
 local:['Изменения видны только в этом браузере.','Değişiklikler yalnızca bu tarayıcıda görünür.','Changes are visible only in this browser.'],
 reset:['Сбросить демо','Demoyu sıfırla','Reset demo'],askReset:['Восстановить демо?','Demoyu sıfırlayalım mı?','Restore the demo?'],
 resetNote:['Настройки, товары и видимость отзывов вернутся к исходным. Ваши отзывы сохранятся.','Katalog, saatler ve yorum görünürlüğü ilk hâline döner. Yazdığınız yorumlar korunur.','Restore the catalogue, hours and review visibility. Reviews you wrote will be kept.'],
 new:['Добавить товар','Ürün ekle','Add product'],edit:['Изменить товар','Ürünü düzenle','Edit product'],save:['Сохранить','Kaydet','Save changes'],cancel:['Отмена','Vazgeç','Cancel'],saved:['Сохранено в браузере','Tarayıcıya kaydedildi','Saved in this browser'],
 failed:['Нет доступа к хранилищу или оно заполнено.','Tarayıcı depolama alanı kapalı veya dolu.','Browser storage is disabled or full.'],
 category:['Категория','Kategori','Category'],price:['Цена','Fiyat','Price'],item:['Товар','Ürün','Product'],visibility:['Видимость','Görünürlük','Visibility'],active:['На витрине','Vitrinde','Visible'],off:['Скрыто','Gizli','Hidden'],filter:['Все категории','Tüm kategoriler','All categories'],
 all:['Все товары','Tüm ürünler','All products'],search:['Найти товар','Ürün ara','Search products'],empty:['Ничего не найдено','Sonuç bulunamadı','No results'],
 field:['Название','Ad','Name'],photo:['Изображение','Görsel','Image'],upload:['Загрузить фото','Fotoğraf yükle','Upload photo'],limit:['JPG, PNG, WebP · до 500 КБ','JPG, PNG, WebP · en fazla 500 KB','JPG, PNG, WebP · max 500 KB'],invalid:['Проверьте изображение','Görseli kontrol edin','Check your image'],
 remove:['Удалить товар?','Ürün silinsin mi?','Delete product?'],show:['Показать на витрине','Vitrinde göster','Show on storefront'],hide:['Скрыть','Gizle','Hide'],restore:['Показать','Göster','Show'],rename:['Изменить категорию','Kategoriyi düzenle','Edit category'],
 groupTip:['Скрытая категория убирает с витрины все её товары.','Gizlenen kategorinin ürünleri vitrinden kalkar.','Hiding a category hides its products from the storefront.'],
 hiddenGroup:['Категория скрыта','Kategori gizli','Category hidden'],count:['Товаров','Ürün sayısı','Products'],clock:['Местное время Костромы','Kostroma yerel saati','Kostroma local time'],open:['Открыто','Açık','Open'],closed:['Выходной','Kapalı','Closed'],from:['Открытие','Açılış','Opens'],to:['Закрытие','Kapanış','Closes'],invalidTime:['Закрытие должно быть позже открытия.','Kapanış saati açılıştan sonra olmalı.','Closing time must be after opening time.'],
 day:['День','Gün','Day'],comments:['Управляйте видимостью отзывов на витрине.','Vitrinde hangi yorumların görüneceğini seçin.','Choose which reviews appear on the storefront.'],noName:['Введите название','Bir ad girin','Enter a name'],action:['Изменить','Düzenle','Edit'],
 title:['Магазин','Mağaza','Store'],close:['Закрыть','Kapat','Close'],unsaved:['Отменить изменения?','Değişiklikler silinsin mi?','Discard changes?'],uploadWait:['Подождите…','Bekleyin…','Please wait…']
 }
 const l=Object.fromEntries(Object.entries(translations).map(([k,v])=>[k,v[slot]]))
 const $=sel=>document.querySelector(sel)
 const txt=(tag,cls,content)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(content!=null)a.textContent=content;return a}
 const elem=(tag,cls,...kids)=>{const a=txt(tag,cls);a.append(...kids);return a}
 const box=(cls,...kids)=>elem('div',cls,...kids)
 const symbols={
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  products:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10m-5-17 9 5',
  groups:'M3 6h7l2 2h9v12H3zM3 6V4h7l2 2h7v2',
  reviews:'M4 3h16v13H10l-6 5zM8 8h8M8 12h5',
  hours:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
  preview:'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
  reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',close:'M5 5l14 14M19 5 5 19',plus:'M4 12h16M12 4v16',
  edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  tick:'M4 12l5 5L20 6',upload:'M12 16V3M6 9l6-6 6 6M3 15v6h18v-6',lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3'
 }
 function icon(k){
  const el=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(el.namespaceURI,'path')
  el.setAttribute('viewBox','0 0 24 24');el.setAttribute('aria-hidden','true');p.setAttribute('d',symbols[k]);el.append(p);return el
 }
 function btn(title,cls,handler,symbol,only=false){
  const a=txt('button',cls);a.type='button';a.onclick=handler
  if(symbol)a.append(icon(symbol))
  if(only){a.title=title;a.setAttribute('aria-label',title)}else a.append(txt('span','',title))
  return a
 }
 const keys=['devices','liquids','tobacco','misc']
 const original={
  items:s.catalogue.flatMap((rows,group)=>rows.map(row=>({row,group,visible:true}))),
  schedule:s.schedule,groups:keys.map(()=>({names:['','',''],visible:true})),muted:[]
 }
 const key='centaur.kostroma.management.1'
 let state=structuredClone(original)
 function load(){
  try{
   const stored=JSON.parse(localStorage.getItem(key))
   if(stored&&Array.isArray(stored.items)&&stored.groups?.length===4&&stored.schedule?.length===7&&Array.isArray(stored.muted))state=stored
   else state=structuredClone(original)
  }catch{}
 }
 load()
 const baseNames=keys.map(k=>t[k])
 const groupName=i=>state.groups[i].names[slot]||baseNames[i]
 const publicData=()=>apply(state,keys.map((_,i)=>groupName(i)))
 const visible=item=>item.visible&&state.groups[item.group].visible
 const views=['products','groups','hours','reviews']
 let tab=0,search='',filter=-1,mode=0,noticeTimer
 const panel=txt('div','ops');panel.hidden=true;panel.id='ops';document.body.append(panel)
 const notice=txt('div','ops-toast');notice.setAttribute('role','status')
 const dialog=txt('dialog','ops-dialog')
 panel.append(dialog,notice)
 const body=txt('div','ops-body')
 const columns=txt('div','ops-columns')
 const menu=txt('div','ops-menu')
 const title=txt('h1','ops-title')
 const subtitle=txt('p','ops-note')
 const tools=box('ops-tools')
 const overline=box('ops-crumb',txt('span','',l.title),txt('span','','/'),txt('b','',s.brand))
 const content=box('ops-main',box('ops-heading',box('',overline,title,subtitle),tools),body)
 const mark=elem('div','ops-brand',$('.logo svg')?.cloneNode(true)||txt('b','','VS'),box('',txt('b','',s.brand),txt('small','',t.city)))
 const reset=btn(l.reset,'ops-reset',()=>confirmAction(l.askReset,l.resetNote,l.reset,()=>{
   if(commit(structuredClone(original))){filter=-1;search='';mode=0;tab=0;render()}
 }),'reset')
 const side=box('ops-side',mark,menu,box('ops-bottom',reset,box('ops-local',icon('lock'),txt('span','',l.local))))
 function preview(){
   if(dialog.open)return
   setParam(false)
   panel.hidden=true;setMode(false)
   visit([1,1,3,4][tab])
   scrollTo(0,0)
 }
 const showStore=btn(l.preview,'ops-preview',preview,'preview')
 const bar=box('ops-bar',box('ops-label',txt('b','',l.panel),txt('span','',t.demo)),showStore)
 columns.append(side,box('ops-work',bar,content))
 panel.prepend(columns)
 const launch=btn(l.admin,'ops-launch',()=>open(),'grid');launch.id='open-admin'
 $('.utilities').prepend(launch)
 for(const [el,label] of [[launch,l.admin],[reset,l.reset],[showStore,l.preview]]){el.title=label;el.setAttribute('aria-label',label)}
 const tabs=views.map((v,i)=>{
  const button=btn(l[v],'ops-tab',()=>{if(tab===i)return;tab=i;render();scrollTo(0,0)},v);menu.append(button);return button
 })
 function setParam(value){
  try{
   const target=window.parent, url=new URL(target.location.href)
   if(value)url.searchParams.set('admin','1');else url.searchParams.delete('admin')
   target.history.replaceState(target.history.state,'',url.href)
  }catch{}
 }
 function open(){
   load();publicData();setParam(true);setMode(true);panel.hidden=false;scrollTo(0,0);render()
   if(document.activeElement===launch)showStore.focus({preventScroll:true})
 }
 function toast(msg){
  notice.textContent=msg;notice.classList.add('on');clearTimeout(noticeTimer)
  noticeTimer=setTimeout(()=>notice.classList.remove('on'),2500)
 }
 function commit(next){
  try{localStorage.setItem(key,JSON.stringify(next))}
  catch{
   if(dialog.open)dialog.querySelector('.ops-error').textContent=l.failed;else toast(l.failed)
   return false
  }
  state=next;publicData()
  if(dialog.open)dialog.close()
  toast(l.saved);return true
 }
 function toggle(name,on,change){
  const b=btn(name,'ops-toggle',change)
  b.setAttribute('role','switch');b.setAttribute('aria-label',name);b.setAttribute('aria-checked',on);b.title=name
  return b
 }
 function modal(label,action,run){
  const form=txt('form','ops-form'),area=txt('div','ops-fields'),error=txt('div','ops-error')
  error.setAttribute('role','alert')
  const save=btn(action,'ops-primary',null);save.type='submit'
  const cancel=btn(l.cancel,'ops-secondary',()=>dialog.close())
  const foot=box('ops-foot',cancel,save)
  const heading=txt('h2','',label);heading.id='ops-edit-title'
  form.append(box('ops-dialogtop',heading,btn(l.close,'ops-icon',()=>dialog.close(),'close',true)),area,error,foot)
  form.onsubmit=e=>{e.preventDefault();run(error)}
  dialog.setAttribute('aria-labelledby',heading.id);dialog.replaceChildren(form)
  return {area,foot,save,error}
 }
 function confirmAction(label,detail,action,run){
  const was=dialog.open
  const {area}=modal(label,action,run)
  area.append(txt('p','',detail))
  if(!was)dialog.showModal()
 }
 function field(title,el){return elem('label','ops-field',txt('span','',title),el)}
 function input(value='',type='text'){
  const el=txt('input');el.type=type;el.value=value;el.autocomplete='off';el.maxLength=55;return el
 }
 function choice(entries,value){
  const el=txt('select');for(const [id,label] of entries)el.add(new Option(label,id))
  el.value=value;return el
 }
 function groupOptions(){return keys.map((_,i)=>[i,groupName(i)])}
 function picture(group,column,image){
  const im=txt('span','stock-image sheet'+group)
  im.style.backgroundPosition=column*50+'% '+(group%2)*100+'%'
  if(image)im.style.background='center / contain no-repeat url("'+image+'")'
  return im
 }
 function nameFields(names){
  const order=[slot,...[0,1,2].filter(i=>i!==slot)]
  const fields=names.map(n=>input(n))
  fields[slot].required=true
  fields[slot].autofocus=true
  const group=box('ops-names',...order.map(i=>field(l.field+' · '+['RU','TR','EN'][i],fields[i])))
  return [group,fields]
 }
 function edit(item){
  const isNew=!item,idx=state.items.indexOf(item)
  const draft=item?structuredClone(item):{group:filter<0?0:filter,visible:true,row:['','','',0,0]}
  const [names,inputs]=nameFields(draft.row.slice(0,3))
  const price=input(isNew?'':draft.row[3],'number')
  price.min='1';price.max='9999999';price.step='1';price.required=true
  const category=choice(groupOptions(),draft.group)
  const images=box('ops-choices')
  function drawPhotos(){
   images.replaceChildren()
   for(let i=0;i<3;i++){
    const b=btn(l.photo+' '+(i+1),'ops-pick',()=>{draft.row[4]=i;delete draft.row[5];drawPhotos()},null,true)
    b.setAttribute('aria-pressed',!draft.row[5]&&draft.row[4]===i)
    b.append(picture(draft.group,i));images.append(b)
   }
   if(draft.row[5])images.append(box('ops-pick selected',picture(0,0,draft.row[5])))
  }
  category.onchange=()=>{draft.group=+category.value;draft.row[4]=0;drawPhotos()}
  drawPhotos()
  const {area,foot,save,error}=modal(isNew?l.new:l.edit,l.save,err=>{
   const fallback=inputs[slot].value.trim()
   if(!fallback){err.textContent=l.noName;return}
   for(const [i,n] of inputs.entries())draft.row[i]=n.value.trim()||fallback
   draft.row[3]=Number(price.value)
   const next=structuredClone(state)
   if(isNew)next.items.unshift(draft);else next.items[idx]=draft
   if(commit(next)){search='';mode=0;filter=-1;render()}
  })
  const file=input('','file');file.accept='image/png,image/webp,image/jpeg';file.hidden=true
  const upload=btn(l.upload,'ops-secondary',()=>file.click(),'upload')
  file.onchange=async()=>{
    const blob=file.files[0];if(!blob)return
    if(blob.size>500000||!['image/png','image/webp','image/jpeg'].includes(blob.type)){error.textContent=l.limit;return}
    const reader=new FileReader()
    save.disabled=true
    reader.onload=async()=>{
     try{const img=new Image();img.src=reader.result;await img.decode();draft.row[5]=reader.result;error.textContent='';drawPhotos()}
     catch{error.textContent=l.invalid}finally{save.disabled=false}
    }
    reader.onerror=()=>{error.textContent=l.invalid;save.disabled=false}
    reader.readAsDataURL(blob)
  }
  const visibleSwitch=toggle(l.show,draft.visible,()=>{draft.visible=!draft.visible;visibleSwitch.setAttribute('aria-checked',draft.visible)})
  area.append(names,box('ops-pair',field(l.category,category),field(l.price+' · ₽',price)),txt('strong','',l.photo),images,box('ops-file',file,upload,txt('small','',l.limit)),box('ops-visible',txt('b','',l.show),visibleSwitch))
  if(!isNew)foot.prepend(btn(t.remove,'ops-delete',()=>confirmAction(l.remove,draft.row[slot],t.remove,()=>{
    const next=structuredClone(state);next.items.splice(idx,1)
    if(commit(next))render()
  })))
  dialog.showModal()
 }
 function categoryEdit(index){
  const names=[...state.groups[index].names];names[slot]=groupName(index)
  const [group,fields]=nameFields(names)
  const {area}=modal(l.rename,l.save,err=>{
   if(!fields[slot].value.trim()){err.textContent=l.noName;return}
   const next=structuredClone(state);next.groups[index].names=fields.map(f=>f.value.trim())
   if(commit(next))render()
  })
  fields.forEach(f=>f.maxLength=22);area.append(group);dialog.showModal()
 }
 function categoryPage(){
  subtitle.textContent=l.groupTip
  const grid=box('ops-group-list')
  state.groups.forEach((g,i)=>{
   const count=state.items.filter(it=>it.group===i).length
   const control=toggle(groupName(i),g.visible,()=>{
    const next=structuredClone(state);next.groups[i].visible=!g.visible
    if(commit(next))render()
   })
   grid.append(box('ops-grouprow',picture(i,1),box('',txt('strong','',groupName(i)),txt('small','',l.count+' · '+count)),control,btn(l.action,'ops-icon',()=>categoryEdit(i),'edit',true)))
  })
  body.append(grid)
 }
 function inventoryPage(){
  subtitle.textContent=l.local
  tools.append(btn(l.new,'ops-primary',()=>edit(null),'plus'))
  const find=input(search,'search');find.placeholder=l.search;find.setAttribute('aria-label',l.search)
  const cats=choice([[-1,l.filter],...groupOptions()],filter)
  cats.setAttribute('aria-label',l.category)
  const statuses=box('ops-filters'),table=box('ops-table')
  const foot=box('ops-paging')
  const label=box('ops-tablehead',txt('span','',l.item),txt('span','',l.category),txt('span','',l.price),txt('span','',l.visibility))
  body.append(statuses,box('ops-controls',elem('label','ops-search',icon('search'),find),cats),label,table,foot)
  let page=1
  const draw=()=>{
   const n=state.items.filter(visible).length
   statuses.replaceChildren(...[l.all,l.active,l.off].map((k,i)=>{
    const button=btn(k,'',()=>{mode=i;page=1;draw()})
    button.append(txt('small','',[state.items.length,n,state.items.length-n][i]))
    button.setAttribute('aria-pressed',i===mode);return button
   }))
   const result=state.items.filter(item=>(filter===-1||item.group===filter)&&(!mode||visible(item)===(mode===1))&&item.row.slice(0,3).join(' ').toLocaleLowerCase(lang).includes(search.trim().toLocaleLowerCase(lang)))
   const max=Math.max(1,Math.ceil(result.length/10))
   page=Math.min(max,page)
   table.replaceChildren()
   for(const item of result.slice((page-1)*10,page*10)){
    const name=item.row[slot],g=item.group
    const switcher=toggle(name,item.visible,()=>{
     const next=structuredClone(state);next.items[state.items.indexOf(item)].visible=!item.visible
     if(commit(next))draw()
    })
    switcher.disabled=!state.groups[g].visible
    const label=txt('small','',switcher.disabled?l.hiddenGroup:visible(item)?l.active:l.off)
    const details=btn(name,'ops-product',()=>edit(item));details.prepend(picture(g,item.row[4],item.row[5]))
    const price=txt('b','ops-price',new Intl.NumberFormat(lang,{useGrouping:true}).format(item.row[3])+' ₽')
    table.append(box('ops-row',details,txt('span','ops-group',groupName(g)),price,box('ops-status',switcher,label),btn(l.action+' · '+name,'ops-icon',()=>edit(item),'edit',true)))
   }
   if(!result.length)table.append(txt('p','ops-empty',l.empty))
   foot.replaceChildren()
   if(max>1){
    const nav=dir=>{page+=dir;draw();scrollTo(0,0)}
    const left=btn('←','ops-icon',()=>nav(-1)),right=btn('→','ops-icon',()=>nav(1))
    left.disabled=page===1;right.disabled=page===max
    left.setAttribute('aria-label',t.prevPage);right.setAttribute('aria-label',t.nextPage)
    foot.append(left,txt('span','',page+' / '+max),right)
   }
  }
  find.oninput=()=>{search=find.value;page=1;draw()}
  cats.onchange=()=>{filter=+cats.value;page=1;draw()}
  draw()
 }
 function hoursPage(){
  subtitle.textContent=l.clock
  const schedule=box('ops-schedule'),error=txt('p','ops-error')
  error.setAttribute('role','alert')
  const rows=state.schedule.map((times,i)=>{
   const name=new Date(2024,0,i+1).toLocaleDateString(lang,{weekday:'long'})
   const status=txt('span',''),start=input(times?.[0]||'10:00','time'),end=input(times?.[1]||'21:00','time')
   start.setAttribute('aria-label',name+' '+l.from);end.setAttribute('aria-label',name+' '+l.to)
   let enabled=!!times
   const control=toggle(name,enabled,()=>{enabled=!enabled;sync()})
   function sync(){
    status.textContent=enabled?l.open:l.closed;control.setAttribute('aria-checked',enabled);start.disabled=end.disabled=!enabled
   }
   sync()
   schedule.append(box('ops-day',txt('strong','',name),box('ops-day-state',control,status),box('ops-times',start,txt('span','','–'),end)))
   return {name,start,end}
  })
  const save=btn(l.save,'ops-primary',()=>{
   const next=structuredClone(state)
   for(const [i,{name,start,end}] of rows.entries()){
    if(!start.disabled&&(!start.value||!end.value||start.value>=end.value)){error.textContent=name+' · '+l.invalidTime;end.focus();return}
    next.schedule[i]=start.disabled?null:[start.value,end.value]
   }
   if(commit(next))error.textContent=''
  },'tick')
  body.append(schedule,error,box('ops-hours-save',save))
 }
 function reviewsPage(){
  subtitle.textContent=l.comments
  const list=box('ops-review-list')
  for(const item of readReviews()){
   const muted=state.muted.includes(item.id)
   const action=btn(muted?l.restore:l.hide,'ops-secondary',()=>{
    const next=structuredClone(state)
    next.muted=muted?state.muted.filter(x=>x!==item.id):[...state.muted,item.id]
    if(commit(next))render()
   })
   const detail=box('ops-caption',txt('strong','',item.name),txt('small','',item.sample?t.sample:t.mine),txt('small','ops-stars','★'.repeat(item.score)))
   list.append(box('ops-review'+(muted?' muted':''),box('avatar face'+item.face),box('',detail,txt('p','',item.text)),action))
  }
  body.append(list)
 }
 function render(){
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',tab===i))
  title.textContent=l[views[tab]]
  body.replaceChildren();tools.replaceChildren()
  ;[inventoryPage,categoryPage,hoursPage,reviewsPage][tab]()
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)body.animate([{opacity:.3,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'})
 }
 addEventListener('keydown',e=>{if(!panel.hidden&&e.key==='Escape'&&!dialog.open)preview()})
 addEventListener('storage',e=>{if(e.key===key){load();publicData();if(!panel.hidden&&!dialog.open)render()}})
 publicData()
 try{if(new URLSearchParams(parent.location.search).get('admin')==='1')open()}catch{}
}
