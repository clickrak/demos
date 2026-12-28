// Cheap safety net: node kompas/tests/syntax.mjs
// 1) every app script parses (the persona tests never load app.js, so a typo there used to slip through),
// 2) every data file is valid JSON, 3) ids that point from one data file to another exist.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const walk = d => readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? (n === 'vendor' ? [] : walk(p)) : [p]; });
const files = ['core', 'studia', 'liceum'].flatMap(d => walk(join(root, d)));
let bad = 0;
const fail = m => { console.log('FAIL', m); bad++; };

for (const f of files.filter(f => f.endsWith('.js'))) {
  const r = spawnSync(process.execPath, ['--input-type=module', '--check'], { input: readFileSync(f) });
  if (r.status !== 0) fail(`${f.slice(root.length)} does not parse: ${String(r.stderr).split('\n').slice(0, 4).join(' ')}`);
}
const json = {};
for (const f of files.filter(f => f.endsWith('.json'))) {
  try { json[f.slice(root.length)] = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { fail(`${f.slice(root.length)} is not valid JSON: ${e.message}`); }
}

// v4.11: study offers and campuses of all cities (Kraków + config.cities with "db": true), as the app loads them.
const CITY_IDS = ['krakow', ...((json['studia/data/config.json'] || {}).cities || []).filter(c => c.db && !c.home).map(c => c.id)];
const OFFERS = CITY_IDS.flatMap(id => json[`studia/data/db/pl/${id}/offers.json`] || []);
const CAMPUSES = CITY_IDS.flatMap(id => json[`studia/data/db/pl/${id}/campuses.json`] || []);
const ids = list => new Set((list || []).map(x => x.id));
const refs = (what, wanted, known) => { for (const id of wanted) if (id && !known.has(id)) fail(`${what}: unknown id "${id}"`); };
{ // Studia
  const cards = json['studia/data/opportunities.json'] || [], sc = json['studia/data/scenarios.json'] || {}, src = ids(json['studia/data/sources.json']);
  const str = ids(json['core/strengths.json']);
  refs('studia sector card', (sc.sectors || []).flatMap(s => s.cards), ids(cards));
  refs('studia force sector', (sc.forces || []).flatMap(f => f.sectors), ids(sc.sectors));
  refs('studia card force', cards.map(c => c.force), ids(sc.forces));
  refs('studia force source', (sc.forces || []).map(f => f.sourceId), src);
  refs('studia card strength', cards.flatMap(c => c.strengths || []), str);
  for (const c of cards) if (!c.force) fail(`studia card "${c.id}" has no force`);
  const offers = OFFERS;
  refs('studia offer source', offers.map(o => o.sourceId), src);
  for (const o of offers) if (o.url !== undefined && !/^https?:\/\//.test(o.url)) fail(`studia offer "${o.id}": url must be http(s)`); // v2.7: official page per offer
  { // v4.0: points estimate rules. Every points.rule exists, every AGH offer with a threshold has points, rule sources are known.
    const cfg = json['studia/data/config.json'] || {}, rules = cfg.pointRules || {}, subj = new Set([...(json['studia/data/questions.json']?.subjects || []), 'język obcy']);
    for (const [k, r] of Object.entries(rules)) {
      refs(`studia pointRules.${k} source`, [r.sourceId, r.formulaSourceId, r.changeSourceId].filter(Boolean), src);
      if (r.type === 'sum2') { // v4.5 (UEK): two subjects, each up to max/2; basic level × basicFactor
        if (!(r.max > 0) || !(r.basicFactor > 0 && r.basicFactor <= 1) || !r.sourceId) fail(`studia pointRules.${k}: sum2 needs max, basicFactor (0–1] and sourceId`);
        for (const s of r.basicSubjects || []) if (!subj.has(s)) fail(`studia pointRules.${k}: basic subject "${s}" is not a matura subject`);
      } else if (r.type && r.type !== 'agh') fail(`studia pointRules.${k}: unknown type "${r.type}"`);
      else if (!(r.max > 0) || !r.M || !r.P1 || !r.P2) fail(`studia pointRules.${k}: needs max, M, P1, P2`);
      else if (r.M.weight * 100 + r.P1.weight * 100 + r.P2.weight * 100 !== r.max) fail(`studia pointRules.${k}: weights x 100 must add up to max`);
    }
    for (const o of offers.filter(o => o.points)) {
      if (!rules[o.points.rule]) fail(`studia offer "${o.id}": unknown points.rule "${o.points.rule}"`);
      if (!o.points.p1?.length || !o.points.p2?.length) fail(`studia offer "${o.id}": points needs p1 and p2`);
      for (const s of [...(o.points.p1 || []), ...(o.points.p2 || [])]) if (!subj.has(s)) fail(`studia offer "${o.id}": points subject "${s}" is not a matura subject`);
      refs(`studia offer ${o.id} points source`, [o.points.sourceId], src);
    }
    for (const o of offers) if (o.threshold?.sourceId === 'otou-agh-progi-2026' && !o.points) fail(`studia offer "${o.id}": AGH threshold without points rule`);
    for (const o of offers) if ((/^UEK/.test(o.institution || '') || /^Uniwersytet Ekonomiczny w Krakowie/.test(o.institution || '')) && o.points?.rule !== 'uek') fail(`studia offer "${o.id}": UEK offer without the uek points rule`); // v4.5
    for (const o of offers.filter(o => o.points && rules[o.points.rule]?.type === 'sum2')) { // v4.5: first and second subject can never be only the same one
      const ex = l => l.flatMap(s => (s === 'język obcy' ? cfg.languageSubjects || [] : [s]));
      const a = ex(o.points.p1 || []), b = ex(o.points.p2 || []);
      if (!a.some(x => b.some(y => y !== x))) fail(`studia offer "${o.id}": sum2 lists leave no different pair`);
    }
  }
  { // v4.1: strict. Every offer needs an official url, except this allow-list (no official course page found on 6 Dec 2026)
    const noUrlAllowed = new Set(['awf-wf', 'zse1-administracja']);
    const noUrl = offers.filter(o => !o.url);
    console.log(`studia offers without url: ${noUrl.length}${noUrl.length ? ' (' + noUrl.map(o => o.id).join(', ') + ')' : ''}`);
    for (const o of noUrl) if (!noUrlAllowed.has(o.id)) fail(`studia offer "${o.id}": needs an official url`);
    for (const id of noUrlAllowed) { const o = offers.find(x => x.id === id); if (o?.url) fail(`studia offer "${id}": has a url now, remove it from the allow-list`); }
  }
  for (const o of offers) if (o.ukraine !== undefined) { // v3.7: Ukraine-linked offer (A philology, B joint diploma, C taught in Ukrainian/English, F reconstruction)
    const u = o.ukraine, keys = ['type', 'note', 'sourceId', 'url', 'partner'];
    if (!u || typeof u !== 'object') { fail(`studia offer "${o.id}": ukraine must be an object`); continue; }
    for (const k of Object.keys(u)) if (!keys.includes(k)) fail(`studia offer "${o.id}": ukraine must not hold "${k}"`);
    if (!['A', 'B', 'C', 'F'].includes(u.type)) fail(`studia offer "${o.id}": ukraine.type must be A, B, C or F`);
    if (typeof u.note !== 'string' || !u.note.trim() || u.note.length > 170) fail(`studia offer "${o.id}": ukraine.note must be 1–170 characters`);
    if (!src.has(u.sourceId)) fail(`studia offer "${o.id}": ukraine has unknown sourceId "${u.sourceId}"`);
    if (!/^https?:\/\//.test(u.url || '')) fail(`studia offer "${o.id}": ukraine.url must be http(s)`);
    if (u.partner !== undefined && (typeof u.partner !== 'string' || !u.partner.trim())) fail(`studia offer "${o.id}": ukraine.partner must be text`);
  }
  { // v4.3: offers abroad. A campus `country` is a value of neededWhere; its offers carry teachLang, cost, url, source and a note-only requires.
    const camps = CAMPUSES, places = json['studia/data/questions.json']?.neededWhere || [];
    for (const c of camps) if (c.country !== undefined && (!places.includes(c.country) || !c.outside || !c.city)) fail(`studia campus "${c.id}": country must be a neededWhere value, with outside and city`);
    for (const o of offers) {
      if (o.teachLang !== undefined && !['de', 'en'].includes(o.teachLang)) fail(`studia offer "${o.id}": teachLang must be de or en`);
      const c = camps.find(x => x.id === o.campus);
      if (!c?.country) continue;
      if (!/^https?:\/\//.test(o.url || '') || !src.has(o.sourceId) || !o.teachLang || typeof o.cost !== 'string' || !o.cost.trim()) fail(`studia offer "${o.id}": an offer abroad needs url, sourceId, teachLang and cost`);
      if (Object.keys(o.requires || {}).join() !== 'note' || !o.requires.note.trim()) fail(`studia offer "${o.id}": an offer abroad must have requires with only note`);
    }
  }
  { // v4.11: cities. config.cities: one home city; each city name is a studyCities value; a city with "db" has its folder.
    // A campus with `region` is a city id with "db", has outside and city (the real town); its offers carry url and sourceId.
    // Offer and campus ids are unique across all cities; offers of a city folder use campuses of that city.
    const cfgC = (json['studia/data/config.json'] || {}).cities || [], sc = json['studia/data/questions.json']?.studyCities || [];
    if (cfgC.filter(c => c.home).length !== 1) fail('studia config.cities: exactly one home city');
    for (const c of cfgC) {
      if (!sc.includes(c.name)) fail(`studia city "${c.id}": name must be a studyCities value`);
      if (c.db && (!Array.isArray(json[`studia/data/db/pl/${c.id}/offers.json`]) || !Array.isArray(json[`studia/data/db/pl/${c.id}/campuses.json`]))) fail(`studia city "${c.id}": db/pl/${c.id}/offers.json and campuses.json must exist`);
    }
    for (const v of sc) if (!cfgC.some(c => c.name === v)) fail(`studia studyCities "${v}" is not in config.cities`);
    // v4.21 D1: train time from the home city. Only on a non-home city with "db"; sourceId resolves; minutes 30–600; fastest ≤ usual.
    const srcIds = new Set((json['studia/data/sources.json'] || []).map(s => s.id));
    for (const c of cfgC.filter(x => x.fromHome)) {
      const f = c.fromHome, w = `studia city "${c.id}" fromHome`;
      if (c.home || !c.db) fail(`${w}: only on a non-home city with "db"`);
      if (f.mode !== 'train' || !f.station || !srcIds.has(f.sourceId)) fail(`${w}: needs mode "train", station and a known sourceId`);
      if (!(f.fastMin >= 30 && f.fastMin <= 600) || (f.typMin !== undefined && !(f.typMin >= 30 && f.typMin <= 600))) fail(`${w}: minutes must be 30–600 (fastMin required)`);
      if (f.typMin !== undefined && f.fastMin > f.typMin) fail(`${w}: fastMin must be ≤ typMin`);
    }
    const dbIds = cfgC.filter(c => c.db && !c.home).map(c => c.id);
    for (const [k, list] of [['offer', OFFERS], ['campus', CAMPUSES]]) { const seen = new Set(); for (const x of list) { if (seen.has(x.id)) fail(`studia ${k} "${x.id}" twice across cities`); seen.add(x.id); } }
    for (const c of CAMPUSES) if (c.region !== undefined && (!dbIds.includes(c.region) || !c.outside || !c.city)) fail(`studia campus "${c.id}": region must be a city id with db, with outside and city`);
    for (const id of dbIds) {
      const camps = json[`studia/data/db/pl/${id}/campuses.json`] || [];
      for (const c of camps) if (c.region !== id) fail(`studia campus "${c.id}" in folder ${id} must have region "${id}"`);
      for (const o of json[`studia/data/db/pl/${id}/offers.json`] || []) {
        if (!camps.some(c => c.id === o.campus)) fail(`studia offer "${o.id}" in folder ${id}: campus must be in the same folder`);
        if (!/^https?:\/\//.test(o.url || '') || !src.has(o.sourceId)) fail(`studia offer "${o.id}" in folder ${id}: needs url and a known sourceId`);
        if (!(o.durationYears > 0) || !o.level || !o.institution || !Array.isArray(o.cards) || !o.cards.length) fail(`studia offer "${o.id}": needs level, durationYears, institution and cards`);
      }
    }
  }
  { // v4.4: calendar 2027. Known kind; an ISO date, or dateFrom <= dateTo, or status nieogloszone with no date; campus and source resolve.
    const cal = json['studia/data/calendar.json'], camps = CAMPUSES, srcs = json['studia/data/sources.json'] || [];
    const KINDS = ['deklaracja', 'matura-start', 'matura-end', 'matura-ustne', 'matura-wyniki', 'rekrutacja', 'dzien-otwarty'], iso = d => /^\d{4}-\d{2}-\d{2}$/.test(d || '') && !isNaN(Date.parse(d));
    if (!cal || !Array.isArray(cal.entries) || !cal.entries.length) fail('studia calendar.json: entries missing');
    const seen = new Set();
    for (const e of cal?.entries || []) {
      const w = `studia calendar "${e.id}"`;
      if (!e.id || seen.has(e.id)) fail(`${w}: id missing or twice`); seen.add(e.id);
      for (const k of Object.keys(e)) if (!['id', 'kind', 'date', 'dateFrom', 'dateTo', 'campus', 'sourceId', 'status'].includes(k)) fail(`${w}: unknown field "${k}"`);
      if (!KINDS.includes(e.kind)) fail(`${w}: unknown kind "${e.kind}"`);
      const has = e.date !== undefined || e.dateFrom !== undefined || e.dateTo !== undefined;
      if (e.status !== undefined && e.status !== 'nieogloszone') fail(`${w}: status must be nieogloszone`);
      if (e.status === 'nieogloszone' ? has : !(e.date !== undefined ? iso(e.date) && e.dateFrom === undefined && e.dateTo === undefined : iso(e.dateFrom) && iso(e.dateTo) && e.dateFrom <= e.dateTo)) fail(`${w}: needs a valid date, or dateFrom <= dateTo, or status nieogloszone with no date`);
      if (e.campus !== undefined && !camps.some(c => c.id === e.campus)) fail(`${w}: unknown campus "${e.campus}"`);
      if (!e.campus && e.kind !== 'deklaracja' && !e.kind.startsWith('matura')) fail(`${w}: a university entry needs a campus`);
      const s = srcs.find(x => x.id === e.sourceId);
      if (!s || !/^https?:\/\//.test(s.url || '')) fail(`${w}: sourceId must resolve to a source with an http(s) url`);
    }
    for (const k of KINDS) for (const l of ['pl', 'ua', 'en']) if (!(json[`studia/i18n/${l}.json`] || {})['app.cal.kind.' + k]) fail(`studia i18n ${l}: app.cal.kind.${k} missing`);
  }
  for (const o of offers) if (o.threshold) { // ST2: last year's threshold, shown as information only
    const t = o.threshold;
    if (!Number.isInteger(t.year) || t.year < 2020) fail(`studia offer "${o.id}": threshold needs a year`);
    if (typeof t.points !== 'number' || typeof t.max !== 'number' || t.points < 0 || t.points > t.max) fail(`studia offer "${o.id}": threshold points must be between 0 and max`);
    if (!src.has(t.sourceId)) fail(`studia offer "${o.id}": threshold has unknown sourceId "${t.sourceId}"`);
  }
  for (const q of json['studia/data/questions.json']?.reflection || []) { // SU2: tap ideas are stored joined with ", "
    if (!Array.isArray(q.ideas) || q.ideas.length < 5 || q.ideas.length > 6) fail(`studia reflection "${q.id}": needs 5-6 ideas`);
    for (const v of q.ideas || []) if (typeof v !== 'string' || !v.trim() || v.includes(',') || v.length > 40) fail(`studia reflection "${q.id}": idea "${v}" must be short text without a comma`);
  }
}
{ // Liceum
  const cards = json['liceum/data/opportunities.json'] || [], src = ids(json['liceum/data/sources.json']);
  const schools = Object.entries(json).filter(([f]) => /^liceum\/data\/db\/pl\/[^/]+\/schools\.json$/.test(f)).flatMap(([, d]) => d || []);
  for (const s of schools) if (s.geoPending != null && (s.geoPending !== true || !/^\d{4}-\d{2}-\d{2}$/.test(s.geoPendingSince || ''))) fail(`liceum school "${s.id}": geoPending must be true and come with geoPendingSince YYYY-MM-DD`);
  for (const s of schools) if (s.www != null && !/^https?:\/\/\S+$/.test(s.www)) fail(`liceum school "${s.id}": www must start with https:// or http://`);
  // CW1 (v2.10): coverage radar field codes on every Liceum direction (`field`) and class (`fields`); see tools/coverage_radar.py.
  const FIELDS = new Set(['MED', 'PSY', 'EDU', 'INF', 'ENG', 'BUD', 'SCI', 'BIO', 'ECO', 'LAW', 'LNG', 'HUM', 'MEDIA', 'ART', 'SPO', 'SEC', 'TUR']);
  for (const c of cards) if (!Array.isArray(c.field) || !c.field.length || c.field.some(f => !FIELDS.has(f))) fail(`liceum direction "${c.id}": field must be a list of radar codes`);
  for (const s of schools) for (const c of s.classes) if (!Array.isArray(c.fields) || !c.fields.length || c.fields.some(f => !FIELDS.has(f))) fail(`liceum class "${s.id} ${c.code}": fields missing or unknown (run tools/coverage_radar.py --fill)`);
  refs('liceum profile area', (json['liceum/data/profiles.json'] || []).flatMap(p => p.areas || []), ids(cards));
  refs('liceum class card', schools.flatMap(s => s.classes.flatMap(c => c.cards || [])), ids(cards));
  refs('liceum class source', schools.flatMap(s => s.classes.map(c => c.sourceId)), src);
  // Entrance exam (v2.12, A1): entry.kind from the list, entry.sourceId in sources.json, never a threshold next to it.
  for (const s of schools) for (const c of s.classes) if (c.entry) {
    if (!['plastyczny', 'muzyczny'].includes(c.entry.kind)) fail(`liceum class "${s.id} ${c.code}": entry.kind must be plastyczny or muzyczny`);
    if (!src.has(c.entry.sourceId)) fail(`liceum class "${s.id} ${c.code}": entry.sourceId not in sources.json`);
    if (c.threshold != null) fail(`liceum class "${s.id} ${c.code}": no threshold next to entry`);
  }
  const codes = schools.flatMap(s => s.classes.map(c => s.id + '|' + c.code));
  if (new Set(codes).size !== codes.length) fail('liceum: a school has two classes with the same code');
}
{ // Sources: every pointer (any key ending in sourceId or sourceIds) exists, and every source is used at least once
  const pointers = (v, out = []) => {
    if (Array.isArray(v)) v.forEach(x => pointers(x, out));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) {
      if (/sourceids?$/i.test(k)) [x].flat(Infinity).flatMap(y => y && typeof y === 'object' ? Object.values(y).flat() : [y]).forEach(y => y && out.push(y));
      else pointers(x, out);
    }
    return out;
  };
  for (const app of ['studia', 'liceum']) {
    const known = ids(json[`${app}/data/sources.json`]);
    const used = new Set(Object.entries(json).filter(([f]) => f.startsWith(app + '/') && f !== `${app}/data/sources.json`).flatMap(([, d]) => pointers(d)));
    for (const s of json[`${app}/data/sources.json`]) if (!/^\d{4}-\d{2}$/.test(String(s.asOf))) fail(`${app}: source "${s.id}" asOf "${s.asOf}" is not YYYY-MM`);
    refs(`${app} source pointer`, used, known);
    for (const id of known) if (!used.has(id)) fail(`${app}: source "${id}" is not used anywhere (attach it or delete it)`);
  }
}
{ // Studia interface texts: pl.json is the base; ua.json and en.json need exactly the same keys once they have any (rule UK-G).
  const pl = { ...json['core/i18n/pl.json'], ...json['studia/i18n/pl.json'] };
  for (const f of Object.keys(json)) if (/i18n\/frag-/.test(f)) fail(`i18n: fragment file ${f} must be merged into pl.json`);
  const plKeys = new Set(Object.keys(pl));
  const code = files.filter(f => /studia\/[^/]+\.(js|html)$/.test(f) || f.endsWith('core/scoring.js') || f.endsWith('core/export.js')).map(f => readFileSync(f, 'utf8')).join('\n');
  const used = new Set(), bases = new Set();
  for (const m of code.matchAll(/\bt\(\s*'([\w.]+)'/g)) used.add(m[1]);
  for (const m of code.matchAll(/\bplural\([^,]+,\s*'([\w.]+)'/g)) bases.add(m[1]);
  for (const m of code.matchAll(/data-i18n="([\w.]+)"/g)) used.add(m[1]);
  for (const m of code.matchAll(/data-i18n-attr="([^"]+)"/g)) for (const pair of m[1].split(',')) used.add(pair.split(':')[1]);
  // Keys built at run time: t('skin.' + name) or t(`core.lang.${code}`) count as using every key with that prefix.
  const dynamic = new Set();
  for (const m of code.matchAll(/\bt\(\s*'([\w.]+\.)'\s*\+/g)) dynamic.add(m[1]);
  for (const m of code.matchAll(/\bt\(\s*`([\w.]+\.)\$\{/g)) dynamic.add(m[1]);
  for (const m of code.matchAll(/'((?:app|core|story|illus)\.[\w.]*\.)'\s*\+/g)) dynamic.add(m[1]);
  for (const k of used) if (!plKeys.has(k) && !k.endsWith('.')) fail(`i18n: t('${k}') is not in pl.json`);
  for (const b of bases) for (const f of ['one', 'few', 'many']) if (!plKeys.has(`${b}.${f}`)) fail(`i18n: plural '${b}' lacks ${b}.${f} in pl.json`);
  for (const k of plKeys) if (!used.has(k) && !['\'', '"', '`'].some(q => code.includes(q + k + q)) && ![...dynamic].some(d => k.startsWith(d)) && ![...bases].some(b => k.startsWith(b + '.'))) fail(`i18n: key "${k}" in pl.json is not used in the code`);
  for (const [k, v] of Object.entries(pl)) if (typeof v !== 'string') fail(`i18n: pl.json "${k}" is not a string`);
  const ph = v => (String(v).match(/\{\w+\}/g) || []).sort().join(','), tags = v => (String(v).match(/<\/?[a-z][^>]*>/gi) || []).join('');
  const PROPER = /Kraków|KRAKÓW|Główny|Małopolska|Łódź|Wisła/g, POL = /[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/, CYR = /[Ѐ-ӿ]/;
  for (const lg of ['ua', 'en']) {
    const tr = { ...json[`core/i18n/${lg}.json`], ...json[`studia/i18n/${lg}.json`] }, keys = Object.keys(tr);
    for (const k of keys) if (!plKeys.has(k) && !(k.endsWith('.other') && plKeys.has(k.replace(/\.other$/, '.one')))) fail(`i18n: ${lg}.json has a key pl.json does not: ${k}`);
    if (!keys.length) { console.log(`note: ${lg}.json is still a stub`); continue; }
    for (const k of plKeys) if (!(k in tr)) fail(`i18n: ${lg}.json misses "${k}"`);
    for (const k of keys) if (k in pl) {
      const v = tr[k];
      if (typeof v !== 'string' || !v.trim()) { fail(`i18n: ${lg} "${k}" is empty or not a string`); continue; }
      if (ph(v) !== ph(pl[k])) fail(`i18n: ${lg} "${k}" placeholders differ: ${ph(pl[k])} vs ${ph(v)}`);
      if (tags(v) !== tags(pl[k])) fail(`i18n: ${lg} "${k}" HTML tags differ from Polish`);
      const text = v.replace(/\([^)]*\)/g, '').replace(/<[^>]*>/g, '').replace(lg === 'en' ? PROPER : /$^/, '');
      if (POL.test(text)) fail(`i18n: ${lg} "${k}" has Polish letters outside brackets: ${v.slice(0, 60)}`);
      if (lg === 'en' && CYR.test(v)) fail(`i18n: en "${k}" has Cyrillic letters`);
      if (lg === 'en' && k.endsWith('.few') && v !== tr[k.replace(/\.few$/, '.many')]) fail(`i18n: en "${k}" must equal the .many form`);
    }
  }
}
{ // Liceum interface texts (v2.15, UA1): liceum/i18n/pl.json is the base (keys "lic.*"); ua.json needs exactly the same keys once it has any.
  const pl = json['liceum/i18n/pl.json'] || {}, plKeys = new Set(Object.keys(pl));
  if (!plKeys.size) fail('i18n: liceum/i18n/pl.json is missing or empty');
  for (const k of plKeys) if (!k.startsWith('lic.')) fail(`i18n: liceum key "${k}" must start with "lic."`);
  const code = files.filter(f => /liceum\/[^/]+\.(js|html)$/.test(f)).map(f => readFileSync(f, 'utf8')).join('\n');
  const used = new Set(), bases = new Set(), dynamic = new Set();
  for (const m of code.matchAll(/\b(?:t|tOr)\(\s*'(lic\.[\w.-]+)'/g)) used.add(m[1]);
  for (const m of code.matchAll(/\bplural\([^,]+,\s*'(lic\.[\w.]+)'/g)) bases.add(m[1]);
  for (const m of code.matchAll(/data-i18n="(lic\.[\w.]+)"/g)) used.add(m[1]);
  for (const m of code.matchAll(/data-i18n-attr="([^"]+)"/g)) for (const pair of m[1].split(',')) used.add(pair.split(':')[1]);
  for (const m of code.matchAll(/[`'](lic\.[\w.]*\.)(?:\$\{|'\s*\+)/g)) dynamic.add(m[1]);
  for (const m of code.matchAll(/\btx\(\s*'(lic\.[\w.]+)'\)/g)) dynamic.add(m[1] + '.');
  for (const k of used) if (!plKeys.has(k)) fail(`i18n: liceum t('${k}') is not in liceum/i18n/pl.json`);
  for (const b of bases) for (const f of ['one', 'few', 'many']) if (!plKeys.has(`${b}.${f}`)) fail(`i18n: liceum plural '${b}' lacks ${b}.${f}`);
  for (const k of plKeys) if (!used.has(k) && !code.includes(`'${k}'`) && ![...dynamic].some(d => k.startsWith(d)) && ![...bases].some(b => k.startsWith(b + '.'))) fail(`i18n: liceum key "${k}" is not used in the code`);
  for (const [k, v] of Object.entries(pl)) if (typeof v !== 'string') fail(`i18n: liceum pl.json "${k}" is not a string`);
  const ph = v => (String(v).match(/\{\w+\}/g) || []).sort().join(','), tags = v => (String(v).match(/<\/?[a-z][^>]*>/gi) || []).join('');
  const tr = json['liceum/i18n/ua.json'] || {}, keys = Object.keys(tr);
  for (const k of keys) if (!plKeys.has(k) && !(k.endsWith('.other') && plKeys.has(k.replace(/\.other$/, '.one')))) fail(`i18n: liceum ua.json has a key pl.json does not: ${k}`);
  if (!keys.length) console.log('note: liceum/i18n/ua.json is still a stub');
  else for (const k of plKeys) {
    const v = tr[k];
    if (typeof v !== 'string' || !v.trim()) { fail(`i18n: liceum ua "${k}" is missing or empty`); continue; }
    if (ph(v) !== ph(pl[k])) fail(`i18n: liceum ua "${k}" placeholders differ: ${ph(pl[k])} vs ${ph(v)}`);
    if (tags(v) !== tags(pl[k])) fail(`i18n: liceum ua "${k}" HTML tags differ from Polish`);
    if (/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(v.replace(/\([^)]*\)/g, '').replace(/<[^>]*>/g, ''))) fail(`i18n: liceum ua "${k}" has Polish letters outside brackets: ${v.slice(0, 60)}`);
  }
}
{ // Liceum glossary (v2.15): one Ukrainian wording per Polish school term, used by the translation and later by the glossary page.
  const g = json['liceum/i18n/glossary.json'];
  if (!Array.isArray(g) || !g.length) fail('i18n: liceum/i18n/glossary.json must be a non-empty array');
  else for (const e of g) for (const f of ['id', 'pl', 'ua', 'expl']) if (typeof e[f] !== 'string' || !e[f].trim()) fail(`i18n: liceum glossary "${e.id}" lacks ${f}`);
}
for (const lg of ['ua', 'en']) { // Overlays of the data texts (v3.3, English v3.4): every text field of every item must have a translation (strict).
  const q = json['studia/data/questions.json'] || {}, sc = json['studia/data/scenarios.json'] || {}, str = json['core/strengths.json'] || [], dim = json['core/dimensions.json'] || {};
  const oq = json[`studia/i18n/${lg}/questions.json`], os = json[`studia/i18n/${lg}/strengths.json`], od = json[`studia/i18n/${lg}/dimensions.json`], osc = json[`studia/i18n/${lg}/scenarios.json`];
  const PL = /[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/, CY = /[\u0400-\u04FF]/, clean = v => String(v).replace(/\([^)]*\)/g, '');
  const bad = (what, v) => (typeof v !== 'string' || !v.trim()) ? fail(`overlay: ${what} has no ${lg} text`) : PL.test(clean(v).replace(lg === 'en' ? /Kraków|KRAKÓW|Główny|Małopolska|Łódź|Wisła/g : /$^/, '')) ? fail(`overlay: ${lg} ${what} has Polish letters: ${v.slice(0, 50)}`) : (lg === 'en' && CY.test(v)) ? fail(`overlay: en ${what} has Cyrillic letters`) : 0;
  const cover = (what, base, ov, fields) => {
    const m = new Map((ov || []).map(x => [x.id, x]));
    for (const b of base || []) { const o = m.get(b.id); if (!o) { fail(`overlay: ${lg} ${what} "${b.id}" is missing`); continue; }
      for (const f of fields) { if (Array.isArray(b[f])) { if (!Array.isArray(o[f]) || o[f].length !== b[f].length) fail(`overlay: ${what} "${b.id}".${f} list length differs`); else o[f].forEach(x => bad(`${what} "${b.id}".${f}`, x)); } else bad(`${what} "${b.id}".${f}`, o[f]); } }
    for (const o of ov || []) if (!(base || []).some(b => b.id === o.id)) fail(`overlay: ${what} "${o.id}" is not in the Polish data`);
  };
  if (!oq || !os || !od || !osc) fail(`overlay: studia/i18n/${lg}/{questions,strengths,dimensions,scenarios}.json must exist`);
  else {
    cover('activity', q.activities, oq.activities, ['text']);
    cover('situation', q.situations, oq.situations, ['text']);
    for (const x of q.situations || []) cover(`situation ${x.id} answer`, x.answers, (oq.situations || []).find(o => o.id === x.id)?.answers, ['text']);
    for (const k of ['certainty', 'studyLength', 'privateOk']) cover(k, q[k], oq[k], ['label']);
    cover('doubt', q.doubts, oq.doubts, ['label', 'card']);
    for (const pl of [...(q.neededWhere || []), ...(q.homePlaces || []), ...(q.studyCities || [])]) bad(`place "${pl}"`, oq.placeNames?.[pl]);
    cover('language', q.languages, oq.languages, ['name']); cover('reflection', q.reflection, oq.reflection, ['text', 'ideas']);
    for (const sub of q.subjects || []) bad(`subject "${sub}"`, oq.subjectNames?.[sub]);
    cover('strength', str, os, ['name', 'example']);
    cover('interest', dim.interests, od.interests, ['name', 'desc']); cover('workStyle', dim.workStyle, od.workStyle, ['left', 'right']);
    cover('value', dim.values, od.values, Object.keys((dim.values || [{}])[0]).filter(k => k !== 'id'));
    cover('scenario', sc.scenarios, osc.scenarios, ['name', 'text']); cover('force', sc.forces, osc.forces, ['name', 'text', 'line']); cover('sector', sc.sectors, osc.sectors, ['name']);
    bad('scenarios.shrinking', osc.shrinking);
    const nums = v => (String(v).match(/\d+/g) || []).join(',');
    for (const f of sc.forces || []) { const o = (osc.forces || []).find(x => x.id === f.id); if (o && nums(f.text) !== nums(o.text)) fail(`overlay: force "${f.id}" numbers differ: ${nums(f.text)} vs ${nums(o.text)}`); }
  }
  // Cards (v3.5): Ukrainian only; English keeps the Polish cards. University names stay Polish and are allowed as they are.
  const opp = json['studia/data/opportunities.json'] || [], oo = json[`studia/i18n/${lg}/opportunities.json`];
  if (lg === 'en' && oo) fail('overlay: studia/i18n/en/opportunities.json must not exist (cards stay Polish in English)');
  if (lg === 'ua') {
    if (!oo) fail('overlay: studia/i18n/ua/opportunities.json must exist');
    else {
      const insts = [...new Set((OFFERS).map(o => o.institution).filter(Boolean))].sort((a, b) => b.length - a.length);
      const strip = v => insts.reduce((x, n) => x.split(n).join(''), String(v));
      const textF = ['name', 'roles', 'whoYouHelp', 'whatYouGet', 'whyNeeded', 'dayInLife', 'growth', 'experiment'];
      const m = new Map(oo.map(x => [x.id, x])), nums = v => (String(v).match(/\d+/g) || []).sort().join(',');
      for (const c of opp) {
        const o = m.get(c.id); if (!o) { fail(`overlay: ua card "${c.id}" is missing`); continue; }
        const pairs = [...textF.filter(f => c[f] !== undefined).map(f => [f, c[f], o[f]]), ...(c.robustnessNote ? [['robustnessNote', c.robustnessNote, o.robustnessNote]] : []),
          ['demand.text', c.demand?.text, o.demand?.text], ...(c.pay?.group ? [['pay.group', c.pay.group, o.pay?.group]] : [])];
        for (const [f, pv, uv] of pairs) {
          if (Array.isArray(pv)) { if (!Array.isArray(uv) || uv.length !== pv.length) { fail(`overlay: card "${c.id}".${f} list length differs`); continue; } uv.forEach(x => bad(`card "${c.id}".${f}`, strip(x))); }
          else bad(`card "${c.id}".${f}`, typeof uv === 'string' ? strip(uv) || uv : uv);
          if ([].concat(uv || []).some((x, i) => x === [].concat(pv)[i] && /[a-z]{4}/i.test(x))) fail(`overlay: card "${c.id}".${f} is still the Polish text`);
          if (nums([].concat(pv)) !== nums([].concat(uv || []))) fail(`overlay: card "${c.id}".${f} numbers differ`);
        }
        for (const n of insts) if ([].concat(...pairs.map(p => p[1])).join(' ').includes(n) && ![].concat(...pairs.map(p => p[2] || [])).join(' ').includes(n)) fail(`overlay: card "${c.id}" changed the university name "${n}"`);
        for (const k of ['cluster', 'force', 'values', 'strengths', 'related', 'languages', 'field', 'robustness', 'interests', 'workStyle']) if (k in o) fail(`overlay: ua card "${c.id}" must not hold "${k}" (ids and codes stay Polish)`);
        if (o.name && o.name.length > Math.max(20, 1.4 * c.name.length)) fail(`overlay: ua card "${c.id}" name too long for the compass`);
      }
      for (const o of oo) if (!opp.some(c => c.id === o.id)) fail(`overlay: ua card "${o.id}" is not in the Polish data`);
    }
  }
}
{ // Offers (v3.6): Ukrainian only (studia/i18n/ua/offers.json); English keeps the Polish offers. University names stay Polish.
  const offs = OFFERS, ou = json['studia/i18n/ua/offers.json'], lv = json['studia/i18n/ua/questions.json']?.levelNames || {};
  if (json['studia/i18n/en/offers.json']) fail('overlay: studia/i18n/en/offers.json must not exist (offers stay Polish in English)');
  if (!ou) fail('overlay: studia/i18n/ua/offers.json must exist');
  else {
    const PL = /[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/, nums = v => (String(v).match(/\d+/g) || []).sort().join(',');
    const insts = [...new Set(offs.map(o => o.institution).filter(Boolean)), 'Szkoła Aspirantów PSP'].sort((a, b) => b.length - a.length);
    const strip = v => insts.reduce((x, n) => x.split(n).join(''), String(v)).replace(/\([^)]*\)/g, '');
    const m = new Map(), seen = new Set();
    for (const o of ou) { if (seen.has(o.id)) fail(`overlay: ua offer "${o.id}" twice`); seen.add(o.id); m.set(o.id, o);
      for (const k of Object.keys(o)) if (!['id', 'name', 'requires', 'next', 'cost', 'ukraine'].includes(k)) fail(`overlay: ua offer "${o.id}" must not hold "${k}" (only name, requires.note, next, cost, ukraine.note)`);
      if (o.ukraine && (typeof o.ukraine !== 'object' || Object.keys(o.ukraine).some(k => k !== 'note'))) fail(`overlay: ua offer "${o.id}" ukraine may hold only "note"`);
      if (o.requires && Object.keys(o.requires).some(k => k !== 'note')) fail(`overlay: ua offer "${o.id}" requires may hold only "note"`);
      if (!offs.some(b => b.id === o.id)) fail(`overlay: ua offer "${o.id}" is not in the Polish data`); }
    for (const b of offs) {
      const o = m.get(b.id); if (!o) { fail(`overlay: ua offer "${b.id}" is missing`); continue; }
      const pairs = [['name', b.name, o.name], ['requires.note', b.requires?.note, o.requires?.note], ['next', b.next, o.next], ...(b.cost ? [['cost', b.cost, o.cost]] : []), ...(b.ukraine ? [['ukraine.note', b.ukraine.note, o.ukraine?.note]] : [])];
      if (!b.ukraine && o.ukraine) fail(`overlay: ua offer "${b.id}" has a ukraine note the Polish has not`);
      if (!b.cost && o.cost) fail(`overlay: ua offer "${b.id}" has a cost the Polish has not`);
      for (const [f, pv, uv] of pairs) {
        if (pv === undefined) continue;
        if (typeof uv !== 'string' || !uv.trim()) { fail(`overlay: ua offer "${b.id}".${f} is empty`); continue; }
        if (PL.test(strip(uv))) fail(`overlay: ua offer "${b.id}".${f} has Polish letters outside brackets: ${uv.slice(0, 50)}`);
        if (uv === pv && pv !== 'Global business services' && /[ąćęłńóśźż]|[a-z]{5} [a-z]{3}/i.test(pv)) fail(`overlay: ua offer "${b.id}".${f} is still the Polish text`);
        if (nums(pv) !== nums(uv)) fail(`overlay: ua offer "${b.id}".${f} numbers differ: ${nums(pv)} vs ${nums(uv)}`);
      }
      for (const n of insts) if ([b.requires?.note, b.next].join(' ').includes(n) && ![o.requires?.note, o.next].join(' ').includes(n)) fail(`overlay: ua offer "${b.id}" changed the university name "${n}"`);
      if (o.name.length > Math.max(24, 1.4 * b.name.length)) fail(`overlay: ua offer "${b.id}" name too long (${o.name.length})`);
      if (!lv[b.level]) fail(`overlay: levelNames has no Ukrainian name for "${b.level}"`);
    }
    const names = new Map(); for (const b of offs) { const u = m.get(b.id)?.name; if (names.has(b.name) && names.get(b.name) !== u) fail(`overlay: the study name "${b.name}" has two Ukrainian names`); names.set(b.name, u); }
  }
}
{ // Pay (v4.9): every card has GUS 2024 pay; group name and code as in Table 5 (tools/gus_pay_2024.tsv); band from the 85 % / 115 % lines.
  const tsv = new Map(readFileSync(join(root, 'tools/gus_pay_2024.tsv'), 'utf8').trim().split('\n').slice(1).map(l => l.split('\t')).map(([c, n, p]) => [c, { name: n, pay: +p }]));
  const avg = tsv.get('0')?.pay;
  if (avg !== 8944.79) fail(`pay: Table 5 average is ${avg}, expected 8944.79`);
  for (const [c, p] of [['221', 17440.10], ['251', 15629.51], ['252', 13934.67], ['261', 15876.14]]) if (tsv.get(c)?.pay !== p) fail(`pay: Table 5 group ${c} is ${tsv.get(c)?.pay}, expected ${p}`);
  const lo = 0.85 * avg, hi = 1.15 * avg, near = (v, line) => Math.abs(v - line) <= 0.05 * line;
  for (const c of json['studia/data/opportunities.json'] || []) {
    const p = c.pay; if (!p) { fail(`pay: card "${c.id}" has no pay`); continue; }
    if (p.sourceId !== 'gus-2024') fail(`pay: card "${c.id}" uses "${p.sourceId}", expected gus-2024`);
    const row = tsv.get(p.code); if (!row) { fail(`pay: card "${c.id}" code "${p.code}" is not in Table 5`); continue; }
    if (row.name !== p.group) fail(`pay: card "${c.id}" group "${p.group}" differs from Table 5 "${row.name}"`);
    const b = row.pay < lo ? 1 : row.pay > hi ? 3 : 2;
    const ok = p.band === b || (Math.abs(p.band - b) === 1 && near(row.pay, Math.min(p.band, b) === 1 ? lo : hi));
    if (![1, 2, 3].includes(p.band) || !ok) fail(`pay: card "${c.id}" band ${p.band}, Table 5 gives ${b} (${row.pay} zł)`);
  }
  if ((json['studia/data/sources.json'] || []).some(s => s.id === 'gus-2020')) fail('pay: source gus-2020 should be gone');
}
console.log(bad ? `${bad} problem(s)` : `OK: ${files.filter(f => f.endsWith('.js')).length} scripts parse, ${Object.keys(json).length} data files valid, cross-references resolve, every source used`);
process.exit(bad ? 1 : 0);
