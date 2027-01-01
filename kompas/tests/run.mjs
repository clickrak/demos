// Runs the test personas through the scoring: node kompas/tests/run.mjs
import './_i18n.mjs';
import { allOffers, allCampuses } from './_data.mjs';
import { readFileSync } from 'node:fs';
import { scoreAll, subjectFit, declarationHelp, compareIds, estimatePoints, pointOffers, offerRegion, offerCountry } from '../core/scoring.js';
import { buildMarkdown, parseSaved, fromHomeText } from '../core/export.js';
import { t } from '../core/i18n.js';
import { PICTO_IDS } from '../studia/pictos.js';

const j = p => JSON.parse(readFileSync(new URL(p, import.meta.url)));
const data = {
  dimensions: j('../core/dimensions.json'),
  strengths: j('../core/strengths.json'),
  config: j('../studia/data/config.json'),
  questions: j('../studia/data/questions.json'),
  opportunities: j('../studia/data/opportunities.json'),
  offers: allOffers(),
  campuses: allCampuses(),
  sources: j('../studia/data/sources.json')
};

// Data integrity: every link points somewhere.
let bad = 0;
const cardIds = new Set(data.opportunities.map(c => c.id));
const campusIds = new Set(data.campuses.map(c => c.id));
const strengthIds = new Set(data.strengths.map(s => s.id));
for (const o of data.offers) {
  for (const c of o.cards) if (!cardIds.has(c)) { console.log('bad card link', o.id, c); bad++; }
  if (!campusIds.has(o.campus)) { console.log('bad campus', o.id); bad++; }
}
const sourceIds = new Set(data.sources.map(s => s.id));
const seen = new Set();
for (const o of data.offers) {
  if (seen.has(o.id)) { console.log('duplicate offer id', o.id); bad++; } seen.add(o.id);
  if (o.sourceId && !sourceIds.has(o.sourceId)) { console.log('unknown source', o.id, o.sourceId); bad++; }
  if (o.status === 'sourced' && !o.sourceId) { console.log('sourced without source', o.id); bad++; }
  // Complete records: every offer names what it needs, how long it takes and what comes after it.
  for (const k of ['name', 'institution', 'kind', 'level', 'durationYears', 'requires', 'next']) if (o[k] === undefined || o[k] === '') { console.log('offer field missing', o.id, k); bad++; }
  if (!o.requires?.note) { console.log('offer without requirement note', o.id); bad++; }
  if (o.private && !o.cost) { console.log('private offer without cost note', o.id); bad++; }
}
const open = data.offers.filter(o => o.status !== 'sourced');
console.log(`offers: ${data.offers.length}, sourced: ${data.offers.length - open.length}` + (open.length ? `, to verify: ${open.map(o => o.id).join(', ')}` : ''));
for (const c of data.campuses) if (!data.offers.some(o => o.campus === c.id)) console.log('warning: campus without offers', c.id);
for (const c of data.opportunities) {
  if (!data.offers.some(o => o.cards.includes(c.id))) { console.log('card without Kraków offer', c.id); bad++; }
  if (c.demand && !sourceIds.has(c.demand.sourceId)) { console.log('unknown demand source', c.id); bad++; }
  for (const s of c.strengths) if (!strengthIds.has(s)) { console.log('bad strength', c.id, s); bad++; }
  for (const r of c.related) if (!cardIds.has(r)) { console.log('bad related', c.id, r); bad++; }
}

// Transport: every campus an offer uses should have stops and a time from Kraków Główny (warning only).
try {
  const tr = j('../studia/data/db/pl/krakow/transport.json');
  for (const id of new Set(data.offers.map(o => o.campus))) if (!tr.campuses[id]?.fromHub) console.log('warning: no transport data for campus', id);
  for (const id of new Set(data.offers.map(o => o.campus))) if (tr.campuses[id]?.fromHub && !tr.campuses[id]?.fromRynek) console.log('warning: no fromRynek for campus', id);
} catch { console.log('warning: transport.json missing'); }

