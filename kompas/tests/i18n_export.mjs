// Polish text left in the saved file in Ukrainian and English (Studia v4.10 E0): node kompas/tests/i18n_export.mjs
// For every test kid it builds the file (buildMarkdown) in pl, ua and en, with the data overlays the app lays over the Polish data
// (studia/i18n/{ua,en}/*.json, like applyDataLang in app.js), and reports every line (or part of a line) of 12+ characters that is the same as a
// line or part of the Polish file and still holds a Polish word of 4+ letters (word rule as in tests/i18n_leaks.py).
// Allowed (read from the data): in en, card and offer texts (they stay Polish in English); in both, university, campus, stop and source
// names, glossary `pl` terms, what the kid typed, and the marker line plus everything after it (the JSON block to load back).
// Short pieces are found too: a part equal to a Polish dictionary text that has another text in ua/en, and Polish month names.
// Also a round trip: parseSaved(the ua or en file) gives back the kid's answers. Exit 1 on a leak or a failed round trip.
import './_i18n.mjs';
import { readFileSync, existsSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { setLang, setNames } from '../core/i18n.js';
import { overlay } from '../core/overlay.js';
import { scoreAll } from '../core/scoring.js';
import { buildMarkdown, parseSaved } from '../core/export.js';

const j = p => JSON.parse(readFileSync(new URL(p, import.meta.url)));
const jo = p => existsSync(new URL(p, import.meta.url)) ? j(p) : null;
const base = {
  dimensions: j('../core/dimensions.json'), strengths: j('../core/strengths.json'), config: j('../studia/data/config.json'),
  questions: j('../studia/data/questions.json'), opportunities: j('../studia/data/opportunities.json'),
  offers: j('../studia/data/db/pl/krakow/offers.json'), campuses: j('../studia/data/db/pl/krakow/campuses.json'),
  sources: j('../studia/data/sources.json'), scenarios: j('../studia/data/scenarios.json')
};
const KINDS = ['questions', 'strengths', 'dimensions', 'scenarios', 'opportunities', 'offers'];
const MARK = '<!-- dane do ponownego wczytania -->';
// The same data the app uses in each language (app.js applyDataLang).
function dataFor(lang) {
  setLang(lang);
  if (lang === 'pl') { setNames('subject', null); setNames('place', null); setNames('level', null); return base; }
  const d = { ...base };
  for (const k of KINDS) { const ov = jo(`../studia/i18n/${lang}/${k}.json`); if (ov) d[k] = overlay(base[k], ov); }
  setNames('subject', d.questions.subjectNames); setNames('place', d.questions.placeNames); setNames('level', d.questions.levelNames);
  return d;
}

// Word rule (as i18n_leaks.py): Polish words = 4+ letter words of the Polish texts that never appear in the English texts, or any word with a Polish letter.
const WORD = /[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]{4,}/g;
function* strings(x) {
  if (typeof x === 'string') yield x;
  else if (Array.isArray(x)) for (const v of x) yield* strings(v);
  else if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) if (!['id', 'url', 'sourceId', 'cluster'].includes(k)) yield* strings(v);
}
const words = x => new Set([...strings(x)].flatMap(s => (s.match(WORD) || []).map(w => w.toLowerCase())));
const plW = new Set([...words(j('../studia/i18n/pl.json')), ...words(j('../core/i18n/pl.json')), ...words(base.questions)]);
const enW = new Set([...words(j('../studia/i18n/en.json')), ...words(j('../core/i18n/en.json'))]);
for (const k of KINDS) { const ov = jo(`../studia/i18n/en/${k}.json`); if (ov) for (const w of words(ov)) enW.add(w); }
const POLISH = new Set([...plW].filter(w => !enW.has(w)));
const polishWords = line => (line.match(WORD) || []).filter(w => /[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(w) || POLISH.has(w.toLowerCase()));

// Allowed Polish pieces.
const names = new Set();
for (const o of base.offers) names.add(o.institution || '');
for (const c of base.campuses) { names.add(c.name || ''); names.add(c.address || ''); names.add(c.city || ''); }
const tr = jo('../studia/data/db/pl/krakow/transport.json'); if (tr) for (const s of strings(tr)) names.add(s);
for (const s of base.sources) names.add(s.title || '');
for (const g of j('../studia/i18n/glossary.json')) names.add(g.pl || '');
names.add('Kraków');
const N = s => s.replace(/\s+/g, '').toLowerCase();
const prep = set => [...new Set([...set].filter(a => a && a.length >= 3).map(N))].sort((a, b) => b.length - a.length);
const enExtra = new Set([...strings(base.opportunities), ...strings(base.offers)]);
for (const a of [...enExtra]) for (const x of a.split(',')) enExtra.add(x.trim());
const ALLOW = { ua: prep(names), en: prep(new Set([...names, ...enExtra])) };
// What the kid typed (name, sport, can-do, reflections) is his own text: allowed in every language.
const typed = a => [a.name, a.sport, a.canDo, ...Object.values(a.reflection || {})].filter(x => typeof x === 'string');
function leak(line, lang, own) {
  line = line.replace(/https?:\/\/\S+/g, ' '); // links are not text
  let rest = N(line);
  const ok = [...ALLOW[lang], ...prep(new Set(own))];
  const core = rest.replace(/^[(\[]+|[()\].,;:]+$/g, '');
  if (core && ok.some(a => a.includes(core))) return []; // a part of an allowed text (a card sentence split at ": ")
  for (const a of ok) if (rest.includes(a)) rest = rest.split(a).join('|');
  return polishWords(line).filter(w => rest.includes(w.toLowerCase()));
}

// Short leaks (v4.10): a part that is exactly a Polish dictionary text with a different text in that language ("wysoka"), and Polish
// month names in dates ("7 lutego 2027"), whatever the length of the line.
const dicts = Object.fromEntries(['pl', 'ua', 'en'].map(l => [l, { ...j(`../core/i18n/${l}.json`), ...j(`../studia/i18n/${l}.json`) }]));
const plValue = lang => { const m = new Map(); for (const [k, v] of Object.entries(dicts.pl)) if (typeof v === 'string' && v.length >= 4 && !/[{<]/.test(v) && dicts[lang][k] !== undefined && dicts[lang][k] !== v) m.set(v, k); return m; };
const PLV = { ua: plValue('ua'), en: plValue('en') };
const MONTH = /\b\d{1,2} (stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia)\b/;
const short = (line, lang) => (PLV[lang].has(line) && !ALLOW[lang].some(a => a.includes(N(line))) ? [line] : []).concat((line.match(MONTH) || []).slice(0, 1));
const personas = j('../studia/data/personas.json');
const found = new Map(), trip = [];
// A line is checked whole and in parts (split at " – ", ": ", "; ", " · ", " | "), so a Polish piece inside a translated line is found too
// (for example the band after a translated card name).
const parts = line => [line, ...line.split(/ – |: | · |; | \| /).map(x => x.replace(/^[#\-*\s\d.:|]+/, '').trim())];
const build = (p, lang) => { const d = dataFor(lang); const a = lang === 'pl' ? p.answers : { ...p.answers, lang }; return { a, md: buildMarkdown(a, scoreAll(a, d), d, '2026-11-21') }; };
for (const p of personas) {
  const plMd = build(p, 'pl').md, plLines = new Set(plMd.slice(0, plMd.lastIndexOf(MARK)).split('\n').flatMap(s => parts(s.trim())));
  for (const lang of ['ua', 'en']) {
    const { a, md } = build(p, lang);
    const back = parseSaved(md);
    if (!back || !isDeepStrictEqual(back.answers, a)) trip.push(`${lang} ${p.id}`);
    const body = md.slice(0, md.lastIndexOf(MARK));
    for (const raw of body.split('\n')) {
      for (const line of new Set(parts(raw.trim()))) {
        const sw = short(line, lang).filter(() => !typed(p.answers).some(x => x.includes(line)));
        if (!sw.length && (line.length < 12 || !plLines.has(line))) continue;
        const w = sw.length ? sw : leak(line, lang, typed(p.answers));
        if (w.length) { const k = `${lang}\t${line}`; if (!found.has(k)) found.set(k, new Set()); found.get(k).add(p.id); }
      }
    }
  }
}
setLang('pl');
for (const x of trip) console.log('ROUND TRIP FAILED', x);
if (!found.size) console.log(`No Polish text left in the ua/en file (${personas.length} kids); round trip ${trip.length ? 'FAILED' : 'ok'}`);
else {
  console.log(`Polish text left in the file: ${found.size} lines`);
  for (const [k, ids] of [...found].sort()) { const [lang, line] = k.split('\t'); console.log(`  ${lang} [${ids.size} kids] ${line.slice(0, 150)}`); }
}
process.exit(found.size || trip.length ? 1 : 0);
