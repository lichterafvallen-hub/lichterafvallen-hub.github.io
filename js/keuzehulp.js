/* Wat we adviseren na de vragen, en wat de rekenhulp mag laten zien. Eén plek, zodat de grenzen overal gelijk zijn.
   Getest met test-keuzehulp.cjs (alle combinaties). Verander je hier iets, draai die test opnieuw. */
(root => {
/* vanaf 70 jaar gelden ruimere grenzen voor een gezond gewicht */
const grenzen = oud => oud ? [22, 28, 30] : [18.5, 25, 30];
const ZIEK = ['diabetes', 'medicijnen', 'nierlever'];
const bmi = (kg, cm) => kg && cm ? kg / (cm / 100) ** 2 : null;

/* leeftijd: '17' '18' '50' '70'. zorg: lijst met zwanger, eet, diabetes, medicijnen, nierlever, slank, geen. wens: alles brood koken bewegen keto. kg en cm mogen leeg zijn */
function advies({leeftijd, zorg = [], wens, kg = null, cm = null}) {
  const heeft = z => zorg.includes(z), ziek = ZIEK.some(heeft), lekker = (kop, ...tekst) => ({soort: 'lekker', kop, tekst});
  if (leeftijd === '17') return lekker('Lekker eten, daar begint het mee', 'Lichter is gemaakt voor volwassenen. Jij groeit nog, en daar heb je genoeg eten voor nodig.', 'Zit je ergens mee over eten of je lichaam? Praat erover met iemand die je vertrouwt, of met je huisarts.', ...(heeft('zwanger') ? ['Ben je zwanger? Je verloskundige helpt je graag.'] : []));
  if (heeft('eet')) return lekker('Eten mag hier gewoon fijn zijn', 'Met een eetstoornis, ook van vroeger, zijn regels over eten geen goed idee. Die krijg je hier dus niet.', 'Merk je dat eten je zorgen geeft? Je huisarts denkt graag met je mee.', ...(heeft('zwanger') ? ['Vertel het ook aan je verloskundige.'] : []));
  if (heeft('zwanger')) return lekker('Goed voor jezelf zorgen gaat nu voor', 'Je lichaam is hard aan het werk. Eet gevarieerd en genoeg.', 'Vragen over wat je wel en niet kunt eten? Je verloskundige of huisarts weet het.', 'Let bij deze recepten op: bak vis, vlees en ei goed gaar.');
  if (heeft('slank')) return lekker('Je gewicht is goed zoals het is', 'Er hoeft niets af. Lekker eten mag natuurlijk altijd.', ...(ziek ? ['Ben je ziek of gebruik je medicijnen? Overleg met je huisarts voor je anders gaat eten.'] : []));
  const oud = leeftijd === '70', [laag, hoog, zwaar] = grenzen(oud), b = bmi(kg, cm), arts = ziek ? ['Je hebt een ziekte of gebruikt medicijnen. Wil je anders gaan eten? Overleg dan eerst met je huisarts.'] : [];
  if (b !== null && b < laag) return lekker('Eet vooral lekker en genoeg', 'Je bent licht voor je lengte. Goed eten is nu het belangrijkst.', ziek ? arts[0] : 'Ben je zonder reden lichter geworden, of heb je weinig trek? Ga dan even langs je huisarts.');
  /* 70 of ouder en net boven de grens: niets moois beloven, maar ook niet op dieet sturen */
  if (b !== null && oud && b >= hoog && b < zwaar) return lekker('Goed eten en sterk blijven, daar gaat het om', 'Afvallen raden we op jouw leeftijd niet aan zonder je huisarts. Wil je het toch? Vraag dan eerst wat bij je past.', 'Lekker en gevarieerd eten en blijven bewegen houden je sterk.', ...arts);
  if (b !== null && b < hoog) return lekker('Je gewicht is goed zoals het is', 'Er hoeft niets af. Lekker eten mag natuurlijk altijd.', ...arts);
  /* keto alleen als je er zelf om vraagt, en nooit bij ziekte, medicijnen of vanaf 70 jaar */
  const streng = wens === 'keto', mag = streng && !ziek && !oud, pad = wens === 'bewegen' ? 'bewegen' : mag ? 'keto' : 'gewoon', tekst = [...arts];
  if (streng && ziek) tekst.push('Keto past niet bij elke ziekte of elk medicijn. Daarom beginnen we hier met gewoon eten.');
  else if (streng && !mag) tekst.push('Keto is streng. Op jouw leeftijd raden we het niet aan zonder je huisarts. Gewoon eten is een fijn begin.');
  if (b === null) tekst.push('Weet je niet zeker of afvallen bij je past? Vraag het je huisarts.');
  else if (b >= zwaar && !ziek) tekst.push('Je huisarts of een diëtist kan goed met je meekijken. Dan hoef je het niet alleen uit te zoeken.');
  if (pad === 'keto') tekst.push('Bij keto eet je bijna geen brood, pasta, rijst en suiker. Eén gerecht proberen kan gewoon. Wil je langer zo eten? Doe dat samen met een diëtist.');
  if (wens === 'brood') tekst.push('Minder brood of pasta? Neem de helft, en vul je bord aan met groente.');
  if (wens === 'koken') tekst.push('Er staan makkelijke recepten klaar, met een boodschappenlijst erbij.');
  if (!tekst.length) tekst.push('Begin met één avond. Haast is niet nodig.');
  return {soort: 'pad', pad, kop: null, tekst};
}

/* rekenhulp: hoeveel energie gebruikt je lichaam (Mifflin-St Jeor, net als op de echte site) */
const rond = (n, stap) => Math.round(n / stap) * stap;
function energie({geslacht, leeftijd, kg, cm, actief, zorg = []}) {
  const stop = (kop, tekst) => ({stop: true, kop, tekst});
  if (leeftijd < 18) return stop('Deze rekenhulp is voor volwassenen', 'Jij groeit nog, dus deze som klopt niet voor jou. Heb je vragen over eten of je lichaam? Vraag het je huisarts.');
  if (zorg.includes('eet')) return stop('Een getal helpt hier niet', 'Met een eetstoornis, ook van vroeger, geeft zo\'n getal vaak alleen maar onrust. Je huisarts denkt graag met je mee.');
  if (zorg.includes('zwanger')) return stop('Nu even niet rekenen', 'Als je zwanger bent of borstvoeding geeft, klopt deze som niet. Je verloskundige of huisarts weet wat je nodig hebt.');
  if (ZIEK.some(z => zorg.includes(z))) return stop('Vraag dit eerst aan je huisarts', 'Bij een ziekte of medicijnen kan deze som verkeerd uitkomen. Je huisarts of een diëtist rekent het met je uit.');
  const oud = leeftijd >= 70, [laag, hoog, zwaar] = grenzen(oud), b = bmi(kg, cm);
  if (b < laag) return stop('Eet vooral lekker en genoeg', 'Je bent licht voor je lengte. Minder eten is geen goed idee. Praat er eens over met je huisarts.');
  const tdee = (10 * kg + 6.25 * cm - 5 * leeftijd + (geslacht === 'm' ? 5 : -161)) * actief, grens = geslacht === 'm' ? 1500 : 1200;
  const uit = {stop: false, tdee: rond(tdee, 10), grens, eiwit: Math.round(kg * 1.2), minder: null, doel: rond(tdee, 50)};
  if (b >= (oud ? zwaar : hoog) && tdee - 300 > grens) {
    const l = Math.max(tdee - 500, grens), h = tdee - 300;
    uit.minder = {laag: rond(l, 10), hoog: rond(h, 10), geknipt: tdee - 500 < grens}; uit.doel = rond((l + h) / 2, 50);
  } else uit.waarom = b < hoog ? 'gezond' : oud && b < zwaar ? 'oud' : 'grens';
  uit.doel = Math.max(uit.doel, Math.min(grens, uit.tdee));
  uit.dag = {ontbijt: rond(uit.doel * .25, 50), lunch: rond(uit.doel * .35, 50), avond: rond(uit.doel * .4, 50)};
  return uit;
}
const uit = {advies, energie, grenzen, bmi, ZIEK};
if (typeof module !== 'undefined') module.exports = uit; else root.KEUZE = uit;
})(this);