for (const p of j('../studia/data/personas.json')) {
  const r = scoreAll(p.answers, data);
  const s = r.slots;
  console.log(`\n${p.label}`);
  console.log('  top dims:', r.profile.top.slice(0, 3).join(', '));
  console.log('  ranking :', r.cards.map(c => `${c.card.id}:${c.fit.toFixed(0)}${c.reachable ? '' : '(blok)'}`).join('  '));
  console.log('  najlepsze:', s.best.map(c => c.card.id).join(', '));
  console.log('  most    :', s.most?.card.id, '| szybki start:', s.quick?.o.offer.name, '| niespodzianka:', s.surprise?.card.id || '-');
  const clusters = s.best.map(c => c.card.cluster);
  const okTop = (p.expect.topClusters ? p.expect.topClusters.includes(clusters[0]) : true)
    && (!p.expect.minClusters || new Set(clusters).size >= p.expect.minClusters) && (!s.quick || s.quick.o.offer.firstJob);
  const okNot = !(p.expect.notTop || []).some(id => s.best.some(c => c.card.id === id));
  console.log('  ' + (okTop && okNot ? 'PASS' : 'FAIL'));
  if (!(okTop && okNot)) bad++;
}
// Declaration helper (v2.2): subject fit scale, the best extra subject, stars, private offers, export round trip.
const ok = (cond, msg) => { if (!cond) { console.log('FAIL declaration:', msg); bad++; } };
const off = id => data.offers.find(o => o.id === id);
ok(subjectFit(off('ujcm-lekarski'), ['biologia']) === 0, 'medicine without chemistry is closed');
ok(subjectFit(off('ujcm-lekarski'), ['biologia', 'chemia', 'fizyka']) === 3, 'medicine with biology, chemistry, physics fits fully');
ok(subjectFit(off('ujcm-lekarski'), ['biologia', 'chemia']) === 1, 'medicine without maths or physics: none from the list');
ok(subjectFit(off('uj-psychologia'), ['polski']) === 2, 'psychology counts two from the list: one is part');
ok(subjectFit(off('uj-psychologia'), ['polski', 'biologia']) === 3, 'psychology with two from the list fits fully');
ok(subjectFit(off('ksm-higienistka'), []) === null, 'no-matura school does not depend on subjects');
ok(subjectFit(off('asp-wzornictwo'), ['matematyka']) === null, 'exam-only school does not depend on subjects');
const pB = j('../studia/data/personas.json').find(p => p.id === 'B');
const hB = declarationHelp(scoreAll(pB.answers, data), pB.answers, data);
ok(hB.basis === 'options' && hB.gains[0]?.subject === 'chemia' && hB.gains[0].opens.some(o => o.id === 'ujcm-farmacja'), 'persona B: chemistry opens pharmacy');
ok(hB.keep[0]?.subject === 'matematyka', 'persona B: keep maths first');
ok(hB.gains.every(g => !pB.answers.rozszerzenia.includes(g.subject)), 'never suggests a subject he already takes');
const aS = { ...structuredClone(pB.answers), stars: ['ujcm-lekarski', 'agh-informatyka', 'gone-offer'] };
const hS = declarationHelp(scoreAll(aS, data), aS, data);
ok(hS.basis === 'stars' && hS.total === 2, 'stars are the basis and unknown ids are skipped');
ok(hS.needMore.some(o => o.id === 'ujcm-lekarski'), 'medicine needs two new subjects for maths + physics');
const aP = { ...structuredClone(pB.answers), privateOk: 'nie', stars: ['uafm-lekarski', 'agh-informatyka'] };
ok(declarationHelp(scoreAll(aP, data), aP, data).total === 1, 'private offers he ruled out are left out');
{ // v4.13 T1: "Tylko publiczne" hides every private offer; "Tak" shows each one with the paid flag.
  const priv = r => r.cards.flatMap(c => c.offers.filter(x => x.offer.private));
  const aNie = { ...structuredClone(pB.answers), privateOk: 'nie', stars: [] }, aTak = { ...structuredClone(pB.answers), privateOk: 'tak', stars: [] };
  const rNie = scoreAll(aNie, data), rTak = scoreAll(aTak, data);
  const nPriv = data.offers.filter(o => o.private && !offerRegion(o, data) && !offerCountry(o, data)).length;
  const hNie = declarationHelp(rNie, aNie, data);
  const helpIds = [...hNie.free, ...hNie.gains.flatMap(g => [...g.opens, ...g.better]), ...hNie.needMore].map(o => o.id);
  ok(priv(rNie).length > 0 && priv(rNie).every(x => x.check.hidden === true && !x.check.reachable), 'private: every private offer is hidden for "nie"');
  ok(!helpIds.some(id => data.offers.find(o => o.id === id)?.private), 'private: none is in the declaration helper for "nie"');
  ok(!rNie.slots.quick?.o.offer.private, 'private: the quick start is never a private offer for "nie"');
  ok(priv(rTak).every(x => x.check.flags.includes(t('core.check.private_paid'))), 'private: every private offer carries the paid flag for "tak"');
  ok(new Set(priv(rTak).map(x => x.offer.id)).size === nPriv, 'private: all Kraków private offers are listed for "tak"');
  console.log(`private offers: ${nPriv} in Kraków, all hidden for 'nie'`);
}
{ // v4.14 T1: "Tylko publiczne" hides private offers in the other cities too (generic over config.cities).
  const priv = r => r.cards.flatMap(c => c.offers.filter(x => x.offer.private));
  for (const city of (data.config.cities || []).filter(x => !x.home)) {
    const inCity = o => offerRegion(o, data) === city.id;
    const nCity = data.offers.filter(o => o.private && inCity(o)).length;
    if (!nCity) continue;
    const base = { ...structuredClone(pB.answers), studyCities: ['Kraków', city.name], stars: [] };
    const aNie = { ...base, privateOk: 'nie' }, aTak = { ...base, privateOk: 'tak' };
    const rNie = scoreAll(aNie, data), rTak = scoreAll(aTak, data);
    const pNie = priv(rNie).filter(x => inCity(x.offer)), pTak = priv(rTak).filter(x => inCity(x.offer));
    const hNie = declarationHelp(rNie, aNie, data);
    const helpIds = [...hNie.free, ...hNie.gains.flatMap(g => [...g.opens, ...g.better]), ...hNie.needMore].map(o => o.id);
    ok(pNie.length > 0 && pNie.every(x => x.check.hidden === true && !x.check.reachable), `private ${city.id}: every private offer is hidden for "nie"`);
    ok(!helpIds.some(id => { const o = data.offers.find(x => x.id === id); return o?.private && inCity(o); }), `private ${city.id}: none is in the declaration helper for "nie"`);
    const mdNie = buildMarkdown(aNie, rNie, { ...data, scenarios: j('../studia/data/scenarios.json') }, '2026-12-21');
    ok(!data.offers.filter(o => o.private && inCity(o)).some(o => mdNie.includes(`${o.name} (${o.institution})`) || mdNie.includes(o.institution)), `private ${city.id}: no private offer in the saved file for "nie"`);
    ok(rNie.cards.some(c => c.offers.some(x => inCity(x.offer) && !x.offer.private && !x.check.hidden)), `private ${city.id}: public offers still show for "nie"`);
    ok(pTak.every(x => x.check.flags.includes(t('core.check.private_paid'))), `private ${city.id}: every private offer carries the paid flag for "tak"`);
    ok(new Set(pTak.map(x => x.offer.id)).size === nCity, `private ${city.id}: all private offers are listed for "tak"`);
    console.log(`private offers: ${nCity} in ${city.name}, all hidden for 'nie'`);
  }
}
{ // v4.3: offers abroad only for a kid who picked that country; card order, fits and slots never change.
  const pA = j('../studia/data/personas.json').find(p => p.id === 'A');
  const country = o => data.campuses.find(c => c.id === o.campus)?.country;
  const listed = r => r.cards.flatMap(c => c.offers.map(x => x.offer)).filter(country);
  const sig = r => JSON.stringify([r.cards.map(c => [c.card.id, c.fit.toFixed(3), c.reachable]), [...r.slots.best, r.slots.most, r.slots.surprise].map(c => c?.card.id), r.slots.quick?.o.offer.id]);
  const aNo = structuredClone(pA.answers), aDe = { ...structuredClone(pA.answers), homePlaces: [...(pA.answers.homePlaces || []), 'Niemcy'] };
  const rNo = scoreAll(aNo, data), rDe = scoreAll(aDe, data);
  ok(listed(rNo).length === 0, 'abroad: no offer abroad without Niemcy or Wielka Brytania');
  ok(listed(rDe).length > 0 && listed(rDe).every(o => country(o) === 'Niemcy'), 'abroad: Niemcy in homePlaces lists only the German offers');
  ok(sig(rNo) === sig(rDe), 'abroad: card order, fits and slots equal with and without Niemcy');
  ok(declarationHelp(rDe, aDe, data).total === declarationHelp(rNo, aNo, data).total, 'abroad: the declaration helper skips offers abroad');
}
const aE = { ...structuredClone(pB.answers), rozszerzenia: [] };
ok(Array.isArray(declarationHelp(scoreAll(aE, data), aE, data).gains), 'no extended subjects does not crash');
const md = buildMarkdown(aS, scoreAll(aS, data), { ...data, scenarios: j('../studia/data/scenarios.json') }, '2026-11-21');
ok(md.includes('## Moje gwiazdki') && md.includes('## Deklaracja maturalna: podpowiedź'), 'export lists stars and the declaration hint');
ok(JSON.stringify(parseSaved(md).answers.stars) === JSON.stringify(aS.stars), 'stars survive save and load');
// Compare starred offers (v2.4): only starred ids, 2–3 of them, his pick kept, export table one column per offer.
const sc = { ...data, scenarios: j('../studia/data/scenarios.json') };
const aC = { ...structuredClone(pB.answers), stars: ['agh-informatyka', 'agh-cyber', 'pk-informatyka', 'uj-informatyka'], compare: ['pk-informatyka', 'uj-informatyka', 'gone'] };
ok(JSON.stringify(compareIds(aC, data)) === JSON.stringify(['pk-informatyka', 'uj-informatyka']), 'compare keeps his pick of starred offers');
ok(compareIds({ ...aC, compare: [] }, data).length === 3, 'compare defaults to the first 3 stars');
ok(compareIds({ ...aC, stars: ['agh-cyber'], compare: [] }, data).length === 0, 'one star: nothing to compare');
const mdC = buildMarkdown(aC, scoreAll(aC, data), sc, '2026-11-21');
const head = mdC.split('\n').find(l => l.startsWith('| | '));
ok(mdC.includes('## Porównanie') && head && head.split('|').length - 3 === 2, 'export compare table has one column per compared offer');
ok(JSON.stringify(parseSaved(mdC).answers.compare) === JSON.stringify(aC.compare), 'compare pick survives save and load');
// Points estimate (v4.0): AGH WR = 2·M + 6·P1 + 2·P2 (M = maths, basic level; P1, P2 = extended, not the same subject).
const est = (id, e) => estimatePoints(off(id), e, data.config);
const e1 = est('agh-informatyka', { matematyka: { p: 90, r: 80 }, fizyka: { r: 70 } });
ok(e1?.points === 800 && e1.p1 === 'matematyka' && e1.p2 === 'fizyka', 'AGH informatyka: 2·90 + 6·80 + 2·70 = 800');
const e2 = est('agh-inz-biomed', { matematyka: { p: 70 }, biologia: { r: 90 }, chemia: { r: 60 } });
ok(e2?.points === 800 && e2.p1 === 'biologia', 'AGH biomedical: biology as the main subject, 2·70 + 6·90 + 2·60 = 800');
const e3 = est('agh-inz-biomed', { matematyka: { p: 70 }, biologia: { r: 90 } });
ok(e3?.points === null && e3.missing.length === 1 && e3.missing[0].level === 'r' && !e3.missing[0].subjects.includes('biologia'), 'one extended subject: P2 missing, never guessed');
const e4 = est('agh-elektrotechnika', { matematyka: { p: 100, r: 100 }, angielski: { r: 100 } });
ok(e4?.points === 1000, 'foreign language counts on Elektrotechnika and the maximum is 1000');
ok(est('agh-cyber', { matematyka: { p: 80, r: 60 }, chemia: { r: 100 } })?.points === null, 'Cyberbezpieczeństwo: chemistry is not on its lists');
ok(est('uj-psychologia', { matematyka: { p: 80 } }) === null, 'no rule: no estimate');
ok(est('agh-informatyka', { matematyka: { p: 90 }, fizyka: { p: 90 } })?.points === null, 'a basic-level result does not count for P1/P2');
// Points estimate (v4.5): UEK = first subject + one from the list, each up to 100 (extended as it is, basic × 0.6, the better one), max 200.
const u1 = est('uek-informatyka-stosowana', { matematyka: { r: 70 }, angielski: { p: 90 } });
ok(u1?.points === 124 && u1.max === 200 && u1.p1 === 'matematyka' && u1.p2 === 'angielski', 'UEK Informatyka stosowana: maths ext 70 + 0.6 × English basic 90 = 124');
const u2 = est('uek-finanse', { matematyka: { r: 30, p: 90 }, polski: { p: 80 } });
ok(u2?.points === 102, 'UEK Finanse: 0.6 × 90 = 54 beats a weak extended 30; + 0.6 × 80 = 48, total 102');
const u3 = est('uek-prawo', { polski: { p: 80 } });
ok(u3?.points === null && u3.missing.length === 1 && u3.missing[0].subjects.includes('historia') && !u3.missing[0].subjects.includes('polski'), 'UEK Prawo: second subject missing, never guessed');
const u4 = est('uek-zarzadzanie', { angielski: { r: 80, p: 100 }, geografia: { r: 60 }, historia: { p: 100 } });
ok(u4?.points === 140 && u4.p2 === 'geografia', 'UEK Zarządzanie: language 80 (ext beats 0.6 × 100) + geography 60; history at basic does not count');
ok(est('uek-gbs', { angielski: { r: 100 }, niemiecki: { r: 100 } })?.points === null, 'UEK GBS: German is not on the second list');
ok(est('uek-finanse', { matematyka: { r: 100 } })?.points === null, 'UEK: first and second subject are never the same');
const aU = { ...structuredClone(pB.answers), stars: ['uek-finanse', 'agh-informatyka'], expected: { matematyka: { p: 90, r: 80 }, fizyka: { r: 70 } } };
const oU = pointOffers(scoreAll(aU, data), aU, data);
ok(oU.some(o => o.id === 'uek-finanse') && oU.some(o => o.id === 'agh-informatyka'), 'starred UEK and AGH offers are both in the estimate');
ok(buildMarkdown(aU, scoreAll(aU, data), sc, '2026-11-21').includes('150'), 'export lists the UEK estimate (80 + 70 = 150)');
const aX = { ...structuredClone(pB.answers), stars: ['agh-informatyka', 'agh-cyber'], expected: { matematyka: { p: 90, r: 80 }, fizyka: { r: 70 } } };
ok(pointOffers(scoreAll(aX, data), aX, data).some(o => o.id === 'agh-cyber'), 'starred AGH offers are in the estimate');
const mdX = buildMarkdown(aX, scoreAll(aX, data), sc, '2026-11-21');
ok(mdX.includes('## Moje punkty (szacunek)') && mdX.includes('800'), 'export has the points section with the estimate');
ok(JSON.stringify(parseSaved(mdX).answers.expected) === JSON.stringify(aX.expected), 'expected % survive save and load');
ok(!md.includes('## Moje punkty'), 'export without expected % has no points section');
// Coverage waves (v2.8+): each new card is in the top 3 of its own test kid, and no card is in the top 3 of more than half of the kids.
const OWN = { U: 'dane-medyczne', V: 'energetyka', W: 'jezyki', X: 'medycyna', Y: 'obronnosc', Z: 'pielegniarstwo', AA: 'psychologia', AB: 'sluzby', AC: 'sport', AD: 'woda', R: 'zywienie', S: 'weterynaria', T: 'geografia', N: 'spoleczenstwo', O: 'nauka', P: 'sztuka-scena', Q: 'historia', J: 'prawo', K: 'architektura', L: 'mechanika', M: 'edukacja', G: 'morze', H: 'lotnictwo', I: 'historia-sztuki', F: 'media-cyfrowe' };
const personas = j('../studia/data/personas.json'), topCount = {};
for (const p of personas) {
  const best = scoreAll(p.answers, data).slots.best.map(c => c.card.id);
  for (const id of best) topCount[id] = (topCount[id] || 0) + 1;
  if (OWN[p.id]) ok(best.includes(OWN[p.id]), `persona ${p.id} has ${OWN[p.id]} in the top 3`);
}
for (const [id, n] of Object.entries(topCount)) ok(n <= personas.length / 2, `card ${id} is top 3 for ${n} of ${personas.length} kids (max half)`);
// v3.0: every card is in the top 3 of at least one kid, and every kid keeps his first card (a weight change cannot move them silently).
for (const c of data.opportunities) ok(topCount[c.id] > 0, `card ${c.id} is in some kid's top 3`);
const FIRST = { A: 'edukacja', B: 'laboratorium', C: 'zywienie', D: 'projektowanie', E: 'handel', F: 'media-cyfrowe', G: 'morze', H: 'lotnictwo', I: 'historia-sztuki', J: 'prawo', K: 'architektura', L: 'mechanika', M: 'edukacja', N: 'spoleczenstwo', O: 'nauka', P: 'sztuka-scena', Q: 'historia', R: 'zywienie', S: 'weterynaria', T: 'geografia', U: 'dane-medyczne', V: 'energetyka', W: 'jezyki', X: 'medycyna', Y: 'obronnosc', Z: 'pielegniarstwo', AA: 'psychologia', AB: 'sluzby', AC: 'sport', AD: 'woda' };
for (const p of personas) ok(FIRST[p.id] && scoreAll(p.answers, data).slots.best[0].card.id === FIRST[p.id], `persona ${p.id} keeps ${FIRST[p.id]} first`);
for (const id of Object.values(OWN)) ok(data.opportunities.some(c => c.id === id), `card ${id} exists`);
console.log(`reachability: ${Object.keys(topCount).length} of ${data.opportunities.length} cards reach a top 3; most often: ${Object.entries(topCount).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => k + ' ' + v).join(', ')}`);

