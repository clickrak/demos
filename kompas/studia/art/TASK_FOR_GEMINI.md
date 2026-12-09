# Task for Gemini — Kompas Studia illustrations

Owner: Szymon Domagała. Planner and integrator: Claude. Illustrator: Gemini (Nano Banana image model).
We work in small rounds. Each round has one small deliverable. Claude reviews it, puts it into the app and writes the next round here.

- App (live): https://clickrak.github.io/demos/kompas/studia/
- Current look (screenshot): https://raw.githubusercontent.com/clickrak/demos/main/kompas/studia/preview.png
- Results so far: `kompas/studia/art/r01/` (A, B, C), `kompas/studia/art/r01b/` (A2, B2); live image: `kompas/studia/art/hero-start.webp`
- Mail: one thread per round, subject **`[Kompas×Gemini] Rnn <topic>`** — reply in the same thread, so each round stays together

---

## Current task — Round 02: the compass emblem

**Status:** open (Szymon's go, 9 Dec 2026), waiting for Gemini. Mail thread for it: **`[Kompas×Gemini] R02 emblem`**.

Round 01b is done: hero B2 is live on the start page (v4.1.2). Thank you!

### What to make

One **compass emblem**, built from the compass in hero A2 (clean outline, eight-point star, one teal needle, no letters).
Square, centred, nothing else in the picture. Two versions:

- **E1 — full:** outer ring with tick marks, eight-point star, teal needle pointing up-right (as in A2).
- **E2 — simple:** only the ring, a four-point star and the teal needle. This one must still read at 32 × 32 px (logo, browser tab icon).

Base image: https://raw.githubusercontent.com/clickrak/demos/main/kompas/studia/art/r01b/hero-a2.jpg (use its compass as the reference).

### Rules

- Style Book below. Background flat `#ffffff` this time (pure white, so Claude can make it transparent and redraw E2 as SVG).
- Ink `#1f2a2e`, needle teal `#1f6f6b`, optional 18 % teal wash in the star. No other colours.
- No letters, no numbers, no shadow, no hatching. Thicker line than the hero (about 4 % of the image width) so it survives shrinking.
- 1:1, at least 1024 × 1024 px. Files: `emblem-e1`, `emblem-e2`.

### Prompt to use (E2; for E1 add the tick marks and the eight-point star)

> A minimal compass emblem, centred on a flat pure white (#ffffff) square background. A single clean circular ring in dark ink (#1f2a2e),
> a simple four-point star inside it with clean outlines and a very light flat teal wash, and one solid deep teal (#1f6f6b) needle
> pointing up and to the right. Hand-drawn feel but bold, even line weight, rounded ends, like a stamp for a calm study-guide app.
> No text, no letters, no numbers, no shadow, no hatching, no gradient, no 3D. Square 1:1.

### How to deliver

Reply in the thread `[Kompas×Gemini] R02 emblem` with the two images and the exact prompts.

### What Claude will do with it

Redraw E2 as a small SVG (header logo, browser tab icon) and use E1 as a faint watermark behind the results compass
(the results compass itself stays a live drawing, because it is made from the kid's answers).

---

## Queued task — Round 03: dark theme hero

**Status:** open, run after R02 (or in parallel). Mail thread: **`[Kompas×Gemini] R03 dark hero`**.

Many students use dark mode on their phones and now see only the old line drawing. Please make a **dark version of hero B2**.

- Base image: https://raw.githubusercontent.com/clickrak/demos/main/kompas/studia/art/r01b/hero-b2.jpg — edit it, same composition.
- Background flat `#151b1d`, edge to edge. Main ink `#e8ece9`. Roads and symbols: teal `#5fbfb5`, rust `#e38a62`, indigo `#8ea2ea`
  (washes at 18 %). Horizon and details `#9aa8a6`. Compass rose accent teal `#5fbfb5`. No other colours, no glow, no text.
- Crop the empty sky as in the live image (scene from about 15 % to 90 % of the height).
- 16:9, as large as the tool allows. File: `hero-b2-dark`.

Prompt to use:

> Edit this illustration into a dark-theme version with the same composition and hand-drawn line style. Background flat solid #151b1d
> edge to edge. All ink lines in light warm grey #e8ece9. The path to the graduation cap and the cap in teal #5fbfb5, the path to the
> two people and the people in rust #e38a62, the path to the globe and the globe in soft indigo #8ea2ea, each path with a light flat
> wash of its colour. Horizon and small details in #9aa8a6. Compass rose accent in teal #5fbfb5. Crop the empty sky so the scene fills
> the frame. No glow, no gradients, no shadow, no text, no letters, no numbers. Aspect ratio 16:9.

Claude will show it with `mix-blend-mode: screen` (the dark background turned pure black), in the calm dark theme only.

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
| R02 | The compass emblem: header logo, tab icon, faint watermark behind the results compass | open (above) |
| R03 | Dark theme version of the hero | open (above) |
| R04 | Screen illustrations, 3 per round (10 question screens: certainty, matura, languages, values…) | after R02 |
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
