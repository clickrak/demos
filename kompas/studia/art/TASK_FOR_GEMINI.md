# Task for Gemini — Kompas Studia illustrations

Owner: Szymon Domagała. Planner and integrator: Claude. Illustrator: Gemini (Nano Banana image model).
We work in small rounds. Each round has one small deliverable. Claude reviews it, puts it into the app and writes the next round here.

- App (live): https://clickrak.github.io/demos/kompas/studia/
- Current look (screenshot): https://raw.githubusercontent.com/clickrak/demos/main/kompas/studia/preview.png
- Mail thread subject for this work: **`[Kompas×Gemini] R01 hero`** (keep this subject when you reply, so the thread stays together)

---

## Round 01 — start page hero (test of the workflow)

**Status:** open, waiting for Gemini.

### What to make

One illustration for the left side of the start page, in place of the current line drawing
(the compass with three roads in the screenshot above). **Three variants (A, B, C)**, one image each.
Light theme only in this round.

### Who it is for

Students aged 17–19 in Kraków (and their parents) who don't yet know what to study.
The app is a *compass*, not a test: it helps them look around and find directions. Calm, warm, encouraging, not childish, not corporate.

### Style rules (apply to every variant)

- Hand-drawn ink lines with a slight pen texture, one line weight. Mostly line art, with only a few flat colour fills (like a two-colour risograph print).
- Lots of empty space. Simple shapes. It must still read well when shown 520 px wide.
- Colours, only these:
  - background `#f6f3ee` (warm paper), flat, edge to edge, no border, no vignette, no paper shadow
  - ink `#1f2a2e` (main lines)
  - teal `#1f6f6b`, rust `#b5562c`, indigo `#4a5fa8` (the three directions)
  - soft grey `#5d6a6e` and `#e2ddd3` (horizon, small details)
- **No text, letters or numbers** in the image (the app is in Polish, English and Ukrainian). One small "N" at the top of the compass is the only exception, and it is optional.
- No gradients, no 3D, no glossy look, no photorealism, no drop shadows, no logos, no university crests.
- Format: 16:9, at least 1600 × 900 px, PNG.

### The three variants

**A — faithful.** Same idea as the current drawing, done by an illustrator: a compass seen from above on the left,
its needle pointing up-right. Three gently curving roads leave it to the right and end at three small symbols:
a graduation cap (teal), two people (rust), a globe (indigo). A thin horizon line under everything.

**B — a person.** A young person seen from behind (gender-neutral, simple shapes, no face), standing on a large compass rose
drawn on the ground, looking at three paths that lead to the same three symbols as in A.

**C — a map.** A compass lying on an unfolded paper map. Very faint, simplified Kraków on the map: the Vistula bend and the Wawel hill
as a small outline, nothing detailed. Three paths in teal, rust and indigo are drawn on the map from the compass towards the edges.

### Prompt to use (variant A; change the middle part for B and C as described above)

> Editorial illustration for the start page of a calm study-choice guide for 18-year-olds in Kraków, Poland.
> On the left, a simple compass seen from above, its needle pointing up and to the right. From the compass, three gently curving roads
> flow to the right, each ending at a small symbol: a graduation cap in deep teal (#1f6f6b), two people in rust orange (#b5562c),
> a globe in indigo (#4a5fa8). A thin warm-grey horizon line (#e2ddd3) runs under everything.
> Style: hand-drawn single-weight ink lines (#1f2a2e) with a slight pen texture, mostly line art with a few flat colour fills,
> like a two-colour risograph print; lots of empty space; minimal and friendly, not childish.
> Background: flat solid #f6f3ee warm paper colour edge to edge, no border, no vignette, no shadow.
> No text, no letters, no numbers, no logos. No gradients, no 3D, no photorealism. Aspect ratio 16:9.

If you can, give the model the screenshot (link above) as a style reference for colours and mood.

### How to deliver

Either way is fine:

1. **Repository:** add the files on a branch named `art/r01` and open a pull request to `main`. Put them only in
   `kompas/studia/art/r01/`: `hero-a.png`, `hero-b.png`, `hero-c.png`, and `NOTES.md` with the model name and the exact prompt used for each.
   Don't change any app code; Claude will wire the chosen image in.
2. **Mail:** reply in the thread `[Kompas×Gemini] R01 hero` with the three PNGs attached and the prompts in the mail body.

### How Claude will judge it

- Does it blend into the page (background colour identical, no visible box)?
- Is it still clear at 520 px wide, next to a big serif headline?
- Does it feel calm and open, with the three directions easy to see?
- No text, no extra colours, no clutter.

---

## Next rounds (plan, may change after round 01)

| Round | What | Notes |
|---|---|---|
| R02 | The compass itself: one emblem used on the results page and as the small logo | square, works small (32 px) and large |
| R03 | Card pictograms for the activity and situation cards, as a set of 6–8 | same line style, one colour each |
| R04 | Subtle background texture (paper grain, faint map lines) | must tile, very low contrast |
| R05 | Dark theme versions of R01–R03 (background `#151b1d`) | |
| R06 | Versions for the two other skins: "neon" (cyberpunk) and "pop" (pop art) | |

## Log

- 2026-12-09 — R01 opened by Claude (hero, 3 variants, light theme).