// v4.11: cities. A kid who also picks another city (built here, not a new persona) keeps the same cards, order and slots;
// the city offers are added to his cards and get their own line in the file; without the answer no city offer shows.
// v4.16 M1: one loop over every city in config.cities with `db` (Katowice i okolice, Warszawa, …); a city with 0 offers is skipped.
{
  const regionOf = o => data.campuses.find(c => c.id === o.campus)?.region;
  for (const p of personas) ok(!scoreAll(p.answers, data).cards.some(c => c.offers.some(o => regionOf(o.offer))), `persona ${p.id}: no city offer without the answer`);
  for (const city of (data.config.cities || []).filter(c => c.db && !c.home)) {
    const cOffers = data.offers.filter(o => regionOf(o) === city.id);
    if (!cOffers.length) { console.log(`cities: 0 offers in ${city.name} (skipped)`); continue; }
    const pick = ['Kraków', city.name];
    for (const p of personas) {
      const a0 = p.answers, aK = { ...structuredClone(a0), studyCities: pick };
      const r0 = scoreAll(a0, data), rK = scoreAll(aK, data);
      const ord = r => JSON.stringify([r.cards.map(c => c.card.id + c.fit.toFixed(3) + c.reachable), r.slots.best.map(c => c.card.id), r.slots.most?.card.id, r.slots.surprise?.card.id, r.slots.quick?.o.offer.id]);
      ok(ord(r0) === ord(rK), `persona ${p.id}: picking ${city.name} keeps cards, order and slots`);
      ok(!rK.cards.some(c => c.offers.some(o => regionOf(o.offer) && regionOf(o.offer) !== city.id)), `persona ${p.id}: picking ${city.name} shows no offer of another city`);
    }
    const aK = { ...structuredClone(personas[0].answers), studyCities: pick }, rK = scoreAll(aK, data);
    const shown = rK.cards.flatMap(c => c.offers).filter(o => regionOf(o.offer) === city.id);
    ok(shown.length === cOffers.reduce((n, o) => n + o.cards.length, 0), `all ${cOffers.length} ${city.name} offers are listed under their cards when ${city.name} is picked`);
    const mdK = buildMarkdown(aK, rK, sc, '2026-11-21');
    ok([...rK.slots.best, rK.slots.most, rK.slots.surprise].filter(Boolean).some(c => c.offers.some(o => regionOf(o.offer) === city.id && o.check.reachable)) ? mdK.includes(city.name + ': ') : true, `export has the ${city.name} line when a shown card has a reachable ${city.name} offer`);
    ok(JSON.stringify(parseSaved(mdK).answers.studyCities) === JSON.stringify(aK.studyCities), `studyCities with ${city.name} survive save and load`);
    console.log(`cities: ${cOffers.length} offers in ${city.name}, on ${new Set(cOffers.flatMap(o => o.cards)).size} cards`);
    if (city.fromHome) { const f = city.fromHome; console.log(`from Kraków: ${f.station} ${f.typMin ? 'typ ' + f.typMin + ', ' : ''}fast ${f.fastMin}`); }
  }
}

