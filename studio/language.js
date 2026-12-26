(() => {
 const key='centaur.lang', allowed=['ru','tr','en']
 const fromURL=new URLSearchParams(location.search).get('lang')
 const pref=(name,storage='localStorage')=>{try{return window[storage].getItem(name)}catch{return null}}
 let manual=allowed.includes(fromURL)?fromURL:pref(key)
 const valid=x=>allowed.includes(x)
 const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||''
 const russian=/^(Europe\/(Moscow|Samara|Kirov|Astrakhan|Saratov|Ulyanovsk|Volgograd|Kaliningrad)|Asia\/(Anadyr|Barnaul|Chita|Irkutsk|Kamchatka|Khandyga|Krasnoyarsk|Magadan|Novokuznetsk|Novosibirsk|Omsk|Sakhalin|Srednekolymsk|Tomsk|Ust-Nera|Vladivostok|Yakutsk|Yekaterinburg))$/.test(zone)
 const primary=(navigator.language||'').slice(0,2).toLowerCase()
 const guessed=russian?'ru':valid(primary)&&primary!=='en'?primary:zone==='Europe/Istanbul'?'tr':'en'
 const page=document.documentElement
 function set(lang){
   page.lang=lang
   window.dispatchEvent(new CustomEvent('studio-language',{detail:lang}))
 }
 window.pickLanguage=lang=>{
  if(!valid(lang))return
  manual=lang
  try{localStorage.setItem(key,lang)}catch{}
  const u=new URL(location.href)
  if(u.searchParams.has('lang')){u.searchParams.delete('lang');history.replaceState(history.state,'',u)}
  set(lang)
 }
 const cached=pref('centaur.region','sessionStorage')
 set(valid(manual)?manual:cached==='RU'?'ru':cached==='TR'&&primary==='en'?'tr':guessed)
 if(valid(manual)||cached||guessed==='ru'||!/^www\.centaurstudios\.online$|^centaurstudios\.online$/.test(location.hostname))return
 // Only a country code is held in memory for this tab. The request sends neither cookies nor the page URL.
 const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),2300)
 fetch('https://api.country.is/',{signal:ac.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'})
 .then(r=>r.ok?r.json():{}).then(({country})=>{
  if(!country||manual)return
  try{sessionStorage.setItem('centaur.region',country)}catch{}
  if(country==='RU')set('ru')
  else if(country==='TR'&&primary==='en')set('tr')
 }).catch(()=>{}).finally(()=>clearTimeout(timer))
})()
