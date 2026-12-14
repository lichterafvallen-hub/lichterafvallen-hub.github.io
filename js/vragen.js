/* de 3 vragen van één onderwerp. Wat eruit komt staat in koppel.js. Niets wordt bewaard. */
(() => {
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const vorm = $('#testvorm'), uit = $('#uitslag'), velden = $$('fieldset', vorm), fout = $('.fout', vorm), door = $('#door'), V = KOPPEL.VRAGEN[vorm.dataset.pad];
const antw = n => $(`[name=${V.vragen[n - 1].naam}]:checked`, vorm)?.value;
let vraag = 1;
function toon(n) {
  vraag = n; vorm.hidden = n > 3; uit.hidden = n < 4; fout.hidden = true; $('.vooraf').hidden = n > 1;
  if (n > 3) {
    const r = V.uit(Object.fromEntries(V.vragen.map((v, i) => [v.naam, antw(i + 1)])));
    uit.innerHTML = `<h2>Begin gratis</h2><p>${r.tekst}</p><ul class="rijen">${WEGEN.kaart(r.gratis)}</ul><h2>Wil je meer?</h2>${$('#plan-' + r.plan).innerHTML}<p><a class="tik" href="#vraag-1">Doe de vragen opnieuw</a></p>`;
    door.textContent = 'Begin gratis'; door.href = WEGEN.adres(r.gratis);
  } else { velden.forEach((f, i) => f.hidden = i !== n - 1); door.textContent = n < 3 ? 'Verder' : 'Laat zien wat past'; door.href = '#verder'; }
  const e = n > 3 ? uit : velden[n - 1]; e.tabIndex = -1; if (location.hash) e.focus({preventScroll: true}); scrollTo(0, 0);
}
/* elke vraag heeft een eigen adres, dus Terug gaat één vraag terug */
function lees() {
  const h = location.hash, n = h === '#uitslag' ? 4 : +h.slice(7) || 1;
  if ([1, 2, 3].slice(0, n - 1).every(antw)) toon(n); else { history.replaceState(null, '', '#vraag-1'); toon(1); }
}
const verder = () => { if (!antw(vraag)) { fout.textContent = 'Kies eerst een antwoord.'; fout.hidden = false; fout.scrollIntoView({block: 'center'}); return; } location.hash = vraag === 3 ? '#uitslag' : '#vraag-' + (vraag + 1); };
door.addEventListener('click', e => { if (vraag < 4) { e.preventDefault(); verder(); } });
vorm.addEventListener('submit', e => { e.preventDefault(); verder(); });
vorm.addEventListener('change', () => fout.hidden = true);
uit.addEventListener('click', e => { if (e.target.closest('.tik')) vorm.reset(); });
addEventListener('hashchange', lees); lees();
})();
