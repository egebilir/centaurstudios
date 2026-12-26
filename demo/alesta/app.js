'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], root=$('#root'), dlg=$('#dialog');
const get=k=>{try{return localStorage.getItem('alestaDemo2.'+k)}catch{}},save=(k,v)=>{try{localStorage.setItem('alestaDemo2.'+k,v)}catch{}};
let tr=(new URLSearchParams(location.search).get('lang')||get('lang')||'en')==='tr';
const t=(a,b)=>tr?b:a;
const paths={out:'M4 12h16m-6-6 6 6-6 6',down:'m6 9 6 6 6-6',sales:'M3 19V5m0 14h18M6 14l5-5 3 3 7-8m-5 0h5v5',bookings:'M3 5h18v16H3ZM7 3v4m10-4v4M3 10h18M7 14h3m4 0h3m-10 3h3',reports:'M5 2h10l4 4v16H5ZM14 2v6h5M9 12h6m-6 4h6',manifest:'M3 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm4-3q5 3 0 6m1 4q3 1 3 6',ship:'M3 18l-2-7 11-4 11 4-2 7M5 9V4h14v5M9 4V2h6v2M2 21q3-3 5 0 3-3 5 0 3-3 5 0 3-3 5 0M12 7v9',menu:'M3 6h18M3 12h18M3 18h18',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',columns:'M2 4h20v16H2ZM9 4v16m6-16v16',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',close:'M5 5l14 14M19 5 5 19',back:'M21 12H3m6-6-6 6 6 6',pause:'M8 5v14m8-14v14',play:'M6 4v16l13-8Z',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20Z'};
const ic=k=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
const logo='<img class="logo" src="logo.png" alt="Alesta PMS Central">';
const lang=()=>'<button class="lang" onclick="language()">'+ic('globe')+(tr?'EN':'TR')+'</button>';
function language(){tr=!tr;save('lang',tr?'tr':'en');let url=new URL(location.href);url.searchParams.set('lang',tr?'tr':'en');history.replaceState(null,'',url);render()}
function modal(title,body){dlg.innerHTML='<header><h2>'+title+'</h2><button aria-label="'+t('Close','Kapat')+'" onclick="dlg.close()">'+ic('close')+'</button></header>'+body;dlg.showModal()}
dlg.onclick=e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}}
let motion=!matchMedia('(prefers-reduced-motion: reduce)').matches, clock, step=0;
function flows(){
 const lines=[];
 function route(path,color,idx,ship){
 let pathId='p'+lines.length;
 let parts=[0,1].map((n)=>'<g><circle r="10" fill="'+color+'" opacity=".22"/><circle r="5" fill="'+color+'" stroke="white" stroke-width=".8"/><animateMotion dur="'+(ship?3.4:2.4)+'s" begin="-'+(n*(ship?1.7:1.2)+idx*.24)+'s" repeatCount="indefinite" path="'+path+'"/></g>').join('');
 lines.push('<g class="track s'+ship+'"><path id="'+pathId+'" d="'+path+'" stroke="#003443" opacity=".35" stroke-width="3.8" fill="none"/><path d="'+path+'" stroke="'+color+'" stroke-width="2.4" fill="none"/>'+parts+'</g>')}
 route('M170 485 Q265 440 383 492','#59fff1',0,0);
 route('M383 523 Q270 585 170 528','#56bdff',1,0);route('M383 513 Q270 559 170 512','#ffc362',1,0);
 [[565,213,218],[628,460,380],[490,795,718]].forEach(([x,y,a],i)=>{
 route('M383 496 Q'+(i===2?525:431)+' '+a+' '+x+' '+y,'#59fff1',i,i+1);
 route('M'+x+' '+(y+19)+' Q'+(i===2?400:452)+' '+(a+100)+' 383 507','#ffc766',i+1,i+1);route('M'+x+' '+(y+32)+' Q'+(i===2?354:467)+' '+(a+150)+' 383 515','#56bdff',i+2,i+1)
 });return lines.join('')}
