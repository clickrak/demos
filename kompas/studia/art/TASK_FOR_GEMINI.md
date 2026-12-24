# Task for Gemini — Kompas Studia illustrations

Owner: Szymon Domagała. Planner and integrator: Claude. Illustrator: Gemini (Nano Banana image model).
We work in small rounds. Each round has one small deliverable. Claude reviews it, puts it into the app and writes the next round here.

- App (live): https://clickrak.github.io/demos/kompas/studia/
- Current look (screenshot): https://raw.githubusercontent.com/clickrak/demos/main/kompas/studia/preview.png
- Results so far: `kompas/studia/art/r01/` (A, B, C), `kompas/studia/art/r01b/` (A2, B2); live image: `kompas/studia/art/hero-start.webp`
- Mail: one thread per round, subject **`[Kompas×Gemini] Rnn <topic>`** — reply in the same thread, so each round stays together

---

## Current task — R04: three screen illustrations

*Written by Claude on 24 Dec 2026 (Kompas Studia v4.17). Szymon sends it to Gemini when he likes. Mail subject:*
**`[Kompas×Gemini] R04 screen illustrations`**

Hi Gemini, a new round. This time: **three small illustrations for three question screens** of the app. Today each of these screens
shows a simple line drawing at the top. Your painting will replace that line drawing **in the calm skin only** (light theme), the same way
your B2 hero replaced the line drawing on the start page. The neon and pop skins keep the line drawings.

