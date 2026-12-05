/* Centaur Studios — homepage behaviour: language switch, nav state, scroll reveal. */
(function () {
  'use strict';

  var TR = {
    'skip': 'İçeriğe geç',
    'nav.services': 'Hizmetler', 'nav.process': 'Süreç', 'nav.about': 'Hakkında', 'nav.contact': 'İletişim',
    'hero.eyebrow': 'Bağımsız uygulama ve web stüdyosu',
    'hero.title': 'İnsanların tekrar tekrar <em>döndüğü</em> uygulamalar ve web siteleri.',
    'hero.sub': 'Centaur Studios; iOS, Android ve web için mobil uygulamaları ve web platformlarını baştan sona tasarlar, geliştirir ve bakımını yapar.',
    'hero.cta1': 'Proje başlat', 'hero.cta2': 'Neler yapıyoruz',
    'hero.meta': 'Türkiye · 2026’da kuruldu',
    'services.eyebrow': 'Neler yapıyoruz',
    'services.title': 'Üç iş, <em>doğru şekilde</em>.',
    'services.1.t': 'Mobil uygulamalar',
    'services.1.d': 'React Native ve Expo ile geliştirilen iOS ve Android uygulamaları: ilk prototipten App Store ve Google Play yayınına, abonelikler dahil.',
    'services.2.t': 'Web platformları',
    'services.2.d': 'Next.js ile geliştirilen hızlı, aramalara uyumlu web siteleri ve web uygulamaları; net bir içerik yapısı ve dürüst analitikle.',
    'services.3.t': 'Backend ve yapay zekâ',
    'services.3.d': 'Arayüzün arkasındaki hesaplar, veritabanları, ödemeler ve yapay zekâ özellikleri; Supabase, Firebase ve güncel model API’leriyle.',
    'process.eyebrow': 'Bir proje nasıl ilerler',
    'process.title': 'Brief’ten yayına, <em>dört adımda</em>.',
    'process.1.t': 'Brief', 'process.1.d': 'Sorunu, hedef kitleyi ve “bitti”nin neye benzediğini birlikte netleştiriyoruz.',
    'process.2.t': 'Prototip', 'process.2.d': 'Kararlar gerçek bir şey üzerinden verilsin diye erkenden çalışan bir prototip.',
    'process.3.t': 'Geliştirme', 'process.3.d': 'TypeScript ile üretim kodu; incelemesi kolay küçük adımlarla teslim.',
    'process.4.t': 'Yayın ve bakım', 'process.4.d': 'Mağaza başvurusu, izleme ve yayından sonra güncellemeler.',
    'stack.eyebrow': 'Teknoloji',
    'stack.title': 'Üzerinde <em>çalıştığımız</em> araçlar.',
    'about.eyebrow': 'Hakkında',
    'about.lead': 'Ben Ege Can Bilir; Centaur Studios’un kurucusu ve bağımsız bir uygulama ve web geliştiricisiyim.',
    'about.p': 'Sadece işlevsel değil, kullanması da keyifli mobil uygulamalar ve web platformları yapıyorum. Her müşteriyle aracısız, doğrudan çalışıyorum.',
    'about.f1': 'Kurucu', 'about.f2': 'Kuruluş', 'about.f3': 'Konum', 'about.f3v': 'Türkiye',
    'about.f4': 'Diller', 'about.f4v': 'Türkçe, İngilizce',
    'contact.eyebrow': 'İletişim',
    'contact.title': 'Aklınızda bir <em>proje</em> mi var?',
    'contact.p': 'Özel bir uygulama, web platformu ya da iş birliği için bize yazın.',
    'foot.tag': 'Bağımsız uygulama ve web stüdyosu.',
    'foot.studio': 'Stüdyo', 'foot.privacy': 'Gizlilik Politikası', 'foot.terms': 'Hizmet Şartları',
    'foot.pusula': 'Pusula (Türkçe site)',
    'foot.privs': 'Uygulama gizlilik politikaları', 'foot.termsh': 'Uygulama şartları',
    'foot.copy': '© 2026 Centaur Studios. Tüm hakları saklıdır.'
  };
  var SUBJECT = { en: 'Project%20inquiry', tr: 'Proje%20talebi' };
  var TITLE = { en: 'Centaur Studios — Independent app and web studio', tr: 'Centaur Studios — Bağımsız uygulama ve web stüdyosu' };

  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n], [data-i18n-html]'));
  var original = nodes.map(function (el) {
    return el.hasAttribute('data-i18n-html') ? el.innerHTML : el.textContent;
  });
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.lang button'));

  function setLang(lang) {
    nodes.forEach(function (el, i) {
      var html = el.hasAttribute('data-i18n-html');
      var key = el.getAttribute(html ? 'data-i18n-html' : 'data-i18n');
      var value = lang === 'tr' && TR[key] ? TR[key] : original[i];
      if (html) el.innerHTML = value; else el.textContent = value;
    });
    document.documentElement.lang = lang;
    document.title = TITLE[lang];
    document.querySelectorAll('[data-mail]').forEach(function (a) {
      a.href = 'mailto:support@centaurstudios.online?subject=' + SUBJECT[lang];
    });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    try { localStorage.setItem('cs-lang', lang); } catch (e) { /* storage may be unavailable */ }
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  var saved = null;
  try { saved = localStorage.getItem('cs-lang'); } catch (e) { /* ignore */ }
  if (saved === 'tr') setLang('tr');

  // Sticky nav background
  var nav = document.getElementById('nav');
  function onScroll() { nav.classList.toggle('is-stuck', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Scroll reveal
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
})();
