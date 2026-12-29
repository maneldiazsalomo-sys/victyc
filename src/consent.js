// Aviso de cookies, Google Analytics (26/12/2026), script de Travelpayouts y Cloudflare Web Analytics (29/12/2026).
// Ninguno se carga si el visitante no pulsa «Aceptar». La elección se guarda en el navegador (localStorage).
// Cualquier enlace o botón con data-cookies vuelve a abrir el aviso.
(function () {
  var GA_ID = 'G-4CNBJXNQWG'; // ID de medición del flujo «Victyc web» (cuenta 421991031, propiedad 571680383 en Google Analytics)
  var KEY = 'victyc-cookies';
  if (window.VICTYC_BUILD || /^\/p\//.test(location.pathname)) return;

  // Cloudflare Web Analytics (sin cookies), en paralelo a Google Analytics hasta el 31/01/2027 para comparar.
  // Token público del sitio victyc.com (instalación manual).
  var CF_TOKEN = '1aef8e62ad074600b0c3c8363e36815b';

  // [texto, aceptar, rechazar, más información]
  var T = {
    es: ['Si aceptas, usamos Google Analytics para contar las visitas y cargamos el código de Travelpayouts (red de afiliación).', 'Aceptar', 'Rechazar', 'Más información'],
    en: ['If you accept, we use Google Analytics to count visits and load code from Travelpayouts (an affiliate network).', 'Accept', 'Reject', 'More information'],
    fr: ['Si vous acceptez, nous utilisons Google Analytics pour mesurer les visites et chargeons le code de Travelpayouts (réseau d’affiliation).', 'Accepter', 'Refuser', 'En savoir plus'],
    de: ['Wenn du zustimmst, zählen wir Besuche mit Google Analytics und laden den Code von Travelpayouts (Affiliate-Netzwerk).', 'Akzeptieren', 'Ablehnen', 'Mehr erfahren'],
    it: ['Se accetti, usiamo Google Analytics per contare le visite e carichiamo il codice di Travelpayouts (rete di affiliazione).', 'Accetta', 'Rifiuta', 'Maggiori informazioni'],
    pt: ['Se aceitar, usamos o Google Analytics para contar as visitas e carregamos o código da Travelpayouts (rede de afiliação).', 'Aceitar', 'Recusar', 'Mais informações'],
    nl: ['Als je akkoord gaat, tellen we bezoeken met Google Analytics en laden we de code van Travelpayouts (affiliatenetwerk).', 'Accepteren', 'Weigeren', 'Meer informatie'],
    ca: ['Si acceptes, fem servir Google Analytics per comptar les visites i carreguem el codi de Travelpayouts (xarxa d’afiliació).', 'Acceptar', 'Rebutjar', 'Més informació'],
    pl: ['Jeśli się zgodzisz, liczymy odwiedziny w Google Analytics i ładujemy kod Travelpayouts (sieci afiliacyjnej).', 'Akceptuję', 'Odrzucam', 'Więcej informacji'],
    cs: ['Pokud souhlasíte, počítáme návštěvy pomocí Google Analytics a načteme kód Travelpayouts (affiliate síť).', 'Přijmout', 'Odmítnout', 'Více informací'],
    sk: ['Ak súhlasíte, počítame návštevy pomocou Google Analytics a načítame kód Travelpayouts (affiliate sieť).', 'Prijať', 'Odmietnuť', 'Viac informácií'],
    hu: ['Ha elfogadod, a Google Analytics segítségével mérjük a látogatásokat, és betöltjük a Travelpayouts (partnerhálózat) kódját.', 'Elfogadom', 'Elutasítom', 'További információ'],
    ro: ['Dacă accepți, numărăm vizitele cu Google Analytics și încărcăm codul Travelpayouts (rețea de afiliere).', 'Accept', 'Refuz', 'Mai multe informații'],
    bg: ['Ако приемете, броим посещенията с Google Analytics и зареждаме кода на Travelpayouts (партньорска мрежа).', 'Приемам', 'Отказвам', 'Повече информация'],
    el: ['Αν συμφωνείτε, μετράμε τις επισκέψεις με το Google Analytics και φορτώνουμε τον κώδικα της Travelpayouts (δίκτυο συνεργατών).', 'Αποδοχή', 'Απόρριψη', 'Περισσότερα'],
    hr: ['Ako prihvatiš, brojimo posjete uz Google Analytics i učitavamo kod mreže Travelpayouts (partnerska mreža).', 'Prihvati', 'Odbij', 'Više informacija'],
    sl: ['Če se strinjaš, štejemo obiske z Google Analytics in naložimo kodo omrežja Travelpayouts (partnersko omrežje).', 'Sprejmi', 'Zavrni', 'Več informacij'],
    sr: ['Ako prihvatiš, brojimo posete uz Google Analytics i učitavamo kod mreže Travelpayouts (partnerska mreža).', 'Prihvati', 'Odbij', 'Više informacija'],
    bs: ['Ako prihvatiš, brojimo posjete uz Google Analytics i učitavamo kod mreže Travelpayouts (partnerska mreža).', 'Prihvati', 'Odbij', 'Više informacija'],
    mk: ['Ако прифатите, ги броиме посетите со Google Analytics и го вчитуваме кодот на Travelpayouts (партнерска мрежа).', 'Прифати', 'Одбиј', 'Повеќе информации'],
    sq: ['Nëse pranon, i numërojmë vizitat me Google Analytics dhe ngarkojmë kodin e Travelpayouts (rrjet partnerësh).', 'Pranoj', 'Refuzoj', 'Më shumë informacion'],
    et: ['Kui nõustud, loendame külastusi Google Analyticsiga ja laadime Travelpayoutsi (partnervõrgustik) koodi.', 'Nõustun', 'Keeldun', 'Lisateave'],
    lv: ['Ja piekrīti, mēs skaitām apmeklējumus ar Google Analytics un ielādējam Travelpayouts (partneru tīkls) kodu.', 'Piekrītu', 'Noraidu', 'Vairāk informācijas'],
    lt: ['Jei sutinki, apsilankymus skaičiuojame su „Google Analytics“ ir įkeliame „Travelpayouts“ (partnerių tinklo) kodą.', 'Sutinku', 'Atsisakau', 'Daugiau informacijos'],
    fi: ['Jos hyväksyt, laskemme käynnit Google Analyticsilla ja lataamme Travelpayoutsin (kumppaniverkosto) koodin.', 'Hyväksy', 'Hylkää', 'Lisätietoja'],
    sv: ['Om du godkänner räknar vi besök med Google Analytics och läser in kod från Travelpayouts (affiliatenätverk).', 'Godkänn', 'Avvisa', 'Mer information'],
    da: ['Hvis du accepterer, tæller vi besøg med Google Analytics og indlæser kode fra Travelpayouts (affiliatenetværk).', 'Accepter', 'Afvis', 'Mere information'],
    no: ['Hvis du godtar, teller vi besøk med Google Analytics og laster inn kode fra Travelpayouts (affiliatenettverk).', 'Godta', 'Avvis', 'Mer informasjon'],
    is: ['Ef þú samþykkir teljum við heimsóknir með Google Analytics og hlöðum kóða frá Travelpayouts (samstarfsneti).', 'Samþykkja', 'Hafna', 'Nánari upplýsingar'],
    uk: ['Якщо ви погодитеся, ми рахуватимемо відвідування через Google Analytics і завантажимо код Travelpayouts (партнерської мережі).', 'Прийняти', 'Відхилити', 'Докладніше'],
    ru: ['Если вы согласитесь, мы будем считать посещения через Google Analytics и загрузим код Travelpayouts (партнёрской сети).', 'Принять', 'Отклонить', 'Подробнее'],
    tr: ['Kabul edersen ziyaretleri Google Analytics ile sayar ve Travelpayouts (satış ortaklığı ağı) kodunu yükleriz.', 'Kabul et', 'Reddet', 'Daha fazla bilgi']
  };
  // Frase añadida al aviso para Cloudflare.
  var CF_T = {"es": "Al aceptar, también contamos las visitas con Cloudflare Web Analytics, sin cookies.", "en": "If you accept, we also count visits with Cloudflare Web Analytics, without cookies.", "fr": "Si vous acceptez, nous mesurons aussi les visites avec Cloudflare Web Analytics, sans cookies.", "de": "Wenn du zustimmst, zählen wir Besuche auch mit Cloudflare Web Analytics, ohne Cookies.", "it": "Se accetti, contiamo le visite anche con Cloudflare Web Analytics, senza cookie.", "pt": "Se aceitar, também contamos as visitas com o Cloudflare Web Analytics, sem cookies.", "nl": "Als je akkoord gaat, tellen we bezoeken ook met Cloudflare Web Analytics, zonder cookies.", "ca": "Si acceptes, també comptem les visites amb Cloudflare Web Analytics, sense galetes.", "pl": "Po akceptacji liczymy odwiedziny także w Cloudflare Web Analytics, bez plików cookie.", "cs": "Po přijetí počítáme návštěvy také pomocí Cloudflare Web Analytics, bez souborů cookie.", "sk": "Po prijatí počítame návštevy aj cez Cloudflare Web Analytics, bez súborov cookie.", "hu": "Elfogadás után a Cloudflare Web Analytics segítségével is számoljuk a látogatásokat, sütik nélkül.", "ro": "Dacă accepți, numărăm vizitele și cu Cloudflare Web Analytics, fără cookie-uri.", "bg": "Ако приемете, броим посещенията и с Cloudflare Web Analytics, без бисквитки.", "el": "Αν αποδεχτείτε, μετράμε τις επισκέψεις και με το Cloudflare Web Analytics, χωρίς cookies.", "hr": "Ako prihvatiš, posjete brojimo i uz Cloudflare Web Analytics, bez kolačića.", "sl": "Če se strinjaš, obiske štejemo tudi s Cloudflare Web Analytics, brez piškotkov.", "sr": "Ako prihvatiš, posete brojimo i pomoću Cloudflare Web Analytics, bez kolačića.", "bs": "Ako prihvatiš, posjete brojimo i uz Cloudflare Web Analytics, bez kolačića.", "mk": "Ако прифатите, посетите ги броиме и со Cloudflare Web Analytics, без колачиња.", "sq": "Nëse pranon, i numërojmë vizitat edhe me Cloudflare Web Analytics, pa cookies.", "et": "Nõustumisel loendame külastusi ka Cloudflare Web Analyticsiga, ilma küpsisteta.", "lv": "Ja piekrīti, apmeklējumus skaitām arī ar Cloudflare Web Analytics, bez sīkdatnēm.", "lt": "Jei sutinki, apsilankymus skaičiuojame ir su „Cloudflare Web Analytics“, be slapukų.", "fi": "Jos hyväksyt, laskemme käynnit myös Cloudflare Web Analyticsilla, ilman evästeitä.", "sv": "Om du godkänner räknar vi även besök med Cloudflare Web Analytics, utan cookies.", "da": "Hvis du accepterer, tæller vi også besøg med Cloudflare Web Analytics, uden cookies.", "no": "Hvis du godtar, teller vi også besøk med Cloudflare Web Analytics, uten informasjonskapsler.", "is": "Ef þú samþykkir teljum við heimsóknir líka með Cloudflare Web Analytics, án vafrakaka.", "uk": "Якщо ви погодитеся, ми також рахуватимемо відвідування за допомогою Cloudflare Web Analytics, без файлів cookie.", "ru": "Если вы согласитесь, мы также будем считать посещения через Cloudflare Web Analytics, без файлов cookie.", "tr": "Kabul edersen ziyaretleri Cloudflare Web Analytics ile de sayarız, çerez kullanmadan."};
  var lang = (document.documentElement.lang || 'es').toLowerCase().slice(0, 2);
  if (lang === 'nb' || lang === 'nn') lang = 'no';
  var t = T[lang] || T.en;
  var base = window.VICTYC_BASE || (window.IX && window.IX.base) || '/';

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  // Valor «yes2»: aceptó el aviso que ya nombra a Travelpayouts. El «yes» antiguo solo cubría Analytics.
  var tpLoaded = false;
  function loadTravelpayouts() {
    if (tpLoaded) return;
    tpLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://emrldtp.com/NjIxNzY0.js?t=621764';
    document.head.appendChild(s);
  }

  // Valor «yes3»: aceptó el aviso que ya nombra a Cloudflare. Con «yes2» o «yes» se vuelve a preguntar.
  var cfLoaded = false;
  function loadCloudflare() {
    if (cfLoaded) return;
    cfLoaded = true;
    var cf = document.createElement('script');
    cf.type = 'module';
    cf.src = 'https://static.cloudflareinsights.com/beacon.min.js?token=' + CF_TOKEN;
    document.head.appendChild(cf);
  }

  var loaded = false;
  function load() {
    window['ga-disable-' + GA_ID] = false;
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
    box.innerHTML = '<p>' + t[0] + ' ' + (CF_T[lang] || CF_T.en) + ' <a href="' + base + 'legal/">' + t[3] + '</a></p><div><button type="button" class="n">' + t[2] + '</button><button type="button" class="y">' + t[1] + '</button></div>';
    box.querySelector('.y').onclick = function () { set('yes3'); box.hidden = true; load(); loadTravelpayouts(); loadCloudflare(); };
    box.querySelector('.n').onclick = function () { set('no'); box.hidden = true; window['ga-disable-' + GA_ID] = true; wipe(); if (tpLoaded) location.reload(); };
    document.body.appendChild(box);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-cookies]');
    if (a) { e.preventDefault(); show(); }
  });

  var v = get();
  if (v === 'yes' || v === 'yes2' || v === 'yes3') load();
  if (v === 'yes2' || v === 'yes3') loadTravelpayouts();
  if (v === 'yes3') loadCloudflare();
  else if (v !== 'no') {
    if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
  }
})();
