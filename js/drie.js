/* Lichter. Zonder dit bestand zijn het gewone links. Met dit bestand groeit wat je aantikt uit tot de volgende pagina. */
(() => {
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const {WEG, INHOUD, boodschappen, regel, mensen, aantal} = WEGEN, stil = matchMedia('(prefers-reduced-motion: reduce)');
const onthoud = (k, v) => { try { localStorage.setItem(k, v); } catch {} }, weet = k => { try { return localStorage.getItem(k); } catch { return null; } };
let n = Math.min(8, Math.max(1, +weet('lichter-personen') || 2));

/* klein, gewoon of groot: blijft in deze browser, voor alle recepten */
let portie = {0: 0, 2: 2}[weet('lichter-portie')] ?? 1;

/* ---------- een pagina klaarzetten (ook een pagina die net is opgehaald) ---------- */
const kijk = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('aan'); kijk.unobserve(e.target); } }), {threshold: .12});
function reken(p = document) {
  $$('[data-g]', p).forEach(t => { const keuze = $('.portie', t) ? portie : 1; $$('[data-q]', t).forEach((x, i) => x.textContent = regel(aantal(INHOUD[t.dataset.g].nodig[i], n, keuze), 1)); });
  $$('[data-portie]', p).forEach(b => b.setAttribute('aria-pressed', +b.dataset.portie === portie));
  $$('.eters b', p).forEach(x => x.textContent = mensen(n));
  $$('[data-halen]', p).forEach(u => { const l = boodschappen(u.dataset.halen, n, portie).halen; $$('span', u).forEach((s, i) => s.textContent = l[i]); });
}
function klaar(p) {
  reken(p);
  $$('[data-op]', p).forEach(t => kijk.observe(t));
}
document.addEventListener('click', e => {
  $$('.menu[open]').forEach(m => { if (!m.contains(e.target)) m.open = false; });
  const q = e.target.closest('[data-portie]'); if (q) { portie = +q.dataset.portie; onthoud('lichter-portie', portie); $('.meer', q.parentElement)?.removeAttribute('hidden'); return reken(); }
  const b = e.target.closest('[data-p]'); if (!b) return;
  n = Math.min(8, Math.max(1, n + +b.dataset.p)); onthoud('lichter-personen', n);
  reken();
});

/* ---------- van keuze naar manier ---------- */
const DUUR = 560, UIT = 'cubic-bezier(.6,0,.15,1)', voorraad = {};
let nu = $('.pagina'), door = $('.door'), bezig = null, home = null;
const schoon = u => new URL(u, location.href).href.split('#')[0];
const haal = u => voorraad[u] ||= fetch(u).then(r => { if (!r.ok) throw r.status; return r.text(); }).then(t => { const d = new DOMParser().parseFromString(t, 'text/html'); return {weg: $('.pagina', d).dataset.weg, pagina: $('.pagina', d).outerHTML, door: $('.door', d)?.outerHTML, titel: d.title}; }).catch(f => { delete voorraad[u]; throw f; });
const maak = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };

/* van = wat je aantikte. Beide pagina's liggen even over elkaar: de foto van je keuze wordt de foto van de pagina, de naam wordt de naam in de balk.
   terug = dezelfde weg andersom. Een tik tijdens de beweging maakt hem meteen af. */
