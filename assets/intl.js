// Interacción de la web europea: cabecera, menús, buscador, filtros, desplegables y animaciones.
(() => {
  const C = window.IX || {}, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const hdr = $('header');
  const solid = () => hdr.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', solid, { passive: true }); solid();
  $('#burger').addEventListener('click', () => { const o = hdr.classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); });
  $$('.ddt').forEach(b => b.addEventListener('click', () => { const d = b.closest('.dd'), o = d.classList.toggle('on'); b.setAttribute('aria-expanded', o); }));

  // aparición al hacer scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal,.stag').forEach(el => { if (el.classList.contains('stag')) [...el.children].forEach((c, i) => c.style.transitionDelay = Math.min(i * 35, 700) + 'ms'); io.observe(el); });

  // cifras que cuentan
  const count = el => { const to = +el.dataset.to, t0 = performance.now(); const f = now => { const p = Math.min(1, (now - t0) / 1200); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  $$('[data-to]').forEach(count);

  // eSIM dentro de cada destino al abrirlo
  const tpl = $('#esimT');
  const openRow = row => { row.open = true; };
  $$('.ix-row').forEach(r => r.addEventListener('toggle', () => { const box = r.querySelector('.ix-es'); if (r.open && tpl && box && !box.firstChild) { box.appendChild(tpl.content.cloneNode(true)); const fb = box.querySelector('.ix-fb'); if (fb && !fb.dataset.c.split(' ').includes(r.id.slice(2))) fb.remove(); const a = box.querySelector('[data-tq]'), nm = r.querySelector('.nm'); if (a && nm) { let n = nm.textContent.trim(); if (a.dataset.tqen) try { n = new Intl.DisplayNames(['en'], { type: 'region' }).of(r.id.slice(2)) || n; } catch (e) {} a.href = a.dataset.tq + encodeURIComponent(a.dataset.tqs + n); } } }));

  const findDest = v => { v = (v || '').trim().toLowerCase(); if (!v) return null; const k = Object.keys(C.d || {}); const hit = k.find(n => n.toLowerCase() === v) || k.find(n => n.toLowerCase().startsWith(v)) || k.find(n => n.toLowerCase().includes(v)); return hit ? C.d[hit] : null; };
  const jump = code => { const r = document.getElementById('d-' + code); if (!r) return false; resetFilter(); openRow(r); r.classList.remove('hit'); void r.offsetWidth; r.classList.add('hit'); r.scrollIntoView({ behavior: 'smooth', block: 'center' }); return true; };

  // buscador pasaporte -> destino
  const form = $('#check');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const p = form.p.value, d = findDest(form.d.value), url = C.pp[p];
    if (!url) return;
    const here = location.pathname === url || location.pathname === url.replace(/\/$/, '');
    if (here) { if (!d || !jump(d)) { form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); } return; }
    location.href = url + (d ? '#d-' + d : '');
  });

  // filtros de la lista
  const chips = $$('.ix-chips button'), flt = $('#flt'), rows = $$('.ix-row'), none = $('.ix-none');
  let g = 'all';
  const apply = () => { const q = (flt && flt.value || '').trim().toLowerCase(); let n = 0; rows.forEach(r => { const ok = (g === 'all' || r.dataset.g === g) && (!q || r.dataset.n.includes(q)); r.hidden = !ok; if (ok) n++; }); if (none) none.hidden = n > 0; };
  function resetFilter() { g = 'all'; chips.forEach((c, i) => c.setAttribute('aria-pressed', i === 0)); if (flt) flt.value = ''; apply(); }
  chips.forEach(c => c.addEventListener('click', () => { g = c.dataset.f; chips.forEach(x => x.setAttribute('aria-pressed', x === c)); apply(); }));
  if (flt) flt.addEventListener('input', apply);

  if (location.hash.startsWith('#d-')) setTimeout(() => jump(location.hash.slice(3)), 300);
})();