function home(){
 root.innerHTML=`<article id="home"><header>${logo}<small>DEMO</small><span class="space"></span>${lang()}<a class="primary" href="#bookings">${t('Open dashboard','Paneli aç')} ${ic('out')}</a></header>
 <section class="hero"><div class="copy"><h1>${t('Your fleet,','Tüm filonuz,')}<br><em>${t('in one view.','tek ekranda.')}</em></h1>
 <p>${t('Send guest lists to each ship. Follow onboard sales, review reports and receive manifests at headquarters.','Yolcu listelerini gemilere iletin. Gemideki satışları, raporları ve manifestoları genel merkezden takip edin.')}</p>
 <div class="actions"><a href="#bookings" class="primary">${t('Explore demo','Demoyu keşfet')} ${ic('out')}</a><button onclick="how()">${t('How it works','Nasıl çalışır?')} ${ic('down')}</button></div>
 <div class="legend">${[t('Guest lists','Yolcu listesi'),t('Manifests','Manifesto'),t('Sales & reports','Satış ve raporlar')].map((s,i)=>'<span>'+s+'</span>').join('')}</div></div>
 <div class="ocean"><div class="map"><svg id="flow" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${flows()}</svg><span class="hq">${t('Headquarters','Genel merkez')}</span><b class="hub">Central</b>${[1,2,3].map(n=>'<button class="vessel v'+n+'" onclick="ship='+n+';location.hash=\'sales\'" aria-label="'+t('View sales for ship ','Satışları gör, gemi ')+n+'"></button>').join('')}</div>
 <div class="step"><button id="pause" onclick="pauseFlow()"></button><span id="steptext"></span><div class="dots">${[0,1,2,3].map(n=>'<button aria-label="'+(n+1)+'" onclick="phase('+n+')"></button>').join('')}</div></div></div></section>
 <footer>© 2026 AlestaPMS <span>${t('Interactive demo · Simulated data','Etkileşimli demo · Örnek veriler')}</span></footer></article>`;
 $$('.vessel').forEach((el,i)=>{el.onmouseenter=el.onfocus=()=>$$('.track').forEach(r=>r.classList.toggle('dim',!r.classList.contains('s0')&&!r.classList.contains('s'+(i+1))));el.onmouseleave=el.onblur=()=>$$('.track').forEach(r=>r.classList.remove('dim'))});playFlow()}