function wissel(komt, komtDoor, {van, terug, scroll = 0, na}) {
  const gaat = nu, gaatDoor = door, y = scrollY, a = [], netjes = [], voor = new Map();
  const zet = (e, o) => { if (!e) return; Object.assign(e.style, o); netjes.push(() => Object.keys(o).forEach(q => e.style[q] = '')); };
  const doe = (e, f, o) => e && a.push(e.animate(f, {duration: DUUR, easing: UIT, fill: 'both', ...o}));
  const vak = e => voor.get(e) || e.getBoundingClientRect();
  if (van && !terug) { const m = van.closest('.manier'); for (const e of [van, m, m && $('.beeld', m), m && $('h2', m), $('b', van)]) if (e) voor.set(e, e.getBoundingClientRect()); }
  zet(gaat, {position: 'fixed', top: (terug ? 0 : -y) + 'px', left: 0, right: 0, zIndex: terug ? 2 : 1}); gaat.inert = true;
  gaat.after(komt); zet(komt, {zIndex: terug ? 1 : 2});
  if (gaatDoor) gaatDoor.remove(); if (komtDoor) komt.after(komtDoor);
  nu = komt; door = komtDoor; scrollTo({top: scroll, behavior: 'instant'});
  const weg = terug ? gaat : komt, thuis = terug ? komt : gaat, foto = $('.groot', weg), tab = $('.tab[aria-current]', weg);
  if (stil.matches || !van || !foto) { doe(komt, [{opacity: 0}, {opacity: 1}], {duration: 180}); zet(komt, {zIndex: 3}); }
  else {
    const richting = terug ? {direction: 'reverse'} : {}, deur = van.closest('.manier') || van, naam = $('b', tab);
    const bord = $('.beeld', deur) || deur, titel = $('h2', deur) || $('b', deur);
    /* foto van de keuze -> foto van de pagina */
    const f = vak(foto), b = vak(bord), s = Math.max(b.width / f.width, b.height / f.height), kx = Math.max(0, (f.width - b.width / s) / 2), ky = Math.max(0, (f.height - b.height / s) / 2);
    zet($('.open', weg), {background: 'none', position: 'relative', zIndex: 5}); zet(foto, {background: 'none'});
    doe(foto, [{transform: `translate(${b.left + b.width / 2 - f.left - f.width / 2}px,${b.top + b.height / 2 - f.top - f.height / 2}px) scale(${s})`, clipPath: `inset(${ky}px ${kx}px)`}, {transform: 'none', clipPath: 'inset(0px 0px)'}], richting);
    doe(foto, [{opacity: 0}, {opacity: 1, offset: .25}, {opacity: 1}], {...richting, easing: 'linear'});
    /* naam -> naam in de balk */
    const p = vak(naam), q = vak(titel), z = parseFloat(getComputedStyle(titel).fontSize) / parseFloat(getComputedStyle(naam).fontSize);
    zet(naam, {transformOrigin: '0 0', position: 'relative', zIndex: 1}); zet($('.baan', weg), {zIndex: 6}); zet(titel, {visibility: 'hidden'});
    doe(naam, [{transform: `translate(${q.left - p.left}px,${q.top - p.top}px) scale(${z})`}, {transform: 'none'}], {...richting, easing: terug ? UIT : 'cubic-bezier(.45,0,.15,1)'});
    /* de kleur van je keuze vult even het hele scherm en blijft daarna over in de balk */
    const vlak = document.createElement('i'), r = vak(deur);
    zet(tab, {position: 'relative', background: 'none', zIndex: 1}); zet($('.baan', weg), {background: 'none'}); zet($('.top', weg), {zIndex: 7});
    Object.assign(vlak.style, {position: 'fixed', zIndex: 0, inset: 0, background: 'var(--kleur)'}); vlak.className = 'k-' + weg.dataset.weg; weg.prepend(vlak); netjes.push(() => vlak.remove());
    const H = innerHeight, B = innerWidth, knip = (b, o, l, k) => ({clipPath: `inset(${Math.max(0, b)}px ${Math.max(0, B - k)}px ${Math.max(0, H - o)}px ${Math.max(0, l)}px)`});
    doe(vlak, [knip(r.top, r.bottom, r.left, r.right), {...knip(0, H, 0, B), offset: .35}, knip(0, H, 0, B)], {...richting, easing: 'linear'});
    zet($('.tekst', weg), {background: 'var(--licht)'}); $$('.tab:not([aria-current])', weg).forEach(e => zet(e, {background: 'var(--teal)'}));
    /* de rest: wat weggaat vervaagt eerst, wat komt volgt */
    const uit = [{opacity: 1}, {opacity: 0, offset: .4}, {opacity: 0}], aan = [{opacity: 0}, {opacity: 0, offset: .35}, {opacity: 1}], lijn = {easing: 'linear'};
    [...$$('.top, .tekst, .voet, .tab:not([aria-current])', weg), terug ? null : komtDoor].forEach(e => doe(e, terug ? uit : aan, lijn));
    $$('.top, .hallo, .weetniet, .manier, .voet, .tab, .open', thuis).filter(e => !e.contains(deur) && !deur.contains(e)).forEach(e => doe(e, terug ? aan : uit, lijn));
    doe(deur, terug ? [{opacity: 0}, {opacity: 0, offset: .85}, {opacity: 1}] : [{opacity: 1}, {opacity: 0, offset: .15}, {opacity: 0}], lijn);
  }
  let af = false;
  bezig = () => { if (af) return; af = true; bezig = null; a.forEach(x => x.cancel()); gaat.remove(); gaat.inert = false; netjes.forEach(x => x()); na?.(); };
  Promise.all(a.map(x => x.finished)).then(() => bezig?.(), () => {});
}
async function ga(u, van, {terug = false, duw = true} = {}) {
  const doel = schoon(u); let d;
  try { d = await Promise.race([haal(doel), new Promise((_, nee) => setTimeout(nee, 900))]); } catch { location.href = u; return; }
  bezig?.();
  const was = nu.dataset.weg, naarHuis = d.weg === 'home' && was !== 'home';
  if (was === d.weg) return;
  if (was === 'home') home = {el: nu, y: scrollY, van};
  if (duw) history.pushState(null, '', u);
  document.title = d.titel;
  const komt = naarHuis && home ? home.el : maak(d.pagina), bron = naarHuis ? (home?.van?.dataset.weg === was ? home.van : $(`.tab[data-weg="${was}"]`, komt)) : van;
  if (!naarHuis || !home) klaar(komt);
  wissel(komt, d.door ? maak(d.door) : null, {van: bron || (naarHuis ? null : $(`.tab[data-weg="${d.weg}"]`, nu)), terug: naarHuis, scroll: naarHuis && home?.van === bron ? home.y : 0,
    na: () => { const h = $('h1', nu); h.tabIndex = -1; h.style.outline = 0; h.focus({preventScroll: true}); }});
}
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[data-weg], .logo'); if (!a || !nu || location.protocol === 'file:' || e.metaKey || e.ctrlKey || e.shiftKey) return;
  if (a.getAttribute('aria-current')) { e.preventDefault(); scrollTo({top: 0, behavior: stil.matches ? 'auto' : 'smooth'}); return; }
  if (!nu) return;
  e.preventDefault(); ga(a.href, a);
});
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('#door,[data-print]'); if (!a) return; const h = a.getAttribute('href');
  if (h === '#print' || a.hasAttribute('data-print')) { e.preventDefault(); print(); return; }
  const doel = a.dataset.stappen && $(h); if (!doel) return;
  e.preventDefault(); doel.scrollIntoView({behavior: stil.matches ? 'auto' : 'smooth', block: 'start'}); doel.tabIndex = -1; doel.style.outline = 0; doel.focus({preventScroll: true});
});
/* op papier hoort de boodschappenlijst er altijd bij */
addEventListener('beforeprint', () => { const d = $('details#halen'); if (d) d.open = true; });
document.addEventListener('keydown', e => { const m = $('.menu[open]'); if (e.key === 'Escape' && m) { m.open = false; $('summary', m).focus(); } });

