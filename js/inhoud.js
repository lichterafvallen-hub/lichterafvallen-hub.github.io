(root => {
/* ---------- de manieren: naam, kleur, foto's en de paar zinnen erbij ---------- */
const WEG = {
  gewoon: {naam: 'Gewoon eten', zin: 'Je eet alles, met meer groente', url: 'gewoon-afvallen.html', thuis: 'Je blijft alles eten, ook brood. Wel met meer groente.',
    kleur: '#2b7746', letter: '#ffffff', zacht: '#e4f1e7',
    belofte: 'Je eet alles, met meer groente.',
    menu: 'gratis test, recepten, plannen', lees: ['Zo werkt afvallen', 'Duidelijk? Dan gaan we koken.', 'boek'], week: ['Eten voor de hele week', 'Lekker? Dit eet je morgen.'], past: 'Welk eten past bij jou?',
    waarom: 'Neem altijd eerst groente, zo veel als de rest samen. Daarna mag alles.',
    extra: '<b>Liever wat minder brood of pasta?</b> Neem de helft, en vul je bord aan met groente.', plan: 'recepten', boven: ['gewoon-afvallen', 'avond-snaaien-stoppen'], verder: ['Ook wat meer bewegen?', 'bewegen']},
  keto: {naam: 'Keto', zin: 'Bijna geen brood, pasta, rijst en suiker', url: 'keto.html',
    kleur: '#f4bd3e', letter: '#142a2e', zacht: '#fdf2d6',
    belofte: 'Bijna geen brood, pasta, rijst en suiker.',
    menu: 'gratis test, recepten, plannen', lees: ['Dit mag je eten', 'Duidelijk? Dan gaan we koken.', 'tas'], week: ['Eten voor de hele week', 'Lekker? Dit eet je morgen.'], past: 'Past keto bij jou?',
    waarom: 'Vooral groente, vis, vlees, ei en kaas. Waar eerst aardappels lagen, ligt nu extra groente.',
    let: 'Dit gerecht kan voor de meeste mensen. Wekenlang keto eten? <b>Doe dat samen met een diëtist.</b> Keto past <b>niet</b> bij zwangerschap, een eetstoornis en sommige ziektes en medicijnen.', plan: 'mkm', boven: ['keto-wat-mag-je-eten', 'wat-is-keto', 'keto-ontbijt'], verder: ['Liever gewoon wat minder brood?', 'gewoon']},
  bewegen: {naam: 'Bewegen', thuis: 'Thuis, 5 minuten per dag. Geen sportschool nodig.', zin: 'Thuis of buiten, in kleine stappen', url: 'bewegen.html', knop: 'Doe vandaag 5 minuten mee',
    kleur: '#9bcfe8', letter: '#142a2e', zacht: '#e2f1f8',
    belofte: 'Thuis of buiten. Geen sportschool nodig.',
    menu: 'vragen, oefeningen, lessen', lees: ['Hoeveel moet je bewegen?', 'Duidelijk? Dan gaan we bewegen.', 'klok'], week: ['Plan voor de hele week', 'Gelukt? Dit doe je morgen.'], past: 'Eten of bewegen?',
    waarom: 'De Gezondheidsraad raadt 150 minuten per week aan. Daar hoef je niet mee te beginnen.',
    let: 'Last van je hart, rug of gewrichten, vaak duizelig, of zwanger? Vraag het <b>eerst</b> je huisarts.', plan: 'yoga', boven: ['stappen-per-dag-afvallen', 'yoga-thuis-beginners'], verder: ['Ook lekker eten vanavond?', 'gewoon']}
};

/* ---------- de week. De eerste is vandaag; bij eten begint elke dag met een ander gerecht ---------- */
const WEEK = {
  gewoon: ['eisalade', 'pasta', 'zalmgewoon', 'chili', 'roerbak', 'ovenschotel'],
  keto: ['zalm', 'kipsalade', 'omelet', 'biefstuk', 'kabeljauw'],
  bewegen: ['keuken', ['wandelen', '10 minuten wandelen'], ['wandelen', '15 minuten wandelen'], ['', 'Rust. Dat hoort er ook bij'], ['keuken', 'Nog een keer de drie oefeningen'], ['wandelen', '20 minuten fietsen, wandelen of tuinieren'], 'yoga']
};

/* ---------- wat past bij elkaar: onder een recept staat dit artikel, onder een artikel staat dit recept. Altijd dezelfde manier ---------- */
const MET = {
  eisalade: 'gezond-ontbijt-afvallen', pasta: 'koken-met-een-weekmenu', zalmgewoon: 'gewoon-afvallen', chili: 'gezond-avondeten-voor-2', roerbak: 'gezonde-maaltijd-15-minuten', ovenschotel: 'snel-vegetarisch-avondeten', soep: 'pompoen-restjes', wrap: 'avond-snaaien-stoppen', ovenpompoen: 'romige-pompoensoep',
  zalm: 'wat-is-keto', kipsalade: 'keto-wat-mag-je-eten', omelet: 'keto-ontbijt', biefstuk: 'keto-hoeveel-koolhydraten', kabeljauw: 'wat-is-keto',
  'gewoon-afvallen': 'chili', 'gezond-ontbijt-afvallen': 'eisalade', 'avond-snaaien-stoppen': 'roerbak', 'koken-met-een-weekmenu': 'pasta', 'romige-pompoensoep': 'ovenpompoen', 'pompoen-restjes': 'soep', 'stamppot-afvallen-calorieen': 'ovenschotel', 'borrelhapjes-calorieen': 'wrap', 'gourmetten-calorieen': 'eisalade', 'oliebollen-calorieen': 'soep',
  'gezond-avondeten-voor-2': 'ovenschotel', 'gezonde-maaltijd-15-minuten': 'wrap', 'gezond-avondeten-1-persoon': 'roerbak', 'avondeten-weinig-calorieen': 'zalmgewoon', 'snel-vegetarisch-avondeten': 'eisalade', 'gezonde-boodschappenlijst': 'chili', 'lichte-kerstrecepten': 'soep', 'afvallen-na-de-feestdagen': 'eisalade',
  'keto-ontbijt': 'omelet', 'wat-is-keto': 'zalm', 'keto-wat-mag-je-eten': 'kipsalade', 'keto-hoeveel-koolhydraten': 'biefstuk', 'keto-brood': 'omelet', 'keto-griep': 'zalm',
  opstaan: 'bewegen-en-afvallen', muur: 'bewegen-en-afvallen', been: 'yoga-thuis-beginners', keuken: 'bewegen-en-afvallen', wandelen: 'stappen-per-dag-afvallen', yoga: 'yoga-thuis-beginners',
  'bewegen-en-afvallen': 'opstaan', 'stappen-per-dag-afvallen': 'wandelen', '8000-stappen-hoeveel-km': 'wandelen', 'yoga-thuis-beginners': 'yoga', 'yoga-om-af-te-vallen': 'yoga'
};
/* na bewegen iets te eten */
const ETEN = {opstaan: 'pasta', muur: 'chili', been: 'eisalade', keuken: 'roerbak', wandelen: 'ovenschotel', yoga: 'eisalade'};

/* ---------- recepten. nodig: [hoeveel per persoon, één, meer, naam]. Zonder getal: null ---------- */
const INHOUD = {
  zalm: {soort: 'recept', label: ['keto'], naam: 'Zalm uit de oven met broccoli', kort: 'zalm met broccoli', tijd: 30,
    foto: 'zalm', alt: 'Een kom met gebakken zalm, broccoli en tomaatjes', pos: '50% 60%',
    nodig: [[1, 'stuk zalm van 100 gram', 'stukken zalm van 100 gram', 'zalm'], [0.5, 'broccoli', "broccoli's", 'broccoli'], [5, 'kleine tomaatjes', 'kleine tomaatjes', 'tomaatjes'], [1, 'eetlepel olijfolie', 'eetlepels olijfolie', 'olijfolie']],
    maak: ['Verwarm de oven op 200 graden. Snijd de broccoli in roosjes en schep de olijfolie erdoor.',
      'Zet de broccoli 10 minuten in de oven.',
      'Leg de zalm en de tomaatjes erbij en wacht nog een kwartier. Valt de vis makkelijk uit elkaar? Aan tafel.'],
    tip: 'Geen vis? Neem 2 gebakken eieren per persoon. Vers gekocht? Eet hem binnen een dag, of neem vis uit de vriezer.'},
  kipsalade: {soort: 'recept', label: ['keto'], naam: 'Gebakken kip met paprika en sla', kort: 'kip met paprika en sla', tijd: 20,
    foto: 'kipbord', alt: 'Een wit bord met plakjes gebakken kip, rode paprika, tomaatjes en sla', pos: '58% 50%',
    nodig: [[100, 'gram kipfilet', 'gram kipfilet', 'kip'], [2, 'handen sla', 'handen sla', 'sla'], [1, 'rode paprika', "rode paprika's", 'paprika'], [5, 'kleine tomaatjes', 'kleine tomaatjes', 'tomaatjes'], [1, 'lente-ui', 'lente-uitjes', 'lente-ui'], [1, 'eetlepel olijfolie', 'eetlepels olijfolie', 'olijfolie']],
    maak: ['Bak de paprika in brede repen 8 minuten in de helft van de olijfolie, tot hij zacht is. Haal hem uit de pan.',
      'Snijd de kipfilet in dunne plakken. Bak ze 3 tot 4 minuten per kant, tot ze vanbinnen niet meer roze zijn.',
      'Leg de sla op je bord, met de paprika, de tomaatjes en de kip. Strooi de lente-ui erover, met wat peper en de rest van de olie.'],
    tip: 'Geen vlees? Neem 2 gekookte eieren per persoon.'},
  omelet: {soort: 'recept', label: ['keto'], naam: 'Omelet met spinazie en kaas', kort: 'omelet met spinazie', tijd: 10,
    foto: 'omelet', alt: 'Een omelet met kaas en groene blaadjes in een zwarte pan', pos: '45% 60%',
    nodig: [[2, 'ei', 'eieren', 'eieren'], [100, 'gram spinazie', 'gram spinazie', 'spinazie'], [2, 'plakje kaas', 'plakjes kaas', 'kaas'], [1, 'eetlepel olijfolie', 'eetlepels olijfolie', 'olijfolie'], [1, 'hand sla', 'handen sla', 'sla']],
    maak: ['Bak de spinazie kort in de olijfolie. De spinazie slinkt flink.',
      'Klop de eieren los, giet ze erbij en leg de kaas erop.',
      'Bak het rustig tot het ei gestold is. Geef de sla erbij.'],
    tip: 'Zonder vlees of vis.'},
  biefstuk: {soort: 'recept', label: ['keto'], naam: 'Biefstuk met bloemkool uit de oven', kort: 'biefstuk met bloemkool', tijd: 35,
    foto: 'biefstuk', alt: 'Een bord met biefstuk, geroosterde bloemkool en paddenstoelen', pos: '50% 55%',
    nodig: [[1, 'biefstuk van 100 gram', 'biefstukken van 100 gram', 'biefstuk'], [0.5, 'bloemkool', 'bloemkolen', 'bloemkool'], [1, 'eetlepel olijfolie', 'eetlepels olijfolie', 'olijfolie'], [100, 'gram paddenstoelen', 'gram paddenstoelen', 'paddenstoelen']],
    maak: ['Verwarm de oven op 200 graden. Snijd de bloemkool in roosjes en schep de helft van de olijfolie erdoor.',
      'Zet de bloemkool 25 minuten in de oven.',
      'Bak de paddenstoelen 5 minuten in de rest van de olijfolie. Haal ze uit de pan.',
      'Bak de biefstuk in dezelfde pan, 2 tot 4 minuten per kant.'],
    tip: 'Geen vlees? Neem 2 gebakken eieren per persoon.'},
  kabeljauw: {soort: 'recept', label: ['keto'], naam: 'Kabeljauw met courgette, broccoli en wortel', kort: 'kabeljauw met courgette', tijd: 25,
    foto: 'witvis', alt: 'Een bord met witte vis op gebakken courgette, broccoli, wortel en een tomaatje', pos: '55% 55%',
    nodig: [[1, 'stuk kabeljauw van 100 gram', 'stukken kabeljauw van 100 gram', 'kabeljauw'], [0.5, 'courgette', 'courgettes', 'courgette'], [100, 'gram broccoli', 'gram broccoli', 'broccoliroosjes'], [0.5, 'wortel', 'wortels', 'wortel'], [3, 'kleine tomaatjes', 'kleine tomaatjes', 'tomaatjes'], [1, 'eetlepel olijfolie', 'eetlepels olijfolie', 'olijfolie']],
    maak: ['Snijd de courgette in plakken, de wortel in dunne repen en de broccoli in kleine roosjes.',
      'Bak de wortel en de broccoli 8 minuten in de helft van de olijfolie. Doe de courgette en de tomaatjes erbij en bak nog 5 minuten. Haal alles uit de pan.',
      'Bak de vis in de rest van de olijfolie, 3 tot 4 minuten per kant. Hij is gaar als hij makkelijk uit elkaar valt. Leg hem op de groente.'],
    tip: 'Geen vis? Neem 2 gekookte eieren per persoon. Vers gekocht? Eet hem binnen een dag, of neem vis uit de vriezer.'},
  eisalade: {soort: 'recept', label: ['gewoon'], naam: 'Salade met ei en volkorenbrood', kort: 'salade met ei en brood', tijd: 15,
    foto: 'eisalade', alt: 'Een bord met gekookte eieren, wortel, komkommer en groene blaadjes', pos: '60% 45%',
    nodig: [[2, 'ei', 'eieren', 'eieren'], [1, 'wortel', 'wortels', 'wortel'], [0.5, 'komkommer', 'komkommers', 'komkommer'], [1, 'hand sla', 'handen sla', 'sla'], [1, 'eetlepel olijfolie', 'eetlepels olijfolie', 'olijfolie'], [null, 'Citroensap en sesamzaad', '', 'citroen en sesamzaad'], [1, 'snee volkorenbrood', 'sneetjes volkorenbrood', 'brood']],
    maak: ['Kook de eieren 8 minuten en laat ze afkoelen in koud water.',
      'Snijd de wortel en de komkommer in repen.',
      'Leg ze met de sla en de halve eieren op een bord. Schenk de olijfolie en het citroensap erover en strooi er sesamzaad op. Brood ernaast.'],
    tip: 'Zonder vlees of vis.'},
  pasta: {soort: 'recept', label: ['gewoon'], naam: 'Volkoren pasta met kip en tomaatjes', kort: 'pasta met kip', tijd: 20,
    foto: 'pasta', alt: 'Een bord pasta met kip, tomaatjes en basilicum', pos: '50% 60%',
    nodig: [[75, 'gram volkoren pasta', 'gram volkoren pasta', 'pasta'], [75, 'gram kipfilet', 'gram kipfilet', 'kip'], [10, 'kleine tomaatjes', 'kleine tomaatjes', 'tomaatjes'], [0.5, 'rode ui', 'rode uien', 'rode ui'], [1, 'eetlepel olijfolie', 'eetlepels olijfolie', 'olijfolie'], [null, 'Verse basilicum', '', 'basilicum']],
    maak: ['Kook de pasta zo lang als op het pak staat.',
      'Snijd de kip in reepjes en bak ze 6 tot 8 minuten in de olijfolie, tot er vanbinnen niets meer roze is.',
      'Snijd de ui in ringen en de tomaatjes doormidden. Bak ze 3 minuten mee. Meng alles met de pasta en leg de basilicum erop.'],
    tip: 'Geen vlees? Neem een half blik kikkererwten per persoon.'},
  zalmgewoon: {soort: 'recept', label: ['gewoon'], naam: 'Zalm uit de oven met broccoli en aardappelpuree', kort: 'zalm met puree', tijd: 35,
    foto: 'zalmgewoon', alt: 'Een bord met zalm, broccoli, aardappelpuree en rode ui', pos: '50% 70%',
    nodig: [[1, 'stuk zalm van 100 gram', 'stukken zalm van 100 gram', 'zalm'], [0.5, 'broccoli', "broccoli's", 'broccoli'], [3, 'kleine aardappel', 'kleine aardappels', 'aardappels'], [0.5, 'rode ui', 'rode uien', 'rode ui'], [1, 'eetlepel olijfolie', 'eetlepels olijfolie', 'olijfolie']],
    maak: ['Verwarm de oven op 200 graden. Schil de aardappels en kook ze ongeveer 20 minuten, tot je er makkelijk in prikt.',
      'Schep de olijfolie door de broccoli en zet die 10 minuten in de oven.',
      'Leg de zalm erbij en wacht nog een kwartier, tot de vis makkelijk uit elkaar valt.',
      'Stamp de aardappels fijn met een scheutje van het kookwater. Leg er dunne ringen rode ui op.'],
    tip: 'Geen vis? Neem 2 gebakken eieren per persoon. Vers gekocht? Eet hem binnen een dag, of neem vis uit de vriezer.'},
  chili: {soort: 'recept', label: ['gewoon'], naam: 'Chili met bruine bonen en rijst', kort: 'chili met bonen', tijd: 25,
    foto: 'chili', alt: 'Een bord met bonen en stukjes kip in tomatensaus, met rijst', pos: '50% 70%',
    nodig: [[1, 'paprika', "paprika's", 'paprika'], [0.5, 'blik bruine bonen (400 gram)', 'blikken bruine bonen (400 gram)', 'bonen'], [0.5, 'blik tomatenblokjes', 'blikken tomatenblokjes', 'tomaten'], [60, 'gram zilvervliesrijst', 'gram zilvervliesrijst', 'rijst'], [0.5, 'theelepel olijfolie', 'theelepels olijfolie', 'olijfolie'], [null, 'Wat chilipoeder', '', 'chilipoeder']],
    maak: ['Kook de rijst zo lang als op het pak staat.',
      'Snijd de paprika in kleine stukjes. Bak ze 5 minuten in de olijfolie met het chilipoeder.',
      'Laat de bonen uitlekken. Doe ze met de tomatenblokjes in de pan en laat het 10 minuten zacht pruttelen. Proef, en doe er peper bij.'],
    tip: 'Zonder vlees. Ongeveer € 1,76 per persoon met huismerk van AH of Jumbo (december 2026). Lekker met kip, zoals op de foto: bak 75 gram kipfilet per persoon mee met de paprika, tot hij vanbinnen niet meer roze is.'},
  roerbak: {soort: 'recept', label: ['gewoon'], naam: 'Roerbakgroente met ei en noedels', kort: 'noedels met ei', tijd: 15,
    foto: 'roerbak', alt: 'Noedels met reepjes ei, paprika en courgette', pos: '50% 60%',
    nodig: [[200, 'gram roerbakgroente', 'gram roerbakgroente', 'roerbakgroente'], [2, 'ei', 'eieren', 'eieren'], [60, 'gram volkoren noedels', 'gram volkoren noedels', 'noedels'], [1, 'eetlepel olijfolie', 'eetlepels olijfolie', 'olijfolie']],
    maak: ['Kook de noedels zo lang als op het pak staat.',
      'Bak de groente in een grote pan in de olijfolie.',
      'Schuif de groente opzij, bak de eieren ernaast tot ze gestold zijn en meng alles.'],
    tip: 'Zonder vlees of vis.'},
  ovenschotel: {soort: 'recept', label: ['gewoon'], naam: 'Kikkererwten met feta en groente uit de oven', kort: 'feta uit de oven', tijd: 35,
    foto: 'ovenschotel', alt: 'Een kom met kikkererwten, boekweit, blokjes feta, geroosterde courgette en paprika', pos: '60% 40%',
    nodig: [[0.5, 'courgette', 'courgettes', 'courgette'], [1, 'paprika', "paprika's", 'paprika'], [0.5, 'blik kikkererwten', 'blikken kikkererwten', 'kikkererwten'], [50, 'gram boekweit', 'gram boekweit', 'boekweit'], [50, 'gram feta', 'gram feta', 'feta'], [1, 'eetlepel olijfolie', 'eetlepels olijfolie', 'olijfolie']],
    maak: ['Verwarm de oven op 200 graden. Snijd de courgette en de paprika in repen.',
      'Schep de groente en de kikkererwten door de olijfolie en zet ze 25 minuten in de oven.',
      'Kook de boekweit zo lang als op het pak staat. Geen boekweit in huis? Neem rijst.',
      'Schep alles in een kom en strooi de feta erover.'],
    tip: 'Zonder vlees of vis.'},
  soep: {soort: 'recept', label: ['gewoon'], naam: 'Romige pompoensoep', kort: 'pompoensoep', tijd: 30,
    foto: 'soep', alt: 'Een kom gele pompoensoep op een houten tafel', pos: '60% 60%', vast: 'Voor 4 kommen.',
    nodig: [[500, '', 'gram pompoen', 'pompoen'], [2, '', 'wortels', 'wortels'], [1, 'ui', '', 'ui'], [1, 'kruimige aardappel (150 gram)', '', 'aardappel'], [1, 'liter groentebouillon', '', 'bouillon'], [1, 'eetlepel olijfolie', '', 'olijfolie'], [null, 'Snufje kerrie en peper', '', 'kerrie']],
    maak: ['Snijd alle groente in grove stukken. Een ronde, oranje pompoen hoef je niet te schillen.',
      'Bak de ui 2 minuten in de olijfolie. Doe de kerrie erbij.',
      'Doe de rest erbij, giet de bouillon erover en kook het 20 minuten zacht.',
      'Maak de soep glad met een staafmixer. Proef, en doe er peper bij.'],
    tip: 'Maak er een maaltijd van met een lepel yoghurt, wat pompoenpitten en een snee volkorenbrood.', lees: 'romige-pompoensoep'},
  wrap: {soort: 'recept', label: ['gewoon'], naam: 'Wrap met kip, avocado en tomaat', kort: 'wrap met kip', tijd: 15,
    foto: 'wrap', alt: 'Een wrap met kip, sla, tomaat en avocado', pos: '50% 60%',
    nodig: [[1, 'volkoren wrap', 'volkoren wraps', 'wraps'], [75, 'gram kipfilet', 'gram kipfilet', 'kip'], [0.5, 'avocado', "avocado's", 'avocado'], [1, 'tomaat', 'tomaten', 'tomaat'], [1, 'hand sla', 'handen sla', 'sla']],
    maak: ['Snijd de kip in reepjes en bak ze 6 tot 8 minuten in een beetje olijfolie, tot er vanbinnen niets meer roze is.',
      'Snijd de avocado en de tomaat in repen.',
      'Leg de sla, de groente en de kip op de wrap en rol hem op.'],
    tip: 'Geen vlees? Neem 2 gekookte eieren per persoon.'},
  ovenpompoen: {soort: 'recept', label: ['gewoon'], naam: 'Pompoen met kip en groene paprika', kort: 'pompoen met kip', tijd: 35,
    foto: 'pompoenkip', alt: 'Een bord met partjes oranje pompoen, stukjes kip en groene paprika', pos: '50% 50%',
    nodig: [[250, 'gram oranje pompoen', 'gram oranje pompoen', 'pompoen'], [100, 'gram kipfilet', 'gram kipfilet', 'kip'], [1, 'groene puntpaprika', "groene puntpaprika's", 'paprika'], [1, 'eetlepel olijfolie', 'eetlepels olijfolie', 'olijfolie'], [null, 'Beetje zwart sesamzaad', '', 'sesamzaad']],
    maak: ['Verwarm de oven op 200 graden. Snijd de pompoen in dunne partjes. De schil van een oranje pompoen mag je opeten, als je hem goed wast.',
      'Schep de helft van de olijfolie erdoor en zet de partjes 25 minuten in de oven. Je prikt er dan zo doorheen.',
      'Bak na een kwartier de kip in stukjes en de paprika in repen in de rest van de olijfolie. 8 tot 10 minuten, tot de kip vanbinnen niet meer roze is.',
      'Schep alles door elkaar en strooi het sesamzaad erover.'],
    tip: 'Geen vlees? Neem 2 gebakken eieren per persoon.', lees: 'pompoen-restjes'},

/* ---------- oefeningen. doe = wat je doet, licht = de makkelijke versie ---------- */
  keuken: {soort: 'oefening', label: ['bewegen'], naam: 'Drie oefeningen voor in de keuken', kort: 'vijf minuten', tijd: 5,
    foto: 'muur', alt: 'Een man en een vrouw duwen met twee handen tegen een muur', pos: '30% 50%', samen: ['opstaan', 'muur', 'been']},
  opstaan: {soort: 'oefening', teken: 'opstaan', label: ['bewegen'], naam: 'Opstaan uit een stoel', kort: 'opstaan uit een stoel', tijd: 2,
    foto: 'stoel', alt: 'Een lachende vrouw met lang grijs haar zit op een stoel', pos: '50% 30%',
    doe: 'Armen over elkaar. Sta op zonder je handen te gebruiken en ga rustig weer zitten. 10 keer.', licht: 'Zet je handen op de leuningen en duw mee. 3 keer is ook goed. Lukt dat nog niet? Sla deze over.'},
  muur: {soort: 'oefening', teken: 'muur', label: ['bewegen'], naam: 'Duwen tegen de muur', kort: 'duwen tegen de muur', tijd: 2,
    foto: 'muur', alt: 'Een man en een vrouw duwen met twee handen tegen een muur', pos: '30% 50%',
    doe: 'Ga een grote stap van de muur staan, handen tegen de muur. Buig je armen en duw jezelf terug. 10 keer.', licht: 'Ga dichter bij de muur staan en buig je armen maar een beetje. 5 keer is ook goed.'},
  been: {soort: 'oefening', teken: 'been', label: ['bewegen'], naam: 'Op één been staan', kort: 'op één been staan', tijd: 2,
    foto: 'been', alt: 'Een man staat op één been en houdt zijn knie vast', pos: '50% 58%',
    doe: 'Houd je vast aan het aanrecht. 20 tellen, dan het andere been.', licht: 'Houd je met twee handen vast en til alleen je hiel op. 5 tellen is ook goed.'},
  wandelen: {soort: 'oefening', label: ['bewegen'], naam: 'Een rondje wandelen', kort: 'een rondje wandelen', tijd: 10,
    foto: 'wandelen', alt: 'Twee mensen lopen hand in hand langs het water, van achteren', pos: '50% 78%',
    doe: 'Loop vijf minuten van huis weg en vijf minuten terug. Loop zo dat je nog kunt praten.', licht: 'Loop naar de hoek van de straat en terug. Ga de volgende dag iets verder.', lees: 'stappen-per-dag-afvallen'},
  yoga: {soort: 'oefening', label: ['bewegen'], naam: 'Rustige yoga op een kleed', kort: 'rustige yoga', tijd: 10,
    foto: 'rekken', alt: 'Een lachende vrouw rekt zich uit op een matje', pos: '50% 17%',
    doe: 'Ga op een kleed staan. Strek je armen omhoog, buig rustig opzij en adem uit. Doe het vijf keer links en vijf keer rechts.', licht: 'Doe hetzelfde op een stoel. Je hoeft niet bij je tenen te kunnen.', lees: 'yoga-thuis-beginners'},

/* ---------- artikelen. De tekst staat in v10-artikelen/, met dezelfde naam ---------- */
  'keto-ontbijt': {soort: 'artikel', label: ['keto'], naam: '7 keto-ontbijtjes zonder brood', zin: 'Zes van de zeven zijn klaar in tien minuten.', oms: 'Zeven keto-ontbijtjes zonder brood, zoals roerei met spinazie en Griekse yoghurt met frambozen. Zes van de zeven zijn klaar in tien minuten.', foto: 'roerei', alt: 'Gebakken ei met spinazie op een wit bord'},
  'wat-is-keto': {soort: 'artikel', label: ['keto'], naam: 'Wat is keto?', zin: 'Zo heet eten met heel weinig brood, pasta en suiker.', foto: 'keto-erbij', url: 'uitleg/keto.html'},
  'keto-wat-mag-je-eten': {soort: 'artikel', label: ['keto'], naam: 'Keto: wat mag je wel en niet eten?', zin: 'Een duidelijke lijst, met de koolhydraten erbij.', oms: 'Keto: wat mag je wel en niet eten? Wat je wel eet, waar je een beetje van neemt en wat je laat staan, met een voorbeelddag erbij.', foto: 'keto-mag', alt: 'Zalm, avocado, witte kaas en spinazie', pos: '50% 60%', zonder: ['Wil je weten hoeveel je op een dag kunt eten?', 'Bekijk hoeveel koolhydraten per dag', 'keto-hoeveel-koolhydraten.html']},
  /* wacht: true = NIET PUBLICEREN. Wel in het voorbeeld, niet bij --live. Haal het weg als het brood één keer is gebakken en gelukt */
  'keto-hoeveel-koolhydraten': {soort: 'artikel', label: ['keto'], naam: 'Hoeveel koolhydraten per dag bij keto?', zin: 'Wat 20 tot 50 gram is op je bord.', oms: 'Hoeveel koolhydraten per dag bij keto? Wat 20 tot 50 gram is op je bord, hoe je het etiket leest en waarom minder streng ook kan.', foto: 'broccoli-weegschaal', alt: 'Broccoli op een groene keukenweegschaal', pos: '50% 45%', zonder: ['Genoeg gerekend. Wat eet je vanavond?', 'Kies een keto-recept', '../keto.html']},
  'gewoon-afvallen': {soort: 'artikel', label: ['gewoon'], naam: 'Gewoon afvallen: zo werkt het', zin: 'Niets verbieden, wel slim kiezen.', foto: 'samen'},
  'gezond-ontbijt-afvallen': {soort: 'artikel', label: ['gewoon'], naam: 'Gezond ontbijt om af te vallen', zin: '7 snelle ideeën die lang vullen.', foto: 'eisalade'},
  'avond-snaaien-stoppen': {soort: 'artikel', label: ['gewoon'], naam: '’s Avonds snaaien stoppen', zin: '7 trucjes voor op de bank.', foto: 'vraag'},
  'koken-met-een-weekmenu': {soort: 'artikel', label: ['gewoon'], naam: 'Koken met een weekmenu', zin: 'In 5 stappen, met een voorbeeld voor 7 dagen.', foto: 'kookboek'},
  'romige-pompoensoep': {soort: 'artikel', label: ['gewoon'], naam: 'Romige pompoensoep zonder room', zin: 'Vier kommen uit één pan.', foto: 'soep'},
  'pompoen-restjes': {soort: 'artikel', label: ['gewoon'], naam: 'Pompoen over? 3 lichte ideeën', zin: 'Een bijgerecht, een snack en een ontbijt.', foto: 'ovenpompoen'},
  'stamppot-afvallen-calorieen': {soort: 'artikel', label: ['gewoon'], naam: 'Stamppot en afvallen: hoeveel calorieën?', zin: 'Met een recept voor lichte boerenkool.', foto: 'stamppot'},
  'borrelhapjes-calorieen': {soort: 'artikel', label: ['gewoon'], naam: 'Borrelhapjes en afvallen: hoeveel calorieën?', zin: 'Met een licht borrelbord.', foto: 'kom'},
  'gourmetten-calorieen': {soort: 'artikel', label: ['gewoon'], naam: 'Gourmetten en afvallen: hoeveel calorieën?', zin: 'Met een schaal die gewoon vult.', foto: 'stel'},
  'oliebollen-calorieen': {soort: 'artikel', label: ['gewoon'], naam: 'Oliebollen en afvallen: hoeveel calorieën?', zin: 'En wat je doet op 1 januari.', foto: 'vrouw'},
  'bewegen-en-afvallen': {soort: 'artikel', label: ['bewegen'], naam: 'Bewegen en afvallen', zin: 'Hoeveel genoeg is, en 3 oefeningen voor thuis.', foto: 'stoel'},
  'stappen-per-dag-afvallen': {soort: 'artikel', label: ['bewegen'], naam: 'Hoeveel stappen per dag om af te vallen?', zin: 'Met een schema voor 4 weken.', foto: 'veters'},
  '8000-stappen-hoeveel-km': {soort: 'artikel', label: ['bewegen'], naam: '8000 stappen: hoeveel km is dat?', zin: 'Een tabel van stappen naar kilometers.', foto: 'wandelen'},
  'yoga-thuis-beginners': {soort: 'artikel', label: ['bewegen'], naam: 'Yoga voor beginners thuis', zin: '5 houdingen en een schema.', foto: 'mat'},
  'yoga-om-af-te-vallen': {soort: 'artikel', label: ['bewegen'], naam: 'Yoga om af te vallen: helpt het echt?', zin: 'Met een routine van 20 minuten.', foto: 'rekken'},

/* ---------- nieuwe artikelen van 17 dec 2026 (zoekwoorden uit Google-suggesties, zie lichter/SEO-17dec.md). Tekst in v10-artikelen/gewoon/.
   oms = de omschrijving voor Google, als zin te kort is ---------- */
  'gezond-avondeten-voor-2': {soort: 'artikel', label: ['gewoon'], naam: 'Gezond avondeten voor 2 personen', zin: 'Makkelijk, zonder restjes die weg moeten.', oms: 'Gezond avondeten voor 2 personen: 6 makkelijke gerechten, hoe je boodschappen doet voor twee en wat je met een halve courgette doet.', foto: 'chili', alt: 'Een bord met kidneybonen en stukjes kip in tomatensaus, met rijst', pos: '50% 70%'},
  'gezonde-maaltijd-15-minuten': {soort: 'artikel', label: ['gewoon'], naam: 'Snelle gezonde maaltijd in 15 minuten', zin: 'Vier gerechten en de trucjes om echt snel te zijn.', oms: 'Een snelle gezonde maaltijd in 15 minuten: vier gerechten die echt zo snel klaar zijn, en vijf trucjes waardoor koken korter duurt.', foto: 'roerbak', alt: 'Noedels met reepjes ei, paprika en courgette', pos: '50% 60%'},
  'gezond-avondeten-1-persoon': {soort: 'artikel', label: ['gewoon'], naam: 'Gezond avondeten voor 1 persoon', zin: 'Voor jezelf koken, zonder dat het een gedoe wordt.', oms: 'Gezond avondeten voor 1 persoon: wat je in huis haalt, welke gerechten goed werken voor één en hoe je slim kookt voor twee avonden.', foto: 'wrap', alt: 'Een wrap met kip, sla, tomaat en avocado', pos: '50% 60%'},
  'avondeten-weinig-calorieen': {soort: 'artikel', label: ['gewoon'], naam: 'Gezond avondeten met weinig calorieën', zin: 'Onze gerechten op een rij, met de kcal erbij.', oms: 'Gezond avondeten met weinig calorieën: onze gerechten met de kcal per persoon erbij, en waarom een bord dat vult belangrijker is dan het laagste getal.', foto: 'pompoenkip', alt: 'Een bord met partjes oranje pompoen, stukjes kip en groene paprika', pos: '50% 50%'},
  'snel-vegetarisch-avondeten': {soort: 'artikel', label: ['gewoon'], naam: 'Snel vegetarisch avondeten', zin: 'Vier gerechten zonder vlees die wel vullen.', oms: 'Snel vegetarisch avondeten: vier gerechten zonder vlees of vis die goed vullen, met ei, kikkererwten of bonen als vervanger.', foto: 'ovenschotel', alt: 'Een kom met kikkererwten, boekweit, blokjes feta, geroosterde courgette en paprika', pos: '60% 40%'},
  'gezonde-boodschappenlijst': {soort: 'artikel', label: ['gewoon'], naam: 'Gezonde boodschappenlijst om af te vallen', zin: 'Wat in je kar gaat, en wat je beter laat liggen.', oms: 'Een gezonde boodschappenlijst om af te vallen, per afdeling van de supermarkt. Met wat je beter laat liggen en hoe je het etiket snel leest.', foto: 'pasta', alt: 'Een bord pasta met kip, tomaatjes en basilicum', pos: '50% 60%'},
  'lichte-kerstrecepten': {soort: 'artikel', label: ['gewoon'], naam: 'Lichte kerstrecepten: een kerstmenu dat niet zwaar valt', zin: 'Voorgerecht, hoofdgerecht en toetje.', oms: 'Lichte kerstrecepten voor een kerstdiner dat feestelijk is en niet zwaar valt: voorgerecht, hoofdgerecht en toetje, met de kcal erbij.', foto: 'zalmgewoon', alt: 'Een bord met zalm, broccoli, aardappelpuree en rode ui', pos: '50% 70%'},
  'afvallen-na-de-feestdagen': {soort: 'artikel', label: ['gewoon'], naam: 'Afvallen na de feestdagen, zonder dieet', zin: 'Wat je in januari wel en niet hoeft te doen.', oms: 'Afvallen na de feestdagen zonder dieet: wat die kilo\'s na kerst echt zijn, en een rustig plan voor januari dat je volhoudt.', foto: 'soep', alt: 'Een kom gele pompoensoep op een houten tafel', pos: '60% 60%'},

/* ---------- video's. Nog geen enkele. Zo ziet er een uit:
  'kip-in-tien-minuten': {soort: 'video', label: ['keto'], naam: 'Kip in tien minuten', foto: 'kipbord', link: 'https://www.youtube.com/watch?v=...', tijd: 1}, ---------- */
};

/* ---------- kcal per persoon bij een gewone portie (soep: per kom). Zelf opgeteld met gemiddelde waarden uit NEVO-online (RIVM) en etiketten, afgerond op 10.
   Een schatting: elk merk en elke maat groente is anders. Verander je een recept, reken dit dan opnieuw. ---------- */
const KCAL = {zalm: 350, kipsalade: 270, omelet: 410, biefstuk: 320, kabeljauw: 260, eisalade: 400, pasta: 480, zalmgewoon: 520, chili: 440, roerbak: 510, ovenschotel: 610, soep: 160, wrap: 450, ovenpompoen: 340};
for (const [id, k] of Object.entries(KCAL)) if (INHOUD[id]) INHOUD[id].kcal = k;

/* ---------- extra's op de site die niet in de video staan (17 dec): de truc en wat je morgen met het restje doet.
   Alleen bekende, echte keukentechnieken. restje: [tekst, recept waar het naar linkt (zelfde manier) of null] ---------- */
const EXTRA = {
  chili: {truc: 'Prak met de achterkant van een lepel een soeplepel bonen tegen de rand van de pan en roer ze erdoor. Binnen 2 minuten wordt de chili dik en romig, zonder room.',
    restje: ['Chili over? Schep hem morgen warm in een volkoren wrap, met sla en tomaat.', 'wrap']},
  roerbak: {truc: 'Spoel de gekookte noedels kort af met koud water en laat ze goed uitlekken voor ze de pan in gaan. Dan plakken ze niet aan elkaar.',
    restje: ['Groente en noedels over? Ze zijn morgen koud ook lekker als lunch, met een scheutje sojasaus.', null]},
  omelet: {truc: 'Bak de omelet op laag vuur en leg een deksel op de pan. Dan stolt de bovenkant, zonder dat de onderkant aanbrandt.',
    restje: ['Een stuk omelet over? Snijd het morgen in reepjes door de sla, bij de kip met paprika.', 'kipsalade']},
  ovenschotel: {truc: 'Dep de kikkererwten droog met keukenpapier voor ze de oven in gaan. Dan worden ze knapperig in plaats van zacht.',
    restje: ['Over? Koud is het morgen een lunchsalade: schep er een hand sla en een kneepje citroen door.', null]},
  soep: {truc: 'Bak de kerrie 30 seconden mee met de ui, voor de bouillon erbij gaat. Dan komt de smaak beter vrij.',
    restje: ['Soep over? Vries hem in porties in, tot 3 maanden. En nog pompoen over? Maak er morgen pompoen met kip uit de oven van.', 'ovenpompoen']},
  eisalade: {truc: 'Leg de eieren na het koken meteen in koud water. Dan pel je ze makkelijker en krijgt de dooier geen grijze rand.',
    restje: ['Kook meteen een paar eieren extra. In de schaal blijven ze in de koelkast een paar dagen goed: handig in de roerbakpan.', 'roerbak']},
  kabeljauw: {truc: 'Dep de vis droog met keukenpapier voor hij in de pan gaat. Dan bakt hij mooier en valt hij minder snel uit elkaar.',
    restje: ['Groente over? Bak er morgen 2 eieren over, dan heb je een omelet.', 'omelet']},
  zalm: {truc: 'Leg de zalm met het vel naar beneden. Het vel beschermt de vis, zodat hij sappig blijft.',
    restje: ['Koude zalm is morgen lekker door de sla, zoals bij de kip met paprika, maar dan met zalm.', 'kipsalade']},
  kipsalade: {truc: 'Snijd de kipfilet in dunne plakken voor je hem bakt. Dan is hij snel gaar en blijft hij sappig.',
    restje: ['Bak meteen een extra kipfilet. In plakjes is hij morgen een snelle lunch.', null]},
  biefstuk: {truc: 'Laat de biefstuk na het bakken 3 minuten rusten op een bord. Dan loopt het sap er niet uit als je snijdt.',
    restje: ['Bloemkool over? Warm hem morgen op naast een omelet met spinazie.', 'omelet']}};
for (const [id, e] of Object.entries(EXTRA)) if (INHOUD[id]) Object.assign(INHOUD[id], e);

/* ---------- plannen die je kunt kopen: welk plan hoort bij welke manier ---------- */
const PLAN = {mkm: 'keto', ketobrons: 'keto', recepten: 'gewoon', wmdk: 'gewoon', gespierd: 'bewegen', yoga: 'bewegen', yogastart: 'bewegen', qigong: 'bewegen'};

const uit = {WEG, WEEK, INHOUD, PLAN, MET, ETEN};
if (typeof module !== 'undefined') module.exports = uit; else root.LICHTER = uit;
})(this);