function steps(){return [t('Office bookings reach Central','Rezervasyonlar Central’a ulaşır'),t('Each ship collects its guest list','Her gemi kendi listesini alır'),t('Ships return check-in manifests','Gemiler manifestoyu gönderir'),t('Sales and reports reach headquarters','Merkez satışları ve raporları izler')]}
function phase(n){step=n;$$('.track').forEach((el,i)=>el.classList.toggle('emphasis',i===0?n===0:i<3?n===(i===1?3:2):n===(i%3+1)));$('#steptext').textContent=steps()[n];$$('.dots button').forEach((b,i)=>b.classList.toggle('active',i===n))}
function playFlow(){clearInterval(clock);phase(step);$('#pause').innerHTML=ic(motion?'pause':'play');$('#pause').ariaLabel=motion?t('Pause','Duraklat'):t('Play','Oynat');if(motion){$('#flow').unpauseAnimations();clock=setInterval(()=>phase((step+1)%4),3750)}else $('#flow').pauseAnimations()}
function pauseFlow(){motion=!motion;playFlow()}
function how(){modal(t('How it works','Nasıl çalışır?'),'<ol>'+steps().map(s=>'<li>'+s+'</li>').join('')+'</ol><div class="actions"><a class="primary" href="#bookings">'+t('Bookings','Rezervasyonlar')+'</a><a href="#sales">'+t('Live sales','Canlı satışlar')+' →</a></div>')}
let ship=1,page='',filter=0,q='',source='',sort=-1,dir=1,selected=-1,scrolls={},rows=[],all=[],dense=Number(get('density'))||32,hidden=JSON.parse(get('hide')||'[]'),wide=false;
function labels(){return {bookings:t('Bookings','Rezervasyonlar'),manifest:t('Ship manifest','Gemi manifestosu'),sales:t('Live sales','Canlı satışlar'),reports:t('Reports','Raporlar')}}
const nameOf=n=>t('Ship ','Gemi ')+String(n).padStart(2,'0');
function nav(){
let l=labels();
root.innerHTML=`<article id="app"><aside><a class="brand" href="#">${logo}</a><nav>${Object.keys(l).map((id,i)=>(i===0?'<h4>'+t('VOYAGE','SEFER')+'</h4>':i===2?'<h4>'+t('HEADQUARTERS','GENEL MERKEZ')+'</h4>':'')+'<a class="'+(page===id?'active':'')+'" href="#'+id+'">'+ic(id)+l[id]+'</a>').join('')}</nav><div class="space"></div><a href="#">${ic('back')}${t('Back to demo','Tanıtıma dön')}</a></aside>
<div class="content"><div class="topbar"><button class="toggle" aria-label="Menu" onclick="$('#app').classList.toggle('toggleSide')">${ic('menu')}</button>${ic('ship')}<select aria-label="${t('Ship','Gemi')}" onchange="ship=+this.value;group=0;reset();render()">${[1,2,3].map(n=>'<option value="'+n+'" '+(n===ship?'selected':'')+'>'+nameOf(n)+'</option>').join('')}</select><span class="date">VYG-04${ship} &nbsp; · &nbsp; 14–21 ${t('Jun','Haz')} 2026</span><span class="space"></span><a class="demo" href="#">DEMO</a>${lang()}</div><div id="view"></div></div></article>`
}
const first='Ada Luis Hanna Sophie Marco Olivia Daniel Emma Noah Isabella Ethan Mia Lucas Chloe James Lina Hiroshi Laura David Elena Nora Maya Oscar Elif Deniz Selin Sofia Mark Alex Lara'.split(' '),last='Collins Martinez Schmidt Dubois Rossi Carter Kim Johansson Wilson Bruno Brown Garcia Pereira Nguyen Moore Laurent Tanaka Stein Miller Kaya'.split(' ');
function data(){
const dates=t('Jun','Haz'),nat='USA ESP DEU FRA ITA GBR KOR SWE AUS ITA CAN MEX BRA VNM IRL FRA JPN CHE USA TUR'.split(' ');
return Array.from({length:600},(_,i)=>{
 const j=(i*119+11)%600, cancel=j>=592,missing=j<12,pend=j<23, raw=(i+(ship-1)*111)%600;
 let k=(raw%30+Math.floor(raw/30)*7)%20;
 let status=cancel?3:pend?1:0;
 let cells=['BK-'+(10000*ship+600-i),first[raw%30]+' '+last[k],missing&&j%2?'—':String(4001+Math.floor(i/160)*1000+Math.floor(i%160/2)),nat[k],'14 '+dates+' 2026','21 '+dates+' 2026',cancel?'—':missing?(j%2?t('Missing cabin','Kabin eksik'):t('Missing document','Belge eksik')):t('Complete','Tamam'),i%3?'API':'Excel',cancel?t('Cancelled','İptal'):pend?t('Pending','Bekliyor'):t('Collected','Alındı')];
 if(page==='manifest')cells.push(j<550?t('Checked in','Giriş yaptı'):t('Expected','Bekleniyor'));
 return {i,cells,status,missing,j};
}).filter(r=>page!=='manifest'||!r.status)}
const titles=()=>[t('Reference','Referans'),t('Guest','Yolcu'),t('Cabin','Kabin'),t('Nationality','Uyruk'),t('Embark','Biniş'),t('Disembark','İniş'),t('Details','Bilgiler'),t('Source','Kaynak'),t('Ship status','Aktarım'),t('Check-in','Giriş')];
function cols(){return (page==='manifest'?[0,1,2,9,3,4,5,7]:[0,1,2,3,4,5,6,7,8]).filter(k=>!hidden.includes(k))}
function reset(){filter=0;q='';source='';selected=-1;sort=-1;dir=1}
const tabTests=()=>page==='manifest'?[()=>true,r=>r.j<550,r=>r.j>=550]:[()=>true,r=>r.missing,r=>r.status===1,r=>r.status===3];
function tabs(){
const names=page==='manifest'?[t('All','Tümü'),t('Checked in','Giriş yaptı'),t('Expected','Bekleniyor')]:[t('All','Tümü'),t('Missing details','Eksikler'),t('Pending','Bekliyor'),t('Cancelled','İptal')];
return names.map((s,i)=>'<button aria-pressed="'+(i===filter)+'" onclick="setFilter('+i+')">'+s+' <b>'+all.filter(tabTests()[i]).length+'</b></button>').join('')}
function setFilter(i){filter=i;$$('#tabs button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));refresh()}
function booking(){
all=data();let other=page==='manifest'?'bookings':'manifest';
$('#view').innerHTML=`<div class="title"><h2>${labels()[page]}</h2><a class="btn secondary" href="#${other}">${ic(other)}${labels()[other]}</a><button class="primary" onclick="downloadList()">${ic('download')} CSV</button></div><div id="tabs">${tabs()}</div>
<div class="tools"><label>${ic('search')}<input type="search" placeholder="${t('Search guest, cabin or reference','Yolcu, kabin veya referans ara')}" oninput="q=this.value;refresh()"></label><select aria-label="${t('Source','Kaynak')}" id="source" onchange="source=this.value;refresh()"><option value="">${t('All sources','Tüm kaynaklar')}</option><option>Excel</option><option>API</option></select>
<button class="btn" aria-label="Columns" onclick="chooseCols()">${ic('columns')}${t('Columns','Sütunlar')}</button>
<select aria-label="${t('Density','Yoğunluk')}" id="density" onchange="density(+this.value)"><option value="44">${t('Comfortable','Rahat')}</option><option value="32">Compact</option><option value="24">Ultra Compact</option></select>
<button id="expand" class="btn" title="${t('Focus mode','Odak modu')}" onclick="expand()">${ic('expand')}</button></div>
<div id="grid" tabindex="0" role="region" aria-label="${labels()[page]}"><div id="sheet"><div id="head"></div><div id="items"></div></div></div>
<div id="count"></div>`;
 $('.tools input').value=q;$('#source').value=source;$('#density').value=dense;
 $('#grid').onscroll=draw;$('#grid').onkeydown=gridKeys;refresh(scrolls[page+ship]||0)
}
function density(v){let pos=Math.floor($('#grid').scrollTop/dense);dense=v;save('density',v);refresh(pos*v)}
function expand(){wide=!wide;$('#app').classList.toggle('wide',wide);$('#expand').innerHTML=ic(wide?'close':'expand');draw()}
function chooseCols(){modal(t('Visible columns','Görünür sütunlar'),titles().map((n,i)=>i>1&&i<9&&(page!=='manifest'||![6,8].includes(i))?'<label class="choice"><input type="checkbox" '+(hidden.includes(i)?'':'checked')+' onchange="toggleCol('+i+')">'+n+'</label>':'').join('')+'<button class="primary" onclick="dlg.close()">'+t('Done','Bitti')+'</button>')}
function toggleCol(i){hidden=hidden.includes(i)?hidden.filter(x=>x!==i):hidden.concat(i);save('hide',JSON.stringify(hidden));refresh($('#grid').scrollTop)}
function order(k){dir=k===sort?-dir:1;sort=k;refresh()}
function clearAll(){reset();scrolls[page+ship]=0;booking()}
function refresh(pos=0){
 const term=q.trim().toLowerCase(), test=tabTests()[filter];
 rows=all.filter(r=>test(r)&&(!source||source===r.cells[7])&&(!term||r.cells.join(' ').toLowerCase().includes(term)));
 if(sort>=0)rows.sort((a,b)=>a.cells[sort].localeCompare(b.cells[sort])*dir);
 let w=[104,151,78,100,103,103,151,76,108,120],c=cols();
 $('#sheet').style.cssText='--cols:'+c.map((i,n)=>n===0?'104px':'minmax('+w[i]+'px,'+w[i]+'fr)').join(' ')+';--row:'+dense+'px;min-width:'+c.reduce((x,k)=>x+w[k],0)+'px';
 $('#head').innerHTML=c.map(i=>'<button onclick="order('+i+')">'+titles()[i]+(sort===i?(dir===1?' ↑':' ↓'):'')+'</button>').join('');
 $('#items').style.height=rows.length*dense+'px';$('#grid').scrollTop=pos;draw()
}
function draw(){
 const g=$('#grid');if(!g)return;
 let first=Math.floor(g.scrollTop/dense),end=Math.min(rows.length,Math.floor((g.scrollTop+g.clientHeight-34)/dense)),start=Math.max(0,first-5),c=cols();
 scrolls[page+ship]=g.scrollTop;
 $('#items').innerHTML=rows.length?rows.slice(start,end+6).map((r,n)=>'<div class="record '+(selected===r.i?'picked':'')+'" style="top:'+(start+n)*dense+'px" onclick="detail('+r.i+')">'+c.map(i=>'<span class="c'+i+'">'+(i===6&&r.missing?'<strong>⚠ '+r.cells[i]+'</strong>':i===8||i===9?'<small class="tag st'+(i===9?+(r.j>=550):r.status)+'">'+r.cells[i]+'</small>':r.cells[i])+'</span>').join('')+'</div>').join(''):'<button class="empty" onclick="clearAll()">'+t('No results · Clear filters','Sonuç yok · Filtreleri temizle')+'</button>';
 $('#count').innerHTML='<b>'+(rows.length?first+1:0)+'–'+end+' / '+rows.length+' '+t('guests','yolcu')+'</b><span>'+t('↑ ↓ Navigate · Enter Details','↑ ↓ Gezin · Enter Detay')+'</span><span>'+dense+' px</span>'
}
function gridKeys(e){let n=rows.findIndex(r=>r.i===selected);
if(e.key==='Enter'&&n>=0&&e.target===$('#grid'))return detail(selected);
if(!['ArrowDown','ArrowUp'].includes(e.key)||!rows.length)return;e.preventDefault();
const g=$('#grid');if(n<0)n=Math.floor(g.scrollTop/dense);else n=Math.max(0,Math.min(rows.length-1,n+(e.key==='ArrowDown'?1:-1)));
selected=rows[n].i;g.scrollTop=Math.max((n+1)*dense-g.clientHeight+34,Math.min(n*dense,g.scrollTop));draw()}
function detail(i){selected=i;draw();const r=all.find(x=>x.i===i);modal(r.cells[1],'<dl>'+r.cells.map((v,k)=>'<dt>'+titles()[k]+'</dt><dd>'+v+'</dd>').join('')+'</dl>')}
function csv(name,values){const u=URL.createObjectURL(new Blob(['\ufeff'+values.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));let a=document.createElement('a');a.href=u;a.download='Demo-'+name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)}
function downloadList(){csv(page,[titles(),...rows.map(r=>r.cells)].map(row=>cols().map(i=>row[i])))}
const ledger=[];let running=true,group=0;
function addSale(ts){const n=ledger.length;ledger.push({id:n+1,time:ts,ship:n%3+1,cat:(n*17+Math.floor(n/3)+Math.floor(Math.sin(2*n)*3)+5)%5,cents:250+(n*197+n%7*1457)%11850})}
let now=Date.now(); for(let n=0;n<540;n++)addSale(now-(540-n)*24000);
setInterval(()=>{if(running){addSale(Date.now());if(page==='sales'||page==='reports')paintSales()}},2500);
const amount=x=>new Intl.NumberFormat(tr?'tr-TR':'en-GB',{style:'currency',currency:'EUR'}).format(x/100);
const departments=()=>tr?['Restoran','Bar','Mağaza','Spa','Turlar']:['Dining','Bar','Retail','Spa','Excursions'];
function finance(){
 $('#view').innerHTML=`<div class="title"><h2>${labels()[page]}</h2><button class="btn" id="freeze" onclick="running=!running;paintSales()"></button><button class="primary" onclick="exportSales()">${ic('download')} CSV</button></div><div class="finance"><div class="switches"><select aria-label="${t('Scope','Kapsam')}" onchange="group=+this.value;paintSales()"><option value="0">${nameOf(ship)}</option><option value="1" ${group?'selected':''}>${t('Entire fleet','Tüm filo')}</option></select><span>${t('Simulated POS transactions','Örnek POS işlemleri')}</span></div><div id="financeData"></div></div>`;paintSales()}
const transactions=()=>ledger.filter(r=>group||r.ship===ship);
const total=rr=>rr.reduce((sum,r)=>sum+r.cents,0);
function saleData(){
 let a=transactions(),depts=departments();
 if(page==='reports')return [[t('Department','Departman'),t('Transactions','İşlem'),t('Average','Ortalama'),t('Revenue','Gelir')],...depts.map((d,i)=>{const rr=a.filter(r=>r.cat===i);return[d,rr.length,amount(total(rr)/rr.length),amount(total(rr))]})];
 return [[t('Time','Saat'),t('Ship','Gemi'),t('Department','Departman'),t('Amount','Tutar')],...a.reverse().map(r=>[new Date(r.time).toLocaleTimeString('en-GB'),nameOf(r.ship),depts[r.cat],amount(r.cents)])]}
function exportSales(){csv(page,saleData())}
function paintSales(){
 let a=transactions(),sum=total(a),table=saleData();
 $('#freeze').innerHTML=ic(running?'pause':'play')+(running?t('Pause','Durdur'):t('Resume','Başlat'));
 $('#financeData').innerHTML='<div class="metrics">'+[t('Sales','Satışlar'),t('Transactions','İşlem'),t('Average sale','Ortalama satış')].map((s,i)=>'<div>'+s+'<b>'+[amount(sum),a.length,amount(sum/a.length)][i]+'</b></div>').join('')+'</div><h3>'+(page==='sales'?t('Latest transactions','Son işlemler'):t('Sales by department','Departman satışları'))+'</h3><table>'+table.slice(0,21).map((r,i)=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</table>'+(page==='reports'?'<h3>'+t('Share of sales','Satış payı')+'</h3>'+departments().map((d,i)=>{let pct=total(a.filter(r=>r.cat===i))/sum*100;return '<div class="bar">'+d+'<div><i style="width:'+pct+'%"></i></div>'+pct.toFixed(1)+'%</div>'}).join(''):'')
}
function render(){clearInterval(clock);dlg.close();document.documentElement.lang=tr?'tr':'en';let dest=location.hash.slice(1);if(!Object.hasOwn(labels(),dest))dest='';
 if(page!==dest){reset();wide=false;window.scrollTo(0,0)}page=dest;
 if(!page){group=0;home()}else{nav();$('#app').classList.toggle('wide',wide);if(page==='bookings'||page==='manifest')booking();else finance()}}
window.addEventListener('hashchange',render);window.addEventListener('resize',draw);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dlg.open){if(wide)expand();else $('#app')?.classList.remove('toggleSide')}});
render();