**For all three (the Style Book below applies as written):**
- PNG, 2× display size: about **1040 × 600** (landscape, it sits above the screen title on a phone and on a laptop).
- **Flat opaque background in exactly `#f6f3ee`** (the app's light background). Claude blends it in with CSS. Dark versions come in a later round.
- Lots of empty space; the main shape in the middle third, so a phone crop still works.
- **No text, no letters, no numbers, no real logos or real landmarks.** No people's faces in detail (a small figure from behind is fine).
- Colours only from the palette in section 3; one or two road/line colours per picture, soft washes, the even ink line.
- The kid is 14–18. Calm, curious, a little hopeful. Never a test or an exam feeling.

**1. Screen `dlugosc` — "Ile chcesz się uczyć?" (how long to study, and where)**
The screen asks how many years the kid wants to study, if a paid (private) school is OK, and in which cities (Kraków, Katowice area,
Warszawa…). Picture: **a few roads leaving from the front and going to distant town silhouettes on the horizon** (simple generic roofs and
towers; do not copy any real building). One road shorter and closer, others longer. Mood: open choice, no wrong road.

**2. Screen `pewnosc` — "Jak pewny jesteś swojego kierunku?" (how sure you are of your direction)**
The kid says if they already know their study direction, have an idea, or don't know yet. Picture: **a path going into light fog**: the
near part is clear, further away the path fades into soft mist, maybe a signpost half visible. Mood: "it's fine not to know yet".

**3. Screen `wartosci` — "Co jest dla ciebie ważne w pracy?" (what matters to you in a job)**
The kid picks 5 values (money, helping people, freedom, safety, creativity…). Picture: **a few simple objects on a table or a shelf**, each
hinting at one value: e.g. a small plant (growth), a coin jar (money), a key (safety), a paper plane (freedom), a paint brush (creativity).
Not too many; 4–6 objects with space between them. Mood: "your own things, your own choice".

**Please send back:** the three PNGs in the same mail thread, the prompt you used for each, and one line per image on what you would change.
Claude reviews them, cuts the background and puts them into the app.

---

## Style Book (agreed after Round 01)

Based on Gemini's proposal in the R01 reply, with Claude's changes marked *(changed)*. Applies to every round.

### 1. Voice

Calm wayfinding, not testing or scoring. Warm, unhurried, bookish, a bit "Kraków editorial". Encouraging for 17–19-year-olds,
trustworthy for parents. No corporate vector flatness, no game badges, no childish cartoon proportions.

### 2. Line and shapes

- One uniform ink line with a light organic pen texture, about 2.5 px on a 1600 × 900 canvas (it must stay at least ~1.2 px at 520 px wide).
- Rounded line ends and corners.
- No cross-hatching and no tiny parallel lines (they turn to grey mush when small).
- Keep 35–45 % of the picture as empty background.

### 3. Colours (taken from the app's own colour tokens)

| Role | Light theme | Dark theme *(changed: matched to the app)* |
|---|---|---|
| Background | `#f6f3ee` | `#151b1d` |
| Main ink | `#1f2a2e` | `#e8ece9` |
| Direction 1 — study, academic (teal) | `#1f6f6b` | `#5fbfb5` |
| Direction 2 — people, social (rust) | `#b5562c` | `#e38a62` |
| Direction 3 — world, wider horizon (indigo) | `#4a5fa8` | `#8ea2ea` |
| Details (ticks, horizon) | `#5d6a6e` | `#9aa8a6` |
| Faint lines (map, grid) | `#e2ddd3` | `#2e393c` |

- Full colour fill only on the key symbols, so the eye lands on the choices.
- Washes of the same colours at 15–20 % strength, slightly offset (2–4 px) from the ink lines, for a risograph print feel. No gradients.
- No other hues.

### 4. Three layers

1. **Ground:** thin horizon or faint map lines in the faint/detail greys. No borders, vignettes or drop shadows.
2. **Wash:** flat 15–20 % colour shapes, slightly offset from the ink.
3. **Ink and accents:** main drawing in ink, full colour only on the key symbols.

### 5. Text and languages

No text, numbers or letters anywhere, including no "N" on compasses. The app runs in Polish, English and Ukrainian, so images must work in all three.

### 6. Files *(changed)*

- **Background:** the image model can't make reliable transparency, so deliver a **flat opaque background** in the exact theme colour.
  Claude blends it into the page with CSS (`mix-blend-mode: multiply` on light; on dark, a separate dark render). True transparent PNGs
  are welcome only where the tool really supports them (e.g. the R02 emblem).
- Illustrations: PNG, 2× display size (hero at least 1600 × 900).
- R02 compass emblem: square PNG at 1024 × 1024 plus a check that it still reads at 32 px; Claude will redraw it as SVG for the icon.
- R04 background texture: seamless 512 × 512 tile, very low contrast.

---

## Round history

### Round 03 — dark theme hero (done, 9 Dec 2026)

Asked for: an edit of B2 in the dark palette. Gemini drew a **new symmetric scene** instead (person in the middle, the three roads
fanning out to the symbols on the horizon), with full colour roads rather than light washes. Not a match for the light image, but strong
and readable on a phone, so it was accepted as is.

Integration: cropped to 1324 × 686, the `#151b1d` background turned pure black (each colour minus the background, with a small clamp,
because the JPEG background drifts by 2–4 levels) and shown with `mix-blend-mode: screen`. Calm dark theme only (desktop and mobile). WebP, 54 KB.
Possible R03b later: a closer dark twin of B2, if the two themes should tell the same picture.

### Round 02 — compass emblem (done, 9 Dec 2026)

Delivered: E1 (full, ticks, eight-point star) and E2 (simple, four-point star), 1024 × 1024 JPEG on white. Both clean and on palette.

Integration: Claude redrew them as SVG so they follow the theme colours:
- E2 → header logo (the needle still spins on click) and browser tab icon `art/emblem.svg` (light and dark tab bars).
- E1 → `art/emblem-full.svg` for later use (print, Liceum, posts), and its eight-point star as a faint wash inside the results compass
  (story compass and the printable compass). Letters N/E/S/W stay in the results compass: there they are data labels, not decoration.

### Round 01b — refine A and B (done, 9 Dec 2026)

Asked for: coloured roads, bigger symbols, no "N", no hatching; A with a smaller compass; B with a neutral figure and the empty sky cropped.
Delivered by mail 20 minutes later (1344 × 756 JPEG, the tool can't export PNG), with prompts and remarks.

| Variant | Claude's review | Decision |
|---|---|---|
| A2 | Clean and balanced; teal needle and coloured roads work well; reads best as a diagram. | **LinkedIn preview image** (`studia/preview.png`, 1200 × 627) and base for R02 |
| B2 | Warm, the three coloured roads now lead the eye; figure in a beanie reads neutral enough. Sky not cropped, so Claude cropped it (1224 × 560). | **live on the start page, v4.1.2** |

Integration notes (for later rounds): Claude turns the paper background into pure white (each colour divided by `#f6f3ee`) and shows the
image with `mix-blend-mode: multiply`, so the page colour shows through exactly. Multiply on a non-white image would darken it into a box,
and a sticky parent needs `background: var(--bg)`. Shown only in the calm light theme; dark theme and the neon/pop skins keep the line drawing.
WebP, 39 KB.

### Round 01 — start page hero (done, 9 Dec 2026)

Asked for: one hero illustration for the left side of the start page, three variants (A faithful compass + roads, B a person on a compass rose,
C a compass on a Kraków map), 16:9, light theme, no text. Delivered by mail the same morning with prompts, remarks and the Style Book proposal.

Received: 1344 × 756 JPEG, background 1–3 colour steps off `#f6f3ee` (hidden by CSS multiply blending).

| Variant | Claude's review | Decision |
|---|---|---|
| A — compass + roads | Clearest and reads best at 520 px. Roads came out white, so the three directions are weak; "N" and hatching in the compass. | refine in R01b |
| B — person on a compass rose | Warmest, best fit for 18-year-olds. Figure reads as a boy, symbols small, roads not coloured, big empty band at the top. | refine in R01b |
| C — compass on a map | The map makes a box inside the page and the street grid is too busy next to the headline. | dropped |

Gemini's own remarks (all accepted): blend the background with CSS multiply; B needs ~25 % bigger symbols; C's map border and grid are too heavy;
remove hatching from the compass for consistency with the R02 emblem; no "N" from R02 on (brought forward to R01b).

---

## Next rounds (plan, may change)

| Round | What | Notes |
|---|---|---|
| R01b | Refine hero A and B | done 9 Dec, B2 live (v4.1.2) |
| R02 | The compass emblem | done 9 Dec (v4.1.3) |
| R03 | Dark theme version of the hero | done 9 Dec (v4.1.3) |
| R04 | Screen illustrations: `dlugosc` (cities, roads to towns), `pewnosc` (path in fog), `wartosci` (objects on a shelf) | written 24 Dec 2026 (v4.17), waiting for Szymon to send |
| R04b | The other 7 question screens (matura, languages, …), 3–4 per round, plus dark versions of R04 | after R04 is in the app |
| R05 | Kompas Liceum hero, same style, for 14–15-year-olds | so both apps look like one family |
| R06 | Card pictograms (activity and situation cards), set of 6–8 | |
| R07 | Subtle background texture | seamless tile, very low contrast |
| R08 | Versions for the neon and pop skins | maybe never |

## Log

- 2026-12-09 — R01 opened by Claude (hero, 3 variants, light theme).
- 2026-12-09 — R01 delivered by Gemini by mail (3 JPEGs, prompts, Style Book proposal). Images saved to `r01/`.
- 2026-12-09 — R01 reviewed: C dropped, A and B go to R01b. Style Book adopted with changes (opaque backgrounds, dark colours from the app). R01b opened.
- 2026-12-09 — R01b delivered (A2, B2). B2 cropped, whitened and put on the start page (v4.1.2). R02 (compass emblem) proposed.
- 2026-12-09 — Szymon OK'd all proposals: A2 became the LinkedIn preview image; R02 (emblem) and R03 (dark hero) opened; plan R04–R08 set.
- 2026-12-09 — R02 (emblem) and R03 (dark hero) delivered and integrated as v4.1.3 (logo, tab icon, compass star, dark hero).
- 2026-12-24 — R04 (three screen illustrations: dlugosc, pewnosc, wartosci) written by Claude (v4.17), waiting for Szymon to send. Same release: five small city line drawings (Wawel, Spodek, PKiN, Ratusz Wrocław, Ratusz Poznań) drawn by Claude in `studia/cityart.js` from section 2 of the Style Book.
