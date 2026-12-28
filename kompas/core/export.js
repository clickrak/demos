// Builds the markdown export. Everything happens in the browser; nothing is uploaded.
import { provenStrengths, proofText, pathSteps, planFocus, planItems, declarationHelp, subjectFit, compareIds, ukraineInResults, estimatePoints, pointOffers, offerCountry, offerRegion, isHomeOffer } from './scoring.js';
import { t, plural, nm, tData } from './i18n.js';

// "GUS, październik 2024" from a source's asOf ("2024-10"), so the words always match the data.
export function payLabel(src) {
  const m = /^(\d{4})-(\d{2})$/.exec(src?.asOf || '');
  return m ? t('core.pay.source_date', { month: t('core.month.' + (+m[2] - 1)), year: m[1] }) : t('core.pay.source');
}

const bar = v => '█'.repeat(Math.round(v / 10)) + '░'.repeat(10 - Math.round(v / 10));

// v4.21: minutes as "1 h 15 min" / "1 h" / "45 min", and the train time from the home city (config.cities[].fromHome; '' when there is none).
// `key` is the long text (usual + fastest); `keyFast` is used when the source gives only the fastest train.
export function hm(min) { const h = Math.floor(min / 60), m = min % 60; return h ? (m ? t('core.time.hm', { h, m }) : t('core.time.h', { h })) : t('core.time.m', { m }); }
export function fromHomeText(city, key, keyFast, params = {}) {
  const f = city?.fromHome;
  if (!f || !(f.fastMin > 0)) return '';
  return f.typMin ? t(key, { ...params, typ: hm(f.typMin), fast: hm(f.fastMin) }) : t(keyFast, { ...params, fast: hm(f.fastMin) });
}
export function fileName(answers, today) {
  const n = (answers.name || 'ja').trim().toLowerCase().replace(/[^a-z0-9ąćęłńóśźż]+/gi, '-') || 'ja';
  return `kompas-${n}-${today}.md`;
}