// v5.0 V2: four cities you can compare. One block over every city in config.cities with `db`:
// (a) data is complete, (b) a kid who picks all cities keeps his Kraków result and gets every city group,
// (c) "Tylko publiczne" with all cities hides every private offer, (d) the train line is in the file only for a city with `fromHome`.
{
  const regionOf = o => data.campuses.find(c => c.id === o.campus)?.region;
  const cities = (data.config.cities || []).filter(c => c.db && !c.home);
  const pA = personas.find(p => p.id === 'A');
  const all = ['Kraków', ...cities.map(c => c.name)];
  const aA = structuredClone(pA.answers), aAll = { ...structuredClone(pA.answers), studyCities: all, privateOk: 'tak', stars: [] };
  const rA = scoreAll(aA, data), rAll = scoreAll(aAll, data);
  const ord = r => JSON.stringify([r.cards.map(c => c.card.id + c.fit.toFixed(3) + c.reachable), r.slots.best.map(c => c.card.id), r.slots.most?.card.id, r.slots.surprise?.card.id, r.slots.quick?.o.offer.id]);
  ok(ord(rA) === ord(rAll), 'four cities: persona A with all cities keeps cards, order and slots');
  const homeIds = r => JSON.stringify(r.cards.map(c => c.offers.filter(o => !regionOf(o.offer)).map(o => o.offer.id)));
  ok(homeIds(rA) === homeIds(rAll), 'four cities: persona A keeps the same Kraków offers on every card');
  const top = [...rAll.slots.best, rAll.slots.most, rAll.slots.surprise].filter(Boolean);
  const mdAll = buildMarkdown(aAll, rAll, sc, '2026-12-29');
  const aNie = { ...aAll, privateOk: 'nie' }, rNie = scoreAll(aNie, data), mdNie = buildMarkdown(aNie, rNie, sc, '2026-12-29');
  const hNie = declarationHelp(rNie, aNie, data);
  const helpIds = [...hNie.free, ...hNie.gains.flatMap(g => [...g.opens, ...g.better]), ...hNie.needMore].map(o => o.id);
  const privAll = data.offers.filter(o => o.private);
  ok(rNie.cards.flatMap(c => c.offers).filter(x => x.offer.private).every(x => x.check.hidden === true && !x.check.reachable), 'four cities "nie": every private offer is hidden on the screen');
  ok(!helpIds.some(id => data.offers.find(o => o.id === id)?.private), 'four cities "nie": no private offer in the declaration helper');
  ok(!privAll.some(o => mdNie.includes(t('core.export.offer_label', { name: o.name, institution: o.institution }))), 'four cities "nie": no private offer in the saved file');
  for (const city of cities) {
    const cOffers = data.offers.filter(o => regionOf(o) === city.id);
    ok(cOffers.length >= 10, `four cities: ${city.name} has at least 10 offers (${cOffers.length})`);
    for (const o of cOffers) ok(o.url && o.sourceId && o.requires && o.level && o.durationYears > 0, `four cities: ${o.id} has url, sourceId, requires, level and length`);
    const want = top.filter(c => data.offers.some(o => regionOf(o) === city.id && o.cards.includes(c.card.id)));
    ok(want.every(c => c.offers.some(o => regionOf(o.offer) === city.id)), `four cities: a city group in ${city.name} for each of his top cards that has an offer there`);
    const hasLine = mdAll.includes(t('core.export.in_city', { city: city.name, list: '' }).trim().split(':')[0] + ':');
    const fh = fromHomeText(city, 'core.export.from_home', 'core.export.from_home_fast', { city: city.name });
    if (city.fromHome) ok(!hasLine || (fh && mdAll.includes(fh)), `four cities: ${city.name} train line is in the file`);
    else ok(!mdAll.includes(t('core.export.from_home_fast', { city: city.name, fast: '' }).split(':')[0] + ': z Krakowa'), `four cities: no train line for ${city.name} (no timetable data)`);
    const nTop = want.length, nShown = rAll.cards.flatMap(c => c.offers).filter(o => regionOf(o.offer) === city.id).length;
    console.log(`four cities: ${city.name} ${cOffers.length} offers, ${cOffers.filter(o => o.private).length} private, groups on ${nTop} of his top cards, ${nShown} offer lines for persona A, train line ${city.fromHome ? (hasLine ? 'in file' : 'no city line in file') : 'none'}`);
  }
}

