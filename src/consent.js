// Aviso de cookies y Google Analytics (26/12/2026).
// Analytics solo se carga si el visitante pulsa «Aceptar». La elección se guarda en el navegador (localStorage).
// Cualquier enlace o botón con data-cookies vuelve a abrir el aviso.
(function () {
  var GA_ID = 'G-4CNBJXNQWG'; // ID de medición del flujo «Victyc web» (cuenta 421991031, propiedad 571680383 en Google Analytics)
  var KEY = 'victyc-cookies';
  if (window.VICTYC_BUILD || /^\/p\//.test(location.pathname)) return;

  // Cloudflare Web Analytics (sin cookies), en paralelo a Google Analytics hasta el 31/01/2027 para comparar.
  // PENDIENTE: pegar aquí el token del sitio victyc.com (es público). Mientras esté vacío no se carga nada.
  var CF_TOKEN = '';
  // Solo en páginas en español y catalán, y nunca si el visitante ha pulsado «Rechazar».
  var CF_OK = /^(es|ca)/i.test(document.documentElement.lang || '') && get() !== 'no';
  if (CF_TOKEN && CF_OK) {
    var cf = document.createElement('script');
    cf.type = 'module';
    cf.src = 'https://static.cloudflareinsights.com/beacon.min.js?token=' + CF_TOKEN;
    document.head.appendChild(cf);
  }

  // [texto, aceptar, rechazar, más información]
  var T = {
    es: ['Usamos cookies de Google Analytics para saber cuántas personas visitan Victyc y mejorar la web. Solo si aceptas.', 'Aceptar', 'Rechazar', 'Más información'],
    en: ['We use Google Analytics cookies to count visits and improve Victyc. Only if you accept.', 'Accept', 'Reject', 'More information'],
    fr: ['Nous utilisons les cookies de Google Analytics pour mesurer les visites et améliorer Victyc. Seulement si vous acceptez.', 'Accepter', 'Refuser', 'En savoir plus'],
    de: ['Wir nutzen Cookies von Google Analytics, um Besuche zu zählen und Victyc zu verbessern. Nur wenn du zustimmst.', 'Akzeptieren', 'Ablehnen', 'Mehr erfahren'],
    it: ['Usiamo i cookie di Google Analytics per contare le visite e migliorare Victyc. Solo se accetti.', 'Accetta', 'Rifiuta', 'Maggiori informazioni'],
    pt: ['Usamos cookies do Google Analytics para contar as visitas e melhorar o Victyc. Só se aceitar.', 'Aceitar', 'Recusar', 'Mais informações'],
    nl: ['We gebruiken cookies van Google Analytics om bezoeken te tellen en Victyc te verbeteren. Alleen als je akkoord gaat.', 'Accepteren', 'Weigeren', 'Meer informatie'],
    ca: ['Fem servir galetes de Google Analytics per saber quantes persones visiten Victyc i millorar la web. Només si acceptes.', 'Acceptar', 'Rebutjar', 'Més informació'],
    pl: ['Używamy plików cookie Google Analytics, aby liczyć odwiedziny i ulepszać Victyc. Tylko jeśli się zgodzisz.', 'Akceptuję', 'Odrzucam', 'Więcej informacji'],
    cs: ['Používáme soubory cookie Google Analytics k počítání návštěv a zlepšování Victyc. Pouze pokud souhlasíte.', 'Přijmout', 'Odmítnout', 'Více informací'],
    sk: ['Používame súbory cookie Google Analytics na počítanie návštev a zlepšovanie Victyc. Iba ak súhlasíte.', 'Prijať', 'Odmietnuť', 'Viac informácií'],
    hu: ['A Google Analytics sütijeit használjuk a látogatások méréséhez és a Victyc fejlesztéséhez. Csak ha elfogadod.', 'Elfogadom', 'Elutasítom', 'További információ'],
    ro: ['Folosim cookie-uri Google Analytics pentru a număra vizitele și a îmbunătăți Victyc. Doar dacă accepți.', 'Accept', 'Refuz', 'Mai multe informații'],
    bg: ['Използваме бисквитки на Google Analytics, за да броим посещенията и да подобряваме Victyc. Само ако приемете.', 'Приемам', 'Отказвам', 'Повече информация'],
    el: ['Χρησιμοποιούμε cookies του Google Analytics για να μετράμε τις επισκέψεις και να βελτιώνουμε το Victyc. Μόνο αν συμφωνείτε.', 'Αποδοχή', 'Απόρριψη', 'Περισσότερα'],
    hr: ['Koristimo kolačiće Google Analyticsa za brojanje posjeta i poboljšanje Victyca. Samo ako prihvatiš.', 'Prihvati', 'Odbij', 'Više informacija'],
    sl: ['Uporabljamo piškotke Google Analytics za štetje obiskov in izboljšanje Victyca. Samo če se strinjaš.', 'Sprejmi', 'Zavrni', 'Več informacij'],
    sr: ['Koristimo kolačiće Google Analytics za brojanje poseta i poboljšanje Victyca. Samo ako prihvatiš.', 'Prihvati', 'Odbij', 'Više informacija'],
    bs: ['Koristimo kolačiće Google Analyticsa za brojanje posjeta i poboljšanje Victyca. Samo ako prihvatiš.', 'Prihvati', 'Odbij', 'Više informacija'],
    mk: ['Користиме колачиња на Google Analytics за да ги броиме посетите и да го подобриме Victyc. Само ако прифатите.', 'Прифати', 'Одбиј', 'Повеќе информации'],
    sq: ['Përdorim cookies të Google Analytics për të numëruar vizitat dhe për të përmirësuar Victyc. Vetëm nëse pranon.', 'Pranoj', 'Refuzoj', 'Më shumë informacion'],
    et: ['Kasutame Google Analyticsi küpsiseid, et loendada külastusi ja parandada Victyci. Ainult siis, kui nõustud.', 'Nõustun', 'Keeldun', 'Lisateave'],
    lv: ['Mēs izmantojam Google Analytics sīkdatnes, lai skaitītu apmeklējumus un uzlabotu Victyc. Tikai, ja piekrīti.', 'Piekrītu', 'Noraidu', 'Vairāk informācijas'],
    lt: ['Naudojame „Google Analytics“ slapukus apsilankymams skaičiuoti ir Victyc tobulinti. Tik jei sutinki.', 'Sutinku', 'Atsisakau', 'Daugiau informacijos'],
    fi: ['Käytämme Google Analyticsin evästeitä käyntien laskemiseen ja Victycin parantamiseen. Vain jos hyväksyt.', 'Hyväksy', 'Hylkää', 'Lisätietoja'],
    sv: ['Vi använder cookies från Google Analytics för att räkna besök och förbättra Victyc. Bara om du godkänner.', 'Godkänn', 'Avvisa', 'Mer information'],
    da: ['Vi bruger cookies fra Google Analytics til at tælle besøg og forbedre Victyc. Kun hvis du accepterer.', 'Accepter', 'Afvis', 'Mere information'],
    no: ['Vi bruker informasjonskapsler fra Google Analytics til å telle besøk og forbedre Victyc. Bare hvis du godtar.', 'Godta', 'Avvis', 'Mer informasjon'],
    is: ['Við notum vafrakökur frá Google Analytics til að telja heimsóknir og bæta Victyc. Aðeins ef þú samþykkir.', 'Samþykkja', 'Hafna', 'Nánari upplýsingar'],
    uk: ['Ми використовуємо файли cookie Google Analytics, щоб рахувати відвідування й покращувати Victyc. Лише якщо ви погодитеся.', 'Прийняти', 'Відхилити', 'Докладніше'],
    ru: ['Мы используем файлы cookie Google Analytics, чтобы считать посещения и улучшать Victyc. Только если вы согласитесь.', 'Принять', 'Отклонить', 'Подробнее'],
    tr: ['Ziyaretleri saymak ve Victyc’i geliştirmek için Google Analytics çerezlerini kullanıyoruz. Yalnızca kabul edersen.', 'Kabul et', 'Reddet', 'Daha fazla bilgi']
  };
  var lang = (document.documentElement.lang || 'es').toLowerCase().slice(0, 2);
  if (lang === 'nb' || lang === 'nn') lang = 'no';
  var t = T[lang] || T.en;
  var base = window.VICTYC_BASE || (window.IX && window.IX.base) || '/';

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var loaded = false;
  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  // Si alguien retira el permiso, se borran las cookies de Analytics (_ga, _ga_*).
  function wipe() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) {
        ['', '; domain=' + location.hostname, '; domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  var box;
  function show() {
    if (box) { box.hidden = false; return; }
    var css = document.createElement('style');
    css.textContent = '.vck{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#111;color:#f4f1ec;border:1px solid #2a2a2a;box-shadow:0 10px 40px rgba(0,0,0,.35);padding:18px 20px;font:15px/1.45 var(--font,system-ui,sans-serif)}' +
      '.vck p{margin:0 0 14px}.vck a{color:#f4f1ec;text-decoration:underline;text-underline-offset:3px}' +
      '.vck div{display:flex;gap:10px;flex-wrap:wrap}.vck button{flex:1 1 140px;font:600 15px var(--font,system-ui,sans-serif);padding:11px 16px;border:1px solid #f4f1ec;background:transparent;color:#f4f1ec;cursor:pointer;border-radius:0}' +
      '.vck button.y{background:#d6382b;border-color:#d6382b;color:#fff}.vck button:focus-visible{outline:2px solid #f4f1ec;outline-offset:2px}';
    document.head.appendChild(css);
    box = document.createElement('div');
    box.className = 'vck';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Cookies');
    box.innerHTML = '<p>' + t[0] + ' <a href="' + base + 'legal/">' + t[3] + '</a></p><div><button type="button" class="n">' + t[2] + '</button><button type="button" class="y">' + t[1] + '</button></div>';
    box.querySelector('.y').onclick = function () { set('yes'); box.hidden = true; load(); };
    box.querySelector('.n').onclick = function () { set('no'); box.hidden = true; window['ga-disable-' + GA_ID] = true; wipe(); };
    document.body.appendChild(box);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-cookies]');
    if (a) { e.preventDefault(); show(); }
  });

  var v = get();
  if (v === 'yes') load();
  else if (v !== 'no') {
    if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
  }
})();