/* ---------- startgids: aanmelden bij Brevo. Eén formulier; het vinkje vult het veld TIPS. Daarna naar de bedankpagina ----------
   Buiten de echte site, of zolang BREVO_LICHTER_URL nog niet is ingevuld, sturen we niets en tonen we alleen de bevestiging. Zonder JavaScript gaat het formulier gewoon naar Brevo. */
$$('form.aanmeld').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault(); if (f.email_address_check && f.email_address_check.value) return;
  const tips = f.TIPS && f.TIPS.checked ? 'ja' : 'nee';
  if (!location.hostname.endsWith('github.io') || f.action.includes('BREVO_LICHTER_URL')) { f.classList.add('klaar'); return; }
  const b = $('button[type=submit]', f); if (b) { b.disabled = true; b.textContent = 'Even geduld…'; }
  const ga = () => location.href = 'bedankt-gids.html?tips=' + tips;
  const doel = tips === 'ja' && f.dataset.tips ? f.dataset.tips : f.action;
  fetch(doel + (doel.includes('?') ? '&' : '?') + 'isAjax=1', {method: 'POST', body: new FormData(f), mode: 'no-cors'}).then(ga, ga);
}));
if ($('#geen-tips') && new URLSearchParams(location.search).get('tips') === 'nee') $('#geen-tips').hidden = false;
/* ---------- losse pagina's: vinkjes van de startgids, wissen, contact ---------- */
const gids = () => JSON.parse(weet('lichter-gids') || '{}'), telgids = () => { const t = $('#gids-tel'); if (t) t.textContent = $$('.dag input:checked').length + ' van de 7 dagen gedaan'; };
const weg = k => { try { localStorage.removeItem(k); } catch {} };
$$('[data-vink]').forEach(i => { i.checked = !!gids()[i.dataset.vink]; i.addEventListener('change', () => { onthoud('lichter-gids', JSON.stringify({...gids(), [i.dataset.vink]: i.checked})); telgids(); }); }); telgids();
$('#gids-reset')?.addEventListener('click', () => { weg('lichter-gids'); $$('[data-vink]').forEach(i => i.checked = false); telgids(); });
$('#wis')?.addEventListener('click', () => { ['lichter-keuze', 'lichter-personen', 'lichter-portie', 'lichter-gids', 'lichter-maten'].forEach(weg); $('#wis-klaar').textContent = 'Gewist.'; });
if (!nu) { reken(); return; }
/* oude adressen met een # op home blijven werken */
const OUD = {test: 'kiezen.html', brood: WEG.keto.url, keto: WEG.keto.url, alles: WEG.gewoon.url, koken: 'recepten.html', bewegen: WEG.bewegen.url}, oud = nu.dataset.weg === 'home' && OUD[location.hash.slice(1).replace(/^test.*/, 'test')];
if (oud) { location.replace(oud); return; }
addEventListener('popstate', () => ga(location.href, null, {duw: false}));
history.scrollRestoration = 'manual';
klaar(nu);
/* de andere manieren alvast ophalen, zodat een tik meteen reageert */
addEventListener('load', () => setTimeout(() => [...Object.values(WEG).map(w => w.url), 'index.html'].forEach(u => haal(schoon(u)).catch(() => {})), 300));
})();

