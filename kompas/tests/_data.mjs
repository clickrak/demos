// v4.11: one loader for the Studia study offers of all cities (config.cities with "db": true), used by the tests.
// Kraków first, then each other city in the order of config.json, same as the app (studia/app.js load()).
import { readFileSync, existsSync } from 'node:fs';
const u = p => new URL(p, import.meta.url);
const j = p => JSON.parse(readFileSync(u(p)));
export const cities = () => j('../studia/data/config.json').cities || [];
export const cityFolders = () => ['krakow', ...cities().filter(c => c.db && !c.home).map(c => c.id)];
const all = kind => cityFolders().flatMap(id => (existsSync(u(`../studia/data/db/pl/${id}/${kind}.json`)) ? j(`../studia/data/db/pl/${id}/${kind}.json`) : []));
export const allOffers = () => all('offers');
export const allCampuses = () => all('campuses');
// Repo-relative paths of the city files (for syntax.mjs).
export const cityFiles = kind => cityFolders().map(id => `studia/data/db/pl/${id}/${kind}.json`);
