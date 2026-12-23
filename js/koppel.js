/* onze eigen vragen. Gemaakt uit v10-bouw/koppel.js */
const KOPPEL = (() => { const VRAGEN = {
  bewegen: {url: 'vragen-bewegen.html', titel: 'Hoe wil jij bewegen?', vragen: [
    {naam: 'dag', vraag: 'Zit je veel, of sta je veel?', antw: [['zit', 'Ik zit veel'], ['sta', 'Ik sta veel'], ['beide', 'Allebei']]},
    {naam: 'soort', vraag: 'Wat lijkt je het fijnst?', antw: [['leren', 'Yoga leren vanaf het begin'], ['yoga', 'Steeds een andere yogales'], ['zacht', 'Heel zacht bewegen'], ['stevig', 'Sterker worden']]},
    {naam: 'tijd', vraag: 'Hoeveel minuten per dag?', antw: [['5', '5 minuten'], ['10', '10 minuten'], ['20', '20 minuten']]}],
    uit: a => ({plan: {leren: 'yogastart', yoga: 'yoga', zacht: 'qigong', stevig: 'gespierd'}[a.soort], gratis: {5: 'keuken', 10: 'yoga', 20: 'yoga-om-af-te-vallen'}[a.tijd],
      tekst: {zit: 'Je zit veel. Sta vaker even op.', sta: 'Je staat veel. Wissel dat af met rustig bewegen.', beide: 'Je wisselt al af. Dat is een goed begin.'}[a.dag]})}
};
return {VRAGEN}; })();