// v5.1.1: city switch (Szymon, 30 Dec 2026). Users see only the home city and cities with "live": true; the rest load only with ?cities=all.
{
  const cs = data.config.cities || [], live = cs.filter(c => c.home || c.live).map(c => c.name);
  ok(cs.every(c => c.home || typeof c.live === 'boolean'), 'city switch: every non-home city has "live" true or false');
  ok(cs.every(c => !c.live || c.db), 'city switch: a live city has its data ("db": true)');
  const app = readFileSync(new URL('../studia/app.js', import.meta.url), 'utf8');
  ok(/filter\(c => c\.db && !c\.home && cityOn\(c\)\)/.test(app), 'city switch: the app loads only switched-on cities');
  console.log(`city switch: live ${live.join(', ')}; hidden ${cs.filter(c => !c.home && !c.live).map(c => c.name).join(', ') || 'none'} (preview: ?cities=all)`);
}

// v2.5: every activity and situation card has its pictogram.
for (const a of data.questions.activities) ok(PICTO_IDS.act.includes(a.id), `activity ${a.id} has a pictogram`);
for (const q of data.questions.situations) ok(PICTO_IDS.sit.includes(q.id), `situation ${q.id} has a pictogram`);
console.log(`\ndeclaration helper: persona B best extra subject ${hB.gains[0]?.subject}, stars basis ${hS.total} offers`);

// v5.3 B0: the 1 Jan 2027 GTFS run lost every bus line on 28 of 34 campuses. Keep the Kraków travel data whole.
{
  const tr = j('../studia/data/db/pl/krakow/transport.json'), cs = Object.entries(tr.campuses);
  const withBus = cs.filter(([, c]) => (c.stops || []).some(s => (s.bus || []).length)).length;
  const noRynek = cs.filter(([, c]) => !c.fromRynek).map(([id]) => id);
  ok(withBus * 2 >= cs.length, `transport.json: at least half of the Kraków campuses list a bus line (${withBus} of ${cs.length})`);
  ok(noRynek.length === 0, `transport.json: every campus has fromRynek${noRynek.length ? ' (missing: ' + noRynek.join(', ') + ')' : ''}`);
}

process.exit(bad ? 1 : 0);
