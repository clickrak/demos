// Kompas i18n (Studia v3.1). Two languages: 'pl' (default) and 'ua' (Ukrainian).
// Texts live in JSON files (key -> string with {name} placeholders). A missing key in the active language falls back to Polish,
// a key missing everywhere returns the key itself so the gap is visible. No network call here: the app fetches the files like other data.
export const LANGS = ['pl', 'ua', 'en'];
export const HTML_LANG = { pl: 'pl', ua: 'uk', en: 'en' }; // value for <html lang>
export const LOCALE = { pl: 'pl-PL', ua: 'uk-UA', en: 'en-GB' }; // for dates and number formats
const dict = { pl: {}, ua: {}, en: {} };
let lang = 'pl';

export const normLang = l => { l = String(l || '').toLowerCase(); return l === 'uk' ? 'ua' : LANGS.includes(l) ? l : 'pl'; };
export const getLang = () => lang;
export function setLang(l) { lang = normLang(l); return lang; }
export function loadDict(l, obj) { dict[normLang(l)] = obj || {}; }

const fill = (s, p) => (p ? s.replace(/\{(\w+)\}/g, (m, k) => (p[k] === undefined ? m : p[k])) : s);
export function t(key, params) {
  const s = dict[lang][key] ?? dict.pl[key];
  return s === undefined ? key : fill(s, params);
}
export const has = (key, l = lang) => dict[l][key] !== undefined;
// v4.10: a text that comes from the data (config.json) in Polish. If the Polish dictionary holds the same text under `key`, the
// translation is used; if the data changed and the key did not, the data text is shown as it is (never a stale translation).
export const tData = (key, plText) => (dict.pl[key] === plText ? t(key) : plText);

// English: 1 -> one, everything else -> many (few holds the same text as many, so the key set matches the other languages).
// Plural form of a whole number. Polish: 1 -> one; 2-4 (not 12-14) -> few; the rest -> many.
// Ukrainian: 1, 21, 31 (not 11) -> one; 2-4, 22-24 (not 12-14) -> few; the rest -> many.
export function pluralForm(n) {
  n = Math.abs(Math.trunc(Number(n) || 0));
  const m10 = n % 10, m100 = n % 100;
  if (lang === 'en') return n === 1 ? 'one' : 'many';
  if (lang === 'ua' ? (m10 === 1 && m100 !== 11) : n === 1) return 'one';
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return 'few';
  return 'many';
}
// plural(n, 'key') looks up key.one / key.few / key.many and fills {n}.
// A language may add key.other for fractions (Ukrainian "2,5 року"); languages without it keep the whole-number rule.
export function plural(n, key, params) {
  const form = !Number.isInteger(Number(n)) && has(`${key}.other`) ? 'other' : pluralForm(n);
  return t(`${key}.${form}`, { n, ...(params || {}) });
}

// Display names of identifiers that are stored in files in Polish (matura subjects). setNames('subject', {polish: shown});
// nm('subject', id) gives the shown name, or the id itself (Polish keeps showing ids).
const names = {};
export const setNames = (kind, map) => { names[kind] = map || {}; };
export const nm = (kind, id) => names[kind]?.[id] || id;

// A decimal number as text: Polish and Ukrainian write a comma (2,5), English a dot (2.5).
export const num = x => (lang === 'en' ? String(x) : String(x).replace('.', ','));
