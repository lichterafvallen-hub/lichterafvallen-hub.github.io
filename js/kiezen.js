/* "Ik weet het nog niet": drie vragen, daarna door naar het onderwerp. Wat eruit komt staat in keuzehulp.js. Niets hiervan wordt bewaard. */
(() => {
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)], {WEG} = LICHTER;
const vorm = $('#testvorm'), uit = $('#uitslag'), velden = $$('fieldset', vorm), fout = $('.fout', vorm), door = $('#door');
const antw = n => $$(`[name=${n}]:checked`, vorm).map(i => i.value);
let vraag = 1;
const antwoorden = () => ({leeftijd: antw('leeftijd')[0], zorg: antw('zorg'), wens: antw('wens')[0]});
/* klopt het antwoord op vraag n? geeft de foutzin, of niets */
const mis = n => {
  if (n === 2) return antw('zorg').length ? '' : 'Tik aan wat klopt. Geldt er niets? Kies dan de onderste.';
  return antw(n === 1 ? 'leeftijd' : 'wens').length ? '' : 'Kies eerst een antwoord.';
};
/* jonger dan 18, zwanger, een eetstoornis of al een goed gewicht: dan stoppen de vragen */
const stopt = n => (n === 1 && antw('leeftijd')[0] === '17') || (n === 2 && antw('zorg').some(z => ['zwanger', 'eet', 'slank'].includes(z)));
const meld = t => { fout.textContent = t; fout.hidden = false; fout.scrollIntoView({block: 'center'}); };
function toon(n) {
  vraag = n; vorm.hidden = n === 4; uit.hidden = n < 4; fout.hidden = true; $('.sub', vorm).hidden = n > 1;
  if (n === 4) {
    const a = KEUZE.advies(antwoorden()), w = WEG[a.pad];
    uit.className = w ? 'k-' + a.pad : '';
    uit.innerHTML = `<h2>${w ? 'Probeer ' + WEGEN.klein(w.naam) : a.kop}</h2>${a.tekst.map(t => `<p>${t}</p>`).join('')}<p><a class="tik" href="#vraag-1">Doe de vragen opnieuw</a></p>`;
    door.textContent = w ? 'Ga naar ' + WEGEN.klein(w.naam) : 'Laat mij lekker eten zien'; door.href = w ? w.url : 'lekker-eten.html';
  } else { velden.forEach(f => f.hidden = +f.dataset.q !== n); door.textContent = n < 3 ? 'Verder' : 'Laat zien wat past'; door.href = '#verder'; }
  const e = n === 4 ? uit : velden[n - 1]; e.tabIndex = -1; if (location.hash) e.focus({preventScroll: true}); scrollTo(0, 0);
}
/* elke vraag heeft een eigen adres, dus Terug gaat één vraag terug. Zijn de antwoorden ervoor er niet, dan opnieuw bij vraag 1 */
function lees() {
  const h = location.hash, n = h === '#uitslag' ? 4 : +h.slice(7) || 1;
  if (n === 1) return toon(1);
  const kan = n === 4 ? stopt(1) || (!mis(1) && stopt(2)) || [1, 2, 3].every(v => !mis(v)) : [1, 2, 3].slice(0, n - 1).every(v => !mis(v) && !stopt(v));
  if (kan) toon(n); else { history.replaceState(null, '', '#vraag-1'); toon(1); }
}
const verder = () => { const f = mis(vraag); if (f) return meld(f); location.hash = vraag === 3 || stopt(vraag) ? '#uitslag' : '#vraag-' + (vraag + 1); };
door.addEventListener('click', e => { if (vraag < 4) { e.preventDefault(); verder(); } });
vorm.addEventListener('submit', e => { e.preventDefault(); verder(); });
uit.addEventListener('click', e => { if (e.target.closest('.tik')) vorm.reset(); });
vorm.addEventListener('change', e => {
  fout.hidden = true; const i = e.target;
  if (i.name === 'zorg' && i.checked) $$('[name=zorg]', vorm).forEach(x => { if ((i.value === 'geen') !== (x.value === 'geen')) x.checked = false; });
});
addEventListener('hashchange', lees); lees();
})();
