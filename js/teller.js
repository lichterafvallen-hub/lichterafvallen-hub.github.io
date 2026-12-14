/* Feestdagen-teller: lijst en sommen van de echte site, rustiger opgemaakt. */
(() => {
const DATA={
  gourmet:{uitleg:"Per 100 gram, ongeveer één portie vlees of vis op de plaat.",items:[
    {id:"kip",n:"Kipfilet naturel",k:110,s:"licht"},
    {id:"bief",n:"Biefstukje",k:130,s:"licht"},
    {id:"varkh",n:"Varkenshaas",k:120,s:"licht"},
    {id:"garn",n:"Garnalen of vis",k:100,s:"licht"},
    {id:"shoarma",n:"Gemarineerde kip of shoarma",k:200,s:"midden",r:"kip"},
    {id:"slavink",n:"Hamburgertje of slavink",k:245,s:"zwaar",r:"bief"},
    {id:"spek",n:"Spekjes of spekrolletjes",k:325,s:"zwaar",r:"varkh"},
    {id:"stok",n:"Stokbrood met kruidenboter (2 snee)",k:260,s:"zwaar",r:"stokkaal"},
    {id:"stokkaal",n:"Stokbrood zonder boter (1 snee)",k:80,s:"licht"},
    {id:"saus",n:"Knoflook- of cocktailsaus (3 el)",k:220,s:"zwaar",r:"yogdip"},
    {id:"yogdip",n:"Yoghurt-knoflookdip (3 el)",k:45,s:"licht"}]},
  borrel:{uitleg:"Per stuk of per handje, zoals je het van een schaal pakt.",items:[
    {id:"groente",n:"Komkommer, wortel, paprika (bakje)",k:20,s:"licht"},
    {id:"hummus",n:"Groente met 2 el hummus",k:80,s:"licht"},
    {id:"kaas",n:"Blokje jonge kaas",k:40,s:"midden"},
    {id:"worst",n:"3 plakjes salami of worst",k:65,s:"midden"},
    {id:"bitter",n:"Bitterbal",k:65,s:"zwaar",r:"toast"},
    {id:"frik",n:"Mini-frikandel of kipnugget",k:55,s:"zwaar",r:"groente"},
    {id:"toast",n:"Toastje roomkaas en zalm",k:60,s:"midden"},
    {id:"chips",n:"Handje chips (25 g)",k:135,s:"zwaar",r:"hummus"},
    {id:"nootjes",n:"Handje borrelnootjes (25 g)",k:140,s:"zwaar",r:"groente"},
    {id:"sauc",n:"Saucijzenbroodje (klein)",k:150,s:"zwaar",r:"toast"}]},
  oudjaar:{uitleg:"Per stuk. In Vlaanderen zijn smoutebollen kleiner dan Nederlandse oliebollen.",items:[
    {id:"smout",n:"Smoutebol (klein)",k:60,s:"licht"},
    {id:"olie",n:"Oliebol zonder krenten",k:200,s:"midden"},
    {id:"oliek",n:"Oliebol met krenten",k:230,s:"midden"},
    {id:"beignet",n:"Appelbeignet",k:250,s:"zwaar",r:"olie"},
    {id:"flap",n:"Appelflap",k:350,s:"zwaar",r:"olie"},
    {id:"berliner",n:"Berliner bol met room",k:380,s:"zwaar",r:"olie"},
    {id:"bubbel",n:"Glas bubbels",k:90,s:"midden"},
    {id:"advocaat",n:"Glas advocaat met slagroom",k:190,s:"zwaar",r:"bubbel"},
    {id:"gluhwein",n:"Glas glühwein",k:160,s:"zwaar",r:"bubbel"}]}
};
const DEEL_URL="https://lichterafvallen-hub.github.io/tools/feestdagen-teller.html?utm_source=doorgestuurd";
const $ = s => document.querySelector(s), nl = n => Math.round(n).toLocaleString('nl-NL'), WOORD = {licht: 'licht', midden: 'gemiddeld', zwaar: 'stevig'};
const telling = {}, alle = {}; let tab = 'gourmet', deelTekst = '';
Object.values(DATA).forEach(g => g.items.forEach(i => alle[i.id] = i));
function teken() {
  const g = DATA[tab]; $('#uitleg').textContent = g.uitleg;
  $('#lijst').innerHTML = g.items.map(i => `<div class="telrij"><span>${i.n}<small>ongeveer ${i.k} kcal, ${WOORD[i.s]}</small></span><span><button type="button" aria-label="Minder ${i.n}" data-min="${i.id}">−</button><output>${telling[i.id] || 0}</output><button type="button" aria-label="Meer ${i.n}" data-plus="${i.id}">+</button></span></div>`).join('');
}
function reken() {
  let tot = 0; const ruilen = [];
  for (const id in telling) { const n = telling[id]; if (!n) continue; const i = alle[id]; tot += n * i.k;
    if (i.r) { const a = alle[i.r], scheelt = n * (i.k - a.k); if (scheelt > 0) ruilen.push({van: i.n, naar: a.n, scheelt}); } }
  const min = Math.round(tot / 5), uur = Math.floor(min / 60);
  $('#totaal').textContent = nl(tot) + ' kcal';
  $('#wandel').textContent = tot ? `Dat is ongeveer ${uur ? uur + ' uur' + (min % 60 ? ' en ' : '') : ''}${min % 60 || !uur ? min % 60 + ' minuten' : ''} wandelen.` : 'Tik hieronder aan wat je eet.';
  deelTekst = 'Mijn feestbord: ongeveer ' + nl(tot) + ' kcal. Wat ligt er op dat van jou?';
  $('#deelrij').hidden = !tot; if (!tot) $('#deelKeuze').hidden = true;
  $('#deelWa').href = 'https://wa.me/?text=' + encodeURIComponent(deelTekst + ' ' + DEEL_URL); $('#deelKopie').textContent = 'Kopieer de tekst';
  ruilen.sort((a, b) => b.scheelt - a.scheelt);
  $('#ruil').innerHTML = ruilen.length ? `<ul>${ruilen.slice(0, 4).map(r => `<li>In plaats van <b>${r.van}</b>: ${r.naar}. Dat scheelt ongeveer ${r.scheelt} kcal.</li>`).join('')}</ul><p>Alles geruild: ongeveer ${nl(ruilen.reduce((s, r) => s + r.scheelt, 0))} kcal minder, en je eet nog steeds gewoon mee.</p>` : '<p>' + (tot ? 'Mooi licht gekozen. Hier valt weinig te ruilen.' : 'Tik iets aan, dan zie je hier welke ruil het meeste scheelt.') + '</p>';
}
document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.tab) { tab = t.dataset.tab; document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-pressed', b === t)); teken(); return; }
  const id = t.dataset.plus || t.dataset.min; if (!id) return;
  telling[id] = Math.max(0, (telling[id] || 0) + (t.dataset.plus ? 1 : -1)); t.parentElement.querySelector('output').textContent = telling[id]; reken();
});
/* alleen het totaal en de link gaan mee. Het event zegt alleen via welke weg er gedeeld is */
const gedeeld = via => { if (window.umami) umami.track('teller-gedeeld', {via}); };
$('#deel').addEventListener('click', async () => {
  if (navigator.share) { try { await navigator.share({text: deelTekst, url: DEEL_URL}); gedeeld('deelmenu'); return; } catch (e) { if (e.name === 'AbortError') return; } }
  $('#deelKeuze').hidden = false; $('#deelWa').focus();
});
$('#deelWa').addEventListener('click', () => gedeeld('whatsapp'));
$('#deelKopie').addEventListener('click', async e => { const k = e.currentTarget; try { await navigator.clipboard.writeText(deelTekst + ' ' + DEEL_URL); k.textContent = 'Gekopieerd'; gedeeld('kopie'); } catch { k.textContent = 'Kopiëren lukt niet'; } });
teken(); reken();
})();