/* Kerstslinger: alleen van 1 december tot en met 6 januari, daarna vanzelf weg */
(() => {
  const nu = new Date(), m = nu.getMonth(), d = nu.getDate(); if (!(m === 11 || (m === 0 && d <= 6))) return;
  const top = document.querySelector(".top"); if (!top) return;
  const KLEUR = ["#f4bd3e", "#d0291a", "#2b7746", "#9bcfe8"], ns = "http://www.w3.org/2000/svg";
  const maak = () => {
    let rand = document.querySelector(".kerst-rand"); if (!rand) { rand = document.createElement("div"); rand.className = "kerst-rand"; rand.setAttribute("aria-hidden", "true"); top.after(rand); } rand.innerHTML = "";
    const b = top.clientWidth, h = 34, boog = 120, n = Math.max(2, Math.round(b / boog)), s = b / n;
    const svg = document.createElementNS(ns, "svg"); svg.setAttribute("class", "kerst"); svg.setAttribute("viewBox", `0 0 ${b} 46`); svg.setAttribute("aria-hidden", "true");
    let d = "M0 2"; for (let i = 0; i < n; i++) d += ` Q${s * i + s / 2} 22 ${s * (i + 1)} 2`;
    svg.innerHTML = "<defs>" + KLEUR.map((c, i) => `<radialGradient id="gl${i}"><stop offset="0" stop-color="${c}" stop-opacity=".85"/><stop offset=".35" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join("") + "</defs>";
    const draad = document.createElementNS(ns, "path"); draad.setAttribute("d", d); draad.setAttribute("class", "draad"); svg.appendChild(draad);
    const lengte = draad.getTotalLength(), stap = 34; let k = 0; const ballen = [.58, .66, .74].map(x => b * x);
    for (let l = stap / 2; l < lengte; l += stap, k++) {
      const p = draad.getPointAtLength(l); if (ballen.some(x => Math.abs(x - p.x) < 14)) { k++; continue; } const q = draad.getPointAtLength(Math.min(l + 1, lengte)), hoek = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
      const g = document.createElementNS(ns, "g"); g.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${hoek * .4})`);
      const kl = KLEUR[k % 4], vertraag = (k * 0.73) % 3; g.innerHTML = `<circle class="gloed" cx="0" cy="10" r="15" fill="url(#gl${k % 4})" style="animation-delay:${vertraag}s"/><rect x="-2.2" y="0" width="4.4" height="4" rx="1" fill="#0d2427"/><ellipse class="lamp" cx="0" cy="9.5" rx="3.8" ry="6.2" fill="${kl}" style="animation-delay:${vertraag}s"/><ellipse cx="-.8" cy="8.5" rx="1.4" ry="2.6" fill="#fffbe8" opacity=".9"/>`;
      svg.appendChild(g);
    }
    /* drie kerstballen rechts, aan een draadje */
    [[.58, 5, 6.5, 0], [.66, 9, 8, 1], [.74, 3, 6, 2]].forEach(([x, lang, r, c], i) => {
      const px = Math.round(b * x), p = draad.getPointAtLength(lengte * x), g = document.createElementNS(ns, "g");
      g.setAttribute("class", "bal"); g.style.transformOrigin = `${px}px ${p.y}px`; g.style.animationDelay = `${i * .9}s`;
      const kl = ["#d0291a", "#f4bd3e", "#2b7746"][c];
      g.innerHTML = `<line x1="${px}" y1="${p.y}" x2="${px}" y2="${p.y + lang}" stroke="#0d2427" stroke-width="1"/><rect x="${px - 2.5}" y="${p.y + lang - 1}" width="5" height="4" rx="1" fill="#c9a24a"/><circle cx="${px}" cy="${p.y + lang + 3 + r}" r="${r}" fill="${kl}"/><circle cx="${px - r * .35}" cy="${p.y + lang + 3 + r * .6}" r="${r * .28}" fill="#fff" opacity=".55"/>`;
      svg.appendChild(g);
    });
    rand.appendChild(svg);
  };
  maak(); let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(maak, 150); });
})();