export function buildMarkdown(answers, result, data, today) {
  const { profile, slots } = result;
  const L = [];
  const st = id => data.strengths.find(s => s.id === id);
  const camp = id => data.campuses.find(c => c.id === id);
  L.push(t('core.export.title', { name: answers.name || t('core.export.name_default'), today }));
  L.push(t('core.export.meta', { version: data.config.appVersion }), '');

  const complete = provenStrengths(answers).length > 0 && (answers.values || []).length > 0;
  if (!complete) {
    L.push(t('core.export.progress_note'), '');
    L.push('<!-- dane do ponownego wczytania -->');
    L.push('```json', JSON.stringify({ app: 'kompas-studia', version: data.config.appVersion, dataVersion: data.config.dataVersion, date: today, snapshot: null, answers }, null, 1), '```');
    return L.join('\n');
  }
  L.push(t('core.export.h_strengths'));
  provenStrengths(answers).forEach((s, i) => L.push(t('core.export.strength_line', { n: i + 1, name: cap(st(s.id).name), proof: proofText(s.proof) })));
  L.push('', t('core.export.h_cando'), answers.canDo ? answers.canDo : t('core.export.cando_placeholder'), '');

  L.push(t('core.export.h_profile'));
  for (const d of profile.top) L.push(t('core.export.profile_line', { name: data.dimensions.interests.find(x => x.id === d).name, bar: bar(profile.score[d]) }));
  const vals = (answers.values || []).map((v, i) => t('core.export.value_item', { n: i + 1, name: data.dimensions.values.find(x => x.id === v).name }));
  if (vals.length) L.push(t('core.export.values_line', { values: vals.join(', ') }));
  L.push('');

  L.push(t('core.export.h_where'));
  const fhDone = new Set(); // v4.21: the train time of a city only once in the file (under its first line)
  const card = (title, c) => {
    if (!c) return;
    // v4.10: the band label in the file's language (config.json keeps the Polish labels; core.band.N has the same order).
    const bi = (data.config.bands || []).findIndex(b => b.label === c.band);
    L.push(t('core.export.card_head', { title, name: c.card.name, band: bi < 0 ? c.band : t('core.band.' + bi) }));
    L.push(t('core.export.who_help', { text: c.card.whoYouHelp }));
    L.push(t('core.export.what_get', { text: c.card.whatYouGet }));
    if (c.card.pay) L.push(t('core.export.pay', { dollars: '$'.repeat(c.card.pay.band), source: payLabel((data.sources || []).find(x => x.id === c.card.pay.sourceId)), group: c.card.pay.group }));
    if (c.strengthsUsed.length) L.push(t('core.export.strengths_work', { list: c.strengthsUsed.map(p => p.label).join(', ') }));
    if (c.reasons.length) L.push(t('core.export.why', { list: c.reasons.join('; ') }));
    L.push(t('core.export.robust', { list: data.scenarios.scenarios.map(x => t('core.export.robust_item', { name: x.name, level: needText(c.card.robustness[x.id]) })).join(' · ') }));
    const reach = c.offers.filter(o => o.check.reachable && isHomeOffer(o.offer, data)).map(o => t('core.export.offer_label', { name: o.offer.name, institution: o.offer.institution }));
    if (reach.length) L.push(t('core.export.in_krakow', { list: reach.join('; ') }));
    // v4.11: offers in other Polish cities (only when he picked that city), one line per city.
    for (const city of (data.config.cities || []).filter(x => !x.home)) {
      const list = c.offers.filter(o => o.check.reachable && offerRegion(o.offer, data) === city.id).map(o => t('core.export.offer_label', { name: o.offer.name, institution: o.offer.institution }));
      if (list.length) { L.push(t('core.export.in_city', { city: nm('place', city.name), list: list.join('; ') }));
        const fh = fromHomeText(city, 'core.export.from_home', 'core.export.from_home_fast', { city: nm('place', city.name) }); if (fh && !fhDone.has(city.id)) { L.push(fh); fhDone.add(city.id); } }
    }
    // v4.3: offers abroad (only when he picked that country) on their own line, with the city and the language of the classes.
    const abroad = c.offers.filter(o => offerCountry(o.offer, data)).map(o => t('core.export.abroad_label', { name: o.offer.name, institution: o.offer.institution, city: camp(o.offer.campus)?.city || '', lang: ({ de: t('core.export.teach_de'), en: t('core.export.teach_en') })[o.offer.teachLang] || '' }));
    if (abroad.length) L.push(t('core.export.abroad', { list: abroad.join('; ') }));
    L.push('');
  };
  slots.best.forEach((c, i) => card(`${i + 1}`, c));
  card(t('core.export.card_most'), slots.most);
  if (slots.quick) {
    const o = slots.quick.o.offer;
    L.push(t('core.export.quick_head', { name: o.name, institution: o.institution, years: o.durationYears }), '');
  }
  card(t('core.export.card_surprise'), slots.surprise);
  // v3.7: studies linked to Ukraine among his options (only when there is at least one, so most files do not change).
  const ukr = ukraineInResults(slots);
  if (ukr.length) {
    L.push(t('core.export.h_ukr'));
    for (const o of ukr) L.push(t('core.export.ukr_line', { name: o.name, institution: o.institution, note: o.ukraine.note, url: o.ukraine.url }));
    L.push(t('core.export.ukr_info'), '');
  }

  // The plan: the option he checks first, with small dated steps; ticks come from the app.
  const focus = planFocus(slots, answers), checks = answers.checks || {};
  if (focus) {
    const fo = focus.o && focus.o.offer;
    L.push(t('core.export.h_plan'));
    L.push(t('core.export.first_check', { target: focus.quick ? t('core.export.first_quick', { name: fo.name }) : focus.c.card.name, extra: fo && !focus.quick ? t('core.export.first_extra', { name: fo.name, institution: fo.institution }) : '' }));
    for (const it of planItems(focus, data)) L.push(t('core.export.plan_item', { mark: checks[`plan:${focus.key}:${it.id}`] ? 'x' : ' ', when: it.when, text: it.text }));
    L.push('');
    if (fo) { L.push(t('core.export.h_path')); pathSteps(fo, camp(fo.campus)?.name).forEach(s => L.push(`- ${s}`)); L.push(''); }
  }

  // Starred offers (v2.2) and the declaration helper: which one extra extended subject opens most of them.
  const stars = (answers.stars || []).map(id => data.offers.find(o => o.id === id)).filter(Boolean);
  const ext = answers.rozszerzenia || [];
  const FIT = { 3: t('core.fit.full'), 2: t('core.fit.part'), 1: t('core.fit.none'), 0: t('core.fit.closed') };
  const years = n => plural(n, 'core.years');
  if (stars.length) {
    L.push(t('core.export.h_stars'));
    for (const o of stars) { const f = subjectFit(o, ext); L.push(t('core.export.star_line', { name: o.name, institution: o.institution, years: years(o.durationYears), fit: f === null ? t('core.export.no_ext_dependence') : FIT[f], note: o.requires?.note || '-' })); }
    L.push('');
  }
  // Side by side (v2.4): the 2–3 starred offers he compares, one column each.
  const cmp = compareIds(answers, data).map(id => data.offers.find(o => o.id === id));
  if (cmp.length >= 2) {
    const cell = t => String(t ?? '-').replace(/\|/g, '/').replace(/\s*\n\s*/g, ' ');
    const campOf = o => camp(o.campus);
    const rows = [
      [t('core.export.cmp_institution'), o => o.institution],
      [t('core.export.cmp_place'), o => campOf(o) ? `${campOf(o).name}, ${campOf(o).address}` : '-'],
      [t('core.export.cmp_length'), o => t('core.export.cmp_duration', { years: years(o.durationYears), level: nm('level', o.level) })],
      [t('core.export.cmp_subjects'), o => { const f = subjectFit(o, ext); return f === null ? t('core.export.no_ext_dependence') : FIT[f]; }],
      [t('core.export.cmp_requirements'), o => o.requires?.note],
      [t('core.export.cmp_threshold'), o => o.threshold ? t('core.export.threshold_value', { points: o.threshold.points, max: o.threshold.max }) : t('core.export.no_data')],
      [t('core.export.cmp_public'), o => o.private ? t('core.export.private_paid') : offerCountry(o, data) ? t('core.export.abroad_paid', { cost: o.cost || '-' }) : t('core.export.public')],
      [t('core.export.cmp_next'), o => o.next]];
    L.push(t('core.export.h_compare'));
    L.push(`| | ${cmp.map(o => cell(o.name)).join(' | ')} |`, `|---|${cmp.map(() => '---').join('|')}|`);
    for (const [label, f] of rows) L.push(`| ${label} | ${cmp.map(o => cell(f(o))).join(' | ')} |`);
    L.push('');
  }
  if (ext.length) {
    const h = declarationHelp(result, answers, data);
    const name = o => t('core.export.offer_label', { name: o.name, institution: o.institution });
    L.push(t('core.export.h_declaration'));
    L.push(t('core.export.decl_for', { basis: h.basis === 'stars' ? t('core.export.decl_basis_stars', { total: h.total }) : t('core.export.decl_basis_options', { total: h.total }), subjects: ext.map(x => nm('subject', x)).join(', ') }));
    L.push(t('core.export.decl_counts', { full: h.full.length, part: h.part.length, weak: h.weak.length, closed: h.closed.length, free: h.free.length }));
    for (const g of h.gains) L.push(t('core.export.gain_line', { subject: nm('subject', g.subject), parts: `${g.opens.length ? t('core.export.gain_opens', { list: g.opens.map(name).join('; ') }) : ''}${g.opens.length && g.better.length ? ' · ' : ''}${g.better.length ? t('core.export.gain_better', { n: g.better.length }) : ''}` }));
    if (!h.gains.length) L.push(t('core.export.gain_none'));
    if (h.keep.length) L.push(t('core.export.keep_line', { list: h.keep.map(k => t('core.export.keep_item', { subject: nm('subject', k.subject), n: k.needed.length })).join(', ') }));
    L.push(t('core.export.decl_note', { deadline: tData('core.deadline.declaration', data.config.declarationDeadline) }), '');
  }

  // v4.0: his expected matura % and a rough points estimate per offer with a points rule (only when he tapped some %).
  const exp = answers.expected || {}, expSubj = Object.keys(exp).filter(k => ['p', 'r'].some(l => typeof exp[k]?.[l] === 'number'));
  if (expSubj.length) {
    L.push(t('core.export.points_h'));
    L.push(t('core.export.points_expected', { list: expSubj.map(k => ['p', 'r'].filter(l => typeof exp[k][l] === 'number').map(l => t('core.export.points_subject', { subject: nm('subject', k), level: (l === 'p' ? t('core.export.points_level_p') : t('core.export.points_level_r')), pct: exp[k][l] })).join(', ')).join(', ') }));
    for (const o of pointOffers(result, answers, data)) {
      const e = estimatePoints(o, exp, data.config), name = t('core.export.offer_label', { name: o.name, institution: o.institution });
      const th = o.threshold ? t('core.export.points_threshold', { th: o.threshold.points, round: o.threshold.round || '' }) : '';
      L.push(e.points === null ? t('core.export.points_missing_line', { name, list: e.missing.map(g => t('core.export.points_missing_group', { list: g.subjects.map(x => nm('subject', x)).join(' / '), level: (g.level === 'p' ? t('core.export.points_level_p') : t('core.export.points_level_r')) })).join('; ') })
        : t('core.export.points_line', { name, p: e.points, max: e.max, th }));
    }
    L.push(t('core.export.points_note'), '');
  }

  L.push(t('core.export.h_reflections'));
  for (const q of data.questions.reflection) {
    const a = (answers.reflection || {})[q.id];
    if (a) L.push(`**${q.text}** ${a}`);
  }
  const scen = (data.scenarios.scenarios || []).find(x => x.id === answers.scenario);
  L.push(t('core.export.scenario_line', { scenario: scen ? scen.name : answers.scenario === '?' ? t('core.export.scenario_unknown') : '-' }));
  L.push(t('core.export.home_line', { places: (answers.homePlaces || []).map(x => nm('place', x)).join(', ') || '-', needed: nm('place', answers.neededWhere) || '-' }), '');

  L.push(t('core.export.h_parents_talk'));
  L.push(t('core.export.q1'), t('core.export.q2'), t('core.export.q3'), '');
  L.push(t('core.export.h_parent'));
  L.push(t('core.export.parent_text'), '');

  // Raw answers (to reload) plus a snapshot of what he saw (to compare in 6 months, even if the model changes).
  const snapshot = complete ? { best: slots.best.map(c => c.card.id), most: slots.most?.card.id || null, surprise: slots.surprise?.card.id || null,
    quick: slots.quick?.o.offer.id || null, strengths: provenStrengths(answers).map(s => s.id) } : null;
  L.push('<!-- dane do ponownego wczytania -->');
  L.push('```json', JSON.stringify({ app: 'kompas-studia', version: data.config.appVersion, dataVersion: data.config.dataVersion, date: today, snapshot, answers }, null, 1), '```');
  return L.join('\n');
}

// v4.10: "wysoka" / "średnia" / "niska" from the cards, in the file's language (core.need.*); an unknown value stays as it is.
export const needText = v => tData('core.need.' + String(v ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace('ł', 'l'), v);

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

// Reads the answers back from an exported file. Looks only at the part after the reload marker and takes
// everything from the first "{" to the last "}", so stray backticks inside a typed answer cannot break it.
export function parseSaved(text) {
  const mark = '<!-- dane do ponownego wczytania -->';
  for (const at of [text.lastIndexOf(mark), text.lastIndexOf('```json')]) {
    if (at < 0) continue;
    const tail = text.slice(at), a = tail.indexOf('{'), b = tail.lastIndexOf('}');
    if (a < 0 || b <= a) continue;
    try { return JSON.parse(tail.slice(a, b + 1)); } catch { /* try the next anchor */ }
  }
  return null;
}
