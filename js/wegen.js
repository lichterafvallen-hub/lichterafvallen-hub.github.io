/* Maakt van inhoud.js de stukken die je ziet: recept, oefening, week, boodschappenlijst en kaart.
   Werkt in de bouw (zodat alles er ook zonder script staat) en in de browser (aantal eters, portie). */
(root => {
const {WEG, WEEK, INHOUD, MET, ETEN} = typeof module !== 'undefined' ? require('./inhoud.js') : root.LICHTER;
const getal = q => { const h = Math.floor(q), b = q - h; return b ? (h || '') + '½' : '' + h; };
const regel = ([q, een, meer], n) => q === null ? een : getal(q * n) + ' ' + (q * n > 1 ? meer || een : een || meer);
/* ---------- hoeveel eet je? 0 = klein, 1 = gewoon, 2 = groot. Alleen wat vult verandert; groente, olie en kaas blijven gelijk (20 dec: behalve rode kool, want daar is de groente zelf het gerecht).
   Gram: op 5 of 10 rond. Eieren en aardappels: hele stuks. Brood, wraps en blikken: halve. Vis en biefstuk: een kleiner of groter stuk. ---------- */
const VULT = {pasta: 'gram', rijst: 'gram', noedels: 'gram', boekweit: 'gram', kip: 'gram', soepballetjes: 'gram', kwark: 'gram', 'rode kool': 'gram', zalm: 'stuk', kabeljauw: 'stuk', biefstuk: 'stuk', eieren: 1, aardappels: 1, brood: .5, wraps: .5, bonen: .5, kikkererwten: .5};
const PORTIES = [['Klein', .75], ['Gewoon', 1], ['Groot', 1.25]];
function aantal([q, een, meer, naam], n, portie = 1) {
  const soort = VULT[naam], f = PORTIES[portie][1];
  if (q === null || !soort || portie === 1) return [q === null ? null : q * n, een, meer, naam];
  if (soort === 'gram') { const g = q * n * f, stap = g < 100 ? 5 : 10; return [Math.round(g / stap) * stap, een, meer, naam]; }
  if (soort === 'stuk') { const g = portie ? '125 gram' : '75 gram'; return [q * n, een.replace('100 gram', g), meer.replace('100 gram', g), naam]; }
  const t = q * n * f / soort;
  return [portie ? Math.ceil(t) * soort : naam === 'wraps' ? q * n : Math.max(Math.floor(t), 1) * soort, een, meer, naam];
}
const klein = s => s.charAt(0).toLowerCase() + s.slice(1), groot = s => s.charAt(0).toUpperCase() + s.slice(1);
const mensen = n => n === 1 ? '1 persoon' : n + ' personen';
const MAP = {recept: 'recept/', oefening: 'oefening/', artikel: 'uitleg/'};
const adres = id => { const x = INHOUD[id]; return x.link || x.url || MAP[x.soort] + id + '.html'; };
const beeld = (x, p, extra = '') => `<img src="${p}foto/${x.foto}-900.webp" alt="${x.alt || ''}" style="object-position:${x.pos || '50% 50%'}"${extra}>`;

/* ---------- tekeningen in linosnede (bron en regels: tekening/STIJL.md) ----------
   Elke handeling heeft één tekening, en die komt in een recept maar één keer voor. */
const teken = (naam, p = '', alt = '') => `<img class="lino" src="${p}tekening/${naam}.svg" width="600" height="600" alt="${alt}" loading="lazy" decoding="async">`;
const DOEN = [['oven', /in de oven|\boven op\b/i], ['mes', /snijd|schaaf/i], ['kookpan', /kook|pruttel/i], ['pan', /\bbak\b/i]];
const stappen = (maak, p) => { const op = new Set(); return maak.map(m => { const w = DOEN.map(([n, r]) => [n, m.search(r)]).filter(([n, i]) => i > -1 && !op.has(n)).sort((a, b) => a[1] - b[1])[0]; if (w) op.add(w[0]); const t = w && (w[0] !== 'pan' ? w[0] : /\bei(eren)?\b/.test(m) ? 'pan' : 'bakken'); return `<li${w ? ' class="met"' : ''}>${w ? teken(t, p) : ''}${m}</li>`; }).join(''); };

/* ---------- recept ---------- */
const eters = n => `<p class="eters" role="group" aria-label="Voor hoeveel mensen kook je?"><button type="button" data-p="-1" aria-label="Een persoon minder">−</button><b aria-live="polite">${mensen(n)}</b><button type="button" data-p="1" aria-label="Een persoon meer">+</button></p>`;
const portie = (p, uitleg = true) => `<div class="portie" role="group" aria-label="Portie"><b>Portie</b>${PORTIES.map(([t], i) => `<button type="button" data-portie="${i}" aria-pressed="${i === 1}">${t}</button>`).join('')}${uitleg ? `<p class="meer" hidden>Ben je groter of beweeg je veel? Dan heb je meer nodig. Ben je kleiner? Dan minder. <a href="${p}tools/caloriebehoefte.html">Reken uit wat bij jou past</a></p>` : ''}</div>`;
/* kies = false: zonder portiekeuze en zonder rekenhulp, voor de rustige pagina lekker-eten */
const recept = (id, n, p = '', kies = true) => { const g = INHOUD[id]; return `<div class="koken" id="doen"${g.vast ? '' : ` data-g="${id}"`}><p class="duur">${g.tijd} minuten</p>${g.vast ? `<p class="duur">${g.vast}</p>` : eters(n)}${g.kcal ? `<p class="kcal">Ongeveer ${g.kcal} kcal per ${g.vast ? "kom" : "persoon"} (gewone portie, geschat)</p>` : ""}
<ul class="nodig">${g.nodig.map(x => `<li><label><input type="checkbox"><span data-q>${regel(x, g.vast ? 1 : n)}</span></label></li>`).join('')}</ul>${!kies ? '' : g.vast ? '<p class="tip">Kleine portie: 1 kom. Grote portie: 2 kommen.</p>' : portie(p)}
<ol class="maak">${stappen(g.maak, p)}</ol><p class="tip">${g.tip}</p></div>`; };
/* ---------- oefening ---------- */
const stuk = (x, kop, t = '') => `<li>${t}${kop ? `<b>${x.naam}</b>` : ''}<p>${x.doe}</p><p class="licht"><b>Makkelijker:</b> ${klein(x.licht)}</p></li>`;
const oefening = (id, p = '') => { const x = INHOUD[id]; return `<ol class="oefen${x.samen ? '' : ' enkel'}" id="doen">${x.samen ? x.samen.map(s => stuk(INHOUD[s], true, teken(s, p))).join('') : stuk(x, false, x.teken ? teken(x.teken, p) : '')}</ol><p class="tip">Doet het zeer? Stop dan. Blijft het zeer doen? Bel je huisarts of fysiotherapeut.</p>`; };
const blok = (id, n, p) => INHOUD[id].soort === 'recept' ? recept(id, n, p) : oefening(id, p);

const waarschuwing = (k, p) => WEG[k].let ? `<p class="let">${WEG[k].let}${k === 'keto' ? ` <a href="${p}uitleg/keto.html#voorwie">Hele lijst</a>` : ''}</p>` : '';
/* ---------- de pagina van één recept of oefening ---------- */
function open(k, id, {n = 2, p = ''} = {}) {
  const x = INHOUD[id];
  return `<figure class="groot">${beeld(x, p, ` srcset="${p}foto/${x.foto}-900.webp 900w, ${p}foto/${x.foto}-1400.webp 1400w" sizes="(max-width:900px) 100vw, 50vw" fetchpriority="high"`)}</figure>
<div class="tekst"><h1>${x.naam}</h1>${waarschuwing(k, p)}\n${blok(id, n, p)}</div>`;
}
/* ---------- één kaart voor alles: recept, oefening, artikel, video en plan ---------- */
const SOORT = {recept: 'Recept', oefening: 'Oefening', artikel: 'Om te lezen', video: 'Video'};
const kaart = (id, {p = '', boven, naam, beeld = true} = {}) => { const x = INHOUD[id], klus = !naam && x.soort !== 'artikel' && x.tijd ? `${x.tijd} ${x.tijd === 1 ? 'minuut' : 'minuten'}` : '';
  return `<li><a class="rij" href="${p}${adres(id)}"${x.link ? ' target="_blank" rel="noopener"' : ''}${x.teken ? `><img class="lino" src="${p}tekening/${x.teken}.svg" width="96" height="96" alt="" loading="lazy">` : beeld ? `><img src="${p}foto/${x.foto}-300.webp" width="96" height="80" alt="" loading="lazy" style="object-position:${x.pos || '50% 50%'}">` : '>'}<span>${boven === '' ? '' : `<small>${[boven === false ? '' : boven || SOORT[x.soort], klus].filter(Boolean).join(', ')}</small>`}<b>${naam || x.naam}</b></span></a></li>`; };

/* ---------- hierna: altijd iets van een andere soort erbij, en nooit keto en gewoon eten door elkaar ---------- */
function hierna(id, p = '', {straks = [], niet = ''} = {}) {
  const x = INHOUD[id], foto = new Set([x.foto]), rij = i => { const b = !foto.has(INHOUD[i].foto); foto.add(INHOUD[i].foto); return kaart(i, {p, beeld: b}); };
  const l = x.soort === 'recept' ? [...straks, MET[id]] : x.soort === 'oefening' ? [...straks, MET[id], ETEN[id]] : x.label[0] === 'bewegen' ? [MET[id], ETEN[MET[id]]] : [MET[id]];
  return `<ul class="rijen">${[...new Set(l)].filter(i => INHOUD[i] && !(niet && niet.includes(adres(i)))).map(rij).join('')}</ul>`;
}
/* ---------- boodschappen: precies de gerechten van de week. Wat je vaak al hebt, staat eronder ---------- */
const KAST = ['olijfolie', 'citroen en sesamzaad', 'chilipoeder', 'kerrie', 'paprikapoeder', 'mosterd'];
function boodschappen(k, n, portie = 1) {
  const som = new Map(), kast = new Set(['peper en zout']);
  for (const s of WEEK[k]) { const g = INHOUD[s]; if (!g || g.soort !== 'recept') continue;
    for (const r of g.nodig) { const [q, een, meer, naam] = g.vast ? r : aantal(r, n, portie);
      if (KAST.includes(naam)) { kast.add(naam); continue; }
      const sl = meer || een, x = som.get(sl) || {q: 0, een, meer}; x.q = q === null ? null : x.q + q; som.set(sl, x);
    } }
  return {halen: [...som.values()].map(x => regel([x.q === null ? null : Math.ceil(x.q), x.een, x.meer], 1)), kast: [...kast]};
}
const uit = {PORTIES, VULT, aantal, portie, hierna, teken, WEG, WEEK, INHOUD, regel, klein, groot, mensen, adres, eters, recept, oefening, blok, open, kaart, boodschappen};
if (typeof module !== 'undefined') module.exports = uit; else root.WEGEN = uit;
})(this);
