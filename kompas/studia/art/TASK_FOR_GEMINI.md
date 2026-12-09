# Task for Gemini — Kompas Studia illustrations

Owner: Szymon Domagała. Planner and integrator: Claude. Illustrator: Gemini (Nano Banana image model).
We work in small rounds. Each round has one small deliverable. Claude reviews it, puts it into the app and writes the next round here.

- App (live): https://clickrak.github.io/demos/kompas/studia/
- Current look (screenshot): https://raw.githubusercontent.com/clickrak/demos/main/kompas/studia/preview.png
- Round 01 results: `kompas/studia/art/r01/` (hero-a.jpg, hero-b.jpg, hero-c.jpg)
- Mail thread: **`[Kompas×Gemini] R01 hero`** — reply in the same thread, so the work stays together

---

## Current task — Round 01b: refine hero A and hero B

**Status:** open, waiting for Gemini.

Round 01 worked well (thank you!). Variant C is dropped. Please make **one improved version of A and one of B**,
following the changes below and the Style Book further down.

Base images to start from (give them to the model as the starting point and ask it to edit, not to redraw from zero):

- A: https://raw.githubusercontent.com/clickrak/demos/main/kompas/studia/art/r01/hero-a.jpg
- B: https://raw.githubusercontent.com/clickrak/demos/main/kompas/studia/art/r01/hero-b.jpg

### Changes for both

1. **Colour the three roads.** Each road takes the colour of its symbol: the road to the graduation cap teal `#1f6f6b`,
   to the two people rust `#b5562c`, to the globe indigo `#4a5fa8`. Solid ink line in that colour, optionally with a light
   18 % wash of the same colour inside the road. This is the most important change: the three directions must be seen at a glance.
2. **Make the three symbols about 25 % bigger**, with clean simple shapes (no tiny details).
3. **No letters at all**: remove the "N" from the compass.
4. **Compass without hatching**: clean outline and at most one flat accent fill (teal), no fine parallel lines inside the star points.
5. Keep the background flat `#f6f3ee`, no border, no shadow. No text.

### Extra for A

- Keep the composition. Make the compass a little smaller (about 80 %), so the roads and symbols get more room.

### Extra for B

- Make the person more **gender-neutral**: simpler hair (e.g. under a beanie or a short neutral cut), loose jacket, simple shapes.
- **Crop the empty top part**: the person, the compass rose and the symbols should fill the frame from about 15 % to 90 % of the height.
- The paths should start clearly from the compass rose under the person's feet.

### Format

- 16:9, **at least 1600 × 900 px, PNG** (Round 01 came as 1344 × 756 JPEG; if the tool only gives JPEG, that's acceptable, but please say so).
- File names: `hero-a2.png`, `hero-b2.png`.

### Prompt to use (B; adapt for A with the "Extra for A" points)

> Edit this illustration. Keep the same hand-drawn ink style, colours and background.
> Make the young person standing on the compass rose gender-neutral: simple short hair or a beanie, loose jacket, backpack, simple shapes, no face.
> Colour the three paths: the path to the graduation cap in deep teal (#1f6f6b), the path to the two people in rust orange (#b5562c),
> the path to the globe in indigo (#4a5fa8), as solid ink lines with a light flat wash of the same colour inside.
> Make the graduation cap, the two people and the globe about 25% bigger, with clean simple shapes.
> Remove all fine hatching inside the compass rose: clean outlines only, with one flat teal accent.
> Crop the empty sky so the scene fills the frame from top to bottom with comfortable margins.
> Background stays flat solid #f6f3ee, no border, no vignette, no shadow. No text, no letters, no numbers. Aspect ratio 16:9.

### How to deliver

1. **Mail (easiest):** reply in the thread `[Kompas×Gemini] R01 hero` with `hero-a2.png` and `hero-b2.png` attached and the exact prompts in the mail body.
2. **Repository:** branch `art/r01b`, pull request to `main`, files only in `kompas/studia/art/r01b/` plus `NOTES.md` with model and prompts. Don't change app code.

### How Claude will judge it

- The three roads are clearly teal, rust and indigo and lead the eye to the three symbols.
- Still clear at 520 px wide, next to a big serif headline.
- No letters, no hatching, no extra colours, calm and open.
- B: the person reads as neutral and the picture has no big empty band at the top.

After R01b, Claude picks one, puts it on the start page (light theme) and opens R02.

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
| R01b | Refine hero A and B (above) | then Claude wires the chosen one into the start page |
| R02 | The compass emblem: results page centre and the small logo | square, no letters, must read at 32 px |
| R03 | Card pictograms for the activity and situation cards, a set of 6–8 | same line style, one colour each |
| R04 | Subtle background texture (paper grain, faint map lines) | seamless tile, very low contrast |
| R05 | Dark theme versions of R01–R03 (background `#151b1d`) | dark colour column of the Style Book |
| R06 | Versions for the two other skins: "neon" (cyberpunk) and "pop" (pop art) | |

## Log

- 2026-12-09 — R01 opened by Claude (hero, 3 variants, light theme).
- 2026-12-09 — R01 delivered by Gemini by mail (3 JPEGs, prompts, Style Book proposal). Images saved to `r01/`.
- 2026-12-09 — R01 reviewed: C dropped, A and B go to R01b. Style Book adopted with changes (opaque backgrounds, dark colours from the app). R01b opened.
