// v4.17 (Graphics 1): small line drawings of the study cities, for the city chips, the city headings and the story city cards.
// Style Book (art/TASK_FOR_GEMINI.md), made small: one even ink line with round ends, no hatching, no text, lots of empty space,
// one soft wash shape in the city colour. The line uses currentColor, so a pressed chip, the dark theme and the neon/pop skins
// recolour it by themselves. viewBox 48 × 32; 3–5 paths each, so it still reads at 20 px tall. Drawn by hand from the general
// shape of each public building (no photo or artwork copied). Decoration only: aria-hidden, no text, not in the export or print.
const svg = (wash, color, lines) => `<svg class="cityart" viewBox="0 0 48 32" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path class="cw" d="${wash}" style="fill:var(${color})" stroke="none"/>${lines.map(d => `<path d="${d}"/>`).join('')}</svg>`;

// Keyed by the city `name` in data/config.json → cities, so a new city needs one entry here.
export const CITYART = {
  // Kraków: Wawel. Castle wall with a corner tower on the hill, the cathedral dome with its lantern.
  'Kraków': svg('M3 29 C8 23 13 21 18 21 H40 C43 22 45 25 46 29 Z', '--l0', [
    'M3 29 C8 23 13 21 18 21 H40 C43 22 45 25 46 29',
    'M12 21.5 V11 H17 V15.5 H29',
    'M29 21 V13 C29 7.5 38 7.5 38 13 V21',
    'M33.5 8.5 V4']),
  // Katowice i okolice: Spodek. A wide flat dish on a narrowing cone.
  'Katowice i okolice': svg('M5 14 C13 8.5 35 8.5 43 14 C35 19 13 19 5 14 Z', '--l1', [
    'M5 14 C13 8.5 35 8.5 43 14 C35 19 13 19 5 14 Z',
    'M17 17.5 L21.5 29 M31 17.5 L26.5 29',
    'M3 29 H45']),
  // Warszawa: Pałac Kultury i Nauki. A stepped tower with the spire.
  'Warszawa': svg('M9 29 V21 H14 V16 H18 V11 H21 V7 H27 V11 H30 V16 H34 V21 H39 V29 Z', '--l2', [
    'M9 29 V21 H14 V16 H18 V11 H21 V7 H27 V11 H30 V16 H34 V21 H39 V29',
    'M24 7 V1.5',
    'M3 29 H45']),
  // Wrocław: Ratusz. A Gothic hall with a steep stepped gable, a slim tower with a pointed roof.
  'Wrocław': svg('M8 19 L17 8 L26 19 Z', '--l4', [
    'M8 29 V19 L17 8 L26 19 V29',
    'M31 29 V13 H36 V29 M30 13 L33.5 4 L37 13',
    'M3 29 H45']),
  // Poznań: Ratusz. A long Renaissance front with arcades and a tall tower in the middle.
  'Poznań': svg('M6 29 V17 H42 V29 Z', '--l5', [
    'M6 29 V17 H42 V29',
    'M10 29 V25 C10 21 16 21 16 25 V29 M32 29 V25 C32 21 38 21 38 25 V29',
    'M21 17 V9 H27 V17 M22 9 L24 3 L26 9',
    'M3 29 H45']),
};

// An unknown name (abroad, Gdańsk, Rzeszów, a city not drawn yet) gives no drawing and no error.
export const cityArt = name => CITYART[name] || '';
