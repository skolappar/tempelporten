#!/usr/bin/env node
/* verify.cjs – kontrollerar Tempelporten mot en handskriven facitlista.
   Facit är skrivet för hand och läses INTE från data.js, så ett fel i datan
   upptäcks i stället för att bekräftas. Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.LF;

let fel = [], varn = [];
function fel_(m) { fel.push(m); }

/* 1. facit: bild -> hinduism | buddhism | bada */
const FACIT = {
  diya: 'hinduism', ko: 'hinduism', treudd: 'hinduism', tiggarskal: 'buddhism', holi: 'hinduism', ganga: 'hinduism', pujafat: 'hinduism',
  dharmahjul: 'buddhism', stupa: 'buddhism', bodhitrad: 'buddhism',
  bonflaggor: 'buddhism', meditationskudde: 'buddhism',
  lotus: 'bada', mandala: 'bada', radband: 'bada'
};

const sedda = {};
if (D.nivaer.length !== 3) fel_('antal nivåer är ' + D.nivaer.length + ', väntat 3');
D.nivaer.forEach(function (n, i) {
  const vantatZoner = i === 2 ? 3 : 2;
  if (n.zoner.length !== vantatZoner) fel_('nivå ' + (i + 1) + ' har ' + n.zoner.length + ' zoner');
  if (i < 2 && n.zoner.indexOf('bada') !== -1) fel_('nivå ' + (i + 1) + ' erbjuder "bada"');
  if (!n.intro || n.intro.length < 20) fel_('nivå ' + (i + 1) + ' saknar intro');
  if (!n.fel1 || n.fel1.length < 20) fel_('nivå ' + (i + 1) + ' saknar ledtråd');
  if (n.uppgifter.length !== 5) fel_('nivå ' + (i + 1) + ' har ' + n.uppgifter.length + ' uppgifter, väntat 5');
  n.uppgifter.forEach(function (u, k) {
    const id = 'nivå ' + (i + 1) + ' uppgift ' + (k + 1);
    if (sedda[u.bild]) fel_(id + ': bilden ' + u.bild + ' används två gånger');
    sedda[u.bild] = true;
    if (!FACIT[u.bild]) fel_(id + ': okänd bild "' + u.bild + '"');
    else if (FACIT[u.bild] !== u.ratt) fel_(id + ': ' + u.bild + ' rättas till ' + u.ratt + ', facit säger ' + FACIT[u.bild]);
    if (n.zoner.indexOf(u.ratt) === -1) fel_(id + ': svaret ' + u.ratt + ' finns inte bland husen');
    if (!u.q || u.q.length < 20) fel_(id + ': frågan är för kort');
    if (!u.bra || u.bra.length < 40) fel_(id + ': förklaringen är för kort');
    if (!u.fel2 || u.fel2.length < 20) fel_(id + ': andra felet saknar förklaring');
    if (u.q.indexOf('?') === -1) varn.push(id + ': frågan slutar inte med frågetecken');
  });
});
Object.keys(FACIT).forEach(function (b) { if (!sedda[b]) fel_('bilden ' + b + ' används inte'); });
if (D.ANTAL !== 15) fel_('ANTAL är ' + D.ANTAL + ', väntat 15');

/* 2. röst: varje mening appen säger ska ha en mp3 */
const LJUD = path.join(__dirname, 'public', 'ljud');
let ROST = {};
try {
  global.window = global;
  require(path.join(LJUD, 'lines.js'));
  ROST = global.__ROST || {};
} catch (e) { fel_('ljud/lines.js går inte att läsa: ' + e.message); }

const meningar = Object.values(D.FRASER);
D.nivaer.forEach(function (n) {
  meningar.push(n.intro, n.fel1);
  n.uppgifter.forEach(function (u) { meningar.push(u.q, u.bra, u.fel2); });
});
meningar.forEach(function (t) {
  const fil = ROST[t];
  if (!fil) return fel_('ingen röst till: "' + t.slice(0, 50) + '…"');
  const p = path.join(LJUD, fil + '.mp3');
  if (!fs.existsSync(p)) return fel_('röstfil saknas: ' + fil + '.mp3');
  if (fs.statSync(p).size < 400) fel_('röstfilen ' + fil + '.mp3 är för liten');
});
if (Object.keys(ROST).length !== meningar.length) {
  varn.push('lines.js har ' + Object.keys(ROST).length + ' rader, appen säger ' + meningar.length);
}

/* 3. ingen talsyntes i koden */
['public/app.js', 'public/index.html'].forEach(function (f) {
  const s = fs.readFileSync(path.join(__dirname, f), 'utf8');
  if (/speechSynthesis|SpeechSynthesisUtterance/.test(s)) fel_(f + ' innehåller talsyntes');
  if (/https?:\/\//.test(s) && f === 'public/app.js') fel_('app.js hämtar något utifrån');
});

/* 4. filer som appen måste ha */
['public/index.html', 'public/styles.css', 'public/app.js', 'public/data.js',
 'public/site.webmanifest', 'public/favicon.svg', 'public/icon-192.png',
 'public/icon-512.png', 'public/apple-touch-icon.png', 'public/kort.png']
  .forEach(function (f) {
    if (!fs.existsSync(path.join(__dirname, f))) fel_(f + ' saknas');
  });

const antalMp3 = fs.readdirSync(LJUD).filter(function (f) { return /\.mp3$/.test(f); }).length;
console.log((fel.length ? fel.length + ' fel' : '0 fel') + ' – ' + D.ANTAL + ' uppgifter, ' +
  meningar.length + ' meningar, ' + antalMp3 + ' mp3-filer');
varn.forEach(function (v) { console.log('  varning:', v); });
fel.forEach(function (f) { console.log('  FEL:', f); });
process.exit(fel.length ? 1 : 0);
