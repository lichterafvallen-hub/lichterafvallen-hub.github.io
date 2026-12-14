/* Rekenhulp: hoeveel gebruikt je lichaam per dag. De som en de grenzen staan in keuzehulp.js. Niets wordt bewaard. */
(() => {
const $ = q => document.querySelector(q), vorm = $('#reken'), uit = $('#uit'), fout = $('.fout'), door = $('#door'), nl = n => n.toLocaleString('nl-NL');
const alle = n => [...vorm.querySelectorAll(`[name=${n}]:checked`)].map(i => i.value), getal = n => +vorm[n].value.trim().replace(',', '.');
let klaar = false;
vorm.addEventListener('change', e => { fout.hidden = true; const i = e.target; if (i.name === 'zorg' && i.checked) vorm.querySelectorAll('[name=zorg]').forEach(x => { if ((i.value === 'geen') !== (x.value === 'geen')) x.checked = false; }); });
vorm.addEventListener('submit', e => { e.preventDefault(); reken(); });
door.addEventListener('click', e => { if (!klaar) { e.preventDefault(); reken(); } });
const meld = t => { fout.textContent = t; fout.hidden = false; fout.scrollIntoView({block: 'center'}); };
function reken() {
  const zorg = alle('zorg'), leeftijd = getal('leeftijd');
  if (!zorg.length) return meld('Tik bovenaan aan wat klopt. Geldt er niets? Kies dan de onderste.');
  /* bij deze antwoorden rekenen we niet, en hoef je de rest dus ook niet in te vullen */
  if (zorg[0] !== 'geen' || (leeftijd >= 1 && leeftijd < 18)) return toon(KEUZE.energie({leeftijd: leeftijd || 40, zorg}));
  if (!(leeftijd >= 18 && leeftijd <= 100)) return meld('Vul je leeftijd in.');
  if (!alle('geslacht').length) return meld('Kies vrouw of man.');
  const cm = getal('cm'), kg = getal('kg');
  if (!(cm >= 130 && cm <= 220)) return meld('Vul je lengte in centimeters in, tussen 130 en 220.');
  if (!(kg >= 35 && kg <= 250)) return meld('Vul je gewicht in kilo in, tussen 35 en 250.');
  if (!alle('actief').length) return meld('Kies hoeveel je beweegt.');
  toon(KEUZE.energie({geslacht: alle('geslacht')[0], leeftijd, kg, cm, actief: +alle('actief')[0], zorg}));
}
function toon(r) {
  klaar = true;
  if (r.stop) { uit.innerHTML = `<h2>${r.kop}</h2><p>${r.tekst}</p>`; door.textContent = 'Laat mij lekker eten zien'; door.href = '../lekker-eten.html'; }
  else {
    const m = r.minder, gezond = r.waarom === 'gezond', oud = r.waarom === 'oud', lekker = gezond || oud;
    uit.innerHTML = `<h2>Ongeveer ${nl(r.tdee)} kcal per dag</h2><p>Zoveel gebruikt je lichaam. Eet je dat, dan blijft je gewicht ongeveer gelijk.</p>
${m ? `<h2>Rustig minderen</h2><p>Ongeveer ${nl(m.laag)} tot ${nl(m.hoog)} kcal per dag. Ga niet lager dan ongeveer ${nl(r.grens)} kcal zonder huisarts of diëtist.</p><p>Het Voedingscentrum noemt ongeveer een halve kilo per week als rustig tempo. Hoe het bij jou gaat, kan niemand vooraf zeggen.</p>`
    : gezond ? '<h2>Minder eten is niet nodig</h2><p>Je gewicht is goed voor je lengte. Daarom staat hier geen lager getal.</p>' : oud ? '<h2>Goed eten en sterk blijven</h2><p>Afvallen raden we op jouw leeftijd niet aan zonder je huisarts. Daarom staat hier geen lager getal. Lekker en gevarieerd eten en blijven bewegen houden je sterk.</p>' : `<h2>Minder eten raden we niet aan</h2><p>Je komt dan te dicht bij de ondergrens van ongeveer ${nl(r.grens)} kcal. Wil je toch iets aan je gewicht doen? Vraag je huisarts of een diëtist om mee te kijken.</p>`}
<h2>Zo kan een dag eruitzien</h2><p>Samen ongeveer ${nl(r.doel)} kcal. Eet je er iets tussendoor bij? Dan mag een maaltijd wat kleiner.</p>
<ul class="daglijst"><li><b>Ontbijt, ongeveer ${nl(r.dag.ontbijt)} kcal</b>Bijvoorbeeld magere kwark met havermout en fruit</li><li><b>Lunch, ongeveer ${nl(r.dag.lunch)} kcal</b>Bijvoorbeeld volkorenbrood met ei of kip, en rauwe groente</li><li><b>Avondeten, ongeveer ${nl(r.dag.avond)} kcal</b>Bijvoorbeeld een half bord groente, met vis of kip en aardappels of rijst</li></ul>
<h2>Welke portie past hierbij?</h2><p>Begin met een gewone portie. Nog honger? Neem een grote. Precies zeggen kunnen we het niet: we hebben de calorieën van onze recepten niet uitgerekend.</p>
<h2>Eiwit</h2><p>Ongeveer ${r.eiwit} gram per dag (1,2 gram per kilo). Je lichaam gebruikt het om je spieren te houden. Het zit in kwark, eieren, bonen, vis, kip en tofu.</p>`;
    door.textContent = lekker ? 'Laat mij lekker eten zien' : 'Laat mij zes gewone avonden zien'; door.href = lekker ? '../lekker-eten.html' : '../gewoon-afvallen.html#week';
  }
  uit.innerHTML += '<button type="button" class="tik" id="opnieuw">Pas mijn antwoorden aan</button>';
  $('#opnieuw').addEventListener('click', () => { klaar = false; uit.hidden = true; vorm.hidden = false; door.textContent = 'Laat mijn getal zien'; door.href = '#uit'; vorm.scrollIntoView({block: 'start'}); });
  uit.hidden = false; vorm.hidden = true; uit.focus({preventScroll: true}); uit.scrollIntoView({block: 'start'});
}
})();
