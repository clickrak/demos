# Kompas backlog

Three parts:

1. **Kompas Liceum roadmap to v3.0** (set 19 Nov 2026). Releases in order, each task marked **Sonnet** or **Opus**.
2. **Small jobs** (D1–D8, U1–U7) left after the review of 13 Nov 2026. The roadmap points to them by id.
3. **Kompas Studia roadmap** (started 19 Nov 2026), at the end of this file. One minor release per night, focus by rotation.

**Top priority for Liceum since 27 Nov 2026, 22:20 (Szymon): the Ukrainian version of Kompas Liceum, releases v2.15–v2.17 (Part 1,
"Next minor: v2.15" and "Liceum Ukrainian track"). Reason: he wants to share Liceum with the Ukrainian children's choir group in Kraków
(kids about 12–14, many families new to the Polish school system) and the app must be in Ukrainian first. The old v2.15 data plan
moves to v2.18 unchanged; V1 sports and the rest follow after.**
**v2.15 (Ukrainian 1, interface) released 28 Nov 2026; next: v2.16 (Ukrainian 2, the data texts of the flow).**

**Coverage waves (since 21 Nov 2026, 15:13):** they come after the Liceum Ukrainian track in Part 1 and before every other task; UI/UX work waits until they are done.

The Liceum roadmap is in the spec doc (section "Kompas Liceum roadmap (19 Nov)"); the Studia v3.0 goals are in "Kompas Studia roadmap: v3.0 goals (weekend review, 21 Nov)".

## Coverage waves (set 21 Nov 2026, 15:13; top priority for both apps)

> **Studia: waves done (3.0.0). Since 24 Nov 2026 the top priority for Studia is the Ukrainian version** (Part 3, section
> "Ukrainian version", releases v3.1–v3.6). Liceum waves continue unchanged in Part 1.

**Why.** The coverage radar (`python3 kompas/tools/coverage_radar.py`, added 21 Nov) scores 17 study fields from 0 to 4 for each app.
Both apps are strong in medicine, IT, economy, engineering and languages, and have holes elsewhere. The worst: a kid who picks the
humanities in Liceum (79 classes, level 4) lands in Studia with one history offer, and law is missing in both. Szymon: "it must be
addressed with high priority", in 3 waves per app, split by importance or number of students, covering **offers and discovery
questions**, UI/UX later.

**Levels.** 0 none · 1 data rows only, no own direction or card · 2 shared or thin card · 3 own card or direction and 3 or more items ·
4 own card or direction and 8+ programmes (Studia) or 15+ classes (Liceum).

**Baseline (21 Nov 2026, after Studia 2.6.0 and Liceum 2.9.0).**

| Field | Studia items | Studia level | Liceum items | Liceum level |
|---|---|---|---|---|
| Medycyna i zdrowie | 20 | 4 | 77 | 4 |
| Psychologia i nauki społeczne | 4 | 3 | 18 | 4 |
| Pedagogika i edukacja | 4 | 3 | 19 | 4 |
| Informatyka, dane, AI | 8 | 4 | 99 | 4 |
| Inżynieria i technika | 8 | 4 | 54 | 4 |
| Budownictwo i architektura | 1 | 1 | 6 | 3 |
| Nauki ścisłe | 2 | 2 | 131 | 4 |
| Przyroda i środowisko | 5 | 3 | 52 | 4 |
| Ekonomia i biznes | 9 | 4 | 56 | 4 |
| Prawo i administracja | 1 | 1 | 3 | 2 |
| Języki i filologie | 5 | 3 | 52 | 4 |
| Historia, filozofia, kultura | 1 | 2 | 79 | 4 |
| Media i komunikacja | 7 | 3 | 2 | 2 |
| Sztuka i design | 4 | 3 | 3 | 1 |
| Sport | 2 | 2 | 17 | 4 |
| Bezpieczeństwo i obronność | 3 | 3 | 9 | 1 |
| Turystyka i usługi | 1 | 2 | 8 | 1 |

(Liceum counts for "Nauki ścisłe" and "Historia" are inflated by broad cards; a class can count in several fields. Read the levels, not the counts.)

**CW0 result (21 Nov 2026): students per field, GUS.** GUS publishes field groups only at the broad ISCED-F level (no narrow fields in
the open signal reports). Students (shares, all of Poland, 31 Dec): 2024/25 business, administration and law 22.6%, social sciences,
journalism and information 14.2%, health and care 14.0%, engineering, manufacturing and construction 12.3% (`gus-sw-2024-25`);
2025/26: 22.1%, 14.7% health, 14.4% social, 12.3% engineering (`gus-sw-2025-26`, total 1,322.8 thousand; Małopolska 157,473).
Graduates in 2024 by all groups (`gus-sw-2024-25`, Tablica 2, total 291,986):

| Group (ISCED-F) | Graduates 2024 | Share | Our fields |
|---|---|---|---|
| Biznes, administracja i prawo | 71,882 | 24.6% | ECO, LAW |
| Zdrowie i opieka społeczna | 41,145 | 14.1% | MED |
| Technika, przemysł, budownictwo | 38,963 | 13.3% | ENG, BUD |
| Nauki społeczne, dziennikarstwo i informacja | 33,808 | 11.6% | PSY, MEDIA |
| Nauki humanistyczne i sztuka | 27,210 | 9.3% | HUM, LNG, ART |
| Usługi | 23,560 | 8.1% | TUR, SEC, SPO |
| Kształcenie | 17,656 | 6.0% | EDU |
| Technologie teleinformacyjne | 16,161 | 5.5% | INF |
| Nauki przyrodnicze, matematyka i statystyka | 10,307 | 3.5% | SCI, BIO |
| Rolnictwo | 4,852 | 1.7% | BIO (agri, vet) |

Order check: wave 1 stays (law sits in the biggest group, building and mechanics in the third). Humanities and arts (wave 2) and
services (wave 3: tourism, security, sport) are bigger groups than education; they keep their waves because education is only shared
today, while history, arts and security already have a card. No swap.

**v3.0 result (Studia), 21 Nov 2026, after 3.0.0.** Every Studia field is at level 3 or 4. Moved since 2.12.0: Psychologia i nauki
społeczne 7 → 9 items, level 3 → 4 (UJ Politologia, UKEN Praca socjalna). Liceum still has Bezpieczeństwo and Turystyka at 1 (Liceum waves).

| Field | Studia items | Studia level | Liceum items | Liceum level |
|---|---|---|---|---|
| Medycyna i zdrowie | 23 | 4 | 77 | 4 |
| Psychologia i nauki społeczne | 9 | 4 | 18 | 4 |
| Pedagogika i edukacja | 6 | 3 | 19 | 4 |
| Informatyka, dane, AI | 8 | 4 | 99 | 4 |
| Inżynieria i technika | 12 | 4 | 54 | 4 |
| Budownictwo i architektura | 7 | 3 | 6 | 3 |
| Nauki ścisłe | 6 | 3 | 131 | 4 |
| Przyroda i środowisko | 8 | 4 | 52 | 4 |
| Ekonomia i biznes | 9 | 4 | 56 | 4 |
| Prawo i administracja | 5 | 3 | 30 | 4 |
| Języki i filologie | 5 | 3 | 52 | 4 |
| Historia, filozofia, kultura | 5 | 3 | 79 | 4 |
| Media i komunikacja | 7 | 3 | 33 | 4 |
| Sztuka i design | 7 | 3 | 4 | 3 |
| Sport | 3 | 3 | 17 | 4 |
| Bezpieczeństwo i obronność | 3 | 3 | 9 | 1 |
| Turystyka i usługi | 3 | 3 | 8 | 1 |

**Liceum 2.11.0 (22 Nov 2026), radar re-run.** Liceum moved: Inżynieria i technika 54 → 55 items, Ekonomia i biznes 56 → 58,
Turystyka i usługi 8 → 10 (Technikum Mechaniczne nr 16); every level unchanged (both new directions sit in fields already at 4).
Still at 1 in Liceum: Bezpieczeństwo i obronność, Turystyka i usługi (wave 2, v2.12). Studia columns unchanged.

**Liceum 2.12.0 (25 Nov 2026), radar re-run.** Moved: Bezpieczeństwo i obronność level 1 → 3 (9 classes, direction `mundurowe`),
Turystyka i usługi 1 → 3 (10 classes, direction `turystyka`). Item counts unchanged. **Liceum now has every field at level 3 or more**
(Sztuka i design and Budownictwo stay at 3; art licea come with A2/A3 in v2.13). Studia columns unchanged.

**Liceum 2.13.0 (26 Nov 2026), radar re-run.** Moved: Sztuka i design 4 → 7 items (PLSP, POSM II st.), Turystyka i usługi
10 → 14 (Technikum Przemysłu Spożywczego nr 22), Przyroda i środowisko 52 → 53 (new direction `rolnictwo`); levels unchanged, every
Liceum field at 3 or more. Studia columns unchanged.

**Liceum 2.14.0 (27 Nov 2026), radar re-run.** Moved: Sztuka i design 7 → 8 items (PLSP Katowice, waiting); levels unchanged,
every Liceum field at 3 or more. Final discovery audit (CD4): every world has 5+ tap cards (ludzie 4 → 6), every one of the 23
directions is in the top 3 of a test kid (18 kids), none in more than a third. Audit table: "Minor v2.14" in Part 1. Studia unchanged.

**Studia 3.7.0 (26 Nov 2026), radar re-run.** Moved: Języki i filologie 5 → 7 items (Studia polsko-ukraińskie, East European Studies UJ); levels unchanged, every Studia field at 3 or more. Liceum columns unchanged.

**Rules for the waves.**
1. **Offer and questions together.** A new Studia card or Liceum direction is done only when (a) it has real offers or classes with a source,
   and (b) the discovery questions reach it: at least 2 activity cards and, where it fits, a strength, one test kid per new card ends with
   it in the top 3, and no card is top 3 for most kids (tests in `tests/run.mjs` and `tests/liceum.mjs`).
2. **UI/UX waits.** Until Studia v3.0 and Liceum v3.0 are released, no UI/UX or look work except bug fixes. Nightly planners skip the
   "UI/UX" focus and take the next wave task instead (Data → Questions and functionality → Data …).
3. **Order by importance and student numbers.** Wave 1 = the biggest groups of students and the biggest gaps; wave 3 = small fields.
   Task **CW0 (Sonnet)** writes the real enrolment per field here (GUS "Szkoły wyższe", latest year; MEN for technika) and may swap
   a card between waves if the numbers say so; the order below is the first estimate.
4. **Both apps agree.** A Liceum direction names the Studia cards it leads to (`studiaCards`); do the Studia wave N data release before
   or in the same week as Liceum wave N. Offers outside Kraków are allowed when a field is not taught in Kraków (Studia 2.6 rule).
5. **Radar after every release.** Run the script, paste the new table here, and say which fields moved.
6. **Done when:** every field is at level 3 or more in Studia, and in Liceum for every field that has classes in the data; every card or
   direction is reachable by the questions. Fields without any programme in Kraków (e.g. oceanography) may stay at 2 with a note.

**Szymon's confirmation (21 Nov 15:13):** all nine proposed Studia cards of SD1 go in (the three waves below); the tap cards are
approved; the order inside a wave may change after CW0.

### Studia waves (releases v2.7–v2.12, review v3.0)

| Wave | Cards (SD1 numbers) | Why first | Releases |
|---|---|---|---|
| 1 | **Prawo i administracja** (1) · **Architektura i budownictwo** (4) · **Mechanika, materiały i produkcja** (5) · **Edukacja i nauczanie** (8) | Largest student groups: law and administration, civil and mechanical engineering, teacher training; all level 1 or shared today | v2.7 Data, v2.8 Questions |
| 2 | **Społeczeństwo, polityka i praca socjalna** (7) · **Nauka i badania** (6) · **Sztuka, muzyka i scena** (2) · **Historia, kultura i dziedzictwo** (9a) | Mid-size fields, completely missing or only applied; arts need entrance-exam info | v2.9 Data, v2.10 Questions |
| 3 | **Żywienie i dietetyka** (3a) · **Weterynaria, zwierzęta i rolnictwo** (3b) · **Geografia, przestrzeń i planowanie** (9b) · deepen **Sport**, **Turystyka** | Small fields; also the thin cards that already exist | v2.11 Data, v2.12 Questions |
| review | Radar at level 3 everywhere; spec doc; Aleks sees the whole compass | | v3.0 |

Details: "Studia v2.7 … v3.0 tasks" at the end of Part 3. UI/UX items of the old v3.0 list move to v3.1–v3.3.

### Liceum waves (releases v2.10–v2.14, review v3.0)

| Wave | Directions | Why | Release |
|---|---|---|---|
| 1a | Arts world + profile "Artystyczny" · Health apart from biology · Law and media as two directions | Biggest holes in the questions (Q1a audit); health and law lead to large Studia fields | v2.10 |
| 1b | Mechanika, pojazdy i produkcja · Transport i logistyka | Technika with many students that sit under "elektronika" and "biznes" today | v2.11 |
| 2 | Art licea and music schools (entrance exams) · Mundurowe i bezpieczeństwo · Turystyka, hotelarstwo i gastronomia | Classes already in the data (9 uniformed, 8 tourism) but no direction of their own | v2.12 |
| 3 | Rolnictwo, żywność i przyroda stosowana · even worlds (Q4) · sports data (V1a, V1b) | Small groups; new technikum professions from Sept 2026 | v2.13 (direction) + v2.14 (worlds) + v2.15 (sports data) |
| review | Sports track and exact points (V1c); radar check | | v3.0 |

UI/UX moved after v3.0: calm look and exam taps v3.1, profile drawings v3.2, parent page v3.3 (see "v3.0 tasks" below). Ukrainian moved forward to v2.15–v2.17 (27 Nov 2026).

## Part 1: Kompas Liceum roadmap to v3.0

## Next minor: v2.16 (planned 2026-11-28 by the v2.15 release run: Ukrainian 2, everything the kid reads in the flow)

Current `appVersion` 2.15.0 (released 28 Nov 2026). Goal: with `?lang=ua` the kid reads Ukrainian on every step of the flow; the Polish
app stays identical (`python3 kompas/tests/liceum_ui.py` must say "unchanged"). Same overlay method as Studia v3.3
(`studia/i18n/ua/*.json`, `core/overlay.js`): Polish data files stay the only source of facts, `liceum/i18n/ua/*.json` hold only text
fields keyed by the same ids; a missing text falls back to Polish. **School names, class codes and class labels stay Polish.**
Use `liceum/i18n/glossary.json` and the wording already in `liceum/i18n/ua.json`. One commit per task. Order: 1 → 2 → 3 → 4.

1. [ ] **UA4 (Opus) Overlay loading for Liceum data.** In `load()` keep the Polish originals, lay `liceum/i18n/ua/{questions,opportunities,
   profiles,dimensions,strengths}.json` over them when the language is `ua` (reuse `core/overlay.js`; the shared strengths and dimensions can
   reuse Studia's `studia/i18n/ua/{strengths,dimensions}.json` if the ids match). Region `transit` names stay. Add a strict overlay
   test in `syntax.mjs` like Studia's (every text field of every item covered, ids unknown to Polish fail). Check: all tests; Polish snapshot unchanged.
2. [ ] **UA5 (Sonnet) Translate the Liceum data texts:** `questions.json` (activities, situations, worlds name + hint, reflection),
   `opportunities.json` (direction name, whoYouHelp, dayInLife, experiment, afterSchool, roles), `profiles.json` (name, short, desc).
   Simple words for 12–14; official Polish school terms in brackets the first time. Check: the overlay test; `UI_LANG=ua python3 kompas/tests/liceum_ui.py`
   and read P1/P4/P8 screens.
3. [ ] **UA6 (Opus) Look and review.** Click-through at 375 and 1280 px in three looks with `?lang=ua`: worlds tiles, activity cards
   (longer words), situations chips, compass labels (`profile.short` in the SVG must not overlap), profile page, export file. Add the
   data texts to `liceum/i18n/review-ua.md`.
4. [ ] **R2.16 (Opus) Review and release v2.16.0** (four places, tests, spec doc section, push; link `…/kompas/liceum/?lang=ua`).
   If the budget runs low: release task 1 + the questions part of task 2 only, never a half-translated screen.

## Minor v2.15 (planned 2026-11-27, 22:25, by Szymon's request: Ukrainian 1, foundation + main interface; released 2026-11-28 as 2.15.0)

Current `appVersion` 2.14.0. **Replaces the data plan written earlier tonight** (that plan is kept below unchanged as "Minor v2.18").
Goal: the whole Liceum interface can be switched to Ukrainian with `?lang=ua` and a PL / UA chip, the Polish app stays identical.
Copy what Studia did in v3.1 + v3.2 (24 Nov, Part 3, "Ukrainian version"): same `core/i18n.js`, same chip, same fonts, same rules
UK-A to UK-H and `studia/i18n/glossary.json`. **Language code `ua`, never `uk`** (only `<html lang="uk">` via `HTML_LANG`).
No English chip in Liceum yet (EN comes after the Ukrainian track). One commit per task (rule 8). Order: 1 → 2 → 3 → 4.

1. [x] **UA1 (Opus) Texts out of the code.** *Done 28 Nov: 479 keys in `liceum/i18n/pl.json`; new test `tests/liceum_ui.py` (Polish text of 79 screens and result files unchanged).* Move every Polish screen text of `liceum/app.js` (about 130 lines with Polish text),
   `liceum/points.js` (`LEVEL_TXT`, `CHANCE_TXT`, `LANG_TXT`, `ENTRY_KIND`, `BI_TAG`, `SUBJECT_NAME` display names via `setNames`)
   and `liceum/index.html` (`data-i18n` like Studia) into `liceum/i18n/pl.json`; use `t()`, `plural()`, `num()` from `core/i18n.js`
   (do not write a second i18n). Reuse `core/i18n/{pl,ua}.json` for shared texts (strengths, export). Language chip PL / UA in the
   header, `?lang=` in the URL, `<html lang>` set, local Cyrillic fonts from `studia/fonts` (no new network call).
   Data stays Polish in this task (questions, profiles, schools). Check: all tests; the Polish app looks and reads exactly as 2.14.0
   (add a Liceum text snapshot like `tests/snapshot.mjs` / `tests/ui_text.py` if Studia's does not cover Liceum).
2. [x] **UA2 (Sonnet) Ukrainian interface texts.** *Done 28 Nov: 480 keys in `liceum/i18n/ua.json`, 11 terms in `liceum/i18n/glossary.json` (Liceum glossary kept apart from Studia's, which also needs English fields).* `liceum/i18n/ua.json` with every key of `pl.json`. Simple words for a 12–14 year
   old and for parents who do not know the Polish school system. Keep official Polish terms in brackets the first time on a screen:
   ліцей (liceum), технікум (technikum), галузева школа (szkoła branżowa), клас з поглибленим вивченням / розширені предмети
   (rozszerzenia), прохідний бал (próg punktowy), іспит восьмикласника (egzamin ósmoklasisty). Add these to the glossary
   (Liceum section) with the same check as Studia. School and class names stay Polish everywhere (Szymon, 24 Nov, same rule as
   universities). Footer note that the translation was made by AI and not yet read by a native speaker (copy Studia's `foot.ai`).
   Check: `tests/syntax.mjs` for `ua`; no missing key (a missing key shows the key itself).
3. [x] **UA3 (Opus) Look and review.** *Done 28 Nov: header fixed for phones (look button hidden ≤ 480 px, chapters scroll at 320 px), school drawing labels translated, `liceum/i18n/review-ua.md` written.* Click-through with `?lang=ua` at 375 and 1280 px in the three looks: start, questions screen,
   compass, classes, school card, map, export file. Longer Ukrainian words must not break buttons or chips. Write
   `liceum/i18n/review-ua.md` (list of screens and terms for one read by a Ukrainian speaker; Szymon's wife may read it).
4. [x] **R2.15 (Opus) Review and release v2.15.0** *(released 28 Nov 2026)*: 2.15.0 in the four places, tests, spec doc section "Kompas Liceum v2.15.0
   (Ukrainian 1)", push. In the notification give the link https://clickrak.github.io/demos/kompas/liceum/?lang=ua .
   **If the budget runs low:** release task 1 alone as 2.15.0 (Polish only, chip hidden) and move tasks 2–3 to v2.16; never release
   a half-translated screen with the chip visible.

### Liceum Ukrainian track (set 27 Nov 2026, 22:20; before v2.18 and v3.0)

| Release | Content | Agent |
|---|---|---|
| v2.15 | Ukrainian 1: foundation + interface — **released 28 Nov 2026** | Opus + Sonnet |
| v2.16 | Ukrainian 2: everything the kid reads in the flow: questions, activities, worlds, situations, profiles (compass), directions, personas, opportunities, parent note, export file. Overlays in `liceum/i18n/ua/*.json` like `studia/i18n/ua/` | Sonnet (translation) + Opus (review, layout) |
| v2.17 | Ukrainian 3: classes explained (what "mat-fiz-inf", "biol-chem" mean, subject names), short help page "How choosing a liceum works in Poland" for Ukrainian families (8th-grade exam, points, electronic recruitment, dates; **every fact with an opened source**, kuratorium / city pages), Słowniczek link in the footer like Studia | Opus + Sonnet |
| v2.18 | The data plan from 27 Nov evening (K5, links, Tychy check, V1a, V1b), unchanged | Opus + Sonnet |

After v2.17 Szymon shares Liceum (`?lang=ua`) with the choir group together with Studia (`?lang=ua`).

## Minor v2.18 (was v2.15: planned 2026-11-27, re-checked 2026-11-27 evening; moved 27 Nov 22:20 behind the Ukrainian track, not for tonight)

Current `appVersion` 2.14.0 (released 27 Nov 2026, night run). The v2.15 plan was written by that release run and **v2.15 is not
released yet**, so tonight's planner did **not** stack a new plan: it kept this one and re-ran the checks (three tests green,
`old_sources.py`, a count over `schools.json`; numbers unchanged since 2.14.0, see "Database status" below). It is not too big
(2 Opus + 4 Sonnet), so nothing is trimmed; one small Sonnet job is added as task 3 (Tychy class check) because Tychy has 42 of 42
classes on "check" and K5 may be blocked again, so the night still moves the database. Roadmap order unchanged (V1c stays in v3.0).
Web tip from 26–27 Nov still holds: a page opens only when its URL came from a web search in the same run; the permission check
also refused one bip.krakow.pl page (ZSL) on 27 Nov. otouczelnie.pl: one page at a time, a few minutes apart.
One commit per task (rule 8). Order: 1 → 2 → 3 → 4 → 5 → 6.

1. [ ] **K5 (Sonnet) Technikum Poligraficzno-Medialne nr 20, Kraków** (from v2.14, third try). Goal: add TPM 20 as a waiting school
   only with an opened 2026/27 class list. Opened on 27 Nov: otouczelnie "jezyki" tab
   (`…/1443/Technikum-Poligraficzno-Medialne-nr-20-im-Z-Klemensiewicza/jezyki`: name, os. Tysiąclecia 38, 31-610 Kraków, site
   zspm.malopolska.pl, angielski + niemiecki, "Rekrutacja 2026/2027") and the otouczelnie Kraków technika list 2025/26 (range
   72.40–107.10). **Blockers:** (a) the "klasy" and "progi-punktowe-2026-2027" tabs never came up in a search (searched again on
   27 Nov evening: only the "jezyki" tab, the ranking and the 2025/26 city list; the school's own site did not come up either);
   (b) `tests/liceum.mjs` needs a sourced `range` for a waiting Kraków school, and only the 2025/26 range is sourced.
   **Decision for Szymon (open):** may a waiting school use last year's range when labelled `year: "2025/26"` (10 schools already
   carry such a label)? Until he answers: try two searches (progi tab, school site); if neither gives an opened 2026/27 class list,
   **stop after 15 minutes**, move K5 to v3.0 as a data extra and say so. No guessed class or threshold.
   Files: `krakow/schools.json`, `krakow/ranking.json` (`kompasId`), `sources.json`. Check: three tests; "Kompas schools with a
   place: 50 of 55"; "Waiting schools (geoPending): 1".
2. [ ] **L1-11 + L1-12 (Sonnet) School links, up to 8 schools.** Goal: `www` only when the page opens and names the school, or an
   official list shows it. Leads from 27 Nov: `tps22` → the school's own accessibility PDF (zsps.krakow.pl, opened) lists
   **https://www.szkolyzsps.krakow.pl**: search for that site, open it, set `www` if it names Technikum nr 22. `tl14` → the statute
   is on **tl.krakow.pl** (opened, names Technikum Łączności nr 14, Monte Cassino 31): open the site root from a search result.
   `ty-t6` → otouczelnie says zs4.oswiata.tychy.pl; open it from a search result; fix the school name only with that page as source.
   Then `tm16`, `tee7`, `lo41`, `lo27`, `lo43` (L1-12). Files: `krakow/schools.json`, `tychy/schools.json`, `sources.json`.
   Check: syntax test; "strona szkoły" opens on two cards; `old_sources.py`.
3. [ ] **D4-T1 (Sonnet) Tychy class check, batch 1 (up to 3 schools).** Goal: move Tychy classes from "check" to "sourced" where an
   opened 2026/27 page confirms `extended`, `scored` and `threshold` (otouczelnie Tychy licea "progi-punktowe-2026-2027" tabs or the
   school's own rekrutacja page, URLs from a search). Order: Tychy licea by matura ranking (otouczelnie "Ranking liceów w Tychach
   2026", seen in a search on 27 Nov). Fill missing `scored` (33 of 42 empty) only from such a page. Never guess a threshold; a class
   not on the page stays "check". Files: `tychy/schools.json`, `sources.json`. Check: three tests; commit says how many classes moved
   (start: 42 of 42 "check", 26 without threshold, 33 without `scored`).
4. [ ] **V1a (Opus) Rules for sports classes and exact points.** Task text as in "v2.13 – Wave 3" item 4. Re-check on 27 Nov evening:
   no 2027/28 recruitment act yet in Małopolska or Śląskie, and no new MEN act on fitness tests for admission; so use 2026/27
   (Kraków: zarządzenie 10/26 MKO and its annexes on kuratorium.krakow.pl, searched 27 Nov; Katowice: kuratorium act from a search)
   and say "zasady z roku 2026/27" on screen when it is used. Files: `BACKLOG.md`, `tests/syntax.mjs`, `sources.json`.
   Check: three tests pass; method written under this task.
5. [ ] **V1b (Sonnet) Mark sports classes** (needs 4). Task text as in "v2.13 – Wave 3" item 5. Small: a scan on 27 Nov found one
   clear sports class (Tychy `ty-lo4` 1MS, mistrzostwa sportowego GKS Tychy); check the Kraków ranking for SMS / sports licea not in
   the data and list them for later (do not add schools in this task). Files: school files, `sources.json`. Check: three tests.
6. [ ] **R2.15 (Opus) Review and release v2.15.0** (same steps as R2.14): review Sonnet commits (opened sources, no guessed
   threshold, areas not mixed, new schools waiting); click-through at 375 and 1280 px in three looks, compass and map first;
   2.15.0 in the four places and `dataVersion`; radar re-run; "Database status" updated; spec doc section; push.

**Database status (28 Nov 2026, v2.15.0 release: no data change since 2.14.0, numbers below still hold; three tests green, `old_sources.py` 0 old Liceum sources besides `ty-informator-2025`).** Run: three tests (green), `old_sources.py`, a count
over `schools.json`. The Geocode Action cleared `ka-plsp`: **0 waiting, every school has an address and a map point.**

| Area | Schools in DB / known | Public missing (next in order) | Missing `www` | Classes "check" | No threshold (excl. exam classes) | No `scored` | No `extended` | Old sources (> 12 months) |
|---|---|---|---|---|---|---|---|---|
| Kraków | 54 / 90 | 10: TPM 20 (→ K5), PGNiG 9, TEH 5, TG 11, TIŚ 13, TGH 10, TO 18, T 2, TEE 23; OSM II st. 19 (no official page) | 32 | 143 of 254 | 38 | 104 | 5 | 0 |
| Tychy | 10 / 13 | 0 | 1 (`ty-t6` → task 2) | 42 of 42 (→ task 3) | 26 | 33 | 6 | 1 (`ty-informator-2025`, 18 months; no newer informator found) |
| GZM other towns | 6 / 197 (Katowice 4, Gliwice 1, Sosnowiec 1) | POSM II st. Katowice, LSP Gliwice (no official page yet); the rest after v3.0 | 0 | 36 of 37 | 13 | 28 | 2 | 0 |

Kraków ranking: "Kompas schools with a place: 50 of 54" (the 2.14 note "51 of 55" assumed K5). Studia has 6 stale sources (Part 3).

**News found while planning (27 Nov 2026, evening).**
- 2027/28 recruitment: still no act in Małopolska or Śląskie; the newest Kraków act stays zarządzenie 10/26 MKO for 2026/27
  (kuratorium.krakow.pl/wp-content/uploads/2026/01/zarzadzenie-10_26-mko-rekrutacja-2026-2027.pdf). Expect January 2027.
- Tychy: no 2027/28 page, no new or closed classes found (search returned only the 2025/26 KOKiS paper and otouczelnie pages).
- Sports: no new MEN act on fitness tests for admission to sports classes; news items on fitness tests in PE lessons do not change
  recruitment. Nothing to enter.
- POSM Kraków: gov.pl page "Rekrutacja kandydatów na rok szkolny 2026 / 2027" (gov.pl/web/posmkrakow) came up; already covered by A2.

## Minor v2.14 (planned 2026-11-26, re-checked 2026-11-26 evening, released 2026-11-27 as 2.14.0)

Current `appVersion` 2.13.0 (released 26 Nov, early morning). The v2.14 plan below was written by that release run and **v2.14 is not
released yet**, so tonight's planner did **not** stack a new plan: it kept this one, re-ran the checks and **trimmed it from 6 to 5 tasks**
(CD4 folded into Q4, because evening out the worlds is what can upset the discovery balance, so the audit belongs in the same commit;
the 23-direction CD4 table is still required, see task 4). Reason for keeping K5 and L1-11 a third time: they are small Sonnet jobs and
the evening re-check found new, opened leads for both (below). The rest of the roadmap entry v2.14 (V1a, V1b sports, L1-12) moves to
v2.15 (release table updated).
Order: database completeness first (Kraków, then Tychy/GZM), then the wave-3 questions work, then the review.
**Web access tip from 26 Nov:** pages open in an unattended run only when their URL came from a web search in the same run
(a URL typed from memory or taken from page text is blocked: "permission request not answered"). So: search first, then fetch the
result URLs. otouczelnie.pl rate-limits: open its pages one at a time, a few minutes apart, and never more than 3–4 in a row.
One commit per task (rule 8). Order: 1 → 2 → 3 → 4 → 5.

1. [ ] **K5 (Sonnet) → moved to v2.15 (27 Nov: class list and 2026/27 thresholds not on an opened page; test needs a sourced range) Technikum Poligraficzno-Medialne nr 20 im. Z. Klemensiewicza, Kraków** (technika order 8).
   Read on 26 Nov (otouczelnie, "klasy" tab, year tab not marked): os. Tysiąclecia 38, 31-610 Kraków; site link zspm.malopolska.pl;
   1AG technik grafiki i poligrafii cyfrowej (rozszerzona matematyka) 114.05 · 1BCF technik fotografii i multimediów (informatyka)
   88.15 · 1DR technik reklamy (polski) 91.45; languages angielski, niemiecki. City list 2025/26: range 72.40–107.10.
   **To do:** search "Technikum Poligraficzno-Medialne nr 20 progi punktowe 2026/2027" and open the school's `/progi-punktowe-2026-2027`
   tab from the results (the same URL pattern exists for Technikum Łączności nr 14: `…/1403/…/progi-punktowe-2026-2027`, seen in a search
   on 26 Nov evening, so the TPM tab should be `…/1443/Technikum-Poligraficzno-Medialne-nr-20-im-Z-Klemensiewicza/progi-punktowe-2026-2027`).
   Enter the thresholds only if that tab shows them; otherwise status "check", no threshold. Add the school as waiting (`geoPending`,
   `geoPendingSince` = run date), `cards` media / sztuka (reklama, grafika), `fields`, `kompasId` in `krakow/ranking.json`.
   Files: `krakow/schools.json`, `krakow/ranking.json`, `sources.json`. Check: three tests; "Kompas schools with a place: 51 of 55";
   "Waiting schools (geoPending): 1".
2. [ ] **L1-11 (Sonnet) → moved to v2.15 (27 Nov: no school site could be opened and confirmed) School links, 5–7 schools.** Rule as before: `www` only when the page opens and names the school, or an official
   list shows it. New leads (26 Nov evening):
   - `ty-t6`: otouczelnie "kontakt" (opened 26 Nov evening) gives "Technikum nr 6 ZS", ul. Browarowa 1A, www.zs4.oswiata.tychy.pl,
     e-mail zs4@oswiata.tychy.pl. Our record says "Zespół Szkół nr 7": search for the site, open it and set `www` only if it names
     Technikum nr 6; if the school is really in ZS nr 4, fix the school name too (source = that page) and say so in the commit.
   - **New source for technika: MEN "infozawodowe" pages** (`infozawodowe.men.gov.pl/szkoly/<slug>`, official, one page per school, shows
     the school's address and website). Search "infozawodowe <school name> Kraków" for `tps22`, `tm16`, `tee7`, `tl14`, `tm17`; use only
     result URLs. Add one source per page used (`asOf` 2026-11).
   - `lo15`, `lo12`, `lo31`: BIP shows no site; try one search each, skip if nothing official.
   Tychy informator: no 2026/27 one (search again on 26 Nov evening: only the 2023/24 umtychy.pl file and a 2025 KOKiS paper);
   keep `ty-informator-2025` and leave the note in `old_sources.py` output.
   Files: `krakow/schools.json`, `tychy/schools.json`, `sources.json`. Check: syntax test; "strona szkoły" opens on two cards;
   `python3 kompas/tools/old_sources.py`.
3. [x] **A3 (Sonnet) Art school in Katowice (and Gliwice if official).** Same as A2 (`entry` class, no threshold, waiting school, gov.pl
   pages). Lead opened on 26 Nov evening: **Państwowe Liceum Sztuk Plastycznych im. Józefa Pankiewicza w Katowicach**, ul. Ułańska 7A,
   40-887 Katowice (gov.pl/web/plastykkatowice/o-szkole3; menu links "Rekrutacja na rok szkolny 2026/2027" and "Rekrutacja do szkoły";
   entrance exam required; e-registration 30 Mar–25 May 2026). Open the rekrutacja page (search for it first) for the exam parts and
   the specialisations; anything not on it stays "check". POSM II st. Katowice and LSP Gliwice: one search each; add only with an
   official page, else skip and say so. Area `katowice` / `gliwice` (GZM area only).
   Files: `katowice/schools.json` (+ `gliwice/schools.json`), `gzm/ranking.json` (`kompasId`), `sources.json`. Check: three tests;
   GZM ranking "linked to Kompas" 15 → 16 (or more); P7 classes outside the area still 0.
4. [x] **Q4 + CD4 (Opus) Even out the worlds, then the final discovery audit.** Goal: at least 5 activities in each world. Now (26 Nov
   evening, `questions_audit.py`): natura 10, tech 7, spoleczenstwo 7, jezyki/biznes/budowa/sport 6, sztuka 5, **ludzie 4**. Add 1–2
   tap cards to `ludzie` (health/care: the audit column "opieka i zdrowie" has no world and 0 strengths, so also add one strength
   that points to `zdrowie`), optionally 1 to `sztuka`; do not add to natura. Then CD4: one test kid per direction (23) ends with it in
   its top 3, no direction is top 3 for more than a third of the kids (check `rolnictwo`, also top 3 for P14), P1–P16 keep their north
   (list them in the commit). Paste the new audit table into "Coverage waves".
   Files: `liceum/data/questions.json`, `profiles.json` (only if a strength is added), `tests/liceum.mjs`, `tools/questions_audit.py`.
   Check: three tests + snapshot; audit shows every world ≥ 5.
5. [x] **R2.14 (Opus) Review and release v2.14.0** (same steps as R2.13): review Sonnet commits (opened sources, no guessed threshold,
   no threshold next to `entry`, areas not mixed, new schools waiting); click-through at 375 and 1280 px in three looks with P8 and a
   health kid, compass and map first; 2.14.0 in the four places and `dataVersion`; radar re-run; "Database status" updated; spec doc
   section "Kompas Liceum v2.14.0"; push; then check that the "Geocode schools" Action cleared the new waiting schools.

**Result 2.14.0 (27 Nov 2026).**
- A3: Państwowe Liceum Sztuk Plastycznych im. J. Pankiewicza, Katowice (`ka-plsp`, ul. Ułańska 7A), waiting school, `www` gov.pl
  page, one class `1` with `entry` plastyczny and no threshold (source `plsp-kat-oszkole`, opened). Review fix: the Sonnet draft had 4
  classes (one per specialisation); the page says pupils are assigned to a specialisation after a diagnosis in September, so it is
  one class whose label lists the 4 specialisations (5-year school). The rekrutacja pages did not load (server error): the exam
  parts stay unlisted. POSM II st. Katowice and LSP Gliwice skipped (no official page in search). GZM ranking linked 15 → 16.
- Q4 + CD4: world `ludzie` 4 → 6 tap cards (h3 helping an older person, h4 exercise after an injury); every world now ≥ 5. Two new
  test kids P17 (physics) and P18 (biology lab), because `fizyka` and `biologia` were in no kid's top 3. New tests: every direction
  (23) in the top 3 of at least one of 18 kids, none in more than a third (max 5: programowanie, cyber); every world ≥ 5 cards.
  P1–P16 keep their north. **No new strength:** strengths are in `core/strengths.json`, shared with Studia and its Ukrainian files,
  so a "care" strength would change Studia too; `zdrowie` is already reached by empatia, spokój, odpowiedzialność. Ask Szymon if he
  wants one in both apps.
- Fix found in review: since Studia 3.1.0 the activities drawing in Liceum showed the raw key "illus.zajecia.scale"; Liceum now loads
  the `illus.*` labels from `studia/i18n/pl.json`.
- **Skipped → v2.15:** K5 (class list and 2026/27 thresholds not on an opened page; the waiting-school test needs a sourced range,
  only 2025/26 exists; one command in the agent was refused by the permission check and not retried) and L1-11 (no school site
  opened and confirmed; one bip.krakow.pl page refused by the permission check).
- Review: three tests + Studia snapshot + UI text check green; headless Chromium at 375 and 1280 px in three looks with P18, P9
  (health) and P7 (Tychy): kompas, szkoły with map, lista, rodzic: nothing wider than the screen, no script errors (map tiles blocked
  in the check); the waiting `ka-plsp` stays hidden. h3/h4 appear for a kid who picks the world "ludzie".

| | nauki ścisłe/IT | języki | ekonomia i biznes | socjologia i psychologia | prawo i media | sztuka | sport | opieka i zdrowie | praca rękami | ogólne | razem |
|---|---|---|---|---|---|---|---|---|---|---|---|
| światy | 2 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 9 |
| czynności (wszystkie) | 13 | 4 | 8 | 4 | 7 | 6 | 6 | 6 | 11 | 3 | 68 |
| mocne strony | 1 | 1 | 2 | 2 | 0 | 2 | 1 | 0 | 1 | 9 | 19 |
| kierunki | 9 | 2 | 2 | 1 | 3 | 1 | 2 | 1 | 2 | 0 | 23 |

czynności na świat: tech 7, natura 10, ludzie 6, jezyki 6, biznes 6, budowa 6, sport 6, spoleczenstwo 7, sztuka 5

**Database status (27 Nov 2026, after 2.14.0).** Run: three tests, `coverage_radar.py`, `old_sources.py`, a count over `schools.json`.

| Area | Schools in DB / known | Public missing (next in order) | Missing `www` | Classes "check" | No threshold (excl. exam classes) | No `scored` | No `extended` | Old sources (> 12 months) |
|---|---|---|---|---|---|---|---|---|
| Kraków | 54 / 90 | 10: TPM 20 (→ K5, v2.15), PGNiG 9, TEH 5, TG 11, TIŚ 13, TGH 10, TO 18, T 2, TEE 23; OSM II st. 19 (no official page) | 32 | 143 of 254 | 38 | 104 | 5 | 0 |
| Tychy | 10 / 13 | 0 | 1 (`ty-t6` → v2.15) | 42 of 42 | 26 | 33 | 6 | 1 (`ty-informator-2025`) |
| GZM other towns | 6 / 197 (Katowice 4 incl. 1 waiting: `ka-plsp`; Gliwice 1, Sosnowiec 1) | POSM II st. Katowice, LSP Gliwice (no official page yet); the rest after v3.0 | 0 | 36 of 37 | 13 | 28 | 2 | 0 |

Radar (Liceum): every field at level 3 or more; moved: Sztuka i design 7 → 8 items (level 3). The Geocode Action should clear
`ka-plsp` after the push.

**Database status (26 Nov 2026, evening; no data change since 2.13.0).** Run: three tests (green), `coverage_radar.py`,
`old_sources.py`, `questions_audit.py`, a count over `schools.json`. The Geocode Action (commit 8749771, 25 Nov 23:32 UTC) cleared the
3 waiting schools (plsp, posm2, tps22) and wrote Kraków travel times (18 districts × 54 schools): **0 waiting, every school has an
address and a map point.**

| Area | Schools in DB / known | Missing public (next) | Missing `www` | Classes "check" | No threshold (excl. exam classes) | No `scored` | No `extended` | Old sources |
|---|---|---|---|---|---|---|---|---|
| Kraków | 54 / 90 | 10: TPM 20 (→ K5), PGNiG 9, TEH 5, TG 11, TIŚ 13, TGH 10, TO 18, T 2, TEE 23; OSM II st. 19 | 32 | 143 of 254 | 38 | 104 | 5 | 0 |
| Tychy | 10 / 13 | 0 | 1 (`ty-t6`) | 42 of 42 | 26 | 33 | 6 | 1 (`ty-informator-2025`, 18 months) |
| GZM other towns | 5 / 197 (Katowice 3, Gliwice 1, Sosnowiec 1) | PLSP Katowice (→ A3), POSM II st. Katowice, LSP Gliwice; rest after v3.0 | 0 | 36 of 36 | 13 | 27 | 1 | 0 |

Radar (Liceum): unchanged since 2.13.0, every field at level 3 or more. Studia has 6 stale sources (Part 3, not tonight).

**News found while planning (26 Nov 2026, evening).**
- 2027/28 recruitment: still no act in Małopolska or Śląskie; the newest Kraków act stays zarządzenie 10/26 MKO for 2026/27
  (kuratorium.krakow.pl/wp-content/uploads/2026/01/zarzadzenie-10_26-mko-rekrutacja-2026-2027.pdf). Expect January 2027; keep `recruitmentWindow`.
- Tychy: no 2027/28 page; tychy.esesja.pl KOKiS paper (filename "1-sierpien-2026") is dated 11 Aug 2025 and covers 2025/26 only
  (6 technika, 4 licea; no new or closed classes); not usable.
- Kraków new liceum: a search found no council resolution; nothing to enter.
- PLSP Katowice: gov.pl page opened (see A3). New official source type for technika links: infozawodowe.men.gov.pl (see L1-11).

## Minor v2.13 (planned 2026-11-25, released 2026-11-26 as 2.13.0)

Current `appVersion` 2.12.0; v2.12 was released today (25 Nov, commit 64d7703), so nothing is waiting and no plan is stacked.
The roadmap entry for v2.13 (11 tasks) is far too big for one night, so it is **split in two**: tonight = the database jobs that
v2.12 could not do (A2, L1-11) plus a first wave-3 slice that has classes to point to; **v2.14** = Q4, V1a, V1b, CD4, A3, L1-12
(see the release table). Reason for the wave-3 data task: today only **1 class** in the whole database fits the new direction
(Tychy, technik architektury krajobrazu i arborystyki), so W3L1 would get radar items only if a food or agri school goes in first.
**Web check done while planning (25 Nov, evening):** pages opened in this cloud run (gov.pl PLSP schedule page and an umtychy.pl PDF
both read), so the night run should be able to open sources; if a page still fails, skip that item and say so (rule: no fact without an opened page).
Q1 item 5 (extra situations) stays untouched. One commit per task (rule 8). Order: 1 → 2 → 3 → 4 → 5 → 6 (3 needs 2; 6 needs all).

1. [x] **A2 (Sonnet) Art liceum and music school, Kraków.** Goal: add as waiting schools (`geoPending`, `geoPendingSince` = the run's
   date) Państwowe Liceum Sztuk Plastycznych im. J. Kluzy (licea order 34) and POSM II st. im. F. Chopina (order 36); OSM II st.
   (order 19) only if an official page names it, else skip and say so. Per school: full name, address, `www` (the gov.pl page),
   one class with `entry` (kind `plastyczny` / `muzyczny`, one-line note on what the exam is, from the school's page), `cards` to the
   arts directions, `fields` ART, `kompasId` in `krakow/ranking.json`. Known from the planner's read (to confirm on the page again):
   PLSP, ul. Mlaskotów 6, 30-117 Kraków; exam 2026/27 = oral test on art, drawing (A3, 90 min), painting (A3, 90 min), plasticine
   composition (90 min). Source pages: gov.pl/web/plastykkrakow "Szczegółowy harmonogram egzaminów … 2026/2027" and "Regulamin
   przyjmowania kandydatów do PLSP"; gov.pl/web/posmkrakow "Rekrutacja kandydatów na rok szkolny 2026/2027". No threshold; no 2027
   dates unless published. Facts not on a page = `"status": "check"`.
   Files: `krakow/schools.json`, `krakow/ranking.json`, `sources.json`. Check: three tests pass; ranking test "Kompas schools with a
   place: 49 of 53"; with the flags removed by hand (not committed) test kid P8 sees both under "Artystyczny" with the exam tag.
2. [x] **K6 (Sonnet) Technikum Przemysłu Spożywczego nr 22 im. św. M. M. Kolbe (ZSPS), Kraków** (technika order 26; the only food
   technikum in Kraków, needed by task 3). Same steps as K4: waiting school, address, 2026/27 professions (e.g. technik technologii
   żywności, technik żywienia i usług gastronomicznych: only those the page lists) and thresholds only from an official page or
   otouczelnie (otouczelnie.pl/artykul/3007/Technika-w-Krakowie/1736/Technikum-Przemyslu-Spozywczego-nr-22-…-w-ZSPS; school domain
   hint zsps.krakow.pl, seen in search), `www` only if the page opens and names the school, `kompasId` in `krakow/ranking.json`,
   `fields`, no `cards` yet (task 3). Unconfirmed class facts stay "check".
   Files: `krakow/schools.json`, `krakow/ranking.json`, `sources.json`. Check: three tests pass; ranking 50 of 54 (51 of 55 with task 5).
3. [x] **W3L1 + W3L2 (Opus) Direction "Rolnictwo, żywność i przyroda stosowana" and its classes.** Goal: one direction with card text,
   `field`, `afterSchool`, `studiaCards` (Studia `zywienie`, `weterynaria`, `geografia` where it fits), `worlds`, 3 tap cards (plants
   and animals, cooking and food, outdoor work) and one strength where it fits; set `cards` on the classes that fit: Tychy technik
   architektury krajobrazu i arborystyki, K6 classes, every "technik żywienia i usług gastronomicznych" class (second card, after
   `turystyka`); no class loses its old card. Test kid P16 (food/plants, either area) has it in the top 3; P1–P15 keep their north
   (list them in the commit); CD rule tests still pass. If fewer than 3 classes fit after task 2, still add the direction and say the
   radar item count in the release note (the field it maps to may already be at level 4).
   Files: `liceum/data/opportunities.json`, `profiles.json`, `questions.json`, school files (`cards` only), `tests/liceum.mjs`,
   `tools/questions_audit.py`. Check: three tests pass; `coverage_radar.py` run and pasted (rule 5).
4. [ ] **L1-11 (Sonnet) → moved to v2.14 (26 Nov: no school site could be confirmed) School links, batch 11 (5 schools), and the Tychy informator.** Goal: `www` for Technikum nr 6 Tychy (`ty-t6`;
   lead from 25 Nov: otouczelnie gives zs4.oswiata.tychy.pl, confirm on the page), `tm16` (hint zsm2krakow.pl), `lo31`, `lo15`, `lo12`;
   same rule as before (page opens and names the school, or `krk-siec-szkol` / BIP shows it); skip and list the rest.
   Tychy informator: **umtychy.pl/media/get/10016731 is the 2023/24 informator** (read on 25 Nov), so it cannot replace
   `ty-informator-2025`; look only for a 2026/27 one on oswiata.tychy.pl / umtychy.pl; otherwise keep the old one and say so.
   Files: `krakow/schools.json`, `tychy/schools.json`, `sources.json`. Check: syntax test; "strona szkoły" opens in a new tab on two cards;
   `python3 kompas/tools/old_sources.py` (Liceum line gone or explained).
5. [ ] **K5 (Sonnet) → moved to v2.14 (26 Nov: year of the thresholds not confirmed) Technikum Poligraficzno-Medialne nr 20 im. Z. Klemensiewicza, Kraków** (technika order 8, highest-ranked public
   Kraków technikum missing). Same steps as K6; source otouczelnie.pl/artykul/3007/Technika-w-Krakowie/1443/…; `cards` media /
   informatyka. **Skip if the night runs short** (moves to v2.14, say so).
   Files: `krakow/schools.json`, `krakow/ranking.json`, `sources.json`. Check: three tests pass; ranking count +1.
6. [x] **R2.13 (Opus) Review and release v2.13.0.** Review the Sonnet commits (sources open and say what the data says, no guessed
   threshold, no threshold next to `entry`, areas not mixed, new schools hidden while waiting); click-through at 375 and 1280 px in
   three looks with P8 (arts, Kraków) and P16, compass and map first; set 2.13.0 in the four places and `dataVersion`; radar re-run in
   "Coverage waves"; update "Database status" below; short "Kompas Liceum v2.13.0" in the spec doc; push; then check that the
   "Geocode schools" Action filled the new points and Kraków travel times (say which are still waiting).

**Result 2.13.0 (26 Nov 2026).**
- A2: PLSP im. J. Kluzy (`plsp`, ul. Mlaskotów 6; classes 1G projektowanie graficzne, 1P projektowanie przestrzeni) and POSM II st.
  im. F. Chopina (`posm2`, ul. Basztowa 6; 1M, 4 years with matura: instrumentalistyka, jazz, rytmika, wokalistyka), both with `entry`
  (plastyczny / muzyczny) and no threshold; sources: the gov.pl regulamin, 2026/27 exam schedule, rekrutacja and exam rules pages
  (all opened). OSM II st. (order 19) skipped: no official page names a separate school. Test change: a school where every class has
  `entry` needs no points range (and must not have one).
- K6: Technikum Przemysłu Spożywczego nr 22 (`tps22`, ul. Macieja Miechowity 6): 5 classes 2026/27 (1TA żywienie 65.9, 1TB kelner
  79.05, 1TC technologia żywności 52.7, 1TA-i 60.25, 1TB-i 59.1, integracyjne), from the otouczelnie progi tab whose active year is
  2026/2027. Postcode from the school's own PDF (31-469; otouczelnie says 31-475). No `www` (site not opened).
- W3L1 + W3L2: direction `rolnictwo` "Rolnictwo, żywność i przyroda stosowana" (BIO, profile przyrodniczy, world natura, studiaCards
  zywienie, weterynaria, geografia), tap cards r1–r3. 5 classes: Tychy T4 1A, T6 1Ż (live) and tps22 1TC, 1TA, 1TA-i (waiting).
  Test kid P16 (Tychy) → N przyrodniczy, rolnictwo 1st; P1–P15 keep their north. Test change: a direction's Kraków class may sit in a
  waiting school, but every direction needs a live class somewhere.
- **Skipped: L1-11 and K5** → v2.14 (leads written there). Web pages opened only when the URL came from a web search in the same run;
  otouczelnie rate-limited most tab pages; no school website could be confirmed, and K5's class page did not say which year its
  thresholds are for (rule: never guess a threshold).
- Review: three tests + snapshot green; headless Chromium with P8 (Kraków, arts) and P16 (Tychy) at 375 and 1280 px in three looks
  (kompas, profil, szkoły with map, światy, lista, rodzic): nothing wider than the screen, no script errors (map tiles blocked in the
  check). Waiting schools stay hidden; with the flags removed in the browser only (not committed) P8 sees PLSP and POSM under
  "Artystyczny" with the exam tag, also on the parent page. Shared code unchanged since the 2.12 export check.

| | nauki ścisłe/IT | języki | ekonomia i biznes | socjologia i psychologia | prawo i media | sztuka | sport | opieka i zdrowie | praca rękami | ogólne | razem |
|---|---|---|---|---|---|---|---|---|---|---|---|
| światy | 2 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 9 |
| czynności (wszystkie) | 13 | 4 | 8 | 4 | 7 | 6 | 6 | 4 | 11 | 3 | 66 |
| kierunki | 9 | 2 | 2 | 1 | 3 | 1 | 2 | 1 | 2 | 0 | 23 |

czynności na świat: tech 7, natura 10, ludzie 4, jezyki 6, biznes 6, budowa 6, sport 6, spoleczenstwo 7, sztuka 5
(Audit field codes: rolnictwo counts as nauki ścisłe/IT like the other nature directions; r1, r3 praca rękami, r2 nauki ścisłe.)

**Database status (26 Nov 2026, after 2.13.0).** Run: three tests, `coverage_radar.py`, `old_sources.py`, a count over `schools.json`;
"known" as below (otouczelnie 2026 lists). Counts include the 3 waiting Kraków schools.

| Area | Schools in DB / known | Public missing (next in order) | Missing `www` | Classes "check" | No threshold | No `scored` | No `extended` | Old sources (> 12 months) |
|---|---|---|---|---|---|---|---|---|
| Kraków | 54 / 90 (3 waiting: plsp, posm2, tps22) | 10: TPM 20 (→ K5, v2.14), PGNiG 9, TEH 5, TG 11, TIŚ 13, TGH 10, TO 18, T 2, TEE 23; OSM II st. 19 (no official page) | 32 (`tm16`, `lo31`, `lo15`, `lo12`, `tps22` → L1-11; then `tl14`, `tee7`, `lo41`, `lo27`, `lo43` → L1-12) | 143 of 254 | 38 (+3 exam classes, no threshold by design) | 104 | 5 (3 are exam classes) | 0 |
| Tychy | 10 / 13 | 0 | 1 (`ty-t6` → L1-11) | 42 of 42 | 26 (+16 from licea-progi.pl to confirm) | 33 | 6 | 1 (`ty-informator-2025`, no 2026/27 informator found) |
| GZM other towns | 5 / 197 | PLSP Katowice, POSM II st. Katowice, LSP Gliwice → A3 (v2.14); the rest after v3.0 | 0 | 36 of 36 | 13 | 27 | 1 | 0 |

Radar (Liceum): every field at level 3 or more; moved: Sztuka i design 4 → 7 items, Turystyka i usługi 10 → 14, Przyroda i
środowisko 52 → 53 (levels unchanged; the waiting schools count). The Geocode Action should clear the 3 waiting schools after the push.

**Database status (25 Nov 2026, evening, before 2.13).** No data change since 2.12.0. Run: the three tests (green), `coverage_radar.py`,
`old_sources.py`, a count over `schools.json`; "known" = otouczelnie 2026 lists in `krakow/ranking.json` (64 licea, 26 technika) and
`gzm/ranking.json` (114 licea, 96 technika), incl. private, sports and music schools.

| Area | Schools in DB / known | Public missing (next in order) | Missing `www` | Classes "check" | No threshold | No `scored` | No `extended` | Old sources (> 12 months) |
|---|---|---|---|---|---|---|---|---|
| Kraków | 51 / 90 | 13: PLSP 34, POSM 36 (→ A2), OSM II st. 19 (if a page exists); 10 technika: TPM 20 (→ K5), TPS 22 (→ K6), PGNiG 9, TEH 5, TG 11, TIŚ 13, TGH 10, TO 18, T 2, TEE 23 | 31 (`tm16`, `lo31`, `lo15`, `lo12` → L1-11; then `tl14`, `tee7`, `lo41`, `lo27`, `lo43` → L1-12) | 143 of 246 | 38 | 96 | 2 | 0 |
| Tychy | 10 / 13 | 0 | 1 (`ty-t6` → L1-11) | 42 of 42 | 26 (+16 from licea-progi.pl to confirm) | 33 | 6 | 1 (`ty-informator-2025`) |
| GZM other towns | 5 / 197 | PLSP Katowice (licea 39), POSM II st. Katowice, LSP Gliwice (87) → A3 (v2.14); the rest after v3.0 | 0 | 36 of 36 | 13 | 27 | 1 | 0 |

All 66 schools have an address, a map point and `geoChecked`; 0 waiting. Radar (Liceum): every field at level 3 or more (Sztuka,
Budownictwo, Bezpieczeństwo, Turystyka at 3). Stale Studia sources (6) belong to Part 3.

**News found while planning (25 Nov 2026, evening).**
- 2027/28 recruitment: still no Małopolska or Śląskie act; the newest Kraków act is zarządzenie 10/26 MKO for 2026/27
  (kuratorium.krakow.pl/wp-content/uploads/2026/01/zarzadzenie-10_26-mko-rekrutacja-2026-2027.pdf). Keep `recruitmentWindow`; expect January 2027.
- Kraków new liceum: no council resolution found in a BIP search; nothing to enter.
- Tychy: no 2027/28 page. The lead `umtychy.pl/media/get/10016731` is the city's informator for **2023/24** (opened tonight), not 2026/27; dropped.
- PLSP Kluzy: 2026/27 exam schedule page opened (exam 25–26 May 2026, results 29 May); no 2027/28 dates yet (expected spring 2027).
- New Kraków lead for wave 3: Technikum Przemysłu Spożywczego nr 22 (ZSPS) has an otouczelnie page and a school site (zsps.krakow.pl,
  statute dated 16 Apr 2026) → K6.

## Minor v2.12 (planned 2026-11-22, re-planned 2026-11-24, released 2026-11-25 as 2.12.0)

**Why a re-plan, not v2.13.** `appVersion` is still 2.11.0 and no Liceum commit has landed since the v2.12 plan of 22 Nov (no Liceum
commit on 23 or 24 Nov; the reason is not in the repo; 24 Nov went to Studia v3.1–v3.4, Ukrainian). So v2.12 was never released and no new plan is stacked.
The 22 Nov plan (6 tasks, three of them Opus with new structure) is trimmed so one midnight session can finish it:
- **A3** (art and music schools in Katowice and Gliwice) moves to **v2.13** (it needs A1 anyway and adds a second area's sources);
  the Gliwice Liceum Sztuk Plastycznych still has no official page in the 24 Nov search (only other towns' gov.pl/web/plastyk… pages).
- **L1-11** is cut to 5 links (was 10); the other 5 move to L1-12.
- **CD3** stays folded into W2L1 and R2.12, as planned.
- **New order: W2L1 first.** It closes the last two radar holes (Bezpieczeństwo 1, Turystyka 1) and does not need A1; if the night
  runs short, the release can go out with W2L1 + L1-11 and A1/A2 move to v2.13 (say so in the release note).
- R2.12 gets one small extra (see task 5): the Studia Ukrainian work changed shared code Liceum uses (`core/export.js`,
  `core/scoring.js`, new `core/i18n.js` loaded in `liceum/app.js`); tests are green, but no Liceum click-through has been done since.

K1-7 (Kraków class check) stays parked (many school pages; night runs could not open them). G3 and new GZM towns stay after v3.0.
The v3.0 plan is agreed; its open question (Q1 item 5, extra situations) is not touched. One commit per task (rule 8).
Order: 1 → 2 → 3 → 4 → 5 (3 needs 2; 5 needs all that landed).

1. [x] **W2L1 (Opus) Directions "Mundurowe i bezpieczeństwo" and "Turystyka, hotelarstwo i gastronomia" (+ CD3 tests).**
   Goal: two directions with card text, `field` (SEC / TUR), `afterSchool`, `studiaCards` (Studia Bezpieczeństwo, Turystyka cards),
   `worlds`, 3 activity cards each and one strength where it fits; set `cards` on the classes already in the data (9 uniformed classes
   incl. XXV LO, technik hotelarstwa, organizacji turystyki, żywienia i usług gastronomicznych, turystyczne classes; also the tm16
   organizacji turystyki class). Tone: no recruiting, only what the class is. No class loses its old card unless it was wrong (say which).
   Test kids P14 (uniformed, Kraków) and P15 (tourism/gastronomy, Tychy) have their direction in the top 3; P1–P13 keep their north
   (list them in the commit); the CD rule tests (2+ tap cards and a strength per direction; no profile north for more than a third of
   the kids) still pass.
   Files: `liceum/data/opportunities.json`, `profiles.json`, `questions.json`, school files (`cards` only), `tests/liceum.mjs`,
   `tools/questions_audit.py` (field list). Check: three tests pass; `python3 kompas/tools/coverage_radar.py` shows Bezpieczeństwo
   and Turystyka at level 3 or more in Liceum.
2. [x] **A1 (Opus) Schools with an entrance exam.** Goal: a class may have `entry: {kind: "plastyczny" | "muzyczny", note, sourceId}`
   instead of a threshold; the class card shows the tag "egzamin wstępny / przesłuchanie w szkole" (like the bilingual test tag),
   chances say "do sprawdzenia w szkole", never a number or a points gap; such classes count for the "Artystyczny" profile
   (`cards` → arts directions). Old saved files still load. No change to the points formula (only skip the threshold).
   Files: `liceum/app.js`, `liceum/points.js` (skip only), `tests/liceum.mjs`, `tests/syntax.mjs` (`entry.kind` in the list,
   `entry.sourceId` exists in `sources.json`, no `threshold` next to `entry`).
   Check: three tests pass; a temporary test class with `entry` (not committed) shows the tag and no points gap at 375 and 1280 px.
3. [ ] **A2 (Sonnet) → moved to v2.13 (25 Nov: pages could not be opened) Art liceum and music schools, Kraków.** Goal: add as waiting schools (`geoPending`, `geoPendingSince` = today)
   the state schools missing from `krakow/ranking.json`: Państwowe Liceum Sztuk Plastycznych im. J. Kluzy (licea order 34,
   gov.pl/web/plastykkrakow: "Szczegółowy harmonogram egzaminów … 2026/2027", "Regulamin przyjmowania kandydatów") and POSM II st.
   im. F. Chopina (order 36, gov.pl/web/posmkrakow: "Rekrutacja kandydatów na rok szkolny 2026/2027"; both pages still listed on
   24 Nov). Ogólnokształcąca Szkoła Muzyczna II st. (order 19) only if an official page names it (none found on 24 Nov; else skip
   and say so). Per school: full name, address, `www` (the gov.pl page), classes with `entry` (kind, a one-line note on what the exam
   is, from the school's rules), `cards` to the arts directions (plastyka / muzyka), `fields` ART, `kompasId` in `krakow/ranking.json`.
   Exam dates for 2027 only if published (expected spring 2027; otherwise none). No threshold. Facts not on the page = `"status": "check"`.
   Files: `krakow/schools.json`, `krakow/ranking.json`, `sources.json`. Check: three tests pass; ranking test "Kompas schools with a
   place: 49 of 53" (or 50 of 54 with OSM); with the flags removed by hand (not committed) test kid P8 sees them under "Artystyczny".
4. [ ] **L1-11 (Sonnet) → moved to v2.13 (25 Nov: pages could not be opened) School links, batch 11 (5 schools), and the Tychy informator.** Goal: `www` for up to 5 schools in this order:
   Technikum nr 6 Tychy (`ty-t6`), Technikum Mechaniczne nr 16 (`tm16`, hint zsm2krakow.pl), XXXI LO (`lo31`), XV LO (`lo15`),
   XII LO (`lo12`). Set `www` only after the page opens and names the school, or the city list `krk-siec-szkol` / BIP shows it;
   skip and list the rest. Also (D9 follow-up): replace `ty-informator-2025` (asOf 2025-05, 18 months, the one stale Liceum source)
   with the city's 2026/27 informator if an official umtychy.pl / oswiata.tychy.pl page has it (open umtychy.pl/media/get/10016731,
   which still comes up in the 24 Nov search); otherwise keep it and say so.
   Files: `krakow/schools.json`, `tychy/schools.json`, `sources.json`. Check: syntax test; "strona szkoły" opens in a new tab on two
   cards; `python3 kompas/tools/old_sources.py` (Liceum line gone or explained).
5. [x] **R2.12 (Opus) Review and release v2.12.0.** Review the Sonnet commits (sources open and say what the data says, no guessed
   thresholds and no threshold next to `entry`, areas not mixed, new schools hidden while waiting); run `tools/questions_audit.py`
   and paste the table under "Result 2.12.0" (rest of CD3); click-through at 375 and 1280 px in three looks with P8 (Kraków, arts),
   P14 and P15, compass and map first. **Extra (shared code):** in the same click-through, save the file from Liceum, reload it, and
   check the export text is Polish and complete (no raw i18n keys like `export.…`) after the Studia changes to `core/export.js` and
   `core/i18n.js`; fix in a 2.12.x commit if not. Set 2.12.0 in the four places and `dataVersion`; radar re-run pasted in "Coverage
   waves" (rule 5); update "Database status" below; short "Kompas Liceum v2.12.0" in the spec doc; push; then check that the
   "Geocode schools" Action filled the new points and Kraków travel times (say which are still waiting).

**Result 2.12.0 (25 Nov 2026).**
- W2L1: directions `mundurowe` ("Mundurowe i bezpieczeństwo", SEC, profile Sport, studiaCards sluzby + obronnosc) and `turystyka`
  ("Turystyka, hotelarstwo i gastronomia", TUR, profile Językowy, studiaCards turystyka + zywienie); 3 tap cards each (u1–u3 in world
  "Sport, ruch i służby", g1–g3 in "Języki, podróże i goście"). 22 directions, 63 tap cards. Profiles renamed "Sport, ruch i służby"
  and "Językowy: świat i turystyka". 18 classes linked (new card first, no old card removed): mundurowe 9 (XVI LO 1D 1F, XXV LO 1A–1F,
  Tychy IV LO 1P), turystyka 9 (XI LO 1B, XVI LO 1E, XXX LO 1G, tm16 1TT, teh4 1c, Tychy III LO 1T, T2 1T, T6 1T, T6 1Ż).
  Test kids P14 (uniformed, Kraków) → N Sport, mundurowe 1st; P15 (tourism, Tychy) → N Językowy, turystyka 1st; P1–P13 keep their north.
- A1: `entry {kind, note, sourceId}` on a class: tag "egzamin wstępny / przesłuchanie w szkole", chance "do sprawdzenia w szkole"
  (pill "w szkole"), never a number or gap; left out of the points shortlist; syntax and liceum tests. No real class has it yet (A2).
- **Skipped: A2 and L1-11.** The night run could not open any web page (fetch permission not answered, unattended run), and the rule is
  no school, link or source without an opened page. Both move to v2.13 unchanged; L1-11 note from the attempt: otouczelnie gives
  `https://www.zs4.oswiata.tychy.pl/` for Technikum nr 6 Tychy (to confirm on the page itself). `ty-informator-2025` still the one stale Liceum source.
- CD3 (folded in): audit below; CD rule tests green with 15 test kids (no profile north for more than 5).
- Review: three tests + snapshot green; headless Chromium click-through with P8, P14, P15 at 375 and 1280 px in three looks (kompas,
  profil, szkoły with map, światy, lista, rodzic): nothing wider than the screen, no script errors (only the known 404s for
  `travel.json` of towns without travel times, and map tiles blocked in the check). Temporary arts class with `entry` (not committed)
  shows the tag for P8 in every look. Export saved, text Polish and complete (no raw i18n keys), file loads back to the compass.

| | nauki ścisłe/IT | języki | ekonomia i biznes | socjologia i psychologia | prawo i media | sztuka | sport | opieka i zdrowie | praca rękami | ogólne | razem |
|---|---|---|---|---|---|---|---|---|---|---|---|
| światy | 2 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 9 |
| czynności (wszystkie) | 12 | 4 | 8 | 4 | 7 | 6 | 6 | 4 | 9 | 3 | 63 |
| czynności: wspólny rdzeń | 2 | 0 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 3 | 10 |
| sytuacje | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 |
| mocne strony | 1 | 1 | 2 | 2 | 0 | 2 | 1 | 0 | 1 | 9 | 19 |
| kierunki | 8 | 2 | 2 | 1 | 3 | 1 | 2 | 1 | 2 | 0 | 22 |

czynności na świat: tech 7, natura 7, ludzie 4, jezyki 6, biznes 6, budowa 6, sport 6, spoleczenstwo 7, sztuka 5
(Audit field codes: mundurowe and u1–u3 count as sport, turystyka and g1 as języki, g2 praca rękami, g3 biznes.)

**Database status (25 Nov 2026, after 2.12.0).** Same "known" totals as below. Run: three tests, `coverage_radar.py`, `old_sources.py`, count over `schools.json`.

| Area | Schools in DB / known | Public missing (next in order) | Missing `www` | Classes "check" | No threshold | No `scored` | No `extended` | Old sources (> 12 months) |
|---|---|---|---|---|---|---|---|---|
| Kraków | 51 / 90 | 13: PLSP 34, POSM 36 (→ A2, v2.13; OSM II st. 19 if a page exists) + 10 technika (TPM 20 → K5 in v2.13, …) | 31 (`tm16`, `lo31`, `lo15`, `lo12` → L1-11 in v2.13) | 143 of 246 | 38 | 96 | 2 | 0 |
| Tychy | 10 / 13 | 0 | 1 (`ty-t6` → L1-11) | 42 of 42 | 26 (+16 from licea-progi.pl to confirm) | 33 | 6 | 1 (`ty-informator-2025`) |
| GZM other towns | 5 / 197 | PLSP Katowice, POSM II st. Katowice, LSP Gliwice → A3 (v2.13); the rest after v3.0 | 0 | 36 of 36 | 13 | 27 | 1 | 0 |

No data counts changed (only `cards` on 18 classes); 0 waiting schools. Radar (Liceum): every field at level 3 or more for the first time.

**News found while planning (24 Nov 2026; nothing new since 22 Nov).**
- 2027/28 recruitment: no Małopolska or Śląskie act yet; the newest Kraków act is still zarządzenie 10/26 MKO for 2026/27
  (kuratorium.krakow.pl/wp-content/uploads/2026/01/zarzadzenie-10_26-mko-rekrutacja-2026-2027.pdf). Keep `recruitmentWindow`;
  expect the 2027/28 acts in January 2027.
- Kraków new liceum: no council resolution found in the BIP search; nothing newer than Radio Kraków (17 Aug 2026).
- Tychy: no 2027/28 recruitment page; same two documents as on 22 Nov (umtychy.pl/media/get/10016731; tychy.esesja.pl KOKiS,
  August 2026) → open them in L1-11. No official 2026/27 Tychy thresholds (the 16 licea-progi.pl ones stay "check").
- Art and music schools: PLSP Kluzy (gov.pl/web/plastykkrakow, 2026/27 exam schedule) and POSM II st. Chopina (gov.pl/web/posmkrakow,
  "Rekrutacja kandydatów na rok szkolny 2026/2027", open day 7 Mar 2026) still online. No 2027/28 exam dates yet (expected spring 2027).
- Rough edge from 22 Nov (`krakow/travel.json` `asOf` = timetable day 2026-11-24): today, so no longer in the future; the rename to
  `serviceDay` can wait for a tidy-up.

**Database status (24 Nov 2026, before 2.12).** No Liceum data change since 2.11.0. Run on 24 Nov: the three tests (green),
`coverage_radar.py`, `old_sources.py`, and a count over `schools.json`. "Known" = otouczelnie 2026 lists in `krakow/ranking.json`
(64 licea, 26 technika) and `gzm/ranking.json` (114 licea, 96 technika), incl. private, sports and music schools.

| Area | Schools in DB / known | Public missing (next in order) | Missing `www` | Classes "check" | No threshold | No `scored` | No `extended` | Old sources (> 12 months) |
|---|---|---|---|---|---|---|---|---|
| Kraków | 51 / 90 | 13: 3 state art/music (PLSP 34, POSM 36 → A2; OSM II st. 19 if a page exists) + 10 technika (TPM 20 → K5 in v2.13, PGNiG, TEH 5, TG 11, TIŚ 13, TGH 10, TO 18, T 2, TEE 23, TPS 22) | 31 (`tm16`, `lo31`, `lo15`, `lo12` → L1-11; then `tl14`, `tee7`, `lo41`, `lo27`, `lo43` → L1-12) | 143 of 246 | 38 | 96 | 2 | 0 |
| Tychy | 10 / 13 | 0 | 1 (`ty-t6` → L1-11) | 42 of 42 | 26 (+16 from licea-progi.pl to confirm) | 33 | 6 | 1 (`ty-informator-2025` → L1-11) |
| GZM other towns | 5 / 197 | PLSP Katowice, POSM II st. Katowice, LSP Gliwice → A3 (moved to v2.13); the rest G3 and new towns after v3.0 | 0 | 36 of 36 | 13 | 27 | 1 | 0 |

All 66 schools have an address, a map point and `geoChecked`; 0 waiting. Radar (Liceum) below level 3: Bezpieczeństwo i
obronność (1), Turystyka i usługi (1) → W2L1 tonight. Stale Studia sources (6) belong to Part 3.

## Minor v2.11 (planned 2026-11-21, released 2026-11-22 as 2.11.0)

Current `appVersion` 2.10.0 at planning time; v2.10 is released (pushed 21 Nov as 2.10.0), so nothing is waiting and no plan is stacked.
Tonight follows the roadmap: **Wave 1b** (two new directions for the big technikum groups) fits one night, so it goes in whole,
plus two database tasks that feed it: the one missing public Kraków *mechanical* technikum, and the L1 links batch.
K1-7 (Kraków class check) stays open for a later night: it needs many pages opened, and the last two night runs could not open them.
New GZM schools (G3) and new towns stay after v3.0 (roadmap "Out of scope"). One commit per task (rule 8). Order: 1 → 2 → 3 → 4 → 5 → 6
(task 3 needs 1 and 2; task 5 needs 1 and 3).

1. [x] **W1L1 (Opus) Directions "Mechanika, pojazdy i produkcja" and "Transport i logistyka".** Goal: two new directions with own card
   text, `field` (ENG / ECO as the radar codes say), `afterSchool`, `studiaCards` (Studia wave 1 card "Mechanika, materiały i produkcja";
   logistics card), `worlds`; 3 activity cards each (e.g. take a machine apart and put it back; plan the route of a delivery) and one
   strength where it fits. Old saved files still load. Task text as in "v2.11 – Wave 1b" below.
   Files: `liceum/data/opportunities.json`, `profiles.json`, `questions.json`, `tests/liceum.mjs`.
   Check: three tests pass; a new test kid P12 (mechanical) has "Mechanika, pojazdy i produkcja" in N/NNE/NNW, P13 (logistics) has
   "Transport i logistyka" in the top 3; P1–P11 keep their north profile (list them in the commit message).
2. [x] **K4 (Sonnet) Technikum Mechaniczne nr 16 w ZSM nr 2, Kraków.** Goal: add the school as a waiting school (`geoPending`,
   `geoPendingSince` = today): address, professions for 2026/27 (watch for the 2026 profession names in "News found while planning",
   v2.8), all classes `"status": "check"` unless an official page confirms them, `kompasId` in `krakow/ranking.json` (technika order 18).
   Sources: otouczelnie school page (found 21 Nov: otouczelnie.pl/artykul/3007/Technika-w-Krakowie/1447/…) and the school or city page.
   No threshold unless an official page shows one. If no page can be opened, skip the task and say so (do not add a school without a source).
   Files: `krakow/schools.json`, `krakow/ranking.json`, `sources.json`.
   Check: three tests pass; ranking test shows "Kompas schools with a place: 47 of 51"; the school is hidden in `?test` until the "Geocode schools" Action runs.
3. [x] **W1L2 (Sonnet) Remap classes to the two new directions.** Goal: set `cards` on every technikum (and any liceum class) that fits:
   mechanik, mechatronik, pojazdów samochodowych, awionik, technologii drewna → mechanika; logistyk, spedytor, eksploatacji portów i
   terminali, transportu kolejowego → transport. Kraków (incl. K4), Tychy, Katowice, Gliwice, Sosnowiec; no class loses its old card
   unless it was wrong (say which in the commit message). Do not touch `status`, thresholds or `scored`.
   Files: all `liceum/data/db/pl/*/schools.json`. Check: three tests pass; `python3 kompas/tools/coverage_radar.py` shows both new
   fields at level 3 or more in Liceum; area check still "P7 classes outside the area: 0".
4. [x] **L1-10 (Sonnet) School links, batch 10.** Goal: `www` for up to 10 schools without one, in ranking order: II LO (`lo2`, hint
   sobieski.krakow.pl), VIII LO (`lo8`, hint viii-lo.krakow.pl), IV LO (`lo4`), XLII LO (`lo42`), XI LO (`lo11`, hint xilo.krakow.pl),
   IX LO (`lo9`), XX LO (`lo20`, xxlo-krakow.edu.pl from MCOO), XVII LO (`lo17`, hint liceum.zso7.pl), XXV LO (`lo25`, hint xxvlo.pl),
   Technikum nr 6 Tychy (`ty-t6`). Hints are from search results only: set `www` only after the page opens and names the school, or the
   city's list `krk-siec-szkol` / BIP shows it. Skip and list the rest.
   Files: `krakow/schools.json`, `tychy/schools.json`. Check: syntax test; "strona szkoły" opens in a new tab on two cards.
5. [x] **CD2 (Opus) Discovery check for wave 1b.** Same as CD1: each new direction has 2+ activity cards and a strength pointing to it,
   its test kid has it in the top 3, no direction is north for most test kids; run `tools/questions_audit.py` (add the new directions to
   its field list if needed) and paste the table under "v2.11" below. Files: `tests/liceum.mjs`, `tools/questions_audit.py`, `BACKLOG.md`.
   Check: three tests pass.
6. [x] **R2.11 (Opus) Review and release v2.11.0.** Review the Sonnet commits (sources open and say what the data says, no guessed
   thresholds, areas not mixed, K4 hidden while waiting), click-through at 375 and 1280 px in three looks with P12 (Kraków) and P7
   (Tychy), compass and map first; set 2.11.0 in the four places and `dataVersion`; radar re-run pasted in "Coverage waves" (rule 5);
   update the "Database status" table below; short "Kompas Liceum v2.11.0" in the spec doc; push; then check the "Geocode schools"
   Action filled K4's point and Kraków travel times (say if not).

**Result 2.11.0 (22 Nov 2026).**
- W1L1: directions `mechanika` ("Mechanika, pojazdy i produkcja", ENG) and `transport` ("Transport i logistyka", ECO), 3 tap cards each
  (k1–k3 in world "Budowanie, maszyny i pojazdy", t1–t3 in "Biznes, handel i logistyka"); profile Inżynierski now "budowa i maszyny",
  Ekonomiczny "biznes i logistyka". 20 directions, 57 tap cards. Test kids P12 (mechanical, Kraków) → N Inżynierski, mechanika 1st;
  P13 (logistics, Tychy) → N Ekonomiczny, transport 1st. P1–P11 keep their north.
- K4: Technikum Mechaniczne nr 16 (`tm16`, ZSM nr 2) added as a waiting school, 4 classes with 2026/27 thresholds from otouczelnie:
  pojazdów samochodowych 72.2, usług fryzjerskich 58.5, logistyk 75.85, organizacji turystyki 68.15. No mechanik/mechatronik class
  there in 2026/27 (surprise). `www` not set (zsm2krakow.pl could not be opened). Ranking: 47 of 51 linked.
- W1L2: 15 classes remapped: mechanika 10 (Kraków 8, Tychy 2), transport 4 (Kraków 2, Tychy 2), plus tm16. No card removed;
  robotyk keeps elektronika first. No class in the data for railway/road transport or spedytor.
- L1-10: `www` for 9 Kraków licea (II, IV, VIII, IX, XI, XVII, XX, XXV, XLII). Technikum nr 6 Tychy skipped (page blocked) → L1-11.
- CD2: audit table below; new test: no profile is North for more than a third of the 13 test kids (ścisły 3, inżynierski 2, humanistyczny 2).
- Radar (Liceum): Inżynieria 54 → 55, Ekonomia 56 → 58, Turystyka 8 → 10 items (tm16); levels unchanged. Below 3: Bezpieczeństwo (1),
  Turystyka (1) → wave 2 (v2.12).
- Review: three tests green; headless click-through (Chromium) with P12 and P13 at 375 and 1280 px in the three looks, compass, profile,
  schools/map, worlds and list: no page wider than the screen, no script errors. The map tiles were not loaded (no network in the check).

| | nauki ścisłe/IT | języki | ekonomia i biznes | socjologia i psychologia | prawo i media | sztuka | sport | opieka i zdrowie | praca rękami | ogólne | razem |
|---|---|---|---|---|---|---|---|---|---|---|---|
| światy | 2 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 9 |
| czynności (wszystkie) | 12 | 3 | 7 | 4 | 7 | 6 | 3 | 4 | 8 | 3 | 57 |
| czynności: wspólny rdzeń | 2 | 0 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 3 | 10 |
| sytuacje | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 |
| mocne strony | 1 | 1 | 2 | 2 | 0 | 2 | 1 | 0 | 1 | 9 | 19 |
| kierunki | 8 | 1 | 2 | 1 | 3 | 1 | 1 | 1 | 2 | 0 | 20 |

czynności na świat: tech 7, natura 7, ludzie 4, jezyki 3, biznes 6, budowa 6, sport 3, spoleczenstwo 7, sztuka 5

**Moved forward to the next night:** L1-11 (Technikum nr 6 Tychy `ty-t6` and Technikum Mechaniczne nr 16 `tm16` links, then the next
Kraków schools without `www` in ranking order); K1-7 (Kraków class check) still open. Next minor: v2.12 (Wave 2) from "v3.0 tasks".

**News found while planning (21 Nov 2026).**
- 2027/28 recruitment: still no Małopolska or Śląskie act; the newest is still zarządzenie 10/26 MKO for 2026/27 (kuratorium.krakow.pl,
  January 2026). Expect the 2027/28 acts in January 2027. Keep `recruitmentWindow`.
- Kraków new liceum: nothing newer than Radio Kraków (17 Aug 2026). Tychy: no 2027/28 recruitment page and no 2026/27 informator found
  (keep `ty-informator-2025`, the one stale Liceum source).
- For wave 2 (A2, v2.12): Państwowe Liceum Sztuk Plastycznych im. J. Kluzy (gov.pl/web/plastykkrakow, exam schedule page for 2026/27)
  and POSM II st. im. F. Chopina (gov.pl/web/posmkrakow, "Rekrutacja kandydatów na rok szkolny 2026/2027") have official pages.

**Database status (22 Nov 2026, after 2.11.0).** Known total as in the v2.9 table (otouczelnie 2026 lists,
`krakow/ranking.json`, `gzm/ranking.json`). Run: the three tests, `coverage_radar.py`, `old_sources.py`, and a count over `schools.json`.

| Area | Schools in DB / known | Public missing | Missing `www` | Classes "check" | No threshold | No `scored` | No `extended` | Old sources (> 12 months) |
|---|---|---|---|---|---|---|---|---|
| Kraków | 51 / 90 | 10 technika (TPM 20, PGNiG, TEH 5, TG 11, TIŚ 13, TGH 10, TO 18, T 2, TEE 23, TPS 22) + 3 state art/music schools (A2, v2.12) | 31 | 143 of 246 | 38 | 96 | 2 | 0 |
| Tychy | 10 / 13 | 0 | 1 (`ty-t6`) | 42 of 42 | 26 (+16 from licea-progi.pl to confirm) | 33 | 6 | 1 (`ty-informator-2025`) |
| GZM other towns | 5 / 197 | 158 (G3 and new towns after v3.0) | 0 | 36 of 36 | 13 | 27 | 1 | 0 |

After the push the "Geocode schools" Action set `tm16`'s map point and Kraków travel times (commit 79d0d1c); 0 waiting. Radar (Liceum) below level 3: Bezpieczeństwo i obronność (1),
Turystyka i usługi (1) → wave 2 (v2.12). Studia stale sources (`uj-kampus`, `gus-2020`, `gus-2024`, `gus-sw-2024-25` …) belong to Part 3.

## Major v3.0 – plan (agreed 2026-11-21)

**Agreed with Szymon on 21 Nov 2026** (answers by tap). Nightly planners: take one minor per night from the table below, in order;
the usual release rules apply (one release at a time, Opus review at the end of each, three tests green, 375 and 1280 px in three looks).

**Goal.** v3.0 makes Kompas fair to every kind of kid: the questions are balanced (an arts world and profile, health, law vs media),
art and music schools are in the catalogue, sports classes have their own track, and points can be counted exactly. The app opens in
the calm look, with line drawings for the profiles, less typing and a one-page parent summary. The boys reacted most to the
**compass result** and the **schools map**: keep both at the centre, and test every change on those two screens.

**Szymon's answers.**
- Themes in: 1 sports classes + exact points, 5 fairer questions, 6 parent page, 8 tap exam %, plus **art schools** (his addition:
  art licea, music schools, and an arts world + profile leading to them).
- Look: **calm ("spokojny") becomes the default**; neon and pop stay as choices. No full redesign (theme 3 not picked).
- Illustrations: **line drawings, only a few**: one per profile (compass and profile screens), not for worlds.
- Kept: Ukrainian interface (not dropped; moves after v3.0, see below). **GoatCounter stays** on Kompas pages (rule 2 updated).
- Later (after v3.0): new areas (Kraków okolice towns, Chorzów, Tarnowskie Góry). Not picked: compass animation.

**Scope.** Arts world + 9th profile + arts directions; health direction apart from biology; law and media as two directions; worlds
evened out; art licea and music schools (Kraków and Tychy/GZM area towns already in the data) with entrance-exam info instead of a
threshold; calm look by default; exam % by taps; 9 profile drawings; one-page parent summary; sports track (fitness test) and exact
points option (after the 2027 rules are checked).

**Out of scope for v3.0.** New towns or areas; compass animation; full visual redesign; world illustrations; Ukrainian, English and
French interface (Ukrainian = v3.1, as I1/I2); G3 schools and new GZM towns (after v3.0). Data jobs K1, L1 continue as small extras
only when a night run can open the pages.

**Open questions (ask Szymon when convenient; do not block the plan).**
- Q1 item 5: add 2 situations (conflict in class, trip abroad)? Not answered; not in v3.0 unless he says yes.
- Arts as a 9th compass point changes the 8-wind compass: Q2 decides the layout (9 even points, or arts on the inner ring). Show
  Szymon a 375 px screenshot in the v2.10 release note.

**Q1a audit table (21 Nov 2026, `python3 kompas/tools/questions_audit.py`; restored here).**

| | nauki ścisłe/IT | języki | ekonomia i biznes | socjologia i psychologia | prawo i media | sztuka | sport | opieka i zdrowie | praca rękami | ogólne | razem |
|---|---|---|---|---|---|---|---|---|---|---|---|
| światy | 2 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 1 | 0 | 8 |
| czynności (wszystkie) | 12 | 3 | 4 | 4 | 3 | 1 | 3 | 2 | 5 | 3 | 40 |
| czynności: wspólny rdzeń | 2 | 0 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 3 | 10 |
| sytuacje | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 |
| mocne strony | 1 | 1 | 2 | 2 | 0 | 1 | 1 | 0 | 0 | 9 | 17 |
| kierunki | 7 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 0 | 14 |

Activities per world: tech 7, natura 5, ludzie 3, jezyki 3, biznes 3, budowa 3, sport 3, spoleczenstwo 3.

### v3.0 tasks (reordered 21 Nov 2026, 15:13: coverage waves first, UI/UX later)

**Szymon, 21 Nov 15:13: coverage of study directions is top priority; UI/UX and experience work waits.** The releases below keep the
task text agreed earlier but move it: questions and directions come first (waves 1–3, see "Coverage waves" at the top of this file),
then the sports track (v3.0), then the look and screens (v3.1–v3.3), then Ukrainian (v3.4). Old numbering v2.11–v2.15 no longer applies.
The 19 Nov table above (v2.10 = Ukrainian) is superseded as well.

**v2.10 – Wave 1a: fairer questions and the radar (night of 22 Nov)** — pushed 21 Nov 2026 as Liceum 2.10.0
0. [x] **CW1 (Sonnet) Coverage radar in the repo.** Goal: `kompas/tools/coverage_radar.py` (added 21 Nov) reads a `field` key from every
   Studia offer and card and every Liceum direction and class instead of its built-in id list; add `field` (one of the 17 field codes
   in the radar script) to all of them; test in `tests/syntax.mjs` that none is missing; paste the new table into "Coverage waves".
   Files: `studia/data/opportunities.json`, `studia/data/db/pl/krakow/offers.json`, `liceum/data/opportunities.json`, `tools/coverage_radar.py`,
   `tests/syntax.mjs`. Check: three tests pass; the script prints the same table as before.
1. [x] **Q2 (Opus) Arts world and profile.** Goal: a world "Sztuka i projektowanie" (5 activity cards: e.g. drawing, film/photo,
   music, design, stage), a 9th profile "Artystyczny" with directions (plastyka, film i media wizualne, muzyka, design i
   architektura wnętrz) and the strength "rysunek" linked to it; the compass shows 9 points (decide layout; still readable at 375 px).
   Old saved files still load (no arts answers = arts 0). Files: `liceum/data/questions.json`, `profiles.json`, `opportunities.json`,
   `core/scoring.js` only if needed, `liceum/app.js`, `liceum/liceum.css`, `tests/liceum.mjs`.
   Check: three tests pass; a new test kid P8 (arts) gets "Artystyczny" in the north; P1–P7 keep their north profile.
2. [x] **Q3 (Opus) Health, law and media.** Goal: direction "Zdrowie i opieka" (ratownictwo, pielęgniarstwo, fizjoterapia, dietetyka)
   apart from "biologia"; "spoleczenstwo" split into "Prawo i administracja" and "Media i komunikacja", each linked to the
   right classes (biol-chem, hum, media/dziennikarskie). Files: `opportunities.json`, `profiles.json`, `tests/liceum.mjs`.
   Check: three tests pass; P2 (health) sees "Zdrowie i opieka" on the profile screen; P5 still north "Języki".

4. [x] **CD1 (Opus) Discovery check for wave 1a.** Goal: with Q2 and Q3 in, every new or split direction (arts, health, law, media) is
   reachable: at least 2 activity cards and 1 strength point to it, one test kid per direction ends with it in the north or NNE/NNW.
   Run `kompas/tools/questions_audit.py`; write the new table here. Check: three tests pass.
5. [x] **R2.10 (Opus) Review and release v2.10.0** (screenshot of the 9-point compass at 375 px in the release note; radar re-run).

**Result 2.10.0 (21 Nov 2026).**
- CW1 done for Liceum (directions `field`, classes `fields`, `--fill` helper, syntax test). Studia `field` keys are left to the
  Studia session (the radar uses them when present); split agreed with Szymon 21 Nov: this session Liceum, the other Studia.
- 18 directions, 9 profiles, 9 worlds, 51 tap cards. `spoleczenstwo` was kept as "Historia i kultura" (history needs a home for wave 2)
  next to the new `prawo` and `media`; `biologia` is now "Biologia i laboratorium" next to `zdrowie`.
- Compass: 9 points, the new one at SE (140°) between E and S; readable at 375 px in all three looks.
- Test kids: P1–P7 keep their north; P8 arts → N Artystyczny; P9 health → N Przyrodniczy (zdrowie first); P10 law and P11 media →
  N Humanistyczny (prawo / media first). New tests: CD1 (2+ tap cards and a strength per direction; direction kid top 3) and old files.
- Radar (Liceum): Prawo i administracja 2 → 4 (30 classes), Media i komunikacja 2 → 4 (33), Sztuka i design 1 → 3 (4 classes:
  art licea come in wave 2). Still below 3: Bezpieczeństwo, Turystyka (wave 2).
- CD1 audit (`tools/questions_audit.py`):

| | nauki ścisłe/IT | języki | ekonomia i biznes | socjologia i psychologia | prawo i media | sztuka | sport | opieka i zdrowie | praca rękami | ogólne | razem |
|---|---|---|---|---|---|---|---|---|---|---|---|
| światy | 2 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 9 |
| czynności (wszystkie) | 12 | 3 | 4 | 4 | 7 | 6 | 3 | 4 | 5 | 3 | 51 |
| czynności: wspólny rdzeń | 2 | 0 | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 3 | 10 |
| sytuacje | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 |
| mocne strony | 1 | 1 | 2 | 2 | 0 | 2 | 1 | 0 | 1 | 9 | 19 |
| kierunki | 8 | 1 | 1 | 1 | 3 | 1 | 1 | 1 | 1 | 0 | 18 |

czynności na świat: tech 7, natura 7, ludzie 4, jezyki 3, biznes 3, budowa 3, sport 3, spoleczenstwo 7, sztuka 5

**v2.11 – Wave 1b: technika and the big engineering groups** — released 22 Nov 2026 as Liceum 2.11.0 (details: "Next minor: v2.11" at the top of Part 1)
1. **W1L1 (Opus) Directions "Mechanika, pojazdy i produkcja" and "Transport i logistyka".** Goal: two new directions (own card text,
   `afterSchool`, `studiaCards` pointing to the Studia wave 1 cards, `worlds`), linked to the technika that today sit under
   "elektronika" or "biznes": mechanik, mechatronik, pojazdów samochodowych, awionik, technologii drewna; logistyk, eksploatacji
   portów i terminali. Add 3 activity cards each (e.g. take a machine apart and put it back; plan the route of a delivery).
   Files: `opportunities.json`, `profiles.json` (area lists), `questions.json`, `tests/liceum.mjs`. Check: three tests pass; a test kid
   with mechanical answers has "Mechanika, pojazdy i produkcja" in the north or NNE/NNW; P1–P8 keep their north profile.
2. **W1L2 (Sonnet) Remap classes.** Goal: set `cards` on every technikum and liceum class that fits the two new directions in
   Kraków, Tychy and the GZM data; no class loses its old card unless it was wrong. Files: all `schools.json`. Check: three tests pass;
   radar shows both new fields at level 3 or more in Liceum.
3. **CD2 (Opus) Discovery check for wave 1b.** Same as CD1 for the two new directions.
4. **R2.11 (Opus) Review and release v2.11.0.**

**v2.12 – Wave 2: art and music schools, uniformed classes, tourism** — released 25 Nov 2026 as 2.12.0 (W2L1, A1, CD3; A2, A3, L1-11 → v2.13) (details and the task list to follow: "Next minor: v2.12" at the top of Part 1)
1. **A1 (Opus) Schools with an entrance exam.** Goal: a class can have `entry: {kind: "plastyczny" | "muzyczny", note, sourceId}`
   instead of a threshold; the card shows "egzamin wstępny / przesłuchanie w szkole" (like the bilingual test tag), chances use
   "do sprawdzenia w szkole", never a guessed number. Linked to the "Artystyczny" profile. Files: `liceum/app.js`, `points.js` (only
   to skip the threshold), `tests/liceum.mjs`, `tests/syntax.mjs`.
   Check: three tests pass; a temporary test class with `entry` shows the tag and no points gap.
2. **A2 (Sonnet) Art licea and music schools, Kraków.** Goal: the public art liceum/licea plastyczne and the music school(s) of the
   second degree in Kraków with general-education classes, from the school's own page or the city list (MKiDN schools count):
   address, profile, exam/audition dates for 2027 if published, `www`; add as waiting schools (`geoPending`) if no map point.
   Files: `krakow/schools.json`, `sources.json`. Check: three tests pass; P8 sees them under "Artystyczny".
3. **A3 (Sonnet) Art and music schools, Tychy + GZM towns in the data.** Same as A2 for Tychy, Katowice, Gliwice, Sosnowiec only
   (no new towns). Files: those `schools.json`, `sources.json`. Check: same; none appear in area Kraków.
4. **W2L1 (Opus) Directions "Mundurowe i bezpieczeństwo" and "Turystyka, hotelarstwo i gastronomia".** Goal: two directions with
   `afterSchool`, `studiaCards`, 3 activity cards each, linked to the classes that already exist in the data (9 uniformed classes,
   technik hotelarstwa, organizacji turystyki, żywienia i usług gastronomicznych, turystyczne classes). Tone: no recruiting, only
   what the class is. Files: `opportunities.json`, `profiles.json`, `questions.json`, `school files` (`cards`), `tests/liceum.mjs`.
   Check: three tests pass; radar shows both at level 3 or more.
5. **CD3 (Opus) Discovery check for wave 2** (arts school classes, uniformed, tourism). Same as CD1.
6. **R2.12 (Opus) Review and release v2.12.0.**

**v2.13 – Wave 3: applied nature, even worlds, sports data** — split on 25 Nov: v2.13 = W3L1, W3L2, A2, L1-11, K5 (+ new K6; task list in "Next minor: v2.13" at the top of Part 1); v2.14 = Q4, V1a, V1b, CD4, A3, L1-12
1. **W3L1 (Opus) Direction "Rolnictwo, żywność i przyroda stosowana".** Goal: agro-gardening, floristry, landscape architecture and
   arborist (new technikum professions from 1 Sept 2026, see "News found while planning"), food technology, veterinary and animals;
   `studiaCards` point to the Studia wave 3 cards; 3 activity cards (plants and animals, cooking, outdoor work). Files:
   `opportunities.json`, `profiles.json` (area list of "Przyrodniczy"), `questions.json`, `tests/liceum.mjs`. Check: three tests pass.
2. **W3L2 (Sonnet) Classes for it.** Goal: map the technika (żywienia, ogrodnik, agroogrodnictwa, krajobrazu, weterynaryjny if present)
   and any liceum class with an animals or plants profile. Files: `schools.json`. Check: radar shows the field at level 3 or more.
3. **Q4 (Opus) Even out the worlds.** Goal: 5 activities in each of the 9 worlds (add 2 each to jezyki, biznes, ludzie,
   spoleczenstwo, budowa, sport; trim tech from 7 to 5, keep the best two as strengths or directions). Re-run the audit script and
   update the table above. Files: `questions.json`, `kompas/tools/questions_audit.py`, `tests/liceum.mjs`.
   Check: three tests pass; audit shows 5 per world; P1–P8 north profiles listed in the commit message (say if one changed).
4. **V1a (Opus) 2027 rules check.** Goal: read the rules for sports classes (fitness test, extra criteria) and the exact points
   formula for 2027/28 (kuratorium Kraków and Katowice, MEN rozporządzenie); write the method in this file; add
   `sport: {test, sourceId}` to the class structure and the test. If the 2027/28 act is still not out, use 2026/27 and say so on screen.
   Files: `BACKLOG.md`, `tests/syntax.mjs`, `sources.json`. Check: three tests pass.
5. **V1b (Sonnet) Mark sports classes.** Goal: every sports / sports-championship class in Kraków and Tychy/GZM data gets `sport`
   with a source (e.g. Tychy IV LO 1MS); unconfirmed = "check". Files: school files, `sources.json`. Check: three tests pass.
6. **CD4 (Opus) Final discovery audit.** Goal: every direction (now about 24) is reachable and none is always on top: one test kid
   per direction, plus a rule test that no direction is the north profile for more than 3 of the 24 kids. Files: `tests/liceum.mjs`,
   `tools/questions_audit.py`. Check: three tests pass; table written here.
6a. **K5 (Sonnet, moved from v2.12) Technikum Poligraficzno-Medialne nr 20, Kraków** (technika order 8, the highest-ranked public
   Kraków technikum missing). Same steps as K4: waiting school, 2026/27 professions and thresholds only from an official page or
   otouczelnie, `kompasId` in `krakow/ranking.json`, classes `cards` (media, informatyka). Next after it: TG 11 and TGH 10 (tourism).
6a2. **A2 (Sonnet, moved from v2.12 on 25 Nov) Art liceum and music schools, Kraków.** Task text as in "Minor v2.12" task 3 (A1 is
   done, so `entry` is ready). Do it before A3. **L1-11 (Sonnet, moved from v2.12 on 25 Nov)** as in "Minor v2.12" task 4.
   Note for the planner: on 25 Nov the night run could not open any page (fetch permission not answered); check web access first.
6b. **A3 (Sonnet, moved from v2.12 on 24 Nov) Art and music schools in Katowice and Gliwice.** Task text as in the 22 Nov v2.12
   plan (git d47f557): PLSP Pankiewicza (gov.pl/web/plastykkatowice), POSM II st. Ułańska 7b (gov.pl/web/zpsmkatowice), LSP Gliwice only
   with an official page; needs A1 (`entry`).
7. **R2.13 (Opus) Review and release v2.13.0.**

**v3.0 – Coverage complete, sports track and exact points (night of 26 Nov)**
1. **V1c (Opus) Sports track and exact points.** Goal: Sport profile leads to sports classes with "test sprawnościowy w szkole";
   an option "policz dokładnie" (marks per subject by taps, exam %, extras) next to the quick estimate, using `points.js` checked
   against V1a. Files: `liceum/app.js`, `points.js`, `tests/liceum.mjs`. Check: test cases from the official example give the same points.
2. **R3.0 (Opus) Review and release v3.0.0.** Full click-through of all steps with P1–P8, compass and map first (the screens the boys
   like), 375 and 1280 px, three looks; version 3.0.0 in the four places; "Kompas Liceum v3.0.0" in the spec doc; tell Szymon.
   (Add to R3.0: run `python3 kompas/tools/coverage_radar.py`; Liceum must show level 3 or more for every field that has classes in the data.)

**v3.1 – Look and taps (UI/UX, paused until v3.0; night of 27 Nov)**
1. **U8 (Sonnet) Calm look by default.** Goal: no `?skin` and no saved choice = calm look; neon and pop stay in the look menu and in
   the saved file. Files: `liceum/app.js`, `liceum/index.html`. Check: fresh open shows calm; `?skin=neon` still works; 375/1280 px.
2. **U9 (Sonnet) Exam % by taps.** Goal: the three exam fields (and achievements) become chips or a slider (e.g. ok. 30 / 50 / 70 /
   90 %, step 5 on the slider); the number stays in the saved file as before. Files: `liceum/app.js`, `liceum/liceum.css`.
   Check: points result unchanged for P1–P8; no keyboard opens on phone; three tests pass.
3. **R3.1 (Opus) Review and release v3.1.0.**

**v3.2 – Profile drawings (UI/UX; night of 28 Nov)**
1. **IL1 (Opus) Style sheet and 3 drawings.** Goal: rules for profile drawings in the `illus.js` line style (viewBox, stroke
   widths, palette `--l0..--l5`, draw-once animation, off with "spokojniej"), written at the top of `illus.js`; drawings for
   Ścisły, Artystyczny, Ludzie. Shown on the north card of the compass and on the profile screen. Files: `liceum/illus.js`,
   `liceum/app.js`, `liceum/liceum.css`. Check: three looks + dark mode readable; nothing wider than 375 px.
2. **IL2 (Sonnet) The other 6 drawings** following IL1's sheet exactly. Files: `liceum/illus.js`. Check: same.
3. **R3.2 (Opus) Review and release v3.2.0.** The drawings now cover all profiles that exist after v3.0 (more than 9): IL2 draws the rest.

**v3.3 – Parent page (UI/UX; night of 29 Nov)**
1. **P2 (Opus) One-page parent summary.** Goal: fits one A4 page when printed: top 3 profiles (with drawing), liked classes with
   the kid's points next to the 2026 threshold (or "egzamin w szkole"), travel time, dates to May 2027; calm tone, no grading.
   Files: `liceum/app.js` (vParent), `liceum/liceum.css` (print). Check: print preview at A4 = 1 page for P1, P5 and P8.
2. **R3.3 (Opus) Review and release v3.3.0.**

**v3.4 – Ukrainian interface (was v2.10 / v3.1; after v3.3)**
1. **I1 (Opus)** texts in language files, **I2 (Sonnet)** Ukrainian translation; unchanged task text in "Part 1" above (I1, I2).

## Minor v2.9 (planned 2026-11-20, released 2026-11-21 as 2.9.0)

Current `appVersion` 2.8.1; v2.8 is released (2.8.0 and 2.8.1 pushed), so nothing is waiting. The roadmap entry for v2.9
(Q1 review of questions + new GZM towns) is big and needs design choices, so tonight takes **only a first slice of Q1** (an audit,
no card changes) and moves new GZM towns to v2.10. The main job is the **database**: four schools have waited since v2.8 because
the night run cannot reach Nominatim or the Kraków GTFS (checked again tonight: both still refused, as is otouczelnie.pl from
the shell). Task 1 removes that block without guessing a map point; tasks 2–3 then add the waiting schools.
One commit per task (rule 8), then the release step. Do them in this order (2 and 3 need 1).

1. [x] **P9 (Opus) Waiting schools ("geoPending").** Goal: a school may be added with `"geoPending": true` and no `geo`;
   the app ignores it everywhere (lists, map, compass, export) and the tests skip the map-point and travel-time checks for it,
   so the repo stays green until the "Geocode schools" Action fills the point. The Action (`geocode_schools.py --check`, then
   `liceum_travel.py` for Kraków) removes the flag only when `geo` is set, `geoChecked` is true and (Kraków) travel times exist.
   A test fails if a school has `geoPending` and also `geo` + `geoChecked` (flag left behind), or if a flag is older than
   30 days (`geoPendingSince`, `YYYY-MM-DD`), so a stuck school is noticed. No scoring change; no network call in the app.
   Files: `liceum/app.js` (where schools are loaded), `tests/liceum.mjs`, `tests/syntax.mjs`, `tools/geocode_schools.py`,
   `tools/liceum_travel.py`, a line in "Where things are" or Part 2 rules about the flag.
   Check: three tests pass; with a temporary test school marked pending (not committed) the tests pass and `?test` does not
   show it; with the flag removed and no `geo` the tests fail as before.
2. [x] **K3 (Sonnet) XVII LO and XXV LO, Kraków** (from v2.8; needs P9). Goal: add both as pending schools: address, `www`,
   2026/27 classes with sources (otouczelnie Kraków lists, school pages), `kompasId` in `krakow/ranking.json`. XVII LO bilingual
   French: mark the class only if a source says which one (B2 question). Unconfirmed class facts stay `"status": "check"`.
   Files: `krakow/schools.json`, `krakow/ranking.json`, `sources.json`.
   Check: three tests pass; ranking test shows 46 of 50 linked (was 44 of 48); both schools not visible in `?test` until the Action runs.
3. [x] **T6 (Sonnet) Technikum nr 6 Tychy** (from v2.8; needs P9). Goal: add as a pending school: ul. Browarowa 1A, 43-100 Tychy
   (otouczelnie), `www`, professions for 2026/27 from the school or city page (watch for the new 2026 profession names in the
   v2.8 news), `kompasId` in `gzm/ranking.json` (GZM technika order 67), Tychy note in `config.json` (6 of 6 technika).
   No threshold unless an official page shows one.
   Files: `tychy/schools.json`, `gzm/ranking.json`, `sources.json`, `config.json`.
   Check: three tests pass; "GZM ranking … linked to Kompas: 15".
4. [ ] **K1-7 (Sonnet) Kraków class check, batch 7.** Goal: the rest of batch 6 plus the next unchecked schools in
   `krakow/ranking.json` order: XIII LO (`lo13`, 5 check), II LO (`lo2`, 8), XXXI LO (`lo31`, 2), XV LO (`lo15`, 7),
   XII LO (`lo12`, 6); also VI LO 1C (artistic or bilingual?) and 1F. Same steps as D4; "check" → "sourced" only with an
   official page or otouczelnie confirming it. Also confirm on the school or city page where XXI LO (`lo21`) teaches and
   recruits for 2026/27: in April 2025 the council discussed merging it into Zespół Szkół Poligraficzno-Medialnych (Radio Kraków,
   30 Apr 2025); fix the address only with an official source.
   Files: `krakow/schools.json`, `sources.json`.
   Check: three tests pass; commit message says how many classes moved to "sourced".
5. [~] **L1-9 (Sonnet) School links, Kraków top of ranking.** Goal: `www` for 9 schools without one, in ranking order:
   V LO (`lo5`), I LO (`lo1`), VIII LO (`lo8`), II LO (`lo2`), IV LO (`lo4`), XLII LO (`lo42`), XI LO (`lo11`),
   IX LO (`lo9`), XX LO (`lo20`, www.xxlo-krakow.edu.pl from MCOO, could not be opened in v2.8). Official sites only
   (school site, BIP or the city's list `krk-siec-szkol`); skip a school whose site cannot be confirmed and say so.
   Files: `krakow/schools.json`. Check: syntax test; "strona szkoły" opens in a new tab on two cards.
6. [x] **Q1a (Opus) Questions audit, first slice of Q1.** Goal: count worlds, activity cards, situations, strengths and
   directions per field (science/IT, languages, economy and business, sociology and psychology, law and media, arts, sport,
   care and health, hands-on) and write a short table plus 3–5 concrete proposals in this file under v2.10 / Q1, as questions
   for Szymon. No card or scoring change tonight (design choices wait for his answer).
   Files: `BACKLOG.md` only (read `liceum/data/*.json`, `core/scoring.js`).
   Check: table numbers match a small script run (paste the command in the commit message); three tests still pass.
7. [x] **R2.9 (Opus) Review and release v2.9.0.** Review the Sonnet commits (sources open and say what the data says, no guessed
   thresholds, areas not mixed, pending schools hidden), click-through at 375 and 1280 px in three looks, set 2.9.0 in the four
   places, `dataVersion`, short "Kompas Liceum v2.9.0" in the spec doc, push. After the push, check the "Geocode schools" Action
   run: if it filled the three new points, say so; if not, list what is still pending.

**Done in 2.9.0 (21 Nov 2026).**
- P9: waiting schools. `"geoPending": true` + `geoPendingSince`; the app drops them at load, tests skip map/travel checks for them
  and fail if the flag is left behind or older than 30 days. `geocode_schools.py` clears the flag outside Kraków once `geo` +
  `geoChecked` are set; `liceum_travel.py` clears it in Kraków once every district has a time.
- K3: XVII LO (`lo17`, 4 classes, all "check": class codes not on the source; class 0 tagged preparatory bilingual French) and
  XXV LO (`lo25`, 6 uniformed/military classes, "sourced"; range min 62.4 because otouczelnie shows 0.00 for class 1C without a
  threshold) as waiting schools, source otouczelnie (`otou-lo17`, `otou-lo25`); ranking 46 of 50 linked. Addresses from otouczelnie
  (city list could not be opened); no `www`.
- T6: Technikum nr 6 Tychy (`ty-t6`, ZS nr 7, ul. Browarowa 1A) as a waiting school: technik hotelarstwa (1T) and technik żywienia
  i usług gastronomicznych (1Ż), both "check", source Wasza Edukacja (`we-ty-t6`); no threshold; GZM linked 15; Tychy note 6 of 6.
- L1-9 (part): `www` for I LO and V LO (school BIP pages on bip.krakow.pl).
- Q1a: audit table and 5 questions for Szymon, under v2.10 / Q1 below (`kompas/tools/questions_audit.py`).
- Review: three tests pass; click-through at 375 and 1280 px in three looks with P1 (Kraków) and P7 (Tychy): 48 and 14 schools
  shown, waiting schools hidden, nothing wider than the screen, no JS errors; with the flags removed by hand (not committed) the
  three schools show without errors. Schools-page text no longer says XVII and XXV LO are left out.

**Moved forward to v2.10 (not done on 21 Nov).** The night run's web pages need a permission nobody can answer at night: the
Sonnet agents' WebFetch calls were refused (and the shell cannot reach otouczelnie, Nominatim or GTFS).
- K1-7 (all): XIII LO, II LO, XXXI LO, XV LO, XII LO; VI LO 1C and 1F; XXI LO site question. Nothing changed.
- L1-9 rest: VIII LO, II LO, IV LO, XLII LO, XI LO, IX LO, XX LO (search hints: viii-lo.krakow.pl, sobieski.krakow.pl; not opened).
- To confirm: XVII LO class codes and which class is bilingual; full names (XXV LO may be "im. Stefana Żeromskiego", not opened);
  `www` for lo17, lo25 (hints liceum.zso7.pl, xxvlo.pl) and ty-t6; ty-t6 full name on an official page.
- Map points: done. The "Geocode schools" Action run after the push (commit 25aaa93) set and checked the three points, added
  Kraków travel times for lo17 and lo25 and removed all three flags; tests green, 0 waiting schools. All three are now live.

**Not tonight.** G3 (I LO Gliwice, Akademickie LO Pol. Śl., Technikum nr 17 Katowice, Technikum nr 8 Sosnowiec) moves to v2.10
with the new GZM towns, now that P9 lets schools wait for a point. Tychy: confirm the 16 licea-progi.pl thresholds and IV LO 1MS
when the city or schools publish 2027/28 info (nothing new found tonight). B2 open questions stay.

**News found while planning (20 Nov 2026).**
- 2027/28 recruitment dates are still not published. The newest Małopolska act is still zarządzenie 10/26 MKO for 2026/27
  (kuratorium.krakow.pl, January 2026); no new Tychy or Śląskie recruitment page for 2027/28 found. Keep `recruitmentWindow`.
- Kraków new liceum: still only "considering", no place or date (Radio Kraków, 17 Aug 2026). Nothing to enter.
- XXI LO (Mistrzejowice): merger with Zespół Szkół Poligraficzno-Medialnych discussed in April 2025, decision postponed while a
  new site was sought (Radio Kraków, 30 Apr 2025). Current state unknown → checked in K1-7.

**Database status (21 Nov 2026, after 2.9.0).** Known total = schools in the otouczelnie 2026 lists in the repo (Kraków lists;
Tychy and other GZM towns from `gzm/ranking.json`), including private, sports and music schools. "In DB" counts waiting schools.

| Area | Schools in DB / known | Waiting for map point | Public missing | Missing `www` | Classes "check" | No threshold | No `scored` | No `extended` | Old sources (> 12 months) |
|---|---|---|---|---|---|---|---|---|---|
| Kraków | 50 / 90 | 0 (lo17, lo25 live since 21 Nov) | 11 (technika) | 39 | 143 of 242 | 38 | 92 | 2 | 0 |
| Tychy | 10 / 13 | 0 (ty-t6 live since 21 Nov) | 0 | 1 | 42 of 42 | 26 (16 others from licea-progi.pl, to confirm) | 33 | 6 | 1 (`ty-informator-2025`, 18 months; no 2026/27 edition found) |
| GZM other towns | 5 / 197 | 0 | 158 | 0 | 36 of 36 | 13 | 27 | 1 | 0 |

All schools have an address, a map point and `geoChecked`. K1 so far: 18 of 50 Kraków schools checked; ranking links
46 of 50 Kraków and 15 GZM. Studia sources older than a year (`uj-kampus`, `gus-2020`, `gus-2024`) belong to Part 3.

## Minor v2.8 (planned 2026-11-19, released 2026-11-19 as 2.8.0)

Current `appVersion` 2.7.1. No earlier minor plan was waiting. v2.7.0 shipped K2 (Kraków ranking), not G3, so the next
roadmap entry is **GZM part 2 (G3)** plus the open K1 review. Q1 (review of questions, Opus, design choices) moves to v2.9.
Tonight is data plus one small screen change, mostly **Sonnet**. One commit per task (rule 8), then the release step.

1. [~] **K1-6 (Sonnet) Kraków class check, batch 6.** Goal: check the 2026/27 classes of the next 5 Kraków licea in ranking order:
   VI LO (`lo6`), III LO (`lo3`), XIII LO (`lo13`), XLIV LO (`lo44`), XX LO (`lo20`). Same steps as D4; move "check" →
   "sourced" only with an official page or otouczelnie confirming it; never guess a threshold. Also confirm whether XX LO still
   runs a bilingual class (open B2 question).
   Files: `liceum/data/db/pl/krakow/schools.json`, `liceum/data/sources.json`.
   Check: three tests pass; commit message says how many classes moved to "sourced".
2. [ ] **K3 (Sonnet) Two missing public Kraków licea.** Goal: add XVII LO im. Młodej Polski (otouczelnie Kraków rank 28; bilingual
   French, open B2 question) and XXV LO (rank 63): address, map point (`kompas/tools/geocode_schools.py`, then compare with the
   school site and set `geoChecked`), `www`, 2026/27 classes with sources, `kompasId` link in `krakow/ranking.json`.
   Unconfirmed class facts stay `"status": "check"`. Run `kompas/tools/liceum_travel.py` only if it works offline from the
   stored GTFS; otherwise leave travel times to the weekly job and say so.
   Files: `krakow/schools.json`, `krakow/ranking.json`, `sources.json`, maybe `krakow/travel.json`.
   Check: tests pass (ranking link and region test); open `?test`, area Kraków: both schools on the map and in lists.
3. [ ] **T6 (Sonnet) Tychy: Technikum nr 6 and 2026 thresholds.** Goal: add Technikum nr 6 (the one public Tychy school missing;
   GZM list order 67) the same way as T3/M1; then look for 2026/27 thresholds of all 9 Tychy schools on the schools' own
   pages ("progi punktowe 2026") or the city's recruitment page. Today 0 of 39 Tychy classes have a threshold. Enter only
   thresholds an official page shows; otherwise leave `null` and list the school in the commit message.
   Files: `liceum/data/db/pl/tychy/schools.json`, `gzm/ranking.json` (`kompasId`), `sources.json`, `config.json` (region note).
   Check: tests pass; `?test` with the Tychy test kid shows Technikum nr 6 on the map.
4. [ ] **G3 (Sonnet) GZM next schools.** Goal: the next public schools on `gzm/ranking.json` in towns already in the data:
   I LO Gliwice (licea order 5), Akademickie LO Politechniki Śląskiej (7), Technikum nr 17 ŚTZN Katowice (technika 2),
   Technikum nr 8 Sosnowiec (3). Same steps as T3 and M1; Katowice thresholds from `otou-ka-progi-2026`. New towns
   (Chorzów order 4, Tarnowskie Góry 8) wait: they need a `regions` change, which is an Opus step (now v2.10).
   Files: `gliwice/`, `katowice/`, `sosnowiec/schools.json`, `gzm/ranking.json`, `sources.json`, `config.json` (region note).
   Check: tests pass; area "Tychy i Metropolia": the four schools appear; none appear in area Kraków.
5. [x] **G4 (Sonnet) Map filter by town** (rest of roadmap G3). Goal: chips above the map in the Tychy + GZM area
   (`wszystkie`, Tychy, Katowice, Sosnowiec, Gliwice — built from `regions[].towns`, only towns with schools). A tap filters the
   map points only; lists stay as they are. Not shown in area Kraków (one town). No scoring change.
   Files: `liceum/app.js`, `liceum/liceum.css`.
   Check: click-through at 375 px and 1280 px in three looks; nothing wider than the screen.
6. [~] **L1-8 (Sonnet) School links.** Goal: `www` for 10 schools: the 5 from K1-6, plus Tychy IV LO, Technikum nr 1 and nr 2,
   and the missing Gliwice and Katowice links. Official sites only.
   Files: school files above. Check: syntax test (every `www` is http/https); "strona szkoły" opens in a new tab.
7. [x] **D9 (Sonnet) Source dates.** Goal: make `old_sources.py` meaningful: set `asOf` to `YYYY-MM` for the 6 Liceum and 2 Studia
   sources that say only `2026` (month = when the page was published or read, from the page); replace `ty-informator-2025` with
   the Tychy informator for 2026/27 if the city published it (otherwise keep it and note it); mark `gzm-rozporzadzenie-2017`
   as a legal act that is not stale (add `"stale": false` and let the script skip it). Add a check in `tests/syntax.mjs` that
   every `asOf` matches `YYYY-MM`. Studia `uj-kampus` and `gus-2020` stay for D7.
   Files: `liceum/data/sources.json`, `studia/data/sources.json`, `tools/old_sources.py`, `tests/syntax.mjs`.
   Check: `python3 kompas/tools/old_sources.py` lists only real old sources; three tests pass.
8. [x] **R2.8 (Opus) Review and release v2.8.0.** Review the Sonnet commits (sources open and say what the data says, no guessed
   thresholds, areas not mixed), click-through at 375 and 1280 px, set version 2.8.0 in the four places, `dataVersion`,
   short "Kompas Liceum v2.8.0" in the spec doc, push.

**Done in 2.8.0 (19 Nov 2026).**
- K1-6 (part): 4 of 5 schools checked (VI, III, XX, XLIV LO); 18 of 31 classes moved to "sourced"; III LO got the missing class 1B;
  XX LO and XLIV LO thresholds replaced with otouczelnie 2026/27 (conflicts gone). Year confirmed by matching the class
  min/max with the school range in `otou-progi-licea-2026`. XX LO: no bilingual class on otouczelnie for 2026/27 (aggregator only).
  Open: VI LO 1C (otouczelnie says general artistic, school file says bilingual English) and 1F (not on otouczelnie, kept as check).
- G4: town chips above the map in the Tychy + GZM area (in memory only; lists unchanged; none in Kraków).
- L1-8 (part): `www` for 9 schools (lo6, lo3, lo13, lo44, ty-lo4, ty-t1, ty-t2, gl-t1, ka-lo2). lo20 left out: the MCOO page lists
  www.xxlo-krakow.edu.pl, but the site could not be opened to confirm it.
- D9: 8 sources now `asOf` `2026-11` (month added to the repo; pages show no date); `gzm-rozporzadzenie-2017` has `"stale": false`
  and `old_sources.py` skips it; `tests/syntax.mjs` checks every `asOf` is `YYYY-MM`. No Tychy informator 2026/27 found yet.

**2.8.1 (20 Nov 2026), decided by Szymon: licea-progi.pl accepted as a source.** Tychy 2026/27 thresholds for 16 of 40
classes (II LO 6, III LO 4, IV LO 6) from licea-progi.pl (sources `lp-ty-lo2`, `lp-ty-lo3`, `lp-ty-lo4`, status "check";
field `thresholdSourceId`). All stay `"status": "check"` until an official page confirms them. IV LO got class 1MS
(sports, fitness test; profile and subjects to confirm). I LO: the page shows no 2026 class thresholds. Technika: the site has none.
Texts on the start, schools and parent pages now say where Tychy thresholds come from. **To confirm in a future release:**
the 16 thresholds and IV LO 1MS against school or city pages; sports classes as a track stay V1 (v3.0).

**Moved forward to the next Liceum release (not done on 19 Nov).**
- Night-run limits: the cloud run cannot reach Nominatim (map points) or gtfs.ztp.krakow.pl (Kraków travel times), and WebFetch
  could not open Wikipedia/Wikidata/OSM pages. Tests need a map point, `geoChecked` and (Kraków) travel times for every school,
  so no new school could be added safely. Fix: run these tasks where those hosts are reachable, or add the schools and let the
  "Geocode schools" Action fill points and times (tests fail until it finishes, so decide first).
- K1-6 rest: XIII LO (`lo13`) — otouczelnie page could not be read; III LO scored lists not on the page.
- K3: XVII LO and XXV LO (blocked by map point and travel time, above).
- T6: Technikum nr 6 Tychy (address found: ul. Browarowa 1A, 43-100 Tychy, otouczelnie; class list and map point missing).
  Tychy thresholds: done in 2.8.1 from licea-progi.pl (see above); technika and I LO still without.
- G3: I LO Gliwice (bilingual, IB), Akademickie LO Pol. Śl. (alogliwice.polsl.pl has listy_przyjetych_2026_27.pdf),
  Technikum nr 17 ŚTZN Katowice, Technikum nr 8 Sosnowiec — none added (no sourced map point).
- L1 rest: lo20 www (see above).

**News found while planning (19 Nov 2026), for the tasks above.**
- 2027/28 recruitment dates are not out yet. Małopolska set the 2026/27 dates in January 2026 (zarządzenie 10/26 MKO,
  kuratorium.krakow.pl); expect the 2027 one in January 2027. Keep `recruitmentWindow` as it is.
- New technikum professions from 1 Sept 2026 (MEN regulation of March 2026, Dz.U. 2026 poz. 404, per infor.pl): technik cyberbezpieczeństwa,
  technik optoelektroniki, technik optyki okularowej, technik agroogrodnictwa, technik aranżacji florystycznych, technik
  architektury krajobrazu i arborystyki; technik ogrodnik, technik optyk and technik architektury krajobrazu are being removed
  (rmf24.pl, 24 Mar 2026). When checking technika classes, watch for these names.
- Kraków may open a new liceum (Radio Kraków, 17 Aug 2026: 800 pupils without a place; no decision on place or date yet).
  Nothing to enter; check again in spring.

(The database status after 2.8.1 is now in the v2.9 section above.)

### Release rules

- **One release at a time, in order.** Every version (v1.9, v2.0, v2.1 …) is committed, pushed and live before the next one starts,
  so it can be reviewed on GitHub Pages.
- **Version number.** Set `appVersion` in `kompas/liceum/data/config.json`, the two places in `kompas/liceum/index.html` and line 1 of
  `kompas/liceum/app.js` to the release number (for example `2.1.0`). Fixes inside a release raise the last number.
- **Agents.** **Sonnet** = data entry and small screen changes with clear rules, a source for every fact and a test to pass.
  **Opus** = new structure in code or data, scoring, design choices, research where the order or method must be decided.
  At the end of each release an Opus agent reviews the Sonnet work (tests, a click-through at 375 px and 1280 px) before the push.
- **Spec doc.** After each release add a short "Kompas Liceum vX.Y.0" section to the spec doc and tick the task there.
- The rules for every task (below, under Part 2) apply here too: no personal data, no new network calls, a source for every fact.
- **Areas never mix** (set 19 Nov 2026, v2.0.1). The kid picks ONE area; schools outside it are ignored everywhere
  (compass, profiles, lists, likes, map, export). "Kraków i okolice" grows with towns of powiat krakowski
  (Skawina, Zabierzów …), never with Tychy. "Tychy i Metropolia (GZM)" grows with GZM towns. Areas are
  `regions` in `liceum/data/config.json`; a town belongs to one area only (tested).

### Releases

| Version | Main content | Agent |
|---|---|---|
| v1.9 | Small fixes: four missing addresses, one spelling for subjects, unused sources | Sonnet |
| v2.0 | Tychy: towns in the data, town choice at the start, Tychy schools, map and "Dojazd" | Opus + Sonnet |
| v2.1 | Location of every school checked one by one; travel time to school on the card | Opus + Sonnet |
| v2.2 | Parent summary: one printable page from the kid's file | Opus |
| v2.3 | Class data check, 5 schools at a time; yearly old-data check | Sonnet |
| v2.4 | Return to the same screen after loading a file; larger text and calmer motion | Sonnet |
| v2.5 | Bilingual classes: separate track, language test, own point scale | Opus + Sonnet |
| v2.6 | GZM part 1: ranked list of GZM licea and technika, best first; top schools go in | Opus + Sonnet |
| v2.7 | Kraków matura ranking on school cards (K2; done 2.7.0) and sources on every card (2.7.1) | Sonnet |
| v2.8 | Map filter by town, Kraków class check batch 6, links, source dates (2.8.0); new GZM/Kraków schools and Tychy thresholds moved on | Sonnet |
| v2.9 | Waiting schools (`geoPending`) so new schools can go in without a map point; XVII, XXV LO, Technikum nr 6 Tychy; Kraków class check batch 7; links; audit of questions (first slice of Q1) | Opus + Sonnet |
| v2.10 | Wave 1a: arts world + 9th profile, health, law vs media (Q2, Q3); radar tool in the repo (CW1); discovery check (CD1) | Opus + Sonnet |
| v2.11 | Wave 1b: directions Mechanika/pojazdy/produkcja and Transport/logistyka, classes remapped (W1L1, W1L2); Technikum Mechaniczne nr 16 Kraków (K4); links (L1-10) — released 22 Nov as 2.11.0 | Opus + Sonnet |
| v2.12 | Wave 2: Mundurowe, Turystyka and gastronomia (W2L1, CD3 folded in); entrance-exam classes (A1) — released 25 Nov as 2.12.0; A2 and L1-11 moved to v2.13 (web pages could not be opened that night) | Opus + Sonnet |
| v2.13 | Art liceum and music school Kraków (A2); Technikum Przemysłu Spożywczego nr 22 (K6); first wave-3 slice: direction Rolnictwo, żywność i przyroda stosowana with its classes (W3L1 + W3L2) — released 26 Nov as 2.13.0; links L1-11 and K5 moved to v2.14 | Opus + Sonnet |
| v2.14 | Rest of wave 3: even worlds + final discovery audit (Q4 + CD4); art school Katowice (A3) — released 27 Nov as 2.14.0; K5 and links L1-11 moved to v2.15 | Opus + Sonnet |
| v2.15 | Ukrainian 1: foundation + interface (UA1–UA3; set by Szymon 27 Nov 22:20) | Opus + Sonnet |
| v2.16 | Ukrainian 2: questions, profiles, directions, parent note, export | Sonnet + Opus |
| v2.17 | Ukrainian 3: classes explained, help page on Polish recruitment for Ukrainian families, Słowniczek | Opus + Sonnet |
| v2.18 | K5 and links L1-11 + L1-12 (from v2.14); Tychy class check batch 1 (D4-T1); sports rules and data (V1a, V1b); next Kraków technikum (PGNiG 9) moves to v3.0 data extras (was v2.15) | Opus + Sonnet |
| v3.0 | Sports track and exact points (V1c); coverage review with the radar | Opus |
| v3.1 | UI/UX: calm look by default (U8), exam % by taps (U9) | Opus + Sonnet |
| v3.2 | UI/UX: line drawings for all profiles (IL1, IL2) | Opus + Sonnet |
| v3.3 | UI/UX: one-page parent summary (P2) | Opus |
| v3.4 | ~~Ukrainian interface (I1, I2)~~ moved to v2.15–v2.17 on 27 Nov 2026 | – |
| later | New areas (Kraków okolice towns, Chorzów, Tarnowskie Góry), G3 schools, Q1 extra situations if Szymon says yes | Opus + Sonnet |

Every v2 release also does **L1**: website links for 5–10 schools. English and French interface come after the Ukrainian track (v2.17).

*Release table reordered on 21 Nov 2026, 15:13 (coverage waves). Task texts further down that still say v2.11, v3.1 etc. keep their wording; the order is the one in this table and in "v3.0 tasks".*

### Tasks

**Every release**
- **L1 (Sonnet) School links.** `www` for 5–10 schools per release and "strona szkoły" on the school card (details: D3).
  Kraków first, then Tychy, then GZM in ranking order. The first release with L1 also adds the link code and the test from D3.

**v1.9**
- **S1 (Sonnet) Missing addresses.** = D2.
- **S2 (Sonnet) Tidy data.** = D5 and D6.

**v2.0 Tychy**
- **T1 (Opus) Towns in the data.** Each school gets `town`. Tychy data goes in `kompas/liceum/data/db/pl/tychy/`, next to `krakow/`.
  The app loads the schools of the chosen town(s). Old saved files still load (no town = Kraków).
- **T2 (Opus) Town choice.** Chips at the start: Kraków, Tychy (later GZM towns). Kraków by default. Kept in the saved file.
- **T3 (Sonnet) Tychy schools.** All licea and technika in Tychy: classes, extended subjects, scored subjects, 2026/27 thresholds.
  Every fact has a source; otherwise `"status": "check"`. Never guess a threshold.
- **T4 (Sonnet) Map for the chosen town.** The map centres on the town; run `kompas/tools/geocode_schools.py` for Tychy addresses.
- **T5 (Sonnet) Tests.** A test kid from Tychy; a check that every school has a town and an address.

**v2.1 Location**
- **M1 (Sonnet) Check every school location.** Compare address and map point with the school's own site; set `"geoChecked": true`.
- **M2 (Opus) Travel time to school.** From the kid's district or town by public transport, on the school card and as a filter
  ("do 30 min"). Times are computed ahead (GitHub Action, like Studia's GTFS job) and stored in the repo; no calls when the app runs.

**v2.2**
- **P1 (Opus) Parent summary.** One printable page from the kid's file: compass, Moja lista, plan to May. Made in the browser
  (print to PDF), no sharing, no accounts.

**v2.3**
- **D1 (Sonnet) Class data check.** = D4, 5 schools per commit.
- **D2 (Sonnet) Old-data check.** A yearly GitHub Action that lists sources with `asOf` older than a year (opens an issue or fails a check).

**v2.4**
- **U1 (Sonnet) Comfort.** = U6, plus "większy tekst" and "spokojniej" (less motion) switches in the header, kept in the saved file.

**v2.5 Bilingual**
- **B1 (Opus) Bilingual track.** Read the 2027 rules for bilingual classes (language test, point scale). Add a separate track in scoring
  and on the profile screen. Kept simple: the kid says how the language goes (słabo / dobrze / świetnie), as elsewhere.
- **B2 (Sonnet) Bilingual classes.** All bilingual classes in Kraków and Tychy (for example XVII LO), with sources.
  Open after v2.5.0: XVII LO (French; sources do not say which first-year class is bilingual), and check whether XX LO, I LO and IX LO
  still run bilingual classes (they host bilingual matura exams). Tychy IV LO 1C: language not in the source.

**v2.6, v2.8 GZM**
- **G1 (Opus, v2.6) GZM ranked list.** All licea and technika in the GZM towns, ordered best to worst by **matura results**,
  with town, address and source. Main order: the Perspektywy "Ranking Maturalny" for licea and for technika (matura results only,
  no olympiads), newest edition (2026; perspektywy.pl). Schools not in it are placed by the otouczelnie.pl ranking for their town
  (matura pass rate + average Polish, maths and English at basic level; covers every school; already a Kompas source).
  Store both ranks and the source for each school. Store it as `kompas/liceum/data/db/pl/gzm/ranking.json`. It sets the order for G2 and G3.
- **G2 (Sonnet, v2.6) GZM schools, top of the list.** Same steps as T3 and M1, from the top of the ranked list.
- **G3 (Sonnet, v2.8) GZM schools, next on the list.** Same steps; plus a map filter by town.

**Kraków review (asked 19 Nov 2026; K2 in v2.7, K1 and K3 in v2.8)**
- **K1 (Sonnet) Kraków schools and classes review.** = D4 for Kraków: every school's 2026/27 classes against otouczelnie and the
  school site, 5 schools per commit; add missing classes, fix labels, move "check" to "sourced" where a source confirms it.
- **K2 (Sonnet) Kraków ranking info.** Same idea as G1: `kompas/liceum/data/db/pl/krakow/ranking.json` with the Perspektywy
  Ranking Maturalny 2026 rank (readable top ~200) and the otouczelnie Kraków 2026 rank for every school; show the rank on school
  cards (also for GZM schools), with source.

**v2.9 (first slice: Q1a audit), v2.10 (rest)**
- **Q1 (Opus) Review of questions and interests.** Check worlds, activity cards, situations, strengths and directions for balance:
  languages, economy and business, sociology and psychology, law and media, arts. Add or rewrite cards; one test kid per world.

**Q1a audit (21 Nov 2026, v2.9).** Made by `python3 kompas/tools/questions_audit.py` (read-only; the field of each item is set
by hand in the script; "ogólne" = style or skill that fits every field). Situations measure work style, not field.



What it shows: science/IT has 12 of 40 activities, 2 of 8 worlds and 7 of 14 directions; every other field has one direction.
A kid who picks "Komputery i technika" sees 7 world cards, a kid who picks "Języki i świat" sees 3. **Arts** has no world and no
direction (only a12 and the strength "rysunek"), although Kraków has artistic and media classes (e.g. VI LO 1C, XVII LO).
**Care and health** sits inside "biologia" (przyrodniczy). **Law** and **media** share one direction ("spoleczenstwo").

**Questions for Szymon** (answered 21 Nov 2026: 1–4 yes, 5 open; see "Major v3.0 – plan" at the top of Part 1):
1. Add an **arts** field: a world "Sztuka i projektowanie" and a direction (plastyka, film, design, architektura wnętrz) linked
   to artistic/media classes? Yes / no / later.
2. Split **care and health** from biology: a direction "Zdrowie i opieka" (ratownictwo, pielęgniarstwo, fizjoterapia, dietetyka)
   in the social or natural-science profile? Or keep it in "biologia"?
3. Split **law and media**: "Prawo i administracja" and "Media i komunikacja" as two directions, or keep one?
4. **Even out the worlds:** 5 activities in every world (add 2 each to languages, business, people, society, building, sport;
   trim tech to 5), so no world weighs more just by having more cards? This changes compass results a little for everyone.
5. **Situations:** add 2 situations (e.g. a conflict in class, a trip abroad) so that people, languages and business show up
   there too? They would stay style questions (same 6 interests), not field questions.

**v3.1 (was v2.11)**
- **I1 (Opus) Texts in language files.** All interface texts in one file per language; a language switch in the header.
  **Note (24 Nov 2026):** Studia builds the shared `kompas/core/i18n.js` (`t`, `plural`, fallback) in its v3.1 (Ukrainian track, Part 3). When this task comes, reuse it; do not write a second one.
- **I2 (Sonnet) Ukrainian translation.** Simple words for a 14-year-old; mark it for one read by a Ukrainian speaker.

**v3.0**
- **V1 (Opus) Sports classes and exact points.** A separate track for the fitness test; exact points counting as an option,
  after the 2027 rules are checked.

---

## Part 2: Small jobs (from the review of 13 Nov 2026)

Each one is mostly data entry or a small screen change. None needs new scoring logic.
Do them one at a time, in any order. Priority: **P1** helps the kids most, **P3** is tidying.
Liceum jobs (D2–D6, U6) are now scheduled in Part 1; Studia jobs stay here.

## Rules for every task

1. **No personal data** in this repo (it is public). No names, marks or answers of real people, also not in tests or examples.
2. **No new network calls** when the app runs. Allowed today: OpenStreetMap map tiles in Liceum, links that open only when tapped,
   and the site-wide GoatCounter visit counter (kept by Szymon, 21 Nov 2026). No other analytics, no cookies, no browser storage, no CDN scripts or fonts.
3. **Every fact needs a source.** Add the page to the app's `data/sources.json` (`id`, `url`, `title`, `asOf` as `YYYY-MM`, `status`)
   and point to it with `sourceId`. If you cannot confirm a fact on an official page, do not invent it: leave the field empty
   or keep `"status": "check"`.
4. **Do not change scoring** (`core/scoring.js`, `liceum/points.js`, weights in `config.json`) unless the task says so.
5. **Polish only, simple words.** Text is read by a 14-year-old and an 18-year-old. Short sentences. No grading tone
   ("to nie test"). Kids do not want to write: prefer chips, sliders and taps over text fields.
6. **Check before you commit**, from the repo root:
   ```
   node kompas/tests/syntax.mjs && node kompas/tests/run.mjs && node kompas/tests/liceum.mjs
   ```
   All three must exit with 0. For Liceum screen changes also run `python3 kompas/tests/liceum_ui.py` (Polish text must be
   "unchanged"; `--update` only when a Polish text change is wanted). Then open the changed screen at 375 px and 1280 px wide in all three looks
   (`?skin=neon`, `?skin=pop`, none) and make sure nothing is wider than the screen.
   Test people are under "Tryb testowy" on the start screen when the address has `?test`.
7. **After data changes** set `dataVersion` in that app's `data/config.json` to today's date. After screen changes raise the
   last number of `appVersion` and the same number in that app's `index.html` (two places) and in line 1 of `app.js`.
8. One task = one commit. Say in the commit message which task (for example `Kompas backlog D1`).

## Where things are

| What | File |
|---|---|
| Studia areas ("cards") | `kompas/studia/data/opportunities.json` |
| Studia study offers, campuses | `kompas/studia/data/db/pl/krakow/offers.json`, `campuses.json` |
| Studia forces and sectors | `kompas/studia/data/scenarios.json` |
| Studia questions | `kompas/studia/data/questions.json` |
| Liceum schools and classes | `kompas/liceum/data/db/pl/krakow/schools.json` |
| Studia city switch (v5.1.1) | `kompas/studia/data/config.json` → `cities[].live`: only the home city and cities with `"live": true` load and show for users (set by Szymon 30 Dec 2026: Kraków + Warszawa). A city with `"live": false` keeps its data and tests and shows only with `?cities=all` (preview). Turn a city on only when Szymon says so. |
| Liceum waiting schools (P9, v2.9) | same `schools.json` files: a new school without a checked map point gets `"geoPending": true` and `"geoPendingSince": "YYYY-MM-DD"` and no `geo`. The app and tests skip it until the "Geocode schools" Action sets `geo` + `geoChecked` (and Kraków travel times) and removes the flag. Tests fail if the flag is left behind or older than 30 days. |
| Sources | `kompas/studia/data/sources.json`, `kompas/liceum/data/sources.json` |
| Screens | `kompas/studia/app.js`, `kompas/studia/story.js`, `kompas/liceum/app.js` |
| Shared styles (both apps) | `kompas/studia/style.css`, `v11.css`, `skin-neon.css`, `skin-pop.css`; Liceum only: `kompas/liceum/liceum.css` |

---

## Data tasks

### D1 (P1) Studia: local demand for 17 areas
**Why.** 9 of 26 areas say how the Kraków job market looks ("deficyt", "równowaga"…). The other 17 show nothing.
**Areas without it:** rehabilitacja, farmacja, dane-medyczne, inz-biomed, sport, atom, cyber, automatyka, obronnosc, ukraina, ue,
logistyka, woda, laboratorium, media, handel, projektowanie.
**Steps.**
1. Use the newest "Barometr zawodów" for Kraków / Małopolska (barometrzawodow.pl) or the Kraków labour office report already
   used (`sourceId: "krk-orp-2026"`). Add a new source entry if you use a new page.
2. For each area add, next to `whyNeeded`:
   `"demand": { "level": "deficyt" | "równowaga" | "nadwyżka" | "mieszany", "text": "<one plain sentence about Kraków>", "sourceId": "<id>" }`
   Copy the style of `medycyna`. Use "mieszany" when the jobs inside one area differ.
3. If the report has no matching job, skip that area and list it in the commit message.
**Done when** each of the 17 has `demand` or is listed as "no data", and tests pass.
**Status: done in Studia 2.0.0** (16 areas; `inz-biomed` no data).

### D2 (P1) Liceum: four missing school addresses
**Schools:** `lo1`, `lo7`, `lo14`, `lo44` have `"address": null`. The "Dojazd" button then searches by school name only.
**Steps.** Take the address from the school's own website or BIP. Write it like the others: `"ul. Grzegórzecka 24, 31-531 Kraków"`.
Do not touch `geo`.
**Done when** no school has an empty address.

### D3 (P2) Liceum: school websites
**Why.** The plan says "wejdź na stronę szkoły", but the app has no link.
**Steps.**
1. Add `"www": "https://…"` to each of the 48 schools (official site only, `https` when it exists).
2. In `kompas/liceum/app.js`, function `schoolCard` (search `class="scard`), show a small link next to the address:
   `<a href="…" target="_blank" rel="noopener">strona szkoły</a>`, only when `www` is set. Pass the value through `esc()`.
3. In `kompas/tests/syntax.mjs` add a check that every `www` starts with `https://` or `http://`.
**Done when** every school card with a known site shows the link, and it opens in a new tab.

### D4 (P2) Liceum: confirm class data
**Now:** 225 classes; 205 have `"status": "check"`, 45 have no `threshold` (41 in licea, 4 in technika), 80 have no `scored` list.
**Steps (five schools per commit).**
1. Open the school's recruitment page for 2027/28. If it is not published yet, use 2026/27 and keep `"status": "check"`.
2. For each class check: `code`, `label`, `extended` (extended subjects), `scored` (the four subjects counted from the certificate),
   `threshold` and `thresholdYear` (lowest points admitted last year).
3. Subject words to use in `extended` and `scored`: `polski`, `matematyka`, `angielski`, `fizyka`, `informatyka`, `biologia`,
   `chemia`, `geografia`, `historia`, `wos`. Other languages: `j. niemiecki`, `j. francuski`, `j. hiszpański`, `j. włoski`.
4. When everything in a class is confirmed on an official page: `"status": "sourced"`, `"scoredSourced": true`, and `sourceId`
   pointing to that page.
**Done when** the commit message says how many classes moved from "check" to "sourced". Never guess a threshold.

### D5 (P3) Liceum: one spelling for subjects
**Now:** `extended` mixes `angielski` (74×) with `j. angielski` (52×), and `j. polski` (29×) with `język polski` (15×).
The code copes with it (see `scoredSubjects` in `liceum/points.js`), but the data is untidy.
**Steps.** Replace `j. angielski` → `angielski`, `j. polski` and `język polski` → `polski` in `extended` only. Change nothing else.
**Done when** `node kompas/tests/liceum.mjs` prints the same compass lines as before the change.

### D6 (P3) Sources nobody uses
**Studia:** otou-asp-aw, otou-dziennikarstwo-krk, otou-matura, otou-medyczne-krk, uj-kampus, uj-zasady-2026, zse1-bip.
**Liceum:** kurator-kryteria, lo7-oddzialy, otou-harmonogram-2026, otou-punkty, otou-tl14-klasy, radio-2023, zschk-klasy.
**Steps.** For each id search the app folder. If nothing points to it, either attach it where it belongs (for example
`lo7-oddzialy` to the lo7 classes, if the page really covers them) or delete the entry.
**Done when** every source is used at least once. Add that check to `kompas/tests/syntax.mjs`.

### D7 (P3) Studia: newer pay data
**Now:** pay bands (`pay.band` 1–3, `pay.group`) come from GUS, October 2020 (`sourceId: "gus-2020"`).
**Steps.** Find the newest GUS "Struktura wynagrodzeń według zawodów" (published every two years). For each `pay.group` look
up the average pay and compare it with the average for all jobs in the same table. Keep the band a card has now unless the new
table clearly moves that group (band 1 = clearly below the average, 2 = near it, 3 = clearly above). Add the new source and
update `sourceId`. The words "GUS, październik 2020" are written by hand in `studia/app.js` (`payHtml`) and `core/export.js`:
search for `październik 2020` and change both to the new month and year.
**Done when** all cards with `pay` point to the new source, or the task is closed with a note that no newer table exists.
**Status: done in Studia 4.9.0 (17 Dec 2026):** all 42 cards on `gus-2024` (Table 5, `tools/gus_pay_2024.tsv`); `gus-2020` deleted. (The month and year come from the source's `asOf` since v3.x, so no hand-written date was left.)

### D8 (P3) Studia: check one offer
Confirm on the University of Agriculture (URK) site that "Inżynieria i gospodarka wodna" still recruits for 2027/28, and that
its entry in `offers.json` (subjects, length, link) matches. Fix or mark `"status": "check"`.
**Status: marked "check" in Studia 2.0.0**; a hand check on the URK site is still open (Part 3).

---

## Small screen tasks (little logic)

### U1 (P1) Studia: minutes from home as chips
**Status: done in Studia 2.1.0** (20 Nov 2026).
**Where.** `kompas/studia/app.js`, screen "Gdzie chcesz być potrzebny?" (search `data-field="startMin"`). It is a number field.
**Do.** Replace it with chips: `10`, `20`, `30`, `45`, `60`, `90 min`. A tap sets `A.startMin`. Keep the same question text.
Use the existing `chip()` helper and the `data-set="startMin" data-val="30"` pattern used for `privateOk` on the same screen
(check that the handler stores a number; `commute()` does `Number(A.startMin)`, so a string is fine too).
**Done when** the screen has no keyboard input and the commute times in the results still change with the choice.

### U2 (P1) Studia: tap ideas for the three reflection questions
**Status: done in Studia 2.1.0** (20 Nov 2026).
**Where.** `vReflection` in `kompas/studia/app.js`; questions are in `questions.json` → `reflection` (f1, f2, f3).
**Do.** Add to each question in the data a list `"ideas": ["…", "…"]` (5–6 short answers a teenager could tap, for f1 for example
"w sporcie", "grając", "przy muzyce", "pomagając komuś", "ucząc się czegoś nowego"). Show them as chips above the text area.
A tap writes the idea into `A.reflection[q.id]` (tap again = clear). Keep the text area for kids who want to write.
**Done when** all three questions can be answered without typing and the answers appear in the exported file as before.

### U3 (P2) Studia: tap ideas for "Mogę to zrobić, bo…"
**Status: done in Studia 2.4.0** (21 Nov 2026).
**Where.** `data-field="canDo"` (two places in `kompas/studia/app.js`).
**Do.** Under the field show 3 chips built from his own answers, for example
`bo umiem: ${first strength}`, `bo ważne jest dla mnie: ${first value}`, `bo już to robię ${where}`. A tap fills the field.
**Done when** the sentence can be chosen with one tap and still edited by hand.

### U4 (P2) Studia: sport as chips
**Status: done in Studia 2.1.0** (20 Nov 2026).
**Where.** `data-field="sport"` on the "Języki i sport" screen.
**Do.** Chips: siłownia, bieganie, piłka, pływanie, wspinaczka, rower, sztuki walki, taniec, inne, nie trenuję (many can be on).
Store them joined with ", " in `A.sport`, so the export and old files keep working. Keep a short optional text field.

### U5 (P2) Studia: shorter strengths screen on phones
**Status: done in Studia 2.1.0** (20 Nov 2026).
**Now.** After picking 5 strengths, the phone screen shows 5 blocks × 6 chips and is long.
**Do.** Show the "gdzie to widać?" block only for strengths without an answer, plus a one-line summary for the answered ones
(`Języki · w szkole  [zmień]`). `[zmień]` clears `proof` for that strength.
**Done when** a fully answered screen fits in about two phone screens.

### U6 (P3) Liceum: return to the same screen after loading a file
**Now.** Loading a saved file opens the first unanswered step, or the compass. Studia remembers the exact screen (`A.lastScreen`).
**Do.** Copy that idea: store `A.lastScreen` on every screen change, use it in `loadFile` when it is a known screen.

### U7 (P3) Both: read all texts once for tone
Read every screen as the kid would. Fix long sentences, formal words and any sentence that sounds like a grade.
Do not change meaning or numbers. One commit per app, list the changed sentences in the message.

---

## Not for the cheap agent (needs a decision first)

- Bilingual classes (v2.5), sports classes and exact points (v3.0) are now in the Part 1 roadmap, as Opus tasks.
- Map tiles without OpenStreetMap (a static picture of Kraków) if "no outside calls at all" should also cover the map.
- Germany / abroad paths: **no longer low priority**, set by Szymon 9 Dec 2026, see Part 3, v4.2 and v4.3.

---

## Part 3: Kompas Studia roadmap

Started 19 Nov 2026 at `appVersion` 1.1.2. The first release of this cycle is **v2.0**, then v2.1, v2.2 …
Liceum has its own roadmap (Part 1); do not touch Liceum work here, but reuse shared code (`kompas/core`) and keep
`node kompas/tests/liceum.mjs` passing.

### Major goals

Set by the weekend review task (it writes this list; planners keep it and plan minors toward the current goal).

**v5.0 result (4 cities), 29 Dec 2026, after 5.0.0.** The v5.0 goal is met: four cities a kid can pick and compare, with the city filter and train times from Kraków.
City summary from the radar (`tools/coverage_radar.py`, new table "Cities"):

| City | Offers | Private | `check` | Without url | Cards with an offer (of 42) | Campuses | Train time from Kraków |
|---|---|---|---|---|---|---|---|
| Kraków | 154 | 13 | 12 | 2 (`awf-wf`, `zse1-administracja`, allow-list) | 42 | 45 | home |
| Katowice i okolice | 33 | 10 | 12 | 0 | 25 | 23 | yes (usually ~1 h 15 min, fastest 1 h) |
| Warszawa | 33 | 0 | 1 | 0 | 34 | 22 | yes (fastest 2 h 15 min) |
| Wrocław | 11 | 0 | 2 | 0 | 12 | 10 | no (no official time read) |

What the tests prove (`tests/run.mjs`, block "four cities", generic over `config.cities` with `db`): every city has 10 or more offers, each with `url`, `sourceId`,
`requires`, level and length; persona A who picks all 4 cities keeps the same Kraków cards, order, slots and Kraków offers (scoring from Kraków only), and gets a city group
on each of his top cards that has an offer in that city (Katowice 2, Warszawa 2, Wrocław 1 of his top cards); "Tylko publiczne" with all cities hides every private offer
(screen, declaration helper, saved file); the file has the train line for Katowice i okolice and Warszawa and none for Wrocław. Snapshot (30 kids) and `ui_text.py` unchanged.
Click-through (V3, headless Chromium, `?test`, 375 and 1280 px, calm / neon / pop, light and dark, `?lang=ua` and `?lang=en`, persona A + 4 cities, private "tak" and "nie"):
**no bugs found**. No page errors, no page wider than the screen, no empty city group, no "+0 więcej", city names right in all three languages, no private offer visible for
"nie" (they stay in the closed "niepubliczne" fold, as since v4.13), train lines on `dlugosc`/`zasieg` chips, city headings and the file, "Miasto" row in compare,
calendar note for the 3 cities under "Moje uczelnie". V3-b skipped: the "no courses here yet" line already exists on `wyniki` (`app.cityview.none`, v4.20) and in the story
"Kierunki" panel, so no new key. Gaps that stay: Wrocław has nothing for 30 of 42 cards, Warszawa for 16, Katowice i okolice for 17 (lists printed by the radar).

**v6.0 candidates (from v4.11–v5.0, for the weekend review; not ordered, no goals set):**
- Poznań ~25 offers (v6.0 since the 19 Dec review). **Part 1 done in v5.1 (11 offers).** Rest (moved from v5.1): UAM Pedagogika (only specialty or Kalisz entries in the 2027/28 list), UAM Historia sztuki (page refused), PP Architektura and Logistyka (course pages refused), PP Inżynieria biomedyczna (no faculty address read), UPP Weterynaria / Technologia żywności, UEP subjects 2027/28 (annex 1 to resolution 40), UMP fizjoterapia/analityka/dietetyka teaching addresses (now the dean's offices at Bukowska 70).
- Graphics 2: Gemini R04 pictures in the app (v4.17; waits for Szymon to send the brief).
- Private universities in Warszawa and Wrocław (19 Dec review; needs his yes).
- München round 2 (needs his yes).
- Wrocław more public offers: UEW, UPWr, PWr Automatyka / Inżynieria biomedyczna / Energetyka / Lotnictwo (v4.19).
- Wrocław train time; usual (not only fastest) time for Warszawa; other operators for Katowice; S3 times from 17 Feb 2027 (v4.21).
- ~~Warszawa Transport/Logistyka, UW Ukrainistyka, U278 UW 2027/28 rules~~ done in v5.2. Still open for Warszawa: AWF Wychowanie fizyczne and Turystyka i rekreacja (`sport`, `turystyka`; the found AWF rule `U_8…2728.pdf` is the Wydział Rehabilitacji rule only, other AWF pages refused by robots), SGH Zarządzanie (rule page refused), `mowa`, `obronnosc`, `projektowanie`; UW annex 1 changes of 25.11.2026 (Monitor 8014) and 9.12.2026 (Monitor 8026) not read (fetch refused): check them against the 16 UW offers (v5.2).
- AWF and ASP Katowice, WSTI, AG Stosunki międzynarodowe, AWSB Ratownictwo medyczne, AG/AWSB fees (v4.12, v4.14).
- Ignatianum, WSE Tischner, WSEI, official sources for the 4 UAFM medical offers (v4.13).
- `check` clean-up: 15 city offers (Katowice 12, Warszawa 1 (SGGW), Wrocław 2; v5.2 cleared 11 UW) + Kraków 12, once 2027/28 pages are out.
- U-A items: long `kompas` story on phones (~31 screens), small chips in folds; `wyniki` is still ~19 phone screens after v5.3 (first option card is the biggest block). Done in v5.3: campus line once per group, places fold, `sily` fold, header hides on `wyniki` (v4.15, v4.20, v5.3).
- Bugs from V3 not fixed: none.
- UJ thresholds (parked; needs the UJ results in `kompas/tools/`).
- **Current goal: v5.0 = "four cities you can compare" (AGREED by Szymon in the weekend review, 19 Dec 2026).** Szymon: "plan is good, if
  private offers are covered in Kraków and Katowice. If not, do it first before other towns." Check at review: **they are not covered**
  (Kraków has only 4 private offers, all Uniwersytet Andrzeja Frycza Modrzewskiego medical courses; the Ignatianum offer has no `private`
  flag; Katowice i okolice has 0 private offers). So **two private releases come before Warszawa**: v4.13 private Kraków, v4.14 private
  Katowice i okolice. New release order v4.12–v4.21 in "Cities, usability and graphics" (table replaced 19 Dec). v5.0 = Kraków, Katowice
  i okolice (public + private), Warszawa, Wrocław live with the city filter and travel times from Kraków. Poznań, Graphics 2, München
  round 2 (still waits for his yes) and private offers in Warszawa/Wrocław go to v6.0. Details: "v5.0 main improvements: weekend review 19 Dec 2026".
- **Weekend review 26 Dec 2026: PROPOSAL, NOT YET AGREED.** Sent to Szymon at review time (4.18.0); no answer yet. The 18/19 Dec goals stay
  active: planners keep the 19 Dec release order (next: v4.19 Wrocław, v4.20 choosing between cities, v4.21 travel from Kraków, then v5.0).
  Do not plan the proposed v4.22 or move items until Szymon answers. Details: "v5.0 main improvements: weekend review 26 Dec 2026".
- **Weekend review 2 Jan 2027: v6.0 PROPOSAL, NOT YET AGREED.** Sent to Szymon at review time (5.3.0, next major v6.0); no answer yet. The 18/19 Dec goals
  stay active (more cities, with usability and graphics in between; city switch of 30 Dec: only Kraków + Warszawa live). Planners keep the rhythm and may take
  releases from the proposal **only where they already fit those goals** (Warszawa part 4 = city; shorter `wyniki` = usability); do not switch a city on, add
  private Warszawa offers or start München until Szymon says so. Details: "v6.0 main improvements: weekend review 2 Jan 2027".
- **Planner 1 Jan 2027, evening:** 5.2.0 pushed. No mail about Kompas in the last 2 days, no spec-doc comments, no UJ results in `kompas/tools/`, no R04 pictures.
  `ui_text.py` fails: the quarterly GTFS bot (c364917, 1 Jan) wrote Kraków travel data with the buses missing on 28 of 34 campuses (UKEN now "brak danych").
  Rhythm city, city, usability → **v5.3 = Usability 3** (see "v5.3 tasks" at the end of Part 3): B0 good travel data back + a guard in `transport.py`, campus line once
  per group, "Gdzie to jest" fold, `sily` fold, header hides on scroll on `wyniki` (only if time). Next: v5.4 city, unless the weekend review (2 Jan) sets v6.0 goals.
- **Planner 31 Dec 2026, evening:** 5.1.1 pushed (city switch: only Kraków and Warszawa for users, Szymon 30 Dec). No mail about Kompas in the last 2 days, no spec-doc comments,
  no UJ results in `kompas/tools/` (UJ thresholds stay parked), no R04 pictures in `studia/art/` (Graphics 2 still waits). Rhythm after the v5.0 review is city, city, usability,
  so **v5.2 = Cities 7: Warszawa part 3** (see "v5.2 tasks" at the end of Part 3). Reason: after 5.1.1 only Warszawa is a city kids can see, and it has nothing for 16 of 42 cards;
  more hidden Poznań work would not reach any user tonight. The UW 2027/28 rules (resolution 278) are now on `rekrutacja.uw.edu.pl`, so the 11 UW `check` offers can be fixed too.
  Next after v5.2: v5.3 Usability (rhythm), unless the weekend review (2 Jan) sets v6.0 goals first.
- **Planner 29 Dec 2026, evening:** 4.21.0 pushed; no mail about Kompas and no spec-doc comments (the 26 Dec proposal is still not answered, so the 19 Dec
  order stays and v4.22 is not planned). **v5.0 = Review** planned (see "v5.0 tasks" at the end of Part 3): city summary in the radar, a four-cities test, a click-through
  with all 4 cities (bugs only), the v5.0 result and a v6.0 candidate list for the weekend review. No new data, no scoring change, Polish app unchanged. UJ thresholds still parked.
- **Planner 28 Dec 2026, evening:** 4.20.0 pushed; no mail about Kompas and no spec-doc comments (the 26 Dec proposal is still not answered, so the 19 Dec
  order stays). **v4.21 = Travel from Kraków** planned (see "v4.21 tasks" at the end of Part 3): train time Kraków → Katowice, Warszawa, Wrocław from official
  timetable pages only (no official rail GTFS found; community feeds not used), shown on city headings, compare, story city cards, the file and under the `zasieg`
  city chips (the one wanted change for the test kids). No scoring change. UJ thresholds still parked.
- **Planner 27 Dec 2026, evening:** 4.19.0 pushed; no mail about Kompas and no spec-doc comments (the 26 Dec proposal is still not answered, so the 19 Dec
  order stays). **v4.20 = Usability 2: choosing between cities** planned (see "v4.20 tasks" at the end of Part 3) from a 375 px click-through with 3 cities picked
  (`wyniki` 23 phone screens, 63 city groups): city filter chips, city row in compare, calendar note for cities without dates, tab-bar scroll hint; shorter city
  groups only if time. Screen only, no data or scoring change; Polish app for the test kids unchanged. UJ thresholds still parked.
- **Planner 26 Dec 2026, evening:** 4.18.0 pushed; no mail about Kompas and no spec-doc comments (the 26 Dec proposal is not answered, so the 19 Dec
  order stays). **v4.19 = Wrocław** planned (see "v4.19 tasks" at the end of Part 3): switch Wrocław on (`"db": true`), 14–16 public offers (UWr, PWr, UMW, UEW,
  UPWr) from the 2027/28 rules, the rest of Wrocław to v6.0. Data only, no new UI key. UJ thresholds still parked.
- **Planner 25 Dec 2026, evening:** 4.17.0 pushed; no mail about Kompas and no spec-doc comments. **v4.18 = Warszawa part 2** planned (see "v4.18 tasks"
  at the end of Part 3): data only, 14–16 public offers (the 3 moved from v4.16 first: UW Pedagogika, SGH Finanse i rachunkowość, PW Energetyka; then UW, PW MEiL,
  WUM, and SGGW Weterynaria), UW 2027/28 rules for the 6 `check` offers only if time is left. UJ thresholds still parked.
- **Planner 24 Dec 2026, evening:** 4.16.0 pushed; no mail about Kompas and no spec-doc comments. **v4.17 = Graphics 1** planned (see "v4.17 tasks"
  at the end of Part 3): five city line drawings on the city chips, city headings and story city cards; Gemini brief R04 for 3 screens. No data or scoring change. UJ thresholds still parked.
- **Planner 23 Dec 2026, evening:** 4.15.0 pushed; no mail about Kompas and no spec-doc comments. **v4.16 = Warszawa part 1** planned (see "v4.16 tasks"
  at the end of Part 3): switch Warszawa on, city tests for every city, fix the "Warszawa (Warszawa)" campus line, 14–16 public offers (UW, SGH, PW, WUM). UJ thresholds still parked.
- **Coder 22 Dec 2026, night:** 4.15.0 pushed (Usability 1: header in two rows on phones, 44 px tap targets, Katowice card on the compass, city choice on `dlugosc`, softer Katowice line). All five done, nothing moved. Next: v4.16 (Warszawa).
- **Planner 22 Dec 2026, evening:** 4.14.0 pushed; no mail about Kompas and no spec-doc comments. **v4.15 = Usability 1** planned (see "v4.15 tasks"
  at the end of Part 3) from a 375 px click-through: header overlap, tap targets, other cities on the compass, city + private on one screen, softer Katowice line. UJ thresholds still parked.
- **Coder 21 Dec 2026, night:** 4.14.0 pushed (10 private offers in Katowice i okolice). Next: v4.15 Usability 1.
- **Planner 21 Dec 2026, evening:** 4.13.0 pushed; no mail about Kompas and no spec-doc comments. **v4.14 = private Katowice i okolice** planned
  (see "v4.14 tasks" at the end of Part 3): 10–12 private offers, the private test also for cities, a private counter in the city group. UJ thresholds still parked.
- **Planner 20 Dec 2026, evening:** 4.12.0 pushed; no mail about Kompas and no spec-doc comments. **v4.13 = private Kraków** planned
  (see "v4.13 tasks" at the end of Part 3): 12–15 private offers, a test that "Tylko publiczne" hides them all; no scoring change needed. UJ thresholds still parked.
- **Planner 19 Dec 2026, evening:** 4.11.0 pushed; no mail about Kompas and no spec-doc comments since the review. **v4.12 = Katowice i okolice
  part 2** planned (see "v4.12 tasks" at the end of Part 3): 15–17 public offers, radar column per city. UJ thresholds still parked.
- Weekend review 12 Dec 2026: v5.0 proposal written below (not yet agreed; replaced by the agreed 19 Dec goals).
- **Previous goal, kept as the base of the 19 Dec order (Szymon, 18 Dec 2026, 22:00): more cities, then usability and graphics. Translations are done for now.** City order:
  Katowice and surroundings → Warszawa → Wrocław → Poznań, then München round 2 only if he confirms. Usability and graphics releases go between the city releases.
  **Addon 22:10: Katowice and surroundings (GZM) come first, before Warszawa.** Releases v4.11–v4.21, see "Cities, usability and graphics" at the end of Part 3. UJ thresholds are parked until the UJ results files
  are in `kompas/tools/`. The v5.0 proposal of 12 Dec is replaced by this goal (its items 7 "more cities" and 9 "Aleks test" stay welcome).
- **v4.10 (translation check 2) done 17 Dec 2026 (4.10.0).** **Planner 18 Dec 2026, evening:** UJ thresholds still blocked (no UJ results in
  `kompas/tools/`; a web search finds only otouczelnie and opinieouczelniach again), no mail about Kompas in the last 2 days, no comments
  in the spec doc. The translation track has no machine work left that is allowed without Szymon (the leak tests pass on 23 screens and
  the saved file; a native read needs a person; cards and offers in English wait for his ask). So the planner took the one open item
  of the v5.0 proposal that needs no file and no person: **v4.11 = calendar round 2** (open days 2027 are usually announced in
  December–January) **+ K3** (cut from v4.4) **+ the double back arrow** (seen in v4.4). UJ thresholds are now **v4.12** (renumbered, content unchanged).
- **v4.9 (GUS 2024 pay) done 17 Dec 2026 (4.9.0)**, at Szymon's request in the session: next in the table is v4.10 (UJ thresholds, needs the UJ results pages).
- **Planner 17 Dec 2026, evening:** UJ thresholds still blocked (no UJ results in `kompas/tools/`; a web search finds only otouczelnie
  and opinieouczelniach, not UJ's own pages), no mail about Kompas in the last 2 days and no comments in the spec doc. The other "next week"
  items need a person (5, 9) or pages that did not open (2, rest of 6). The translated versions are Szymon's top priority, and v4.8 left
  one known leak: **the saved file (export) still has Polish text in UA and EN** (band, and the node tests never build the file in
  `ua` or `en`). So **v4.10 = translation check 2: the saved file in UA and EN**. UJ thresholds are now **v4.11** (renumbered, content unchanged).
- **v4.8 (translation check) done 16 Dec 2026 (4.8.0).** **Planner 16 Dec 2026, evening:** still no `*.xlsx` and no UJ results in `kompas/tools/`, no mail and no spec-doc comment from Szymon.
  The "next week" items left need a person (5, 9) or pages that do not open (2, rest of 6). The check found Polish text in the UA and
  EN screens (fit band; 6 screens never checked), so **v4.8 = translation check** (the translated versions are Szymon's top priority).
  GUS pay is now **v4.9**, UJ thresholds **v4.10** (renumbered, content unchanged).
- **Planner 15 Dec 2026, evening:** still no `*.xlsx` and no UJ results in `kompas/tools/`, no mail and no spec-doc comment from Szymon.
  All "this week" items of the v5.0 proposal are done or blocked (4 done, 1 blocked, 3 done for UEK and no PK/UKEN formula, 8 done).
  The first "next week" item that needs no file and no person is **6: Ukraine stream round 2** (the X6 list of v3.7). It is also the
  translation/Ukrainian track Szymon put first on 24 Nov. So it is **v4.7**. GUS pay is now **v4.8**, UJ thresholds **v4.9**
  (renumbered, content unchanged).
- **Planner 14 Dec 2026, evening:** GUS pay and UJ thresholds still blocked (no `*.xlsx` and no UJ results in `kompas/tools/`, no mail
  and no spec-doc comment from Szymon). Item 3 of the v5.0 proposal is done for UEK; PK and UKEN had no public formula on 13 Dec. So the
  planner took the next "this week" item, **8: abroad round 2** (English-taught Kraków courses, UKEN Stosunki międzynarodowe = A3, one
  more offer per foreign city), as **v4.6**. GUS pay is now **v4.7**, UJ thresholds **v4.8** (renumbered, content unchanged).
- **Planner 13 Dec 2026, evening:** GUS pay and UJ thresholds still blocked (no files, no answer from Szymon), so, as the v5.0
  proposal allows, the planner took its next "this week" item that is not blocked (3: points estimate beyond AGH), cut to **UEK only**
  (its rule is public and simple), as **v4.5**. GUS pay is now **v4.6**, UJ thresholds **v4.7** (renumbered, content unchanged).
- **Planner 12 Dec 2026, evening:** GUS pay and UJ thresholds are still blocked (no files), so, as the v5.0 proposal allows, the planner took its first "this week" item (4: recruitment calendar 2027 + open days) as **v4.4**. GUS pay is now **v4.5**, UJ thresholds **v4.6** (renumbered, content unchanged).
- **v4.0 part 1 (points estimate for AGH) done 5 Dec 2026 (4.0.0); v4.1 (official `url` for the 27 offers, Plan B) done 6 Dec 2026 (4.1.0).**
- **Next (Szymon, 9 Dec 2026, evening): v4.2 languages, European studies and a wider "Gdzie" screen, then v4.3 study offers in Germany and Great Britain.**
  Then v4.4 GUS 2024 pay (was v4.2, waits for the XLSX in `kompas/tools/`) and v4.5 UJ thresholds (was v4.3).
- **Current goal (Szymon, 24 Nov 2026, 15:45): the Ukrainian version of Studia, top priority.** Order he gave: (1) the main UI, (2) the questions,
  (3) courses (directions) and university descriptions, (4) a data stream that finds universities with a Ukraine-related education or a
  dedicated diploma. Releases v3.1–v3.6, see "Ukrainian version" below. The UI/UX items 10, 7, 11 move behind it (v3.7), travel from the
  centre is v3.8, the parent summary v3.9. **Exact thresholds, GUS pay and the points estimate wait for v4.0** (Szymon, 24 Nov).
  The card test is done: 3.0.0 has 42 of 42 cards in some test kid's top 3 (kids A–AD).
- Previous goal, done: **Studia waves (3.0.0, 21 Nov 2026):** every field at level 3 or more, every card in a test kid's top 3. Liceum waves continue in Part 1.
- Previous goal (changed by Szymon, 21 Nov 2026, 15:13): cover all study directions, in three waves (see "Coverage waves" at the top of this file), then v3.0 as the review.
- Previous goal (agreed in the weekend review, 21 Nov 2026), still valid after the waves: v3.0. **A wider compass and a choice before the
  declaration.** The cards cover the whole range of what kids like (also media, digital media, commerce), and by 7 Feb 2027
  Aleks can see which rozszerzenie opens his liked directions, star offers and compare them. Every fact still needs a fresh source.
- Previous goal (trustworthy Kraków facts) is kept as a rule, not as the main goal: items 5–6 finish it.

#### v3.0 main improvements (agreed 21 Nov 2026, in priority order)

**Reordered again 24 Nov 2026:** Ukrainian version first (v3.1–v3.6); items 10, 7, 11 (screen) = v3.7; item 12 = v3.8; item 9 = v3.9; items 5, 6, 8 = **v4.0**.

**Reordered 21 Nov 15:13.** Item 1 is now the three coverage waves (v2.7–v2.12). Items 5 (UJ thresholds, in v2.9) and 6 (GUS pay, in each Data release) and the data part of item 11 (`url` per offer; every new offer gets one) run inside the waves. The UI/UX and functionality items move after v3.0: **v3.1 UI/UX** = items 10, 7 and the screen part of 11; **v3.2 Functionality** = items 12 and 8; **v3.3 UI/UX** = item 9. Old "this week / next week" dates no longer apply.

**This week (from 22 Nov):**
1. [~] **Study directions review + media, digital media, commerce + broader interest cards** (Szymon's idea, top priority; 1a and 1b for media/commerce done in 2.3.0, rest waits for Szymon's pick) — Data + Functionality · L · Opus + Sonnet.
   Today 26 cards, mostly health, tech and security; "Co lubisz robić" has 23 activities, few for media, commerce, art, business.
   - a) Opus (Data night): map all study directions (Polish fields and disciplines + what Kraków universities really offer),
     table "covered / thin / missing" against the 26 cards. Write it in this file as a proposal of new or split cards
     (at least: digital media / games / UX, deeper media and commerce/marketing/business) and of new activity and situation
     cards for a broader centre of interest. **Szymon confirms the list** before code (ask in the plan; until then do b only for
     media, digital media and commerce).
   - b) Sonnet (Data): add the confirmed cards with Kraków offers, `requires`, sources; fill `media`, `handel` (offers, demand, pay).
   - c) Opus (Functionality/UI): add the new activity and situation cards (taps only) so each card can be reached; keep the
     scoring balanced (no card unreachable, no card always on top; test with the personas); tests in `tests/run.mjs`.
2. [x] **Declaration helper before 7 Feb 2027:** which rozszerzenie opens most of his liked directions — Functionality · M · Opus — **done in 2.2.0**
3. [x] **Star an offer:** kept in the saved file and listed in the export — Functionality · S · Sonnet — **done in 2.2.0**

**Next week (from 29 Nov):**
4. [x] **Compare 2–3 starred offers** side by side (done in 2.4.0) (subjects, threshold, length, commute) — UI/UX · M · Opus
5. UJ + UJ CM 2026 thresholds from UJ's own results pages (22 offers; v2.0 ST2 rest) — Data · M · Opus
6. GUS 2024 pay for the last 22 cards, then delete `gus-2020` (v2.0 ST3 rest) — Data · S · Sonnet
7. Sources page (all sources with `asOf`, like Liceum v2.7.1) + "Mogę to zrobić, bo…" chips (U3) — UI/UX · S · Sonnet
8. Points estimate: tap expected matura % → his points per offer next to the 2026 threshold — Functionality · L · Opus
9. [x] Parent summary: one printable page for the family table — UI/UX · M · Opus — **done in 3.10.0** (`#/rodzic`)

**Added by Szymon, 21 Nov 14:43 (plan for v3.0):**
10. **Strengths as the foundation of the compass** — UI/UX · M · Opus. On the story's compass (`#s-kompas`, `sceneSvg` in
    `studia/story.js`) the strengths sit too close to the circle. Draw them a little apart, below the compass, as a base or
    foundation the directions grow from (e.g. a row of stones or a plinth with the 5 strengths, thin lines rising to the needle's
    directions). Keep the scroll steps and the highlight of inputs; check 375 and 1280 px in three looks.
11. **A link under each university or school, right in the "Kierunki" view** — Data + UI/UX · M · Sonnet (data) + Opus (screen).
    Today the study detail opens only after a tap on the road. Data: an official page `url` per offer (course or recruitment page of
    the university, not otouczelnie), 81 offers, as a new field next to `sourceId`; test that every offer has an http(s) `url`.
    Screen: under each study on the road and in the panel, the university and a visible "strona kierunku ↗" link (new tab), without
    opening the detail first. Same in the one-page report.
12. **Travel time counted from the centre, not from home** — Functionality · M · Opus. Today: "minutes from home to Dworzec Główny"
    plus the campus time from Dworzec. This penalises families living outside the centre (Szymon: "to not bias against żelków").
    New: the kid picks the start point, **Rynek Główny** or **Dworzec Główny** (chips), and times are shown as "z Rynku ok. 18–24 min";
    home minutes are no longer added (old files keep `startMin` but it is not used; a one-line note says so). Data: compute
    `fromRynek` next to `fromHub` with `kompas/tools/transport.py` from the stored Kraków GTFS (same method, stop "Rynek Główny" /
    nearest stops). Also in the compare table, "Kraków" map section and export.

**For v4.0 (set by Szymon 24 Nov 2026):** exact thresholds (item 5, SD5 UJ and UJ CM), GUS 2024 pay (item 6 and ST5), the points estimate (item 8).

#### v6.0 main improvements: weekend review 2 Jan 2027 (PROPOSAL, NOT YET AGREED)

> **Proposal only.** Sent to Szymon on 2 Jan 2027 (in the review session, with a phone notification); no answer yet. Until he answers, the 18/19 Dec
> goals stay the active plan (see Major goals). No priorities are set for him.

State at review: `appVersion` 5.3.0 (next major v6.0); v4.19–v5.3 all pushed (`origin/main` e566fdc). Offers per city (radar): **Kraków 154 on 42 of 42 cards**
(13 private, 12 `check`); **Warszawa 33 on 34 cards** (public only, 1 `check`); **Katowice i okolice 33 on 25 cards** (10 private, 12 `check`); **Wrocław 11 on 12 cards**;
**Poznań 11 on 11 cards**. Live for kids (city switch 5.1.1): Kraków + Warszawa only. Train times from Kraków: Katowice i okolice, Warszawa (not Wrocław, Poznań).
Usability: v5.3 fixed the broken Kraków bus data (bot guard) and shortened `wyniki` (13 790 px at 375 px, ~19 phone screens) and `sily`; open U-A: first option card
on `wyniki` is the biggest block, `kompas` story ~31 screens, footer still "grudzień 2026". Graphics: city drawings (v4.17) live; Graphics 2 waits for the R04 brief.
No UJ results in `kompas/tools/` (UJ thresholds stay parked). No spec-doc comments.

1. Warszawa part 4: AWF (sport, turystyka), SGH Zarządzanie, UW annex changes (25.11, 9.12.2026), the last 8 empty Warszawa cards. Data · M · Opus
2. Private universities in Warszawa (Koźmiński, SWPS, Vistula, Łazarski). Data · M · Sonnet + Opus (needs his yes)
3. Katowice i okolice on for kids: clear its 12 `check` offers (2027/28 pages), then `"live": true`. Data · S · Opus (needs his yes)
4. Shorter `wyniki` on phones: compact first option card (goal under 12 phone screens). UI · M · Opus
5. Shorter `kompas` story on phones (~31 screens today). UI · M · Opus
6. Graphics 2 without Gemini: a simple line map of Poland with the 5 cities and train times from Kraków (`zasieg`, compare). Graphics · M · Opus
7. Travel: usual train time for Warszawa, Wrocław time, S3 times from 17 Feb 2027; then local times inside Warszawa (Centralna → campus). Functionality · M · Opus
8. Before the 7 Feb 2027 declaration: Aleks test round with Warszawa (taps fits / does not fit), fix what he finds. UI · S · Opus (needs Aleks)
9. Poznań part 2 + Wrocław part 2 (hidden until switched on). Data · L · Sonnet + Opus
10. Small fixes: footer date, 2027/28 pages for the 12 Kraków `check` offers. Data · S · Sonnet

**Proposed split.** This week (3–9 Jan): 8 → 1 → 4 → 3 (only with his yes). Next week (10–16 Jan): 2 (with his yes), 6, 7, 5, then 9 and 10.
**Proposed v6.0:** "Warszawa complete, shorter phone screens, Aleks test before 7 Feb".

**Questions sent to Szymon (2 Jan):** (1) top items; (2) what to drop; (3) is the split fine; (4) München round 2 yes/no; (5) private universities in Warszawa
yes/no (Katowice private done in v4.14); (6) travel times outside Kraków: train from Kraków only / also local / stop; (7) which cities kids should see
(Kraków + Warszawa only, or also Katowice / Wrocław / Poznań); (8) is the proposed v6.0 right.

#### v5.0 main improvements: weekend review 26 Dec 2026 (PROPOSAL, NOT YET AGREED)

> **Proposal only.** Sent to Szymon on 26 Dec 2026; no answer yet. Until he answers, the 19 Dec order below stays the active plan.

State at review: `appVersion` 4.18.0 (next major v5.0). This week shipped v4.12–v4.18 (all pushed). Offers per city:
**Kraków 154 offers on 42 of 42 cards** (13 private); **Katowice i okolice 33 offers on 25 cards** (10 private); **Warszawa 25 offers on
26 cards** (public only); Wrocław, Poznań 0. 36 offers are `check` (12 per city; 2026/27 pages only). Private condition of 19 Dec met
(v4.13, v4.14). Usability 1 (v4.15) done; open U-A items: results page ~20 phone screens (46 Warsaw campus lines with Warszawa picked),
9-tab bar without a scroll hint, two-row header. Graphics 1 (v4.17) done; Gemini brief R04 waits for Szymon to send. No UJ results in
`kompas/tools/` (UJ thresholds stay parked). No spec-doc comments.

1. Wrocław ~25 public offers (UWr, PWr, UEW, UMW, UPWr) (= v4.19). Data · L · Sonnet + Opus
2. Choosing between cities: city filter chips, city in compare and calendar (= v4.20). UI · M · Opus
3. Travel from Kraków: "z Krakowa pociągiem ok. X min" per city, offline (= v4.21). Functionality · M · Opus
4. **NEW:** shorter results page on phones: group by city, fold long campus lists (with v4.20). UI · M · Opus
5. **NEW:** small usability fixes from U-A: tab-bar scroll hint, shorter `sily`, header hides on scroll (= proposed v4.22). UI · S · Opus
6. **NEW:** `check` clean-up: 2027/28 rules for the 36 `check` offers where pages are out (UW resolution 278 first). Data · M · Sonnet + Opus
7. **NEW:** gaps: PW Logistyka, UW Ukrainistyka, AWF and ASP Katowice. Data · S · Sonnet
8. Graphics 2: Gemini R04 pictures in the app (only after Szymon sends the brief and saves the images). Graphics · S · Opus
9. Private universities in Warszawa (Koźmiński, SWPS, Vistula …) (needs his yes). Data · M · Sonnet
10. Aleks test round with cities. UI · S · Opus (needs Aleks)

**Proposed split.** This week (27 Dec–2 Jan): 1 (v4.19) → 2 + 4 (v4.20) → 3 (v4.21) → 5 (v4.22) → v5.0 review.
Next week (towards v6.0): 6, 7, 8, 9, 10, then Poznań; München round 2 only with his yes.

**Questions sent to Szymon (26 Dec):** (1) top items; (2) what to drop; (3) is the split fine; (4) München round 2 yes/no;
(5) private universities in Warszawa (and later Wrocław) yes/no; (6) travel times outside Kraków: train from Kraków / also local / both / none;
(7) is "four cities you can compare" still the right v5.0.

#### v5.0 main improvements: weekend review 19 Dec 2026 (AGREED 19 Dec 2026)

> **Agreed.** Szymon answered on 19 Dec 2026: "plan is good, if private offers are covered in Kraków and Katowice. If not, do it first
> before other towns." Private offers are not covered (see Major goals), so item 8 is **narrowed to Kraków and Katowice i okolice and moved
> up, before Warszawa** (v4.13, v4.14). Private universities in Warszawa and Wrocław: v6.0. Not answered, so the plan's own reading stays:
> München round 2 is v6.0 and still needs his yes (v4.20 München slot removed); item 7 travel times = train or bus time **from Kraków**
> to each city (option a), computed offline from official timetables. The release order is in "Cities, usability and graphics".

State at review: `appVersion` 4.11.0 (next major v5.0). Offers per city: **Kraków ~132 offers on 42 of 42 cards** (+13 outside Kraków:
abroad 11, Gdańsk 1, Rzeszów 1); **Katowice i okolice 9 offers on 9 of 42 cards** (edukacja, finanse, historia-sztuki, logistyka,
mechanika, media, prawo, psychologia, software); Warszawa, Wrocław, Poznań 0. Usability audit (v4.13) and Graphics 1 (v4.15) not run yet;
U-A notes so far: double back arrow, 1–3 px overflow, Katowice campus line "trzeba się przeprowadzić". Last art: 4.1.2/4.1.3 (Gemini R01b–R03).
No UJ results in `kompas/tools/` (UJ thresholds stay parked).

1. Katowice i okolice complete: 3 SUM offers (from v4.11) + ~20 GZM offers, radar column per city (= v4.12). Data · M · Sonnet + Opus
2. Usability audit 1 at 375 px, fix top 5 (= v4.13). UI · M · Opus
3. Warszawa ~35 offers (UW, PW, SGH, WUM) in two releases (= v4.14, v4.16). Data · L · Sonnet + Opus
4. Graphics 1: city line drawings on chips and headings, Gemini brief R04 (= v4.15). Graphics · M · Opus
5. Choosing between cities: city filter, city in compare and calendar (= v4.18). UI · M · Opus
6. Wrocław ~25 offers (= v4.17). Data · L · Sonnet + Opus
7. **NEW:** travel times outside Kraków (e.g. train time from Kraków to Katowice, computed offline, no new network call). Functionality · M · Opus
8. **NEW:** private universities in Katowice and Warsaw (WSB, SWPS, Koźmiński …) with a "niepubliczna · płatna" badge. Data · M · Sonnet
   **Agreed form (19 Dec):** private offers in **Kraków and Katowice i okolice first, before any other town** (= v4.13, v4.14). The app already
   has `private: true`, `cost`, the `privateOk` question and the "płatne" flag (`core/scoring.js` line 207), so these are data releases.
9. Poznań ~25 offers (= v4.19). Data · L · Sonnet + Opus
10. Aleks test round with cities (fits / does not fit, fixes). UI · S · Opus (needs Aleks)

~~Proposed split~~ (replaced). **Agreed order (19 Dec):** **this week (20–26 Dec):** 1 (Katowice part 2, v4.12) → 8 Kraków private (v4.13)
→ 8 Katowice private (v4.14) → 2 usability (v4.15). **Next week (27 Dec–2 Jan):** 3 Warszawa (v4.16, v4.18) → 4 graphics (v4.17) → 6 Wrocław
(v4.19) → 5 choosing between cities (v4.20) → 7 travel from Kraków (v4.21).
**v5.0 = "four cities you can compare"**: Kraków and Katowice i okolice (public + private), Warszawa, Wrocław, with the city filter and travel
times from Kraków (items 1–8; 10 if Aleks has time). **v6.0:** 9 Poznań, Graphics 2, private offers in Warszawa and Wrocław, München round 2 (only with his yes).

**Questions sent to Szymon (19 Dec):** (1) top items; (2) what to drop; (3) is the split fine; (4) München round 2 yes/no;
(5) private universities in Katowice and Warsaw yes/no; (6) travel times outside Kraków: train from Kraków / local / both / none;
(7) is "four cities you can compare" the right v5.0.

#### v5.0 main improvements: weekend review 12 Dec 2026 (PROPOSAL, NOT YET AGREED; replaced by the 19 Dec proposal)

> **Proposal, not yet agreed.** Sent to Szymon on 12 Dec 2026 with 5 questions; no answer yet. The active goals stay as they
> are (Major goals above: v4.4 GUS pay, v4.5 UJ thresholds, both waiting for files from Szymon). Planners may use the order below
> only when the active items are blocked. Everything else waits for Szymon's yes.

State at review: `appVersion` 4.3.0 (v4.0 shipped 5 Dec, so the next major is v5.0). Translation track v3.1–v3.7 all live, no native
reader yet (UA or EN; `studia/i18n/REVIEWED.md`). Points estimate covers the 11 AGH offers only. 25 cards still on `gus-2020`.
7 offers abroad (München, Augsburg, London, Edinburgh). No GUS XLSX and no saved UJ results in `kompas/tools/`.

1. GUS 2024 pay for the 25 cards on `gus-2020` and the 12 without pay, then delete `gus-2020` (= v4.4). Data · S · Sonnet (needs the XLSX)
2. UJ + UJ CM 2026 thresholds, UJ in the points estimate (= v4.5). Data + Functionality · L · Opus + Sonnet (needs UJ pages saved)
3. Points estimate for UEK, PK, UKEN where the rules and 2026 thresholds are public. Functionality · M · Opus
4. Recruitment calendar 2027 (declaration 7 Feb, matura May, sign-ups June–July) as a simple timeline + open days 2027 per university, also on `#/rodzic`. Data + UI · M · Sonnet + Opus
5. Translation check: a native reader goes through `review-ua.md` and `review-en.md`, fixes applied, AI notice removed. M · Sonnet (needs a person)
6. Ukraine stream for every university (v3.7 covered 7), plus the 3 open questions of "Ukrainian version". Data · M · Opus
7. More Polish cities: Katowice and Warsaw offers for the top cards. Data · L · Opus + Sonnet
8. Abroad round 2: `teachLang` badge on Kraków courses taught in English, UKEN Stosunki międzynarodowe (A3), 1–2 more offers per city. Data · M · Sonnet
9. Aleks test round: Aleks opens his saved file in 4.3, taps "fits / does not fit", fixes for what he flags. UI · S · Opus
10. French interface (`?lang=fr`, as v3.4 English). UI · M · Sonnet + Opus

Proposed split. **This week (13–19 Dec):** 4 → 1 → 3 → 8 (1 only if the XLSX is there). **Next week (20–26 Dec):** 2, 9, 5, 6.
**v6.0:** 7, 10. Older proposal of 5 Dec (below) is replaced by this one; its items 1–3 shipped or are v4.4/v4.5.

**Questions sent to Szymon (12 Dec):** (1) top items; (2) what to drop; (3) is the split fine; (4) can he save the GUS XLSX and
UJ results pages in `kompas/tools/`; (5) the Ukrainian open questions: who reads UA and EN, who the reader is, "ukraiński" as a
skill for Polish speakers.

#### v4.0 main improvements: weekend review 5 Dec 2026 (PROPOSAL, NOT YET AGREED; replaced by the 12 Dec proposal)

> **Proposal, not yet agreed.** Sent to Szymon on 5 Dec 2026, with no answer so far. Planners keep the agreed v4.0 core above
> (thresholds, pay, points estimate) as the active goal. They may use the order below for those three items only. Items 4–10 wait
> for Szymon's yes.

State at review: `appVersion` 3.10.0. The translation track v3.1–v3.7 is all live. No native reader yet (`studia/i18n/REVIEWED.md`).
11 of 126 offers have a 2026 threshold (AGH only). 25 of 42 cards still use `gus-2020` pay. 27 offers have no official `url`.

1. Exact 2026 thresholds: UJ and UJ CM, then UEK, PK and UKEN where they publish them (item 5, SD5). Data · L · Opus + Sonnet
2. GUS 2024 pay for the 25 cards still on `gus-2020`, then delete `gus-2020` (item 6, ST5). Data · S · Sonnet
3. Points estimate: taps for the expected matura %, per offer "ok. X z 1000 · próg 2026: Y". AGH first (plan "Points estimate" above), then UJ (item 8). Functionality · L · Opus
4. Official `url` for the 27 offers cut from v3.8. Data · S · Sonnet
5. Open days 2027 per university, a short "coming up" list, also on `#/rodzic`. Data + UI · M · Sonnet + Opus
6. Recruitment calendar 2027 (declaration 7 Feb, matura May, sign-ups June–July) as a simple timeline. UI · S · Sonnet
7. Translation check: a native reader goes through `review-ua.md` and `review-en.md`, the fixes are applied and the AI notice is removed. M · Sonnet (needs a person)
8. More cities: Katowice and Warsaw offers for the top cards. Data · L · Opus + Sonnet
9. Ukraine stream for every university (v3.7 covered 7), plus the 3 open questions of "Ukrainian version". M · Opus
10. French interface (`?lang=fr`, as v3.4 English). M · Sonnet + Opus

Proposed split. **This week (6–12 Dec):** 2 → 1 → 3 → 4. **Next week (13–19 Dec):** 5, 6, 7, 8. **v5.0:** 9, 10.
Also later: open days 2027 (dropped from v3.0 by Szymon); more Kraków offers beyond item 1; other cities
(Katowice, Warsaw; Munich/Augsburg phase 2); U7 tone read; URK check if still open.

Planners: pick the next item of this list that fits tonight's focus (Data → UI/UX → Functionality). If nothing in "this week"
fits the focus, take the first "next week" item that does.
### Release rules

- **One release at a time, in order.** Every version is committed, pushed and live on GitHub Pages before the next one is planned.
  If the last planned release is not pushed yet, the planner does not plan a new one.
- **Version number.** Set the release number (for example `2.0.0`) in all places Studia shows it: `appVersion` in
  `kompas/studia/data/config.json`, two places in `kompas/studia/index.html` (meta description and `class="ver"`), and line 1
  of `kompas/studia/app.js`. Search the old number in `kompas/studia` to be sure none is left. Fixes inside a release raise the last number.
- **Agents.** **Sonnet** = data entry and small screen changes with clear rules, a source for every fact and a test to pass.
  **Opus** = new structure in code or data, scoring, design choices, research where the method must be decided.
  At the end of each release an Opus agent reviews the Sonnet work (tests, click-through at 375 px and 1280 px in three looks) before the push.
- **Focus by rotation:** Data → UI/UX → Functionality → Data … Skip a focus only when nothing useful is left in it (say why in the plan).
  **Suspended 24 Nov 2026:** the order of releases v3.1–v3.9 is fixed by the release table below (Ukrainian track first); the rotation applies again after v4.0.
  **From 18 Dec 2026 (Szymon):** rhythm city, city, usability, city, graphics, city, city, usability … as in the release table (v4.11–v4.21). No translation releases.
- **Spec doc.** After each release add a short "Kompas Studia vX.Y.0" section to the spec doc ("Kompas – study & school choice app (spec)").
- The rules for every task (Part 2) apply: no personal data, no new network calls, a source for every fact, one task = one commit.
- **Liceum work may run the same night** (it also edits `kompas/studia/data/sources.json` in D9). `git pull --rebase` before
  starting and before pushing; keep both sides when merging.

### Releases

| Version | Focus | Main content | Agent | Status |
|---|---|---|---|---|
| v2.0 | Data | Kraków job demand for the 17 missing areas (D1); 2026 thresholds for UJ, UJ CM and AGH offers; newer GUS pay (D7); URK offer check (D8) | Sonnet + Opus | pushed 19 Nov 2026 as 2.0.0 (some items moved, see below) |
| v2.1 | UI/UX | Fewer keyboards: minutes from home as chips (U1), tap ideas for the reflection questions (U2), sport as chips (U4), shorter strengths screen on phones (U5) | Sonnet + Opus | pushed 20 Nov 2026 as 2.1.0 |
| v2.2 | Functionality | Star an offer (v3.0 item 3) and the declaration helper (v3.0 item 2) | Sonnet + Opus | pushed 21 Nov 2026 as 2.2.0 (built in the afternoon, at Szymon's request) |
| v2.3 | Data | Study directions map + card proposal (1a); digital media card and media/commerce offers (1b, part) | Opus + Sonnet | pushed 21 Nov 2026 as 2.3.0 (afternoon, at Szymon's request) |
| v2.4 | UI/UX | Compare 2–3 starred offers (v3.0 item 4); "Mogę to zrobić, bo…" chips (U3); a games/UX tap card (1c, agreed part) | Opus + Sonnet | pushed 21 Nov 2026 as 2.4.0 (afternoon, at Szymon's request) |
| v2.6 | Data + questions (top priority, Aleks's feedback) | New cards: sea and oceans, aviation, travel and tourism, art history; 4 offers (UG Gdańsk, PRz Rzeszów, UEK, UJ); 4 activities, 1 situation, 2 strengths; "historia sztuki" as a matura subject; offers outside Kraków | Opus | pushed 21 Nov 2026 as 2.6.0 |
| v2.5 | UI/UX + questions | Illustrations (pictograms on every activity and situation card, 5 more screen illustrations); question review for a broader range of interests (7 tap cards, 2 situations); fix: road line crossing the "Gdzie się uczyć" caption | Opus | pushed 21 Nov 2026 as 2.5.0 (Szymon replaced the points plan, 21 Nov 13:57) |
| v2.7 | Data (wave 1) | Cards Prawo i administracja, Architektura i budownictwo, Mechanika/materiały/produkcja, Edukacja i nauczanie with Kraków offers, sources, `url`, demand and GUS pay | Opus + Sonnet | pushed 21 Nov 2026 as 2.7.0 (afternoon, Szymon: "implement") |
| v2.8 | Questions + functionality (wave 1) | Activity and situation cards, test kids and reachability test for the 4 cards | Opus | pushed 21 Nov 2026 as 2.8.0 |
| v2.9 | Data (wave 2) | Cards Społeczeństwo/polityka/praca socjalna, Nauka i badania, Sztuka/muzyka/scena, Historia/kultura/dziedzictwo; UJ thresholds (item 5) | Opus + Sonnet | pushed 21 Nov 2026 as 2.9.0 (Szymon: "next wave"); UJ thresholds moved to v2.11 |
| v2.10 | Questions + functionality (wave 2) | Same for the 4 wave 2 cards; entrance exam tag for arts | Opus | pushed 21 Nov 2026 as 2.10.0 |
| v2.11 | Data (wave 3) | Cards Żywienie i dietetyka, Weterynaria/zwierzęta/rolnictwo, Geografia/przestrzeń/planowanie; deeper Sport and Turystyka | Opus + Sonnet | pushed 21 Nov 2026 as 2.11.0 |
| v2.12 | Questions + functionality (wave 3) | Same for the wave 3 cards | Opus | pushed 21 Nov 2026 as 2.12.0 |
| v3.0 | Review | Radar at level 3; spec doc; declaration helper checked with all cards; every card in a top 3 (10 test kids), demand and pay gaps, open offers (Politologia, Praca socjalna, 11 `check`), UJ thresholds if reachable | Opus + Sonnet | pushed 21 Nov 2026 as 3.0.0 (SD5 UJ thresholds and pay for 12 cards moved to v4.0 on 24 Nov) |
| v3.1 | Ukrainian 1a: foundation | `core/i18n.js`, texts out of the code into `pl.json` (Polish unchanged), language switch, `lang` in the file, Cyrillic fonts | Opus | **done 24 Nov 2026 (3.1.0)** |
| v3.2 | Ukrainian 1b: main UI | Ukrainian interface texts, glossary page, layout check, review sheet for a native reader | Sonnet + Opus | **done 24 Nov 2026 (3.2.0)** |
| v3.3 | Ukrainian 2: questions | Activities, situations, strengths, dimensions, scenarios, doubts and reflection prompts | Sonnet + Opus | **done 24 Nov 2026 (3.3.0)** |
| v3.4 | English (set by Szymon 24 Nov 2026, 17:19) | Interface, questions, strengths, dimensions, scenarios and the glossary in English (`?lang=en`, third chip EN); cards, offers and universities stay Polish | Sonnet + Opus | **done 24 Nov 2026** |
| v3.5 | Ukrainian 3a: directions | 42 cards (all texts); university names stay Polish in every language (Szymon, 24 Nov evening) | Sonnet + Opus | **done 24 Nov 2026 (3.5.0)** |
| v3.6 | Ukrainian 3b: studies | 126 offers (name, notes, next steps), subject names in `requires`, declaration helper and compare in Ukrainian | Sonnet + Opus | **done 25 Nov 2026 (3.6.0)** |
| v3.7 | Ukrainian 4: Ukraine data stream | Research and tags for Ukraine-related education and dedicated diplomas, filter and badges, certificate route page | Opus + Sonnet | **done 26 Nov 2026 (3.7.0)**; trimmed (7 big Kraków universities, no new card); moved items in X6 |
| v3.8 | UI/UX (was v3.1) | Links in Kierunki with an official `url` per offer (11), strengths as the foundation (10), sources page (7) | Opus + Sonnet | **done 27 Nov 2026 (3.8.0)**; url for UJ, UJ CM, AGH, UEK, UKEN (58); 27 offers without url moved (Y-cut) |
| v3.9 | Functionality (was v3.2) | Travel time from Rynek or Dworzec (12) | Opus | **done 3 Dec 2026 (3.9.0)**; nothing moved |
| v3.10 | UI/UX (was v3.3) | Parent summary (9) | Opus + Sonnet (strings) | **done 4 Dec 2026 (3.10.0)**; nothing moved |
| v4.0 | Major, part 1: points estimate (8) | Points estimate for the 11 AGH offers that already have a sourced 2026 threshold: AGH formula as data, taps for the expected matura %, line per offer, compare row, export (split 5 Dec 2026, see "v4.0 tasks") | Opus + Sonnet (strings) | **done 5 Dec 2026 (4.0.0)**; parent tip inside the open block (not in "Dla rodzica"); Fizyka techniczna P1/P2 from a page still dated 2026/2027 (source `check`) |
| v4.1 | Major, part 2: offer urls (item 11 rest) | Official `url` for the 27 offers cut from v3.8 (Plan B: the GUS XLSX was not in the repo on 6 Dec); strict url test with an allow-list | Sonnet + Opus | **done 6 Dec 2026 (4.1.0)**; 25 of 27; `awf-wf` and `zse1-administracja` have no official course page (allow-list); **fix 4.1.1 (7 Dec 2026): AKF name, 2 offers checked** (`awf-wf` not in the 2026/27 I stopień offer, needs Szymon's decision; `zse1-administracja` unclear) |
| 4.1.2 | Art: start page hero | Painted hero illustration from Gemini (round R01b, variant B) on the start page, calm light theme only; dark theme and neon/pop skins keep the line drawing. Illustration rounds run by mail with Gemini, task and Style Book in `studia/art/TASK_FOR_GEMINI.md` | Opus (Claude) + Gemini | **done 9 Dec 2026 (4.1.2)**, interactive session with Szymon |
| 4.1.3 | Art: emblem + dark hero | Gemini R02 emblem redrawn as SVG: header logo, browser tab icon (`studia/art/emblem.svg`, light/dark), faint eight-point star inside the results compass (story and print compass); Gemini R03 dark hero on the start page in the calm dark theme | Opus (Claude) + Gemini | **done 9 Dec 2026 (4.1.3)**, interactive session with Szymon |
| v4.2 | Languages, European studies, wider "Gdzie" screen | More language and European studies offers in Kraków; the place screen gets Germany and Great Britain, with a short "how to study there" card (set by Szymon 9 Dec 2026, see "v4.2 tasks (Languages and places)") | Sonnet + Opus | **done 10 Dec 2026 (4.2.0)**; `teachLang` badge and UKEN Stosunki międzynarodowe moved to v4.3 |
| **v4.3** | Studying in Germany and Great Britain | First real study offers in both countries, for the most common directions (set by Szymon 9 Dec 2026) | Opus + Sonnet | **done 11 Dec 2026 (4.3.0)**: 7 offers in Munich, Augsburg, London, Edinburgh (safest reading), shown only to a kid who picked that country; `teachLang` badge; A3 (UKEN Stosunki międzynarodowe) moved to a later release |
| **v4.4** | Recruitment calendar 2027 + open days (v5.0 proposal item 4) | One timeline page `#/kalendarz`: matura 2027 dates (CKE), declaration deadline, recruitment windows and open days 2027 of the 5 big Kraków universities where officially published; "Najbliższe terminy" (next 3) on `#/rodzic` (planned 12 Dec 2026, see "v4.4 tasks (Calendar 2027)") | Sonnet (data) + Opus | **done 12 Dec 2026 (4.4.0)**: CKE dates, UJ open day 19 Mar 2027, AGH and UKEN recruitment period; other open days and UJ, UJ CM, UEK, PK recruitment not yet published ("nieogloszone"); K3 (open day in "Mój plan") moved to a later release |
| **v4.5** | Points estimate for UEK (v5.0 proposal item 3, part) | UEK rule as data (2 subjects, max 200, basic level × 0.6), `points` for the 16 UEK offers, the "Ile mogę mieć punktów?" block also for UEK, 2026 threshold only where a source gives it (planned 13 Dec 2026, see "v4.5 tasks (Points estimate for UEK)") | Opus + Sonnet (data, strings) | **done 13 Dec 2026 (4.5.0)**: rule from UEK resolution T.0022.31.2025 (+ change T.0022.38.2026), 16 offers; no 2026 threshold (no official page with year and scale), so "próg 2026: brak danych"; PK and UKEN in the estimate moved to a later release |
| **v4.6** | Abroad round 2 (v5.0 proposal item 8) | `teachLang: "en"` on Kraków offers whose official page says the whole course is taught in English; A3 UKEN Stosunki międzynarodowe; one more offer in each of München, Augsburg, London, Edinburgh for cards not yet abroad (psychologia, media, ue) (planned 14 Dec 2026, see "v4.6 tasks (Abroad round 2)") | Sonnet (data) + Opus | **done 14 Dec 2026 (4.6.0)**: B1 zero matches (no Kraków page says the whole course is in English); A3 UKEN Stosunki międzynarodowe; 4 offers abroad: LMU Psychologie, Augsburg Medien und Kommunikation, LSE International Relations, Edinburgh Psychology; nothing moved |
| **v4.7** | Ukraine stream round 2 (v5.0 proposal item 6) | The confirmable part of the v3.7 cut list X6: UKEN Filologia ukraińska and the two UJ Ukrainian programmes if 2026/27 is confirmed; per-university lines on `#/ukraina` (Polish level and documents) for UJ, PK, URK, UKEN where an official page says it; type E scholarships if a page names one (planned 15 Dec 2026, see "v4.7 tasks (Ukraine stream round 2)") | Sonnet (research, ua texts) + Opus | **done 15 Dec 2026 (4.7.0)**: UKEN Filologia ukraińska (offer, type A) and 2 UKEN lines on `#/ukraina` (Polish B2; legalisation or apostille + sworn translation); the two UJ programmes, UJ/PK/URK lines and type E not confirmed (see notes); N0 snapshot refresh |
| **v4.8** | Translation check (Szymon's top priority; machine part of v5.0 proposal item 5) | Leak test `tests/i18n_leaks.py` (Polish lines left in UA/EN screens, also `ja`, `swiat`, `droga`, `slownik`, `ukraina`, `zrodla`, `kalendarz`); fit band through `t()` on 5 places; up to ~30 leaked strings in ua/en; Polish unchanged (planned 16 Dec 2026, see "v4.8 tasks (Translation check)") | Opus + Sonnet (strings) | **done 16 Dec 2026 (4.8.0)**: `tests/i18n_leaks.py` (23 screens × 3 kids, ua/en, all `<details>` open); only leak was the fit band, fixed at 5 places; L2 had nothing to translate; band in the exported file moved to a later release |
| **v4.9** (was v4.8, v4.7, v4.6, v4.5, v4.4, v4.2) | Major, part 3: GUS pay (6) | GUS 2024 pay for the 25 cards on `gus-2020` and the 12 without pay, then delete `gus-2020` (ST5) | Opus + Sonnet (ua group names) | **done 17 Dec 2026 (4.9.0)**, interactive session with Szymon: Table 5 read from Szymon's Google Sheet copy of the GUS XLSX, saved as `tools/gus_pay_2024.tsv`; 42 of 42 cards on `gus-2024`; 9 old cards moved up a band; nothing moved |
| **v4.10** | Translation check 2: the saved file in UA and EN (Szymon's top priority; machine part of v5.0 proposal item 5) | Export leak test for all 30 test kids in ua and en; fit band in the file through `t()`; other Polish lines in the file (≤ 30 strings); the file saved in ua/en loads back; one test kid with Germany and an UEK offer for `i18n_leaks.py`; Polish file unchanged (planned 17 Dec 2026, see "v4.10 tasks (Translation check 2)") | Opus + Sonnet (strings) | **done 17 Dec 2026 (4.10.0)**: `tests/i18n_export.mjs` (30 kids, ua/en, round trip); 3 leaks in the file fixed (band, resilience level, declaration date), the last two also on the screens; no Sonnet call needed (7 keys copy existing texts); E3 extra file from kid B (not kid 0); nothing moved |
| **v4.11** | Cities 1: foundation + Katowice part 1 (set by Szymon 18 Dec 2026, 22:00; Katowice added before Warsaw at 22:10) | City folders and loader, `studyCities` chips ("Gdzie chcesz studiować?"), offers grouped by city, scoring from Kraków only; ~12 offers in Katowice (UŚ, UE Katowice, SUM, Politechnika Śląska) (see "Cities, usability and graphics") | Opus + Sonnet | **done 18 Dec 2026 (4.11.0)**: city structure, `studyCities` chips, grouping by city; 9 Katowice offers (UŚ 5, UE Katowice 2, Politechnika Śląska 2); 3 SUM offers moved to v4.12 (course length not on an open official page) |
| v4.12 | Cities 2: Katowice and surroundings part 2 | the 3 SUM offers moved from v4.11 (lekarski, fizjoterapia, pielęgniarstwo) + ~20 more public offers in the GZM metropolis; radar column per city | Sonnet + Opus | **done 19 Dec 2026 (4.12.0)**: 14 new public offers (SUM 6, Politechnika Śląska 5, UŚ 3), Katowice i okolice now 23 offers on 22 cards, 12 new campuses in Katowice, Gliwice, Zabrze, Sosnowiec, Bytom; radar column per city. AWF and ASP Katowice moved to a later city release (their sites block automated reading) |
| **v4.13** | Private 1: Kraków (weekend review 19 Dec) | ~12–15 private offers in Kraków (UAFM beyond medicine, Ignatianum with `private`, WSE Tischner, WSZiB …) | Sonnet + Opus | **done 20 Dec 2026 (4.13.0)**: 9 private offers (UAFM 7, Uniwersytet SWPS 1, WSZiB 1), Kraków now 154 offers, 13 of them private; 2 new campuses (address); test that "Tylko publiczne" hides every private offer. All 9 `check` (official pages show only 2026/27). The research helpers were blocked from reading pages, the coder read them. Moved to v4.14 or later: Ignatianum (no course page opened; full-time looks free, so no `private`), WSE Tischner and WSEI (pages not readable tonight), official sources for the 4 UAFM medical offers |
| **v4.14** | Private 2: Katowice i okolice | ~10–12 private offers in the GZM area (SWPS Katowice, Akademia WSB, Akademia Śląska, WSTI, GWSH …) | Sonnet + Opus | **done 21 Dec 2026 (4.14.0)**: 10 private offers (Akademia Górnośląska 5, Akademia Śląska 2, Akademia WSB 2, Uniwersytet SWPS 1), Katowice i okolice now 33 offers on 25 cards (new: turystyka, projektowanie, cyber); 5 new campuses (Katowice, Dąbrowa Górnicza); private test for every city; private counter in the city group. All `check` (2026/27 pages). Moved later: WSTI (site blocks reading), AG Stosunki międzynarodowe (part-time only), AWSB Ratownictwo medyczne (page not readable), fees of AG and AWSB (not clear which is full-time or which year) |
| v4.15 | Usability 1 | Click-through audit at 375 px, fix the top 5 (U-A list) | Opus | **done 22 Dec 2026 (4.15.0)**: header overlap, tap targets, other cities on the compass, city + private on one screen, softer Katowice line |
| v4.16 | Cities 3: Warszawa part 1 | ~15 public offers (UW, PW, SGH, WUM); Warszawa switched on, city tests for every city, "Warszawa (Warszawa)" campus line fixed | Sonnet + Opus | **done 23 Dec 2026 (4.16.0)**: Warszawa switched on; 12 public offers (UW 6, PW 3, WUM 3) on 13 cards, 8 campuses; city tests loop over every city; campus line "Warszawa: dojazd albo mieszkanie na miejscu". UW offers `check` (IRK pages are 2026/27). Moved to v4.18: UW Pedagogika (page did not open), SGH Finanse i rachunkowość (no year and no clear matura rule on a readable page), PW Energetyka (faculty address not confirmed) |
| v4.17 | Graphics 1 | City line drawings on chips and headings; Gemini brief R04 | Opus | **done 24 Dec 2026 (4.17.0)**: 5 city line drawings (Wawel, Spodek, PKiN, Ratusz Wrocław, Ratusz Poznań) in `studia/cityart.js` on the city chips, the "W Krakowie" / "W mieście: …" headings (card detail and side panel) and the story city cards; R04 brief (dlugosc, pewnosc, wartosci) in `TASK_FOR_GEMINI.md` for Szymon to send; Polish text unchanged; nothing moved |
| v4.18 | Cities 4: Warszawa part 2 | 14–16 more Warsaw public offers (3 moved from v4.16 first; UW, PW, SGH, WUM, SGGW); UW 2027/28 rules for the 6 `check` offers if time is left | Sonnet + Opus | **done 25 Dec 2026 (4.18.0)**: 13 public offers (UW 5, PW 4, SGH 1, WUM 2, SGGW 1); Warszawa now 25 offers on 26 cards, 10 new campuses. Moved to a later city release: Transport/Logistyka (faculty address not on a page read), UW Ukrainistyka (time), U278 (UW 2027/28 rules; the 7 UW offers stay `check`) |
| v4.19 | Cities 5: Wrocław | ~25 public offers (UWr, PWr, UEW, UMW, UPWr) | Sonnet + Opus | **done 26 Dec 2026 (4.19.0)**: Wrocław switched on; 11 public offers (UWr 6, PWr 1, UMW 4) on 12 cards, 10 campuses. Moved to v6.0: UEW, UPWr (pages refused), PWr Automatyka/Inż. biomedyczna/Energetyka/Lotnictwo (first-cycle pages not reached) |
| v4.20 | Usability 2: choosing between cities | City filter chips (results, story panel), city row in compare, calendar note for other cities, tab-bar scroll hint; shorter city groups if time | Opus | **done 27 Dec 2026 (4.20.0)**: "Pokaż miasto" chips on `wyniki` and in the story "Kierunki" panel (not saved), "Miasto" row in compare, calendar note for picked cities with no dates, tab-bar fade + active tab in view, city groups show 2 offers + "+N więcej"; Polish text for the test kids unchanged; nothing moved |
| v4.21 | Travel from Kraków | "Z Krakowa pociągiem: zwykle ok. X, najszybciej Y" per city from official timetables (typed as data, no network call), on city headings, compare, story city cards, file and the `zasieg` chips | Opus + Sonnet (research) | **done 28 Dec 2026 (4.21.0)**: train times from Kraków for Katowice i okolice (Koleje Śląskie S3: usually about 1 h 15 min, fastest 1 h) and Warszawa (PKP PLK: fastest 2 h 15 min); shown on city headings, compare, story city cards, the file (once per city) and under the city chips; Wrocław moved to v6.0 (no official time could be read) |
| v5.0 | Review: four cities you can compare | Coverage per city, private flag test, weekend review; **plan 29 Dec 2026**: city summary in the radar, four-cities test, click-through with all 4 cities (bugs only), v5.0 result + v6.0 candidate list (see "v5.0 tasks"); the weekend review itself stays with the weekend review task | Opus | **done 29 Dec 2026 (5.0.0)**: radar city table, four-cities test, click-through with 4 cities (no bugs found; V3-b not needed, the "none yet" line exists), v5.0 result + v6.0 candidates under Major goals; nothing moved |
| **v5.1** | Cities 6: Poznań part 1 (first step toward v6.0; planned 30 Dec 2026, 21:50, before the weekend review sets v6.0 goals) | Poznań switched on; 12–15 public offers (UAM, PP, UMP, UEP, UPP) for the cards kids pick most; "Poznań" chip with the Ratusz drawing (see "v5.1 tasks") | Opus + web-fetch helpers (Sonnet only for the ua batch if needed) | **done 30 Dec 2026 (5.1.0)**: Poznań on, 11 public offers on 11 cards (UAM 4, PP 1, UMP 5, UEP 1), 8 campuses, 20 sources; Poznań chip on `dlugosc`; moved: UAM Pedagogika/Historia sztuki, PP Architektura/Logistyka/Inż. biomedyczna, UPP (see "v5.1 tasks") |
| **v5.2** | Cities 7: Warszawa part 3 (planned 31 Dec 2026, 21:50; Warszawa is live, Szymon 30 Dec: only Kraków and Warszawa for users) | 10–12 public offers for Warszawa cards with no offer yet (ukraina, nauka, atom, dane-medyczne, handel, sport, turystyka, logistyka, cyber, sluzby) from UW, AWF, PW, SGH, WUM; UW 2027/28 rules (resolution 278) for the 11 UW `check` offers (see "v5.2 tasks") | Opus + web-fetch helpers (Sonnet only for the ua batch if needed) | **done 31 Dec 2026 (5.2.0)**: 8 new public Warszawa offers (UW 5, PW 2, WUM 1) on 8 empty cards (Warszawa 33 offers on 34 cards); 11 UW offers `check` → `sourced` from annex 1 to resolution 278; 4 campuses, 13 sources; moved: AWF (sport, turystyka), SGH Zarządzanie, UW annex changes of 25.11/9.12.2026 |
| **v5.3** | Usability 3: broken Kraków travel data + shorter results on phones (planned 1 Jan 2027, 21:50) | Put back the 22 Dec `transport.json` (the 1 Jan bot lost buses on 28 of 34 campuses) + guard in `transport.py` + test; campus line once per group; "Gdzie to jest" first 4 places + fold; `sily` other areas as a fold; header hides on scroll on `wyniki` (only if time) (see "v5.3 tasks") | Opus | **done 1 Jan 2027 (5.3.0)**: 22 Dec travel data back (buses on 28 of 34 campuses again), `transport.py` tries up to 4 Tuesdays and refuses broken data, new `run.mjs` test; all of U1–U4 done; `wyniki` 14 900 → 13 790 px, `sily` 3 870 → 3 570 px (persona A, 375 px); nothing moved |
| v5.4–v6.0 (proposal, not yet agreed) | Weekend review 2 Jan 2027 | This week: Aleks test before 7 Feb → Warszawa part 4 → shorter `wyniki` → Katowice on (only with his yes); next week: private Warszawa (with his yes), map of Poland, travel times, shorter story, Poznań/Wrocław part 2, small fixes (see "v6.0 main improvements: weekend review 2 Jan 2027") | Opus (+ Sonnet for data) | proposal, not yet agreed |
| v6.0 (later) | Poznań, Graphics 2, private Warszawa/Wrocław, München round 2 (only with Szymon's yes); from v4.21: Wrocław train time, usual time for Warszawa, other operators for Katowice, S3 times from 17 Feb 2027 | see "v5.0 main improvements: weekend review 19 Dec 2026" | — | later |
| parked (was v4.12, v4.11, v4.10, v4.9, v4.8, v4.7, v4.6, v4.5, v4.3) | Major, part 4: UJ thresholds (5) | UJ and UJ CM 2026 thresholds (SD5); UJ in the estimate if the UJ formula is readable. Needs the official UJ results saved in `kompas/tools/` | Opus + Sonnet | split from v4.1 on 6 Dec 2026; renumbered v4.2 → v4.3 the same night (Plan B) (UJ pages do not open for the night runs); renumbered v4.11 → v4.12 on 18 Dec 2026; **parked 18 Dec 2026** (Szymon: cities, usability, graphics first): slotted next only when the UJ results are in `kompas/tools/` |

### v2.0 tasks (Data, planned 19 Nov 2026)

Current `appVersion` 1.1.2. No Part 3 existed, so this is the first release and starts with **Data**. Today 74 offers, all
`sourced`, none with a threshold; 17 of 26 areas have no `demand`; pay bands from GUS October 2020. Do them in this order;
one commit per task, then the release step.

1. [x] **ST1 (Sonnet) Kraków job demand for 17 areas** (= D1, all steps there).
   Where: `studia/data/opportunities.json`, `studia/data/sources.json`.
   Done when: each of the 17 areas (list in D1) has `demand` with a `sourceId`, or is named "no data" in the commit message; three tests pass;
   one card with new `demand` shows the line on the results page at 375 px.
2. [x] **ST2 (Opus) Thresholds 2026 for UJ, UJ CM and AGH offers.** The 33 offers of these three have no "how many points did the last
   person admitted have". Point scales differ (AGH counts up to 1000, UJ and CM use their own scales), so first decide one field shape, for example
   `"threshold": { "year": 2026, "points": 812, "max": 1000, "round": "I tura", "sourceId": "…" }`, and keep the scale with the number.
   Take numbers only from the university's own results page or otouczelnie "progi" pages (AGH:
   otouczelnie.pl/uczelnia_dzial/4290/…/progi; UJ: otouczelnie.pl/uczelnia_dzial/4297/…/progi); one source entry per page.
   No number found → no field (never guess). Show it in `offerHtml` (`studia/app.js`) as one small muted line, e.g.
   "W 2026 ostatnia przyjęta osoba: 812 z 1000 pkt", with the words "to informacja, nie wymóg". No scoring change; not in the compass.
   Add a test in `tests/syntax.mjs`: every `threshold` has `year`, `points` ≤ `max`, and a known `sourceId`.
   Where: `studia/data/db/pl/krakow/offers.json`, `studia/data/sources.json`, `studia/app.js`, `tests/syntax.mjs`.
   Done when: tests pass; commit message says how many of the 33 got a threshold; the line shows on an AGH offer at 375 and 1280 px in three looks.
3. [~] **ST3 (Sonnet) Newer GUS pay data** (= D7, all steps there; also replace "październik 2020" in `studia/app.js` and `core/export.js`).
   Where: `studia/data/opportunities.json`, `studia/data/sources.json`, `studia/app.js`, `core/export.js`.
   Done when: every card with `pay` points to the new GUS source (or D7 is closed with a note that no newer table exists);
   `grep -rn "październik 2020" kompas` finds nothing; tests pass.
4. [x] **ST4 (Sonnet) URK water engineering offer** (= D8).
   Where: `studia/data/db/pl/krakow/offers.json`, `studia/data/sources.json`.
   Done when: the offer matches the URK page for 2027/28 (or 2026/27 if 2027/28 is not out, then `"status": "check"`); tests pass.
5. [x] **SR2.0 (Opus) Review and release v2.0.0.** Review the Sonnet commits (sources open and say what the data says, no guessed numbers,
   no new network calls), click-through at 375 and 1280 px in three looks, set `2.0.0` in the four places, `dataVersion` to today,
   tick D1, D7, D8 in Part 2, mark v2.0 "pushed" in the table above, short "Kompas Studia v2.0.0" section in the spec doc, push.

**Done in 2.0.0 (19 Nov 2026).**
- ST1: 16 of 17 areas have `demand`, from the new source `barometr-krk-2026` (Barometr zawodów 2026, miasto Kraków, GUP Kraków).
  No data: `inz-biomed` (no biomedical engineer line in the barometer).
- ST2: field `threshold` `{year, points, max, round, sourceId}` and one muted line on the offer card. AGH 11 of 11
  (source `otou-agh-progi-2026`, I cykl, scale 0–1000; year cross-checked with maturalnie.pl). UJ and UJ CM 0 of 22.
- ST3 (part): new source `gus-2024` (GUS, October 2024, published February 2026). 4 cards moved (medycyna, dane-medyczne,
  software, cyber; band 3 confirmed). The month and year next to the pay band now come from the source (`payLabel` in
  `core/export.js`), so no hand-written "październik 2020" is left in code.
- ST4: `ur-woda` set to `"status": "check"` (card shows "dane do sprawdzenia").

**Moved to a later Studia release (next Data turn).**
- ST2 rest: UJ and UJ CM thresholds (22 offers). The otouczelnie UJ "progi" page does not show which year tab is selected or the
  scale, and two otouczelnie pages give different numbers for Kierunek lekarski (81,33 and 75,67). Use UJ's own results page,
  or a page that names the year and scale.
- ST3 rest: 22 cards still on `gus-2020`. Their groups are only in the GUS XLSX ("Tablica 5", file
  `struktura_wynagrodzen_wedlug_zawodow_za_pazdziernik_2024_r._tablice.xlsx` on stat.gov.pl), which the night run could not open.
  Then delete `gus-2020`.
- ST4 rest: confirm `ur-woda` on rekrutacja.urk.edu.pl (the site blocks automated reading). otouczelnie (no year) lists
  "biologia, chemia, fizyka z astronomią, geografia, informatyka lub matematyka" and no language rule; check which is right.

**Decided by Szymon (19 Nov 2026).**
- GoatCounter in `studia/index.html` stays (an accepted exception to rule 2). Do not remove it.
- 2026 thresholds are shown on offer cards (ST2), as one small muted line marked as information, not a requirement.

### v2.1 tasks (UI/UX, planned 20 Nov 2026)

Current `appVersion` 2.0.0, pushed and live (Pages build on `main` succeeded). The last release was **Data**, so tonight is
**UI/UX**. Theme: **fewer keyboards, more taps.** Four Studia screens still ask the kid to type or scroll a lot; all four have
clear rules in Part 2. No new facts, so no new sources; no scoring change. The Data leftovers of v2.0 (UJ thresholds, 22 GUS cards,
URK check) wait for the next Data turn (v2.3). Do them in this order; one commit per task, then the release step.

1. [x] **SU1 (Sonnet) Minutes from home as chips** (= U1, all steps there).
   Where: `studia/app.js` (search `data-field="startMin"`; click handler near `if (d.set)`).
   Note: the `data-set` handler clears a value when the same chip is tapped again (sets `null`). For `startMin` that would make the
   commute base 0, so either keep `startMin` out of the tap-again-to-clear rule (like `certainty`) or store a number and never `null`.
   Default stays 30 (the `30` chip is on at start).
   Done when: the screen has no number field; tapping `10` and then `90 min` changes the commute times on the results page;
   tapping the chosen chip again does not set 0; old saved files with any number (e.g. 25) still load (no chip on, times still use 25);
   three tests pass.
2. [x] **SU2 (Sonnet) Tap ideas for the three reflection questions** (= U2, all steps there).
   Where: `studia/data/questions.json` (`reflection` → `ideas`), `studia/app.js` (`vReflection`, click handler).
   Ideas are short, plain Polish, no grading tone, 5–6 per question. They are answer options, not facts, so they need no source.
   Idea text goes through `esc()`. If a kid typed his own text, a tap replaces it only when the field is empty or holds an idea;
   otherwise the tap adds the idea after `, ` (never delete what he wrote).
   Done when: all three questions can be answered with taps only; the chosen chip is visibly on; the export (`core/export.js`) shows
   the answers as before; at 375 px the chips wrap and nothing is wider than the screen; three tests pass.
3. [x] **SU3 (Sonnet) Sport as chips** (= U4, all steps there).
   Where: `studia/app.js` ("Języki i sport" screen, `data-field="sport"`; click handler).
   Store as text joined with `, ` in `A.sport`. On load, split `A.sport` by `,` to light the chips; any part that is not a chip
   goes into the short optional text field. "nie trenuję" turns the other chips off, and any other chip turns it off.
   Done when: sport can be set with taps only; an old file with `"sport": "siłownia od roku, wcześniej wspinaczka"` loads without
   losing text; the export shows the same `A.sport` string; three tests pass.
4. [x] **SU4 (Opus) Shorter strengths screen on phones** (= U5, all steps there).
   Where: `studia/app.js` (strengths proof block, search `data-where=` and `class="ownproof"`), `studia/style.css` or `v11.css` for the summary line.
   Opus because it changes how the screen is built and must keep the "own sentence" path (`ownproof`) and the step check
   (line with `Zaznacz, gdzie to widać`) working. Summary line: `Języki · w szkole  [zmień]`, own sentences cut to about 40 characters
   with `…`. `[zmień]` is a button (keyboard and screen reader friendly), clears `proof` for that strength and opens its block.
   Done when: with 5 strengths all answered, the screen at 375 px is at most about two phone screens tall (measure with Playwright,
   page height ≤ 2 × 812 px, write the number in the commit message); `[zmień]` works; the next step still unlocks only when all
   5 have a proof; works in three looks; three tests pass.
5. [x] **SR2.1 (Opus) Review and release v2.1.0.** Review the Sonnet commits (no new network calls, no typing needed on the four
   screens, old saved files still load, export unchanged in shape). Click through the whole Studia flow at 375 and 1280 px in three looks
   (`?skin=neon`, `?skin=pop`, none) with a test person (`?test`). Set `2.1.0` in the four places (search `2.0.0` in `kompas/studia`;
   `dataVersion` changes only if data changed: SU2 edits `questions.json`, so set it to the release date). Tick U1, U2, U4, U5 in Part 2,
   mark v2.1 "pushed" in the table above, add a short "Kompas Studia v2.1.0" section to the spec doc, `git pull --rebase`, push.

**Done in 2.1.0 (20 Nov 2026).** One release commit (the four tasks touch the same click handler).
- SU1: number field replaced by chips 10/20/30/45/60/90 min; `startMin` stays a number and is never cleared by a second tap.
  An old file with another number (e.g. 25) keeps it, lights no chip and shows "Z twojego pliku: 25 min".
- SU2: 6 `ideas` per reflection question in `questions.json`; a tap fills an empty field or one holding only an idea, otherwise adds
  after `, ` (a last `.` or `,` of his text gives way to the separator). Tap again takes the idea out. New check in `tests/syntax.mjs`.
- SU3: 10 sport chips; `A.sport` is still one text (chips first, then his own words). Parts that are not chips go to the optional field.
- SU4: answered strengths are one line (`Języki · w szkole  [zmień]`, own sentences cut at 40 characters). Persona A at 375 px:
  page height 1491 px (calm), 1484 (neon), 1606 (pop), all ≤ 1624.
- Review: three tests pass; click-through at 375 and 1280 px in three looks, nothing wider than the screen, no JS errors.
  The only console error is GoatCounter being blocked in the test sandbox (accepted exception, not new).

**Not in v2.1 (next UI/UX turn):** U3 ("Mogę to zrobić, bo…" chips, two places), U7 (tone read of all texts).
**Next Data turn (v2.3):** the three v2.0 leftovers above.

### v2.2 tasks (Functionality, planned and built 21 Nov 2026)

Current `appVersion` 2.1.0, pushed and live. The last release was **UI/UX**, so this one is **Functionality**. Szymon asked on
21 Nov at 13:29 to do today's release right away (after the weekend review), not at 21:45/22:45. From the agreed v3.0 list the
items that fit Functionality are **3 (star an offer)** and **2 (declaration helper)**. Item 1 is a Data night and waits for
Szymon to confirm the card list. No new facts, so no new sources; no scoring change.

1. [x] **SF1 (Sonnet) Star an offer.** A ☆ button (44 px) on every offer card (`offerHtml`), so it shows in the story's study
   detail, the one-page report and the old part screens. `A.stars` holds offer ids; it is in the saved file. Toggled in place
   (no re-render, open cards stay open). Loading a file drops ids that are no longer in the base and names them in the notice.
   Export: "## Moje gwiazdki" (name, institution, length, subject fit, requirement note).
   Where: `studia/app.js`, `studia/v11.css`, `core/export.js`.
   Done when: star on → `aria-pressed="true"` and ★; the declaration block switches to the stars; export lists them; reload keeps them.
2. [x] **SF2 (Opus) Declaration helper.** New story section "Deklaracja" (`#s-deklaracja`, also in the story menu and linked from
   the "Przystanek 1" step) and the same block in the one-page report (menu "Deklaracja").
   Logic in `core/scoring.js`: `subjectFit(offer, ext)` gives 0 closed (a required extended subject is missing), 1 none of his subjects
   on the list, 2 part (fewer than `count` from the list, or `main` missing), 3 full, `null` = does not depend on subjects
   (no matura, exam only, no rule). `declarationHelp()` takes his starred offers, or with no stars the offers of his shown options
   (best, most, surprise, quick start); private offers he ruled out are left out. For each subject he does not take it counts
   offers it **opens** (0 → more) or **strengthens**; shows the top 3, "Nie skreślaj" (his subjects that count somewhere), and offers
   that need two new subjects. Note: `countFrom.count` is used here; `checkOffer` still ignores it (left as is, no scoring change).
   Export: "## Deklaracja maturalna: podpowiedź".
   Where: `core/scoring.js`, `core/export.js`, `studia/app.js`, `studia/story.js`, `studia/v11.css`, `tests/run.mjs`.
   Done when: tests pass (13 new checks: fit scale, persona B → chemia opens farmacja, stars basis, private left out, export round trip).
3. [x] **SR2.2 (Opus) Review and release v2.2.0.**

**Done in 2.2.0 (21 Nov 2026).**
- Personas: A (biologia, polski) → + angielski opens Filologia angielska (UKEN) and strengthens 5; B (matematyka, fizyka) → + chemia
  opens farmacja and analityka; medicine needs two new subjects.
- Review: three tests pass; click-through with persona B at 375 and 1280 px in three looks (calm, neon, pop): star in the study detail,
  the block switches from "options" to "stars", report shows the stars; nothing wider than the screen; no JS errors (GoatCounter blocked in
  the sandbox only). Found and fixed: the first suggestion used class `top`, which is the page header class and hid it; now `dbest`.

**Next (rotation):** v2.3 = **Data**: v3.0 item 1a (map all study directions vs the 26 cards, propose new cards; Szymon confirms) and,
if time, the v2.0 leftovers (UJ thresholds, GUS 2024 pay). Tonight's 21:45 planner plans v2.3; v2.2 is already pushed.

### v2.3 tasks (Data, planned and built 21 Nov 2026)

Current `appVersion` 2.2.0, pushed. Last release Functionality, so this is **Data**. Asked by Szymon on 21 Nov, 13:40 ("run 2.3 now").
From the v3.0 list: **1a** (map of all study directions, proposal of new cards; Szymon confirms) and, as agreed, **1b only for
media, digital media and commerce** until he confirms the rest.

1. [x] **SD1 (Opus) Study directions map (1a).** Table below; proposal waits for Szymon.
2. [x] **SD2 (Sonnet) Digital media card + offers (1b).** New card `media-cyfrowe` "Media cyfrowe, gry i UX" (cluster media,
   force automatyzacja). Offers: AGH Tworzenie przestrzeni wirtualnych i gier, AGH Informatyka społeczna (also media),
   AGH Kulturoznawstwo (media), UJ Filmoznawstwo i wiedza o nowych mediach (media). Sources `otou-agh-wh`, `otou-uj-film`.
   No `demand` (the Kraków barometer PDF cannot be opened from the run; national poster lists "Graficy komputerowi", not used for Kraków)
   and no `pay` (GUS 2024 table still blocked, see ST3). UJ film threshold 84,0 on otouczelnie has no clear year: not entered.
3. [x] **SD3 (Sonnet) Commerce offers (1b).** UEK Global business services (also jezyki), Przedsiębiorczość i innowacje w gospodarce,
   Innowacje w biznesie, from the UEK 2026/27 rules table (`otou-uek-zasady-2026`, 33 courses with subjects; reusable for later cards).
4. [x] **SR2.3 (Opus) Review and release v2.3.0.**

**Done in 2.3.0.** 27 cards, 81 offers (+7), 43 sources (+3). Personas: D (draws, designs) gets `media-cyfrowe` as option 2;
E keeps `handel` first; A, B, C have it mid or low (no card always on top, none unreachable). Tests pass.

#### SD1: study directions against the cards (1a, for Szymon to confirm)

Base: the official Polish list of fields and disciplines (rozporządzenie MEiN 11.10.2022, Dz.U. 2022 poz. 2202, tekst jednolity
[Dz.U. 2025 poz. 211](https://api.sejm.gov.pl/eli/acts/DU/2025/211/text.pdf)): 10 fields, about 55 disciplines. "Covered" = a card with Kraków
offers; "thin" = touched by a card but no real home; "missing" = no card. Theology and canon law are left out on purpose.

| Field | Covered | Thin | Missing |
|---|---|---|---|
| Humanities | linguistics, Polish studies (`jezyki`, `mowa`) | literature, culture studies, art studies (`media`) | history, archaeology, philosophy, ethnology |
| Engineering | automation and electronics, computer engineering, safety, biomedical, environment and energy | architecture (`projektowanie`), transport (`logistyka`) | civil engineering, mechanical, materials, chemical engineering |
| Medical and health | medicine, pharmacy, health sciences, physical culture, medical biology | | |
| Family sciences | | (`mowa`, `psychologia`) | family and social work |
| Agriculture | | | food and nutrition (dietetics), agriculture and horticulture, forestry, animal husbandry |
| Veterinary | | | veterinary medicine (UR Kraków) |
| Social sciences | economics and finance, security, media, management, psychology, international relations | politics and administration (`ue`), pedagogy (`mowa`) | law, sociology, geography and spatial planning |
| Exact and natural | computer science, biotechnology | maths (`finanse`), physics (`atom`), chemistry and biology (`laboratorium`), earth sciences (`woda`) | astronomy, pure research as a path |
| Arts | | visual arts (`projektowanie`), film (`media-cyfrowe`) | music, theatre and acting |

**Proposed cards (Szymon picks; priority order is a suggestion).**
1. **Prawo i administracja**: law (UJ, UEK), administration; big and missing. Offers ready from UEK table + UJ.
2. **Sztuka, muzyka i scena**: Akademia Muzyczna, AST (acting), ASP fine arts; entrance exams (like `exam: true`).
3. **Żywienie i dietetyka** + **Weterynaria i zwierzęta**: UJ CM / UR dietetics, food technology, UR veterinary medicine (two cards or one "żywność, zwierzęta, natura").
4. **Architektura i budownictwo**: split from `projektowanie` (which keeps interiors and design); PK architecture, civil engineering.
5. **Mechanika, materiały i produkcja**: AGH/PK mechanical, materials, production management.
6. **Nauka i badania**: maths, physics, astronomy, chemistry, biology at UJ as a research path (today only applied cards).
7. **Społeczeństwo, polityka i praca socjalna**: sociology, political science, social work, family sciences.
8. **Edukacja i nauczanie**: split teacher paths from `mowa` (which keeps speech therapy).
9. **Historia, kultura i dziedzictwo** + **Geografia, przestrzeń i turystyka**: history, archaeology, heritage; spatial planning, tourism (UEK).

**Proposed tap cards** (activities; today 23, none for games, music, animals, law, history, food):
"Zaprojektować poziom gry albo ekran aplikacji i sprawdzić, czy ktoś się w nim nie gubi" (twr, tec) ·
"Zagrać, zaśpiewać albo zagrać rolę przed publicznością" (twr, spo) · "Zajmować się zwierzętami albo roślinami" (tec, spo) ·
"Znaleźć dziurę w regulaminie albo bronić czyjejś sprawy" (ana, prz) · "Odkryć historię starego miejsca albo przedmiotu" (ana, twr) ·
"Ugotować coś dla innych i dobrać, co komu służy" (spo, tec) · "Zrobić ankietę i sprawdzić, co ludzie naprawdę myślą" (ana, spo) ·
"Rozwiązać zadanie z matematyki, którego nikt w klasie nie umie" (ana).
Plus 1–2 situations (e.g. a school debate; a class trip to plan with a budget). Scoring check with one test kid per new card (1c).

**Open question for Szymon:** which of cards 1–9 go into v3.0 (and which wait for v4.0), and are the tap cards OK.

### v2.4 tasks (UI/UX, planned 21 Nov 2026)

Current `appVersion` 2.3.0, pushed. Last release Data, so this is **UI/UX**. "This week" items left are Data (1b rest, after
Szymon's pick) and 1c, so per the planner rule the first "next week" UI/UX item comes in: **item 4, compare starred offers**,
plus two small screen items with clear rules. No new facts, no scoring change (SU7 adds one tap card, scoring checked).
Built tonight by the 22:45 run (the 21:45 planner sees v2.4 planned and not pushed, and plans nothing new).
One commit per task, then the release step. `git pull --rebase` first (Liceum may run the same night).

1. [x] **SU5 (Opus) Compare 2–3 starred offers** (v3.0 item 4).
   Where: `studia/app.js` (new `compareHtml(r, where)` next to `declarationHtml`), `studia/story.js` (inside `#s-deklaracja`,
   under the helper, or its own band `#s-porownanie` + menu entry), the one-page report (`vResults`), `studia/v11.css`,
   `core/export.js`.
   What: shown when he has 2 or more stars. Chips above pick which 2–3 starred offers to compare (default: the first 3 stars;
   `A.compare` = list of offer ids, kept in the file; ids not starred any more are dropped). Rows (same order everywhere):
   uczelnia i kampus · długość (lata, poziom) · przedmioty (`subjectFit` words from v2.2 + `requires.note`) ·
   próg 2026 (`threshold` line or "brak danych") · dojazd (`commute()` + campus) · prywatna/publiczna · co dalej (`next`).
   Desktop (≥ 760 px): a real `<table>` with offers as columns, row headers `<th scope="row">`. Phone: one card per offer
   in a horizontal scroll-snap row (each card has all rows), no table wider than the screen. With 1 star: one line
   "Oznacz jeszcze jedną gwiazdkę, żeby porównać". Export: "## Porównanie" as a markdown table (rows × offers).
   Done when: persona B with 3 stars shows the table at 1280 px and 3 swipe cards at 375 px in three looks; un-starring an
   offer updates the comparison in place (same as `#declwrap`); export has the table; a file saved and loaded keeps `A.compare`;
   new checks in `tests/run.mjs` (compare ids subset of stars after load; export table has one column per compared offer).
2. [x] **SU6 (Sonnet) "Mogę to zrobić, bo…" chips** (= U3, Part 2). Two places: `#cando` in the story (`#s-plik`) and in
   `vPartStrengths`. Under the field 3 chips built from his answers: `bo umiem: ${first proven strength}`, `bo ważne jest dla
   mnie: ${first value}`, `bo już to robię ${proof place of the first strength}` (skip a chip if its part is empty). A tap fills
   an empty field or replaces a field that holds only a chip text; otherwise adds after `, ` (never delete his own words;
   same rule as SU2). Chip text through `esc()`. Done when: the sentence can be made with one tap and edited by hand;
   export unchanged in shape; 375 px chips wrap.
3. [x] **SU7 (Opus) Games/UX tap card** (part of 1c that is already agreed: digital media). Add to `questions.json`
   activities: `a24` "Zaprojektować poziom gry albo ekran aplikacji i sprawdzić, czy ktoś się w nim nie gubi" with dims
   `{"twr": 2, "tec": 1, "spo": 1}` (final weights by Opus after the scoring check). Old files with 23 sorted cards: on load,
   if all old cards are sorted and only new ones are missing, put `sortPos` on the first new card and show a one-line notice
   ("Doszła 1 nowa karta") instead of failing the step (search `a.sortPos = ` in `loadFile`). Scoring check: run the personas,
   `media-cyfrowe` must not jump to the top for A, B, C, E; D keeps it in the top 3. If needed add persona F
   ("gra i projektuje gry") to `personas.json` with `expect.topClusters: ["media"]`.
   Done when: three tests pass (persona expectations); the card shows in "Co lubisz robić" at 375 px; an old 2.3 file loads with the notice.
4. [x] **SR2.4 (Opus) Review and release v2.4.0.** Click-through at 375 and 1280 px in three looks (persona B with 3 stars, persona D);
   version 2.4.0 in the four places; `dataVersion` to the release date (SU7 changes `questions.json`); short "Kompas Studia v2.4.0"
   section in the spec doc; mark v2.4 pushed in the table; tick U3 in Part 2 and item 4 in Major goals; push.

**Done in 2.4.0 (21 Nov 2026).**
- SU5: "Porównaj gwiazdki" under the declaration helper (story `#cmpwrap`, also in the report). Chips pick 2–3 of his stars
  (`A.compare`; logic `compareIds` in `core/scoring.js`). Table at ≥ 760 px, swipe cards below; updates in place when a star changes.
  Export "## Porównanie" (no commute row: travel times are app-only). Note: when he stars from the helper's own list, the list
  switches to his stars, so the other offers leave that list; stars are meant to be added in "Kierunki z bliska".
- SU6: up to 3 chips under "Mogę to zrobić, bo…" (story, report, part screen), updated in place.
- SU7: `a24` (twr 2, tec 1, spo 1). New persona F "gra i projektuje gry" → media-cyfrowe, projektowanie, software (PASS);
  A–E unchanged. Old files: the new card is the only one left to sort, with a notice.
- Review: three tests pass (5 new compare checks, persona F); 375 and 1280 px in three looks; no JS errors.

**Not in v2.4:** sources page (item 7, next UI/UX turn), the other proposed tap cards (wait for Szymon's pick of cards 1–9).

### Points estimate (moved to later by Szymon, 21 Nov 2026; was the first v2.5 plan, kept for when it comes back)

Current `appVersion` 2.4.0, pushed. Last release UI/UX, so this is **Functionality**. Items 2, 3, 4 are done; item 1 (rest)
waits for Szymon's pick of cards 1–9; the only Functionality item left is **item 8, points estimate** (L, Opus). Too big for one
night for all universities, so v2.5 does **AGH only** (the 11 AGH offers already have a sourced 2026 threshold on the same
0–1000 scale). UJ and UJ CM follow when item 5 (their thresholds) is done. Core rule stays: Kompas is a compass, not a grade.
The estimate is a rough "orientacyjnie", never a promise, and never changes the scoring or the order of options.

Background (to confirm from the AGH rules, `agh-2027`): AGH ranks by a recruitment index (WR, max 1000), built from two groups
of main subjects with different weights plus double the basic-level maths points; each course's subjects for the two groups are
in Table 1 of the rules ([otouczelnie summary](https://www.otouczelnie.pl/uczelnia_dzial/11105/Zasady-rekrutacji-AGH-20252026),
[opinieouczelniach](https://opinieouczelniach.pl/uczelnia/akademia-gorniczo-hutnicza-im-stanislawa-staszica-w-krakowie/progi-punktowe/)).

1. [ ] **SF3 (Opus) AGH formula as data.** Read the AGH 2027/28 rules (`agh-2027`, uchwała Senatu, § 5 and Table 1) and write the
   exact WR formula: the weights of the two subject groups (G1/G2 or P1/P2), how basic and extended levels convert, the maths term,
   the cap at 1000. Store it once in `studia/data/config.json` as `pointRules.agh` `{ "sourceId": "agh-2027", "max": 1000, … }`
   and per AGH offer the subjects of each group (`points: { "rule": "agh", "g1": ["fizyka","informatyka"], "g2": [...] }`), taken from
   Table 1 (one source entry per page). Write `estimatePoints(offer, expected, config)` in `core/scoring.js`: picks the best subject
   per group from what he expects, returns `{ points, max, missing: [...] }` or `null` when the offer has no rule. If the rules use
   a choice he cannot express (e.g. a subject not in Kompas's list), say so in `missing`, never guess.
   Done when: unit checks in `tests/run.mjs` against 3 worked examples written from the rules (e.g. maths 80% ext + physics 70% ext);
   `syntax.mjs` checks that every `points.rule` exists in `pointRules` and every AGH offer has one.
2. [ ] **SF4 (Opus) "Ile mogę mieć punktów?" taps.** A small block in the declaration section (`#declwrap`, under the helper) and in
   the report: for each subject in his extended list plus basic maths, chips 30 / 40 / 50 / 60 / 70 / 80 / 90 / 100 % (no typing),
   stored as `A.expected = { "matematyka": { "level": "r", "pct": 70 }, … }` and kept in the file. Shown only when he has at least one
   starred AGH offer or an AGH offer in his options. Per AGH offer: "ok. 640 z 1000 pkt · próg 2026: 700 (I cykl)" with a plain-words
   gap ("brakuje ok. 60 pkt" / "powyżej progu z 2026") and the line "To szacunek: progi co roku są inne, a matura dopiero w maju 2027."
   Parent note (one line in "Dla rodzica"): the estimate is for planning, not for pressure.
   Also in "Porównaj gwiazdki" as a row "Twoje punkty (szacunek)" for AGH offers. Updates in place (no page jump), like `#declwrap`.
   Done when: persona B with expected maths 80 % and physics 70 % shows numbers that match the SF3 unit examples; changing a chip updates
   the line; an old file without `expected` loads; 375 and 1280 px in three looks.
3. [ ] **SF5 (Sonnet) Export and file.** Export "## Moje punkty (szacunek)": his expected % per subject and, per AGH offer, estimate vs
   2026 threshold; `A.expected` survives save and load (test).
4. [ ] **SR (Opus) Review and release.** Check the formula against the source once more (one worked example in the commit
   message); tests; click-through; version 2.5.0 in the four places; `dataVersion`; spec doc section; mark v2.5 pushed; push.

**Not in v2.5:** UJ / UJ CM / UEK formulas (after their thresholds, item 5), sources page (item 7), parent summary (item 9).
**Next by rotation:** v2.6 = Data (item 5 UJ thresholds, item 6 GUS 2024 pay, and the cards Szymon picks from 1–9).

### v2.5 tasks (built 21 Nov 2026, replacing the points plan)

Szymon, 21 Nov 13:57: "move counting points for later, make new 2.5 with more illustrations and question review to scope interest
and broader scope". Built the same afternoon. 14:00 bug report (phone screenshot): on the road view the line crosses the
"GDZIE SIĘ UCZYĆ W KRAKOWIE" caption; fixed in this release.

1. [x] **SV1 Pictograms** (`studia/pictos.js`): one line picture per activity card (31) and situation (6), 24×24 like `icons.js`,
   colour from the card's main interest. Test: every activity and situation has one (`tests/run.mjs`).
2. [x] **SV2 Screen illustrations** (`studia/illus.js`): styl (sliders), wartości (five cards), długość (road with 3 flags),
   niepokój (cloud and sun), refleksja (notebook). Now 11 of 16 question screens have one.
3. [x] **SQ1 Question review, broader interests** (from the 1a proposal, the tap-card part): activities a25 stage and music,
   a26 animals and plants, a27 rules and defending a cause, a28 history of places, a29 cooking for others, a30 surveys,
   a31 hard maths; situations e5 school debate, e6 class trip on a budget. Weight per interest now ana 15 · tec 16 · spo 16 ·
   twr 13 · prz 12 · sys 11 (was ana 10 · tec 15 · spo 13 · twr 12 · prz 10 · sys 8). All 6 personas still pass.
   Old files: notice "Od twojej wersji N nowych kart … i N nowe sytuacje …", only the new ones are asked.
   Time on the rail: "Co lubisz robić" 4 min, "Co robisz, gdy…" 2 min.
4. [x] **SB1 Fix road view**: the curve from the area to the trunk now ends above the caption; caption moved right of the trunk.
5. [x] **SR2.5 Review**: three tests pass; 375 and 1280 px in three looks on 7 question screens; old 2.4 file loads with the notice.

**2.5.1 (21 Nov 14:15, Szymon: "na świecie musi bardziej być oczywiste, że można kliknąć i zobaczyć, gdzie rośnie praca").**
On "Świat za 10 lat": each force has the line "Tu rośnie praca. Dotknij, żeby zobaczyć:" above real buttons (border, ›);
each sector has a "Zobacz ›" button, one soft pulse on the first one until something is opened; a tap opens the sector in place
with its areas (icon, who you help, why needed) and scrolls to it; "Zwiń" closes it. 375 and 1280 px in three looks.

**2.5.2 (21 Nov 14:43, Szymon: big fix).** "Porównaj gwiazdki" moved right after "Kierunki z bliska" as its own story section
(`#s-porownanie`) and into the top menu ("Porównaj"); in the report it comes right before the declaration helper and has a menu
entry. The hint points to "Kierunki" above. Checked 375 and 1280 px in three looks.

**Note:** the new tap cards widen the profile, but cards for law, arts, food, animals, history (proposal 1–9) still wait for
Szymon's pick, so for now these interests lead to the nearest existing cards.
**Next by rotation:** v2.6 = Data (item 5 UJ thresholds, item 6 GUS 2024 pay, and the cards Szymon picks).

### v2.6 tasks (built 21 Nov 2026, top priority: Aleks's feedback)

Aleks, relayed by Szymon at 14:57: nothing about the sea (oceanography, for Wiktoria), nothing about flying and travel (for Mateusz);
add something like art history (a friend is thinking about it); so also more skill/interest questions. "Do it now."

1. [x] **Cards (4):** `morze` "Morze, oceany i klimat" (cluster przyroda, force energia), `lotnictwo` "Lotnictwo, drony i kosmos"
   (technika, bezpieczenstwo), `turystyka` "Turystyka i podróże" (podroze, demografia), `historia-sztuki` "Historia sztuki, muzea i zabytki"
   (sztuka, automatyzacja). New cluster icons `przyroda`, `podroze`. No `demand` / `pay` yet (same blockers as `media-cyfrowe`).
2. [x] **Offers (4):** UG Oceanografia (Gdańsk; `otou-ug-oceanografia`), Politechnika Rzeszowska Lotnictwo i kosmonautyka
   (`otou-prz-lotnictwo`), UEK Turystyka i rekreacja (`otou-uek-zasady-2026`), UJ Historia sztuki (`otou-uj-hsz`; campus ul. Grodzka 53,
   `uj-ihs-adres`). Oceanography and aviation are not taught at public universities in Kraków, so these are the first offers **outside
   Kraków**: campuses with `outside: true` and `city`; the card says "poza Krakowem: Gdańsk, trzeba się przeprowadzić", the link
   says "Pokaż na mapie", the Kraków map skips them. The cards say plainly where it is studied.
3. [x] **Questions:** activities a32 sea and diving, a33 planes and rockets, a34 travel and cultures, a35 museums and epochs;
   situation e7 "a week and a ticket anywhere"; strengths `orientacja` (orientacja w terenie i na mapie) and `oko` (oko do sztuki i
   szczegółów) in `core/strengths.json` (shared with Liceum; Liceum tests pass). "historia sztuki" added to the matura subjects
   (also counted for AGH Tworzenie przestrzeni wirtualnych i gier and UJ Filmoznawstwo). Pictograms for all new cards.
4. [x] **Personas G (sea), H (flying, travel), I (art history):** each gets its card first (morze / lotnictwo / historia-sztuki).
   D now gets historia-sztuki in the top 3, E gets turystyka 2nd; all 9 personas pass.
5. [x] **Review:** three tests pass; 375 and 1280 px in three looks; fixed: long university names on the road are cut, no double
   "outside Kraków" text.

**Open:** `uj-ihs` has no travel data yet (needs a map point and the weekly transport job); no Kraków demand or GUS pay for the 4 new
cards; other sea-related Kraków options (e.g. geography, environmental studies at UJ/AGH) could be added as nearer alternatives.

### v2.7–v3.0 tasks: Studia coverage waves (planned 21 Nov 2026, 15:13)

Card shape, sources and tests are the same as in v2.3 and v2.6 (`studia/data/opportunities.json`, `offers.json`, `sources.json`,
`core/strengths.json`, `tests/run.mjs`). Every new offer: `requires` with subjects, `status`, `sourceId`, official `url` of the course or
recruitment page (item 11), threshold when an official page shows one (otherwise none, never guessed). Every new card: `field` (radar code),
Kraków `demand` with source and GUS 2024 `pay` (as D1/D7), `related`, `experiment`, `dayInLife`. Run `python3 kompas/tools/coverage_radar.py`
at the end and paste the table in "Coverage waves". One task = one commit.

**v2.7 – Wave 1 Data (night of 22 Nov)**
1. **CW0 (Sonnet) Enrolment per field.** Goal: students per field in Poland and in Małopolska (GUS, latest year) written as a table here;
   say if the wave order should change. Files: `BACKLOG.md`, `sources.json` (new source). Check: every number has a source id and a year.
2. [x] **SW1a (Opus) Four cards.** Goal: `prawo` "Prawo i administracja", `architektura` "Architektura i budownictwo" (split from `projektowanie`,
   which keeps interiors and design; move `pk-architektura` and set `related`), `mechanika` "Mechanika, materiały i produkcja",
   `edukacja` "Edukacja i nauczanie" (split from `mowa`, which keeps speech therapy; move teacher paths). Interests, workStyle, values,
   strengths per the existing method; no card gets more than 20 points above its neighbours on any interest. Check: tests pass.
3. [x] **SW1b (Sonnet) Offers, at least 4 per card.** Law and administration: UJ Prawo, UJ Administracja, and other Kraków law or
   administration courses the sources confirm (UAFM, UEK, UKEN: only if listed). Architecture and building: PK Architektura (moved),
   PK Budownictwo, geodesy and cartography, spatial planning, as far as Kraków universities offer them. Mechanics: AGH and PK
   mechanical engineering, materials engineering, production management. Education: UKEN and UJ pedagogy and teacher paths
   (early education, special needs), moved from `mowa`. Add `campus` entries with address and map point (`geocode_schools.py` style) and
   mark travel data as pending for the weekly job. Check: tests pass; each card has 4 or more offers with an http(s) `url`.
4. **SW1c (Sonnet) Demand and pay for the 4 cards** (D1 and D7 method): Kraków job demand with a source, GUS 2024 group and band.
   If no source, leave out and list in the commit message.
5. [x] **SR2.7 (Opus) Review and release v2.7.0:** version in the four places, 375 and 1280 px in three looks on the road view, spec doc
   "Kompas Studia v2.7.0", radar table.

**Done in 2.7.0 (21 Nov 2026, afternoon).** 35 cards, 98 offers.
- Cards: `prawo` (cluster prawo), `architektura` (cluster budowa; `pk-architektura` moved from `projektowanie`), `mechanika` (technika),
  `edukacja` (ludzie; `uken-pedagogika` and `uj-polonistyka-nauczycielska` moved from `mowa`, which is now "Logopedia i terapia mowy").
- Offers (13 new, each with `url` except PK Budownictwo, whose official page was not found in the run): prawo: UJ Prawo, UJ Administracja,
  UEK Prawo, UEK Administracja (+ ZSE1 administracja); architektura: PK Architektura, PK Budownictwo, AGH Budownictwo, UEK Gospodarka
  przestrzenna; mechanika: PK and AGH Mechanika i budowa maszyn, UEK Zarządzanie i inżynieria produkcji, UEK Inżynieria jakości produktu
  (`check`: length not confirmed); edukacja: UKEN Pedagogika, Pedagogika przedszkolna i wczesnoszkolna, Pedagogika specjalna, UJ polonistyka
  nauczycielska. New campus `uj-wpia` (ul. Gołębia 24). 10 new sources (otouczelnie). `tests/syntax.mjs`: every `url` is http(s).
- Radar (Studia): Prawo i administracja 1 → 3, Budownictwo i architektura 1 → 3, Pedagogika i edukacja 3 (4 → 6 items),
  Inżynieria 4 (8 → 12). All 9 personas still pass; A and C now see `edukacja` in their top 3.
- Not done, moved: **CW0** (enrolment per field, GUS) and **SW1c** (Kraków demand and GUS 2024 pay: barometer PDF and GUS tables
  cannot be opened from the run).
  **SW1c done 21 Nov (after 2.8.0):** demand from `korp-krk-2025-12` (GUP Kraków, Dec 2025, Barometr 2026 lists) and `barometr-krk-2026`;
  pay: prawo on `gus-2024` (15876,14 zł, band 3); architektura, mechanika, edukacja keep the 2020 group (no 2024 figure readable; redo with D7). `uj-wpia` and the new campuses wait for the weekly transport job.

**v2.8 – Wave 1 Questions and functionality (night of 23 Nov)**
1. [x] **SQ2a (Opus) Activities and situations for wave 1.** Goal: tap cards reaching the four cards: e.g. "Przeczytać umowę i znaleźć, co jest
   nie tak" (law; a27 already touches rules), "Narysować plan domu i pochodzić po budowie", "Rozebrać maszynę i złożyć ją z powrotem",
   "Wytłumaczyć coś młodszemu dziecku tak, żeby zrozumiało"; 4 to 6 new activities, 1 situation (e.g. a club meeting you must
   run), pictograms in `pictos.js`, strengths if one is missing. Weights as before. Check: tests pass.
2. [x] **SQ2b (Opus) Test kids and reachability.** Goal: personas J, K, L, M, one per new card, each gets "their" card in the top 3; new test
   in `tests/run.mjs`: every card is top 3 for at least one persona and no card is top 3 for more than half of them; old personas keep
   their first card. Old saved files: the notice "N nowych kart" lists only the new ones (as in 2.5). Check: tests pass.
3. [x] **SQ2c (Sonnet) Subjects and declaration helper.** Goal: matura subjects used by the new offers appear in the subject lists
   (WOS, geografia and others as needed); the declaration helper counts the new offers. Check: tests pass; helper output for persona J.
4. [x] **SR2.8 (Opus) Review and release v2.8.0** (radar; Liceum W1L1 `studiaCards` can now point to the new cards).

**Done in 2.8.0 (21 Nov 2026, afternoon).** 40 activities, 8 situations, 13 personas.
- Activities a36 contract or rules (law), a37 house or estate plan (architecture), a38 3D-printed working part (mechanics),
  a39 run activities for younger children (education), a40 make an office or school procedure simpler (administration);
  situation e8 "club meeting about a school pitch" (one answer per wave 1 card). Pictograms for all.
- Personas J (law), K (architecture), L (mechanics), M (education): each has its card **first**.
- New test in `tests/run.mjs`: each own card (F–M) is in its kid's top 3; no card is top 3 for more than half the kids
  (now max 3 of 13: edukacja, projektowanie, media-cyfrowe); 24 of 35 cards reach some top 3.
- Subjects: the new offers use only subjects already in the list (WOS, geografia, historia …); the declaration helper counts them.
- Checked 375 and 1280 px in three looks for J, K, L, M; no errors.

**v2.9 – Wave 2 Data (night of 24 Nov)**
1. **SW2a (Opus) Four cards.** `spoleczenstwo` "Społeczeństwo, polityka i praca socjalna" (sociology, political science, social work, family
   sciences; takes `uj-europeistyka` as `related`, not as home), `nauka` "Nauka i badania" (maths, physics, chemistry, biology, astronomy at
   UJ as a research path; the applied cards stay), `sztuka-scena` "Sztuka, muzyka i scena" (music academy, acting, fine arts; offers
   with `exam: true`: entrance exam or audition, no threshold, shown like the bilingual test tag), `historia` "Historia, kultura i
   dziedzictwo" (history, archaeology, philosophy, ethnology; `historia-sztuki` stays as a neighbour).
2. **SW2b (Sonnet) Offers, at least 3 per card.** Kraków: UJ Socjologia, Politologia, Praca socjalna (UKEN or other, if confirmed), UJ
   Matematyka, Fizyka, Chemia, Biologia, Astronomia; Akademia Muzyczna, Akademia Sztuk Teatralnych, ASP (Malarstwo, Grafika, Rzeźba);
   UJ Historia, Archeologia, Filozofia, Etnologia. Only what the official pages or otouczelnie confirm; audition dates in `next`.
3. **SW2c (Sonnet) Demand and pay** for the 4 cards (as SW1c).
4. **SD5 (Opus) UJ and UJ CM 2026 thresholds** from UJ's own results pages (v3.0 item 5): 22 old offers plus the new UJ offers.
5. **SR2.9 (Opus) Review and release v2.9.0.**

**Done in 2.9.0 (21 Nov 2026, evening).** 39 cards, 112 offers.
- Cards (each with `field`): `spoleczenstwo` (PSY), `nauka` (SCI), `sztuka-scena` (ART), `historia` (HUM).
- Offers (14 new, all with `url` and `field`): społeczeństwo: UJ Socjologia (`check`: subject list cut off in the source), AGH Socjologia,
  UEK Nauki społeczne stosowane; nauka: UJ Fizyka, UJ Astronomia, UJ Chemia, AGH Matematyka (`check`: subjects from the Kraków list);
  sztuka-scena: AST Aktorstwo, Akademia Muzyczna Instrumentalistyka, ASP Malarstwo, all `exam: true` (no threshold); historia: UJ Historia,
  UJ Archeologia (`check`), UJ Etnologia (also on spoleczenstwo), UJ Filozofia.
- New campuses: `uj-grodzka52`, `uj-wh`, `amuz`, `ast`, `asp-wm` (addresses with sources; travel data waits for the weekly job). 15 sources.
- Radar (Studia): Nauki ścisłe 2 → 3 (no longer "shared"), Sztuka 3 (4 → 7 items), Historia 3 (2 → 5), Psychologia i społeczne 3 (4 → 7).
  Below 3 now only Sport, Bezpieczeństwo, Turystyka (wave 3).
- Not done, moved: UJ Politologia and Praca socjalna (requirements not readable in the run), SW2c demand and pay, SD5 UJ thresholds → v2.11.
- Reachability today: `nauka` (G) and `historia` (I, D) reach a top 3; `spoleczenstwo` and `sztuka-scena` wait for their personas in v2.10.

**v2.10 – Wave 2 Questions and functionality (night of 25 Nov)**
1. **SQ3a (Opus) Activities and situations for wave 2:** e.g. "Zbadać, dlaczego ludzie się dzielą, i napisać o tym raport" (society),
   "Zrozumieć dowód z matematyki albo prawo fizyki" (science), "Przygotować występ i zagrać go przed ludźmi" (stage, may reuse a25),
   "Przeczytać stare dokumenty i ułożyć z nich historię" (history); 4 to 6 activities, 1 situation, pictograms, a strength if needed.
2. **SQ3b (Opus) Test kids and reachability** for the 4 cards (personas N, O, P, Q), same tests as SQ2b; check that personas A–M keep their
   first card.
3. **SQ3c (Sonnet) Entrance-exam tag** on offers with `exam: true` (card, road, compare table): "egzamin wstępny albo przesłuchanie",
   no points gap. Check: 375 and 1280 px.
4. **SR2.10 (Opus) Review and release v2.10.0.**

**Done in 2.10.0 (21 Nov 2026, evening).** 45 activities, 9 situations, 17 personas.
- Activities a41 inequality talks (society), a42 why nature works, atom to stars (science), a43 daily practice for the stage (stage arts),
  a44 archive documents, what really happened (history), a45 help someone find the right office or organisation (social work);
  situation e9 "school's 100th anniversary open day" (one answer per wave 2 card). Pictograms for all.
- Personas N (society), O (science), P (stage), Q (history): each has its own card **first**; A–M unchanged. 28 of 39 cards reach a top 3,
  max 4 of 17 kids per card.
- Entrance exam (SQ3c): one wording for all `exam: true` offers, "egzamin wstępny albo przesłuchanie" (was drawing and portfolio only),
  in the offer badge, the plan step and the compare table's threshold row ("decyduje egzamin" on the road).
- Checked 375 and 1280 px for N–Q, no script errors. Still open from v2.9: UJ Politologia, Praca socjalna, demand and pay, UJ thresholds.

**v2.11 – Wave 3 Data (night of 26 Nov)**
1. **SW3a (Opus) Three cards:** `zywienie` "Żywienie i dietetyka" (dietetics, food technology), `weterynaria` "Weterynaria, zwierzęta i rolnictwo"
   (UR Kraków: veterinary medicine, agriculture, horticulture, forestry, animal husbandry), `geografia` "Geografia, przestrzeń i planowanie"
   (geography, spatial planning, geoinformation). Thin cards: add the missing Sport and Turystyka offers (AWF and UEK courses, 3 or more each).
2. **SW3b (Sonnet) Offers** as above; **SW3c (Sonnet)** demand and pay.
3. **SR2.11 (Opus) Review and release v2.11.0.**

**Done in 2.11.0 (21 Nov 2026, evening).** 42 cards, 124 offers.
- Cards: `zywienie` (MED), `weterynaria` (BIO), `geografia` (BUD; `uek-gospodarka-przestrzenna` also points to it).
- Offers (12 new, all with `url` and `field`): UJ Dietetyka (`check`: campus), URK Dietetyka, URK Technologia żywności (`check`: length);
  URK Weterynaria (5,5 roku), Zootechnika, Rolnictwo; UJ Geografia i gospodarka przestrzenna, UKEN Geografia (`check`), UJ Geologia
  (`check`: second subject cut off); AWF Turystyka i rekreacja, Turystyka przygodowa (`check`), Trener zdrowia i sprawności fizycznej (`check`).
- New campus `uj-wgg` (ul. Gronostajowa 3a); URK offers use the main URK address for now. 13 sources.
- Radar (Studia): every field at level 3 or 4 (Sport 2 → 3, Turystyka 2 → 3, Budownictwo 4 → 7 items). Liceum still has
  Bezpieczeństwo and Turystyka at 1 (Liceum waves, Part 1).
- Not done: demand and pay for wave 2 and 3 cards; SD5 UJ thresholds (UJ results pages not opened in this run) → v3.0 list.

**v2.12 – Wave 3 Questions and functionality (night of 27 Nov)**
1. **SQ4a (Opus)** activities (cooking and nutrition, animals and plants already a26 and a29: check reach; maps and places), 1 situation,
   pictograms; **SQ4b (Opus)** test kids R, S, T and the reachability test for all cards (now about 43): none unreachable, none always on top.
2. **SR2.12 (Opus) Review and release v2.12.0.**

**Done in 2.12.0 (21 Nov 2026, evening).** 49 activities, 10 situations, 20 personas.
- Activities a46 read labels and plan a healthy week of meals (nutrition), a47 help with animals in a shelter, stable or vet (veterinary),
  a48 read maps and see why a city grows where it does (geography), a49 lead a group on a mountain trail or run a tent camp (tourism, sport);
  situation e10 "class week on a farm near Kraków" (food, animals, map and trails, evening programme). Pictograms for all.
- Personas R (nutrition), S (veterinary), T (geography): each has its own card **first**. C ("lubi wszystko") now starts with `zywienie`
  (same health group as before).
- Reachability: 32 of 42 cards are in some test kid's top 3; max 5 of 20 per card. **Not in any top 3 yet (for v3.0):** dane-medyczne,
  energetyka, jezyki, medycyna, obronnosc, pielegniarstwo, psychologia, sluzby, sport, woda. These are older cards without their own test kid,
  not cards that cannot be reached; v3.0 adds kids for them or explains why not.

**v3.0 – Coverage review (night of 28 Nov)**
1. [x] **SR3.0 (Opus):** radar at level 3 everywhere (or a written reason), spec doc section "Kompas Studia v3.0.0", declaration helper and star
   comparison checked with the new cards at 375 and 1280 px, "Kompas Studia v3.0.0"; tell Szymon with the radar table. Then the UI/UX items
   (v3.1–v3.3) in the order given above.

**Plan for v3.0 (planned 21 Nov 2026, night run; coded by the 22:45 task).** State before: 2.12.0 pushed; radar has every Studia field
at level 3 or 4 (Bezpieczeństwo and Turystyka are at 1 only in Liceum: Liceum waves, not this release); tests pass; 42 cards, 124 offers,
49 activities, 10 situations, 20 test kids; 32 of 42 cards reach a top 3. Open from the waves: 10 cards in no top 3; 12 cards with no
`demand` and no `pay`; UJ Politologia and Praca socjalna; 11 offers with `status: "check"`; SD5 UJ thresholds. This release closes them
and adds **no new cards, no new screens and no look changes** (UI/UX waits for v3.1). Order: SR3b and SR3c (data) → SR3a → SR3d → SR3.0.
One task = one commit; `git pull --rebase` before each push (Liceum may push the same night).

1. [x] **SR3a (Opus) Every card reaches a top 3.** Cards with no top 3 today: `dane-medyczne`, `energetyka`, `jezyki`, `medycyna`, `obronnosc`,
   `pielegniarstwo`, `psychologia`, `sluzby`, `sport`, `woda`. Add one test kid per card in `personas.json` (ids U, V, W, X, Y, Z, AA, AB,
   AC, AD; taps only: activities, situations, strengths, sliders; a short neutral label like "lubi pomagać chorym", no personal data).
   Each kid gets its card **first or top 3** with a fair answer set (answers a real kid with that interest would tap, not every card's
   one weird answer). If a card cannot get there, fix the weights first (at most ±10 on that card's own interests; no card more than
   20 points above its neighbours on any interest, the SW1a rule); do not add new questions; if still impossible, write the reason here.
   Then make the test in `tests/run.mjs` strict: **every** card (42 of 42) is top 3 for at least one kid; no card top 3 for more than half
   of the kids; A–T keep their current first card (list them in the test so a weight change cannot move them silently).
   Check: `node kompas/tests/run.mjs` says "42 of 42 cards"; the most frequent card stays at or under 5 of 30 if possible (write the number).
2. [x] **SR3b (Sonnet) Demand and pay for the cards that have none:** `media-cyfrowe`, `morze`, `lotnictwo`, `turystyka`, `historia-sztuki`,
   `spoleczenstwo`, `nauka`, `sztuka-scena`, `historia`, `zywienie`, `weterynaria`, `geografia` (and `demand` for `inz-biomed`).
   Demand: the Kraków lists already in `sources.json` (`barometr-krk-2026`, `korp-krk-2025-12`), same wording as SW1c. Pay: GUS 2024
   group and band (`gus-2024`) when the table shows a figure for the group; otherwise the 2020 group as for `architektura` (D7 method).
   Never a guessed band. A card with no source stays without the field; list those in the commit message and here.
   Check: `node kompas/tests/syntax.mjs` (every source used, every `sourceId` resolves).
3. [x] **SR3c (Sonnet) Close the open offers.**
   a) New offers for `spoleczenstwo`: **UJ Politologia** and **UJ Praca socjalna** (if UJ does not run praca socjalna in 2027, take UKEN
      or another public Kraków university that lists it). Each: `requires` from the official recruitment page (rekrutacja.uj.edu.pl or the
      university's own page) or otouczelnie, `status`, `sourceId` (new source with `asOf`), official `url`, `field: "PSY"`, `campus`
      (existing UJ campus if the address matches, otherwise a new one with address and source, travel marked pending), no threshold
      unless an official page shows one. The radar reads `field`; if an offer has none, add it to the mapping in
      `kompas/tools/coverage_radar.py`.
   b) Re-check the 11 offers with `status: "check"`: `ur-woda`, `uek-jakosc`, `uj-socjologia`, `agh-matematyka`, `uj-archeologia`,
      `uj-dietetyka`, `urk-technologia-zywnosci`, `uken-geografia`, `uj-geologia`, `awf-turystyka-przygodowa`, `awf-trener`, against the
      official page (subjects, length, campus). Confirmed → `sourced` with the new source; not confirmed → stays `check` with the reason
      in the commit message. Also find the official `url` for `pk-budownictwo`.
   Check: tests pass; radar re-run (Psychologia i nauki społeczne should go from 7 to 9 items).
4. [x] **SR3d (Opus, time box 20 min) SD5 UJ and UJ CM 2026 thresholds.** From UJ's results pages, or the otouczelnie "progi UJ 2026" page
   (same way as `otou-agh-progi-2026`). Only offers with a number on the page; store `year`, `points`, `max`, `round`, `sourceId` as for
   AGH (UJ points scale may differ: copy the page's maximum, never convert). If no page opens in the time box, move SD5 to v3.2 (it
   feeds the points estimate, item 8) and write that here.
5. [x] **SR3.0 (Opus) Review and release 3.0.0** (Szymon's text above, plus): radar re-run and the new table pasted in "Coverage waves" as
   "v3.0 result (Studia)" with the fields that moved; declaration helper output for 3 of the new kids; star and compare one offer from each
   wave (prawo, sztuka-scena with the exam tag, weterynaria) at 375 and 1280 px in three looks, no script errors; `node kompas/tests/liceum.mjs`
   still passes; version 3.0.0 in the four places; release table row v3.0 → pushed; "Major goals": waves done, next = v3.1 UI/UX
   (items 10, 7, screen part of 11); spec doc section "Kompas Studia v3.0.0" (Claude Docs); push to main.

**Done in 3.0.0 (21 Nov 2026, night).** 42 cards, 126 offers, 30 test kids.
- SR3a: test kids U–AD (dane-medyczne, energetyka, jezyki, medycyna, obronnosc, pielegniarstwo, psychologia, sluzby, sport, woda), taps only.
  Each has its card **first**; no weight change was needed. `tests/run.mjs` is strict now: 42 of 42 cards in some top 3, no card above
  half, A–AD keep their first card (listed in the test). Most frequent: `zywienie` 6 of 30 (X and AA have it third; could not get to 5
  with fair answers), `edukacja` 5.
- SR3b: Kraków demand for all 13 cards from `barometr-krk-2026` (deficit and surplus checked against the KORP Dec 2025 lists).
  **Pay not added** for media-cyfrowe, morze, lotnictwo, turystyka, historia-sztuki, spoleczenstwo, nauka, sztuka-scena, historia,
  zywienie, weterynaria, geografia: GUS 2024 Tablica 5 (xlsx) could not be opened and `gus-2020` has no figure for these groups.
  Moved to v3.1 (with the rest of item 6).
- SR3c: new offers UJ Politologia (`uj-insp`, ul. Reymonta 4) and UKEN Praca socjalna (`uken-izss`, os. Stalowe 17; UJ runs praca
  socjalna only as II stopnia). 10 of 11 `check` offers now `sourced` (official AGH, UEK, UKEN, AKF pages; otouczelnie 2026/27 for UJ
  and URK). Still `check`: `uj-dietetyka` (run by Wydział Lekarski UJ CM, place of classes not confirmed). `pk-budownictwo` has its `url`.
  AWF Kraków is now called Akademia Kultury Fizycznej (AKF); offers say so, the campus name stays for now. 8 superseded sources removed.
  The two new campuses wait for the weekly transport job.
- SR3d: **no 2026 UJ thresholds found** (otouczelnie and others show 2025/26 only; UJ pages refuse automated reading). SD5 moves to v3.2
  (it feeds the points estimate, item 8).
- SR3.0: radar table above ("v3.0 result"); declaration helper for X, AA, W; star and compare uj-prawo, ast-aktorstwo (exam tag),
  urk-weterynaria, uj-politologia at 375 and 1280 px in three looks: no page errors, nothing wider than the screen. Liceum tests pass.

**Not in v3.0 (moves to v3.1, decided by the planner unless Szymon says otherwise):** official `url` for the 86 older offers that have none
(item 11 data, done with its screen part in v3.1, Sonnet); GUS 2024 pay for the old cards still on `gus-2020` (item 6 rest, v3.1 Sonnet).

### Ukrainian version (set by Szymon 24 Nov 2026, 15:45; top priority, releases v3.1–v3.6)

> **Renumbered 24 Nov 2026 (17:19), English added.** v3.4 is now **English** (done, `?lang=en`). Wherever the Ukrainian section below says v3.4 read **v3.5** (cards in Ukrainian), v3.5 = **v3.6** (offers), v3.6 = **v3.7** (Ukraine data stream); the UI/UX plan v3.7/v3.8/v3.9 is now **v3.8/v3.9/v3.10**. Cards, offers and universities stay Polish in every language until their own release (Szymon: "by default polish ... for now").

**Goal.** A Ukrainian-speaking teenager can do the whole Studia flow (taps, story, Kierunki, report, file) in Ukrainian, and can see which
Kraków studies connect to Ukraine. Szymon's order: **(1) the main UI, (2) the questions, (3) courses and university descriptions,
(4) a data stream** that finds universities with an education or a dedicated diploma related to Ukraine. Thresholds and pay wait for v4.0.
Liceum is not part of this track (its own Ukrainian task I1/I2 stays in Part 1 and reuses what v3.1 builds).

**Decisions taken by the planner (safest reading; Szymon can change any of them, tell the planner in the plan message):**
- **UK-A One app, two languages.** A switch PL | UA in the header and a link `?lang=ua`; no second app. Polish stays the single source of
  truth for facts. Ukrainian is an **overlay**: UI texts in `studia/i18n/pl.json` and `ua.json` (key → text); data texts in
  `studia/i18n/ua/*.json` keyed by the same ids as the Polish data (only the text fields). A missing Ukrainian text falls back to Polish
  (never to an empty field), and a test prints how many are missing.
- **UK-B Polish names stay visible.** **University names stay in Polish, not translated, in every language (UA and EN; Szymon, 24 Nov 2026 evening).** Studies, exam and recruitment terms are written in Ukrainian with the official Polish
  name in brackets, for example "Ягеллонський університет (Uniwersytet Jagielloński)", because every recruitment page is in Polish.
  Addresses, links and source titles are not translated.
- **UK-C The language lives in the saved file** (`lang`); an old file without `lang` opens in Polish; the exported file and the report
  use the chosen language; loading never changes the answers (they are ids).
- **UK-D Reader.** A Ukrainian-speaking teenager who goes through the Polish school system, so the matura route stays as it is. The route of a
  newcomer with a Ukrainian school certificate (recognition, Polish language level) is a separate information page in v3.6 (UK-D3),
  **not** part of the scoring.
- **UK-E Who wrote the Ukrainian.** Claude, not a native speaker. Simple words for a 14–18-year-old (as Liceum I2). The footer says so
  ("Переклад зроблено за допомогою ШІ і ще не перевірений носієм мови") until a native speaker has read it; `tools/i18n_review.py`
  makes a two-column sheet (Polish | Ukrainian) for that reader, and `i18n/REVIEWED.md` lists what has been read and by when.
- **UK-F Fixed terms.** One glossary file (`studia/i18n/glossary.json`: matura, rozszerzenie, próg punktowy, rekrutacja, IRK, deklaracja,
  kierunek, licencjat …, each with one Ukrainian wording and one short explanation). Every translation uses it; the glossary page (v3.2)
  shows it.
- **UK-G New text rule (from v3.1 on).** Every new user-facing text goes through `t()` and has a Ukrainian string in the same release;
  the key-parity test fails otherwise. Plural forms use the shared helper (Polish and Ukrainian both have three forms, with different rules).
- **UK-H Agents.** Translation tasks are for **Sonnet** subagents (cheap, good at Ukrainian), always given the glossary and the Polish
  original; Opus reviews and fixes. (The 22/23 Nov night runs failed with "usage limit reached"; a lighter plan per night helps.)

**Facts found on 24 Nov 2026 (so the planner does not rediscover them).**
- `studia/fonts` has only **latin and latin-ext** files of Inter, Fraunces and JetBrains Mono: Ukrainian text would silently fall back to
  system fonts. Inter and JetBrains Mono have Cyrillic; **Fraunces has none**. The pop look uses Fraunces for headings
  (`skin-pop.css` line 30, `v11.css` line 53); neon uses Inter and the mono font in capitals.
- Polish text in code: `app.js` 306 lines, `story.js` 53, `index.html` 13, `illus.js` 6 (text inside the SVG illustrations),
  `core/scoring.js` 41 and `core/export.js` 29 (shared with Liceum: Liceum imports only `provenStrengths` and `parseSaved`).
- Data text: `opportunities.json` 79 KB (42 cards), `offers.json` 81 KB (126 offers), `questions.json` 17 KB, `scenarios.json` 3 KB,
  `core/strengths.json` 3 KB, `core/dimensions.json` 1 KB. Test kids (`personas.json`) are not translated.
- Existing Ukraine links: card `ukraina` ("Odbudowa Ukrainy i współpraca", languages `uk`, `en`) with two offers (`uj-filologia-ukrainska`,
  `uj-europeistyka`); the scenario "Pokój w Ukrainie…"; language code `uk` on cards.

**v3.1 – UK-1a Foundation: DONE 24 Nov 2026 (3.1.0).** The language code is **`ua`** (Szymon, 24 Nov 2026): file names `ua.json`, `studia/i18n/ua/`, `?lang=ua` (`?lang=uk` is accepted and turns into `ua`), the switch reads PL | UA; only `<html lang>` says `uk`. The card data language code `uk` is unchanged.
What shipped: `core/i18n.js` (t, plural, setLang, getLang, loadDict); all Polish text of `studia/app.js`, `story.js`, `illus.js`, `index.html` (`data-i18n`, `data-i18n-attr`) in `studia/i18n/pl.json` (682 keys) and of `core/scoring.js` and `core/export.js` in `core/i18n/pl.json` (164 keys; Liceum loads that file too, its behaviour is unchanged); switch with `?lang=ua`, `<html lang>`, title and meta description, `lang` saved in the file and restored on load; Cyrillic fonts (Inter 400/600, JetBrains Mono 500, Source Serif 4 as the Cyrillic heading face of Fraunces, OFL, all local); tests: `tests/snapshot.mjs` (Polish export and result hashes for 30 kids), `tests/ui_text.py` (Polish text of 18 screens x 3 kids; proved byte-identical to 3.0.0 before the version bump), i18n key checks in `tests/syntax.mjs` (every `t()` key exists, no unused key, ua keys subset of pl, strict parity once `ua.json` has keys; fragment files not allowed), `tests/_i18n.mjs` loads the dictionaries for node tests.
Notes for v3.2: `ua.json` is an empty stub, so `?lang=ua` still shows Polish text everywhere except the switch (fallback works, no errors). New helpers `langName(code)` and `whereLabel(value)` in `core/scoring.js`; `LANG_NAMES` values are getters. Places that show stored Polish identifiers (language levels, sports, WHERE places, robustness levels `wysoka`/`średnia`/`niska`) go through lookup keys: check them on every screen when translating. Plural rule (`plural()`) equals the Polish and Ukrainian rule; two known edge cases where the old Polish ternaries and the rule differ (0 areas, 22-24 areas) do not occur in the data. Compare `tests/ui_text.py` output with `UI_LANG=ua python3 kompas/tests/ui_text.py` (dumps to /tmp) to find Polish text left on a Ukrainian screen. The "Wczytano plik" notice sits under the sticky bar on the results page (older issue, not from this release).
Original task list for v3.1 (all done):
1. **UK1a (Opus) `kompas/core/i18n.js`.** `t(key, params)` with `{name}` placeholders, `setLang`, `getLang`, `plural(n, {one, few, many})` with
   the Polish and the Ukrainian rule, fallback to Polish. No network call (the files are fetched like the other data files). Used by
   Studia now and by Liceum later.
2. **UK1b (Opus) Texts out of the code.** Move every user-facing text of `studia/app.js`, `story.js`, `index.html`, `illus.js` and the Polish
   sentences produced in `core/scoring.js` and `core/export.js` into `studia/i18n/pl.json` (core functions return a key and params, or get
   `t`; Liceum's two imports must keep working and `node kompas/tests/liceum.mjs` must pass). Do it screen by screen, one commit per file.
   **Safety net first:** before touching anything, add a test that builds the markdown export and the declaration helper text for kids A–AD
   and compares with a stored snapshot (`tests/snapshots/pl-export.json`); after the refactor the Polish output must be identical.
3. **UK1c (Opus) Switch and file.** PL | UA switch in the header (two chips, 44 px high), `?lang=ua`, `<html lang>` set, `lang` in the saved file
   (`blank()`, `parseSaved`), loading keeps the language, document title translated.
4. **UK1d (Opus) Cyrillic fonts.** Add Cyrillic files next to the others (from the `@fontsource` packages on npm: Inter 400/600 and
   JetBrains Mono 500 cyrillic; one serif with Cyrillic and an open licence for headings in the pop look, for example Source Serif 4 or
   Literata), `@font-face` with `unicode-range`, licence files in `studia/fonts`, files stay local (no runtime network).
   Check headings in the default, pop and neon looks with a Ukrainian test string.
5. **UK1e (Opus) Keys for tests.** `tests/syntax.mjs`: `pl.json` and `ua.json` have the same keys (uk may be a stub in this release), no key is
   unused, every `t('…')` in the code exists in `pl.json`.
   Check: tests pass; Polish export snapshot unchanged; `?lang=ua` opens without errors (Polish text shows where Ukrainian is missing);
   click-through at 375 and 1280 px in three looks; Liceum tests pass. Version 3.1.0 in the four places and `dataVersion`.

**v3.2 – UK-1b Main UI in Ukrainian: DONE 24 Nov 2026 (3.2.0).** `studia/i18n/ua.json` (689 keys) and `core/i18n/ua.json` (164 keys) are complete and checked: strict key parity, same `{placeholders}` and HTML tags as Polish, no Polish letters outside brackets (`tests/syntax.mjs`). Translated by four Sonnet helpers with `studia/i18n/glossary.json` (25 terms, UK-F), reviewed by Opus for consistency (chapter names, terms). Footer AI notice and a glossary page "Словничок" (`#/slownik`, footer link) show in Ukrainian only. `plural()` now follows each language's rule (Ukrainian "one" = 1, 21, 31…) and a language may add `key.other` for fractions (`2,5 року`). `tools/i18n_review.py` writes `studia/i18n/review-ua.md` (Polish | Ukrainian | correction, for a native reader: Szymon's wife or Gemini); `studia/i18n/REVIEWED.md` is the log of what was read. Polish UI checked byte-identical to 3.1.0 on 54 screens; no horizontal overflow at 375 px in the three looks (the scrolling menus scroll as in Polish).
Still Polish in `?lang=ua` (data, comes in v3.3 to v3.5): question and answer texts, option labels (certainty, study length, reach), strength and dimension names, scenario texts, card and offer texts, institution names. Open wording questions from the translators for the reader: «післясередня школа (szkoła policealna)» is a coinage; «Міст» for the card "Most"; the line about EU citizens in the Germany note may not apply to every reader; "bl." abbreviation «бл. 15 хв».
Original task list for v3.2 (all done):
1. **UK2a (Sonnet, brief with glossary) `ua.json`** for all keys of `pl.json` (about 440 lines): story page, parts, buttons, notices, report,
   errors, file messages, plural forms, footer line (UK-E). Simple words; terms as in the glossary; no word-for-word Polish.
2. **UK2b (Opus) Glossary page** "Словничок" (footer link, same pattern as the sources page): matura, rozszerzenie, próg, rekrutacja, IRK,
   deklaracja maturalna, kierunek, licencjat, magister… each with the Polish term in brackets and one short explanation.
3. **UK2c (Opus) Layout.** Ukrainian words are about 10–15 % longer. Check 375 px, three looks: buttons, chips, the road, tables, the compass
   (the SVG text uses the `wrap` helper by number of characters: test with the longest Ukrainian strengths), the neon capitals.
4. **UK2d (Sonnet) `tools/i18n_review.py`** writes `i18n/review-uk.md`: a table with key, Polish, Ukrainian for a native reader; and
   `i18n/REVIEWED.md` (empty list of what was read).
   Check: key parity strict; no Polish letters (ą ć ę ł ń ó ś ź ż) in `ua.json` values except inside brackets or in the glossary
   (test with a short allow-list); `?lang=ua` shows no Polish UI text on the 12 screens; export and report in Ukrainian;
   375/1280 px, three looks, no script errors. Release 3.2.0.

**v3.3 – UK-2 Questions in Ukrainian: DONE 24 Nov 2026 (3.3.0).** Overlay files `studia/i18n/ua/{questions,strengths,dimensions,scenarios}.json` (same shape as the Polish data, only text fields, items matched by `id`) laid over the Polish data by `core/overlay.js`; missing texts stay Polish. In the app: `applyDataLang()` (on start, on language switch, on file load). Translated by four Sonnet helpers (49 activities, 10 situations with 4 answers each, certainty, study length, private/public, languages, 5 doubts with their answer cards, 3 reflection prompts with taps, 19 strengths with proofs in the present tense, interests/work-style/values, scenarios, forces, sectors) plus `subjectNames` (12 matura subjects) and `placeNames` (reach screen) written by Opus. Stored Polish identifiers (subjects, places) are shown through `nm('subject'|'place', id)` in `core/i18n.js`; answers and the saved file still hold the Polish ids, so a file made in one language opens in the other. Strict test in `tests/syntax.mjs`: every text field of every item has a Ukrainian text, no Polish letters outside brackets, forces keep their numbers, no overlay item without Polish original. `tools/i18n_review.py` now lists 270 data texts too (`review-ua.md`). Polish UI byte-identical to 3.2.0 on 54 screens; scoring unchanged (Polish snapshot of 30 kids).
Still Polish in `?lang=ua` (v3.4 and v3.5): card names and texts, offer and university names, source titles; the kid's own typed answers stay as typed.
Open wording for the reader: «установа» for «urząd»; «АЕС запізнюється» for «atom spóźniony»; «Лавірування» as a scenario name; «ВДЕ» for OZE.
Original task list for v3.3 (all done):
1. **UK3a (Sonnet) `studia/i18n/ua/questions.json`:** 49 activities, 10 situations with all answers, certainty, subjects (matura subjects with
   Polish name in brackets), languages and levels, doubts, reflection prompts, neededWhere, homePlaces, studyLength, privateOk.
2. **UK3b (Sonnet) Strengths and dimensions:** `core/strengths.json` (19 names and examples) and `core/dimensions.json` as overlay files
   (`studia/i18n/ua/strengths.json`, `dimensions.json`); `scenarios.json` (scenarios, forces, sectors, shrinking) as `uk/scenarios.json`.
3. **UK3c (Opus) Wiring and review.** The app reads the overlay when `lang=uk` (a small `tr(kind, id, field)` helper next to `t()`, falling
   back to Polish); review all Sonnet text against the glossary; the text inside `illus.js` illustrations goes through `t()` (UK1b).
   Check: test "every activity, situation, strength, dimension and scenario has a Ukrainian text" (strict in this release); personas results
   unchanged (scoring does not use text); `?lang=ua` through the whole question flow at 375 px; the long answers do not break the tap cards.
   Release 3.3.0.

**v3.4 – UK-3a Directions (cards) in Ukrainian.**
1. **UK4a (Sonnet, 3 batches of 14 cards) `studia/i18n/ua/opportunities.json`** keyed by card id: name, roles, whoYouHelp, whatYouGet, whyNeeded,
   dayInLife (3), growth (3), experiment, robustnessNote, demand text. The numbers and labels (demand level, force names, robustness
   A/B/C) use the glossary or `ua.json`.
2. ~~**UK4b**~~ **Dropped by Szymon (24 Nov 2026 evening): university names stay Polish in every language.** Old text: **UK4b (Sonnet) `studia/i18n/ua/institutions.json`:** about 25 universities and schools: Ukrainian name + official Polish name (rule UK-B),
   short forms used on the road (`shortInst` in `app.js`).
3. **UK4c (Opus) Wiring and review** (as UK3c); card names in the report, the compass, Kierunki and the compare table.
   Check: strict test "every card and institution has a Ukrainian entry"; no overlay id missing in the base data (rename safety);
   Polish snapshot unchanged. Release 3.4.0.

**v3.5 – UK-3a Directions (cards) in Ukrainian: DONE 24 Nov 2026 (3.5.0).** `studia/i18n/ua/opportunities.json` (42 cards: name, roles, whoYouHelp, whatYouGet, whyNeeded, demand text, dayInLife, growth, experiment, robustnessNote, GUS group as "Ukrainian (Polish)") written by three Sonnet helpers (14 cards each) and reviewed by Opus (fixes: "ШІ" instead of "AI" as in the footer, "Служби і рятувальна справа", "Програмування і ШІ", two wordings). Loaded **only for `?lang=ua`** (`applyDataLang()` lays it over `dataPl.opportunities`); English and Polish keep the Polish cards (English UI text checked identical to 3.4.0 on 54 screens). University names untouched (test). New strict test in `tests/syntax.mjs`: every card has every text field, list lengths and numbers equal, no Polish letters outside brackets and university names, no text left identical to Polish, no ids/codes in the overlay, no university name changed, card names not too long, no `en/opportunities.json`. `tests/snapshot.mjs` (V0) and `tests/ui_text.py` now ignore the version number, so a version bump no longer breaks them. Small fix: the strength line on the "mocne" screen showed the stored Polish place ("w językach") in Ukrainian; it now goes through `whereLabel` (Polish unchanged). Layout: `?lang=ua` at 375 and 1280 px in three looks, cards, compass, results: nothing wider than the screen, no script errors. Radar unchanged. `review-ua.md` now lists 862 data texts (cards included).
Open wording for the reader (cards): «парамедик» for «ratownik medyczny»; «медбрат» for «pielęgniarz»; «мундирні служби»; «у рівновазі» for demand «w równowadze»; «радник-юрист (radca prawny)»; «призначений вчитель (nauczyciel mianowany)»; «громада» for «gmina»; «група продовженого дня» for «świetlica».
Still Polish in `?lang=ua` (v3.6): offer names and notes, `requires` text, next steps; university names stay Polish for good.

**v3.5 concrete plan (planner, 24 Nov 2026 evening; this is the "v3.4 – UK-3a" list above, renumbered). Set `3.5.0`. All tasks done (V0 [x], V1 [x], V2 dropped, V3 [x], V4 [x], V5 [x]).**
State before: 3.4.0 pushed (English). Tests on 24 Nov: `syntax.mjs`, `run.mjs` (42 of 42 cards in a top 3), `liceum.mjs` and
`ui_text.py` (54 screens unchanged) pass; radar unchanged. **`snapshot.mjs` fails (30 kids, `md` only)**: the only difference is the
version line (`Wersja: v3.4.0`, `"version": "3.4.0"`), because the hashed export contains `appVersion` and 3.4.0 did not refresh the
snapshot. Not a real Polish change (checked with a diff of kid A against 3.3.0).
Size: one session, about 1.5 h, light (the 22/23 Nov runs hit the usage limit). Order: V0 → V1 (three Sonnet helpers in parallel) → V3 → V4 → V5 (V2 dropped). All must be in. Cards, offers and universities stay **Polish in English** (`?lang=en` must not change).
Scope of this release: card texts in Ukrainian; university names stay Polish. Not here: offer names, `requires.note`, `next` (v3.6), campus
names and addresses (stay Polish, UK-B), source titles (never translated).

- [x] **V0 (Opus, 10 min) Snapshot without the version.** In `tests/snapshot.mjs` hash the export with the version line and the
  `"version"` field replaced by a fixed text (so every version bump does not break it), then `--update` once and check that the
  `result` and `decl` hashes did not move. Commit "Kompas Studia v3.5 V0: Polish snapshot ignores the version number".
  Check: `node kompas/tests/snapshot.mjs` says "Polish snapshot unchanged (30 kids)".
- [x] **V1 (Sonnet x3, in parallel; Opus reviews) `studia/i18n/ua/opportunities.json`.** Same shape as `studia/data/opportunities.json`,
  items matched by `id`, only text fields: `name`, `roles`, `whoYouHelp`, `whatYouGet`, `whyNeeded`, `demand.text`, `dayInLife` (3),
  `growth` (3), `experiment`, `robustnessNote` (16 cards), `pay.group` (30 cards). Not: `id`, `cluster`, `force`, `values`, `strengths`,
  `related`, `languages`, `field`, `demand.level`, `robustness`, any `sourceId` (ids and codes stay as they are).
  Batches by position in the file: cards 1–14, 15–28, 29–42; each helper writes its own part file in the scratch folder and Opus joins
  them into one file (no fragment files in the repo, `syntax.mjs` forbids them). Brief for each helper: the Polish original of its
  14 cards, `studia/i18n/glossary.json`, the rules UK-B/UK-E/UK-F, "simple words for a 14–18-year-old, no grading tone, keep every
  number and the word Kraków, list lengths stay the same, university names stay exactly as in Polish (never translated), exam terms as in the glossary".
  Card names must stay short (they sit on the compass, the road and chips): at most about 1.3 x the Polish length.
  Check: list lengths equal; numbers equal (reuse the force-number check idea); no Polish letters outside brackets.
- **V2 dropped (Szymon, 24 Nov 2026 evening): university names stay in Polish in every language, not translated (also not in English).** No `institutions.json`; `institution` and `shortInst()` stay as they are. Test in V3: the Ukrainian card overlay must not change any university name that appears in a card text.
- [x] **V3 (Opus) Wiring.** In `studia/app.js` the startup loader asks for `opportunities` **only for `ua`** (no 404 for
  `en`); `applyDataLang()` lays `ua/opportunities.json` over `dataPl.opportunities` with `overlay()`. Offers and university names are
  not touched (they stay Polish). Polish and English get `dataPl` unchanged. Check that card names in the compass (`story.js` `sceneSvg`, `wrap` helper), Kierunki road
  (text is cut at 46 characters: check it does not cut inside the bracket badly), compare table, report and the markdown export show
  Ukrainian. Scoring uses ids only; if anything in `core/scoring.js` compares card or institution names, stop and keep Polish there.
  New user-facing text (if any, for example a hint "назви університетів також польською") goes through `t()` with a string in
  `pl.json`, `ua.json` **and** `en.json` (rule UK-G).
  Tests in `tests/syntax.mjs` (strict, same pattern as lines 120–146): every card has a Ukrainian entry with all the text fields above;
  no overlay id that is not in the Polish data (rename safety); no Polish letters outside brackets and outside university names
  (allow-list: the `institution` strings of `offers.json`). `tools/i18n_review.py`: add the card texts to `review-ua.md`.
- [x] **V4 (Opus, 15 min) Layout check.** `?lang=ua` at 375 and 1280 px, three looks (none, `?skin=pop`, `?skin=neon`): compass with the
  longest Ukrainian card names, a card detail, the Kierunki road and panel, compare table, report. No line wider than the screen, no
  script errors. Also open `?lang=en` once: cards still Polish, no errors.
- [x] **V5 (Opus) Review and release 3.5.0.** Read the Sonnet text against the glossary (terms the same in all three batches, for example
  the card names that also appear in the questions); run `snapshot.mjs`, `syntax.mjs`, `run.mjs`, `liceum.mjs`, `ui_text.py` (Polish 54
  screens unchanged) and also `UI_LANG=en python3 kompas/tests/ui_text.py` against 3.4.0 if easy (English must not change); radar re-run
  (should not move). Version 3.5.0 in the four places (search "3.4.0" in `kompas/studia`), then `node kompas/tests/snapshot.mjs`
  again (after V0 it must still pass). `REVIEWED.md`: one line "cards, written by AI, not yet read". Release table row
  v3.5 → done; short "Kompas Studia v3.5.0" section in the spec doc (Claude Docs). One task = one commit; `git pull --rebase` before
  pushing.
Decided by Szymon (24 Nov 2026 evening): university names, full and short, stay in Polish in every language.

**v3.5 – UK-3b Studies (offers) in Ukrainian.**
1. **UK5a (Sonnet, 3 batches of about 42 offers) `studia/i18n/ua/offers.json`** keyed by offer id: study name (rule UK-B: Ukrainian with the
   Polish name in brackets in the detail view), `requires.note`, `next`, any other note shown to the kid. Source titles and links stay as they are.
2. **UK5b (Opus) Subject names everywhere:** the declaration helper, compare table, `requires` text, plan steps and export use the Ukrainian
   subject names (matura subjects from UK3a); the "exam or audition" wording of arts offers; status labels ("do sprawdzenia").
3. **UK5c (Opus) Review** (as UK3c) and the review sheet updated (`tools/i18n_review.py` includes data text).
   Check: strict test "every offer has a Ukrainian entry"; star, compare and declaration helper in Ukrainian for 3 kids at 375 and 1280 px,
   three looks; Polish snapshot unchanged. Release 3.5.0.

**v3.6 – UK-3b Studies (offers) in Ukrainian: DONE 25 Nov 2026 (3.6.0).** `studia/i18n/ua/offers.json` (126 offers: `name`, `requires.note`, `next`, `cost` for 4) written by four Sonnet helpers (three batches of 42 offers for the notes, one helper for the 103 different study names, so the same Polish name always gets the same Ukrainian name) and reviewed by Opus (fixes: «право на самостійну роботу в будівництві (uprawnienia budowlane)», «просторове планування» for gospodarka przestrzenna, SOR spelled out, «Екстрена медична допомога», «Акторська майстерність», «Сільське господарство», «Стоматологія», «Фінанси та облік», «Гра на інструментах», «Польська філологія для вчителів»). Loaded **only for `?lang=ua`**; Polish and English keep the Polish offers (English UI text checked against 3.5.0 on 54 screens: the only change is the confidence fix below). `levelNames` (9 study levels) in `ua/questions.json`, shown with `nm('level', …)` in the offer detail, the compare row and the markdown export. The offer detail and the compare view show the official Polish study name in brackets after the Ukrainian one (`plName()` in `app.js`, rule UK-B); lists, road, chips and the compass show only the Ukrainian name. "Global business services" stays as it is (the official name is English). Strict test in `tests/syntax.mjs`: every offer has every text field, only those fields, numbers equal, no Polish letters outside brackets and university names, university names unchanged, one Ukrainian name per Polish name, name length, `levelNames` complete, no `en/offers.json`. `tests/ui_text.py` now runs with a fixed browser clock (2026-11-21), so it no longer depends on today's date (W0). Small fix: the line "Певність результатів: …" showed the Polish level (`średnia`) in Ukrainian and English; it now uses `story.need.*` (Polish unchanged). Layout: `?lang=ua` at 375 and 1280 px in three looks, 3 test kids, with stars and compare (table and swipe cards), cards, compass and results: nothing wider than the screen, no script errors; `?lang=en` once: offers Polish, no errors. Radar unchanged; scoring snapshot unchanged (30 kids). `review-ua.md` now lists 1253 data texts.
Open wording for the reader (offers): «ліценціат» (from the glossary); «вчитель-асистент» for «nauczyciel wspierający»; «III спортивний розряд (klasa sportowa)»; «консультації (poradnia)»; «аплікація (aplikacja)» for the lawyer training; «Медична аналітика»; «Технік пожежної справи».
Still Polish in `?lang=ua`, left for later (not in this release): campus names and addresses, university names (for good), source titles, the round label of thresholds («I cykl»), and the transport method line from `transport.json` ("z przystanków Dworzec Główny, wtorek rano…", inside a Ukrainian sentence on the results page; candidate for v3.8 or v3.9 together with the travel-time work). The markdown export writes "3.5 року" with a dot (older, also in Polish).

**v3.6 concrete plan (planner, 25 Nov 2026; this is the "v3.5 – UK-3b Studies" list above, renumbered). Set `3.6.0`.**
State before: 3.5.0 pushed (Ukrainian cards). Tests on 25 Nov: `snapshot.mjs` (30 kids), `syntax.mjs`, `run.mjs` (42 of 42 cards in a top 3),
`liceum.mjs` pass; radar unchanged. **`ui_text.py` fails on `0/kompas`, `7/kompas`, `21/kompas` only**: the cause is the date line
"TWOJE WYNIKI · 25 LISTOPADA 2026" (the snapshot was taken on 24 Nov). Checked: the screen texts of 3.5.0 (`c40309c`), V0 (`9f27d9f`) and
`main` are identical apart from the version number, so the Polish app did not change; the test depends on today's date.
Data to translate (`studia/data/db/pl/krakow/offers.json`, 126 offers): `name` (103 different, longest 53 characters), `requires.note`
(126, about 11 000 characters), `next` (126, about 8 000 characters), `cost` (4 offers). About 22 000 characters in all, smaller than the cards.
Size: one session, about 1.5 h, light (no split needed). Order: W0 → W1 (three Sonnet helpers in parallel) while Opus does W2 and W3 → W4 → W5.
Offers and universities stay **Polish in English** (`?lang=en` must not change; no `en/offers.json`). University names stay Polish in every language.
Not in this release: the Ukraine data stream (v3.7), campus names and addresses, source titles, thresholds and pay (v4.0).

- [x] **W0 (Opus, 10 min) `ui_text.py` without today's date.** Make the test independent of the day it runs: preferred, a fixed clock in the
  browser (Playwright `page.clock.set_fixed_time(...)` before `goto`, same day as the export date `2026-11-21`), otherwise normalise the
  results date line in the hashed text (as the version number is now). Before `--update`, compare the dumped Polish texts with the
  24 Nov ones and make sure the only difference is the date. Commit "Kompas Studia v3.6 W0: UI text snapshot ignores today's date".
  Check: `python3 kompas/tests/ui_text.py` says "Polish UI text unchanged (54 screens)", also when run twice.
- [x] **W1 (Sonnet x3, in parallel; Opus reviews) `studia/i18n/ua/offers.json`.** A list like `offers.json`, items matched by `id`, only the
  text fields `name`, `requires.note`, `next`, `cost` (when the Polish has it). Not: `institution`, `level`, `kind`, `campus`, `cards`,
  `field`, `status`, `sourceId`, `url`, `threshold`, `requires.countFrom/must/main/...` (ids, subject ids and codes stay as they are).
  Batches by position in the file: offers 1–42, 43–84, 85–126; each helper writes its own part file in the scratch folder, Opus joins them
  (no fragment files in the repo). Brief for each helper: the Polish original of its 42 offers, `studia/i18n/glossary.json`, the subject
  names from `studia/i18n/ua/questions.json` (`subjectNames`), rules UK-B/UK-E/UK-F and: "simple words for a 14–18-year-old; `name` in
  Ukrainian only, **without** the Polish name in brackets (the app adds it in the detail), at most about 1.3 x the Polish length; university
  names stay exactly as in Polish; matura subjects as in `subjectNames`; recruitment terms (rozszerzenie, próg, IRK, egzamin wstępny,
  licencjat, inżynier, jednolite magisterskie, szkoła policealna, PSP) as in the glossary with the Polish term in brackets the first time
  in a text; keep every number, year, 'Kraków' and abbreviations". Same name → same translation (103 different names for 126 offers:
  give each helper the full list of names with their ids so repeated names match across batches).
  Check: every id present once; numbers equal; no Polish letters outside brackets and university names.
- [x] **W2 (Opus, 15 min) Study level names.** `level` stays the Polish value (the regex in `levelTerm()` in `studia/app.js` and
  `kind === 'policealna'` in `core/scoring.js` use it). Add `levelNames` (the 9 different `level` values → Ukrainian) to
  `studia/i18n/ua/questions.json` next to `subjectNames`, register it with `setNames('level', …)` in `applyDataLang()` and show it with
  `nm('level', o.level)` in the offer detail (`app.js` about line 703), the compare row "length" (about line 1112) and the export compare
  (`core/export.js` line 94). Polish and English: `nm` falls back to the Polish value, so nothing changes there.
- [x] **W3 (Opus) Wiring and tests.** `OV.ua` gets `'offers'` (English list unchanged); `dataPl` keeps the Polish `offers`; `applyDataLang()`
  lays `ua/offers.json` over `dataPl.offers` with `overlay()` (stars, compare and the saved file use ids, so a file made in one language
  opens in the other). In Ukrainian the offer detail and the compare table show the official Polish study name in brackets after the
  Ukrainian one (rule UK-B; small helper next to `shortInst`, reads `dataPl`); short places (road text cut at 30 characters, chips, compass
  extras) show only the Ukrainian name. If the bracket needs a new user-facing text, it goes through `t()` with strings in `pl.json`,
  `ua.json` **and** `en.json` (UK-G). Check that `core/scoring.js` steps and plan texts (`core.step.pol_next`, `core.plan.*`), the
  declaration helper list, star list, compare, report and the markdown export show the Ukrainian `name`/`note`/`next` (they take them from
  `data`); scoring itself uses ids and `kind` only.
  Tests in `tests/syntax.mjs` (same pattern as the cards, line 155 on): every offer has a Ukrainian entry with `name`, `requires.note`,
  `next`, and `cost` where the Polish has one; no overlay id missing in the Polish data; only those fields in the overlay; no Polish letters
  outside brackets and university names; `institution` never in the overlay; `levelNames` covers every `level` in `offers.json`;
  `studia/i18n/en/offers.json` must not exist. `tools/i18n_review.py`: add the offers and `levelNames` to `review-ua.md`.
- [x] **W4 (Opus, 15 min) Layout check.** `?lang=ua` at 375 and 1280 px, three looks (none, `?skin=pop`, `?skin=neon`), with 3 test kids:
  Kierunki road and panel (long names cut well), offer detail with the Polish name in brackets, star list, declaration helper list,
  compare table (1280) and compare cards (375), plan steps, report, markdown export. No line wider than the screen, no script errors.
  Also `?lang=en` once: offers still Polish, no errors.
- [x] **W5 (Opus) Review and release 3.6.0.** Read the Sonnet text against the glossary (same terms in the three batches; same names for
  the same Polish name; subject names as in `subjectNames`). Run `snapshot.mjs`, `syntax.mjs`, `run.mjs`, `liceum.mjs`, `ui_text.py`
  (Polish 54 screens unchanged) and `UI_LANG=en python3 kompas/tests/ui_text.py` compared with a dump from 3.5.0 (English must not
  change); radar re-run (must not move). Version 3.6.0 in the four places (search "3.5.0" in `kompas/studia`). `REVIEWED.md`: one line
  "offers, written by AI, not yet read". Release table row v3.6 → done; short "Kompas Studia v3.6.0" section in the spec doc
  ("Kompas – study & school choice app (spec)", Claude Docs). One task = one commit; `git pull --rebase` before pushing (Liceum may push
  the same night; keep both sides).
Safest reading used (Szymon can change it): the Ukrainian study name stands alone in lists and on the road; the Polish official name is
added in brackets only in the detail and the compare table.

**v3.6 – UK-4 Ukraine data stream (Opus research, Sonnet data entry; time-boxed per university).**
**Rules:** official pages only (university recruitment or international pages, faculty pages, official programme descriptions; otouczelnie only
as a pointer); every row has `sourceId`, `asOf`, `url`; **never from memory, never a guessed fact**; if a page cannot be opened, the row
stays out and is listed here. Kraków universities first (UJ, UJ CM, AGH, UEK, UKEN, PK, URK, AKF, ASP, AMUZ, AST, Ignatianum, KSM and the
rest in `campuses.json`); a programme outside Kraków only when it is not taught here (`outside: true`, `city`), in its own list.
1. **UK6a (Opus) Research table** written in this file ("Ukraine-linked education in Kraków, 2026/27") with columns: university, programme or
   offer, type, what exactly is Ukraine-related, language of teaching, source, status. Types:
   - **A** Ukrainian philology and Ukrainian or East-Slavic studies (UJ Filologia ukraińska is already in the data; check UKEN and the others);
   - **B** double or joint diplomas and exchange programmes with Ukrainian universities (partner, which diploma, since when);
   - **C** studies or courses taught in Ukrainian or in English for Ukrainian students; preparatory year and Polish-language courses
     (the language certificate level asked);
   - **D** admission route for a holder of a Ukrainian school certificate (recognition of the certificate, language level, special rules for
     Ukrainian citizens): per university or one general page, with sources, **not in the scoring**;
   - **E** scholarships and support aimed at Ukrainians (national and university; deadlines);
   - **F** studies linked to reconstruction and cooperation (the card `ukraina` and others, for example construction, energy, medicine with a
     Ukraine focus), only where an official page says so.
   Also check which language options for the matura exist for Ukrainian speakers (as a foreign language or a minority language) and write
   what the official source says.
2. **UK6b (Sonnet) Data.** New field on offers: `ukraine: { type: "A"|"B"|"C"|"E"|"F", partner?, note, sourceId, url }` (D is a page, not an
   offer field); new offers for programmes that are not yet in `offers.json` (the usual fields, `requires`, `url`, no threshold unless an
   official page shows one); new sources with `asOf`. Opus decides after UK6a whether a second card is needed (for example "Ukrainistyka
   i studia wschodnie"); a new card needs a test kid, an activity or situation to reach it, and the radar mapping.
3. **UK6c (Opus) Screen.** A tap chip "Пов'язано з Україною / Związane z Ukrainą" in Kierunki (filter), a small badge with the type on
   each tagged offer, a section in the report ("Україна: що є в Кракові"), one row in the compare table, and the information page for
   route D reachable from the footer (both languages; Polish text too). Ukrainian text from the start (rule UK-G), Polish original kept.
   Check: every `ukraine` entry has a `sourceId` that resolves and an http(s) `url` (test); types in the allowed list; radar re-run; the
   42 cards still reach a top 3 (+ the new card if any); tests pass; 375/1280 px, three looks, both languages. Release 3.6.0.

**v3.7 concrete plan (planner, 26 Nov 2026; this is the "v3.6 – UK-4 Ukraine data stream" list above, renumbered). Set `3.7.0`.**
State before: 3.6.0 pushed (offers in Ukrainian). Tests on 26 Nov: `snapshot.mjs` (30 kids), `syntax.mjs`, `run.mjs` (42 of 42 cards in a
top 3), `liceum.mjs`, `ui_text.py` (54 screens) all pass; radar unchanged (every field at level 3 or more). Two offers already link to
Ukraine: `uj-filologia-ukrainska` and `uj-europeistyka` (card `ukraina`).
**Size and trim.** UK6a–UK6c in full (about 15 universities, six types, a new card) is more than one light session; web research is the
expensive part. So v3.7 is **trimmed, not split** (no renumbering; v3.8–v3.10 stay as they are): research is time-boxed to the 7 big
Kraków universities, there is **no new card** in this release, type E (scholarships) is only what the national pages (NAWA, gov.pl) say,
and offers outside Kraków wait. What is cut is listed in X6 for a later release (the weekend review decides where it goes).
About 1.5–2 h. Order: X0 → X1 (two Sonnet research helpers in parallel, Opus checks) → X2 → X3 (Sonnet translation in parallel with the
Opus screen work) → X4 → X5.
**This release changes the Polish app on purpose** (new chip, badge, footer page, report lines). So the Polish snapshot tests will change:
before `--update`, diff the old and new dumps and make sure **only** the new Ukraine lines differ (write the diff summary in the commit
message). English: cards and offers stay Polish; only the new UI strings are in English (UK-G).

- [x] **X0 (Opus, 10 min) Field and test first.** In `tests/syntax.mjs`: optional `ukraine` on an offer =
  `{ type, note, sourceId, url, partner? }`, `type` in `A|B|C|F` (D is the page, E is the page), `sourceId` resolves in
  `studia/data/sources.json`, `url` is http(s), `note` at most about 160 characters. Extend the strict ua-overlay check of offers so
  `ukraine.note` (and only it) may appear in `ua/offers.json` and must be there when the Polish offer has `ukraine`.
  Tag the two offers already in the data (A for filologia ukraińska, F for studia europejskie) **only if** their current official page
  says so (UJ pages; a new source with `asOf` 2026-11). Commit "Kompas Studia v3.7 X0: ukraine field and test".
- [x] **X1 (Sonnet x2 web research, in parallel; Opus decides and checks, time box 15 min per university).** Fill the table
  "Ukraine-linked education in Kraków, 2026/27" in this file (columns: university, programme, type A/B/C/F, what exactly links to
  Ukraine, language, source url, status `sourced`/`check`). Helper 1: UJ, UJ CM, UKEN, UEK. Helper 2: AGH, PK, URK.
  Plus helper 1 also: **route D facts** (Polish rules for a holder of a Ukrainian school certificate: recognition of the certificate,
  Polish language level asked, where to apply; official pages only: gov.pl, NAWA, a university recruitment page for foreigners) and
  **type E** (only national scholarships or support named on NAWA or gov.pl, with the deadline if shown). Plus helper 2: the CKE page on
  matura languages (is Ukrainian a matura subject or a minority language, from which year).
  Brief for both: official pages only (otouczelnie only as a pointer), never from memory, a row without an opened official page stays out
  and is listed with the reason; return url, page title, the quoted sentence that proves the link, `asOf` 2026-11.
  Opus opens each quoted page once (spot check) before it goes in the data.
- [x] **X2 (Opus, 20 min) Data.** `ukraine` on existing offers from X1 (`status` of the offer unchanged); **at most 3 new offers** for
  Kraków programmes of type A or F that are not yet in `offers.json` (usual fields, `requires`, `url`, `cards` only `ukraina` and/or
  `jezyki`, no threshold); new sources with `asOf`. No new card (see X6). `dataVersion` = release day.
  Check: `run.mjs` still 42 of 42 cards in a top 3; scoring snapshot unchanged except new offers in lists; radar re-run (must not drop).
- [x] **X3 (Opus screen + Sonnet translation) Screen and texts.** All new texts through `t()` with strings in `pl.json`, `ua.json`
  **and** `en.json` (UK-G; key-parity test).
  - Kierunki: one tap chip "Związane z Ukrainą / Пов'язано з Україною / Linked to Ukraine" next to the existing filters (filter shows only
    offers with `ukraine`; with none in the kid's list, one line says how many exist in Kraków and offers to show them).
  - A small badge with the type name (`app.ukr.type.A/B/C/F`, short words: "filologia", "wspólny dyplom", "nauka po ukraińsku/angielsku",
    "odbudowa i współpraca") on tagged offers in the road panel and the offer detail; the `note` in the detail, with the source link.
  - Compare table: one row "Ukraina" (badge or "–"). Report and markdown export: a short section listing the tagged offers in the kid's
    results, only when there is at least one (so most kids' exports do not change).
  - Information page `#/ukraina` (same pattern as `slownik`), footer link: "Z ukraińskim świadectwem szkolnym" — route D facts and type E
    from X1, each line with its source link, plus "this is information, not part of the result" (UK-D). Polish written by Opus;
    Ukrainian by one Sonnet helper (brief: glossary, Polish original, rules UK-B/E/F, university names stay Polish); English by Opus.
  - `ua/offers.json`: `ukraine.note` for every tagged offer, full entries (name, requires.note, next) for the new offers (same Sonnet helper,
    same name rules as W1). `tools/i18n_review.py` picks up the new keys.
- [x] **X4 (Opus, 15 min) Layout check.** `?lang=pl`, `?lang=ua`, `?lang=en` at 375 and 1280 px, three looks (none, `?skin=pop`,
  `?skin=neon`), 3 test kids (one with the `ukraina` card high): chip row wraps, badge does not push names out, compare (table and swipe
  cards), page `#/ukraina`, report. Nothing wider than the screen, no script errors.
- [x] **X5 (Opus) Review and release 3.7.0.** Read the Sonnet texts against the glossary. Run `snapshot.mjs`, `syntax.mjs`, `run.mjs`,
  `liceum.mjs`, `ui_text.py`, and `UI_LANG=en python3 kompas/tests/ui_text.py`; for each Polish/English snapshot change, diff first and
  update only if the difference is the new Ukraine chip, badge, footer link, page or report lines. Radar re-run. Version 3.7.0 in the four
  places (search "3.6.0" in `kompas/studia`). `REVIEWED.md`: "Ukraine page and notes, written by AI, not yet read". Release table row
  v3.7 → done; short "Kompas Studia v3.7.0" section in the spec doc (Claude Docs). One task = one commit; `git pull --rebase` before pushing
  (Liceum may push the same night; keep both sides).
- **X6 Cut from v3.7 (for a later release, the weekend review picks the slot):** the other Kraków schools (AKF, ASP, AMUZ, AST, Ignatianum,
  KSM, AFM and the rest of `campuses.json`); offers outside Kraków (`outside: true`); university scholarships (only national ones now);
  **added 26 Nov:** UKEN Filologia ukraińska as an offer (needs the faculty address), UJ Filologia ukraińska z językiem rosyjskim and Język
  ukraiński w biznesie i turystyce (need 2026/27 confirmation), URK (pages refuse automated fetch), PK pages "PK dla Ukrainy" (did not load),
  the matura status of Ukrainian (minority or foreign language), the Polish level rule per university, type E scholarships;
  a second card "Ukrainistyka i studia wschodnie" with its test kid, tap card and radar mapping (Opus writes a yes/no recommendation from
  X1 into this file); route D per university.
**v3.7 – UK-4 Ukraine data stream: DONE 26 Nov 2026 (3.7.0).** New optional offer field `ukraine {type A|B|C|F, note, sourceId, url, partner?}`
with a test (`tests/syntax.mjs`; the Ukrainian overlay holds `ukraine.note`). Tagged: `uj-filologia-ukrainska` (A). **Not** tagged:
`uj-europeistyka` (its official page does not mention Ukraine or Eastern Europe). Two new offers (type A, `status: "check"` because the
2026/27 recruitment and the counted matura subjects are not on the programme page; no rule in `requires`, so they never block):
`uj-studia-polsko-ukrainskie` (WSMiP, campus `uj-wsmip`) and `uj-east-european-studies` (in English, Wydział Filologiczny, campus
`uj-filologie`). Screen: chip "Związane z Ukrainą" under "Kierunki z bliska" (story page; the old `vPartDirections` is not routed),
badge + note + source link in the offer detail, row "Ukraina" in the compare table and cards, a report box and an export section
"Ukraina: co jest w Krakowie" only when a tagged offer is among the kid's options (8 of 30 test kids), page `#/ukraina` with 7 sourced
facts (`studia/data/ukraina.json`, texts `app.ukr.page.*`) and a footer link in every language. Polish snapshot diffs: only the new
offers in lists and declaration counts, the Ukraine box/section/chip and the footer link; scoring of all 30 kids unchanged.
Radar: Języki i filologie 5 → 7 items (level 3). Sources spot-checked by Opus (one fetch per page) before use.

**Ukraine-linked education in Kraków, 2026/27 (X1, 26 Nov 2026; official pages, asOf 2026-11)**

| University | Programme | Type | What links to Ukraine | Language | Source | Status |
|---|---|---|---|---|---|---|
| UJ | Filologia ukraińska z drugim językiem obcym (I st.) | A | new in 2026/27; Ukrainian to C1 + a second language | pl | https://studia.uj.edu.pl/kierunki/wfilg/filolo.ukra.drug.jezy.obcy | sourced, in data |
| UJ | Studia polsko-ukraińskie (I st., also II st.) | A | Polish path (intensive Ukrainian) and Ukrainian path (intensive Polish) | pl | https://studia.uj.edu.pl/kierunki/wsmip/studia.pols.ukra | sourced, in data (`check`) |
| UJ | East European Studies: Languages and Discourses (I st.) | A | intensive Russian and Ukrainian | en | https://studia.uj.edu.pl/kierunki/wfilg/east.euro.stud | sourced, in data (`check`) |
| UJ | Filologia ukraińska z językiem rosyjskim (I st.) | A | modified path for graduates of Ukrainian schools | pl | https://studia.uj.edu.pl/kierunki/wfilg/filolo.ukra.rosy | check (2026/27 not shown) |
| UJ | Język ukraiński w biznesie i turystyce (I st.) | A | Ukrainian to C1, exchange in Kyiv | pl | https://studia.uj.edu.pl/kierunki/wfilg/jezyk.ukra.bizn.tury | check (2026/27 not shown) |
| UJ | Studia eurazjatyckie | F (weak) | content mention only (Russia and Ukraine) | pl | https://studia.uj.edu.pl/kierunki/wsmip/studia.eura | not used |
| UKEN | Filologia ukraińska (I st., licencjat, 6 sem.) | A | Ukrainian to C1; 2nd round 2026/27 (closed 18 Sep 2026) | pl | https://fukr.uken.krakow.pl/2026/07/31/druga-rekrutacja-na-rok-akademicki-2026-2027/ | sourced, **not in data** (campus address of the faculty not confirmed) |
| AGH | double diplomas (Lviv Polytechnic, Ivano-Frankivsk Oil and Gas, Poltava, Lutsk, Precarpathian, Donetsk NTU) | B | faculty-level agreements, no programme named | pl | https://csm.agh.edu.pl/studenci/podwojne-dyplomy | sourced (page line only; not mapped to offers) |
| AGH | fee exemption for Ukrainian citizens with temporary protection | (E) | full-time studies in Polish free | pl | https://www.international.agh.edu.pl/studenci-zagraniczni/cudzoziemiec-w-agh/student-na-pelnym-cyklu-ksztalcenia | sourced (page line) |
| PK | 30-week Polish preparatory course | C | not Ukraine-specific | pl | https://mck.pk.edu.pl/rekrutacja/o-kursie/ | not used |
| UJ CM, UEK, URK | – | – | nothing found (UEK double diplomas: DE, FR, FI, US only); URK pages refuse automated fetch | – | – | – |

Route D (page `#/ukraina`): NAWA guide (atestat from 20 Jun 2006 → first-cycle and long-cycle studies), gov.pl/ua recognition page,
UEK rules for foreigners (no extra entitlement document for Ukrainian certificates; legalisation or apostille; proof of Polish), AGH
fee exemption and double diplomas, CKE matura in Ukrainian (informator from 2025/2026). Not confirmed: a B2 Polish level rule (UJ
foreigners' pages refuse automated fetch); whether Ukrainian is a minority or a foreign-language matura subject (two CKE informators
point different ways), so the page only says that the exam exists. Type E: no open national scholarship for new students found on
NAWA or gov.pl (the 2022 programmes are closed), so the page has no scholarship line.
**Second card "Ukrainistyka i studia wschodnie": recommendation no (for now).** Three UJ type-A offers fit the existing cards
`ukraina` and `jezyki`; a new card would hold the same 3–5 offers. Revisit if UKEN and the two UJ `check` programmes are confirmed.

Safest reading used (Szymon can change it): the reader is a teenager in the Polish school system, so route D is one information page, not
part of the scoring; "ukraiński" is not added as a language skill in this release (open question 3 stays open).

**After v3.6:** v3.7 (links in Kierunki, strengths as the foundation, sources page), v3.8 (travel from Rynek or Dworzec), v3.9 (parent summary),
then **v4.0** (exact thresholds, GUS pay, points estimate). The weekend review asks Szymon only about what is new.

**Open questions for Szymon (the plan runs with the safest reading above if he does not answer):**
1. Who will read the Ukrainian once for correctness (a friend, a teacher)? Until then the footer notice stays.
2. Is the reader a teenager in the Polish school system (assumed) or also a newcomer with a Ukrainian certificate? The second changes
   route D from one information page into a bigger stream.
3. Should "ukraiński" also appear as a language skill and a card interest for Polish speakers who want to study Ukrainian (assumed yes:
   type A and F offers work for both languages)?

### v3.7 tasks (was v3.1: UI/UX + data for item 11, planned 22 Nov 2026; moved behind the Ukrainian track on 24 Nov 2026)

> **Renumbered 24 Nov 2026.** This is now **v3.7** (set `3.7.0`). Wherever the text below says "v3.1" read "v3.7"; "v3.2" = v3.8, "v3.3" = v3.9.
> **ST5 (GUS pay) moved to v4.0 and is skipped here.** New rule from v3.1 on: every new user-facing text goes through `t()` and comes with a
> Ukrainian string in the same release (the key-parity test fails otherwise), so ST2 and ST4 add their texts to `pl.json` and `uk.json`.
> Not yet coded: the 22/23 Nov night runs failed with "usage limit reached".

**Why this release.** The coverage waves are done: 3.0.0 is pushed, the radar has every Studia field at level 3 or 4, and
`tests/run.mjs` says 42 of 42 cards reach a top 3 (re-checked 22 Nov: tests, syntax and Liceum tests pass). The wave rule "no UI/UX
until v3.0" no longer holds, so this release follows "Major goals": **v3.1 UI/UX = items 10, 7 and the screen part of 11**, plus the
data carried over from v3.0 (`url` for the older offers, GUS 2024 pay). No new cards, activities, situations or test kids in this
release (coverage is done), so the wave checks only need to stay green: 42 of 42 cards, no card top 3 for more than half the kids,
A–AD keep their first card, radar unchanged.

**State before (22 Nov 2026).** 3.0.0; 42 cards, 126 offers in `studia/data/db/pl/krakow/offers.json`, **85 offers without `url`**
(uj 14, agh 14, ujcm 10, uek 10, uken 10, pk 6, ksm 5, uafm 4, awf 3, ur 2, asp 2, and one each zse1, sapsp, ignatianum, ug, prz).
`tests/syntax.mjs` checks `url` only when it is there.

**Order (one session, about 2 hours).** ST1 → ST2 → ST3 → ST4 → ST5 (time box) → SR3.1. If time runs out, ST4 and ST5 move to v3.2;
ST1–ST3 and SR3.1 must be in. One task = one commit; `git pull --rebase` before each push (Liceum may push the same night).

1. **ST1 (Sonnet) Official `url` for the 85 offers (item 11, data).** For each offer without `url`, find the official course or
   recruitment page of the university (for example rekrutacja.uj.edu.pl, rekrutacja.agh.edu.pl, uek.krakow.pl, uken.krakow.pl,
   pk.edu.pl; for ug and prz their own sites), **not** otouczelnie or other lists. Put it in `url` next to `sourceId`. Work in batches by
   university (UJ + UJ CM, AGH, UEK, UKEN, PK, the rest); one commit per batch is fine ("Kompas Studia v3.1 ST1: url for N UJ offers").
   If no official page is found for an offer, leave `url` out and list the offer id in the commit message and here.
   Do not change `requires`, thresholds or `status` in this task (if a page shows something different, write it here as a note for later).
   When every offer has a `url`, make `tests/syntax.mjs` strict: every studia offer must have an http(s) `url`. If some are missing,
   keep the test as it is and add a printed count ("studia offers without url: N").
   Check: `node kompas/tests/syntax.mjs` passes; the count of offers without `url` is written here.
2. **ST2 (Opus) "strona kierunku ↗" right in the Kierunki view (item 11, screen).** In the Kierunki road (`app.js`, section
   "Kierunki: one option at a time as a vertical road", about line 944) and its side panel, show under each study the university name and
   a visible link "strona kierunku ↗" (`target="_blank" rel="noopener"`), without opening the detail first. Offers without `url` show the
   university name only (no dead link). Same link in the one-page report and in the compare table (one row "strona"). Tap target at least
   44 px high on phones; the link must not open the study detail (stop the click from reaching the road item).
   Check: 375 and 1280 px in three looks (default, pop, neon): no line wider than the screen, link opens in a new tab, no script errors.
3. **ST3 (Opus) Strengths as the foundation of the compass (item 10, Szymon's text above).** In `studia/story.js`, `sceneSvg` draws the
   strength pills at `sy = 664`, close under the circle, and roads go from each pill into the compass. Move the strengths lower and apart:
   a plinth (a flat base shape, theme colours from CSS variables) with the strengths as stones on it, and thin lines rising from each stone
   to the compass (keep the `in in-<id>` path classes, so the scroll highlight still works). Grow the SVG `viewBox` height as needed;
   with 1 to 5 strengths the stones stay centred; long names wrap (the existing `wrap` helper). Safest reading if Szymon does not answer:
   **one plinth with stones**, not separate pillars.
   Check: scroll steps still highlight the inputs; 375 and 1280 px in three looks; personas with 1 and with 5 strengths look right.
4. **ST4 (Sonnet) Sources page (item 7; U3 chips were already done in 2.4.0).** A page "Źródła danych" like Liceum's (`liceum/app.js`,
   about line 665: list of all sources with name, link, `asOf`, and how many marked "do sprawdzenia"), reached from a small link in the
   Studia footer or menu (one link, no new tab in the bottom bar). Reuse the Liceum text and markup where it fits; share a helper in
   `kompas/core` only if it stays simple, and keep `node kompas/tests/liceum.mjs` passing.
   Check: every source in `studia/data/sources.json` is listed once; links open in a new tab; 375 and 1280 px.
5. **ST5 (Sonnet, time box 15 min) GUS 2024 pay for cards still without pay (item 6 rest).** Cards without `pay`: media-cyfrowe, morze,
   lotnictwo, turystyka, historia-sztuki, spoleczenstwo, nauka, sztuka-scena, historia, zywienie, weterynaria, geografia; and the old cards
   on `gus-2020`. Same method as D7/SW1c: GUS 2024 table (`gus-2024`) when a figure for the group can be read, band from the existing scale;
   never a guessed band. If the GUS table (Tablica 5, xlsx) still cannot be opened, stop at the time box, change nothing and write that here.
6. **SR3.1 (Opus) Review and release 3.1.0.** Review the Sonnet work (ST1 links: open 5 at random and check they are the right course;
   ST4 page). `node kompas/tests/run.mjs` (still 42 of 42 cards, A–AD first cards unchanged), `syntax.mjs`, `liceum.mjs`; radar re-run
   (should not move; paste only if it does). Version 3.1.0 in the four places (`config.json`, two in `index.html`, line 1 of `app.js`;
   search for "3.0.0" in `kompas/studia`). Release table row v3.1 → pushed; spec doc section "Kompas Studia v3.1.0" (Claude Docs).
   Push to main.

**Not in v3.1:** travel from the centre (12) and points estimate (8, with SD5 UJ thresholds) → v3.2; parent summary (9) → v3.3.

**v3.8 concrete plan (planner, 27 Nov 2026; this is the ST list above, renumbered: read "v3.1" as v3.8, `uk.json` as `ua.json`). Set `3.8.0`.**
State before: 3.7.0 pushed 26 Nov (Ukraine data stream); appVersion 3.7.0. Tests on 27 Nov: `snapshot.mjs` (30 kids), `syntax.mjs`
(43 data files), `run.mjs` (42 of 42 cards in a top 3), `liceum.mjs`, `ui_text.py` (54 screens, Polish unchanged), `UI_LANG=en ui_text.py`
all pass; radar unchanged (every Studia field at level 3 or 4). 128 offers, **85 without `url`** (uj 14, agh 14, ujcm 10, uek 10, uken 10,
pk 6, ksm 5, uafm 4, awf 3, ur 2, asp 2, one each zse1, sapsp, ignatianum, ug, prz). 99 sources, all `asOf` + `status`. The offer `url` is
not shown anywhere on screen yet. Note: since 3.7 the live "Kierunki" view is the story section "Kierunki z bliska" (`story.js` about line
205: `elist` tabs + `epanel` = `ctx.panelHtml`), not the old `vPartDirections` road; ST2 targets the story panel and the offer detail.
**Size and trim.** Web research for 85 links is the expensive part (the 22/23 Nov runs hit the usage limit). So v3.8 is **trimmed, not
split** (no renumbering): **ST5 is out** (GUS pay is v4.0, Szymon 24 Nov); **ST1 is time-boxed** to the four big universities (UJ + UJ CM,
AGH, UEK, UKEN = 58 offers); PK and the 21 small-school offers wait (listed in Y-cut below). ST2 works with whatever `url` exists (no dead
link when missing). About 1.5 h. Order: ST1 (two Sonnet helpers in parallel, in the background) while Opus does ST3 → ST2 → ST4
(+ one Sonnet translation helper for all new strings) → layout check → SR3.8.
**This release changes the Polish app on purpose** (new link, compare row, footer link, page, plinth in the compass). Before any
`--update`, diff the old and new dumps and make sure **only** these differ; write the diff summary in the commit message. Scoring of all 30
kids must stay unchanged. Every new text through `t()` with strings in `pl.json`, `ua.json` **and** `en.json` (UK-G, key-parity test).
University names stay Polish in every language; source titles stay Polish (as decided in v3.5).

- [x] **ST1 (Sonnet x2, web, in parallel; time box 30 min in total; Opus spot-checks 5 links).** Official course or recruitment page as
  `url` on offers without one. Helper A: UJ (14) + UJ CM (10), start from the catalogue `studia.uj.edu.pl/kierunki` (the 3 UJ offers that
  already have a url show the pattern). Helper B: AGH (14), UEK (10), UKEN (10), from each university's own recruitment catalogue.
  Brief: one listing page per university first, open a single course page only when the listing name is ambiguous; official pages only
  (never otouczelnie or lists); never from memory; programme for 2026/27 or the current catalogue; return id → url + page title. No change to
  `requires`, thresholds or `status` (differences go here as notes). Files: `studia/data/db/pl/krakow/offers.json`. One commit per helper
  ("Kompas Studia v3.8 ST1: url for N UJ and UJ CM offers"). `tests/syntax.mjs`: add a printed count "studia offers without url: N" (keep
  the test non-strict; strict only when N = 0). Check: `syntax.mjs` passes, the count and the ids still missing are written here.
- [x] **ST3 (Opus, 25 min) Strengths as the foundation (item 10).** `studia/story.js`, `sceneSvg` (line 22: `sy = 664`): move the strengths
  lower, onto **one plinth** (flat base, CSS-variable colours) with the strengths as stones, thin lines rising to the compass; keep the
  `in in-<id>` classes (scroll highlight); grow the `viewBox`; 1–5 stones centred; long names via `wrap`. No new text (if a label is needed,
  `t()` in three languages). Check: scroll steps still highlight; personas with 1 and 5 strengths; 375/1280 px, three looks; `?lang=ua`
  (longer Cyrillic names wrap). One commit.
- [x] **ST2 (Opus, 25 min) "strona kierunku ↗" (item 11, screen).** New key `app.offer.page_link` (pl "strona kierunku ↗", ua and en from
  the helper). Show the university name and the link (`target="_blank" rel="noopener"`) under each study in the story panel
  (`ctx.panelHtml`, the `vstudy` rows) and in the offer detail; the link must not open the detail (stop the click); tap area ≥ 44 px on
  phones. Compare table and swipe cards: one row `app.compare.row_page` ("strona"). One-page report: the link next to each option. Markdown
  export (`core/export.js`): the url after the offer line **only if** it fits the current line format without breaking `snapshot.mjs`
  for Liceum; otherwise leave the export as it is and say so. Offers without `url`: name only, no link. Files: `studia/app.js`,
  `studia/story.js`, `studia/style.css`, `studia/i18n/*.json`. One commit.
- [x] **ST4 (Opus code + Sonnet strings, 20 min) Sources page (item 7).** Route `#/zrodla` (same pattern as `slownik`/`ukraina`: screen
  object + `vSources`), footer link in `index.html` next to the Ukraine link (`data-i18n="foot.sources"`). Content like Liceum
  (`liceum/app.js` line 674): lead with the count and how many have `status` other than `sourced`, then every source of
  `studia/data/sources.json` once: title (Polish), link in a new tab, `asOf`, "do sprawdzenia" mark. Keys `app.src.page.*`. Do **not**
  refactor Liceum (copy the pattern; a shared helper only if it is under 20 lines and `liceum.mjs` stays green). One commit.
- [x] **Translation helper (Sonnet, one call, after ST2–ST4 keys exist).** Brief: `studia/i18n/glossary.json`, the Polish strings of the new
  keys, rules UK-B/E/F; returns ua and en; Opus reviews against the glossary. `tools/i18n_review.py` picks up the new keys.
- [x] **Layout check (Opus, 10 min).** `?lang=pl|ua|en`, 375 and 1280 px, three looks (none, `?skin=pop`, `?skin=neon`), 2 test kids: panel
  link does not push names out, compare, `#/zrodla`, plinth, report. Nothing wider than the screen, no script errors.
- [x] **SR3.8 (Opus) Review and release 3.8.0.** All tests (`snapshot.mjs`, `syntax.mjs`, `run.mjs`, `liceum.mjs`, `ui_text.py`,
  `UI_LANG=en python3 kompas/tests/ui_text.py`); snapshot diffs checked before `--update`; radar re-run (must not move). Version 3.8.0 in
  the four places (search "3.7.0" in `kompas/studia`). `REVIEWED.md`: new ua/en strings "written by AI, not yet read". Release table row
  v3.8 → done; short "Kompas Studia v3.8.0" section in the spec doc (Claude Docs). One task = one commit; `git pull --rebase` before
  pushing (Liceum may push the same night; keep both sides).
- **Done 27 Nov 2026 (3.8.0, night run).** ST1: 58 `url` from studia.uj.edu.pl (UJ and UJ CM, 24), rekrutacja.agh.edu.pl (14),
  studiuj.uek.krakow.pl (10), usosirk.uken.krakow.pl (10); 6 opened and checked by Opus (right course, level, full-time).
  `syntax.mjs` prints "studia offers without url: 27" (pk 6, ksm 5, uafm 4, awf 3, ur 2, asp 2, zse1, sapsp, ignatianum, ug, prz).
  Note for later: `uj-logopedia` has level "studia", but the UJ page offers it only as jednolite magisterskie (5 years) or II stopień.
  ST3: one plinth with stones, thin lines (2 px, 3 px highlighted); stone height follows the longest name (1–3 lines); viewBox 800×812.
  ST2: road rows with a url are taller (92) with the link at the bottom; the link is an SVG `<a>` beside the row (tap ≈ 45 px at 375 px).
  The Markdown export is unchanged (shared `core/export.js`, the file format stays the same). Snapshot changes checked: `result`/`decl`
  hashes moved only because the offer objects now carry `url` (scoring identical with `url` removed); ui_text: only the new links,
  the footer link and the place of "TWOJE MOCNE STRONY". Radar unchanged.
- **Y-cut from v3.8 (later; the weekend review picks the slot):** `url` for PK (6) and the small schools (ksm 5, uafm 4, awf 3, ur 2, asp 2,
  zse1, sapsp, ignatianum, ug, prz) and any big-university offer the time box did not reach; strict url test; ST5 GUS pay (v4.0).
  The Polish transport line inside Ukrainian sentences stays for v3.9 (travel time work).
Safest readings used (Szymon can change them before 22:45): one plinth with stones, not pillars; the link text says "strona kierunku ↗"
in every view; the sources page is a footer link, not a tab.

### v3.9 tasks (Functionality: travel time from Rynek or Dworzec, item 12; planned 3 Dec 2026)

**DONE 3 Dec 2026 (3.9.0).** `transport.py` now starts from origin stops with a walking offset; the Action run of 3 Dec wrote
`fromRynek` for all 34 Kraków campuses (8–41 min; `uj-centrum` 9 min from Rynek vs 14 from Dworzec) and kept every `fromHub` identical
(timetable date moved to 2026-12-08). The "Długość" screen asks "Skąd liczyć czas dojazdu?" with two chips (default Rynek Główny); home
minutes are gone everywhere; an old file with `startMin` shows a one-time note. The story map draws rings, rays and minutes from the chosen
start (the start is filled, the other point stays as a quiet landmark; the Rynek label moves beside a pin that sits on it). The method line
comes from i18n keys, so no Polish text is left inside Ukrainian or English sentences. Personas: every third kid starts from Dworzec
(C, F, I … AD); scoring of all 30 kids unchanged (export hash moved only by the new `startFrom` field, checked with the field removed).
Polish UI diff before `--update`: only the start question, travel lines, map labels, lead and caption, plus the footer (v3.9.0, "grudzień 2026").
Layout: pl/ua/en × 3 looks × 375/1280 px × kids A (Rynek) and C (Dworzec): no overflow, no script errors (only the GoatCounter call,
blocked by the cloud proxy). New ua/en strings by one Sonnet helper, reviewed by Opus (`REVIEWED.md`: not yet read by a native speaker).

**Planner, 3 Dec 2026. Set `3.9.0`.** State before: 3.8.0 pushed 27 Nov; appVersion 3.8.0. Tests on 3 Dec: `snapshot.mjs` (30 kids,
unchanged), `syntax.mjs` (46 data files; "studia offers without url: 27"), `run.mjs` (42 of 42 cards in a top 3), `liceum.mjs`,
`ui_text.py` (54 screens, Polish unchanged), `UI_LANG=en ui_text.py` all pass; radar unchanged (every Studia field at level 3 or 4).
Liceum v2.15 (Ukrainian) was pushed in between; it does not touch the Studia travel code.

**What is there today.** `kompas/tools/transport.py` (run only by the Action "Kompas transport data", `.github/workflows/kompas-transport.yml`,
on push of `transport.py` or `campuses.json`; a run takes about 30 s and commits `transport.json` itself) computes for each campus
`fromHub` = {min, median, via} from the stops named "Dworzec Główny…", Tuesday 7:30–8:30, at most one change. The app (`studia/app.js`
`commute()`, about line 688) shows `startMin` (home → Dworzec, chips 10–90 on the "Długość" screen, `vLength`) **plus** `fromHub`.
`commute()` is used in the offer detail, compare table (`app.compare.row_commute`), path page, results "all places" list and the story
"Kraków" section (`story.js` about line 249). The story map (`krakowSvg`, `story.js` about line 98) already has `HUB` and `RYNEK`
(50.0617, 19.9373) points; rings every 2 km and the labels (`story.krk.min_from_hub`, uses `fromHub.median`) are from Dworzec.
`startMin` is **not** in scoring, the export (`core/export.js`) or `snapshot.mjs`. The `method` line in `transport.json` is Polish and
shows inside Ukrainian and English sentences (left for this release in v3.5/v3.8).
**Network note:** this cloud session cannot reach `gtfs.ztp.krakow.pl` (proxy 403). Do not run `transport.py` here; let the Action run it.

**Size.** About 1.5 h, mostly Opus; no web research, one Sonnet helper for strings. Not split. Order: TR1 (push early, the Action runs
while you code) → TR2 → TR3 → TR4 → layout check → SR3.9. One task = one commit; `git pull --rebase` before every push (the Action
itself pushes `transport.json`, and Liceum may push the same night; keep both sides).
**This release changes the Polish app on purpose** (the start question and every travel time line). Before any `--update`, diff the old
and new dumps and make sure **only** travel texts and the start question differ; write the diff summary in the commit message.
Scoring of all 30 kids must stay unchanged. Every new text through `t()` with strings in `pl.json`, `ua.json` **and** `en.json` (UK-G).

- [x] **TR1 (Opus, 25 min) `fromRynek` in `transport.py` (data).** Generalise `run(t0)` so it starts from a set of origin stops, each with
  its own start offset (seconds of walking). Origin "hub" stays exactly as now (stops whose name starts with "Dworzec Główny", offset 0),
  so `fromHub` does not change. New origin "rynek": the point Rynek Główny 50.0617, 19.9373 (same as `RYNEK` in `story.js`; OpenStreetMap)
  and every stop within 600 m, offset = walking time from the point (`dist / WALK`, same walking model as at the destination). Write
  `fromRynek` = {min, median, via} next to `fromHub` for every campus. Add an `origins` object to the top of the file:
  `{"hub": {"name": "Dworzec Główny", "stops": "Dworzec Główny…"}, "rynek": {"name": "Rynek Główny", "lat": …, "lon": …, "walkM": 600}}`;
  keep the old `method` text (3.8.0 is live while the Action runs). Check before push: `python3 -m py_compile kompas/tools/transport.py`.
  Push **only** `transport.py` (commit "Kompas Studia v3.9 TR1: travel times from Rynek Główny"), then watch the run:
  `gh api "repos/clickrak/demos/actions/workflows/411990487/runs?per_page=1"` (about 30 s; on failure read the job log via
  `gh api repos/clickrak/demos/actions/runs/<id>/jobs`, fix once and push again). Then `git pull --rebase` and check: every Kraków campus
  that has `fromHub` also has `fromRynek`; all `fromHub` values identical to before (`git diff` on `transport.json`); sanity: `uj-centrum`
  (ul. Gołębia, near the Rynek) is faster from Rynek than from Dworzec; no `fromRynek.min` below 2 or above 70. Add to `tests/run.mjs`
  a warning line like the existing one for `fromHub` ("no fromRynek for campus …").
  **If the Action fails twice:** stop the release, write the error here, push only BACKLOG.md; the app part waits (no app change without data).
- [x] **TR2 (Opus, 30 min) The kid picks the start point (screen + functionality).** New answer `startFrom`: `"rynek"` | `"dworzec"`,
  default `"rynek"` (safest reading, Szymon's title says "from the centre"). On the "Długość" screen (`vLength`) the home-minutes chips
  are replaced by one question with two chips (`app.length.start_q` new text, e.g. pl "Skąd liczyć czas dojazdu?"; chips
  `app.length.start_rynek` "Rynek Główny", `app.length.start_dworzec` "Dworzec Główny") and a note `app.length.start_note` (pl, about:
  "Liczymy od centrum, a nie od twojego domu, żeby nikt nie miał gorzej przez to, gdzie mieszka."). Remove `START_MIN` chips and the
  `app.length.from_file` / `app.length.note` lines from the screen (keys can be deleted from all three files if no other code uses them).
  `commute(c)`: take `c.tr.fromRynek` or `c.tr.fromHub` by `A.startFrom`, **no home minutes added**; text keys
  `app.commute.from_rynek` (pl "z Rynku ok. {lo}–{hi} min") and `app.commute.from_hub` (pl "z Dworca ok. {lo}–{hi} min"); same
  lo/hi rule as now (min, max(median, min+5)). `app.commute.range` can go. Old files: `startMin` stays in the state and in the saved
  file (do not delete it, Liceum-style files stay readable) but is not used; a file without `startFrom` opens with `"rynek"`; if a loaded
  file has a `startMin` and no `startFrom`, show once on the "Długość" screen `app.length.old_start` (pl "Twój plik miał {n} min z domu.
  Teraz czas liczymy od centrum."). Personas in `personas.json` get `"startFrom"` (mix both values, e.g. every third kid "dworzec") so
  both paths are clicked in tests; keep their `startMin`. Notes under the lists (`app.path.transport`, `app.results.transport`): drop
  "plus twój dojazd na Dworzec Główny" and show the method from new keys `app.transport.method_rynek` / `app.transport.method_hub`
  (pl from the current `method` text, e.g. "z przystanków przy Rynku Głównym (do 600 m pieszo), wtorek rano 7:30–8:30, najwyżej jedna
  przesiadka") instead of `data.transport.method`, so no Polish line sits inside Ukrainian or English sentences any more.
  Files: `studia/app.js`, `studia/data/personas.json`, `studia/i18n/{pl,ua,en}.json`. One commit.
  Check: `run.mjs`, `snapshot.mjs` (scoring identical; if a hash moves only because `startFrom` is in the answers, confirm with the field
  removed, then `--update` and say so in the commit), the compare table row "Dojazd" follows the chip.
- [x] **TR3 (Opus, 15 min) Story map follows the start point.** In `story.js` `krakowSvg`: the rings every 2 km and the labels under the
  campus pins are centred on / counted from the chosen point (`RYNEK` or `HUB`); label key `story.krk.min_from_rynek` next to the existing
  `story.krk.min_from_hub`, picked by `A.startFrom` (pass `A` through `ctx`, it is already there). The highlighted square/circle is the
  chosen start. Lead and caption: `story.krakow.lead` and `story.krakow.caption` get a `_rynek` variant (pl, about: "…czas dojazdu z Rynku
  Głównego…", "Okręgi co 2 km od Rynku."); the Dworzec texts stay as they are. No new tab, no new screen. One commit.
  Check: `?test`, a kid with `rynek` and one with `dworzec`: labels and rings move; 375 and 1280 px; scroll steps still work.
- [x] **TR4 (Sonnet, one call, after TR2–TR3 keys exist) Strings ua and en.** Brief: `studia/i18n/glossary.json`, the Polish strings of the
  new keys, rules UK-B/E/F. Place names: ua «Ринкова площа (Rynek Główny)» and «Головний вокзал (Dworzec Główny)», en "Main Square
  (Rynek Główny)" and "Kraków Główny station (Dworzec Główny)" (as the current ua/en texts write the station); short forms on chips if
  the long ones do not fit at 375 px. Opus reviews against the glossary; `tools/i18n_review.py` picks up the new keys; `REVIEWED.md`:
  new strings "written by AI, not yet read". One commit with TR3 or alone.
- [x] **Layout check (Opus, 10 min).** `?lang=pl|ua|en`, 375 and 1280 px, three looks (none, `?skin=pop`, `?skin=neon`), 2 test kids
  (one per start point): "Długość" screen, offer detail, compare, path page, results "all places", story "Kraków". Nothing wider than the
  screen, no script errors, no Polish method line left inside ua/en sentences.
- [x] **SR3.9 (Opus) Review and release 3.9.0.** All tests (`snapshot.mjs`, `syntax.mjs`, `run.mjs`, `liceum.mjs`, `ui_text.py`,
  `UI_LANG=en python3 kompas/tests/ui_text.py`); diffs checked before any `--update`; radar re-run (must not move). Version 3.9.0 in the
  four places (search "3.8.0" in `kompas/studia`). Release table row v3.9 → done; short "Kompas Studia v3.9.0" section in the spec doc
  ("Kompas – study & school choice app (spec)", Claude Docs). Push to main.

**Not in v3.9:** door-to-door times from a home address (would need the home location: no personal data, no runtime calls); evening or
weekend times; travel for offers outside Kraków; the Y-cut `url` work from v3.8 (weekend review picks the slot); thresholds, GUS pay and
points estimate (v4.0).
**Safest readings used (Szymon can change them before 22:45):** start chip default **Rynek Główny**; the home-minutes question is removed
(not kept as a third option); Rynek origin = stops within 600 m of the square, walking time counted.

### v3.10 tasks (UI/UX: one-page parent summary, item 9; planned 4 Dec 2026)

**Planner, 4 Dec 2026. Set `3.10.0`.** State before: 3.9.0 pushed 3 Dec; `appVersion` 3.9.0. Tests on 4 Dec: `snapshot.mjs` (30 kids,
unchanged), `syntax.mjs` (46 data files; "studia offers without url: 27", the v3.8 Y-cut), `run.mjs` (42 of 42 cards in a top 3),
`liceum.mjs`, `ui_text.py` (54 screens, Polish unchanged), `UI_LANG=en ui_text.py` all pass; radar unchanged (every Studia field at level 3 or 4).

**Goal (item 9).** One printable A4 page for the family table, made from the kid's answers in the browser (print or "save as PDF").
Calm, a compass and not a grade: no percentages, no ranking words beyond the existing bands, no points or thresholds (v4.0).
No sharing, no accounts, no new network calls, **no new facts** (everything comes from data already in the app, so no new sources).

**What is there today.** "Drukuj" (`data-export="print"`, `doExport` in `studia/app.js` about line 1644) jumps to `#/wyniki` and prints the
full results page (many pages). Helpers to reuse: `scoreAll`, `r.slots` (best 3, most, surprise), `provenStrengths(A)`, `A.stars`,
`declarationHelp` and `planFocus` / `planItems` (`core/scoring.js`), `commute(cp)`, `campus(id)`, `shortInst`, `plName` (UK-B),
`ukraineInResults`. Extra pages are routed like `srcScreen` (`{ id: 'zrodla', ch: null, view: vSources }`, line 195).
Print CSS: `style.css` lines 100 and 179 (`.noprint`, `.print-only`), skins have their own `@media print`.

**Size.** About 1.5 h of agent work, mostly Opus, one Sonnet call for strings; no web research, no data change. Not split.
Order: PS1 → PS2 → PS3 → PS4 → layout check → SR3.10. One task = one commit; `git pull --rebase` before every push (Liceum may push the same night).
**The Polish app changes on purpose, but only by adding:** one new screen `#/rodzic` and one new button. Existing screens must keep the same
Polish text. Before any `ui_text.py --update`, diff the old and new dumps: only the new button line, the new screen and the footer version
may differ; write that in the commit message. Scoring of all 30 kids unchanged (`snapshot.mjs`). Every new text through `t()` with strings in
`pl.json`, `ua.json` **and** `en.json` (UK-G, key-parity test). University names stay Polish in every language (UK-B).

- [x] **PS1 (Opus, 40 min) The page `#/rodzic` (screen).** New `parentScreen = { id: 'rodzic', ch: null, view: vParent }` next to
  `srcScreen`; if the kid has no results yet, show `vResults()` like the other parts (`needResults()`). Content, top to bottom, in this order
  (cut from the bottom if it does not fit one A4 page):
  1. Title `app.parent.title` (pl "Kompas – podsumowanie dla rodziny"), date of today and app version, one line
     `app.parent.lead` (pl about: "To kierunki do sprawdzenia, nie ocena. Wybór należy do ciebie.").
  2. **Strengths:** the 5 proven strengths as a row of short chips (names only, no proofs; proofs are the kid's own words).
  3. **Directions:** the best 3 cards (plus "surprise" if there is room) with their pictogram/icon, name and the existing band label
     (`config.bands`, e.g. "mocne dopasowanie"); one short "why" line from `reasonsFor` (first reason only).
  4. **Studies to check:** the starred offers (`A.stars`, at most 4, in star order). If none are starred: the first reachable offer of each
     best card (same rule as `planFocus`), with a small line `app.parent.no_stars` (pl "Nic nie oznaczono gwiazdką – to pierwsze opcje z
     każdego kierunku."). Per offer: study name (ua: translated name, `plName` rule), university (Polish), city, length, rozszerzenia from
     `requires` with the existing reachable/soft/blocked check text, commute from the chosen start (`commute(cp)`), and the official `url`
     printed as its short host (e.g. `uj.edu.pl`) because a printed link cannot be tapped; no thresholds, no points.
  5. **Declaration:** one line from `declarationHelp` (best extra subject and how many liked offers it opens) with the deadline
     `config.declarationDeadline` (already sourced, `otou-matura`).
  6. **Next steps to May 2027:** the `planItems(planFocus(...))` list (experiment, declaration, open days, matura) as short dated lines with
     empty check boxes for paper.
  7. Ukraine line only if `ukraineInResults` is not empty (existing `app.ukr.*` texts, one line).
  8. Footer line `app.parent.foot` (pl about: "Kompas Studia vX · źródła: kompas/studia/#/zrodla · wszystkie dane z oficjalnych stron
     uczelni"), using the app's real address path, not a new link.
  **Not on the page (safest reading, kid's privacy at the family table):** the doubt (`A.doubt`), the reflection answers, the "Mogę to
  zrobić, bo…" proofs and anything typed by the kid. Buttons on the screen (all `.noprint`): `app.parent.print` (pl "Drukuj / zapisz PDF",
  calls `window.print()` directly, no jump to `#/wyniki`) and `app.parent.back`. Entry points: a new button `app.file.parent` (pl "Strona dla
  rodziców") in the "Twój plik" actions (`vPartFile`, line ~1259) and the same item in the results menu (`rmenu`, line ~1402). Files:
  `studia/app.js`, `studia/i18n/pl.json` (+ placeholder keys in `ua.json`/`en.json` with the Polish text only until PS3, so parity holds).
  One commit. Check: `?test`, kids A, C and one with stars (star 3 offers by hand): page shows, no script errors, `run.mjs`, `syntax.mjs`.
- [x] **PS2 (Opus, 20 min) One A4 page in print (CSS).** In `v11.css` (shared look file) a `.parent` block: `@page { size: A4; margin: 12mm; }`
  only when the parent page is shown (put a class `printing-parent` on `<html>` while on `#/rodzic`, and scope the rules to it, so the full
  results print keeps its current layout); two columns on paper (left: strengths, directions, declaration; right: studies, steps), body
  10.5–11 pt, black on white in all three looks (the skins' `@media print` already reset colours; check `neon`), pictograms in grey line.
  On screen: one column at 375 px, two at 1280 px. New test `kompas/tests/parent_print.py` (Playwright, like `ui_text.py`: load kids A, C
  and the most-starred persona through the file input, open `#/rodzic`, `page.pdf(format='A4')`, count pages): **every kid in pl, ua and en
  = exactly 1 page**; also fail on script errors. If a language needs 2 pages, cut in this order: surprise card, 4th offer, Ukraine line,
  "why" lines (do not shrink type below 10 pt). One commit with PS1 or alone.
- [x] **PS3 (Sonnet, one call, after PS1–PS2 keys exist) Strings ua and en.** Brief: `studia/i18n/glossary.json`, the Polish strings of
  the new `app.parent.*` keys and `app.file.parent`, rules UK-B/E/F, "simple words, calm, no grading tone; the reader is a parent". Opus
  reviews against the glossary (terms: deklaracja maturalna, rozszerzenie, dni otwarte). `tools/i18n_review.py` picks up the new keys;
  `REVIEWED.md`: new strings "written by AI, not yet read". One commit.
- [x] **PS4 (Opus, 10 min) Tests.** Add `rodzic` to `ROUTES` in `tests/ui_text.py`; run, diff old and new dumps (only the new screen, the new
  button on "Twój plik"/results menu and the version may change), then `--update` and say so in the commit. `UI_LANG=en` run too.
- [x] **Layout check (Opus, 10 min).** `?lang=pl|ua|en`, 375 and 1280 px, three looks (none, `?skin=pop`, `?skin=neon`), kids A and C:
  `#/rodzic` on screen (nothing wider than the screen), print preview via `parent_print.py`, and the old "Drukuj" of the full results
  still works as before (spot check one kid).
- [x] **SR3.10 (Opus) Review and release 3.10.0.** All tests (`snapshot.mjs`, `syntax.mjs`, `run.mjs`, `liceum.mjs`, `ui_text.py`,
  `UI_LANG=en python3 kompas/tests/ui_text.py`, `parent_print.py`); radar re-run (must not move). Version 3.10.0 in the four places
  (search "3.9.0" in `kompas/studia`). Release table row v3.10 → done; short "Kompas Studia v3.10.0" section in the spec doc
  ("Kompas – study & school choice app (spec)", Claude Docs). Push to main.

**v3.10: DONE 4 Dec 2026 (3.10.0).** New screen `#/rodzic` "Strona dla rodziców", reached from the story's "Twój plik" section and the
results menu (`rmenu`). Content as planned (strengths as chips, best 3 + surprise with band and first reason, starred offers or the first
reachable offer of each best card, declaration line, small steps with paper check boxes, Ukraine line, footer with the real address of
`#/zrodla`); not on the page: doubt, reflection, typed proofs. Notes for later runs:
- **Keys are `app.psum.*`, not `app.parent.*`**: `app.parent.title` ("Dla rodzica") and four tips already used that name; changing them would
  have changed Polish text. The band labels on this page come from `app.psum.band.0–2` (by index of `config.bands`), so they are
  translated; elsewhere the band label is still Polish in ua/en (old gap, not touched).
- `vPartFile` (the old "Twój plik" part screen) is not routed any more; the live entry is the story section `#s-plik` in `story.js`.
  The button was added to both.
- Layout: two columns (strengths, directions, declaration | studies), then the steps as a two-column list across the page. Print rules are
  scoped to `html.printing-parent` and a named `@page parentpage` (A4, 12 mm), so the full results print is unchanged (13 pages for kid A, before and after).
- One sheet: `fitParent()` measures a hidden 186 mm copy with the paper sizes (`.parent.paper` in `v11.css`, same numbers as the print
  rules) and adds `fit-1…4` (surprise card, 4th offer, Ukraine line, why lines). Type stays 9.5–10.5 pt. Today no kid needs a cut
  (tallest: en kid Q, about 1007 of 1026 px).
- Tests: `kompas/tests/parent_print.py` (kids A, C and C with 4 stars; `--all` = all 30 + the starred one) × pl/ua/en must be 1 A4 page
  with no script errors. `ui_text.py` now has route `rodzic` (57 screens) and replaces `127.0.0.1:<port>` with `HOST`.
- Strings: 20 `app.psum.*` keys in pl/ua/en, ua and en by a Sonnet helper, reviewed (en: "directions" for cards, not "programmes";
  glossary terms kept); `REVIEWED.md` notes them as not yet read by a native speaker.

**Not in v3.10:** thresholds, points estimate and GUS pay on the page (v4.0; leave room for one "próg 2026" column later); a QR code (would
need a library or a new script; links are printed as short hosts instead); sending or sharing the page; the Liceum parent page (Liceum roadmap);
the 27 offers without `url` (Y-cut, weekend review picks the slot).
**Safest readings used (Szymon can change them before 22:45):** the page follows the app language (a Ukrainian-speaking family gets it in
Ukrainian, university names Polish); the kid's doubt, reflection and typed proofs are **not** on the parent page; starred offers first,
otherwise the first reachable offer of each best card; at most 4 offers.

### v4.0 tasks (Major part 1: points estimate for AGH, item 8; planned 5 Dec 2026)

**Planner, 5 Dec 2026. Set `4.0.0`.** State before: 3.10.0 pushed 4 Dec; `appVersion` 3.10.0. Tests on 5 Dec: `snapshot.mjs` (30 kids,
unchanged), `syntax.mjs` (46 data files; "offers without url: 27", the v3.8 Y-cut), `run.mjs` (42 of 42 cards in a top 3), `liceum.mjs`,
`ui_text.py` (57 screens, Polish unchanged) all pass; radar unchanged (every Studia field at level 3 or 4).

**Why a split (written into the release table).** v4.0 holds three items: thresholds (L), GUS pay (S) and the points estimate (L). Together
they are far more than one session, and the 22 and 23 Nov runs hit the usage limit. The data part has failed four times (v2.0, v2.9, v3.0,
v3.1): UJ pages refuse automated reading and the GUS "Tablica 5" xlsx could not be opened. Tonight's planner tried the GUS publication page
again and the fetch was not allowed. So **v4.0 = the points estimate for AGH** (it uses only data already in the repo: 11 AGH offers with a
sourced 2026 threshold on the 0–1000 scale, `otou-agh-progi-2026`, and their `requires.countFrom`) and **v4.1 = the data part** (GUS 2024 pay,
UJ and UJ CM thresholds, UJ in the estimate). The weekend proposal's order (pay → thresholds → estimate) is not agreed yet; it is used
only to keep the three items together. If Szymon wants data first, he says so before 22:45 and the coder swaps v4.0 and v4.1.

**Goal (item 8).** He taps the matura % he expects per subject and sees, per AGH offer, a rough "ok. 640 z 1000 pkt · próg 2026: 700".
Kompas is a compass, not a grade: the estimate is "orientacyjnie", never a promise, **never changes the scoring or the order of options**,
and it stays closed until he opens it. Base: the older plan "Points estimate" above (SF3–SF5, written for v2.5); this plan replaces it.

**Size.** About 1.5 h, mostly Opus, one Sonnet call for strings. Web: only the AGH rules PDF (`agh-2027`, already in `sources.json`).
Order: P1 → P2 → P3 → P4 → P5 → SR4.0. One task = one commit; `git pull --rebase` before every push (Liceum may push the same night).
**The Polish app changes on purpose, but only by adding:** one closed block under the declaration helper and one row in "Porównaj gwiazdki"
(only for AGH offers when he has given a %). Before any `ui_text.py --update`, diff old and new dumps: only the new block's closed button,
the new compare row (only if a test kid has expected %; today none, so it should not show) and the footer version may differ; say so in the
commit. Scoring of all 30 kids unchanged (`snapshot.mjs`). Every new text through `t()` with strings in `pl.json`, `ua.json` **and**
`en.json` (UK-G, key-parity test). University names stay Polish (UK-B). No new network calls at runtime. Nothing about the kids in the repo.

- [x] **P1 (Opus, 35 min) AGH formula as data + `estimatePoints`.** Read the AGH 2027/28 rules (`agh-2027`, uchwała Senatu: the
  "wskaźnik rekrutacyjny" paragraph and Table 1). Write the exact formula: weights of the subject with the biggest weight and the one with
  the smaller weight, how basic and extended levels convert, the maths term, the cap at 1000, what counts when a subject is missing.
  Store it once in `studia/data/config.json` as `pointRules.agh` `{ "sourceId": "agh-2027", "max": 1000, … }` and per AGH offer
  `points: { "rule": "agh", "g1": [...], "g2": [...] }` from Table 1 (the current `requires.countFrom` lists are a guide; Table 1 wins; fix
  `agh-elektrotechnika` "lista do sprawdzenia" from it). `estimatePoints(offer, expected, config)` in `core/scoring.js` returns
  `{ points, max, missing: [...] }` or `null` (no rule). Never guess: a subject or choice Kompas cannot express goes into `missing`.
  **If the PDF does not open in 10 min:** try the offer pages (`url` of each AGH offer, rekrutacja.agh.edu.pl) that show the formula. If the
  formula is still not readable, **stop the release**: change nothing, write "P1 blocked: <what failed>" here, and do not push a version.
  Check: 3 worked examples written from the rules in `tests/run.mjs` (e.g. maths 80 % ext + physics 70 % ext for `agh-informatyka`;
  biology as the main subject for `agh-inz-biomed`; one with a missing subject); `syntax.mjs`: every `points.rule` exists in `pointRules`,
  every offer with a `threshold` from AGH has `points`, every `pointRules.*.sourceId` is in `sources.json`. Files: `config.json`,
  `db/pl/krakow/offers.json`, `core/scoring.js`, tests. One commit (worked example in the message).
- [x] **P2 (Opus, 40 min) "Ile mogę mieć punktów?" taps and the line per offer.** Under the declaration helper (`declwrap`, `app.js` ~794,
  1278, 1489 and `story.js` 245 `#s-deklaracja`): a closed button `app.points.open` (pl "Ile mogę mieć punktów? (szacunek)"). Shown only
  when he has an AGH offer starred or among his options. Opened: for maths (basic and extended) and each subject that appears in the `g1`/`g2`
  of his AGH offers, chips 30 / 40 / 50 / 60 / 70 / 80 / 90 / 100 % and a level chip (podstawa / rozszerzenie) — taps only, no typing.
  Stored as `A.expected = { "matematyka": { "level": "r", "pct": 70 }, … }` in the saved file (old files without it load). Per AGH offer one
  line: `app.points.line` (pl "ok. {p} z {max} pkt · próg 2026: {th} ({round})") and a plain gap `app.points.below` / `app.points.above`
  (pl "brakuje ok. {n} pkt" / "powyżej progu z 2026"), then always `app.points.note` (pl "To szacunek: progi co roku są inne, a matura dopiero
  w maju 2027."). Missing subjects: `app.points.missing` (pl "Brak: {list} – dotknij %, żeby policzyć"). Updates in place (no page jump),
  like `declwrap`. In "Porównaj gwiazdki" (`compareRows`, `app.js` ~1226) one row `app.compare.row_points` (pl "Twoje punkty (szacunek)")
  only when at least one compared offer has an estimate. One line in "Dla rodzica" tips: `app.points.parent` (pl "Szacunek punktów służy do
  planowania, nie do presji."). **Not** on `#/rodzic` (safest reading: the family page stays without points; can be added later).
  Check: `?test`, kid B with maths 80 % ext and physics 70 % ext shows the P1 example numbers; a chip change updates the line; an old file loads.
- [x] **P3 (Sonnet, one call, after P2 keys exist) Strings ua and en.** Brief: `studia/i18n/glossary.json` (terms: próg punktowy,
  rozszerzenie, poziom podstawowy, matura), the Polish strings of the new `app.points.*` and `app.compare.row_points` keys, rules UK-B/E/F,
  "simple words for a 14–18-year-old, calm, an estimate not a grade, keep {placeholders}". Opus reviews against the glossary.
  `tools/i18n_review.py` picks up the new keys; `REVIEWED.md`: "written by AI, not yet read". One commit.
- [x] **P4 (Opus, 15 min) Export and file.** `core/export.js`: section "## Moje punkty (szacunek)" (key `core.export.points_*`, pl/ua/en):
  his expected % per subject and, per AGH offer, estimate vs 2026 threshold, with the "szacunek" note. Only when `A.expected` has values.
  Test in `tests/run.mjs`: `A.expected` survives save and load; export of a kid without it has no such section (Polish export snapshot
  unchanged).
- [x] **P5 (Opus, 10 min) Tests and layout.** `ui_text.py` diff as above, then `--update` (say so in the commit); `UI_LANG=en` run;
  `parent_print.py` (still 1 page, nothing new there). `?lang=pl|ua|en`, 375 and 1280 px, three looks (none, `?skin=pop`, `?skin=neon`),
  kid B with % tapped: block open and closed, compare with 2 AGH stars: nothing wider than the screen, no script errors.
- [x] **SR4.0 (Opus) Review and release 4.0.0.** Check the formula against the source once more; all tests (`snapshot.mjs`, `syntax.mjs`,
  `run.mjs`, `liceum.mjs`, `ui_text.py`, `UI_LANG=en … ui_text.py`, `parent_print.py`); radar (must not move). Version 4.0.0 in the four
  places (search "3.10.0" in `kompas/studia`). Release table row v4.0 → done; "Major goals": v4.0 part 1 done, next v4.1; short
  "Kompas Studia v4.0.0" section in the spec doc ("Kompas – study & school choice app (spec)", Claude Docs). Push to main.

**Done 5 Dec 2026 (4.0.0).** P1: the AGH rule is `WR = 2·M + 6·P1 + 2·P2 + D`, max 1000 (`agh-warunki-www`, AGH resolution `agh-2027` §5):
M = maths at basic level, P1/P2 = extended results from the offer's columns, not the same subject, best choice for the kid; D (olympiads,
achievements) is left out. The PDF text could be read only in part (Tabela 1 broken by the extraction), so the P1/P2 lists come from the
11 official course pages (`agh-p-*` sources; "język obcy" = angielski or niemiecki via `config.languageSubjects`). `agh-fizyka-techniczna`'s
page still says 2026/2027 (source `status: check`). Elektrotechnika fixed: foreign language is on its list (pl + ua note). A basic-level
result never counts for P1/P2; a missing subject is listed, never guessed. P2: the block "Ile mogę mieć punktów? (szacunek)" under the
declaration helper (story and both report pages), closed by default, shown only when an AGH offer with a rule is starred or among his
options; taps 30–100 % for maths (basic) and each extended subject; one line per offer with the 2026 threshold and the gap; compare row
only when a compared offer has an estimate. Changed from the plan: no level chip (AGH counts only the extended level for P1/P2, so the
rows are "maths, basic" and "<subject>, extended"); the parent tip is a line inside the open block, so other screens stay unchanged.
P3: 25 strings ua/en (Sonnet, reviewed). P4: export section "## Moje punkty (szacunek)" only with expected %. Polish UI diff before
`--update`: the closed button on 4 screens (kids 7 and 21) and the Elektrotechnika note; scoring and order of all 30 kids unchanged
(only the `points` field and the Elektrotechnika badge in the result/decl hashes; snapshot updated).

**Not in v4.0 (→ v4.1, Data):** GUS 2024 pay (25 cards on `gus-2020`, 12 without pay), UJ and UJ CM thresholds (SD5), UJ/UJ CM/UEK in
the estimate (needs their thresholds and formulas). v4.1 needs pages that the night runs could not open so far: its planner should first
check, in 5 minutes, that the GUS xlsx and one UJ results page open; if not, ask Szymon to download the GUS file
(`struktura_wynagrodzen_wedlug_zawodow_za_pazdziernik_2024_r._tablice.xlsx`) into `kompas/tools/` or to pick another source.
Also later: points on `#/rodzic`, the 27 offers without `url`, the weekend proposal items 5–10 (wait for Szymon's yes).
**Safest readings used (Szymon can change them before 22:45):** points estimate first, data second; the estimate block is closed by default
and not on the parent page; only AGH tonight; no guessed formula (P1 stops the release if the rules cannot be read).

### v4.1 tasks (Major part 2: GUS 2024 pay, item 6 / ST5; planned 6 Dec 2026)

**Planner, 6 Dec 2026. Set `4.1.0`.** State before: 4.0.0 pushed 5 Dec; `appVersion` 4.0.0. Tests on 6 Dec: `snapshot.mjs` (30 kids,
unchanged), `syntax.mjs` (46 data files; "offers without url: 27"), `run.mjs` (42 of 42 cards in a top 3), `liceum.mjs`, `ui_text.py`
(57 screens, Polish unchanged) all pass; radar unchanged (every Studia field at level 3 or 4). Pay today: 5 cards on `gus-2024`,
25 on `gus-2020`, 12 without `pay`. Pay is not used in scoring (`core/scoring.js` has no `pay`), so the 30 kids must stay unchanged.

**The 5-minute check asked by the v4.0 planner (done tonight, 6 Dec).**
- GUS: the publication page opens (`gus-2024`, "Structure of wages and salaries by occupations for October 2024", version 10 Feb 2026).
  Table 5 ("Przeciętne wynagrodzenia brutto … grup zawodów: wielkich, dużych i średnich") is **only in the XLSX**
  (https://publikacje.new.stat.gov.pl/en/file/198244/download?token=E0qARKYz, 665 KB). The web reader gets it only as "[binary data]";
  the shell cannot reach stat.gov.pl (allowlist). The PDF (…/file/198243/…) gives only totals (mean 8 944,79 zł, median 7 404,69 zł).
  **So the night run cannot read the pay table by itself. Szymon must put the XLSX in the repo.**
- UJ: no 2026/2027 thresholds found. otouczelnie's UJ "progi" page has none; opinieouczelniach lists "previous recruitment" thresholds
  with no year (not a valid source); the official https://rekrutacja.uj.edu.pl/statystyki did not open for the web reader.
  **So UJ and UJ CM thresholds (SD5) and UJ in the estimate move to v4.2** (written into the release table). v4.1 = pay only.

**Gate G0 (coder, first 2 minutes).** `git pull --rebase`, then look for `kompas/tools/gus_2024_tablice.xlsx` (any `*.xlsx` Szymon
added under `kompas/tools/` with "2024" in the name counts).
- **File there → Plan A** (GUS pay, below).
- **File not there → Plan B** (the 27 offer urls, rest of the agreed item 11). Then rename in the release table: v4.1 = "27 offer urls",
  v4.2 = GUS pay (Plan A text, unchanged), v4.3 = UJ thresholds. Say so in the release commit.
- If Szymon wrote "stop" in this file or the spec doc: no release tonight, note it here, push only BACKLOG.md.

**Rules for both plans.** One task = one commit; `git pull --rebase` before every push (Liceum may push the same night). No new network
calls at runtime; the XLSX is read only by a tool, offline. Nothing about the kids in the repo. Every new user-facing text through `t()`
with `pl.json`, `ua.json` and `en.json` (UK-G) — **neither plan should need new UI text**; if one turns up, add all three. University names
stay Polish (UK-B). Cards and offers stay Polish in English (Szymon, 24 Nov). Scoring of all 30 kids unchanged (`snapshot.mjs`).

#### Plan A: GUS 2024 pay (about 1–1.5 h)

Order: PA1 → PA2 → PA3 → PA4 → PA5 → SR4.1.

- [ ] **PA1 (Opus, 20 min) Read Table 5 offline.** `pip install --break-system-packages openpyxl` if missing. New `kompas/tools/gus_pay.py`:
  opens the XLSX, finds Table 5 (sheet name or title "Tabl. 5"), prints `code | group name | average gross pay, total` for every
  major, sub-major and minor group (KZiS 2-digit and 3-digit codes), and the all-jobs average (must be 8 944,79 zł; if not, stop and note it).
  Write `kompas/tools/gus_pay_2024.tsv` (code, name, pay) so the next tasks and later checks need no xlsx parsing. Keep the XLSX in
  `kompas/tools/` (it is the source file). Check: the 4 numbers already in `gus-2024`'s title come out the same (lekarze 17 440,10;
  analitycy systemów i programiści 15 629,51; specjaliści ds. baz danych i sieci 13 934,67; specjaliści z dziedziny prawa 15 876,14).
  If they differ, stop and note it. Files: `tools/gus_pay.py`, `tools/gus_pay_2024.tsv`, the XLSX. One commit.
- [ ] **PA2 (Opus, 15 min) Groups for the 12 cards without pay.** media-cyfrowe, morze, lotnictwo, turystyka, historia-sztuki,
  spoleczenstwo, nauka, sztuka-scena, historia, zywienie, weterynaria, geografia. For each, pick the one KZiS group (3-digit if it exists
  in Table 5, else 2-digit) that best matches the jobs listed in the card's `jobs`/`whoYouHelp`, using the exact group name from the TSV.
  Write the list (card → code → name, one line why) into this section before PA3. Also list the 25 `gus-2020` cards with their current
  `group` and the matching 2024 code (most names are the same; if a name changed in KZiS, use the new name).
- [ ] **PA3 (Sonnet, one call, 20 min) Fill `pay` for 37 cards.** Brief: the PA2 list, the TSV, the band rule from D7 written as numbers
  — band 1 = below 85 % of the all-jobs average (< 7 603 zł), band 2 = 85–115 % (7 603–10 287 zł), band 3 = above 115 % (> 10 287 zł);
  for the 25 old cards **keep the current band if the 2024 pay is within ±5 % of a line** (D7: "keep the band unless the table clearly
  moves it"). Set `pay: { band, group, sourceId: "gus-2024" }`. Then update `gus-2024`'s `title` in `sources.json`: keep it short —
  "GUS: Struktura wynagrodzeń według zawodów za październik 2024 r. (luty 2026), Tabl. 5; średnio 8944,79 zł" (the per-group numbers are
  in `tools/gus_pay_2024.tsv`). Delete `gus-2020` from `sources.json` (the "every source used" check must still pass).
  Opus reviews: 5 random cards against the TSV, and every band change on an old card is listed in the commit message
  (card, old → new band, pay). Files: `studia/data/opportunities.json`, `studia/data/sources.json`.
- [ ] **PA4 (Sonnet, same call or a second short one) `pay.group` in Ukrainian.** `syntax.mjs` checks that each card's `pay.group` has a
  Ukrainian text in `studia/i18n/ua/opportunities.json` (it does today for 30 cards). Add or update the group names for the 12 new and any
  renamed groups. Brief: `studia/i18n/glossary.json`, the Polish group names, "official-sounding occupation names, as in the Ukrainian
  classifier where a clear match exists; simple words". English: nothing (cards stay Polish). Opus reviews. `tools/i18n_review.py`
  picks them up; `REVIEWED.md` stays "written by AI, not yet read".
- [ ] **PA5 (Opus, 10 min) Tests and look.** `syntax.mjs`: add a strict check — no card uses `gus-2020`, every card has `pay`, every
  `pay.sourceId` exists, `band` is 1–3. `snapshot.mjs` unchanged (pay is not scored; if the export snapshot holds pay lines, only those may
  change — check the diff, then update and say so). `ui_text.py`: diff old and new dumps first; only `$`-bands, the group names and the
  source date ("październik 2020" → "październik 2024") on card screens may change; then `--update` and say so in the commit.
  `UI_LANG=en … ui_text.py`, `parent_print.py` (still 1 page). `?lang=pl|ua`, 375 and 1280 px, one look: a card with new pay
  (e.g. `lotnictwo`) shows `$$`/`$$$`, the group and "GUS, październik 2024"; the source link opens the GUS page.
- [ ] **SR4.1 (Opus) Review and release 4.1.0.** All tests (`snapshot.mjs`, `syntax.mjs`, `run.mjs`, `liceum.mjs`, `ui_text.py`,
  `UI_LANG=en … ui_text.py`, `parent_print.py`); radar (must not move). Version 4.1.0 in the four places (search "4.0.0" in
  `kompas/studia`). D7 → done. Release table row v4.1 → done; "Major goals": next v4.2 (UJ thresholds). Short "Kompas Studia v4.1.0"
  section in the spec doc ("Kompas – study & school choice app (spec)", Claude Docs). Push to main.

#### Plan B: official `url` for the 27 offers (only if the XLSX is not there; about 1 h)

This is the rest of item 11 (agreed 21 Nov: an official page `url` for every offer), cut from v3.8 (Y-cut). No new UI text: the existing
"strona kierunku ↗" link shows by itself once an offer has `url`.

- [x] **PB1 (Sonnet, time box 45 min, two batches) urls.** Batch 1: pk-informatyka, pk-inz-srodowiska, pk-energetyka, pk-transport,
  pk-automatyka, pk-architektura, awf-fizjoterapia, awf-wf, awf-sport, ur-biotechnologia, ur-woda, uafm-fizjoterapia, uafm-lekarski,
  uafm-pielegniarstwo, uafm-ratownictwo. Batch 2: ksm-technik-farmaceutyczny, ksm-elektroradiolog, ksm-dentystyczny, ksm-higienistka,
  ksm-asystentka, zse1-administracja, sapsp-pozarnictwo, ignatianum-dziennikarstwo, asp-architektura-wnetrz, asp-wzornictwo,
  ug-oceanografia, prz-lotnictwo. Rule as in v3.8 ST1: the school's own course or recruitment page (not otouczelnie), https, opened
  tonight; if only a faculty page exists, use it and say so; if nothing official opens, leave the offer without `url` and list it.
  File: `studia/data/db/pl/krakow/offers.json`. Opus checks 5 links by opening them.
- [x] **PB2 (Opus, 10 min) Test and release 4.1.0.** `syntax.mjs`: make the url check strict (fail on a missing `url`), with an explicit
  allow-list for any offer PB1 could not do. `snapshot.mjs` unchanged; `ui_text.py`: only the new links may appear — diff, `--update`,
  say so. Version 4.1.0, release table (v4.1 = 27 urls done; v4.2 = GUS pay Plan A; v4.3 = UJ thresholds), Major goals, spec doc, push.

**DONE 6 Dec 2026 (4.1.0, night run, Plan B).** Gate G0: no `*.xlsx` under `kompas/tools/`; the coder also tried to fetch the GUS XLSX
directly (the web reader's permission request timed out), so Plan A (GUS pay) is now **v4.2** and UJ thresholds **v4.3**.
- PB1: 25 of 27 offers got an official `url`. Opened by the helpers: PK (5, rekrutacja.pk.edu.pl), KSM (5 per-profession pages,
  ksm.krakow.pl/index.php/rekrutacjaa/…), Ignatianum (IRK 2026/27 list), ASP (2 faculty pages), UG (faculty page), PRz (IRK page).
  Seen tonight in a search limited to the official domain, exact course title (the page itself blocked the reader by robots.txt or a
  permission time-out): `pk-transport`, AKF (2), URK (2), UAFM (4). `sapsp-pozarnictwo` uses the gov.pl page already in `sapsp-rek`.
- Without `url` (allow-list in `syntax.mjs`): `awf-wf` (AKF lists no plain "Wychowanie fizyczne" I stopień page, only WF w służbach
  mundurowych, Sport w szkolnym WF, Trener zdrowia; check whether the offer still exists) and `zse1-administracja` (zse1.edu.pl lists no
  Szkoła Policealna nr 2 or Technik administracji in its offer; check whether the school still runs it).
- PB2: `syntax.mjs` url check strict (fails on a missing `url` outside the allow-list, and when an allow-listed offer gets one).
  `snapshot.mjs` updated: checked that with the 25 new `url` removed the 30 kids give the old hashes. `ui_text.py` updated: the old/new
  dump diff shows only "· strona kierunku ↗" links (6 screens) and two domain lines on `#/rodzic`. `liceum_ui.py`, `liceum.mjs`,
  `parent_print.py` (1 page), radar unchanged. Click-through pl/ua/en × 3 looks × 375/1280 px on `#/wyniki`, `#/kompas`, `#/rodzic`: no
  overflow, links open in a new tab, no console errors except the GoatCounter call that the sandbox blocks.
- Notes for later (not changed tonight): AWF Kraków is now **Akademia Kultury Fizycznej** (akf.krakow.pl), the offers still say "AWF
  Kraków"; PK pages show the 2027/2028 cycle (start 1 Oct 2027); `pk-architektura` page says "I stopień, 4 lata", not "inżynierskie";
  PRz "Lotnictwo i kosmonautyka" I stopień recruitment is planned from 2027/2028.

**Not in v4.1:** UJ and UJ CM 2026 thresholds and UJ in the estimate (v4.2, or v4.3 after Plan B) — needs the official UJ results
(https://rekrutacja.uj.edu.pl/statystyki or the faculty PDFs) saved in `kompas/tools/` by Szymon, because the night runs cannot open them;
points on `#/rodzic`; the weekend proposal items 5–10 (wait for Szymon's yes).
**Safest readings used (Szymon can change them before 22:45):** pay only tonight; band lines at 85 % / 115 % of the all-jobs average with
a ±5 % "keep" margin for old cards; without the XLSX the coder does Plan B (an agreed item) instead of stopping; English cards stay Polish.

Sources for this plan's checks: https://publikacje.new.stat.gov.pl/en/publications-portal/structure-wages-and-salaries-occupations-october-2024 ;
https://stat.gov.pl/obszary-tematyczne/rynek-pracy/pracujacy-zatrudnieni-wynagrodzenia-koszty-pracy/struktura-wynagrodzen-wedlug-zawodow-za-pazdziernik-2024-r-,5,9.html ;
https://www.otouczelnie.pl/uczelnia_dzial/4297/progi/specjalnosci ; https://opinieouczelniach.pl/uczelnia/uniwersytet-jagiellonski-w-krakowie/progi-punktowe/

### v4.2 tasks (Languages and places; set by Szymon 9 Dec 2026, evening)

**Renumbered 9 Dec 2026:** this is the new v4.2. In every older text below and in "v4.1 tasks": old v4.2 (GUS pay) = **v4.4**, old v4.3
(UJ thresholds) = **v4.5**; their gates do not hold up this release. The `awf-wf` fix still waits for Szymon and is not part of it.

**What Szymon said:** add the missing English, German and European studies directions, ahead of GUS pay; and "on the localisation
screen there are only Kraków, Poland and Ukraine. It should be more versatile and integrate Germany, England at least."

**State (checked in the code 9 Dec).** Screen = `vReach()` in `studia/app.js` (`#/zasieg`), chips from `neededWhere` and `homePlaces` in
`studia/data/questions.json`, names in ua/en under `placeNames` in `studia/i18n/{ua,en}/questions.json`. Neither answer affects scoring;
they only go to the saved file and the export. The note `app.reach.note` says only Kraków is shown, which is no longer true (Gdańsk and
Rzeszów are in). Offers: English at UJ and UKEN, German at UJ only, European studies and international relations share one offer
(`uj-europeistyka`). Size: one session, about 1.5–2 h. If it gets tight, cut P3 first and say so here.

- [x] **P1 (Opus, 25 min) Wider place screen.** `questions.json`: add "Niemcy" and "Wielka Brytania" (the UK, which covers England) to both
  lists, "Europa i świat" to `homePlaces`. Order: near to far. Keep every old value as it is, so old files still load. Still taps only.
  `placeNames` in ua and en: Німеччина / Germany, Велика Британія / Great Britain. Replace `app.reach.note` (pl, ua, en): most offers are in
  Kraków, other places are being added. `neededWhere` stays one choice. No scoring change. Check: an old file loads; 375 px, three looks.
- [x] **P2 (Sonnet, 40 min; Opus reviews) Languages and European studies in Kraków.** *(trimmed, see tonight's plan)* `offers.json`, `sources.json`,
  `studia/i18n/ua/offers.json`. Only from official pages opened that night (`url`, `sourceId`); what cannot be confirmed is left out and noted.
  - Split `uj-europeistyka`: the id stays for Studia europejskie (stars keep working), new id `uj-stosunki-miedzynarodowe`; `requires` for
    each from UJ's own rules. Check cards `ue`, `ukraina` on both.
  - Check and add if real: UKEN German, applied linguistics or translation, Romance languages; other Kraków European studies.
  - Mark courses taught in English or German (one new optional field, e.g. `teachLang`, tested in `syntax.mjs`; shown as a small badge,
    with t() strings in pl, ua, en). Tag existing offers only where the official page says so.
- [x] **P3 (Opus, 25 min) Picking a country does something.** When Niemcy or Wielka Brytania is tapped, a short card opens under the
  chips: 3 plain facts (does the Polish matura count, language proof, cost) and official links that open only on tap. Find the facts on
  DAAD / uni-assist / anabin (Germany) and UCAS / GOV.UK (UK), with sources and `asOf`. For the UK say clearly what fees and visa a Polish
  citizen faces, as the official page gives it. Nothing about the kids. Strings in pl, ua, en.
- [x] **SR (Opus, 20 min) Review and release 4.2.0.** All tests. `snapshot.mjs`: only kids touched by P2 may change; list them in the
  commit, then `--update`. `ui_text.py`: only `zasieg` and screens that show a P2 offer may change, then `--update`; also `UI_LANG=ua|en`,
  `parent_print.py` (1 page), radar. Version 4.2.0 in the four places, `dataVersion`. Spec doc note. Push.

**v4.3 outline (the planner writes the plan after 4.2.0).** Real study offers in Germany and Great Britain, sized like one Kraków wave: a few
universities per country, for the most common cards, with official `url`, language, cost and matura conditions. Earlier idea: Munich and
Augsburg. Offers from abroad show only to a kid who tapped that country (or "Europa i świat"), so nothing changes for the others.
**Question for Szymon:** which cities first? Safest reading if no answer: Munich and Augsburg in Germany, London and Edinburgh in the UK.

#### Plan for tonight, 10 Dec 2026 (planner): v4.2 trimmed to one session (about 1.5 h)

**State.** `appVersion` 4.1.3; v4.2 was planned on 9 Dec after that night's coder run, so it is not coded yet. All tests pass (`snapshot.mjs`,
`syntax.mjs`, `run.mjs` 42 of 42, `liceum.mjs`, `ui_text.py` 57 screens); radar: no field below level 3. No new plan made, only this trim.
**Where this section and the tasks above differ, this section wins.** Old gates (GUS XLSX, `awf-wf`) do not hold up v4.2.
Szymon writes "stop" → no release, note it here.

**Order: P1 → P3 → P2 → SR** (P1 and P3 are the part he asked about on the screen). If usage gets tight, drop P2b, then P3's UK cost line;
never ship half a task. One Sonnet call for P2, one for the ua/en strings (glossary + Polish original), not more.

- **P1**, with these details. Final lists: `neededWhere` = moje miasto, cała Polska, Niemcy, Ukraina, Wielka Brytania, Europa i świat;
  `homePlaces` = Kraków, Małopolska, Polska, Niemcy, Ukraina, Wielka Brytania, Europa, Europa i świat, trudno powiedzieć. (Two places
  with close names, "Europa" and "Europa i świat": if that looks confusing at 375 px, leave "Europa i świat" out of `homePlaces`.)
  `syntax.mjs` already fails when a place has no ua or en name. `core/export.js` (line 145) prints them through `nm('place', …)`, so no
  change there. `app.reach.note` is in `studia/i18n/{pl,ua,en}.json`.
- **P3 (Opus; Sonnet for strings)** Card shows for Niemcy / Wielka Brytania tapped in either list. At most 3 short lines and 2 links per
  country. These pages were read tonight by the planner; the coder opens them again and adds them to `sources.json`:
  - Germany, https://bot.daad.de/en/studying-in-germany/requirements/overview/ : an EU school certificate that lets you study at home
    "usually" lets you study there, but the university decides; German-taught courses mostly want "at least B2". Say "zwykle" (usually),
    never "na pewno".
  - Germany, https://education.ec.europa.eu/study-in-europe/countries/germany (last updated 19 June 2025): "Most state universities in
    Germany don't charge tuition fees for Bachelor's"; many courses are fully in English; some have numerus clausus.
  - UK, https://study-uk.britishcouncil.org/planning/eu-students : EU students pay "the same fees as international students"; "Most EU
    students now need a student visa"; stays over six months also pay the health surcharge. Give no amounts. The page says nothing on
    whether the matura counts: use a UCAS or university page the coder opens, or leave that line out.
- **P2 trimmed** (Sonnet, 30 min; Opus reviews). Cut: the `teachLang` field and badge (one offer would use it now; goes to v4.3, where
  it is needed), applied linguistics and other Kraków European studies (not in the UKEN booklet). Hold to these:
  - **P2a Split** `uj-europeistyka` (keep id = Studia europejskie; new `uj-stosunki-miedzynarodowe`, campus `uj-wsmip`). The UJ site may not open
    at night: the existing `sourceId` `otou-uj-2026` (otouczelnie.pl) is the source already used for the other UJ offers. For international
    relations it says one foreign language plus one of: filozofia, geografia, historia, polski, matematyka, WOS
    (https://www.otouczelnie.pl/uczelnia_dzial/2487/Stosunki-miedzynarodowe-Uniwersytet-Jagiellonski-w-Krakowie). `requires` holds one
    list only, so look at `checkOffer`/`subjectFit` in `core/scoring.js` first: do not change scoring; what does not fit goes in `note`.
    `url`: the UJ course page only if it opens; else `https://sylabus.uj.edu.pl/en/6/1/2/8/109` (opened tonight: International Relations, first
    cycle, in Polish). Also edit the id list in `tools/coverage_radar.py` (line 16) and `name`, `requires.note`, `next` in
    `studia/i18n/ua/offers.json`.
  - **P2b UKEN: three offers**, campus `uken`, card `jezyki`, source `uken-inf-2026` (the booklet, opened tonight, updated 27 Jan 2026;
    P = basic, R = extended): `uken-filologia-germanska` "niemiecki lub inny język obcy (P lub R)", so German at the matura is **not** needed;
    `uken-filologia-hiszpanska` "hiszpański lub inny język obcy oraz język polski (P lub R)"; `uken-filologia-romanska` (French) "język obcy (P
    lub R)". `url` = the USOS IRK page if it opens (pattern in `uken-filologia-angielska`), else the booklet PDF. The url test must stay at 2.
    Stosunki międzynarodowe at UKEN also exists ("polski i język obcy"): add it as a fourth only if time is left.
- **SR** as above. Expected snapshot change: the split offer's name and the new offers. Any change in a kid's **top cards** (not offers) is a bug:
  stop and look. Spec doc tab "Tab 1": add the short v4.2.0 section. Tick the tasks and set the release table row.

**Moved to v4.3:** `teachLang` badge. Nothing else is cut.

**v4.2 DONE 10 Dec 2026 (4.2.0), night coder.** Order P1 → P3 → P2 → SR as planned.
- **P1** `neededWhere` = moje miasto, cała Polska, Niemcy, Ukraina, Wielka Brytania, Europa i świat; `homePlaces` adds Niemcy and Wielka
  Brytania (Kraków, Małopolska, Polska, Niemcy, Ukraina, Wielka Brytania, Europa, trudno powiedzieć). "Europa i świat" was **not** added to
  `homePlaces` (too close to "Europa" at 375 px; the planner's own fallback). Old values kept, so old files load (3 test kids loaded as files).
  `app.reach.note` now says most offers are in Kraków and other places come one by one (pl, ua, en).
- **P3** `questions.json` → `abroad` (country → lines with `key` and `sourceId`), `abroadCards()` in `app.js`: a card under the chips for each
  picked country (either list), 3 lines, each with a "źródło" link that opens only on tap; one "rules can change" line under the cards.
  Germany: DAAD requirements (`daad-requirements`: EU certificate "usually" enough, German-taught courses "at least B2", English-taught exempt)
  and the EU country profile (`eu-study-germany`, updated 19 June 2025: most state universities charge no Bachelor fees, many courses in
  English). UK: British Council (`bc-study-uk-eu`, page now at /moving-uk/eu-student-advice: EU students pay international fees, most need a
  student visa, IHS over 6 months). No amounts. The UK matura line has **no source** (no official page read on it): it only says the
  university's page tells you, without a link. Pages were opened from web search results; the direct links from the plan were refused by
  the fetch tool (it accepts only links found by a search in the same run).
- **P2a** `uj-europeistyka` is now only "Studia europejskie" (id kept, stars keep working); new `uj-stosunki-miedzynarodowe` (campus
  `uj-wsmip`, cards `ue`, `ukraina`, source `otou-uj-smi-2026`: one foreign language + one of filozofia, geografia, historia, polski,
  matematyka, WOS; `requires` = 7 subjects, count 2, the rest in `note`, no scoring change; `url` = the UJ syllabus page, first cycle, in
  Polish, 6 semesters; the UJ course page link was not found).
- **P2b** three UKEN offers, card `jezyki`, source `uken-inf-2026` (booklet updated 27 Jan 2026), `url` = the IRK programme pages
  (FIG-SL, FIH-SL, FIR-SL from the IRK Instytut Neofilologii list): `uken-filologia-germanska`, `uken-filologia-hiszpanska` (the booklet's
  translation track: Spanish or another language and Polish; the two media tracks seem to count only Polish, so the note names the
  translation track), `uken-filologia-romanska`. All three take any foreign language at basic level, so `requires` has only a `note`
  (no extended subject decides). UKEN Stosunki międzynarodowe (polski + język obcy) **not added: moved to v4.3**.
- ua texts by one Sonnet helper (UI + 5 offers), reviewed: "Європеїстика", "Міжнародні відносини", "Германська філологія",
  "Іспанська філологія", "Романська філологія"; fixes: shorter UK fees line, ʼ apostrophe, "перекладацька спеціалізація".
- **Checks.** `syntax.mjs` OK (url allow-list still 2); `run.mjs` 42 of 42; `liceum.mjs`, `liceum_ui.py` unchanged; radar: Języki 10
  items (level 4), nothing below 3. `snapshot.mjs`: 30 kids changed only because every result lists all cards with their offers; compared
  with 4.1.3 by a script: card order, fits, reachability and the compass slots are the same for all 30 kids; only the declaration helper
  lists the new offers (kids A, E, J, M, N, P, W, AA, AC). Then `--update`. `ui_text.py`: changed only `zasieg` (new chips, note),
  kid 0 `kompas`/`wyniki`/`rodzic` (the split offer and the declaration counts 20 → 24) and the version; then `--update`.
  `UI_LANG=ua|en` no script errors; `parent_print.py` one page. Browser: `#/zasieg` with Niemcy and Wielka Brytania tapped, pl/ua/en ×
  three looks × 375/1280 px: 2 cards, 5 source links, untap closes the card, nothing wider than the screen, no script errors.

**Safest reading for open questions:** only v4.3 needs Szymon (which cities first), so nothing blocks tonight.

### v4.3 tasks (Studying in Germany and Great Britain; set by Szymon 9 Dec 2026)

**What Szymon said (9 Dec):** after v4.2, the first real study offers in Germany and Great Britain, for the most common directions.
Outline (written by the v4.2 planner, kept): a few universities per country, official `url`, language, cost and matura conditions;
offers from abroad show only to a kid who tapped that country (or "Europa i świat"), so nothing changes for the others.

#### Plan for tonight, 11 Dec 2026 (planner): v4.3 in one session (about 1.5 h, light on usage)

**State.** `appVersion` 4.2.0 (pushed 10 Dec), so v4.3 is next in the table. Tests tonight all pass: `snapshot.mjs` (30 kids unchanged),
`syntax.mjs` (url allow-list 2), `run.mjs` 42 of 42, `liceum.mjs`, `ui_text.py` (57 screens); radar: nothing below level 3.
**Cities:** Szymon has not answered (no comment in the spec doc, nothing in this file), so the safest reading holds:
**Munich and Augsburg** (Germany), **London and Edinburgh** (UK). Szymon writes other cities before 22:45 → use his.
**Order: A1 → A2 → A3 → SR.** If usage gets tight: drop A3 first, then cut A2 to one offer per city; never ship half a task.
At most two Sonnet calls (A2 data, A2 ua texts + new UI strings); Opus reviews both.

**How it is built (decisions, so the coder does not have to choose):**
- Data stays in `studia/data/db/pl/krakow/offers.json` and `campuses.json`, like Gdańsk and Rzeszów (no new file, no new loader).
  New campuses: `outside: true`, `city` (München, Augsburg, London, Edinburgh), `status: "outside"`, and a new field
  `country` with the place value from `questions.json` (`"Niemcy"` or `"Wielka Brytania"`). Offers keep `outside: "<city>"`.
- One new optional offer field, checked in `syntax.mjs`: `teachLang` (`"de"` or `"en"`; the language of the classes, only
  from the official course page). The country is read from the campus (do not copy it to the offer). The existing `cost` field
  (already used for private offers and in the ua overlay) holds the fee line.
- `requires` for an offer abroad holds only `note` (Polish rozszerzenia do not decide there; `subjectFit` already returns null for a
  note-only offer, as for the three UKEN offers of 4.2).
- **Scoring:** fit, card order and slots must not change (rule 4). This task allows exactly one change in `core/scoring.js`: the
  offer list of each card in `scoreAll` (line 220) skips an offer whose campus has a `country` that the kid did not pick
  (`neededWhere` or `homePlaces` = that country, or `neededWhere` = "Europa i świat"). One small exported helper
  `placeOk(offer, answers, data)`. `declarationHelp` also skips offers abroad (the Polish rozszerzenia do not open them).
- **Snapshot:** persona B has `neededWhere` "Europa i świat", so kid B will list the new offers. That is the only expected change;
  any change in a kid's top cards, fits or slots is a bug: stop and look.

- [x] **A1 (Opus, 25 min) Structure and screen.** Files: `core/scoring.js` (`placeOk`, line 220, `declarationHelp`), `studia/app.js`,
  `core/export.js`, `tests/syntax.mjs`, `tests/run.mjs`, `studia/i18n/{pl,ua,en}.json`, `studia/style.css` (badge only if needed).
  - Card detail (`app.js` around line 844–864 and 1487–1499): offers abroad go under their own heading after "W Krakowie":
    new key `app.card.abroad` = "Za granicą" / "За кордоном" / "Abroad". Kraków and Gdańsk/Rzeszów stay where they are.
  - `commute(c)` (line 773): for a campus with `country`, new key `app.commute.abroad` = "za granicą: {city}, {country}, trzeba się
    przeprowadzić" (country via `nm('place', …)`), in pl, ua, en. `transit` and `routeUrl` already handle `outside`.
  - Badge on the offer line when `teachLang` is set: `app.offer.teach_de` "zajęcia po niemiecku" / `app.offer.teach_en` "zajęcia po
    angielsku" (+ ua, en), small and muted like the other tags. `cost`: show it on the offer line when the campus has `country` (the
    compare table already shows `cost` for private offers: add it for abroad offers too, same style).
  - Export (`core/export.js`): offers abroad keep the normal line; add the city (already in `institution`/campus text) and the badge text.
  - `syntax.mjs`: `teachLang` ∈ {de, en}; a campus `country` must be a value of `neededWhere`; an offer on a `country` campus must have
    `url`, `sourceId`, `teachLang`, `cost` and `requires` with only `note`.
  - `run.mjs`: one check with a copy of a persona's answers: without Niemcy/Wielka Brytania no offer abroad is listed; with "Niemcy" in
    `homePlaces` the German offers are listed; card order and fits are equal in both runs. Do **not** add a new persona (it would
    change the snapshot set).
  - New user-facing text only through `t()`, with a string in pl, ua and en (rule UK-G); add the rows to `review-ua.md` / `review-en.md`
    as the earlier releases did.
  - Check: all tests; `#/zasieg` → tap Niemcy → a card that has a German offer shows it under "Za granicą"; untap → gone.
- [x] **A2 (Sonnet, 40 min; Opus reviews 10 min) The offers.** Files: `offers.json`, `campuses.json`, `sources.json`,
  `studia/i18n/ua/offers.json`, `tools/coverage_radar.py` (mapping line per new id, same field as the Kraków twin).
  **6 to 8 offers, at least one per city, at most two.** Only from official university pages opened tonight (course page for
  `url`; the university's own fees and entry pages for `cost` and the matura line). What a page does not confirm is left out and
  noted here, never guessed. Pages: open them through web search results (the 10 Dec run found that direct links are refused unless
  a search in the same run returned them). Candidates (confirm each; swap for another common card if a page does not open):
  - München: TU München, Informatik B.Sc. (card `software`, `teachLang` de); TU München or LMU, one more from `mechanika`,
    `finanse` or `psychologia`.
  - Augsburg: Universität Augsburg, one of Informatik / Wirtschaftswissenschaften / Global Business Management (`software` or `finanse`).
  - London: one of UCL, King's College London, Imperial: Computer Science or Economics BSc (`software` / `finanse`, `teachLang` en).
  - Edinburgh: University of Edinburgh, Computer Science or Psychology (Scottish degree: 4 years, say so in `durationYears`).
  Per offer: `name` in Polish (e.g. "Informatyka"), `institution` = official name as the university writes it, `level` "licencjat"
  (bachelor), `durationYears`, `campus`, `cards`, `requires.note` (what the page says about a school certificate from Poland; for UK
  universities their "international qualifications / Poland" page often names the matura and the expected results: quote it plainly),
  `cost` (Germany: no tuition, only the semester fee, with the amount only if the page gives it for 2026/27; UK: the international fee
  band as the page gives it, with the year; no amount if the page shows none), `url`, `sourceId`, `next` (one short line), `teachLang`.
  For German-taught courses write in `requires.note` that German at B2/C1 (as the page says) is needed.
  **Glossary for ua:** `studia/i18n/glossary.json`; give the Sonnet helper the glossary, the Polish originals and rule "university names
  stay as written". English: nothing (offers stay Polish in English).
  **Bonus, only if a UK page confirms it:** the `uk.matura` line of the abroad card (4.2 left it without a source) gets that page as
  `sourceId` and a text like "uczelnie w UK przyjmują maturę; każda podaje swoje wymagania" (pl, ua, en).
- [ ] **A3 (Sonnet, 10 min; only if time) UKEN Stosunki międzynarodowe** (**moved to a later release**, 11 Dec: not done tonight) (moved from v4.2): campus `uken`, cards `ue`, source
  `uken-inf-2026` ("polski i język obcy"), url = IRK page if it opens; ua overlay; radar mapping `PSY` like the UJ twin.
- [x] **SR (Opus, 20 min) Review and release 4.3.0.** All tests (`snapshot.mjs`, `syntax.mjs`, `run.mjs` 42 of 42, `liceum.mjs`,
  `liceum_ui.py`, `ui_text.py`, `UI_LANG=ua|en ui_text.py`, `parent_print.py` one page, radar). `snapshot.mjs`: only kid B may change
  (offers abroad; A3 may touch kids with `ue` in results or the declaration helper); compare card order, fits and slots by script as
  4.2 did; then `--update`. `ui_text.py`: Polish screens change only where an offer was added or by the version; then `--update`.
  Browser: `#/zasieg` and a card with an offer abroad, pl/ua/en × three looks × 375/1280 px, nothing wider than the screen, no script
  errors. Version 4.3.0 in the four places, `dataVersion` = today. Spec doc "Tab 1": short "Kompas Studia v4.3.0" section. Tick the
  tasks, set the release table row, push to main.

**Done 11 Dec 2026 (4.3.0), coder's notes:**
- Offers (7): TUM Informatik and Maschinenwesen (München), Universität Augsburg Informatik and Betriebswirtschaftslehre (shown as
  "Zarządzanie"), UCL Computer Science (London), Imperial College Economics, Finance and Data Science (London), University of Edinburgh
  Computer Science (4 years). New campuses `tum`, `uni-augsburg`, `ucl`, `imperial`, `uoe` with `country`. Sources: `tum-fees`,
  `augsburg-fees`, `ucl-poland`, `imperial-qualifications`, `uoe-fees`, `uoe-poland` (the last one also on the `uk.matura` line, bonus done).
- Not confirmed on the pages, so left out: the exact German level at TUM (the page only says "Sprachnachweis: Deutsch"); whether EU
  students pay no tuition at TUM (the page says only that students from outside the EU pay); the Edinburgh fee amount (the page shows
  none: the offer says "kwotę podaje strona uczelni"); the Matura grade for UCL Computer Science (UCL's Poland page gives only the
  general minimum; the course asks for more, with maths). The Augsburg C1 and "open admission" lines come from a summarised page read:
  check them on the page when convenient.
- Scoring: one allowed change: `placeOk` + `offerCountry` in `core/scoring.js`. Offers abroad never change `reachable`, so card order,
  fits and slots stay the same (checked by script for kid B, plus a new `run.mjs` check). The declaration helper skips offers abroad.
- The "all places" list on the results stays the Polish list (campuses abroad show only on their offers), so the Polish UI is unchanged.
- Snapshot: only kid B changed (a "Za granicą" line in the export); updated.

**Not in v4.3:** Kraków offers taught in English (badge on old offers), more countries, more cities. GUS pay (v4.4) and UJ thresholds
(v4.5) still wait for files from Szymon.
**Open for Szymon (the coder takes the safest reading if no answer):** (1) cities: Munich, Augsburg, London, Edinburgh? (2) which
directions first: the plan takes informatics plus economics/psychology as the most common cards.
Sources for this plan: release table and "v4.2 tasks" in this file; code read tonight (`core/scoring.js` lines 175–220 and 360–375,
`studia/app.js` lines 682–697 and 768–864, `tests/syntax.mjs` lines 247–273, `studia/data/personas.json`); spec doc "Tab 1" (no answer on cities).

### v4.4 tasks (Calendar 2027: matura, recruitment, open days; planned 12 Dec 2026)

**Why this release (planner, 12 Dec 2026, evening).** `appVersion` 4.3.0 (pushed 11 Dec), so v4.3 is done. The next rows (GUS pay,
UJ thresholds) are still blocked: no `*.xlsx` and no UJ results under `kompas/tools/`; no answer from Szymon (no comments in the spec
doc, no mail since the 12 Dec weekend review). The v5.0 proposal (not yet agreed) says planners may use its order when the active items
are blocked; its first "this week" item that is not blocked is **4: recruitment calendar 2027 + open days**. So it becomes v4.4;
GUS pay moves to v4.5 and UJ thresholds to v4.6 (content unchanged). If Szymon writes "stop" or picks another item before 22:45, the
coder follows him.

**Tests tonight (planner).** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (url allow-list 2: `awf-wf`, `zse1-administracja`),
`run.mjs` (42 of 42 cards in a top 3), `liceum.mjs`: pass. Radar: nothing below level 3. **`ui_text.py` fails** on `0|7|21/kompas`
and `0|7|21/wyniki`. Cause checked by diffing the full Polish texts against 8f14918: the only change is the GTFS date in the transport
note ("rozkład na 2026-12-08" → "2026-12-15"), from the weekly bot commit 5b99ad7 (`transport.json` `asOf`). Not a bug; the bot will
break this test every week, so N0 fixes it for good.

**Size: about 1.5 h, light on usage** (the 22 and 23 Nov runs hit the usage limit). One Sonnet call for the data (K1), one for the
ua/en strings (inside K2); Opus does the screen and the review. **If usage gets tight: drop K3 first, then cut K1 to the national
dates + AGH and UJ only; never ship half a task.**

**How it is built (decided, so the coder does not have to choose):**
- New data file `studia/data/calendar.json` (no new network calls: it is a static file loaded like `ukraina.json`, `app.js` line 38,
  with the same empty fallback). Entries: `{ "id", "kind", "date" (ISO "2027-05-04") or "dateFrom"/"dateTo", "campus"? (campus id
  for a university entry; none for national dates), "sourceId", "status"? }`. `kind` is one of `deklaracja`, `matura-start`,
  `matura-end`, `matura-ustne`, `matura-wyniki`, `rekrutacja`, `dzien-otwarty`. **No free Polish text in the entries:** the label is
  built from `t('app.cal.kind.<kind>')` + the institution name (names stay Polish in every language, UK-B), so nothing in the data
  needs a ua or en copy.
- A university whose 2027 open day or recruitment window is **not published yet** gets one entry with `"status": "nieogloszone"`, no
  date, and the `sourceId` of its official page ("termin jeszcze nieogłoszony – sprawdź stronę uczelni ↗"). Never a guessed date,
  never a date copied from 2026.
- Dates are shown with `Intl.DateTimeFormat` in the UI language (`pl-PL`, `uk-UA`, `en-GB`; `uk-UA` is only the browser locale tag,
  the app language code stays `ua`). Past dates are shown muted (the browser's own clock; no network).
- The Polish flow, scoring and export do not change (rule 4); `snapshot.mjs` must stay unchanged unless K3 runs.

- [x] **N0 (Opus, 10 min, always first) Make `ui_text.py` stable against the weekly GTFS date.** File `tests/ui_text.py` only. Before
  hashing a screen, replace the date after "rozkład na " (regex `rozkład na \d{4}-\d{2}-\d{2}`) with "rozkład na <data>". Then
  `--update` and run again (must pass). Check first that the only differences are that date (as the planner found). Commit alone:
  "Kompas tests: ui_text ignores the weekly GTFS date". No version change.
- [x] **K1 (Sonnet, 35 min; Opus checks 2 sources) The dates.** Files: `studia/data/calendar.json` (new), `studia/data/sources.json`,
  `studia/data/config.json` (only the `declarationDeadline` source, see below). Only official pages opened tonight, each as a source
  with `asOf` = today; open them through a web search in the same run (direct links are often refused otherwise).
  - National: CKE "Komunikat o harmonogramie … egzaminu maturalnego w 2027 r." (cke.gov.pl; news sites such as interia.pl and
    portaloswiatowy.pl say it is out: use them only to find the CKE page): start and end of the written exams, the oral exams window,
    the results date. Declaration deadline 7 Feb 2027: if the CKE page confirms it, also point `declarationDeadline` in `config.json`
    sources from `otou-matura` to the CKE source (text stays "7 lutego 2027", so nothing on screen changes).
  - Universities: UJ (with UJ CM if separate), AGH, UEK, PK, UKEN. Per university: open days 2027 (dzień otwarty / drzwi otwarte),
    and the 2027/28 recruitment window (first round sign-up start and end) **only if** the university's own page or resolution gives it.
    Not published → one `nieogloszone` entry with the official open-day or recruitment page.
  - Give the Sonnet helper this list, the entry format above, and the rule "no date without an official page".
- [x] **K2 (Opus, 35 min; ua and en strings by one Sonnet call) The screen.** Files: `studia/app.js`,
  `studia/style.css` (only if needed), `studia/i18n/{pl,ua,en}.json`, `studia/i18n/review-ua.md`, `review-en.md`, `tests/syntax.mjs`,
  `tests/ui_text.py` (add `kalendarz` to `ROUTES`).
  - New route `#/kalendarz` (like `ukrScreen`, `app.js` lines 194–202): title "Kalendarz 2027", a simple vertical timeline sorted by
    date, `nieogloszone` items at the end in their own list. Two chips (taps only): "Wszystkie uczelnie" / "Moje uczelnie" (= the
    institutions of his starred offers, else of the offers in his top 3 cards); national dates always show. Each university line has
    "strona ↗" (new tab) to its source.
  - Links: a "Kalendarz" button in the results menu (`rmenu`, line 1541, next to `rodzic`) and in the file block (line 1397).
  - `#/rodzic`: a short "Najbliższe terminy" section with the next 3 future dates (national + his universities). It must still fit
    one A4 page (`parent_print.py`); if it does not, show 2.
  - New user-facing text only through `t()`, with a string in pl, ua and en (UK-G): `app.cal.*` keys (title, chips, kind labels,
    "nieogłoszone", "strona ↗", menu button, parent heading). Sonnet writes ua and en from the Polish with `studia/i18n/glossary.json`
    (give it the glossary, the Polish keys and the rule "university names stay as written"); Opus reviews. Add the rows to
    `review-ua.md` and `review-en.md` as earlier releases did.
  - `syntax.mjs`: `calendar.json` entries have a known `kind`, a valid ISO date (or `dateFrom` ≤ `dateTo`), or `status` `nieogloszone`
    with no date; `campus` resolves; `sourceId` resolves and its source has an http(s) `url`.
  - Check: `#/kalendarz` with kid 0 and kid 7, both chips; `#/rodzic` print preview one page.
- [ ] **K3 (Opus, 10 min; only if time) → moved to a later release (12 Dec 2026: kept scoring and export unchanged tonight)** Open day date in "Mój plan".** `core/scoring.js` `planItems` (line ~348): the `dni` step uses
  the calendar date of that institution as `when` if there is one (else the old text). `planItems` must get the calendar via `data`
  (`data.calendar`, empty array by default, so Liceum and old tests do not break). This changes the export of some kids: diff old and
  new output, only the `dni` line may change; list the kids in the commit. Drop K3 first if time or usage is tight.
- [x] **SR (Opus, 20 min) Review and release 4.4.0.** All tests: `snapshot.mjs` (unchanged, or only the `dni` line with K3, then
  `--update`), `syntax.mjs`, `run.mjs` 42 of 42, `liceum.mjs`, `liceum_ui.py`, `ui_text.py` (Polish: only the new menu buttons on
  `wyniki`, the new block on `rodzic`, the new `kalendarz` screen and the version; diff first, then `--update`),
  `UI_LANG=ua|en ui_text.py`, `parent_print.py` (1 page), radar. Browser: `#/kalendarz`, `#/rodzic`, pl/ua/en × three looks ×
  375/1280 px, nothing wider than the screen, no script errors (the GoatCounter call blocked by the sandbox is expected). Version 4.4.0
  in the four places (search "4.3.0" in `kompas/studia`), `dataVersion` = today. Spec doc "Tab 1": short "Kompas Studia v4.4.0"
  section. Tick the tasks, set the release table row, push to main (`git pull --rebase` first).

**v4.4 – Calendar 2027: DONE 12 Dec 2026 (4.4.0).** No answer from Szymon by 22:45, so the coder took the safest reading (yes to item 4;
the 5 big universities). N0: `ui_text.py` hides the weekly GTFS date (only that date differed; checked by a full text diff).
K1: `studia/data/calendar.json` (16 entries) and 12 sources opened tonight, `asOf` 2026-12. National (CKE, BIP copy of the
20 Aug 2026 communiqué, read twice): written exams 4–24 May 2027, oral window 6–31 May, results 9 July 2027; the declaration deadline
7 Feb 2027 is in the separate CKE "Informacja" (footnote: 8 Feb also allowed, 7 Feb is a Sunday; shown as a note). `declarationDeadline`
now points to `cke-informacja-2027`; `otou-matura` removed (no longer used). Universities: **UJ open day 19 March 2027** (dzien-otwarty.uj.edu.pl);
**AGH and UKEN: recruitment period 1 June – 30 September 2027** from their senate resolutions (whole period, not the IRK sign-up days;
the screen says so). Not published yet ("nieogloszone", with the official page): open days of AGH, UEK, PK, UKEN; recruitment of UJ and
UJ CM (UJ: details "at the beginning of 2027"). **To check by hand:** UEK first-cycle PDF (attachment 8808 on bip.uek.krakow.pl, the
reader refused the long URL) and PK Uchwała nr 83 of 25 Nov 2026 (bip.malopolska.pl, robots): both may already hold 2027/28 dates.
K2: `#/kalendarz` (timeline, chips "Wszystkie uczelnie" / "Moje uczelnie", "strona ↗", past dates muted), buttons in the results menu
and the file block, "Najbliższe terminy" (3) on `#/rodzic` (still one A4 page in pl, ua, en). 27 `app.cal.*` strings in pl/ua/en
(Sonnet, reviewed: stars are on studies, top 3 are directions). `syntax.mjs` checks the calendar. Review: all tests pass
(snapshot 30 kids unchanged, run 42 of 42, liceum, liceum_ui, ui_text pl 60 screens, ua, en, parent_print), radar unchanged.
Browser: pl/ua/en × three looks × 375/1280 px, kid 0 and kid 7, both chips: nothing wider than the screen, no script errors.
Seen but not changed (older than v4.4): on `#/wyniki` at 375 px the page is 1–3 px wider for about 3 s while the road drawing animates
(same on 4.3.0); the back button on `#/slownik`, `#/ukraina`, `#/zrodla` shows two arrows ("← ← Wróć", the `.nav` arrow plus the text).
K3 moved to a later release.

**Not in v4.4:** Polish cities beyond Kraków, other universities (AKF, URK, UR, PK branches), open days of licea (Liceum's roadmap),
reminders or notifications (would need a network call).
**Open for Szymon (the coder takes the safest reading if no answer by 22:45):** (1) OK to start the v5.0 proposal with item 4 while
GUS pay and UJ thresholds wait? Safest reading: yes, as the proposal allows. (2) Which universities: the 5 big ones (UJ, AGH, UEK, PK,
UKEN)? Safest reading: yes. (3) Still open from earlier: the GUS XLSX and UJ results files, `awf-wf` replace or remove, and the
Ukrainian questions (who reads UA and EN, who the reader is, "ukraiński" as a skill).

Sources for this plan: release table and the v5.0 proposal in this file; code read tonight (`studia/app.js` lines 38, 194–202, 340–364,
1397, 1541; `core/scoring.js` lines 329–350; `tests/ui_text.py`); spec doc comments (none); search results showing the CKE 2027 matura
schedule is out: https://wydarzenia.interia.pl/matura/news-matura-2027-cke-podala-terminy-przyszlorocznych-egzaminow,nId,23531625 and
https://www.portaloswiatowy.pl/komunikaty-men-i-cke/matura-2027-harmonogram-27906.html (to be confirmed on cke.gov.pl by K1).

### v4.5 tasks (Points estimate for UEK; planned 13 Dec 2026)

**Why this release (planner, 13 Dec 2026, evening).** `appVersion` 4.4.0 (pushed 12 Dec), so v4.4 is done. GUS pay and UJ thresholds
are still blocked: no `*.xlsx` and no UJ results under `kompas/tools/`; no mail from Szymon since the 12 Dec review and no comments in the
spec doc. The v5.0 proposal (not yet agreed) lets planners use its order when the active items are blocked: "this week" is 4 (done in
v4.4) → 1 (blocked) → **3: points estimate for UEK, PK, UKEN**. Tonight's check of the three:
- **UEK: rule public and simple.** Senate resolution U.T.0022.31.2025 (BIP: bip.uek.krakow.pl/uchwala/u-t-0022-31-2025; summary on
  otouczelnie, source `otou-uek-zasady-2026`): per course two subjects, a fixed first one and one to choose from a list; each 0–100,
  total max 200; basic level × 0.6, extended level counts as it is; only the written exam counts.
- **UEK 2026 thresholds: not found tonight.** The otouczelnie UEK "progi" page has no 2026 points, only applicant counts.
- **PK: formula not found; the only "2026" number seen (260) has no unit.** **UKEN: not checked further** (many offers have no
  subject list). Both → a later release.
So **v4.5 = the estimate for the 16 UEK offers**, with "próg 2026: brak danych" where no sourced threshold exists. That still helps: he
sees "ok. 150 z 200 pkt" and which subject gives most. GUS pay → v4.6, UJ thresholds → v4.7 (content unchanged).
If Szymon writes "stop" or picks another item before 22:45, the coder follows him.

**Tests tonight (planner).** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (47 data files; url allow-list 2), `run.mjs` (42 of 42
cards in a top 3), `liceum.mjs`, `ui_text.py` (60 screens, Polish unchanged): all pass. Radar: no field below level 3.

**Size: about 1.5 h, light on usage.** One Sonnet call for data (V2), one for ua/en strings (inside V3); Opus does the rule, screen and
review. **If usage gets tight: drop V2 (thresholds) first, the estimate works without them; never ship half a task.**

**Gate G0 (coder, first 2 minutes).** `git pull --rebase`. If `kompas/tools/*2024*.xlsx` is there → do v4.6 (GUS pay, Plan A) instead and
note it. If Szymon wrote "stop" → no release, note it here, push only BACKLOG.md.

**How it is built (decided, so the coder does not have to choose):**
- Rule in `config.json` `pointRules.uek` `{ "type": "sum2", "sourceId": <UEK resolution source>, "max": 200, "basicFactor": 0.6,
  "note": … }`; AGH gets `"type": "agh"` (default when missing, so nothing old breaks). Per UEK offer
  `points: { "rule": "uek", "first": [...], "second": [...], "sourceId": … }` (first = the fixed subject, as a 1-item list or the
  language group "język obcy"; second = the list to choose from). `estimatePoints` branches on `rule.type`: for `sum2` each subject is
  `max(r, basicFactor × p)` from what he tapped, first and second must differ, best choice; missing → `missing` list as today.
  Returns the same shape (`points`, `max`, `missing`, `p1` = first, `p2` = second), so export and compare keep working.
- `pointOffers` and `pointSubjects` already take any offer with a known rule; they read `points.first/second` for `sum2`
  (small helper `ruleLists(offer)` returning `[l1, l2]` for both types).
- Screen rows: as today "matematyka, podstawowy" first; then an "extended" row per subject of his offers' lists; **plus a "basic" row
  only for polski, matematyka and angielski when a UEK offer of his lists them** (every kid writes these at basic level; no level chip,
  taps only). The "how it is counted" line comes per rule: `app.points.howto` stays for AGH, new `app.points.howto_uek`
  (pl "UEK liczy dwa przedmioty, każdy do 100 pkt: wynik z rozszerzenia albo 0,6 × wynik z podstawy (lepszy z nich), razem najwyżej
  200 pkt."); show one line per rule present among his offers.
- No threshold → the existing `app.points.line_nothr` plus new `app.points.no_threshold` (pl "próg 2026: brak danych"). Never a
  guessed threshold and never a 2025 one passed off as 2026.
- Kompas is a compass, not a grade: the block stays closed by default, never changes scoring or the order of options, not on `#/rodzic`.

- [x] **V1 (Opus, 35 min) UEK rule and subject lists as data + `estimatePoints` for `sum2`.** Open the resolution on BIP (search
  "U.T.0022.31.2025 UEK" first; direct links are often refused) and add it to `sources.json` (`asOf` today); if BIP does not open in
  10 min, use `otou-uek-zasady-2026` (already a source) and mark the rule `status: check`. Per UEK offer `first`/`second` from
  §2 of the resolution (the table per course), cross-checked with the offer's `url` page; the current `requires.countFrom` is only a
  guide (fix it where §2 differs, note in the commit). Files: `studia/data/config.json`, `studia/data/db/pl/krakow/offers.json`,
  `studia/data/sources.json`, `core/scoring.js`, `tests/run.mjs`, `tests/syntax.mjs`.
  Check: 3 worked examples in `run.mjs` written from the rule (e.g. a course with maths as the first subject: maths ext 70 + English basic 90 → 70 + 0.6 × 90 = 124;
  one where basic × 0.6 beats a weak extended result; one with a missing subject); the 3 AGH examples still pass; `syntax.mjs`: every
  `points.rule` exists, every `sum2` offer has non-empty `first` and `second`, rule `sourceId` resolves. One commit.
  **If neither source gives the per-course subjects in 15 min: stop the release, change nothing, write "V1 blocked: <why>" here.**
- [x] **V2 (Sonnet, 20 min; Opus checks 2) UEK 2026 thresholds, only if sourced.** Look for official UEK 2026/27 results
  (studiuj.uek.krakow.pl, "progi punktowe 2026" / "wyniki rekrutacji") or an otouczelnie per-course "Progi" page that names 2026 and the
  200-point scale (precedent: AGH `otou-agh-progi-2026`). Add `threshold { year: 2026, points, max: 200, round, sourceId }` only where
  found; nothing found → no change, note it. Brief for Sonnet: the 16 offer ids, this format, "no number without a page that says
  2026 and the scale".
- [x] **V3 (Opus, 25 min; ua and en by one Sonnet call) The screen.** File `studia/app.js` (`pointsHtml`, `pointsLine` ~1302–1330,
  compare row ~1351), `studia/i18n/{pl,ua,en}.json`, `review-ua.md`, `review-en.md`. Basic rows for polski/matematyka/angielski as
  above; per-rule howto lines; "próg 2026: brak danych". New text only through `t()` with pl, ua and en (UK-G); Sonnet gets
  `studia/i18n/glossary.json`, the Polish strings and the rule "university names stay as written"; Opus reviews.
  Check: `?test`, a kid with a UEK offer starred: taps update the line in place; an AGH + UEK pair in "Porównaj gwiazdki"; an old file
  without `expected` loads.
- [x] **SR (Opus, 20 min) Review and release 4.5.0.** All tests: `snapshot.mjs` (scoring and order unchanged; only the `points` field in
  hashes may change, then `--update`, say so), `syntax.mjs`, `run.mjs`, `liceum.mjs`, `liceum_ui.py`, `ui_text.py` (diff first: only the
  closed "Ile mogę mieć punktów?" button on more screens of kids with UEK offers, and the version, then `--update`),
  `UI_LANG=ua|en ui_text.py`, `parent_print.py` (1 page, unchanged), radar. Export: "## Moje punkty (szacunek)" lists UEK lines.
  Browser: pl/ua/en × three looks × 375/1280 px, block open: nothing wider than the screen, no script errors. Version 4.5.0 in the four
  places (search "4.4.0" in `kompas/studia`), `dataVersion` = today. Spec doc "Tab 1": short "Kompas Studia v4.5.0" section. Tick the
  tasks, set the release table row, push to main (`git pull --rebase` first).

**Done 13 Dec 2026 (coder, 4.5.0).** Gate G0: no `*.xlsx` in `kompas/tools/`, no "stop" from Szymon, no answer to the plan, so the
safest reading (UEK only) was built.
- V1: rule `pointRules.uek` (`type: sum2`, max 200, `basicFactor` 0.6, `basicSubjects` polski/matematyka/angielski) from the UEK PDF
  (source `uek-uchwala-rekrutacja-2026`, §2 table, §3) and the change resolution (`uek-uchwala-rekrutacja-2026-zmiana`, no change for our
  16 offers). Offers keep the AGH keys `p1` (fixed first subject) / `p2` (list) instead of `first`/`second`, so no new helper was needed.
  `countFrom` fixed where §2 differs: `uek-stosunki` (+fizyka), `uek-jakosc` (+informatyka, −geografia, −historia; note in pl and ua).
  Filozofia is not a Kompas subject, so it is not on the lists. 6 UEK examples in `run.mjs`; `syntax.mjs` checks sum2 rules, every UEK
  offer has the rule, and the lists leave a different pair.
- V2: **no threshold added.** The official IRK pages (irk.uek.krakow.pl) do not open for the night run; the otouczelnie "progi" page
  shows numbers per course (e.g. Administracja 160, Stosunki międzynarodowe 175) but names no scale and its heading says 2027/2028
  while 2026/2027 is selected. Rule "no number without a page that says 2026 and the scale" → nothing added. If Szymon saves the
  official UEK 2026 results (or confirms the otouczelnie numbers are 2026 on 200 points), a small data fix can add them.
- V3: basic rows for polski/angielski, one rule line per rule, "próg 2026: brak danych" (not repeated in the compare table).
- SR: all tests pass (snapshot: scores, order, declaration help and export unchanged; only the check text "z listy masz rozszerzenie"
  for the two fixed offers; ui_text: only the version and the closed button on kid 0's `kompas`/`wyniki`); click-through pl/ua/en ×
  3 looks × 375/1280 px with a UEK + AGH test file: nothing wider than the screen, no script errors, taps update the line in place.
- Small open point: a missing UEK subject is shown as "(rozszerzenie)" when the list mixes subjects; basic level of polski, maths and
  English also counts there.

**Not in v4.5:** PK and UKEN in the estimate (formula and thresholds not found tonight), UJ (v4.7), points on `#/rodzic`, K3 from v4.4.
**Open for Szymon (the coder takes the safest reading if no answer by 22:45):** (1) OK to take item 3 (UEK only) while GUS pay and UJ
wait? Safest reading: yes, as the proposal allows. (2) Still open: the GUS XLSX and UJ results files, `awf-wf`, the Ukrainian questions
(who reads UA and EN, who the reader is, "ukraiński" as a skill), and the 12 Dec v5.0 questions.

Sources for this plan: release table and the v5.0 proposal in this file; code read tonight (`core/scoring.js` lines 420–470,
`studia/app.js` lines 1300–1351, `config.json` `pointRules`); UEK rule summary:
https://www.otouczelnie.pl/uczelnia_dzial/11389/Zasady-rekrutacji-na-UE-w-Krakowie-na-rok-20262027 (names resolution U.T.0022.31.2025);
UEK "progi" page without 2026 points: https://www.otouczelnie.pl/uczelnia_dzial/4296/progi; PK page with an unexplained "260":
https://www.otouczelnie.pl/miasto_dzial/1922/Informatyka-w-inzynierii-komputerowej-Krakow/Progi.


### v4.6 tasks (Abroad round 2; planned 14 Dec 2026)

**Why this release (planner, 14 Dec 2026, evening).** `appVersion` 4.5.0 (pushed 13 Dec), so v4.5 is done. GUS pay and UJ thresholds are
still blocked: no `*.xlsx` and no UJ results under `kompas/tools/`; no mail about Kompas in the last 3 days and no comments in the spec
doc. The v5.0 proposal (not yet agreed) lets planners use its order when the active items are blocked. "This week" is 4 (done in v4.4)
→ 1 (blocked) → 3 (UEK done in v4.5; PK and UKEN formulas not found on 13 Dec, so no safe work there) → **8: abroad round 2**. It is
Data with clear rules and the structure from v4.3 already exists (`teachLang`, `country` campuses, `placeOk`, badge texts in pl/ua/en),
so it fits one light session. GUS pay → v4.7, UJ thresholds → v4.8 (content unchanged).
If Szymon writes "stop" or picks another item before 22:45, the coder follows him.

**Tests tonight (planner).** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (47 data files; url allow-list 2), `run.mjs` (42 of 42
cards in a top 3), `liceum.mjs`, `ui_text.py` (60 screens, Polish unchanged): all pass. Radar: no field below level 3.

**Size: about 1.25–1.5 h, light on usage.** Two Sonnet calls at most (B2 data + ua texts in one call; B3 data + ua texts in one call);
Opus does B1, checks and review. **No new code and no new UI text are expected** (the badge `app.offer.teach_en`, "Za granicą", `cost`
and the export line exist since 4.3). If a new text turns up anyway: only through `t()`, with pl, ua and en (UK-G).
**Order: B1 → B2 → B3 → SR. If usage gets tight: cut B3 to two offers (München + London), then drop B3; never ship half a task.**

**Gate G0 (coder, first 2 minutes).** `git pull --rebase`. If `kompas/tools/*2024*.xlsx` is there → do v4.7 (GUS pay, Plan A) instead and
note it. If Szymon wrote "stop" → no release, note it here, push only BACKLOG.md.

**Rules for all three tasks.** Only official university pages opened tonight (open them through web search results; direct links are
often refused unless a search in the same run returned them). What a page does not confirm is left out and noted here, never guessed.
University names stay as the university writes them in every language (UK-B). Offers stay Polish in English (no en overlay).
Ukrainian offer texts go to `studia/i18n/ua/offers.json` with `studia/i18n/glossary.json`. Every new offer gets a radar mapping line in
`tools/coverage_radar.py` (same field as its Kraków twin). Nothing about the kids, no runtime network calls.

- [x] **B1 (Opus, 20 min) Kraków courses taught in English (`teachLang: "en"`).** File `studia/data/db/pl/krakow/offers.json` (+
  `sources.json` only if a new page is needed). For each candidate, open its own `url` (already in the data) and set `teachLang: "en"`
  **only if the page says the whole course is taught in English** (e.g. "studia w języku angielskim", "language of instruction:
  English"). A Polish-taught course with some English classes gets nothing. Candidates (from a name search tonight): `uj-filologia-angielska`,
  `uken-filologia-angielska`, `uj-stosunki-miedzynarodowe`, `uek-stosunki`, `uek-msg`; also scan the AGH, UEK and PK offers whose `url`
  page has an English twin. **Do not add new English-taught Kraków offers tonight** (a later release, if Szymon wants them).
  `syntax.mjs` already allows `teachLang` on any offer; the badge shows on the offer line and in "Porównaj gwiazdki" with no code change.
  Check: `?test`, a kid with one changed offer: badge "zajęcia po angielsku" on the line, in ua and en too; export unchanged for Kraków
  offers (the export shows the language only for offers abroad, keep it so). Zero matches is a fine result: note it here.
- [x] **B2 (Sonnet, 15 min; Opus checks) A3: UKEN Stosunki międzynarodowe** (moved from v4.2 and v4.3). Campus `uken`, card `ue`,
  `level` licencjat, `requires` from source `uken-inf-2026` ("polski i język obcy"; check the rule names this course), `url` = the
  official UKEN course or IRK page if it opens (else put it on the url allow-list in `syntax.mjs`, like `zse1-administracja`, with a note why), ua overlay, radar
  mapping as the UJ twin `uj-stosunki-miedzynarodowe`. If the course is not in UKEN's 2026/27 offer: do not add it, note it here.
- [x] **B3 (Sonnet, 35 min; Opus reviews 10 min) One more offer per foreign city, for cards not yet abroad.** Files `offers.json`,
  `campuses.json` (new campus only if the university is new), `sources.json`, `studia/i18n/ua/offers.json`, `tools/coverage_radar.py`.
  Same format and rules as A2 of v4.3 (`teachLang`, `cost`, note-only `requires`, `url`, `sourceId`, `next`, a new campus with `country`
  and `city`). Candidates (swap for another common card if a page does not open; 1 per city, 4 in total):
  - München: LMU München, Psychologie B.Sc. (card `psychologia`, `teachLang` de; say in `requires.note` that German is needed as the page
    says, and the local admission limit if the page names one).
  - Augsburg: Universität Augsburg, Medien und Kommunikation B.A. (card `media`, de).
  - London: King's College London or LSE, International Relations / Politics BSc (card `ue` or `spoleczenstwo`, en).
  - Edinburgh: University of Edinburgh, Psychology MA (card `psychologia`, en; Scottish degree, 4 years).
  Brief for Sonnet: the A2 text of v4.3 above, the 7 existing abroad offers as examples, the glossary, the Polish originals for the ua
  overlay, and "no amount, grade or language level without a page that says it".
- [x] **SR (Opus, 20 min) Review and release 4.6.0.** All tests: `syntax.mjs`, `run.mjs` (still 42 of 42; the v4.3 abroad check still
  passes), `liceum.mjs`, `liceum_ui.py`, `parent_print.py` (1 page), radar. `snapshot.mjs`: diff first; expected changes only kid B
  (new offers abroad) and kids with `ue` offers (A3) or with a B1 offer (if the hash includes `teachLang`); card order, fits and slots
  must stay equal (check by script as 4.3 did), then `--update` and say so. `ui_text.py`: diff first; only the version, the new badge on
  B1 offers and new offer lines may change, then `--update`; `UI_LANG=ua|en ui_text.py`. Browser: `#/zasieg` → tap Niemcy / Wielka
  Brytania → a `psychologia` card shows the new offer under "Za granicą"; a B1 offer with the badge; pl/ua/en × three looks × 375/1280 px,
  nothing wider than the screen, no script errors. Version 4.6.0 in the four places (search "4.5.0" in `kompas/studia`), `dataVersion` =
  today. Spec doc "Tab 1": short "Kompas Studia v4.6.0" section. Tick the tasks, set the release table row, push to main (`git pull
  --rebase` first).

**Done 14 Dec 2026 (4.6.0), coder notes.** No answer from Szymon by 22:45, so the safest readings were taken (item 8; cards as listed). No XLSX in `kompas/tools/`.
- **B1: zero matches, no `teachLang` set.** UJ Filologia angielska programme (bip.uj.edu.pl 023_24_UJ.WF_FAG_1_S.pdf): "Język studiów: polski" (many single classes are in English, but the course is Polish by the rule). UJ Stosunki międzynarodowe (179_24_UJ.WSM_SMI_1_S.pdf and sylabus.uj.edu.pl): "Język studiów: polski". UKEN Filologia angielska and Stosunki międzynarodowe programmes (bip.uken 2026/04): no language field. The two UEK pages did not open in the night run (refused); their names say nothing about English. Nothing guessed.
- **B2 (A3): added `uken-stosunki-miedzynarodowe`** (card `ue`, licencjat 3 years). Source: UKEN programme PDF for the 2026/2027 cycle (Senate resolution 17.29.06.2026, annex 1.77): "polski" and "język obcy nowożytny", basic or extended, extended × 1,5. `url` = that official programme PDF (the IRK page did not open; no allow-list entry needed). New source `uken-sm-2026`.
- **B3: 4 offers abroad, 2 new campuses (`lmu`, `lse`), 2 new sources (`lmu-fees`, `lse-poland`).** `lmu-psychologia` (B.Sc., 6 semesters, Studiensprache Deutsch, örtliche Zulassungsbeschränkung with the BaPsy-DGPs test, winter start only, fee 97 € summer semester 2026; the page names no German level, so none is written). `uniaugsburg-media` (Medien und Kommunikation B.A., German C1, restricted admission, winter start, applications to 15 July; fee from `augsburg-fees`). `lse-stosunki` (LSE BSc International Relations, 3 years, entry 2027/28, A level AAA = Matura 3 extended subjects in the 90th percentile by `lse-poland`; no required subject; the overseas fee did not show, so "kwotę podaje strona uczelni"). `uoe-psychologia` (Edinburgh Psychology is **BSc (Hons)**, not MA as the plan said; 4 years; AAA–A*A*A* = Matura 3 extended subjects in the 80th–90th percentile and one of biology, chemistry, mathematics, physics… at B = 70th percentile, by `uoe-poland`; fee text as `uoe-informatyka`). London: LSE instead of King's (the KCL Poland and fee pages did not open).
- Ukrainian overlay for the 5 offers by a Sonnet helper, reviewed (one dash fixed). Radar: new offers mapped like their twins (PSY; Augsburg media → MEDIA).
- Tests: `syntax.mjs` (47 files, url allow-list 2), `run.mjs` 42 of 42, `liceum.mjs`, `liceum_ui.py` (79, unchanged), `ui_text.py` (60, unchanged) and `UI_LANG=ua|en`, `parent_print.py` (1 page). `snapshot.mjs`: 32 hashes changed; checked by script that after removing the 5 new offers the result of all 30 kids is identical (card order, fit, slots), and the only declaration change is kid J counting one more offer (18 → 19, UKEN A3); then `--update`. Browser: 4 cases (AA + Niemcy/Wielka Brytania, J + Wielka Brytania, N + Niemcy) × pl/ua/en × three looks × 375/1280 px: new offers shown, nothing wider than the screen, no script errors. `review-ua.md`/`review-en.md` regenerated.

**Not in v4.6:** new English-taught Kraków offers, more countries or cities, PK and UKEN in the points estimate, GUS pay (v4.7), UJ
thresholds (v4.8), K3 from v4.4, `awf-wf`.
**Open for Szymon (the coder takes the safest reading if no answer by 22:45):** (1) OK to take item 8 while GUS pay and UJ wait?
Safest reading: yes, as the proposal allows. (2) The cards for the new offers abroad: psychology, media, international relations?
Safest reading: as listed. (3) Still open: GUS XLSX and UJ results files, `awf-wf`, the Ukrainian questions (who reads UA and EN, who the
reader is, "ukraiński" as a skill), and the 12 Dec v5.0 questions.

Sources for this plan: release table, "v4.3 tasks" and the v5.0 proposal in this file; code read tonight (`tests/syntax.mjs` lines 80–87,
`studia/app.js` lines 865–872 and 1350, `core/export.js` line 56); offer and card lists from `offers.json` and `opportunities.json`.

### v4.7 tasks (Ukraine stream round 2; planned 15 Dec 2026)

**Why this release (planner, 15 Dec 2026, evening).** `appVersion` 4.6.0 (pushed 14 Dec), so v4.6 is done. GUS pay and UJ thresholds are
still blocked: no `*.xlsx` and no UJ results under `kompas/tools/`; no mail about Kompas from Szymon in the last 3 days and no comments
in the spec doc. "This week" of the v5.0 proposal (not yet agreed) has nothing left that is not blocked, so the planner takes the first
"next week" item that needs no file and no person: **6, Ukraine stream for more universities**. It continues the Ukrainian track that
Szymon put first on 24 Nov, and the structure exists since v3.7 (`ukraine` field and test, chip, badge, report box, `#/ukraina` page
from `studia/data/ukraina.json` with `app.ukr.page.<key>` texts). Work list = the X6 cut list of v3.7. GUS pay → v4.8, UJ → v4.9.
If Szymon writes "stop" or picks another item before 22:45, the coder follows him.

**Tests tonight (planner).** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (47 files, url allow-list 2), `run.mjs` (42 of 42 cards
in a top 3), `liceum.mjs` pass. Radar: no field below level 3. **`ui_text.py` fails** on 8 screens (`0|7|21` × `kompas`, `wyniki`,
`rodzic`). Cause checked by the planner (dump at d5df7d9 vs today): only the weekly GTFS bot commit ee4a895 (14 Dec) changed tram lines
at stops (e.g. "tramwaje 1, 13, 18" → "tramwaje 1, 6, 10, 13, 18") and some "z Rynku ok. X–Y min" by 1–2 min. Wanted data, old snapshot.
(The CI mail "Kompas old sources" failed on 15 Dec: 8 sources older than 12 months, the known list incl. `gus-2020`; not for tonight.)

**Size: about 1.25–1.5 h, light on usage.** One Sonnet research call (Y1) and one Sonnet translation call (Y3); Opus does N0, Y2, checks
and review. **Order: N0 → Y1 → Y2 → Y3 → SR. If usage gets tight: drop the page lines (Y2b) and ship only the offers; if Y1 finds
nothing confirmable, ship N0 alone (push only the test snapshot and this file, no version change) and note it here. Never ship half a task.**

**Gate G0 (coder, first 2 minutes).** `git pull --rebase`. If `kompas/tools/*2024*.xlsx` is there → do GUS pay (Plan A in "v4.1 tasks")
as 4.7.0 instead, and renumber this release to v4.8. If Szymon wrote "stop" → only N0, note it here, push.

**Rules for all tasks.** Official pages only, opened tonight (open them through web search results; direct links are often refused unless
a search in the same run returned them; otouczelnie only as a pointer). What a page does not confirm stays out and is listed here with
the reason, never guessed. University names stay Polish in every language (UK-B). Cards and offers stay Polish in English. New
user-facing text only through `t()` with pl, ua and en strings (UK-G; key-parity test). Ukrainian by Sonnet with
`studia/i18n/glossary.json` and the Polish original (UK-H), Opus reviews. **No new card** and **no "ukraiński" language skill**
(open question 3: it changes scoring; safest reading: not without Szymon). No runtime network calls, nothing about the kids.

- [x] **N0 (Opus, 5 min, always) Refresh the Polish UI snapshot after the GTFS bot.** File `kompas/tests/snapshots/pl-ui.json` only.
  Run `python3 kompas/tests/ui_text.py`; it must name only the 8 screens above. Diff `/tmp/ui_texts_pl.json` against a dump made in a git
  worktree at d5df7d9: only stop lines ("tramwaje …", "autobusy …") and "z Rynku ok. …" minutes may differ → `--update`, run again,
  commit "Kompas tests: Polish UI snapshot after the 14 Dec GTFS update". Anything else differs → do not update, write it here.
  Idea for later (not tonight): make `ui_text.py` mask stop lines and minutes like it masks the GTFS date, so the weekly bot stops
  breaking it.
- [x] **Y1 (Sonnet research, one call, 30 min; Opus spot-checks each quoted page once).** Brief: the v3.7 X1 table and X6 list above,
  "official pages only, never from memory; return url, page title, the quoted sentence that proves it, `asOf` 2026-12; a row without an
  opened official page stays out, with the reason". Questions, in this order (stop at 30 min):
  1. **UKEN Filologia ukraińska (I st.)**: is it in the 2026/27 (or 2027/28) offer, which faculty building (address), which matura
     subjects count? (fukr.uken.krakow.pl, UKEN IRK or the UKEN programme PDF for the 2026/2027 cycle, as used for A3 in v4.6.)
  2. **UJ Filologia ukraińska z językiem rosyjskim** and **UJ Język ukraiński w biznesie i turystyce**: listed for recruitment 2026/27 or
     2027/28 on studia.uj.edu.pl or IRK UJ?
  3. **Polish language level and documents for a holder of a Ukrainian certificate**, per university: UJ (foreigners' recruitment page),
     PK ("PK dla Ukrainy" / foreigners' recruitment), URK (if its pages open), UKEN. Only the rule as the page writes it (e.g. "B2").
  4. **Type E**: a scholarship or fee rule for Ukrainian students on a Kraków university page or NAWA/gov.pl with a 2026/27 or
     2027 date. None found is a fine answer.
- [x] **Y2 (Opus, 20 min) Data.** Files `studia/data/db/pl/krakow/offers.json`, `campuses.json` (only if UKEN's faculty is a new address),
  `studia/data/sources.json`, `studia/data/ukraina.json`, `tools/coverage_radar.py`.
  - a) **Offers (at most 3):** from Y1 items 1–2, only confirmed ones: usual fields (`level`, `durationYears`, `requires` from the rule
    text or no rule + `status: "check"` like the two v3.7 UJ offers, `url`, `sourceId`, `next`), `cards` only `ukraina` and/or `jezyki`,
    `ukraine: {type: "A", note, sourceId, url}`, no threshold. Radar mapping as `uj-filologia-ukrainska`. A UJ programme not confirmed
    for 2026/27 stays out (note it here).
  - b) **Page lines on `#/ukraina`:** one line per confirmed fact from Y1 items 3–4 in `ukraina.json` (`key`, `sourceId`), text keys
    `app.ukr.page.<key>` in `studia/i18n/pl.json`, `ua.json`, `en.json`. Polish and English by Opus (short, simple, "to informacja, nie
    część wyniku" stays). Check that the page code shows new keys with no code change (read how `vUkraina` or its renderer loops over
    `lines`); if it needs code, keep it to the loop.
  - `dataVersion` = release day. Check: `syntax.mjs` (the `ukraine` test, sources resolve, url test), `run.mjs` still 42 of 42.
- [x] **Y3 (Sonnet translation, one call, 15 min; Opus reviews 5 min).** `studia/i18n/ua/offers.json`: full entries for the new offers
  (`name`, `requires.note`, `next`, `ukraine.note`; same name rules as W1: one Ukrainian name per Polish name) and the ua strings for the
  new `app.ukr.page.*` keys. Brief: glossary, the Polish originals, rules UK-B/E/F, "simple words for a 14–18-year-old". Then
  `python3 kompas/tools/i18n_review.py` (rows for `review-ua.md` / `review-en.md`).
- [x] **SR (Opus, 25 min) Review and release 4.7.0.** Tests: `syntax.mjs`, `run.mjs` (42 of 42), `liceum.mjs`, `liceum_ui.py`,
  `parent_print.py` (1 page), radar (Języki i filologie must not drop). `snapshot.mjs`: diff first; expected only the new offers in
  lists, declaration counts and the Ukraine box/section for kids who get them; card order, fit and slots of all 30 kids equal (check by
  script after removing the new offers, as 4.6 did), then `--update` and say so in the commit. `ui_text.py`: diff first; only the version,
  the new offers and the new page lines may change (the page `#/ukraina` is not in `ROUTES`, so most likely only offer lines), then
  `--update`; `UI_LANG=ua|en ui_text.py`. Browser: `#/ukraina` and the chip "Związane z Ukrainą" with a kid who has the `ukraina`
  card high, pl/ua/en × three looks × 375/1280 px, nothing wider than the screen, no script errors. Version 4.7.0 in the four places
  (search "4.6.0" in `kompas/studia`). `REVIEWED.md`: "new Ukraine lines and offers, written by AI, not yet read". Spec doc "Tab 1": short
  "Kompas Studia v4.7.0" section. Tick the tasks, set the release table row, push to main (`git pull --rebase` first).

**Done 15 Dec 2026 (4.7.0), coder notes.** No answer from Szymon by 22:45 (no mail about Kompas), so the safest readings were taken. No XLSX in `kompas/tools/`.
- **N0:** `ui_text.py` failed on 8 screens (the planner wrote 8; `0/rodzic` was not among them). Diff against a dump at d5df7d9: only stop lines (tram/bus numbers, one nearest stop Rondo Mogilskie → Muzeum Fotografii for UEK) and "z Rynku" minutes (−1 min). Updated, own commit.
- **Y1 (Sonnet research, Opus re-opened both UKEN PDFs):**
  1. **UKEN Filologia ukraińska: confirmed for 2026/27** in the UKEN informator 2026/2027 (p. 9, "studia licencjackie, stacjonarne"; six specialisations: Ukrainian with English, French, Spanish, German, Polish or Russian; matura "język rosyjski lub inny język obcy nowożytny (P lub R)"; p. 37: P 1% = 1 pt, R 1% = 1,5 pt). 2027/28 not published. **The institute's address is on no official page opened** (the informator sends readers to the institute sites; the programme names "Instytut Neofilologii"; otouczelnie says ul. Karmelicka 41, pointer only). The offer uses campus `uken` (ul. Podchorążych 2), the same as the other four UKEN philologies already in the data; travel times may be off if classes are elsewhere. The fukr 2nd-round page did not open tonight.
  2. **UJ Filologia ukraińska z językiem rosyjskim:** course page did not open; only the 2024/25 programme (bip.uj) → stays out. **UJ Język ukraiński w biznesie i turystyce:** the English view of the course page says (paraphrase) there has been no recruitment since 2022/23 → stays out.
  3. **Polish level and documents:** **UKEN** confirmed (Zarządzenie R.Z.0211.31.2026 of 6 May 2026, § 5 ust. 1: studies "prowadzone w języku polskim" need Polish "nie niższym niż B2", § 5 ust. 2 alternatives incl. a Polish świadectwo dojrzałości; § 4: documents "zalegalizowane lub opatrzone apostille" and sworn translation) → two page lines `uken_lang`, `uken_doc`. **PK:** only an English summary of the 2026/27 resolution (ZNO/NMT results, no CEFR level) and no verbatim Polish text → left out. **UJ:** the admissions page names no Polish level (it links to another page that was not opened) → left out. **URK:** not tried (time box).
  4. **Type E:** none found with a 2026/27 date. UKEN § 9 only points to the 2024 act for Ukrainian citizens (not a scholarship); NAWA "Solidarni z Ukrainą" is from 2022 → no line.
- **Y2:** offer `uken-filologia-ukrainska` (licencjat 3 years, cards `jezyki` + `ukraina`, note-only `requires` like `uken-filologia-germanska`, `status` sourced, source `uken-inf-2026`, `url` = the UKEN programme PDF (6 semesters, cycle from 2025/26: the only course-specific official page that opened), `ukraine` type A). New source `uken-cudzoziemcy-2026`. Page lines through the existing loop, no code change. Radar: LNG (Języki i filologie 11 items, level 4).
- **Y3:** Ukrainian by a Sonnet helper with the glossary; reviewed (one line rephrased: "шкільним документам потрібні…"). `review-ua.md`/`review-en.md` regenerated; `REVIEWED.md` line added.
- **SR:** `syntax.mjs` (47 files), `run.mjs` 42 of 42, `liceum.mjs`, `liceum_ui.py` (79, unchanged), `parent_print.py` (1 page, 3 kids × 3 languages), radar (nothing below level 3). `snapshot.mjs`: 46 hashes changed; checked by script that after removing the new offer all 30 results are identical, and the only declaration change is 8 kids counting one more offer → `--update`. `ui_text.py`: only the version and, for kid 0, the new offer line, count 24 → 25 and the Ukraine box → `--update`; `UI_LANG=ua|en` without errors. Browser: kid 0 on `#/ukraina`, `#/wyniki`, `#/kompas`, `#/rodzic` × pl/ua/en × three looks × 375/1280 px (72 screens): nothing wider than the screen, no script errors, UKEN lines and offer shown.
- **Moved to a later release:** UJ and PK lines on `#/ukraina`, URK, the two UJ programmes (if UJ ever lists them again), the UKEN institute address (then a campus of its own), type E. Idea from N0 still open: mask stop lines and minutes in `ui_text.py`.

**Not in v4.7:** a second card "Ukrainistyka i studia wschodnie" (v3.7 said no for now; revisit only if 2+ new offers are confirmed),
"ukraiński" as a language skill, offers outside Kraków, AGH double diplomas mapped to offers, the smaller schools (AKF, ASP, AMUZ, AST,
Ignatianum, KSM, UAFM) beyond one look in Y1 if time is left, GUS pay (v4.8), UJ thresholds (v4.9), `awf-wf`.
**Open for Szymon (the coder takes the safest reading if no answer by 22:45):** (1) OK to take item 6 while GUS pay and UJ wait?
Safest reading: yes. (2) The 3 Ukrainian open questions are still open: who reads UA and EN once; is the reader also a newcomer with a
Ukrainian certificate (safest: no, route D stays one page); "ukraiński" as a skill for Polish speakers (safest: not tonight). (3) Still
open: GUS XLSX and UJ results files, `awf-wf`, the 12 Dec v5.0 questions.

Sources for this plan: release table, "Ukrainian version" (v3.7 X1 table, X6) and the v5.0 proposal in this file; `ukraina.json` and
`offers.json` read tonight (3 offers tagged `ukraine`, 144 offers); `ui_text.py` dumps at d5df7d9 and ee4a895; `old_sources.py` output.

### v4.8 tasks (Translation check: Polish text left in the UA and EN screens; planned 16 Dec 2026)

**Why this release (planner, 16 Dec 2026, evening).** `appVersion` 4.7.0 (pushed 15 Dec), so v4.7 is done. GUS pay and UJ thresholds are
still blocked: no `*.xlsx` and no UJ results under `kompas/tools/`; no mail about Kompas from Szymon in the last 3 days (only the CI mail
"Kompas old sources" of 15 Dec, the known list) and no comments in the spec doc. Of the v5.0 proposal (not agreed), the "next week" items
left are 2 (UJ, blocked), 9 (Aleks test round, needs Aleks), 5 (native reader, needs a person); 6 had round 2 last night and its rest
needs pages that did not open. The translated versions are Szymon's top priority (24 Nov), and tonight's check found a real gap there:
**Polish text still shows in the Ukrainian and English screens.** So v4.8 = a machine translation check (the part of item 5 that needs
no person). GUS pay → **v4.9**, UJ thresholds → **v4.10** (renumbered, content unchanged). If Szymon writes "stop" or picks another
item before 22:45, the coder follows him.

**Tests tonight (planner).** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (47 files, url allow-list 2), `run.mjs` (42 of 42 cards in
a top 3), `liceum.mjs`, `ui_text.py` (60 screens, Polish unchanged) all pass; `UI_LANG=ua` and `UI_LANG=en` run without errors. Radar:
no field below level 3. (The browser log shows blocked calls to `gc.zgo.at` from the page while testing: the existing counter, no
new network call; not for tonight.)

**What the planner found (dumps `/tmp/ui_texts_{pl,ua,en}.json`, lines equal to the Polish line on the same screen).**
- **Ukrainian:** one leak, **the fit band** ("mocne dopasowanie", 9 times on `wyniki`). `app.js` shows the raw Polish `c.band` from
  `config.json` at 5 places (about lines 924, 999, 1116, 1430, 1549), while `bandText(c)` (line 362, keys `app.psum.band.0–2`, already in
  pl/ua/en: "сильний збіг", "strong fit" …) is used only on `#/rodzic`. The same leak is in English.
- **English:** 121 lines equal to Polish, but almost all are card texts (names, "who you help", day plans, first steps) and offer names,
  which **stay Polish in English by Szymon's rule** (24 Nov). So in English only the band is a real leak on the covered screens.
- **Not checked yet:** `ui_text.py` covers 20 routes; **`ja`, `swiat`, `droga`, `slownik`, `ukraina`, `zrodla`** are not in its
  `ROUTES`, and the newer parts (calendar events in `calendar.json`, the abroad "how to study there" card, the points block for UEK, the
  4.7 Ukraine lines) were written after the last full ua/en look. v4.2–v4.6 have no line in `studia/i18n/REVIEWED.md`.
- Key counts: `ua.json` 812 keys, `pl.json` and `en.json` 811. Check which key is extra (the parity test passes, so probably an allowed
  `key.other` plural form; if not, remove it).

**Size: about 1–1.25 h, light on usage.** One Sonnet translation call (L2), the rest Opus. **Order: L0 → L1 → L2 → SR.** If usage gets
tight: ship L0 + L1 (the band fix and the test) and list the leaks for a later release. Never ship half a task.

**Gate G0 (coder, first 2 minutes).** `git pull --rebase`. If `kompas/tools/*2024*.xlsx` is there → do GUS pay (Plan A in "v4.1 tasks")
as 4.8.0 instead, and renumber this release to v4.9. If Szymon wrote "stop" → nothing, note it here, push.

**Rules for all tasks.** **The Polish app must not change:** `snapshot.mjs` and `ui_text.py` must pass with no `--update` (the band text
in Polish is the same string through `t()`). Cards, offers and university names stay Polish in English; university names stay Polish
in Ukrainian (UK-B); offer names in Ukrainian come from `ua/offers.json` (already 145 entries). New user-facing text only through `t()`
with pl, ua and en strings (UK-G). Ukrainian by Sonnet with `studia/i18n/glossary.json` and the Polish original (UK-H), Opus reviews.
No new facts, so no new sources; no runtime network calls; nothing about the kids.

- [x] **L0 (Opus, 25 min) Leak test.** New file `kompas/tests/i18n_leaks.py` (same server and browser setup as `ui_text.py`; reuse its
  code, do not change `ui_text.py`'s `ROUTES` or snapshot). For kids 0, 7, 21 and all screens of `ui_text.py` **plus** `ja`, `swiat`,
  `droga`, `slownik`, `ukraina`, `zrodla`, `kalendarz`: dump the text in pl, ua and en; report every line ≥ 12 characters that is equal
  in pl and the other language and has a Polish word of 4+ letters. Allow-list (data, not code): in `en`, the names and texts of cards
  and offers (read them from `opportunities.json` and `offers.json`, so the list keeps itself up to date) and university, campus,
  stop and source names; in `ua`, university, campus, stop and source names, and Polish terms the glossary keeps in brackets. Exit 1
  if a leak is left. Check: run it now → it must show the band leak (both languages) and whatever is on the 7 extra screens; write the
  list in this file under "L0 result".
- [x] **L1 (Opus, 10 min) Band fix.** `kompas/studia/app.js`: use `bandText(c)` instead of `c.band` at the 5 places (keep `esc()`); the
  roads label at line ~999 too. No new key. Check: `snapshot.mjs` and `ui_text.py` pass **without** update; `UI_LANG=ua ui_text.py` shows
  "сильний збіг" on `wyniki`; `i18n_leaks.py` no longer lists the band.
- [x] **L2 (Sonnet translation, one call, 20 min; Opus reviews 5 min) Other leaks from L0.** (nothing to translate: L0 found no other leak, so no Sonnet call) At most about 30 strings; the rest stays
  in "L0 result" for a later release. Where the text is hard-coded Polish in `app.js` or `core/*.js`, Opus first moves it to a key in
  `studia/i18n/pl.json` (or `core/i18n/pl.json`) with the same Polish text; then Sonnet writes ua and en (brief: glossary, the Polish
  originals, rules UK-B/E/F, "simple words for a 14–18-year-old"). Where the text comes from data (for example `calendar.json`
  events, the abroad card), use the way that file is already translated (read how the app picks ua/en for it); if there is no way yet,
  **do not build one tonight**, list it. Check: `syntax.mjs` (key parity, placeholders), `i18n_leaks.py` passes or lists only what was
  moved, `python3 kompas/tools/i18n_review.py` (review sheets).
- [x] **SR (Opus, 20 min) Review and release 4.8.0.** Tests: `syntax.mjs`, `run.mjs` (42 of 42), `liceum.mjs`, `liceum_ui.py`,
  `parent_print.py` (1 page), `snapshot.mjs` and `ui_text.py` **unchanged, no update** (only the version may change in `ui_text.py`; if
  it does, diff first and update for the version only), `UI_LANG=ua|en ui_text.py`, `i18n_leaks.py`. Browser: kid 0 on `#/wyniki`,
  `#/kompas`, `#/rodzic`, `#/kalendarz`, `#/ukraina` × ua/en × three looks × 375/1280 px: nothing wider than the screen, no script
  errors, band in the right language. Version 4.8.0 in the four places (search "4.7.0" in `kompas/studia`). `REVIEWED.md`: one line
  "2026-12-16, machine leak check (`tests/i18n_leaks.py`) + Sonnet/Opus, <keys>, written by AI; not yet read by a native speaker".
  Spec doc "Tab 1": short "Kompas Studia v4.8.0" section. Tick the tasks, set the release table row, push to main
  (`git pull --rebase` first).

**L0 result (coder, 16 Dec 2026, 22:46 run).** `python3 kompas/tests/i18n_leaks.py` (kids 0, 7, 21; the 20 `ui_text.py` routes plus
`slownik`, `ukraina`, `zrodla`; every `<details>` block opened, so offer details, the points block and notes are read too). `ja`,
`swiat`, `droga` are chapter names, not routes (`#/ja` opens the start page), so they are covered by the flow screens. Allow-list read
from the data: university, campus, stop and source names, the short names of `shortInst` in `app.js`, glossary `pl` terms; in English also
card and offer texts (and each comma part of them) and "Kraków". Names are compared without spaces and case (the compass drawing splits
names over lines). Before L1: **2 lines, the fit band "mocne dopasowanie" on `wyniki`, in ua and en.** After L1: none. Nothing else to
translate, so L2 had no Sonnet call.
**Moved to a later release:** (1) the band in the **exported file** (`core/export.js`, `core.export.card_head` gets the raw Polish
`c.band`; fix needs the band keys in `core/i18n`, and the Polish export must stay identical); (2) the abroad card and the UEK points
block are not reached by kids 0, 7, 21 (their texts are `t()` keys, so the parity and Polish-letter checks in `syntax.mjs` cover them);
a test kid who picks Germany or an UEK offer would let `i18n_leaks.py` read them too.
**Release 4.8.0 checks:** `syntax.mjs`, `run.mjs` (42 of 42), `liceum.mjs`, `liceum_ui.py` (79 unchanged), `parent_print.py` (1 page),
`snapshot.mjs` (30 kids unchanged) and `ui_text.py` (60 screens unchanged, no update), `UI_LANG=ua|en ui_text.py` ("сильний збіг" on
`wyniki`), `i18n_leaks.py` (no leak), radar (no field below 3). Browser: kid 0 on `wyniki`, `kompas`, `rodzic`, `kalendarz`, `ukraina`
× ua/en × three looks × 375/1280 px (60 screens): nothing wider than the screen, no script errors, no Polish band.

**Not in v4.8:** cards, offers or universities in English (they stay Polish until Szymon asks), a native read (item 5 needs a person),
French, masking stop lines in `ui_text.py` (idea from v4.7 N0, still open), GUS pay (v4.9), UJ thresholds (v4.10), `awf-wf`.
**Open for Szymon (the coder takes the safest reading if no answer by 22:45):** (1) OK to do the translation check while GUS pay and UJ
wait? Safest: yes. (2) Still open from "Ukrainian version": who reads UA and EN once; is the reader also a newcomer with a Ukrainian
certificate (safest: no); "ukraiński" as a skill (safest: not now). (3) Still open: GUS XLSX, UJ results files, `awf-wf`, the 12 Dec
v5.0 questions.

Sources for this plan: release table, "Ukrainian version" and the v5.0 proposal in this file; `app.js` (lines 362, 924, 999, 1116, 1430,
1549), `i18n/{pl,ua,en}.json` (`app.psum.band.*`), `tests/ui_text.py` (`ROUTES`), `i18n/REVIEWED.md`, and the three UI text dumps made
tonight at 9836616.

### v4.9 tasks (was v4.8, v4.7, v4.6, v4.5, v4.4 and v4.2; Major part 3: GUS 2024 pay, item 6 / ST5; re-checked 7 Dec 2026; renumbered 12, 13, 14, 15 and 16 Dec 2026)

**Done 17 Dec 2026 (4.9.0), interactive session with Szymon.** Szymon shared the GUS XLSX as a Google Sheet ("Tablice_Struktura
wynagrodzeń według zawodów za październik 2024"); sheet `tabl.5` read through the Sheets connector. Plan A done in this order:
- [x] **PA1** `kompas/tools/gus_pay_2024.tsv` (code, name, average gross pay, total; every major, sub-major and minor group; 521 has
  no value in the table and is left out). Checks pass: average 8944,79 zł; 221 Lekarze 17440,10; 251 15629,51; 252 13934,67; 261
  15876,14 (now also in `syntax.mjs`). No XLSX in the repo (the sheet is Szymon's copy of the GUS file; the source stays `gus-2024`).
- [x] **PA2** Groups: medycyna 221, dane-medyczne 251, software 251, cyber 252, prawo 261, pielegniarstwo 222, rehabilitacja 229,
  psychologia 263, farmacja 228, inz-biomed 214, sport 342, sluzby 224, energetyka/atom/automatyka 215, obronnosc/logistyka/woda/mechanika
  214, ukraina/ue 242, finanse 241, jezyki/media 264, mowa 235, laboratorium 227, handel 243, projektowanie/architektura 216, edukacja 23
  (all teacher levels). New: media-cyfrowe 216 (graphic and multimedia designers are in 216), morze 211 (oceanograf), lotnictwo 315
  (pilots, air traffic controllers), turystyka 511 (przewodnicy), historia-sztuki 262 (muzealnicy), spoleczenstwo 263, nauka 211,
  sztuka-scena 265, historia 263 (historycy are in 263), zywienie 322, weterynaria 225, geografia 216 (geodeci, urbaniści, GIS).
- [x] **PA3** `pay: { band, group, code, sourceId: "gus-2024" }` for all 42 cards; group = exact Table 5 name; band 1 < 7603,07 zł,
  2 = 7603,07–10286,51 zł, 3 > 10286,51 zł; D7 rule (keep the old band within ±5 % of the line between old and new band) kept handel
  at 2 (10312,73 zł). **Band changes (old cards):** pielegniarstwo 2→3 (11046,62), rehabilitacja 1→2 (10074,97), inz-biomed 2→3,
  obronnosc 2→3, logistyka 2→3, woda 2→3, mechanika 2→3 (all 214: 10918,02), sluzby 2→3 (12295,38), laboratorium 2→3 (11667,41).
  `gus-2024` title shortened; `gus-2020` deleted. Lost hints: the old names "(m.in. fizjoterapeuci)" and "(m.in. psycholodzy)" are gone
  because the group must match Table 5 exactly.
- [x] **PA4** Ukrainian group names (Sonnet, 18 names; Opus review: 224 «екстреної медичної допомоги» as in the v3.6 offers);
  the same group always has the same Ukrainian text. English: nothing (cards stay Polish).
- [x] **PA5** `syntax.mjs`: every card has pay on `gus-2024`, code in Table 5, exact group name, band from the lines (±5 % rule),
  `gus-2020` gone, the 5 control numbers. Exports: 224 changed lines in 30 kids, all "Zarobki orientacyjnie" lines; scores and the
  declaration helper identical with `pay` left out. Screens: only the pay block on `kompas` and `wyniki`. Both snapshots updated for that.
- [x] **SR** All tests (`syntax`, `run` 42 of 42, `liceum`, `snapshot`, `ui_text` pl/ua/en, `liceum_ui`, `parent_print` 1 page,
  `i18n_leaks`), radar unchanged. Browser: kid H (lotnictwo) on `wyniki`, `kompas`, `karty` × pl/ua/en × three looks × 375/1280 px:
  nothing wider than the screen, no script errors. Version 4.9.0, `dataVersion` 2026-12-17.

**Planner, 7 Dec 2026.** State: 4.1.0 pushed 6 Dec; `appVersion` 4.1.0. Tests tonight: `snapshot.mjs` (30 kids unchanged),
`syntax.mjs` (46 data files; "offers without url: 2" = the allow-list), `run.mjs` (42 of 42 cards in a top 3), `liceum.mjs`,
`ui_text.py` (57 screens, Polish unchanged) all pass; radar unchanged (every Studia field at level 3 or 4).
The translation track (v3.1–v3.7) is all done; the next release in the table is **v4.2 (GUS pay)**. Its plan is ready and the right
size: **Plan A in "v4.1 tasks" above, unchanged** (PA1 → PA5, then SR4.2 = SR4.1 with "4.2.0"; in PA5/SR read "4.1.0" as "4.2.0").
No new UI text is needed (UK-G still applies if one turns up).

**Still blocked tonight:** there is no `*.xlsx` under `kompas/tools/`. The planner tried the GUS XLSX link once more through the web
reader (https://publikacje.new.stat.gov.pl/en/file/198244/download?token=E0qARKYz): HTTP 200, but the body comes back only as
"[binary data]" and no file is saved, so a night run **cannot** get Table 5 by itself. v4.3 (UJ thresholds) is blocked the same way
(needs the UJ results saved in `kompas/tools/`). The weekend proposal items 4–10 still wait for Szymon's yes. So tonight:

**Gate G0 (coder, first 2 minutes).** `git pull --rebase`; look for `kompas/tools/*2024*.xlsx`.
- **File there → v4.2 = Plan A** (about 1–1.5 h). Release 4.2.0.
- **File not there → fix release 4.1.1 (below, about 40 min).** Do not renumber v4.2/v4.3 (a fix inside v4.1 only raises the last
  number). Do not try to fetch the XLSX again.
- If Szymon wrote "stop" in this file or the spec doc: no release, note it here, push only BACKLOG.md.

#### Fix 4.1.1: clean-up of the v4.1 notes (only if no XLSX; about 40 min, light on usage)

All Data, Sonnet for the checks (one call), Opus reviews. Every change needs a source opened tonight (official page, https). University
names stay Polish in every language (UK-B). No new UI text, no new network calls at runtime, nothing about the kids.

- [x] **F1 (Sonnet, 15 min) AKF name.** AWF Kraków is now Akademia Kultury Fizycznej (source `akf-zasady-2026` already in `sources.json`,
  title "AKF (dawniej AWF) Kraków: Uchwała 22/VI/2025 …"; also open https://akf.krakow.pl). Set `institution` to
  "Akademia Kultury Fizycznej (dawniej AWF)" on the 3 offers that still say "AWF Kraków" (`awf-fizjoterapia`, `awf-wf`, `awf-sport`;
  check with `grep -n '"AWF Kraków"' kompas/studia/data/db/pl/krakow/offers.json`). Keep ids and the `awf` campus id. If the Ukrainian
  or English files hold a copy of the institution name, keep it Polish (UK-B) and the same. File: `studia/data/db/pl/krakow/offers.json`.
- [x] **F2 (Sonnet, same call, 15 min) The two allow-listed offers.** `awf-wf`: on akf.krakow.pl, does a plain "Wychowanie fizyczne"
  I stopień run in 2026/27 or 2027/28? `zse1-administracja`: on zse1.edu.pl (or the Kraków school offer page), does Szkoła Policealna
  nr 2 still run "Technik administracji"? For each: **page found → add `url`** and remove it from the allow-list in `syntax.mjs`;
  **clearly gone → set `"status": "check"`** (the field other offers already use) and write the finding here (no new field). If `snapshot.mjs` moves
  because of it, undo the status and only write the finding here. **Do not delete offers** (that
  changes the 30 kids). Unclear → leave as is and note it.
- [x] **F3 (Opus, 10 min) Review and release 4.1.1.** Open 2 of the sources yourself. Tests: `snapshot.mjs` must stay unchanged (names
  and urls are not scored; if the export holds the institution name, check the diff shows only the name, then update and say so),
  `syntax.mjs`, `run.mjs`, `liceum.mjs`, `ui_text.py` (diff first: only "AWF Kraków" → "Akademia Kultury Fizycznej (dawniej AWF)"
  and any new "strona kierunku ↗" link may change; then `--update`), `UI_LANG=en … ui_text.py`, `parent_print.py` (1 page), radar.
  Version 4.1.1 in the four places (search "4.1.0" in `kompas/studia`). Release table row v4.1: add "fix 4.1.1 (AKF name, 2 offers
  checked)". Short note in the spec doc. Push to main.

**DONE 7 Dec 2026 (4.1.1, night run, fix).** Gate G0: no `*.xlsx` under `kompas/tools/`, so no v4.2; no "stop" and no answer from Szymon found.
- F1: `institution` → "Akademia Kultury Fizycznej (dawniej AWF)" on `awf-fizjoterapia`, `awf-wf`, `awf-sport`; also the campus `awf`
  name (shown on the map and in travel lines) and `awf-turystyka`, which still said "Akademia Wychowania Fizycznego, Wydział Turystyki
  i Rekreacji" (now "Akademia Kultury Fizycznej (dawniej AWF), Wydział …", like its sister offers). Source: `akf-zasady-2026` (AKF's own
  Senate resolution 22/VI/2025, opened tonight). ids and the `awf` campus id unchanged. No copy of these names in `studia/i18n/ua|en`
  (names stay Polish, UK-B). Not done: akf.krakow.pl itself (and its "Zmiana nazwy Uczelni" page) blocks the web reader (robots.txt);
  a search on that domain shows the full name "Akademia Kultury Fizycznej im. Bronisława Czecha w Krakowie".
- F2 `awf-wf`: **plain "Wychowanie fizyczne" I stopień is not in the 2026/2027 offer.** AKF's IRK list
  (https://irk.akf.krakow.pl/pl/offer/R2026/registration/, opened tonight) has "Wychowanie Fizyczne" only as jednolite magisterskie and
  II stopnia (stacjonarne, zaoczne); I stopień only "WF w Służbach Mundurowych", "Sport w szkolnym WF", "Trener Zdrowia i Sprawności
  Fizycznej" and others. The Senate resolution (`akf-zasady-2026`) agrees. Setting `"status": "check"` **moved the snapshot** (the
  offer is then handled differently in the results and the declaration helper for many kids), so per the plan it was undone; the offer
  stays as it was and on the url allow-list. **Decision for Szymon:** replace `awf-wf` by the 5-year "Wychowanie fizyczne" jednolite
  magisterskie (url on IRK), or remove it (both change the 30 kids, so they need a planned task). An old esr.akf.krakow.pl page
  "405-wf-studia-licencjackie-i-stopnia" shows in search but did not open (robots.txt).
- F2 `zse1-administracja`: **unclear, left as is.** The city BIP page "Struktura organizacyjna Zespołu Szkół Ekonomicznych nr 1"
  (https://www.bip.krakow.pl/?id=5238, no date) still lists "Szkoła Policealna nr 2: technik administracji"; the school's own offer page
  (https://zse1.edu.pl/dla-kantydatow/oferta-edukacyjna/, changed 31 Jan 2026) lists only four technikum courses. Not opened: the
  "Planowane oddziały" page and the recruitment PDF. Stays on the allow-list.
- F3: snapshot checked by diffing the full old and new outputs: with the names made equal, all 30 kids give exactly the old output
  (result, declaration helper and export); then `snapshot.mjs --update`. `syntax.mjs`, `run.mjs` (42 of 42), `liceum.mjs`,
  `ui_text.py` (57 screens, Polish unchanged: the three UI-test kids do not show AWF), `UI_LANG=en|ua ui_text.py`, `parent_print.py`
  (1 page), `liceum_ui.py` (unchanged), radar unchanged. Click-through with kid AC (sport) on `#/wyniki`, `#/kompas`, `#/rodzic`,
  pl/ua/en × 3 looks × 375/1280 px: new name everywhere, no "AWF Kraków" left, nothing wider than the screen, no console errors except
  the GoatCounter call blocked by the sandbox. `appVersion` 4.1.1, `dataVersion` 2026-12-07.

**Not tonight:** the pay (v4.2) and UJ thresholds (v4.3) without the files; anything from the weekend proposal; any Liceum work.
**Safest readings used (Szymon can change them before 22:45):** without the XLSX the coder does the 4.1.1 clean-up, not a new
version; offers are never deleted, only marked; university names stay Polish in ua and en.

Sources for this plan's checks: https://publikacje.new.stat.gov.pl/en/publications-portal/structure-wages-and-salaries-occupations-october-2024 ;
https://akf.krakow.pl ; the v4.1 "DONE" notes above.

#### Re-check 8 Dec 2026 (planner): v4.2 still waiting, no new release planned

**State.** `appVersion` 4.1.1 (pushed 7 Dec). Tests tonight all pass: `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (46 data files;
"offers without url: 2" = `awf-wf`, `zse1-administracja`), `run.mjs` (42 of 42 cards in a top 3), `liceum.mjs`, `ui_text.py`
(57 screens, Polish unchanged); radar unchanged (every Studia field at level 3 or 4). No `*.xlsx` and no UJ results under
`kompas/tools/`. No "stop", no comment and no answer from Szymon in the spec doc or in this file. The weekend proposal (5 Dec) is still
not agreed.

**Why no new plan.** The next release in the table is v4.2 (GUS pay). Its plan is ready and the right size (Plan A in "v4.1 tasks",
read "4.1.0" as "4.2.0"), but it is blocked by the missing GUS XLSX. v4.3 (UJ thresholds) is blocked the same way. Fix 4.1.1 is done.
By the release rules the planner does not plan past a release that is not pushed. The planner did not try the GUS link again (two
earlier tries gave only "[binary data]").

**Gate G0 for the 22:45 coder (8 Dec).** `git pull --rebase` first.
1. **`kompas/tools/*2024*.xlsx` there → v4.2 = Plan A** (PA1 → PA5, then SR4.2 = SR4.1 with "4.2.0"). About 1–1.5 h.
2. **No XLSX, but Szymon wrote his `awf-wf` decision** (in this file, the spec doc, or a comment: "replace" or "remove") →
   **fix 4.1.2 below** (about 30 min).
3. **Neither → no release tonight.** Do not redo 4.1.1, do not fetch the XLSX, do not start anything from the weekend proposal.
   Add one line "8 Dec: nothing to do (no XLSX, no decision)" under this section and push only BACKLOG.md.
- Szymon wrote "stop" → no release, note it here, push only BACKLOG.md.

**8 Dec: nothing to do (no XLSX, no decision).** 22:45 coder: no `*.xlsx` under `kompas/tools/`; no `awf-wf` answer and no "stop" in this file, the spec doc (text and comments) or memory. No release; 4.1.1 stays live.

#### Re-check 9 Dec 2026 (planner): v4.2 still waiting, no new release planned

**State.** `appVersion` 4.1.3: 4.1.2 and 4.1.3 (painted start page, emblem) were made today with Szymon, outside the night runs.
Passing: `snapshot.mjs` (30 kids unchanged), `syntax.mjs` ("offers without url: 2" = the allow-list), `run.mjs` (42 of 42 cards in a
top 3), `liceum.mjs`; radar unchanged. **Not passing: `ui_text.py`**, on `0/start`, `7/start`, `21/start`. Cause checked by comparing
with the 8 Dec commit (6f4f768): the only change is one "N" gone from the start page. It was the letter on the line-drawn compass,
which the painted hero now covers in the calm theme. So it comes from the wanted art change; only the saved snapshot is old.
No `*.xlsx` and no UJ results in the repo; nothing about `awf-wf` in the spec doc, no open comments there, nothing in memory.
R04 illustrations wait for Szymon's go (`studia/art/TASK_FOR_GEMINI.md`): not for the night run.

**For the 22:45 coder (9 Dec).** `git pull --rebase`, then:
- [x] **N1 (Opus, 5 min, always) Refresh the old Polish UI snapshot.** File: `kompas/tests/snapshots/pl-ui.json` only. Run
  `python3 kompas/tests/ui_text.py`; it must name only the three `start` screens. Then compare the start text with 6f4f768 (a git
  worktree, as above): only the "N" line (and the version number) may differ → `ui_text.py --update`, run again, commit. Anything else
  differs → do not update, write it here. Test file only: no version change, no spec note.
- **Gate:** (1) `kompas/tools/*2024*.xlsx` there → v4.2 = Plan A, 4.2.0. (2) Szymon wrote "replace" or "remove" for `awf-wf` →
  the fix below, **now numbered 4.1.4** (its "4.1.2" reads 4.1.4, its "search 4.1.1" reads 4.1.3, `dataVersion` = today).
  (3) Neither → only N1, plus one line here. "stop" from Szymon → nothing.

The four questions for Szymon at the end of this section are all still open.

**9 Dec: no release (no XLSX, no decision).** 22:45 coder: N1 done. Compared with 6f4f768, only the "N" line on the three `start` screens
and the version number differ, so `pl-ui.json` was updated and `ui_text.py` passes again. The other tests pass too (`snapshot.mjs`,
`syntax.mjs`, `run.mjs`, `liceum.mjs`, `liceum_ui.py`, `parent_print.py`). No `*.xlsx` in the repo; no `awf-wf` answer in this file,
the spec doc (text and comments of the main tab) or memory; past chats could not be searched from this run. 4.1.3 stays live.

#### Fix 4.1.2: `awf-wf` per Szymon's decision (only if gate 2; about 30 min, light on usage)

Background: F2 of 4.1.1 found that plain "Wychowanie fizyczne" I stopień (licencjat, 3 years) is not in AKF's 2026/2027 offer; only the
5-year jednolite magisterskie and II stopnia run (https://irk.akf.krakow.pl/pl/offer/R2026/registration/; Senate resolution
`akf-zasady-2026`). Both options change the 30 kids, so the snapshot update is expected and must be explained.

- [ ] **G1 (Opus, 15 min) Data.** File `kompas/studia/data/db/pl/krakow/offers.json`.
  - **"replace"**: keep id `awf-wf` (saved files and stars keep working). Set `level` to the value other 5-year offers use (check
    e.g. `uafm-lekarski` or a UJ jednolite magisterskie offer), `durationYears` 5, `url` = the AKF IRK page of the 5-year course
    (open it tonight; if it does not open, use the IRK list above and say so), `sourceId` `akf-zasady-2026`; check `requires` against
    the AKF rules (keep it if the rules say the same three subjects; else fix it with the rule's own words). `next`: shorten to what
    the 5-year course gives ("nauczyciel WF, trener, instruktor"). Remove `awf-wf` from the url allow-list in `syntax.mjs`.
    Update the Ukrainian text of this offer in `studia/i18n/ua/offers.json` (name stays the same meaning; `next` and level words via
    the glossary; Opus writes it, it is 1–2 lines, no Sonnet call needed). English: nothing (offers stay Polish).
  - **"remove"**: delete the offer, its entry in `studia/i18n/ua/offers.json`, the allow-list line in `syntax.mjs`, and any mention in
    `tools/coverage_radar.py` (check the `sport` card still has at least one Kraków offer: `awf-sport`, `awf-fizjoterapia`). A saved
    file with a star on `awf-wf` must still load: the app lists unknown ids, never drops them silently (check with one test file).
- [ ] **G2 (Opus, 15 min) Tests, review and release 4.1.2.** `syntax.mjs`, `run.mjs` (still 42 of 42), `liceum.mjs`, radar (Sport
  must stay at level 3 or more). `snapshot.mjs`: diff old and new output first; only kids who had `awf-wf` in results, the declaration
  helper or the export may change, and only on that offer; list them in the commit, then `--update`. `ui_text.py`: diff first (only the
  AWF offer lines may change), then `--update`; `UI_LANG=en|ua ui_text.py`, `parent_print.py` (1 page). Version 4.1.2 in the four
  places (search "4.1.1" in `kompas/studia`), `dataVersion` 2026-12-08. Release table row v4.1: add "fix 4.1.2 (awf-wf <replaced|removed>)".
  Short note in the spec doc. Push to main.

**Questions for Szymon (open):** (1) put the GUS XLSX in `kompas/tools/` (Table 5, from
https://publikacje.new.stat.gov.pl/en/publications-portal/structure-wages-and-salaries-occupations-october-2024) to unblock v4.2;
(2) save the official UJ 2026 results in `kompas/tools/` for v4.3; (3) `awf-wf`: "replace" (5-year course) or "remove";
(4) yes or no on the weekend proposal of 5 Dec (items 4–10), so planners have unblocked work.
**Safest reading if no answer:** no release tonight; offers are not changed without his decision.

Sources for this re-check: https://irk.akf.krakow.pl/pl/offer/R2026/registration/ (as read by the 4.1.1 run on 7 Dec);
the GUS publication page above; the v4.1 and 4.1.1 "DONE" notes above.

### v4.10 tasks (Translation check 2: the saved file in UA and EN; planned 17 Dec 2026)

**Why this release (planner, 17 Dec 2026, evening).** `appVersion` 4.9.0 (pushed 17 Dec, 08:39), so v4.9 is done. The next row in the
table, UJ thresholds, is still blocked: no UJ results under `kompas/tools/`; a web search tonight finds only otouczelnie and
opinieouczelniach (not official, rule 3); no mail about Kompas in the last 2 days, no comments in the spec doc. Of the v5.0 proposal
(not agreed) the "next week" items left need a person (5 native reader, 9 Aleks test) or pages that did not open (2, rest of 6).
The translated versions are Szymon's top priority (24 Nov), and v4.8 left a known gap: **the saved file**. `core/export.js` line 46
puts the raw Polish `c.band` into the card heading, and no test ever builds the file in `ua` or `en` (`tests/_i18n.mjs` loads `pl` and
`ua` only, not `en`; `i18n_leaks.py` builds the file in Polish only, to load it). So v4.10 = the file a Ukrainian or English kid
saves. UJ thresholds → **v4.11** (renumbered, content unchanged). If Szymon writes "stop" or picks another item before 22:45, the
coder follows him.

**Tests tonight (planner, at e3e6b0e).** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (12 scripts, 47 data files, url allow-list 2),
`run.mjs` (42 of 42 cards in a top 3), `liceum.mjs`, `ui_text.py` (60 screens, Polish unchanged) all pass. Radar: no field below level 3.
(Blocked calls to `gc.zgo.at` while testing: the existing counter, no new network call.)

**Size: about 1–1.25 h, light on usage.** At most one Sonnet translation call (E2), the rest Opus. **Order: E0 → E1 → E2 → E3 → SR.**
If usage gets tight: ship E0 + E1 (test and band fix) and list the rest under "E0 result" for a later release. Never ship half a task.
E3 is optional: skip it first.

**Gate G0 (coder, first 2 minutes).** `git pull --rebase`. If UJ results files are in `kompas/tools/` → still do this release (it is
planned and small) and leave UJ for v4.11. If Szymon wrote "stop" → nothing, note it here, push.

**Rules for all tasks.** **The Polish app and the Polish file must not change:** `snapshot.mjs` and `ui_text.py` pass with no
`--update`. The marker line `<!-- dane do ponownego wczytania -->` and the JSON block stay exactly as they are in every language
(`parseSaved` looks for them), so a file saved in `ua` or `en` loads in any language. Cards, offers and university names stay Polish in
English; university names stay Polish in Ukrainian (UK-B); offer names in Ukrainian come from `ua/offers.json`. New user-facing text only
through `t()` with pl, ua and en strings (UK-G). Ukrainian by Sonnet with `studia/i18n/glossary.json` and the Polish original (UK-H),
Opus reviews. No new facts, so no new sources; no runtime network calls; nothing about the kids (test kids only).

- [x] **E0 (Opus, 25 min) Export leak test.** New file `kompas/tests/i18n_export.mjs`. First add `en` to `tests/_i18n.mjs` (one
  `loadDict('en', …)` line; check that `snapshot.mjs` still passes). For all 30 test kids (`studia/data/personas.json`) build the file
  with `buildMarkdown` in `pl`, `ua` and `en` (`setLang`; in `ua`, apply the Ukrainian data the same way the app does: read how `app.js`
  loads `studia/i18n/ua/*.json` and do the same, or the test will flag card texts that the app does translate). Report every line of
  12+ characters that is equal to a line of the Polish file and holds a Polish word of 4+ letters. Allow-list read from the data (as in
  `i18n_leaks.py`, reuse its word rule and allow-list idea): in `en`, card and offer texts; in both, university, campus, stop and source
  names, glossary `pl` terms, the marker line and everything after it (the JSON). Also a round-trip check: `parseSaved(file in ua|en)`
  gives back the same answers as the kid's `answers`. Exit 1 on a leak or a failed round-trip. Check: run it now → it must show the
  band line ("### …: … – mocne dopasowanie") in both languages; write every leak under "E0 result" below.
- [x] **E1 (Opus, 10 min) Band in the file.** `core/export.js` line 46: give `card_head` the translated band. Keep `core` free of Studia
  keys: add `core.band.0`, `core.band.1`, `core.band.2` to `core/i18n/{pl,ua,en}.json` with the same texts as `app.psum.band.0–2`
  (pl = the exact labels in `config.json`: "mocne dopasowanie", "dobre dopasowanie", "warte sprawdzenia"); find the index with
  `data.config.bands.findIndex(b => b.label === c.band)`, fall back to `c.band` if not found. Check: `snapshot.mjs` unchanged without
  update; `i18n_export.mjs` no longer lists the band; `syntax.mjs` (key parity) passes.
- [x] **E2 (Sonnet translation, one call, 20 min; Opus reviews 5 min) Other leaks from E0.** At most about 30 strings; the rest stays
  in "E0 result" for a later release. Hard-coded Polish in `core/export.js` → Opus first moves it to a `core.export.*` key with the same
  Polish text; then Sonnet writes ua and en (brief: glossary, the Polish originals, rules UK-B/E/F, "simple words for a 14–18-year-old").
  Text that comes from data with no ua/en way yet: **do not build one tonight**, list it. If E0 found only the band: no Sonnet call.
  Check: `syntax.mjs`, `i18n_export.mjs` passes, `python3 kompas/tools/i18n_review.py` (review sheets).
- [x] **E3 (Opus, 15 min, optional) One more kid for `i18n_leaks.py`.** v4.8 noted that the abroad card and the UEK points block are not
  reached by kids 0, 7, 21. Do **not** add a persona (it would change the snapshot): inside `i18n_leaks.py` build one extra test file
  from kid 0's answers with Germany picked as a place and one UEK offer starred (read the answer field names from `app.js`), and add it
  to the kids the test loads. Check: the test still passes, and its screen dump shows the abroad card and the UEK points block in ua/en.
  Leaks found → list them under "E0 result" (no fix tonight unless they are ≤ 5 strings and fit E2).
- [x] **SR (Opus, 20 min) Review and release 4.10.0.** Tests: `syntax.mjs`, `run.mjs` (42 of 42), `liceum.mjs`, `liceum_ui.py`,
  `parent_print.py` (1 page), `snapshot.mjs` and `ui_text.py` **unchanged, no update** (only the version may change in `ui_text.py`; if it
  does, diff first and update for the version only), `UI_LANG=ua|en ui_text.py`, `i18n_leaks.py`, `i18n_export.mjs`. Browser: kid 0 in
  ua and en: save the file, load it back, the same screens come back; `#/wyniki` and `#/rodzic` × three looks × 375/1280 px: nothing wider
  than the screen, no script errors. Version 4.10.0 in the four places (search "4.9.0" in `kompas/studia`). `REVIEWED.md`: one line
  "2026-12-17, machine leak check of the saved file (`tests/i18n_export.mjs`) + Sonnet/Opus, <keys>, written by AI; not yet read by a
  native speaker". Spec doc "Tab 1": short "Kompas Studia v4.10.0" section. Tick the tasks, set the release table row, push to main
  (`git pull --rebase` first).

**E0 result (coder, 17 Dec 2026, 22:50). DONE as 4.10.0.** No answer from Szymon, so the safest reading (yes, do it); no UJ files.
- `tests/i18n_export.mjs` builds the file for all 30 kids in pl, ua, en with the same data overlays as the app. It checks whole lines
  and parts of lines (split at ` – `, `: `, `; `, ` · `), skips links, and also finds short pieces: a part equal to a Polish dictionary
  text that has another text in ua/en, and Polish month names in dates. Allowed: what the kid typed, names, glossary terms, and in en
  card and offer texts. Round trip: `parseSaved` of the ua and en file gives back the same answers (all 30 kids). `_i18n.mjs` now loads `en`.
- Leaks found (all fixed tonight): (1) the band in every card heading (`mocne/dobre dopasowanie`, ua 30 kids, en 30 kids) → `core.band.0–2`;
  (2) the resilience level in "Odporność na scenariusze" (`wysoka/średnia/niska`, all kids) → `core.need.*` and `needText()` in
  `core/export.js`; (3) the declaration date `7 lutego 2027` from `config.json` in the plan step and the declaration note → `core.deadline.declaration`
  through a new `tData(key, plText)` in `core/i18n.js` (uses the translation only while the Polish key still equals the data, so a changed
  date never shows a stale translation). (2) and (3) also leaked on screens (card detail, side panel, matura screen, declaration helper,
  parent page, plan); the same keys now fix those too. No other Polish line in the file. No Sonnet call: the 7 new keys copy texts that
  already exist (`app.psum.band.*`, `story.need.*`, `app.date.declaration`).
- E3: the extra file is built from kid **B** (index 1) + Germany as a home place + star on `uek-finanse` + expected %, because kid 0 sees
  no German offer. `i18n_leaks.py` now runs 23 screens × 4 files: no leak; Augsburg offers and the UEK points block show in ua and en.
- Review: all tests pass (Polish snapshot and `ui_text.py` unchanged, no update); browser: kid 0 saved in ua and en, loaded back in a
  Polish page → language kept, same results; `#/wyniki`, `#/rodzic`, `#/karty` × 3 looks × 375/1280 px × pl/ua/en: nothing wider than
  the screen, no script errors. Radar: no field below level 3.
- Known, not changed: the test still trusts that card names, offer names and GUS groups stay Polish in English (rule); typed answers
  stay as the kid wrote them.

**Not in v4.10:** cards, offers or universities in English (they stay Polish until Szymon asks), a native read (item 5 needs a person),
French, UJ thresholds (v4.11), `awf-wf`, Liceum's file (Liceum has its own roadmap).
**Open for Szymon (the coder takes the safest reading if no answer by 22:45):** (1) OK to do the saved-file check while UJ waits?
Safest: yes. (2) Still open from "Ukrainian version": who reads UA and EN once; is the reader also a newcomer with a Ukrainian
certificate (safest: no); "ukraiński" as a skill (safest: not now). (3) Still open: UJ results files in `kompas/tools/` (or a Google
Sheet copy, as for GUS), `awf-wf`, the 12 Dec v5.0 questions.

Sources for this plan: release table, "Ukrainian version", the v4.8 "Moved to a later release" note and the v5.0 proposal in this file;
`core/export.js` (lines 46, 158–175), `tests/_i18n.mjs`, `tests/i18n_leaks.py` (lines 60–75), `studia/app.js` (line 362 `bandText`),
`studia/i18n/{pl,ua,en}.json` (`app.psum.band.*`), `studia/data/config.json` (`bands`), all at e3e6b0e.

### Dropped: calendar round 2 + open day in "Mój plan" (planned 18 Dec 2026, 21:50; dropped by Szymon at 22:00, kept only as notes)

> **Dropped, not a release.** Szymon asked for cities, usability and graphics instead. C3 (double back arrow) and the past-date idea
> go into the usability audit list U-A (v4.13). C1 (calendar re-check) and K3 may come back in v4.17 if Szymon wants them.

**Why this release (planner, 18 Dec 2026, evening).** `appVersion` 4.10.0 (pushed 17 Dec, 22:56), so v4.10 is done. The next row in the
table, UJ thresholds, is still blocked: no UJ results under `kompas/tools/`; a web search tonight finds only otouczelnie and
opinieouczelniach (not official, rule 3); no mail about Kompas in the last 2 days; no comments in the spec doc. The translation track
(Szymon's top priority) has no machine work left that is allowed without him: `i18n_leaks.py` (23 screens × 4 files) and
`i18n_export.mjs` (30 kids, ua/en) pass, all 145 offers have a `ua` text, a native read needs a person (item 5), and cards and offers in
English wait until Szymon asks. Of the v5.0 proposal (not agreed) the only open item that needs no file and no person is the rest of
**item 4 (calendar)**: 9 of 16 entries in `calendar.json` are still `nieogloszone` (set 12 Dec), and universities usually publish
open days 2027 in December–January. K3 (open day in "Mój plan") was cut from v4.4 and fits with it. Plus one small bug seen in v4.4.
So **v4.11 = calendar round 2**; UJ thresholds → **v4.12** (renumbered, content unchanged). If Szymon writes "stop" or picks another
item before 22:45, the coder follows him.

**Tests tonight (planner, at c882df6).** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (12 scripts, 47 data files, url allow-list 2),
`run.mjs` (42 of 42 cards in a top 3), `liceum.mjs`, `ui_text.py` (60 screens, Polish unchanged) all pass. Radar: no field below level 3.
(Blocked calls to `gc.zgo.at` while testing: the existing counter, no new network call.)

**Size: about 1–1.25 h, light on usage.** One Sonnet research call (C1); no Sonnet translation call is needed (C2 and C3 add no new
words: dates are formatted by `Intl`, and the one new key copies existing texts). **Order: C0 → C3 → C2 → C1 → SR.** (C3 and C2 are
sure wins and need no web; C1 depends on what is published.) If usage gets tight: ship C3 + C2 and write "C1 not done" in the notes.
Never ship half a task.

**Gate C0 (coder, first 2 minutes).** `git pull --rebase`. If UJ results files are in `kompas/tools/` → still do this release (it is
planned and small) and leave UJ for v4.12. If Szymon wrote "stop" → nothing, note it here, push.

**Rules for all tasks.** Every date only from the university's own page (or CKE), opened tonight, as a source in
`studia/data/sources.json` with `asOf` 2026-12; otouczelnie, opinieouczelniach and news sites only to *find* the official page. Never a
guessed date, never a 2026 date copied to 2027. Still not published → the entry stays `nieogloszone` (no change). New user-facing text
only through `t()` with pl, ua and en (UK-G); names of universities stay Polish in every language (UK-B). No runtime network calls (the
calendar stays a static file). Scoring weights untouched (rule 4). Nothing about the kids (test kids only). Liceum is not touched;
`liceum.mjs` and `liceum_ui.py` must pass (they share `core/`).

- [ ] **C3 (Opus, 10 min) Double back arrow.** On `#/slownik`, `#/ukraina`, `#/zrodla` the back button reads "← ← Wróć": the CSS adds
  an arrow to every `.nav .btn.ghost` (`studia/style.css` line 486) and the text `gloss.back` already starts with "← ". Fix: new key
  `gloss.back_nav` in `studia/i18n/{pl,ua,en}.json` = `gloss.back` without "← " (pl "Wróć", ua "Назад", en "Back": copies of existing
  words, no Sonnet), used at `studia/app.js` lines 289, 303, 356 (the three `.nav` places). Line 345 (`#/kalendarz`, inside `.actions`,
  no CSS arrow) keeps `gloss.back`. Check: `syntax.mjs` (key parity); `ui_text.py` shows a change only on those 3 screens (the button
  text) → diff first, then `--update`; UA and EN runs of `ui_text.py` the same; in the browser one arrow on each of the 3 screens and on
  `#/kalendarz`. Files: `studia/app.js`, `studia/i18n/{pl,ua,en}.json`, `tests/ui_text` snapshot. Commit: "Kompas Studia v4.11 C3: one back arrow".
- [ ] **C2 (Opus, 30 min) K3: open-day date in "Mój plan" and the saved file.** Today the `dni` step (`core/scoring.js` lines 345–347)
  says only "dzień otwarty / do wiosny" text. New:
  - `planItems(focus, data)`: if `data.calendar` (default `[]`, so Liceum and old callers do not break) has an entry with
    `kind: "dzien-otwarty"`, a `date` (or `dateFrom`), and the same institution as the focus offer (match the campus prefix: `campus
    .split('-')[0]` of the calendar entry equals that of `f.campus`, the same rule as `calInst` in `studia/app.js` line 308), then the
    `dni` item gets `when` = that date formatted in the UI language and `date` = the ISO date. Text stays the same. No match → as today.
  - Move the date formatter to core: `LOCALE` map and a `fmtDay(iso)` in `core/i18n.js` (pl-PL, uk-UA, en-GB; `uk-UA` is only the
    browser tag, the app language stays `ua`); `calDate` in `app.js` uses it. No new strings.
  - `core` keeps no clock (the snapshot must not depend on today). In `studia/app.js` (lines 399 and 1513), if `it.date` is before
    today, show the old `when` text instead (`t('core.plan.open_day_when')`). The saved file keeps the date.
  - `studia/app.js`: pass `calendar` into `data` (`data.calendar = calendar` after line 38) so `planItems` and `buildMarkdown` see it.
  - Tests: add `calendar: j('../studia/data/calendar.json').entries` to the data in `tests/snapshot.mjs` and in `tests/i18n_export.mjs`
    (and `_i18n.mjs` if it builds its own data). **Before** `--update`: dump the Polish file of all 30 kids before and after (small
    script in the scratchpad, not committed) and check that only the `dni` line of "Mój plan" changes, and only for kids whose first
    choice is at UJ (today the only dated open day; more if C1 adds dates). List those kids in the commit message. Then
    `snapshot.mjs --update`. `i18n_export.mjs` must still pass (the date is Intl-formatted, so no Polish month in ua/en: its month-name
    check will catch a mistake). Commit: "Kompas Studia v4.11 C2 (K3): open-day date in Mój plan".
- [ ] **C1 (Sonnet research, 30 min; Opus checks every new date against the page, 10 min) The 9 open entries.** File:
  `studia/data/calendar.json`, `studia/data/sources.json`, `dataVersion` in `studia/data/config.json` (only if something changed).
  Give the Sonnet helper: the entry format of v4.4 (`id`, `kind`, `date` or `dateFrom`/`dateTo`, `campus`, `sourceId`, `status`), the
  list below, and the rule "no date without an official page opened tonight; find pages through a web search, direct links are often
  refused".
  1. Open days 2027 (`dzien-otwarty`): AGH (`agh-dzien-otwarty-2027`), UEK, PK, UKEN. Hint: otouczelnie has a page "Drzwi otwarte na
     uczelniach 2027" (https://www.otouczelnie.pl/artykul/291/Drzwi-otwarte-na-uczelniach-2027) and a news item "UKEN w Krakowie zaprasza
     na Dzień Otwarty" (https://www.otouczelnie.pl/news/2772/UKEN-w-Krakowie-zaprasza-na-Dzien-Otwarty): use them only to find the
     university's own page and check the year is 2027.
  2. Recruitment 2027/28 (`rekrutacja`, first-cycle period or IRK sign-up window, say which in the source title): UJ and UJ CM (one
     resolution, UJ said "at the beginning of 2027"), UEK (v4.4 "to check by hand": first-cycle PDF, attachment 8808 on
     bip.uek.krakow.pl), PK (v4.4 "to check by hand": Uchwała nr 83 of 25 Nov 2026).
  3. A found date → replace the `nieogloszone` entry (keep its `id`), new source with the page `url`, `asOf` 2026-12; keep the old
     source if still used (`syntax.mjs` fails on an unused source; remove it if not used). Open days with several days → `dateFrom`/`dateTo`.
  4. Not found → no change; write one line per entry under "C1 result" (what was opened, what it said).
  Check: `syntax.mjs` (calendar check, every source used), `#/kalendarz` with kid 0 and kid 7 in pl/ua/en (dates in each language,
  new items in the timeline, not in "not announced"), `#/rodzic` "Najbliższe terminy" still one A4 page (`parent_print.py`). If C1 adds
  a dated open day for AGH/UEK/PK/UKEN, rerun the C2 dump: only `dni` lines may change, then `snapshot.mjs --update` again.
  Commit: "Kompas Studia v4.11 C1: calendar 2027, round 2".
- [ ] **SR (Opus, 20 min) Review and release 4.11.0.** Tests: `syntax.mjs`, `run.mjs` (42 of 42), `liceum.mjs`, `liceum_ui.py`,
  `parent_print.py` (1 page), `snapshot.mjs` (only the C2/C1 change, already updated), `ui_text.py` (only C3 buttons, the `dni` line on
  the plan screens if `ui_text` shows them, `#/kalendarz` if C1 added dates, and the version; diff first, then `--update`),
  `UI_LANG=ua|en ui_text.py`, `i18n_leaks.py`, `i18n_export.mjs`, radar. Browser: kid 0 (and one kid whose first choice is UJ) in
  pl/ua/en: "Mój plan" shows the date; `#/kalendarz`, `#/slownik`, `#/rodzic` × three looks × 375/1280 px: nothing wider than the screen,
  no script errors. Version 4.11.0 in the four places (search "4.10.0" in `kompas/studia`). Spec doc "Tab 1": short "Kompas Studia
  v4.11.0" section. Tick the tasks, set the release table row, push to main (`git pull --rebase` first).

**Not in v4.11:** UJ thresholds (v4.12, needs the UJ results files), cards/offers/universities in English, a native read, other
universities (AKF, URK, UR), reminders (would need a network call), Liceum open days (Liceum's roadmap), `awf-wf`.
**Open for Szymon (the coder takes the safest reading if no answer by 22:45):** (1) OK to do calendar round 2 + K3 while UJ waits?
Safest: yes. (2) Still open from "Ukrainian version": who reads UA and EN once; is the reader also a newcomer with a Ukrainian
certificate (safest: no); "ukraiński" as a skill (safest: not now). (3) Still open: UJ results files in `kompas/tools/` (or a Google
Sheet copy, as for GUS), `awf-wf`, the 12 Dec v5.0 questions, and whether cards and offers should now get English texts.

Sources for this plan: release table, the v4.4 and v4.10 notes and the v5.0 proposal in this file; `studia/data/calendar.json`
(9 `nieogloszone` of 16), `core/scoring.js` lines 331–350, `studia/app.js` lines 38, 289–356, 399, 1513, `studia/style.css` line 486,
`studia/i18n/pl.json` (`gloss.back` "← Wróć"), `tests/snapshot.mjs` lines 10–27, all at c882df6; web search tonight (only aggregators
for UJ thresholds and open days 2027): https://opinieouczelniach.pl/uczelnia/uniwersytet-jagiellonski-w-krakowie/progi-punktowe/,
https://www.otouczelnie.pl/artykul/291/Drzwi-otwarte-na-uczelniach-2027.

### Cities, usability and graphics (set by Szymon 18 Dec 2026, 22:00; replaces the calendar round 2 plan)

**Szymon, 18 Dec 2026 (in the planner session):** "Drop those small adjustments and propose a better plan regarding data feed expansion
(Warsaw, Wrocław, Poznań, then maybe Munich), improve usability and graphics. Consider the translations done for now."
**Addon, 22:10:** "Before Warszawa add Katowice and surroundings."

**What this means for every planner and coder from now on:**
- **No more translation releases** (no leak checks, no native-read prep, no French). The track v3.1–v4.10 is done.
  Two mechanical rules stay, only so the tests stay green and the UA/EN app does not break: (a) a new UI key still gets a pl, ua and en
  string (key parity in `syntax.mjs`; one short Sonnet call per release at most, or copy existing words); (b) a new offer still gets its
  line in `studia/i18n/ua/offers.json` (`syntax.mjs` requires it; one batch Sonnet call per data release, ~10 min). English keeps Polish
  offers. No other translation work.
- **Main goal now: more cities.** Order: **Katowice and surroundings (GZM) → Warszawa → Wrocław → Poznań** (Katowice added by Szymon at 22:10, before Warsaw), then **München round 2 only if Szymon confirms**. Each city:
  the big public universities first, official pages only (rule 3), every offer with `url`, `sourceId`, matura `requires` and level/length.
- **Usability and graphics** releases come between the city releases (rhythm: city, city, usability, city, graphics, city, usability, …).
- The old calendar round 2 plan (C1–C3), K3 and the small fixes are **dropped as releases**. The double back arrow and the 1–3 px
  overflow go into the usability audit list (U-A) and are fixed there only if they make the top 5.
- UJ thresholds stay **parked** (no number) until Szymon saves the UJ results in `kompas/tools/`; then a planner slots them next.

**Design for cities (decided, so coders do not choose again):**
- One folder per city, same shape as Kraków: `studia/data/db/pl/<city>/offers.json` and `campuses.json` (`katowice`, `warszawa`,
  `wroclaw`, `poznan`). **`katowice` is a region, not one town:** "Katowice i okolice" = the GZM metropolis (Katowice, Gliwice, Zabrze,
  Sosnowiec, Chorzów, Bytom, Tychy …); each campus keeps its real town in `city`, the chip and the heading say "Katowice i okolice"
  (ua "Катовіце та околиці", en "Katowice area"). The list lives in `studia/data/config.json` → `"cities": [{"id":"krakow","name":"Kraków","home":true},{"id":"katowice","name":"Katowice i okolice"},{"id":"warszawa","name":"Warszawa"}, …]`.
  The app loads each city file like the Kraków files (static, same origin: **no new network call**). Offer ids get a university prefix
  (`us-`, `ue-kat-`, `sum-`, `pols-`, `awf-kat-`, `asp-kat-`, `uw-`, `pw-`, `sgh-`, `wum-`, `uwr-`, `pwr-`, `uew-`, `umw-`, `uam-`, `pp-`, `uep-`, `ump-` …), unique across all cities.
- **The kid picks study cities with taps**: new answer `studyCities` (multi-select chips on the `zasieg` screen, under "Gdzie czujesz się
  u siebie?"): "Gdzie chcesz studiować?" → Kraków (on by default), Katowice i okolice, Warszawa, Wrocław, Poznań. Offers of a non-home city show only when
  that city is picked (same idea as `placeOk` for countries, `core/scoring.js` line 220). Old files and test kids have no `studyCities`
  → treated as `["Kraków"]` → **Polish snapshot unchanged**.
- **Scoring does not change** (rule 4): card fit, order and `reachable` are still counted from home (Kraków) offers only, as for offers
  abroad (`scoreAll`, line 233). City offers only add rows.
- Card detail, side panel, compare and export group offers by city: heading "W Krakowie" stays exactly as today; other cities get
  "W mieście: Katowice i okolice" style headings through one new key `app.card.in_city` / `core.export.in_city` (pl/ua/en).
- No travel times outside Kraków in round 1: the campus line shows the city and "trasa na mapie ↗" (as `outside` campuses today,
  `studia/app.js` lines 822–834). GTFS times for other cities can come later (a usability/functionality release), computed offline.
- `tests/_data.mjs` (new): one loader that merges all city files, used by `snapshot.mjs`, `run.mjs`, `i18n_export.mjs`, and by
  `syntax.mjs` for the url, source and ua-overlay checks (today they read only `db/pl/krakow/offers.json`, lines 35, 266, 289).
  `coverage_radar.py`: one column per city.

**Release order (each one night, about 1–1.5 h, light on usage):**

| Release | Topic | Content | Agent |
|---|---|---|---|
| v4.11 | Cities 1: foundation + Katowice part 1 | City structure, `studyCities` chips, grouping by city, test loader; ~12 offers in Katowice itself (UŚ, UE Katowice, SUM, Politechnika Śląska) for the cards kids pick most | Opus + Sonnet (research, ua batch) |

**Replaced 19 Dec 2026 (weekend review, agreed by Szymon):** private offers in Kraków and Katowice i okolice come before Warszawa;
Poznań, Graphics 2 and München round 2 move to v6.0; travel times from Kraków join v5.0. Rows below are the active order.

| Release | Topic | Content | Agent |
|---|---|---|---|
| v4.12 | Cities 2: Katowice and surroundings part 2 | 3 SUM offers from v4.11 + ~20 more public offers in the GZM metropolis (Gliwice: Politechnika Śląska; Zabrze, Sosnowiec: SUM; Sosnowiec, Chorzów: UŚ; AWF and ASP Katowice) so every card these teach has at least one; radar column per city | Sonnet (research) + Opus review; **done 19 Dec 2026 (4.12.0)**: 14 new public offers (SUM 6, Politechnika Śląska 5, UŚ 3), Katowice i okolice now 23 offers on 22 cards, 12 new campuses in Katowice, Gliwice, Zabrze, Sosnowiec, Bytom; radar column per city. AWF and ASP Katowice moved to a later city release (their sites block automated reading) |
| v4.13 | Private 1: Kraków | Private (niepubliczne) universities in Kraków, official pages only, `private: true` + `cost` (only if the page gives it, else "płatne"): Uniwersytet Andrzeja Frycza Modrzewskiego beyond medicine (e.g. psychologia, prawo, informatyka, architektura), Uniwersytet Ignatianum (check and set `private` on the existing offer + 2–3 more), Wyższa Szkoła Europejska im. ks. Józefa Tischnera, Wyższa Szkoła Zarządzania i Bankowości, others found on the official list of universities (POL-on); ~12–15 offers for the cards kids pick most. `privateOk` "nie" must still hide them all (test) | Sonnet (research) + Opus review; **done 20 Dec 2026 (4.13.0)**: 9 private offers (UAFM 7, Uniwersytet SWPS 1, WSZiB 1), all `check` (2026/27 pages); test added; Ignatianum, WSE, WSEI and official sources for the UAFM medical offers moved to v4.14 or later |
| v4.14 | Private 2: Katowice i okolice | Private universities in the GZM area, same rules: e.g. Uniwersytet SWPS (Katowice), Akademia WSB (Dąbrowa Górnicza), Akademia Śląska, Wyższa Szkoła Technologii Informatycznych, Górnośląska Wyższa Szkoła Handlowa (check each on POL-on, only courses for 2027/28); ~10–12 offers | Sonnet (research) + Opus review; **done 21 Dec 2026 (4.14.0)**: 10 private offers (Akademia Górnośląska 5, Akademia Śląska 2, Akademia WSB 2, Uniwersytet SWPS 1), Katowice i okolice now 33 offers on 25 cards (new: turystyka, projektowanie, cyber); 5 new campuses (Katowice, Dąbrowa Górnicza); private test for every city; private counter in the city group. All `check` (2026/27 pages). Moved later: WSTI (site blocks reading), AG Stosunki międzynarodowe (part-time only), AWSB Ratownictwo medyczne (page not readable), fees of AG and AWSB (not clear which is full-time or which year) |
| v4.15 | Usability 1 | Click-through audit at 375 px (kid 0, kid 7, a Katowice kid, a kid with `privateOk` "tak"): taps, scroll length, long texts, tap targets, typing fields left, results page; fix the top 5 (list U-A) | Opus  **done 22 Dec 2026 (4.15.0)** (see "v4.15 tasks") |
| v4.16 | Cities 3: Warszawa part 1 | ~15 public offers (UW, PW, SGH, WUM) for the cards kids pick most | Sonnet + Opus; **done 23 Dec 2026 (4.16.0)**: 12 offers (UW 6, PW 3, WUM 3); UW Pedagogika, SGH and PW Energetyka moved to v4.18 |
| v4.17 | Graphics 1 | City line drawings in the Style Book (Wawel, Spodek, PKiN, Ratusz Wrocław, Ratusz Poznań) on the city chips and city headings; brief R04 for Gemini (3 screen illustrations) written in `studia/art/TASK_FOR_GEMINI.md` for Szymon to send | Opus; **done 24 Dec 2026 (4.17.0)**: 5 city line drawings (Wawel, Spodek, PKiN, Ratusz Wrocław, Ratusz Poznań) in `studia/cityart.js` on the city chips, the "W Krakowie" / "W mieście: …" headings (card detail and side panel) and the story city cards; R04 brief (dlugosc, pewnosc, wartosci) in `TASK_FOR_GEMINI.md` for Szymon to send; Polish text unchanged; nothing moved |
| v4.18 | Cities 4: Warszawa part 2 | ~20 more Warsaw public offers so every card a big Warsaw public university teaches has at least one; first the 3 moved from v4.16 (UW Pedagogika, SGH Finanse i rachunkowość, PW Energetyka) and the UW 2027/28 rules (Senate resolution 278) for the 6 UW `check` offers | Sonnet + Opus; **done 25 Dec 2026 (4.18.0)**: 13 public offers (UW 5, PW 4, SGH 1, WUM 2, SGGW 1); Warszawa now 25 offers on 26 cards, 10 new campuses. Moved to a later city release: Transport/Logistyka (faculty address not on a page read), UW Ukrainistyka (time), U278 (UW 2027/28 rules; the 7 UW offers stay `check`) |
| v4.19 | Cities 5: Wrocław | ~25 public offers (UWr, PWr, UEW, UMW, UPWr) | Sonnet + Opus; **done 26 Dec 2026 (4.19.0)**: 11 public offers (UWr 6, PWr 1, UMW 4) on 12 cards; UEW, UPWr and 4 PWr courses moved to v6.0 |
| v4.20 | Usability 2: choosing between cities | City filter chips on the directions list and in "Kierunki"; compare table shows the city; "Moje uczelnie" in the calendar works with the new cities; fixes from U-A not done in v4.15 | Opus; **done 27 Dec 2026 (4.20.0)**: filter chips, compare city row, calendar note, tab-bar hint, shorter city groups (all 5 tasks, nothing moved) |
| v4.21 | Travel from Kraków | Per city a "z Krakowa: pociągiem ok. X min" line (Katowice, Warszawa, Wrocław; from official timetables, computed offline, no new network call); softer Katowice line: done early in v4.15 (U5); v4.21 adds the minutes | Opus; **done 28 Dec 2026 (4.21.0)**: train times from Kraków for Katowice i okolice (Koleje Śląskie S3: usually about 1 h 15 min, fastest 1 h) and Warszawa (PKP PLK: fastest 2 h 15 min); shown on city headings, compare, story city cards, the file (once per city) and under the city chips; Wrocław moved to v6.0 (no official time could be read) |
| v5.0 | Review | "Four cities you can compare" checked: card coverage per city, private flag test, weekend review with Szymon | Opus; **done 29 Dec 2026 (5.0.0)**: radar city table, four-cities test, click-through with 4 cities (no bugs found; V3-b not needed, the "none yet" line exists), v5.0 result + v6.0 candidates under Major goals; nothing moved |
| v5.1 | Cities 6: Poznań part 1 | Poznań switched on; 12–15 public offers (UAM, PP, UMP, UEP, UPP); rest of Poznań in a later city release | Opus + web-fetch helpers; **done 30 Dec 2026 (5.1.0)**: Poznań on, 11 public offers on 11 cards (UAM 4, PP 1, UMP 5, UEP 1); rest of Poznań moved to v6.0 |
| v5.2 | Cities 7: Warszawa part 3 | 10–12 public offers for empty Warszawa cards + UW 2027/28 rules for the 11 UW `check` offers; built live (Warszawa is on) | Opus + web-fetch helpers; **done 31 Dec 2026 (5.2.0)**: 8 offers (UW 5, PW 2, WUM 1), 11 UW offers sourced; AWF and SGH moved |
| v5.3 | Usability 3 | Kraków travel data fix (bot lost buses) + guard; shorter `wyniki` (campus line once per group, places fold) and `sily` (fold); header hides on scroll on `wyniki` if time | Opus; **done 1 Jan 2027 (5.3.0)**: all tasks, nothing moved |
| v5.4–v6.0 (proposal, not yet agreed) | Weekend review 2 Jan 2027 | This week: Aleks test before 7 Feb → Warszawa part 4 → shorter `wyniki` → Katowice on (only with his yes); next week: private Warszawa (with his yes), map of Poland, travel times, shorter story, Poznań/Wrocław part 2, small fixes | Opus (+ Sonnet for data); see "v6.0 main improvements: weekend review 2 Jan 2027" |
| v6.0 (later) | Poznań, Graphics 2, private Warszawa/Wrocław, München round 2 (only with Szymon's yes); from v4.21: Wrocław train time, usual time for Warszawa, other operators for Katowice, S3 times from 17 Feb 2027 | see "v5.0 main improvements: weekend review 19 Dec 2026" | — |

#### v4.11 tasks (Cities 1: foundation + Katowice part 1; planned 18 Dec 2026, 22:15; Katowice instead of Warszawa at 22:10)

**Size: about 1.5 h, light on usage.** Order: **G0 → M0 → W1 → W2 → SR**. If usage gets tight: ship M0 with the Katowice offers that are
done (at least 6), list the rest for v4.12. Never ship half a task. If M0 alone runs long, ship M0 + 0 offers only if the chips are
hidden while no city has offers (then say so).

**Tests at plan time (c882df6 + plan commits).** `snapshot.mjs` (30 kids unchanged), `syntax.mjs`, `run.mjs` (42 of 42), `liceum.mjs`,
`ui_text.py` (60 screens) all pass. Radar: no field below level 3.

- [x] **G0 (coder, 2 min).** `git pull --rebase`. If Szymon wrote something about this plan, follow him.
- [x] **M0 (Opus, 45 min) City structure.** As in "Design for cities" above. Files: `studia/data/config.json` (`cities`),
  `studia/data/db/pl/katowice/{offers,campuses}.json` (new, start empty `[]`), `studia/data/questions.json` (`studyCities` list:
  Kraków, Katowice i okolice, Warszawa, Wrocław, Poznań; show only cities that have at least one offer, so Warszawa, Wrocław and Poznań
  chips stay hidden for now),
  `studia/app.js` (load city files after line 25; chips on `vReach`; grouping by city where offers are listed: card detail line ~918,
  panel ~1528/1557, compare, `#/rodzic`), `core/scoring.js` (`placeOk` gets the city rule; `reachable` from home offers only),
  `core/export.js` (line 56 grouping), `studia/i18n/{pl,ua,en}.json` + `core/i18n/{pl,ua,en}.json` (new keys: question, chip names
  through `nm('place', …)`, `in_city`; ua "Катовіце та околиці, Варшава, Вроцлав, Познань", en "Katowice area, Warsaw, Wrocław, Poznań"; Sonnet not needed if Opus writes
  these ~6 short strings), `tests/_data.mjs` (new), `tests/{snapshot,run,i18n_export,syntax}.mjs`.
  Check: `snapshot.mjs` and `ui_text.py` **unchanged except** the new chips on `zasieg` (diff first, then `--update` ui_text only);
  `run.mjs` 42 of 42 with the same top lists; a test kid file with `studyCities: ["Kraków","Katowice i okolice"]` (built inside `run.mjs`,
  **not** a new persona) shows the Katowice offers under their own heading and the same card order as without them. Commit: "Kompas Studia v4.11 M0: cities structure".
- [x] **W1 (Sonnet research, 35 min; Opus checks 4 offers at random against the page) Katowice offers, batch 1: about 12.** Cards first:
  the ones most often in test kids' top 3 (`run.mjs` prints them: today `zywienie`, `edukacja`, `historia-sztuki`) and the big ones with
  many Kraków offers (psychologia, informatyka, medycyna/lekarski, prawo, ekonomia/finanse, architektura, media). Universities: Uniwersytet Śląski, Uniwersytet Ekonomiczny w Katowicach,
  Śląski Uniwersytet Medyczny, Politechnika Śląska — **only courses taught in Katowice itself tonight** (Gliwice, Zabrze, Sosnowiec,
  Chorzów in v4.12). Per offer: `name`, `institution` (official Polish name), `kind`, `level`, `durationYears`, `campus` (new campus
  entries with `city: "Katowice"` (the real town), `address`, `status: "outside"`), `cards`, `requires` (matura subjects from the university's 2027/28
  rules, or 2026/27 with `status: "check"` if 2027/28 is not out), `next` (one short line, only if the page says it), `url` (official
  course page), `sourceId` (new source, `asOf` 2026-12). Give the helper the offer format (copy one Kraków offer), the card list with
  ids, and rule 3 ("no fact without an official page opened tonight; find pages through a web search; otouczelnie only to find the page").
  Check: `syntax.mjs` (url, sources, cards resolve), `run.mjs`. Commit: "Kompas Studia v4.11 W1: first Katowice offers (N)".
- [x] **W2 (Sonnet, 10 min; Opus reviews 3 min) ua lines for the new offers.** `studia/i18n/ua/offers.json`: `name`, `requires.note`,
  `next` per new offer, glossary `studia/i18n/glossary.json`, university names stay Polish. Mechanical, only because `syntax.mjs`
  requires it. Check: `syntax.mjs`.
- [x] **SR (Opus, 20 min) Review and release 4.11.0.** All tests (`syntax`, `run`, `liceum`, `liceum_ui.py`, `snapshot` unchanged,
  `ui_text.py` pl/ua/en, `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`), radar. Browser at 375/1280 px, three looks: `zasieg`
  with the new chips; kid 0 with and without Katowice i okolice: card detail, compare, `#/rodzic`, save and load the file (the `studyCities`
  answer comes back). Version 4.11.0 in the four places, `dataVersion` today. Spec doc "Tab 1": short "Kompas Studia v4.11.0" section.
  Tick, set the release table row, push (`git pull --rebase` first).

**Done 18 Dec 2026 (night run, 4.11.0).** No answer from Szymon (Gmail, spec doc comments), so the safest readings were taken:
public universities only, GZM = Katowice i okolice, Kraków stays home, München waits.
- M0: `config.cities` (Kraków `home`, Katowice i okolice with `"db": true`; only cities with `db` are loaded, so no 404 calls),
  campuses of a city carry `region` (city id); `core/scoring.js` → `offerRegion`, `cityName`, `studyCities`, `isHomeOffer`;
  `placeOk` shows a city offer only when the city is picked; card `reachable` and the quick start use home offers only
  (run.mjs checks all 30 kids: same cards, order and slots with Katowice picked). Kraków chip is always on (disabled);
  the chip row shows only cities with offers. "Wszystkie miejsca" lists a city's campuses only when it is picked.
  New keys `app.reach.cities`, `app.card.in_city`, `core.export.in_city` (pl/ua/en); place names in ua/en overlays
  (en Wroclaw, Poznan without Polish letters, as the overlay test wants). `tests/_data.mjs` loads all city files.
- W1: 9 offers, all with `url` and `sourceId`, campus addresses from official pages: UŚ Psychologia, Prawo, Pedagogika,
  Dziennikarstwo i komunikacja społeczna, Historia sztuki (rules 2027/28, Senate resolution 261/2026); UE Katowice
  Finanse i rachunkowość, Informatyka (`status: "check"`: the matura page gives no recruitment year); Politechnika Śląska
  Transport, Inżynieria materiałowa (classes in Katowice, ul. Krasińskiego 8; criteria 2027/28). Opus checked 5 offers
  against the pages (Historia sztuki, Prawo, UE Informatyka, UE Finanse, Transport).
  **Moved to v4.12:** SUM Kierunek lekarski, Fizjoterapia, Pielęgniarstwo (Katowice). Matura rules are known (SUM Senate
  resolution 40/2026, Załącznik nr 2, 2027/28: lekarski = extended biology + one extended of chemistry/physics/maths;
  fizjoterapia and pielęgniarstwo = one of biology, chemistry, physics, maths), but the course length is not on any official
  page that opened (kandydat.sum.edu.pl course pages for lekarski and pielęgniarstwo give a server error). Ratownictwo
  medyczne (Katowice and Zabrze) and Dietetyka (Bytom) also for v4.12. UŚ Informatyka is in Sosnowiec (v4.12).
- W2: ua lines for the 9 offers written by Opus (no Sonnet call needed); study names reuse the existing Ukrainian names.
- SR: all tests pass (syntax, run, liceum, liceum_ui, snapshot unchanged, ui_text: only the new chips on `zasieg`,
  i18n_leaks, i18n_export, parent_print); radar unchanged (Kraków only; a city column is v4.12). Click-through at
  375/1280 px in three looks: chips, card detail "W mieście: Katowice i okolice", star, `#/rodzic`, file line and reload;
  no console errors, no page wider than the screen (the results menu scrolls sideways as before).
- Note for the usability audit (U-A): a Katowice campus line says "poza Krakowem: Katowice, trzeba się przeprowadzić";
  daily travel by train may be possible, so a softer line could come with the city travel times.

**Open for Szymon (the coder takes the safest reading if no answer):** (1) Katowice and Warsaw: only public universities first? Safest: yes;
private ones (e.g. WSB, SWPS, Koźmiński) later if he wants. (1b) "Katowice and surroundings" = the GZM metropolis (Gliwice, Zabrze,
Sosnowiec, Chorzów, Bytom, Tychy)? Safest: yes; Bielsko-Biała, Częstochowa, Opole not included. (2) The kid picks study cities with chips and Kraków stays the home
(scoring from Kraków)? Safest: yes. (3) München round 2 in v4.20: yes or no? Safest: wait for his yes.

#### v4.12 tasks (Cities 2: Katowice and surroundings part 2; planned 19 Dec 2026, 21:50)

**Planner notes.** `appVersion` 4.11.0 is pushed, so v4.12 is next (the 19 Dec table). No mail about Kompas in the last 2 days and no
comments in the spec doc; Szymon's answer of 19 Dec morning (private offers before other towns) is already in the table (v4.13, v4.14),
so tonight stays **public universities only**. No UJ results in `kompas/tools/` (UJ thresholds stay parked).
**Tests at plan time (6cec291):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (only `awf-wf`, `zse1-administracja` without url, as
allowed), `run.mjs` (42 of 42; most often `zywienie` 6, `edukacja` 5, `historia-sztuki` 4; 9 Katowice offers on 9 cards), `liceum.mjs`,
`ui_text.py` (60 screens) all pass. Radar: no field below level 3 (radar reads only the Kraków file).

**Size: about 1–1.5 h, light on usage.** Order: **G0 → R1 + R2 (two Sonnet helpers at the same time) → RC → C1 → W2 → SR**.
Target: **3 SUM offers + 12–14 more = 15–17 new offers** (Katowice i okolice ~25). The "~20" of the outline is a ceiling, not a must.
If usage gets tight: ship at least 10 new offers (the 3 SUM ones first) and list the rest for a later city release. Never ship half an offer.

Cards first: the ones Katowice i okolice does **not** have yet and that GZM public universities teach, starting with the cards kids pick
most (`zywienie` is the top card in `run.mjs`). Katowice has today: psychologia, prawo, edukacja, media, historia-sztuki, finanse,
software, logistyka, mechanika.

Rules for both research helpers (put them in the prompt): copy one Katowice offer as the format (`us-psychologia`) and the card list with
ids; rule 3 ("no fact without an official page opened tonight; find pages through a web search; otouczelnie, studia.pl and similar only to
find the official page"); courses for **2027/28** (if only 2026/27 is out: `status: "check"`); per offer `name`, `institution` (official
Polish name), `kind`, `level`, `durationYears`, `campus`, `cards`, `requires` (matura subjects from the 2027/28 rules), `next` (only if a
page says it), `url` (official course or recruitment page), `sourceId` (new source in `sources.json`, `asOf` 2026-12). **New campuses**
in `studia/data/db/pl/katowice/campuses.json`: `city` = the real town (Gliwice, Zabrze, Sosnowiec, Chorzów, Bytom …), `region: "katowice"`,
official `address`, `status: "outside"` (same shape as the v4.11 campuses). Offer ids with the university prefix, unique across all cities
(`sum-`, `pols-`, `us-`, `awf-kat-`, `asp-kat-`; **not** `awf-wf`, which is Kraków). Only towns of the GZM metropolis (no Bielsko-Biała,
Częstochowa, Opole, Rybnik). The helper returns JSON + a list "offer → page opened"; the coder (Opus) writes the files.

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec doc comments; if Szymon wrote about this plan, follow him.
- [x] **R1 (Sonnet research, 30 min) Śląski Uniwersytet Medyczny: 6 offers.** The 3 moved from v4.11: **Kierunek lekarski** (Katowice,
  `medycyna`), **Fizjoterapia** (`rehabilitacja`), **Pielęgniarstwo** (`pielegniarstwo`); then **Ratownictwo medyczne** (Katowice or
  Zabrze, cards `sluzby` + `medycyna` like `ujcm-ratownictwo`), **Dietetyka** (Bytom, `zywienie`, top card) and **Farmacja** (Sosnowiec,
  `farmacja` + `laboratorium` like `ujcm-farmacja`). Matura rules: SUM Senate resolution 40/2026, Załącznik nr 2 (2027/28; values in the
  v4.11 notes). **Course length** (the blocker in v4.11): first the course page or the study plan / programme page on `sum.edu.pl` or
  `kandydat.sum.edu.pl`, or the recruitment resolution if it names the length; **if no SUM page opens**, for the regulated courses
  (lekarski 6 years, farmacja 5.5, fizjoterapia 5, pielęgniarstwo and ratownictwo 3) use the national standards regulation
  (Rozporządzenie MNiSW z 26 lipca 2019 r. w sprawie standardów kształcenia …, on `isap.sejm.gov.pl`) as the source for `durationYears`
  and `level`, with a source note "długość z rozporządzenia o standardach kształcenia". Dietetyka is not regulated: no SUM page = no offer
  tonight (list it). The `url` must still be a SUM page (the recruitment page of the course; if the course page gives a server error, the
  SUM recruitment page for that course list, as for `awf-wf` only with the allow-list if truly none).
- [x] **R2 (Sonnet research, 30 min, at the same time as R1) Politechnika Śląska, Uniwersytet Śląski outside Katowice, AWF, ASP: 9–11 offers.**
  Politechnika Śląska (Gliwice, Zabrze): **Informatyka** (Gliwice, `software`), **Automatyka i robotyka** (`automatyka`), **Architektura**
  (`architektura`), **Energetyka** (`energetyka`), **Inżynieria biomedyczna** (Zabrze, `inz-biomed`).
  Uniwersytet Śląski (Sosnowiec, Chorzów, Katowice; the town is where the page says classes are): **Geografia** (`geografia`), **Filologia
  angielska** (`jezyki`), **Chemia** or **Biotechnologia** (`laboratorium`), **Informatyka** (`software`, only if time is left: the card
  already has UE Katowice).
  **Akademia Wychowania Fizycznego im. Jerzego Kukuczki w Katowicach: Wychowanie fizyczne** (`sport`; it may need a fitness test: put it
  in `requires.note` only if the page says it). **Akademia Sztuk Pięknych w Katowicach: Projektowanie graficzne** (`projektowanie`;
  entrance exam: same note style as the Kraków ASP offers).
- [x] **RC (Opus, 10 min) Check and write.** Open 5 offers at random against their page (at least 1 SUM with the length, 1 Gliwice/Zabrze
  campus address, the AWF or ASP note). Drop any offer whose page does not say what the JSON says. Write `offers.json`, `campuses.json`,
  `sources.json`. Check: `syntax.mjs` (url, sources, cards resolve, ids unique), `run.mjs` (still 42 of 42 with the same top lists; the
  Katowice line shows the new count). Commit: "Kompas Studia v4.12 W1: Katowice i okolice offers (N)".
- [x] **C1 (Opus, 15 min) Radar column per city.** `tools/coverage_radar.py`: read the city list from `studia/data/config.json`
  (`cities` with `db`) and every city's `offers.json`; add one "items" column per city (Kraków, Katowice i okolice); map the 9 + new
  Katowice ids to fields with `put(...)` lines (as for Kraków). The Studia **level** column stays counted as today (Kraków file), so the
  "below level 3" list means the same. Check: the Kraków column equals today's "Studia items" numbers; the Katowice column sums to the
  Katowice offer count (offers with two fields count once per field, as today). Commit: "Kompas tools: radar column per city".
- [x] **W2 (Opus, 10 min, or one short Sonnet batch) ua lines for the new offers.** `studia/i18n/ua/offers.json`: `name`, `requires.note`,
  `next` per new offer; reuse the Ukrainian names of the same Kraków courses; university names stay Polish. Mechanical, only because
  `syntax.mjs` requires it. No new UI keys are expected tonight (if one is needed: pl, ua, en). Check: `syntax.mjs`.
- [x] **SR (Opus, 20 min) Review and release 4.12.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py`, `snapshot` (**unchanged**: the
  30 kids have no `studyCities`), `ui_text.py` pl/ua/en (**unchanged**), `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`; radar with the
  new column. Browser at 375 and 1280 px, three looks: kid 0 with Katowice i okolice picked: card detail of `medycyna` and `zywienie` (the
  SUM offers under "W mieście: Katowice i okolice", campus line shows the real town, e.g. "Zabrze", and "trasa na mapie ↗"), star one
  offer, compare, `#/rodzic`, "Wszystkie miejsca", save and load the file; no console errors, no page wider than the screen.
  Version 4.12.0 in the four places, `dataVersion` today. Spec doc "Tab 1": short "Kompas Studia v4.12.0" section. Tick, set the release
  table row (both tables), push (`git pull --rebase` first).

**Done 19 Dec 2026 (night run, 4.12.0).** No mail from Szymon about Kompas and no spec-doc comments, so the safest readings were taken
(public universities only; the national standards regulation only as a cross-check, because every course length was on a SUM page).
- R1: all 6 SUM offers, from the `kandydat.sum.edu.pl` course pages (2027/28; same rules as Senate resolution 40/2026, Załącznik nr 2):
  Kierunek lekarski (Katowice, ul. Medyków 18; 12 semesters), Fizjoterapia (5 years) and Pielęgniarstwo (3 years) at Wydział Nauk o Zdrowiu
  (Katowice, ul. Medyków 12), Ratownictwo medyczne (Zabrze, Plac Traugutta 2), Dietetyka (Bytom, ul. Piekarska 18; licencjat, 6 semesters),
  Farmacja (Sosnowiec, ul. Jedności 8; 11 semesters from 2026/27 = 5.5 years). Lekarski is also taught in Zabrze (the committee decides
  the faculty); only Katowice is in the data. Farmacja needs two extended subjects: the app can check only "biologia or chemia", the rest is in the note.
- R2: Politechnika Śląska Informatyka, Automatyka i robotyka (Gliwice, ul. Akademicka 16), Architektura (Gliwice, ul. Akademicka 7; drawing
  test + matura from historia sztuki, informatyka or matematyka; also taught in Katowice), Energetyka (Gliwice, ul. Konarskiego 18), Inżynieria
  biomedyczna (Zabrze, ul. Roosevelta 40); matura rule of "grupa 1" (tabela nr 1, 2027/28). UŚ Geografia (Sosnowiec, WNP), Filologia angielska
  (Sosnowiec, WH), Chemia (Katowice, ul. Szkolna 9). Street addresses of the UŚ Sosnowiec faculties and of Instytut Chemii come from the UŚ
  contact pages (the course cards give only the town).
- **Moved to a later Katowice/city release:** AWF Katowice Wychowanie fizyczne and ASP Katowice Projektowanie graficzne (awf.katowice.pl and
  asp.katowice.pl refuse automated reading; candidate pages: `awf.katowice.pl/kandydat/zasady-rekrutacji-2027-2028`,
  `asp.katowice.pl/dla-kandydata/rekrutacja/lista-kierunkow/projektowanie-graficzne/projektowanie-graficzne-studia-i-stopnia`); UŚ Informatyka
  (Sosnowiec; the building where classes are was not confirmed). Cards still without a Katowice offer: sport, projektowanie and 18 more.
- RC: Opus checked 6 offers against the pages (SUM lekarski and dietetyka: length, title, address; Inżynieria biomedyczna: Zabrze address and
  matura; Architektura: length, title, exam; UŚ Geografia; Automatyka and Energetyka: group 1 subjects). All matched. The 4 Politechnika
  `next` lines come from the "Twoja kariera" part of each course page.
- C1: `coverage_radar.py` reads `cities` with `db` from `config.json`; new column "Katowice i okolice items" (sums to 23); the Kraków column
  and the Studia level are unchanged; the script fails if a city offer has no field.
- W2: ua lines for the 14 offers written by Opus (names reuse the Kraków ones).
- SR: all tests pass (syntax, run 42 of 42 with the same top lists, liceum, liceum_ui, snapshot unchanged, ui_text unchanged, i18n_leaks,
  i18n_export, parent_print). Click-through at 375/1280 px in three looks with kid A + Katowice i okolice: chip on, results with
  "W mieście: Katowice i okolice", campus lines show Zabrze, Bytom, Sosnowiec, Gliwice; star works; no console errors; no page wider than the screen.
- Note for U-A (v4.15): the campus line still says "poza Krakowem: Bytom, trzeba się przeprowadzić" (softer line planned with travel times, v4.21).

**Open for Szymon (the coder takes the safest reading if no answer):** (1) If SUM pages do not give the course length, may the national
standards regulation (official law, isap.sejm.gov.pl) be the source for the length of lekarski, farmacja, fizjoterapia, pielęgniarstwo,
ratownictwo? Safest: yes, with a source note saying so. (2) Public universities only tonight (private ones are v4.13 Kraków and v4.14
Katowice i okolice)? Safest: yes.

#### v4.13 tasks (Private 1: Kraków; planned 20 Dec 2026, 21:50)

**Planner notes.** `appVersion` 4.12.0 is pushed, so v4.13 is next (19 Dec table: private Kraków before private Katowice and Warszawa).
No mail about Kompas in the last 2 days and no comments in the spec doc. No UJ results in `kompas/tools/` (UJ thresholds stay parked).
**Tests at plan time (5db4fd1):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (only `awf-wf`, `zse1-administracja` without url),
`run.mjs`, `liceum.mjs`, `ui_text.py` (60 screens) all pass. Radar: 145 Kraków offers, 23 Katowice i okolice; no field below level 3.
**State:** Kraków has 4 private offers, all Uniwersytet Andrzeja Frycza Modrzewskiego (UAFM) medical (`uafm-lekarski`, `-fizjoterapia`,
`-pielegniarstwo`, `-ratownictwo`), all sourced from otouczelnie pages (not official). `ignatianum-dziennikarstwo` has no `private`
flag, and its level says "uczelnia niepubliczna, studia stacjonarne bezpłatne".
**Planner check (simulation, not committed):** 16 fake private offers with "documents only" admission (always reachable) on 16 cards did
**not** change card order, `reachable` or the slots for any of the 30 kids. So **no scoring change is needed** (rule 4 kept). What will
change in the Polish snapshot is only the new offer rows (see SR).

**Size: about 1–1.5 h, light on usage.** Order: **G0 → R1 + R2 (two Sonnet helpers at the same time) → RC → T1 → W2 → SR**.
Target: **12–15 new private offers** in Kraków. If usage gets tight: ship at least 8 and list the rest for v4.14 or later. Never ship half an offer.

Cards first: the ones kids pick most and where a private Kraków offer adds a real choice: psychologia, prawo, software, architektura,
media, finanse, handel, logistyka, ue, spoleczenstwo, edukacja, turystyka, cyber, zywienie, projektowanie, jezyki.
Rules for both research helpers (put them in the prompt): copy `uafm-fizjoterapia` as the format and the card list with ids; rule 3 ("no
fact without an official page of the university opened tonight; find pages through a web search; otouczelnie, studia.pl, perspektywy and
similar only to find the official page"); check each university is on the official list (POL-on, `polon.nauka.gov.pl`, or the ministry
list) as an uczelnia niepubliczna in Kraków; courses for **2027/28** (if only 2026/27 is out: `status: "check"`); only full-time
(stacjonarne) first-cycle or long-cycle studies; per offer `name`, `institution` (official Polish name), `kind: "programme"`, `level`,
`durationYears`, `campus` (existing `uafm` or `ignatianum`, or a new campus in `studia/data/db/pl/krakow/campuses.json` with the official
address and `status` like the others; if the GTFS travel time cannot be computed, use the status the coder can support today and say so),
`cards`, `requires` (matura subjects only if the page says them; "przyjęcie na podstawie dokumentów" as a `note` if that is what the page
says), `private: true`, `cost` (the yearly fee only if the official fee page gives it for 2026/27 or 2027/28, as "ok. X zł za rok";
else `"płatne"`), `next` (only if a page says it), `url` (official course page), `sourceId` (new source in `sources.json`, `asOf` 2026-12).
Offer ids with the university prefix, unique across all cities (`uafm-`, `ignatianum-`, `wse-`, `wszib-`, `wsei-` …). The helper returns
JSON + a list "offer → page opened"; the coder (Opus) writes the files.

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec doc comments; if Szymon wrote about this plan
  (questions below), follow him.
- [x] **R1 (Sonnet research, 30 min) UAFM beyond medicine: 6–8 offers.** Official pages on `uafm.edu.pl` / `studia.uafm.edu.pl`:
  **Psychologia** (`psychologia`), **Prawo** (`prawo`), **Informatyka** (`software`), **Architektura** (`architektura`), **Stosunki
  międzynarodowe** (`ue`), **Dziennikarstwo i komunikacja społeczna** or the media course they run (`media`), **Zarządzanie** or
  **Ekonomia** (`finanse` / `handel`), **Bezpieczeństwo narodowe** or **Bezpieczeństwo wewnętrzne** (`sluzby`), only if time is left.
  Also, for the 4 existing UAFM medical offers: find the official course page and give a new `sourceId` (official) to replace the
  otouczelnie one; change nothing else unless the official page says something different (then list the difference for RC).
  Fee: the UAFM fee page ("opłaty") for 2026/27 if it is an official page; the lekarski fee in the data stays as is unless the page differs.
- [x] **R2 (Sonnet research, 30 min, at the same time as R1) Other private universities in Kraków: 6–7 offers.**
  **Uniwersytet Ignatianum w Krakowie:** Psychologia (`psychologia`), Pedagogika (`edukacja`), Turystyka i rekreacja (`turystyka`) or
  Praca socjalna (`spoleczenstwo`); and check the fee for full-time studies on the official page (see question 1 below).
  **Wyższa Szkoła Europejska im. ks. Józefa Tischnera:** 1–2 courses (e.g. Psychologia, Filozofia or Zarządzanie, whatever the official
  2027/28 list has; cards as fits). **Wyższa Szkoła Zarządzania i Bankowości w Krakowie:** Informatyka (`software`) or Logistyka
  (`logistyka`), Finanse i rachunkowość (`finanse`). **Wyższa Szkoła Ekonomii i Informatyki w Krakowie** (WSEI): Informatyka (`software`)
  or Cyberbezpieczeństwo (`cyber`), only if the page is official and open. If a university's site refuses automated reading: skip it and
  list it (as AWF/ASP Katowice in v4.12).
- [x] **RC (Opus, 10 min) Check and write.** Open 4 offers at random against their page (at least 1 UAFM, 1 non-UAFM, 1 with a fee in
  `cost`). Drop any offer whose page does not say what the JSON says. Write `offers.json`, `campuses.json` (only if a new campus),
  `sources.json` (the otouczelnie sources left without users must be deleted, else `syntax.mjs` fails "every source used").
  Check: `syntax.mjs` (url, sources, cards resolve, ids unique), `run.mjs` (still 42 of 42 with the same top lists).
  Commit: "Kompas Studia v4.13 P1: private Kraków offers (N)".
- [x] **T1 (Opus, 10 min) Test: "Tylko publiczne" hides every private offer.** In `tests/run.mjs` next to the `aP` kid (line 92): for
  `privateOk: 'nie'`, every offer with `private: true` on every card has `check.hidden === true`, none is in `declarationHelp` or in the
  `quick` slot; and for `privateOk: 'tak'` every private offer carries the "uczelnia prywatna: studia są płatne" flag. Print one line
  "private offers: N, all hidden for 'nie'". Check: `run.mjs` exits 0. Also check the app counter "Uczelnie prywatne ({n}), wybrałeś tylko
  publiczne" (`app.card.private`) shows the new number on the `psychologia` card for a kid with "nie".
- [x] **W2 (Opus, 10 min, or one short Sonnet batch) ua lines for the new offers.** `studia/i18n/ua/offers.json`: `name`,
  `requires.note`, `next`, `cost` (if the overlay has it) per new offer; reuse the Ukrainian names of the same public courses; university
  names stay Polish. Mechanical, only because `syntax.mjs` requires it. No new UI keys are expected (if one is needed: pl, ua, en).
- [x] **SR (Opus, 20 min) Review and release 4.13.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py`, `i18n_leaks.py`,
  `i18n_export.mjs`, `parent_print.py`; radar (Kraków column grows, Katowice column unchanged).
  **Wanted Polish change (say it in the commit):** `snapshot.mjs` will report `result` and `md` changed for kids whose cards get a new
  private offer (new offer rows; hidden ones are listed as hidden). Before `--update`, check with a short script (as the planner's
  simulation: per kid card order with `reachable`, and the card ids in `best`, `most`, `surprise`, and the `quick` offer id) that **card
  order, `reachable` and the slots are identical** to before for all 30 kids; if `decl` changes, check that the best extra subject is the
  same. If any of these changed: drop the offer that causes it (do not change scoring) and say so. `ui_text.py`: if card screens show the
  new rows, `--update` only when the diff is only new offer rows. Then update both snapshots.
  Browser at 375 and 1280 px, three looks: kid with "Tak, jeśli warto": card `psychologia` (UAFM and Ignatianum rows, "płatne" flag,
  `cost` text), star one private offer, compare (the "prywatna, płatna" cell), `#/rodzic`; same kid switched to "Tylko publiczne": the
  private rows are gone and the counter line shows; no console errors, no page wider than the screen.
  Version 4.13.0 in the four places, `dataVersion` today. Spec doc "Tab 1": short "Kompas Studia v4.13.0" section. Tick, set the
  release table row (both tables), push (`git pull --rebase` first).

**Done 20 Dec 2026 (4.13.0, coder notes).**
- G0: no mail about Kompas in the last day, no spec doc comments, so the safest readings were used for both questions.
- R1/R2: both Sonnet helpers were refused every page read (an approval nobody could answer at night). The coder searched and read
  the official pages through the web-fetch helper instead. Added (all `status: "check"`, the pages show only 2026/27; fee = first year 2026/27
  from the course page, same as `studia.uafm.edu.pl/cennik`): `uafm-prawo` 12 200 zł, `uafm-psychologia` (Psychologia z przygotowaniem
  pedagogicznym; 2 best of polski, biologia, WOS, historia, język obcy, próg 145, from the UAFM criteria page, `requiresSourceId`) 13 000 zł,
  `uafm-informatyka-biznes` (3,5 roku) 9600 zł, `uafm-architektura` (4 lata, only full-time, `exam`: interview + 6–9 drawings) 13 000 zł,
  `uafm-stosunki-miedzynarodowe` 9000 zł, `uafm-zarzadzanie` 8400 zł, `uafm-ekonomia` 9200 zł; `swps-psychologia-krakow` (programme PDF
  2026/27, "płatne"), `wszib-informatyka` (3,5 roku, "płatne": the fee table does not say which form). New campuses `swps-krakow`,
  `wszib` with status `address` (no GTFS time yet).
- Not added: UAFM Pedagogika przedszkolna (only part-time), Dziennikarstwo (no UAFM first-cycle page found), Bezpieczeństwo (no time).
  Ignatianum: no course page opened (IRK page is only the year picker); an Ignatianum article (2021) says full-time is free, so no
  `private` (question 1, safest reading). WSE Tischner, WSEI (now possibly "Uniwersytet DSW Ideis"): pages not readable tonight.
- Question 2: the 4 UAFM medical offers keep their otouczelnie sources. The official pages confirm length and level (and the 2026/27 fees:
  fizjoterapia 11 400, pielęgniarstwo 12 000, ratownictwo 13 000 zł for year 1; lekarski is not in the price list), but none says
  "przyjęcie na podstawie dokumentów", so swapping only the `sourceId` would point to a page that does not say the note. Moved to v4.14.
- RC: 3 offers re-read by a second helper (architektura, stosunki międzynarodowe, WSZiB informatyka): all match.
- SR: card order, `reachable`, slots and the best extra subject identical for all 30 kids (script before/after). Snapshot change: only new
  offer rows and the "nie zależą od rozszerzeń" count; `ui_text.py`: only "Wszystkie miejsca w bazie (36 → 38)". Radar: Kraków 145 → 154,
  Katowice i okolice 23 (unchanged), nothing below level 3. Browser: kid AA with stars, "tak" and "nie", 375/1280 px, three looks, no errors.

**Open for Szymon (the coder takes the safest reading if no answer):**
(1) **Ignatianum is a private university, but its full-time studies are free** (the data already says "studia stacjonarne bezpłatne").
`private: true` would show "płatne" and hide it for a kid who picked "Tylko publiczne, bezpłatne". Safest: **do not set `private`** on
Ignatianum offers whose official page says full-time is free; keep the level text "uczelnia niepubliczna, studia stacjonarne bezpłatne".
Set `private` only if the official fee page says full-time is paid.
(2) Replace the 4 otouczelnie sources of the UAFM medical offers with official UAFM pages? Safest: yes, only the `sourceId`, nothing else.

#### v4.14 tasks (Private 2: Katowice i okolice; planned 21 Dec 2026, 21:55)

**Planner notes.** `appVersion` 4.13.0 is pushed, so v4.14 is next. No mail about Kompas in the last 2 days, no comments in the spec doc,
so last night's two safest readings stay (Ignatianum without `private`; UAFM medical sources unchanged). No UJ results in `kompas/tools/`.
**Tests at plan time (3e232ca):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (only `awf-wf`, `zse1-administracja` without url),
`run.mjs` (42 of 42 cards; 13 private in Kraków; 23 Katowice offers on 22 cards), `liceum.mjs`, `ui_text.py` (60 screens) all pass.
Radar: Kraków 154, Katowice i okolice 23, no field below level 3.

**What the planner found by opening pages tonight (a lead list; the coder opens each page again before writing a fact):**
- **Uniwersytet SWPS, Wydział Psychologii w Katowicach:** both 2026/27 programme PDFs open. Psychologia, jednolite magisterskie, full-time,
  10 semesters; Psychologia, first cycle, full-time, 6 semesters. "nasze studia są płatne", no amount, no admission rules, no address.
- **Akademia Górnośląska im. Wojciecha Korfantego w Katowicach** (the new name of GWSH; ul. Harcerzy Września 1939 nr 3, 40-659 Katowice):
  `gwsh.pl` opens. The menu has Prawo, Psychologia, Fizjoterapia (long cycle) and Turystyka, Stosunki międzynarodowe, Pielęgniarstwo,
  Pedagogika, Informatyka, Logistyka, Finanse i rachunkowość and more (first cycle). Pielęgniarstwo: 3 years, full-time, confirmed.
  The 2026/27 price PDFs open, but the text does not say which number is full-time, and semester I is cheaper than the later ones.
- **Akademia Śląska** (seat ul. Rolna 43, Katowice; also teaches in Zabrze): `akademiaslaska.pl` opens. Architektura: first cycle, inżynier architekt,
  8 semesters, full-time, 5500 zł per semester. Wzornictwo: licencjat, 6 semesters, full-time, 4900 zł per semester (price page 2026/27).
  The teaching address and the entrance rules are **not** on the course pages (look at `wabiss_rekrutacja`).
- **Akademia WSB** (ul. Cieplaka 1C, 41-300 Dąbrowa Górnicza, a GZM town): course pages `wsb.edu.pl/kierunki/…-studia-i-stopnia.html` open; the old
  `rekrutacja.wsb.edu.pl` pages do not. Ratownictwo medyczne: full-time yes, monthly fees given (no year in the table), the length is not on the page.
- **WSTI Katowice: out tonight**, `wsti.pl` does not let automated tools read it (list it with AWF and ASP Katowice).

**Size: about 1–1.5 h, light on usage.** Order: **G0 → R1 + R2 (at the same time) → RC → T1 → T2 → W2 → SR**.
Target: **10–12 new private offers** (Katowice i okolice ~34). If usage gets tight: ship at least 7, skip T2 last, and list the rest for a later city
release. Never ship half an offer. No scoring change (rule 4). UAFM medical sources, Ignatianum, WSE and WSEI are **not** for tonight (Kraków; later).

**How to read pages (lesson from v4.13).** The Sonnet helpers could not open pages on their own at night. So the **coder** runs the web searches
(searches limited to the official domain work well: `gwsh.pl`, `akademiagornoslaska.pl`, `akademiaslaska.pl`, `wsb.edu.pl`, `swps.pl`) and
gives the found addresses to **web-fetch** helpers (4–6 pages per helper, several at the same time). An address that no search or page showed may be
refused, so search first. If a page is refused: do not go around the block, take another official page or skip the offer.

**Rules for every offer.** Format: copy `swps-psychologia-krakow`. Rule 3: no fact without an official page of the university opened tonight;
otouczelnie and similar only to find the page. Full-time (stacjonarne) first-cycle or long-cycle courses only. The university must be private and
the course taught in a GZM town (no Rybnik, Jaworzno, Bielsko-Biała, Cieszyn, Żywiec branches). `private: true`; `cost`: a yearly amount only if the
official table clearly says full-time and the year ("ok. 11 000 zł za rok (2026/27)" = two semesters added), else `"płatne"`; a discount price is never the cost.
A course that is free (e.g. the EU-funded Zarządzanie, International Business and Tourism) is skipped tonight. `requires`: matura subjects or an
exam only if a page says so, else the "sprawdź na stronie uczelni" note as in `swps-psychologia-krakow`. Length in semesters on the page may be written as years
(6 = 3, 7 = 3.5, 8 = 4, 10 = 5); length not on an official page = no offer. Pages only for 2026/27, or without a year: `status: "check"` + `statusNote`.
`url` = the official course page, `sourceId` = a new source (`asOf` 2026-12). Ids: `swps-kat-`, `ag-kat-` (Akademia Górnośląska; **not** `agh-`), `asl-`, `awsb-`.
New campuses go to `studia/data/db/pl/katowice/campuses.json`: real town in `city`, official `address`, `outside: true`, `status: "outside"`,
`region: "katowice"`. No address on an official page = no offer.

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec doc comments; if Szymon wrote about this plan, follow him.
- [x] **R1 (Sonnet, or the coder with web-fetch helpers, 25 min) SWPS + Akademia Górnośląska: 6–7 offers.**
  SWPS **Psychologia** jednolite (`psychologia`; one row only, not also the first cycle), page
  `swps.pl/images/Programy-studiow-2026/2026-2027_Katowice_Psychologia_JSM.pdf`; find the Katowice address on an official SWPS page.
  Akademia Górnośląska (`https://www.gwsh.pl/studia/<name>.html`): **Turystyka** (`turystyka`, no Katowice offer yet), **Stosunki międzynarodowe**
  (`ue`, none yet; only if full-time is confirmed for the Polish course), **Prawo** (`prawo`), **Fizjoterapia** (`rehabilitacja`), **Pielęgniarstwo** (`pielegniarstwo`),
  **Informatyka** (`software`) or **Zarządzanie** (`handel`, none yet, only if the page shows a marketing or trade path).
- [x] **R2 (same way, at the same time, 25 min) Akademia Śląska + Akademia WSB: 4–5 offers.**
  Akademia Śląska: **Architektura** (`architektura`, `akademiaslaska.pl/architektura_I_stopnia`), **Architektura wnętrz** (first cycle) or **Wzornictwo**
  (`projektowanie`, none yet; one of the two), prices from `akademiaslaska.pl/oplaty_wydzial_architektury_budownictwa_i_sztuk_stosowanych`. First find the teaching
  address and the entrance rules (`akademiaslaska.pl/wabiss_rekrutacja`).
  Akademia WSB (Dąbrowa Górnicza; list page `https://wsb.edu.pl/kandydat/studia-i-stopnia`): **Bezpieczeństwo narodowe** (`sluzby`,
  `wsb.edu.pl/kierunki/bezpieczenstwo-narodowe-studia-i-stopnia.html`), **Informatyka** (`software`; also `cyber`, none yet, only if the page has a
  cybersecurity path), **Ratownictwo medyczne** (`sluzby` + `medycyna`) only if a WSB page gives the length. Skip branches outside GZM.
- [x] **RC (Opus, 10 min) Check and write.** Open 4 offers at random against their page (at least 1 with an amount in `cost`, 1 Akademia Górnośląska,
  1 Dąbrowa Górnicza address). Drop any offer whose page does not say what the JSON says. Write `katowice/offers.json`, `katowice/campuses.json`,
  `sources.json`, and the `put(...)` lines in `tools/coverage_radar.py` (the script fails if a city offer has no field).
  Check: `syntax.mjs`, `run.mjs` (42 of 42, same top lists), radar. Commit: "Kompas Studia v4.14 P1: private Katowice i okolice offers (N)".
- [x] **T1 (Opus, 10 min) Test: "Tylko publiczne" hides private offers in the cities too.** In `tests/run.mjs` (the v4.13 T1 block counts only Kraków): a kid with
  `studyCities: ['Kraków','Katowice i okolice']` and `privateOk: 'nie'`: every private Katowice offer is `hidden` and not `reachable`, none is in `declarationHelp`
  or in the Katowice line of the saved file, and the public Katowice offers still show; with `'tak'` all are listed with the paid flag. Generic over
  `config.cities`, so Warszawa later is covered too. Print "private offers: N in Katowice i okolice, all hidden for 'nie'". Check: `run.mjs` exits 0.
- [x] **T2 (Opus, 10 min) Private counter in the city group.** Today the Kraków group shows "Uczelnie prywatne ({n}), wybrałeś tylko publiczne" for hidden private
  offers, but `cityGroups` (`studia/app.js` line 909) drops them without a word, so a kid cannot see that they exist. Add the same closed `<details>` with the
  **existing** key `app.card.private` under each picked city; a city with only hidden offers still gets its heading and the counter. No new UI key.
  Check: kid with "Tylko publiczne" + Katowice: card `turystyka` (if added) shows heading + counter; a kid without Katowice sees no change.
- [x] **W2 (Opus, 10 min, or one short Sonnet batch) ua lines** in `studia/i18n/ua/offers.json` (`name`, `requires.note`, `next`, and `cost`, `statusNote` if the
  v4.13 lines have them); reuse the names of the same Kraków courses; university names stay Polish. Check: `syntax.mjs`.
- [x] **SR (Opus, 20 min) Review and release 4.14.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py`, `snapshot` (**unchanged**: no test kid picked
  Katowice), `ui_text.py` (**unchanged**; if "Wszystkie miejsca" or another line changes, look why first), `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`; radar (Kraków 154
  unchanged, Katowice grows). Browser at 375 and 1280 px, three looks: kid with "Tak, jeśli warto" + Katowice i okolice: cards `psychologia`, `prawo`, `architektura`
  (public and private rows under "W mieście: Katowice i okolice", paid flag, `cost`), star one, compare, `#/rodzic`, save and load; same kid with "Tylko
  publiczne": private rows gone, counter shows. No console errors, no page wider than the screen.
  Version 4.14.0 in the four places, `dataVersion` today. Spec doc "Tab 1": short "Kompas Studia v4.14.0" section. Tick, set the release table row (both
  tables), push (`git pull --rebase` first). Note for v4.15 (usability): write down anything that hurt in the click-through.

**Done 21 Dec 2026 (4.14.0, coder notes).**
- G0: no mail about Kompas, no spec doc comments. Both questions below: the safest reading (Dąbrowa Górnicza is in; 2026/27 pages shown with "check").
- R1/R2: the coder searched; web-fetch helpers read the pages (some pages were refused: SWPS course PDF and offer page, AG fee PDFs and
  "rekrutacja krok po kroku", AWSB Ratownictwo, Akademia Śląska `wabiss_rekrutacja` (redirect loop)). Added, all `private: true`, `status: "check"`:
  `swps-kat-psychologia` (programme of the Katowice faculty: jednolite, 10 semesters, full-time; admission 2026/27 from the SWPS rules PDF:
  2 best written matura subjects, min. 120 pkt, `requiresSourceId`; "płatne"), Akademia Górnośląska `ag-kat-turystyka`, `-prawo`, `-fizjoterapia`,
  `-pielegniarstwo`, `-informatyka` ("płatne": the fee PDFs could not be read), Akademia Śląska `asl-architektura` (8 semesters, 11 000 zł a year 2026/27)
  and `asl-architektura-wnetrz` (card `projektowanie`, 6 semesters, 9600 zł a year; chosen over Wzornictwo because Wzornictwo there is fashion design),
  Akademia WSB `awsb-bezpieczenstwo-narodowe` (Dąbrowa Górnicza; length from the 2026 candidate guide, `durationSourceId`) and `awsb-kat-informatyka`
  (Katowice, ul. Wita Stwosza 11; cards `software` + `cyber`, Cyberbezpieczeństwo specialisation in Katowice). AWSB fees are monthly with no year: "płatne".
  Akademia Śląska campus = the university address on its fee page (ul. Rolna 43); no teaching address is on the course pages, so the campus name says "adres uczelni".
- Not added: AG Stosunki międzynarodowe (only part-time), AG Zarządzanie (no page tonight), AWSB Ratownictwo medyczne (page refused), WSTI (blocked).
- RC: 4 claims re-read by a second helper (Architektura wnętrz, the Akademia Śląska fee table, AG Informatyka, AWSB Informatyka Katowice): all match.
- T1: new block in `run.mjs`, generic over `config.cities`: "private offers: 10 in Katowice i okolice, all hidden for 'nie'" (also not in the helper or the saved file; public ones still show).
- T2: `cityGroups` keeps hidden private offers in a closed "Uczelnie prywatne ({n})" counter (existing key, no new UI key).
- SR: all tests pass; snapshot (30 kids) and `ui_text.py` (60 screens) unchanged, as expected. Radar: Kraków 154 unchanged, Katowice i okolice 23 → 33.
  Browser: kid A with Katowice i okolice, "tak" then "nie", 375 and 1280 px, three looks: rows, paid flag, cost, star, counter, `#/rodzic`; no page wider than the screen; the only console error is the visit counter, blocked in the test sandbox.
- Note for v4.15 (usability): the Katowice campus line still says "poza Krakowem: Katowice, trzeba się przeprowadzić" for every offer (already on U-A); the city choice
  ("Gdzie chcesz studiować?") is on `zasieg` and the private choice on `dlugosc`, two screens apart, so a kid who changes one may not find the other.

**Open for Szymon (the coder takes the safest reading if no answer):** (1) Does "Katowice i okolice" include **Dąbrowa Górnicza** (Akademia WSB)? It is a
GZM town, but not in the 18 Dec list of names. Safest: yes. (2) Private offers have only 2026/27 pages: show them now with the "check" mark? Safest: yes, as in v4.13.

#### v4.15 tasks (Usability 1: click-through at 375 px, top 5 fixes; planned 22 Dec 2026, 21:50)

**Planner notes.** `appVersion` 4.14.0 is pushed, so v4.15 is next. No mail about Kompas in the last 2 days, no comments in the spec doc,
so the two v4.14 safest readings stay (Dąbrowa Górnicza is in; 2026/27 pages with "check"). No UJ results in `kompas/tools/`.
**Tests at plan time (f03d9e2):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs`, `run.mjs` (13 private in Kraków, 10 in Katowice i okolice,
all hidden for "nie"; 33 Katowice offers on 25 cards), `liceum.mjs`, `ui_text.py` (60 screens) all pass. Radar: Kraków 154, Katowice i okolice 33, nothing below level 3.
**No data change, no scoring change, no new network call.** Screen and style work only.

**What the planner measured tonight (headless Chromium, 375 × 740 px, `?test`, persona A (kid 0), persona 7, persona A + "Katowice i okolice"
+ "tak" for private; all 18 flow screens + `rodzic` + `kalendarz`).** No page errors. Page width 375 on every screen (the old "1–3 px overflow"
note is **not** reproduced; drop it unless the coder sees it). The old "double back arrow" note is not reproduced either (only "← Pytania" on `kompas`). Found:
1. **Header overlaps on every screen at 375 px.** Chapter button "Wyniki" (x 168–223) lies under the save button (x 203–241), so it reads "Wyn";
   "EN" (x 306–336) lies under the look button (x 329–365). A kid cannot read or tap "Wyniki" and "EN" well.
2. **Tap targets below 44 px on every screen:** logo 28×28, chapter buttons 32 px tall, PL/UA/EN 30 px wide; on `kompas` the sticky tab bar
   (Kompas, Kierunki, Porównaj, Droga, Deklaracja, Kraków, Przyszłość, Plan, Plik) is 31 px tall and "← Pytania" 35 px.
3. **A kid who picked Katowice i okolice does not see it on `kompas`.** The compass story (22 800 px, about 31 phone screens) shows only Kraków
   ("Gdzie to jest" = KRAKÓW). The Katowice offers are only in "Cały raport" (`wyniki`), about 6 000 px down, under "W mieście: Katowice i okolice".
4. **City and private choices are two screens apart:** "Gdzie chcesz studiować?" is the 3rd chip group on `zasieg`, below the fold at 375 px
   (under two other chip groups); "Uczelnie prywatne?" is on `dlugosc`. A kid who changes one does not find the other (v4.14 note).
5. **Every Katowice campus line says "poza Krakowem: Katowice, trzeba się przeprowadzić"** (key `app.commute.outside`). For a city 1 h by train
   this sounds final and wrong (noted in v4.11, v4.12, v4.14).
Also seen, **not for tonight** (for v4.20 or later, keep in U-A): `kompas` story is 31 screens long; `wyniki` is 20 screens with 63 folds and
~200 tap targets below 36 px (mostly inline chips in folds); `sily` is 5 screens with a 780-character list of extra areas in one `.small` line;
the tab bar has 9 tabs and no hint that it scrolls sideways ("Deklaracja" is cut at the edge).

**Size: about 1–1.5 h, light on usage (no research helpers).** Order: **G0 → A0 → U1 → U2 → U3 → U4 → U5 → SR**. All Opus (one session).
If usage gets tight: ship U1 + U2 + U3 (the three that every kid or every Katowice kid hits), move U4 and U5 to v4.20 and say so. Never ship half a task.
**Shared styles:** `style.css`, `v11.css`, `skin-neon.css`, `skin-pop.css` are also used by Liceum, so U1/U2 must keep Liceum right:
run `liceum.mjs` and `liceum_ui.py` and look at Liceum at 375 px too.
**Polish app for test kids:** U1, U2 = layout only (texts the same: `ui_text.py` and `snapshot.mjs` **unchanged**). U3, U5 = only for kids with a
second city (no test kid has one: **unchanged**). **U4 is the one wanted change:** `ui_text.py` changes only on `zasieg` and `dlugosc` for the
3 kids (the city question moves); look at the diff, then `--update`. `snapshot.mjs` (export) **unchanged**.

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec doc comments; if Szymon wrote about this plan, follow him.
- [x] **A0 (Opus, 10 min) Re-run the click-through.** Small Playwright script in the scratchpad (not in the repo): 375 × 740, `?test`, persona A, persona 7,
  persona A + Katowice + "tak"; on every route print page height, page width, tap targets below 44 px, and header boxes that overlap. Confirm 1–5
  above. If something worse shows up, swap it in for U5 (write why). Keep the script for the SR check.
- [x] **U1 (Opus, 20 min) Header fits at 320–420 px.** Files: `kompas/studia/style.css` and/or `v11.css` (find the `header.top` rules), skins if they
  set header sizes. Idea (coder may choose a better one): under ~430 px the chapter buttons (Ja, Świat, Droga, Wyniki) take their own row under
  the logo/save/language/look row, full width, or the language buttons shrink into one group that does not touch the look button. No text change.
  Check: no two header boxes overlap at 320, 375, 414 px in the three looks (`?skin=neon`, `?skin=pop`, none) and dark mode; 1280 px looks as
  before; page width = screen width; Liceum header at 375 px also fine. Commit "Kompas Studia v4.15 U1: header fits on phones".
- [x] **U2 (Opus, 10 min) Tap targets at least 44 px.** Same CSS files: logo link, chapter buttons, PL/UA/EN, look and dark buttons, "← Pytania",
  and the sticky tab bar on `kompas` (`min-height: 44px`, more side padding where width < 44). Do not make chips in the `wyniki` folds bigger tonight.
  Check: A0 script shows no header or tab-bar target below 44 px; sticky tab bar still one row and still scrolls sideways; nothing wider than the
  screen. Commit "… U2: bigger tap targets".
- [x] **U3 (Opus, 20 min) Other picked cities on `kompas`.** In `studia/story.js`, in the "Gdzie to jest" (KRAKÓW) part, after the Kraków map: for each
  picked non-home city (use `studyCities(A, data)` and the same `cityGroups` logic as `studia/app.js` line 910, passed in through `ctx`) one short card:
  "Katowice i okolice: {n} kierunków dla twoich kart" + link "Zobacz w raporcie →" to the matching "W mieście: …" heading in `#/wyniki` (an anchor id on that
  `<section>` in `cardHtml`, or simply `#/wyniki` if anchors fight with the router). Count only offers that are shown (not hidden private ones). One new key
  `story.city_more` (pl/ua/en; ua "{city}: {n} напрямів для твоїх карток", en "{city}: {n} study offers for your cards") and one for the link if no existing
  "zobacz" key fits. A kid with only Kraków sees nothing new. Check: Katowice kid at 375 px sees the card and the link lands on the Katowice rows;
  persona A without Katowice: `ui_text.py` unchanged; `syntax.mjs` (key parity). Commit "… U3: picked cities shown on the compass".
- [x] **U4 (Opus, 15 min) City and private choices on one screen.** Move the "Gdzie chcesz studiować?" chip group from `vReach` (`zasieg`, `studia/app.js` ~line 742)
  to `vLength` (`dlugosc`, ~line 767), right after the private question ("Uczelnie prywatne?") and before "Skąd liczyć dojazd?". Same keys, same
  `data-city` handler, same rule (only cities with offers). No answer or scoring change. Check: `ui_text.py` diff = only `zasieg` (group gone) and `dlugosc`
  (group added) for the 3 kids, then `--update`; `snapshot.mjs` unchanged; `run.mjs` passes; at 375 px the city chips are visible after one short scroll on `dlugosc`.
  Commit "… U4: study city next to the private choice".
- [x] **U5 (Opus, 10 min) Softer line for campuses in other Polish cities.** In `commute(c)` (`studia/app.js` line 836): a campus with `region` (city files)
  gets a new key `app.commute.region` = "{city} (Katowice i okolice): dojazd albo mieszkanie na miejscu" (region name through `cityName(c.region, data)`;
  ua "{city} ({region}): доїзд або житло на місці", en "{city} ({region}): commute or live there"). **No travel minutes** (they come with sources in v4.21).
  Kraków-file `outside` campuses (Rzeszów, Nowy Sącz …) and campuses abroad keep their lines exactly. Check: Katowice kid sees the new line in "Cały raport";
  `ui_text.py` and `snapshot.mjs` unchanged; `syntax.mjs` key parity. Commit "… U5: softer line for Katowice i okolice".
- [x] **SR (Opus, 15 min) Review and release 4.15.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py`, `snapshot` (unchanged), `ui_text.py`
  (only the U4 change), `i18n_export.mjs`, `parent_print.py`; radar unchanged (no data). A0 script again: items 1–5 fixed or listed. Browser at 375 and
  1280 px, three looks, dark mode: persona A full flow (start → Pokaż wyniki), Katowice kid on `kompas` and `wyniki`, Liceum start screen at 375 px.
  No console errors (the visit counter blocked in the sandbox is fine), no page wider than the screen. Version 4.15.0 in the four places; **no `dataVersion`
  change** (no data). Spec doc "Tab 1": short "Kompas Studia v4.15.0" section. Tick, set the release table row (both tables), write the "not for tonight"
  items into U-A for v4.20, push (`git pull --rebase` first).

**Open for Szymon (the coder takes the safest reading if no answer):** (1) Move "Gdzie chcesz studiować?" from the `zasieg` screen to the `dlugosc`
screen, next to "Uczelnie prywatne?" (U4)? Safest: **yes** (it only moves; the answers and results stay the same). (2) Katowice campus line
"Gliwice (Katowice i okolice): dojazd albo mieszkanie na miejscu" instead of "poza Krakowem: Gliwice, trzeba się przeprowadzić" (U5)? Safest: **yes**, as written.

**Done 22 Dec 2026, night (coder): 4.15.0.** All tests pass: `syntax`, `run`, `liceum`, `liceum_ui.py` (79 unchanged), `snapshot` (30 kids unchanged),
`ui_text.py` (only `zasieg` and `dlugosc` for the 3 kids, updated for U4), `i18n_export`, `i18n_leaks`, `parent_print`. Radar unchanged (no data, no `dataVersion` change).
G0: no mail about Kompas, no doc comments. A0 confirmed items 1–5; nothing worse found.
- U1 + U2 (`v11.css`, end): under 600 px the chapter buttons take a full second row in the header (Studia and Liceum); logo, chapters, PL/UA/EN,
  save and look buttons are 44 px; on `kompas` the top bar pills and the sticky tab bar are 44 px (under 900 px). Header is now ~101 px tall on phones,
  so the results menu (`.rmenu`) sticks at 100 px and story steps start lower. 1280 px looks as before. A0 at 320/375/414/480/560 px, three looks and dark: no overlap, no target below 44 px in the header or tab bar, no page wider than the screen.
- U3: `story.city_more` (one/few/many) and `story.city_more_link`; a Katowice kid (A + Katowice + private "tak") sees "Katowice i okolice: 33 kierunki dla twoich kart"
  (distinct shown offers over all his cards, hidden private ones not counted) and the button opens `wyniki` on the first "W mieście: Katowice i okolice" rows (`data-citysec`, `pendingCity`).
- U4: "Gdzie chcesz studiować?" now on `dlugosc`, after "Uczelnie prywatne?". The note "Najwięcej kierunków pokazujemy w Krakowie…" stays on `zasieg` (about home places); re-read in v4.20.
- U5: `app.commute.region` for campuses with `region`; Kraków-file `outside` campuses and abroad unchanged.
- Note: the "1–3 px wider" on `wyniki` shows only during the 0.3 s slide-in of a new screen (transform), not after; not a bug.
- Note: in a loaded test file `zajecia` keeps "Dalej" off (the card sort position is not in the file); old behaviour, not changed.

#### U-A list (usability audit, open items for later usability releases; tab-bar item done in v4.20)
- `kompas` story is about 31 phone screens long (22 800 px); `wyniki` is about 20 screens with 63 folds.
- `wyniki`: about 200 tap targets below 36 px, mostly inline chips in the folds (not made bigger in v4.15).
- `sily`: 5 screens, the list of extra areas is one 780-character `.small` line.
- Phone header is now two rows (~101 px, sticky): check with the kids if it feels too tall; option: hide it on scroll down.


#### v4.16 tasks (Cities 3: Warszawa part 1; planned 23 Dec 2026, 21:50)

**Planner notes.** `appVersion` 4.15.0 is pushed, so v4.16 is next (19 Dec table). No mail about Kompas in the last 2 days and no comments in the
spec doc, so the v4.14 and v4.15 safest readings stay. No UJ results in `kompas/tools/` (UJ thresholds stay parked). München round 2 still waits for his yes.
**Tests at plan time (004a301):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (only `awf-wf`, `zse1-administracja` without url), `run.mjs`
(42 of 42; most often `zywienie` 6, `edukacja` 5, `historia-sztuki` 4; 13 private in Kraków, 10 in Katowice i okolice, all hidden for "nie"; 33 Katowice
offers on 25 cards), `liceum.mjs`, `ui_text.py` (60 screens) all pass. Radar: Kraków 154, Katowice i okolice 33, nothing below level 3.
**Public universities only tonight** (private Warszawa is v6.0). No scoring change (rule 4), no new network call (the city file is static, same origin).

**What the planner checked in the code tonight (so the coder does not have to look again).** The city loader, `tests/_data.mjs`, the radar columns,
the chip row, the story city card (U3) and the private counter are all generic over `config.cities` with `"db": true`. So Warszawa needs **only**
`"db": true` + a folder + offers. Two small things are **not** generic:
1. `tests/run.mjs` lines ~208–227: the v4.11 city block is written for `katowice` only (persona check, "all offers listed", export line, the printed line).
2. `commute(c)` (`studia/app.js` line 843) prints "{city} ({region}): dojazd albo mieszkanie na miejscu". For Warsaw campuses that reads
   **"Warszawa (Warszawa): …"** (town = region name). Needs one small rule.

**Lead pages from tonight's web search (the coder opens each page again before writing a fact; otouczelnie only to find pages):**
- WUM: Senate resolution 42/2026 with annexes on `rekrutacja-info.wum.edu.pl/sites/rekrutacja-info.wum.edu.pl/files/uchwala_senatu_42-2026.pdf`
  (+ `…_zalacznik.pdf`, `…_zalacznik_zalacznik_4.pdf`, `_9`, `_14`); check that it is for 2027/28 and which annex has which course.
- UW: resolutions in `monitor.uw.edu.pl` (e.g. `M.2026.176.U.278.pdf`, `M.2026.178.U.280.pdf`, `M.2026.249.U.315.pdf`, and "Załącznik nr 4" of 7830);
  course pages on `irk.uw.edu.pl` (search per course).
- PW: Senate resolutions on `bip.pw.edu.pl` (two PDFs found, one is likely 2027/28); the 2026/27 course list PDF on `pw.edu.pl/sites/default/files/2026-05/…`.
- SGH: `sgh.waw.pl/oferta-edukacyjna/studia-licencjackie` and the recruitment rules PDF (`…/2025-09/informator-zasady-rekrutacji-studia-licencjackie.pdf`
  is for an older year; find the 2027/28 one). Note: SGH counts matura points the same way for its courses; one rule may serve all SGH offers.

**Size: about 1–1.5 h, light on usage.** Order: **G0 → M1 → R1 + R2 (at the same time) → RC → W2 → SR**.
Target: **14–16 new public offers.** "~15" is a ceiling, not a must. If usage gets tight: ship at least 10 (one per university at least) and list the rest
for v4.18. Never ship half an offer.

**How to read pages (lesson from v4.13/v4.14).** Sonnet helpers could not open pages on their own at night. So the **coder** runs the web searches
(searches limited to the official domain: `uw.edu.pl`, `irk.uw.edu.pl`, `pw.edu.pl`, `bip.pw.edu.pl`, `sgh.waw.pl`, `wum.edu.pl`) and gives the found
addresses to **web-fetch** helpers (4–6 pages each, several at the same time); a Sonnet helper may turn the read text into offer JSON. If a page is
refused: do not go around the block, take another official page or skip the offer.

**Rules for every offer.** Format: copy `us-psychologia` (Katowice). Full-time (stacjonarne) first-cycle or long-cycle courses in Warsaw only
(no PW Płock branch, no UW Białystok/other towns). Per offer: `name`, `institution` (official Polish name), `kind`, `level`, `durationYears`, `campus`, `cards`,
`requires` (matura subjects from the **2027/28** rules; only 2026/27 out → `status: "check"` + `statusNote`), `next` (only if a page says it), `url`
(official course or recruitment page), `sourceId` (new source in `sources.json`, `asOf` 2026-12). Length in semesters → years (6 = 3, 7 = 3.5, 8 = 4, 10 = 5,
12 = 6). For WUM regulated courses, if no WUM page gives the length, the national standards regulation may be the length source (same as v4.12 question 1).
Ids with prefix `uw-`, `pw-`, `sgh-`, `wum-`, unique across all cities. **New campuses** in `studia/data/db/pl/warszawa/campuses.json`: `city: "Warszawa"`,
`region: "warszawa"`, official `address`, `outside: true`, `status: "outside"` (same shape as `us-kat-wns`). No address on an official page = no offer.
Cards first: the ones kids pick most (`zywienie`, `edukacja`, `historia-sztuki`), then big cards with many Kraków offers.

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec doc comments; if Szymon wrote about this plan, follow him.
- [x] **M1 (Opus, 15 min) Warszawa switched on + the two non-generic spots.** Files: `studia/data/config.json` (`"db": true` on `warszawa`),
  `studia/data/db/pl/warszawa/{offers,campuses}.json` (new, start `[]`), `tests/run.mjs` (turn the v4.11 Katowice block into a loop over every
  `config.cities` entry with `db` and not `home`: same persona check with `studyCities: ['Kraków', <city>]`, "all offers listed", export line, and one printed
  line per city, e.g. "cities: N offers in Warszawa, on M cards"; keep the Katowice line text the same), `studia/app.js` `commute(c)`: when `c.city` equals
  the region name, use a new key `app.commute.region_same` = "{city}: dojazd albo mieszkanie na miejscu" (ua "{city}: доїзд або житло на місці",
  en "{city}: commute or live there"); Katowice-area lines unchanged. Keys in `studia/i18n/{pl,ua,en}.json` (Opus writes the 3 strings; no Sonnet call).
  Check: `syntax.mjs` (key parity), `run.mjs` passes with an empty Warszawa file (the loop must skip a city with 0 offers without failing; the chip row
  shows no Warszawa chip while it has no offers). Commit "Kompas Studia v4.16 M1: Warszawa switched on, city tests for every city".
- [x] **R1 (coder + web-fetch helpers, 25 min) Uniwersytet Warszawski + SGH: 8–9 offers.**
  UW: **Pedagogika** (`edukacja`, top card), **Historia sztuki** (`historia-sztuki`, top card), **Psychologia** (`psychologia`), **Prawo** (`prawo`),
  **Dziennikarstwo i medioznawstwo** (`media`), **Informatyka** (`software`), **Stosunki międzynarodowe** or **Europeistyka** (`ue`), **Filologia angielska**
  (`jezyki`, only if time is left). SGH (Szkoła Główna Handlowa w Warszawie): **Finanse i rachunkowość** (`finanse`), **Zarządzanie** or **Ekonomia** (`handel`
  only if the page shows a trade/marketing path, else skip). Campus addresses from the faculty contact pages (UW Krakowskie Przedmieście 26/28 is the seat,
  not always where classes are: use the faculty address the course page or faculty page gives).
- [x] **R2 (same way, at the same time, 25 min) Politechnika Warszawska + WUM: 6–7 offers.**
  PW: **Architektura** (`architektura`; drawing exam note like `pols-architektura`), **Automatyka i robotyka** or **Automatyka, robotyka i informatyka przemysłowa**
  (`automatyka`), **Inżynieria biomedyczna** (`inz-biomed`), **Energetyka** (`energetyka`), **Mechatronika** or **Mechanika i budowa maszyn** (`mechanika`, only if time
  is left). WUM: **Dietetyka** (`zywienie`, top card), **Kierunek lekarski** (`medycyna`), **Farmacja** (`farmacja` + `laboratorium` like `sum-farmacja`),
  **Fizjoterapia** (`rehabilitacja`, only if time is left).
- [x] **RC (Opus, 10 min) Check and write.** Open 4 offers at random against their page (at least 1 WUM with the length, 1 PW with the matura rule, 1 campus
  address). Drop any offer whose page does not say what the JSON says. Write `warszawa/offers.json`, `warszawa/campuses.json`, `sources.json`, and the
  `put(...)` lines in `tools/coverage_radar.py` (fields as for the Katowice twins: `us-…` → same field; the script fails if a city offer has no field; the new
  "Warszawa items" column comes by itself). Check: `syntax.mjs`, `run.mjs` (42 of 42, same top lists; new line "cities: N offers in Warszawa"), radar.
  Commit "Kompas Studia v4.16 W1: Warszawa offers (N)".
- [x] **W2 (Opus, 10 min, or one short Sonnet batch) ua lines** in `studia/i18n/ua/offers.json` (`name`, `requires.note`, `next`, `statusNote` if set); reuse the
  Ukrainian names of the same Kraków/Katowice courses; university names stay Polish. Mechanical, only because `syntax.mjs` requires it. Check: `syntax.mjs`.
- [x] **SR (Opus, 20 min) Review and release 4.16.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py`, `snapshot` (**unchanged**: no test kid picks a
  city), `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`, radar (Kraków 154 and Katowice 33 unchanged, Warszawa new). **`ui_text.py`: the one wanted
  change** is the new "Warszawa" chip in "Gdzie chcesz studiować?" on `dlugosc` for the 3 kids (and the "Wszystkie miejsca" count only if it changes;
  look why first); look at the diff, then `--update`.
  Browser at 375 and 1280 px, three looks: persona A + Warszawa picked: chip on `dlugosc`, the story card "Warszawa: N kierunków…" on `kompas` (U3) and its
  link, card `edukacja` and `medycyna` rows under "W mieście: Warszawa", campus line "Warszawa: dojazd albo mieszkanie na miejscu" (not "Warszawa (Warszawa)"),
  star one, compare, `#/rodzic`, save and load the file (`studyCities` comes back); persona A + Katowice + Warszawa: both city groups. No console errors (the
  visit counter blocked in the sandbox is fine), no page wider than the screen.
  Version 4.16.0 in the four places, `dataVersion` today. Spec doc "Tab 1": short "Kompas Studia v4.16.0" section. Tick, set the release table row
  (both tables), push (`git pull --rebase` first). Note for v4.17/v4.20: write down anything that hurt in the click-through.

**Done 23 Dec 2026 (night run, 4.16.0).** No mail from Szymon about Kompas and no spec-doc comments, so the safest readings were taken (same
campus words as Katowice, without the bracket; public universities only). The coder ran the searches and gave the pages to web-fetch helpers
(7 helpers, all pages opened tonight); no Sonnet call was needed (ua lines written by Opus).
- M1: `"db": true` on `warszawa`, empty files first; `run.mjs` city block is now one loop over every `db` city (a city with 0 offers is
  skipped; new check: picking one city shows no offer of another city); `commute(c)`: new key `app.commute.region_same` (pl/ua/en) when the
  town is the region name.
- R1 (UW, 6 offers, all `check`: the IRK course pages are for 2026/27; the 2027/28 rules are in Senate resolution 278, annex 1, a 2 MB PDF
  the helpers could read only up to the table of contents): Historia sztuki, Psychologia, Stosunki międzynarodowe, Prawo, Informatyka,
  Dziennikarstwo i medioznawstwo. Campuses: Kampus Główny (Krakowskie Przedmieście 26/28; Prawo also on Powiśle, Dziennikarstwo also Nowy
  Świat 69 and Dobra 55), Wydział Psychologii (Banacha 2D), WMIM (Banacha 2). For Historia sztuki and Stosunki międzynarodowe the full list
  of the extra subject was not on the page, so `requires` has only the note (no `countFrom`, the app shows no subject check).
- R2 (PW 3 + WUM 3, `sourced`, 2027/28 rules): PW Architektura (jednolite, 12 semesters, drawing aptitude test, two subject groups; Koszykowa 55),
  Automatyka i robotyka and Inżynieria biomedyczna (both 7 semesters, Wydział Elektroniki i Technik Informacyjnych, Nowowiejska 15/19; matura
  weights from Tabela 2.1 of annex 2 to resolution 294/LI/2026: column order read twice by two helpers). WUM Kierunek lekarski (6 years, annex 9 of
  resolution 42/2026), Farmacja (11 semesters, annex 6; Wydział Farmaceutyczny, Banacha 1), Dietetyka (3 years, 2027/28 criteria on wum.edu.pl;
  address = Wydział Nauk o Zdrowiu dziekanat, Żwirki i Wigury 61). Second keys `requiresSourceId` point to the rule documents.
- **Moved to v4.18:** UW Pedagogika (the IRK link returned the general listing twice; `edukacja` is still without a Warsaw offer), SGH Finanse i
  rachunkowość (pages read only as summaries; no year, two different subject lists; `ssl-oferta.sgh.waw.pl` refuses reading), PW Energetyka
  (Wydział MEiL address not on a page read tonight), PW Mechatronika, WUM Fizjoterapia, UW Filologia angielska (time).
- RC: checked against the pages: WUM lekarski length (two pages: 6 years / 12 semesters), PW Automatyka matura rule (table read twice), EiTI
  address, Dziennikarstwo extra-subject list. Two PW offers had no career line on the page: `next` uses page facts instead (one diploma gives
  both titles; the two specialties).
- SR: all tests pass (syntax, run 42 of 42 with the same top lists, "cities: 12 offers in Warszawa, on 13 cards", liceum, liceum_ui unchanged,
  snapshot unchanged, i18n_leaks, i18n_export, parent_print); `ui_text.py` changed only on `dlugosc` for the 3 kids (the new "Warszawa" chip;
  text checked, then `--update`). Radar: Kraków 154 and Katowice i okolice 33 unchanged, Warszawa 12, nothing below level 3. Click-through
  with persona A + Warszawa (+ Katowice in the plain look) at 375 and 1280 px in three looks: chip on `dlugosc`, story card "Warszawa: 12
  kierunków dla twoich kart", "W mieście: Warszawa" groups, 21 campus lines "Warszawa: dojazd albo mieszkanie na miejscu", none with a
  bracket, star works; no console errors, no page wider than the screen.
- Note for v4.17/v4.20: on a phone the Warsaw group comes after the Katowice group under each card, so the results page grows again
  (U-A: `wyniki` length); a city filter (v4.20) will help.

**Open for Szymon (the coder takes the safest reading if no answer):**
(1) Warsaw campus line: "Warszawa: dojazd albo mieszkanie na miejscu" (same words as Katowice, without the bracket)? A daily trip from Kraków to Warsaw is
long, so another option is "Warszawa: zwykle mieszkanie na miejscu". Safest: **the same words as Katowice** (no new claim; travel minutes come in v4.21).
(2) Public universities only in Warsaw for now (UW, PW, SGH, WUM; SGGW, UKSW, APS, ASP, AWF later in v4.18)? Safest: **yes**.


#### v4.17 tasks (Graphics 1: city line drawings + Gemini brief R04; planned 24 Dec 2026, 21:50)

**Planner notes.** `appVersion` 4.16.0 is pushed, so v4.17 is next (19 Dec table). No mail about Kompas in the last 2 days and no comments in the
spec doc, so the v4.16 safest readings stay (Warsaw campus line = same words as Katowice; public universities only). No UJ results in `kompas/tools/`
(UJ thresholds stay parked). München round 2 still waits for his yes.
**Tests at plan time (81e7aa0):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (only `awf-wf`, `zse1-administracja` without url), `run.mjs`
("cities: 12 offers in Warszawa, on 13 cards"), `liceum.mjs`, `ui_text.py` (60 screens unchanged) all pass. Radar: nothing below level 3.
**No data change, no scoring change, no new network call** (drawings are inline SVG in a JS file, like `illus.js`; no image download, no font).
No Sonnet call needed (the only possible new text is aria-free; see G2). Opus does all of it.

**What the planner checked in the code tonight (so the coder does not have to look again).**
- City chips: `studyCityChips()` in `studia/app.js` (~line 744), on the `dlugosc` screen. Kraków is a disabled pressed chip; other cities show only when
  they have offers (today Katowice i okolice, Warszawa). Chips are `.chip` (`style.css` line 46: `min-height: 44px`, padding 9 px 14 px).
- City headings: "W Krakowie" = `app.card.in_krakow` at `app.js` ~949 (card detail / `wyniki`), ~1567 and ~1596 (side panel);
  other cities = `app.card.in_city` at ~950 in `<section class="grp citysec" data-citysec="…">`.
- Story city card (v4.15 U3): `story.js` ~259, `.citymore .pcard` ("Katowice i okolice: 33 kierunki…").
- Existing line style: `studia/illus.js` (helpers `draw`, `P`; stroke colours `var(--ink)`, `var(--l0)`…; class `dl` draws itself once, reduced motion
  shows it at once). Hero CSS: `style.css` ~428 ("Hero art": calm skin shows the painted image, neon/pop keep the line drawing).
- Export (`core/export.js` line 60) and the parent print page are text only: **drawings stay out of both** (snapshot and `parent_print.py` unchanged).

**Style for the drawings (from the Style Book in `studia/art/TASK_FOR_GEMINI.md`, made small):** one uniform ink line with rounded ends and corners,
no hatching, no tiny parallel lines, no text or letters, lots of empty space. Colours only from the app tokens (`var(--ink)` for the line, one accent
fill at 15–20 % like the "wash" layer; Kraków teal `--l0`-style, others from the existing line palette), so dark theme and the neon/pop skins recolour
by themselves. Each drawing must still read at **20 px tall** (test it at that size): 3–7 paths, no detail under 1.5 px.

**Size: about 1–1.5 h, light on usage.** Order: **G0 → G1 → G2 → G3 → G4 → SR**. If usage gets tight: ship G1 + G2 + G4 (chips + brief) and move G3
(headings) to v4.20; never ship a half-drawn city (all 5 drawings or the chips stay plain).

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec doc comments; if Szymon wrote about this plan, follow him.
- [x] **G1 (Opus, 25 min) Five city drawings.** New file `studia/cityart.js`: `export const CITYART = { 'Kraków': …, 'Katowice i okolice': …,
  'Warszawa': …, 'Wrocław': …, 'Poznań': … }` keyed by the city `name` in `data/config.json` → `cities` (so a new city needs one entry). Each value is a small
  inline SVG string (`viewBox="0 0 48 32"`, `aria-hidden="true"`, `focusable="false"`, `class="cityart"`, `stroke="currentColor"` or token vars,
  `fill="none"` except one wash shape). Subjects: **Kraków = Wawel** (cathedral domes + castle wall on the hill), **Katowice i okolice = Spodek**
  (the flying-saucer hall: a flat dish on a cone), **Warszawa = PKiN** (stepped tower with the spire), **Wrocław = Ratusz** (Gothic town hall: steep
  gable + slim tower), **Poznań = Ratusz** (Renaissance town hall: tall tower over a long arcaded front). Draw them by hand from the general shape
  (these are public buildings; no copied photo or artwork). All 5 now, so v4.19 (Wrocław) and v6.0 (Poznań) only add data.
  A small helper `cityArt(name)` returns `''` for an unknown name (abroad, Gdańsk, Rzeszów: no drawing, no error).
  Check: `node kompas/tests/syntax.mjs` (the new file must parse; add it to the script list if `syntax.mjs` keeps one). Look at all 5 in the browser at
  20 px and 40 px tall, light and dark. Commit "Kompas Studia v4.17 G1: five city line drawings".
- [x] **G2 (Opus, 15 min) Drawings on the city chips.** `studyCityChips()`: put `cityArt(v)` before the city name inside each chip (also the disabled
  Kraków chip). CSS in `style.css` (shared file: Liceum uses it too, so scope it: `.chip .cityart { height: 20px; width: 30px; vertical-align: -5px;
  margin-right: 6px; }`); a pressed chip has `color: var(--bg)` on the accent, so the line must use `currentColor` there to stay visible.
  **No new text**: the drawing is `aria-hidden`, the chip name and `aria-pressed` stay as they are, so `ui_text.py` must stay **unchanged** (if it changes,
  find why before any `--update`). Chip height stays ≥ 44 px; at 320 and 375 px the three chips wrap, nothing wider than the screen.
  Commit "Kompas Studia v4.17 G2: city drawings on the study city chips".
- [x] **G3 (Opus, 15 min) Drawings on the city headings.** The `<h4>` at `app.js` ~949 ("W Krakowie") and ~950 ("W mieście: …") get the drawing at the
  left (`.grp h4 .cityart { height: 24px; … }`, flex with a gap); the side panel headings (~1567, ~1596) too. The story city card (`story.js` ~259) gets
  a bigger one (~40 px) above its line. Heading text stays exactly as today (Polish snapshot and `ui_text.py` unchanged). Not in the export, not in print
  (`@media print { .cityart { display: none } }` if the print page shows these headings). Commit "Kompas Studia v4.17 G3: city drawings on city headings".
- [x] **G4 (Opus, 15 min) Gemini brief R04.** In `studia/art/TASK_FOR_GEMINI.md`: replace "Current task — none open" with **"Current task — R04:
  three screen illustrations"**, written for Szymon to send (the coder does **not** mail Gemini). The three screens: **`dlugosc`** (where and how long to
  study: now holds the city and private choice; theme: a few roads to distant town silhouettes, no real landmark copied), **`pewnosc`** (how sure you are:
  a path in light fog), **`wartosci`** (what matters to you: a few objects on a table/shelf). For each: what the screen asks (1 line), the mood, the size
  (PNG, 2× display: about 1040 × 600, light background `#f6f3ee`; dark versions in a later round), the Style Book rules (they apply as written), "no text,
  no letters", and where it will go (it replaces the line drawing from `illus.js` in the calm skin only, like the start hero). Mail subject
  `[Kompas×Gemini] R04 screen illustrations`. Add a line to "Next rounds" (R04 = these 3; the other 7 question screens in R04b) and one to "Log"
  ("2026-12-2x — R04 written by Claude (v4.17), waiting for Szymon to send"). Commit "Kompas Studia v4.17 G4: Gemini brief R04".
- [x] **SR (Opus, 15 min) Review and release 4.17.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py` (shared CSS: Liceum must be unchanged),
  `snapshot` (**unchanged**), `ui_text.py` (**unchanged**: no wanted text change in this release), `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`, radar.
  Browser at 320, 375 and 1280 px, three looks (`?skin=neon`, `?skin=pop`, none) and dark: persona A + Katowice + Warszawa picked: chips on `dlugosc`
  (drawings visible on pressed and unpressed chips, ≥ 44 px), story city cards on `kompas`, "W Krakowie" / "W mieście: …" headings on `wyniki` and in the
  side panel, UA and EN once (no layout break). Persona A alone (Kraków only): only the Wawel drawing. No console errors (the visit counter blocked in the
  sandbox is fine), no page wider than the screen. Save one 375 px screenshot of the chip row for the spec doc note (not in the repo).
  Version 4.17.0 in the four places (`dataVersion` unchanged: no data change). Spec doc "Tab 1": short "Kompas Studia v4.17.0" section. Tick, set the
  release table row (both tables), push (`git pull --rebase` first). Note for v4.20: anything that hurt in the click-through.

**Open for Szymon (the coder takes the safest reading if no answer):**
(1) Landmarks: Wawel, Spodek, Pałac Kultury, and the town halls of Wrocław and Poznań? Safest: **yes, these five**.
(2) R04 screens: `dlugosc` (cities), `pewnosc` (certainty), `wartosci` (values)? Safest: **these three**; he sends the mail to Gemini when he likes.

**Done 24 Dec 2026 (4.17.0), coder notes.** G0: no mail about Kompas in the last 2 days, no answer to the plan, so the safest readings (these five
landmarks, these three R04 screens). G1: `cityart.js` (48 × 32, 3–4 paths, stroke 2.4 = 1.5 px at 20 px tall; line `currentColor`, wash = city colour
at 20 %: Kraków `--l0`, Katowice `--l1`, Warszawa `--l2`, Wrocław `--l4`, Poznań `--l5`). G2 and G3 went into one commit (same few lines). CSS scoped to
`.cityart`, `.cityh`, `.citymore` (Liceum has none of them; `liceum_ui.py` unchanged); `@media print` hides the drawings. Click-through: kid 0 with
Katowice + Warszawa and kid 0 alone, 320 / 375 / 1280 px, calm / neon / pop, light and dark, plus UA and EN: no page wider than the screen, chips ≥ 44 px,
no console errors (only the blocked visit counter). All tests pass, snapshot and `ui_text.py` unchanged, radar: nothing below level 3.
**Note for v4.20:** the disabled Kraków chip looks dim in the neon skin (old, not from this release); a pressed chip's wash uses the chip text colour
(the city colour on the accent background was hard to see).


#### v4.18 tasks (Cities 4: Warszawa part 2; planned 25 Dec 2026, 21:50)

**Planner notes.** `appVersion` 4.17.0 is pushed, so v4.18 is next (19 Dec table). No mail about Kompas in the last 2 days and no comments in the
spec doc, so the v4.16 and v4.17 safest readings stay (Warsaw campus line = same words as Katowice; public universities only; the five landmarks).
No UJ results in `kompas/tools/` (UJ thresholds stay parked). München round 2 still waits for his yes.
**Tests at plan time (1e952e0):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (13 scripts, 51 data files; only `awf-wf`, `zse1-administracja` without url),
`run.mjs` (42 of 42; most often `zywienie` 6, `edukacja` 5, `historia-sztuki` 4; "cities: 33 offers in Katowice i okolice, on 25 cards", "cities: 12 offers in
Warszawa, on 13 cards"), `liceum.mjs`, `ui_text.py` (60 screens unchanged) all pass. Radar: Kraków 154, Katowice i okolice 33, Warszawa 12, nothing below level 3.
**Public universities only** (private Warszawa is v6.0). No scoring change (rule 4), no new network call, no code change expected: Warszawa is already on
(`"db": true`), the city tests loop over every city, and `cityart.js` already has PKiN. So tonight is **data only** (+ the ua lines).

**Warsaw cards today (12 offers):** historia-sztuki, psychologia, ue, prawo, software, media (UW); architektura, automatyka, inz-biomed (PW); medycyna,
farmacja + laboratorium, zywienie (WUM). **Gaps that a big Warsaw public university clearly teaches**, in the order below (top card `edukacja` first).

**Lead pages from tonight's web search (the coder opens each page again before writing a fact; otouczelnie and similar only to find pages):**
- UW: `rekrutacja.uw.edu.pl/akty-prawne/akty-prawne-2027-2028/` (list of the 2027/28 acts) and annex 1 of Senate resolution 278:
  `monitor.uw.edu.pl/Lists/Uchway/Attachments/7830/Za%C5%82%C4%85cznik%20nr%201.pdf` (big PDF; last time read only up to the table of contents). Course pages on `irk.uw.edu.pl`.
- SGH: English admission page for Polish citizens `sgh.waw.pl/en/educational-offer/first-cycle-studies/admission-polish-citizens-first-cycle-studies-bachelors-degree`
  and `sgh.waw.pl/en/admissions-step-step-undergraduate-studies-polish-citizens` (one SGH rule likely serves all SGH courses). `ssl-oferta.sgh.waw.pl` refused reading in v4.16: do not retry it.
- PW MEiL (for Energetyka, Lotnictwo, Mechanika): `meil.pw.edu.pl/MEiL/Kontakt` and `meil.pw.edu.pl/MEiL/Wydzial/Dziekanat` (address), `meil.pw.edu.pl/MEiL/Studia`;
  matura weights: annex 2 to PW resolution 294/LI/2026 (already a source from v4.16, Tabela 2.1).
- WUM: `rekrutacja-info.wum.edu.pl/fizjoterapia/jednolite-studia-magisterskie-stacjonarne/kryteria`,
  `rekrutacja-info2.wum.edu.pl/pielegniarstwo/studia-i-stopnia-stacjonarne/kryteria`, annexes of resolution 42/2026 (already a source; e.g. `…_zalacznik_zalacznik_12.pdf`). Check each page says 2027/28.
- SGGW (new university, prefix `sggw-`): Senate resolution 96 on 2027/28 recruitment `sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96_rek-2027_28-tj.pdf` with annexes
  `…96a…zal_1a.pdf`, `…96c…zal_2.pdf`, `…96d…zal_3.pdf`; course list `sggw.edu.pl/rekrutacja/studia-licencjackie-inzynierskie-jednolite-magisterskie/…/studia-i-stopnia-i-jednolite-magisterskie/`.

**Size: about 1–1.5 h, light on usage.** Order: **G0 → R1 + R2 + R3 (at the same time) → U278 (only if time) → RC → W2 → SR**.
Target: **14–16 new public offers** (ceiling 18). If usage gets tight: ship at least 10 (the 3 moved ones first if their pages open) and list the rest for a
later city release. Never ship half an offer. **U278 is optional**: if annex 1 does not read in 10 minutes, keep the 6 UW offers on `check` and move on.

**How to read pages (same as v4.16, it worked: 7 helpers, all pages opened).** The **coder** runs the web searches (limited to the official domain:
`uw.edu.pl`, `irk.uw.edu.pl`, `rekrutacja.uw.edu.pl`, `pw.edu.pl`, `meil.pw.edu.pl`, `sgh.waw.pl`, `wum.edu.pl`, `sggw.edu.pl`) and gives the found addresses to
**web-fetch** helpers (4–6 pages each, several at the same time); a Sonnet helper may turn the read text into offer JSON. If a page is refused: do not go
around the block, take another official page or skip the offer.

**Rules for every offer (same as v4.16).** Copy the shape of `uw-psychologia` / `wum-dietetyka`. Full-time (stacjonarne) first-cycle or long-cycle courses in
Warsaw only. Per offer: `name`, `institution` (official Polish name), `kind`, `level`, `durationYears`, `campus`, `cards`, `requires` (from the **2027/28**
rules; only 2026/27 out → `status: "check"` + `statusNote`), `next` (only if a page says it), `url` (official course or recruitment page), `sourceId`
(+ `requiresSourceId` for a rule document), `asOf` 2026-12. Semesters → years (6 = 3, 7 = 3.5, 8 = 4, 10 = 5, 11 = 5.5, 12 = 6). New campuses in
`warszawa/campuses.json` with `city: "Warszawa"`, `region: "warszawa"`, official `address`, `outside: true`, `status: "outside"`. No address on an official page = no offer.
Reuse an existing campus if the address is the same (e.g. WUM Żwirki i Wigury 61, UW Kampus Główny).

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec doc comments; if Szymon wrote about this plan, follow him.
- [x] **R1 (coder + web-fetch helpers, 25 min) Uniwersytet Warszawski: 5–6 offers.** **Pedagogika** (`edukacja`, top card, moved from v4.16: if the IRK link
  gives the general listing again, find the faculty page of Wydział Pedagogiczny or the course in the 2027/28 acts), **Filologia angielska** or **Anglistyka**
  (`jezyki`, moved), **Socjologia** (`spoleczenstwo`), **Historia** (`historia`), **Geografia** (`geografia`), **Ukrainistyka** / Filologia ukraińska (`ukraina`
  + `jezyki` like the UKEN offer; type A in the Ukraine stream only if the page says so; only if time is left). Campus = the faculty address on the faculty page.
- [x] **R2 (same way, at the same time, 25 min) Politechnika Warszawska + SGH: 5–6 offers.** PW (MEiL): **Energetyka** (`energetyka`, moved; MEiL address
  from the Kontakt page), **Lotnictwo i kosmonautyka** (`lotnictwo`), **Mechanika i budowa maszyn** or **Mechatronika** (`mechanika`, moved); PW, only if time:
  **Inżynieria środowiska** (`woda`) or **Logistyka** (Wydział Transportu, `logistyka`). SGH (Szkoła Główna Handlowa w Warszawie): **Finanse i rachunkowość**
  (`finanse`, moved; one SGH rule page with the year is enough for `requires`, else `check`), **Zarządzanie** (`handel` only if the page shows a trade or marketing
  path, else skip). SGH campus: al. Niepodległości 162 only if an official page gives it.
- [x] **R3 (same way, at the same time, 20 min) WUM + SGGW: 3–4 offers.** WUM: **Fizjoterapia** (`rehabilitacja`, moved; jednolite, length from the WUM page or
  the national standard as in v4.12), **Pielęgniarstwo** (`pielegniarstwo`, 1st cycle). SGGW (Szkoła Główna Gospodarstwa Wiejskiego w Warszawie, new source):
  **Weterynaria** (`weterynaria`, jednolite; rule from resolution 96 and its annexes), **Dietetyka** or **Technologia żywności i żywienie człowieka** only if time is
  left (`zywienie` already has WUM, so last). SGGW campus: ul. Nowoursynowska 166 only if an official page gives it.
- [ ] **U278 (moved to a later release) (Opus, 10 min, only if time is left after R1–R3) UW 2027/28 rules for the 6 UW `check` offers.** Open annex 1 of resolution 278 (link above), or the
  per-course pages in `rekrutacja.uw.edu.pl/akty-prawne/akty-prawne-2027-2028/`. For each of the 6 offers where the 2027/28 matura subjects are read: set `requires`
  from it, `status: "sourced"`, drop `statusNote`, `requiresSourceId` = the new source. If not read in 10 minutes: leave all 6 as they are (no half change).
  Note: a changed `requires` can change the subject check only for kids who pick Warszawa; no test kid does, so the snapshot stays unchanged.
- [x] **RC (Opus, 10 min) Check and write.** Open 4 offers at random against their page (at least 1 moved offer, 1 SGGW rule, 1 MEiL or WUM length, 1 campus
  address). Drop any offer whose page does not say what the JSON says. Write `warszawa/offers.json`, `warszawa/campuses.json`, `sources.json`, and the `put(...)`
  lines in `tools/coverage_radar.py` (same field as the Kraków twin; the script fails if a city offer has no field). Check: `syntax.mjs`, `run.mjs` (42 of 42, same
  top lists; "cities: N offers in Warszawa, on M cards" grows), radar. Commit "Kompas Studia v4.18 W1: Warszawa offers (N)".
- [x] **W2 (Opus, 10 min, or one short Sonnet batch) ua lines** in `studia/i18n/ua/offers.json` (`name`, `requires.note`, `next`, `statusNote` if set); reuse the Ukrainian
  names of the same Kraków/Katowice courses; university names stay Polish. Mechanical, only because `syntax.mjs` requires it. No new UI key is expected (if one is
  needed: pl, ua, en). Check: `syntax.mjs`. (W1 and W2 may be one commit, as in v4.16.)
- [x] **SR (Opus, 15 min) Review and release 4.18.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py`, `snapshot` (**unchanged**: no test kid picks a city),
  `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`, radar (Kraków 154 and Katowice 33 unchanged, Warszawa grows). **`ui_text.py`: expected unchanged**
  (the Warszawa chip is already there; the 3 kids pick no city). If it changes, find why before any `--update`.
  Browser at 375 and 1280 px, plain look + one skin: persona A + Warszawa picked: story card "Warszawa: N kierunków…" on `kompas`, card `edukacja` and
  `weterynaria` rows under "W mieście: Warszawa" (with the PKiN drawing), new campus lines "Warszawa: dojazd albo mieszkanie na miejscu", url links open the
  official page, star one, compare. No console errors (the visit counter blocked in the sandbox is fine), no page wider than the screen.
  Version 4.18.0 in the four places, `dataVersion` today. Spec doc "Tab 1": short "Kompas Studia v4.18.0" section. Tick, set the release table row (both tables),
  push (`git pull --rebase` first). Write the moved offers (if any) into the notes, for a later city release.

**Open for Szymon (the coder takes the safest reading if no answer):**
(1) SGGW (life sciences: weterynaria, food, forestry) as the 5th Warsaw public university tonight? Safest: **yes, Weterynaria only** (one more card for Warsaw).
(2) Other Warsaw public universities (UKSW, APS, ASP, AWF, Akademia Sztuki Wojennej) wait for a later city release, after Wrocław? Safest: **yes, wait**.

**Done 25 Dec 2026 (night run, 4.18.0).** G0: no mail about Kompas in the last 2 days and no spec-doc comments, so the safest readings
(SGGW Weterynaria only; other Warsaw public universities wait). The coder ran the searches on the official domains and gave the pages to
web-fetch helpers (11 helpers, all key pages opened tonight); no Sonnet call was needed (ua lines written by Opus).
- R1 (UW, 5 offers, all `check`: IRK pages are 2026/27): **Pedagogika opiekuńczo-wychowawcza i szkolna** (`edukacja`; the "studia nad edukacją"
  field has only a 2nd-cycle course, so this first-cycle Pedagogika was taken; Mokotowska 16/20), **Socjologia** (`spoleczenstwo`; matura + test
  kompetencyjny; Karowa 18), **Historia** (`historia`; Kampus Główny), **Geografia** (`geografia`; Krakowskie Przedmieście 30), **Filologia angielska**
  (`jezyki`; taught in English, B2 needed; Dobra 55). Subject lists use only the app's subject names (filozofia, łacina, greka, historia muzyki stay in the note).
- R2 (PW 4 + SGH 1, `sourced`, 2027/28 rules): PW **Energetyka** and **Lotnictwo i kosmonautyka** (MEiL, Nowowiejska 24), **Mechanika i budowa maszyn**
  (Wydział Mechaniczny Technologiczny, Narbutta 85), **Inżynieria środowiska** (`woda`; Nowowiejska 20); 7 semesters each; weights from Tabela 2.1 of
  annex 2 to resolution 294/LI/2026 (rows 12, 30, 31, 27; same column reading as `pw-automatyka`). **SGH Finanse i rachunkowość**: rule from the 2027/28
  "admissions step by step" page (categories I–IV + SGH test); note: the Polish course page (no year) lists "matematyka lub fizyka" as the first
  subject, the dated page lists only mathematics: the dated page was used. Campus al. Niepodległości 162.
- R3 (WUM 2 `sourced` + SGGW 1 `check`): **Fizjoterapia** (5 years; annex 7, biologia ×1,4; Wydział Lekarsko-Stomatologiczny, Żwirki i Wigury 61: new
  campus `wum-wls`, same address as `wum-wl`), **Pielęgniarstwo** (3 years; annex 12; WNoZ campus reused). **SGGW Weterynaria** (5,5 years from the 2026/27
  syllabus; annex 1a to resolution 96 for 2027/28 lists biologia and chemia in the main-subject column, formula PKG × 0,5 + PKD × 0,5: two readers saw it,
  but the column use is not clear, so `check` with only a note and no subject check; Nowoursynowska 159, budynek 24).
- RC: re-checked against the pages by a second reader: SGGW year and row, PW Energetyka length and faculty, SGH year and categories (from a summary of a
  long page). The UW Geografia page was refused on the re-check (permission timeout); its facts come from the first read. `run.mjs` caught a missing
  `next` on Filologia angielska: filled with a page fact (path chosen after semester 2).
- SR: all tests pass (syntax, run 42 of 42 with the same top lists, "cities: 25 offers in Warszawa, on 26 cards", liceum, liceum_ui unchanged, snapshot
  unchanged, ui_text unchanged, i18n_leaks, i18n_export, parent_print). Radar: Kraków 154 and Katowice i okolice 33 unchanged, Warszawa 25, nothing below
  level 3. Browser (persona 0 and 18 with Warszawa, persona 0 with Katowice + Warszawa) at 375 and 1280 px, calm / neon / pop: story card "Warszawa: 25
  kierunków dla twoich kart", 26 "W mieście: Warszawa" groups with the PKiN drawing, campus lines without a bracket, star works, official links present,
  no console errors (only the blocked visit counter), no page wider than the screen.
- **Moved to a later city release:** PW Transport (Logistyka, `logistyka`; the Wydział Transportu page shows no faculty address), UW Ukrainistyka (time),
  U278 (UW 2027/28 rules; now 7 UW offers wait on resolution 278 + SGGW Weterynaria on the SGGW formula), WUM Pielęgniarstwo criteria page on
  `rekrutacja-info2` was refused (the annex was used instead).
- Note for v4.20: with Warszawa picked the results page lists 46 Warsaw campus lines; the city filter will help.

#### v4.19 tasks (Cities 5: Wrocław; planned 26 Dec 2026, 21:50)

**Planner notes.** `appVersion` 4.18.0 is pushed, so v4.19 is next (19 Dec table; the 26 Dec weekend proposal is not agreed yet and keeps v4.19 = Wrocław
too). No mail about Kompas in the last 2 days and no comments in the spec doc, so the v4.16–v4.18 safest readings stay (campus line = same words as
Katowice; public universities only; the five landmarks). No UJ results in `kompas/tools/` (UJ thresholds stay parked). München round 2 still waits for his yes.
**Tests at plan time (cd56d02):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (13 scripts, 51 data files; only `awf-wf`, `zse1-administracja` without url),
`run.mjs` (42 of 42; most often `zywienie` 6, `edukacja` 5, `historia-sztuki` 4; 13 private in Kraków, 10 in Katowice i okolice, all hidden for "nie";
"cities: 33 offers in Katowice i okolice, on 25 cards", "cities: 25 offers in Warszawa, on 26 cards"), `liceum.mjs`, `ui_text.py` (60 screens unchanged) all pass.
Radar: Kraków 154, Katowice i okolice 33, Warszawa 25, nothing below level 3.
**Public universities only** (private Wrocław is v6.0). No scoring change (rule 4), no new network call (static city file, same origin).

**What the planner checked in the code tonight (so the coder does not look again).** Wrocław is in `config.cities` but has **no `"db": true`** and no folder
`studia/data/db/pl/wroclaw/`. Everything else is ready and generic: the loader, `tests/_data.mjs`, the city loop in `run.mjs` (a city with 0 offers is skipped),
the radar column, the story city card, the private counter, `commute(c)` (`app.commute.region_same` gives "Wrocław: dojazd albo mieszkanie na miejscu",
since town = region name), the Ratusz drawing in `cityart.js`, and the place names "Вроцлав" / "Wroclaw" in `i18n/{ua,en}/questions.json`.
So the only code-ish change is `"db": true` + two new files. **No new UI key expected.**

**Lead pages from tonight's web search (the coder opens each page again before writing a fact; otouczelnie and similar only to find pages):**
- UWr (prefix `uwr-`): Senate resolution 75/2026 of 24 Jun 2026 "zasady i tryb rekrutacji … rozpoczynające się w roku akademickim 2027/2028"
  `bip.uni.wroc.pl/download/attachment/52537/uchwala-nr-75-_2026-senatu-uwr-z-2026-06-24-w-sprawie-zasad-i-trybu-rekrutacji-na-studia-w-uniwersytecie-wroclawskim-rozpoczynajace-sie-w-roku-akademickim-2027_2028.pdf`
  (check which annex holds the per-course matura subjects); course pages on `rekrutacja.uwr.edu.pl`.
- PWr (prefix `pwr-`): "Warunki i tryb rekrutacji 2027/2028" main document `rekrutacja.pwr.edu.pl/wp-content/uploads/2026/06/WIR-2027_2028-Zalacznik-nr-1-dokument-glowny.pdf`,
  annex 4 (technical courses) `bip.pwr.edu.pl/d/…/wir_2027_zal_4_technika.pdf` (full link from the search on `bip.pwr.edu.pl/strona-glowna/ksztalcenie/warunki-i-tryb-rekrutacji`);
  list of acts `rekrutacja.pwr.edu.pl/rekrutacja/akty-prawne/`.
- UMW (prefix `umw-`): Senate resolution 2918/2026, `bip.umw.edu.pl/artykul/195/7547/zasady-i-tryb-przyjmowania-na-studia-2027-2028`, annex 1
  `rekrutacja.umw.edu.pl/wp-content/uploads/2026/06/2918_1.pdf`, `rekrutacja.umw.edu.pl/warunki-rekrutacji/`, `rekrutacja.umw.edu.pl/oferta-kierunek-lekarski/`.
- UEW (prefix `uew-`): `rekrutacja.uew.pl/akty-prawne/` and `rekrutacja.uew.pl/en/studia-i-stopnia-zasady-rekrutacji/` (one UEW rule likely serves all UEW courses; check the year).
- UPWr (prefix `upwr-`): `rekrutacja.upwr.edu.pl/zasady-rekrutacji/studia-i-stopnia/zasady-rekrutacji-na-studia-i-stopnia-i-jsm`, `rekrutacja.upwr.edu.pl/zasady-rekrutacji/akty-prawne`,
  course page `apply.upwr.edu.pl/pl_PL/courses/course/338-mgr-weterynaria` (check the year shown).

**Size: about 1–1.5 h, light on usage.** Order: **G0 → M1 → R1 + R2 + R3 (at the same time) → RC → W2 → SR**.
Target: **14–16 new public offers** (ceiling 18). The outline said "~25": like Warszawa (12 + 13 in two nights), 25 does not fit one session, so
**the rest of Wrocław goes to a later city release (v6.0, with Poznań)**; no split number now (v5.0 still has "four cities you can compare": Wrocław with
14–16 offers on ~14 cards is enough to compare). If usage gets tight: ship at least 10 (at least one per university) and list the rest. Never ship half an offer.

**How to read pages (same as v4.16 and v4.18, it worked).** The **coder** runs the web searches limited to the official domains (`uni.wroc.pl`, `uwr.edu.pl`,
`rekrutacja.uwr.edu.pl`, `pwr.edu.pl`, `rekrutacja.pwr.edu.pl`, `bip.pwr.edu.pl`, `umw.edu.pl`, `rekrutacja.umw.edu.pl`, `uew.pl`, `rekrutacja.uew.pl`, `ue.wroc.pl`,
`upwr.edu.pl`) and gives the found addresses to **web-fetch** helpers (4–6 pages each, several at the same time); a Sonnet helper may turn the read text into
offer JSON. Ask each helper for the exact subjects, weights, semesters, year and address with the URL each came from. If a page is refused: do not go around
the block, take another official page or skip the offer.

**Rules for every offer (same as v4.18).** Copy the shape of `uw-psychologia` / `wum-dietetyka`. Full-time (stacjonarne) first-cycle or long-cycle courses in
Wrocław only (no PWr branches in Legnica, Jelenia Góra, Wałbrzych; no UWr/UPWr courses outside Wrocław). Per offer: `name`, `institution` (official Polish name),
`kind`, `level`, `durationYears`, `campus`, `cards`, `requires` (from the **2027/28** rules; only 2026/27 out → `status: "check"` + `statusNote`), `next` (only if a
page says it; `run.mjs` needs it, so use a page fact as in v4.18), `url` (official course or recruitment page), `sourceId` (+ `requiresSourceId` for a rule document),
`asOf` 2026-12. Semesters → years (6 = 3, 7 = 3.5, 8 = 4, 10 = 5, 11 = 5.5, 12 = 6). Subject lists use only the app's subject names (others stay in the note).
New campuses in `wroclaw/campuses.json` with `city: "Wrocław"`, `region: "wroclaw"`, official `address`, `outside: true`, `status: "outside"`. No address on an
official page = no offer. Reuse one campus when the address is the same. Cards first: the ones kids pick most (`zywienie`, `edukacja`, `historia-sztuki`).

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec doc comments; if Szymon wrote about this plan, follow him.
- [x] **M1 (Opus, 5 min) Wrocław switched on.** Files: `studia/data/config.json` (`"db": true` on `wroclaw`), `studia/data/db/pl/wroclaw/{offers,campuses}.json`
  (new, start `[]`). Check: `syntax.mjs`, `run.mjs` pass with the empty file (Wrocław skipped; no Wrocław chip while it has 0 offers). May be one commit with W1.
- [x] **R1 (coder + web-fetch helpers, 25 min) Uniwersytet Wrocławski: 5–6 offers.** **Pedagogika** (`edukacja`, top card; first-cycle, as UW in v4.18),
  **Historia sztuki** (`historia-sztuki`, top card), **Psychologia** (`psychologia`, jednolite), **Prawo** (`prawo`, jednolite), **Dziennikarstwo i komunikacja
  społeczna** (`media`), **Informatyka** (`software`, only if time is left). Rules from annex of resolution 75/2026 (2027/28) if it reads; else course page
  (2026/27) → `check`. Campus = the faculty address on the faculty page (UWr seat pl. Uniwersytecki 1 only where the faculty is there).
- [x] **R2 (same way, at the same time, 25 min) Politechnika Wrocławska: 4–5 offers.** **Architektura** (`architektura`; drawing test note like `pw-architektura`),
  **Automatyka i robotyka** (`automatyka`), **Inżynieria biomedyczna** (`inz-biomed`), **Energetyka** (`energetyka`), **Lotnictwo i kosmonautyka** (`lotnictwo`, only if
  time is left). Rules from the WIR 2027/2028 main document + annex 4 (`sourced` if the year and the subject rows read clearly). Campus: wybrzeże Wyspiańskiego 27
  only if an official page gives the faculty building there; else the faculty address.
- [x] **R3 (same way, at the same time, 20 min) UMW + UEW + UPWr: 4–5 offers.** UMW (Uniwersytet Medyczny im. Piastów Śląskich we Wrocławiu): **Dietetyka**
  (`zywienie`, top card), **Kierunek lekarski** (`medycyna`), **Farmacja** (`farmacja` + `laboratorium` like `wum-farmacja`), only if time **Fizjoterapia** (`rehabilitacja`);
  rules from resolution 2918/2026 annexes. UEW (Uniwersytet Ekonomiczny we Wrocławiu): **Finanse i rachunkowość** (`finanse`; one UEW rule page with the year).
  UPWr (Uniwersytet Przyrodniczy we Wrocławiu): **Weterynaria** (`weterynaria`, jednolite; length and rule from the UPWr pages; `check` if the formula column is not clear,
  as `sggw-weterynaria`).
- [x] **RC (Opus, 10 min) Check and write.** Open 4 offers at random against their page (at least 1 UWr rule, 1 PWr weight row, 1 UMW length, 1 campus address).
  Drop any offer whose page does not say what the JSON says. Write `wroclaw/offers.json`, `wroclaw/campuses.json`, `sources.json`, and the `put(...)` lines in
  `tools/coverage_radar.py` (same field as the Warsaw twin, e.g. `umw-…` like `wum-…` → `MED`; the script fails if a city offer has no field; the "Wrocław items"
  column comes by itself). Check: `syntax.mjs`, `run.mjs` (42 of 42, same top lists; new line "cities: N offers in Wrocław, on M cards"), radar.
  Commit "Kompas Studia v4.19 W1: Wrocław offers (N)".
- [x] **W2 (Opus, 10 min, or one short Sonnet batch) ua lines** in `studia/i18n/ua/offers.json` (`name`, `requires.note`, `next`, `statusNote` if set); reuse the Ukrainian
  names of the same Kraków/Katowice/Warsaw courses; university names stay Polish. Mechanical, only because `syntax.mjs` requires it. No new UI key expected (if one
  is needed: pl, ua, en). Check: `syntax.mjs`. (M1, W1 and W2 may be one commit.)
- [x] **SR (Opus, 15 min) Review and release 4.19.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py`, `snapshot` (**unchanged**: no test kid picks a city),
  `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`, radar (Kraków 154, Katowice 33, Warszawa 25 unchanged, Wrocław new).
  **`ui_text.py`: the one wanted change** is the new "Wrocław" chip (with the Ratusz drawing) in "Gdzie chcesz studiować?" on `dlugosc` for the 3 kids (as the
  Warszawa chip in v4.16); look at the diff, nothing else may change, then `--update`.
  Browser at 375 and 1280 px, plain look + one skin: persona 0 + Wrocław picked: chip on `dlugosc`, story card "Wrocław: N kierunków…" on `kompas`, card `edukacja`
  and `medycyna` rows under "W mieście: Wrocław" (Ratusz drawing), campus lines "Wrocław: dojazd albo mieszkanie na miejscu" (no bracket), url links present,
  star one, compare, save and load the file (`studyCities` with Wrocław comes back); persona 0 + Warszawa + Wrocław: both groups. No console errors (the visit
  counter blocked in the sandbox is fine), no page wider than the screen.
  Version 4.19.0 in the four places, `dataVersion` today. Spec doc "Tab 1": short "Kompas Studia v4.19.0" section. Tick, set the release table row (both tables),
  push (`git pull --rebase` first). Write the moved offers into the notes (for v6.0) and anything that hurt in the click-through (for v4.20).

**Open for Szymon (the coder takes the safest reading if no answer):**
(1) Wrocław tonight with ~15 public offers (UWr, PWr, UMW, UEW, UPWr), the rest of Wrocław later (v6.0, with Poznań), instead of a second Wrocław night before v4.20?
Safest: **yes, one night; rest later** (keeps v5.0 on time).
(2) Courses at PWr branches (Legnica, Jelenia Góra, Wałbrzych) left out? Safest: **yes, Wrocław only**.

**Done 26 Dec 2026 (night run, 4.19.0).** G0: no mail about Kompas in the last 2 days and no spec-doc comments, so the safest readings
(one Wrocław night, rest later; Wrocław only, no PWr branches). The coder ran the searches on the official domains and gave the pages to
web-fetch helpers (8 helpers). Many pages were refused tonight: `rekrutacja.uwr.edu.pl` (robots), PWr annex 3 and course search, UMW lekarski
course page, `upwr.edu.pl` / `rekrutacja.upwr.edu.pl` / `sylabus.upwr.edu.pl` / `wmw.upwr.edu.pl` (all), `ue.wroc.pl` and part of `rekrutacja.uew.pl`.
No Sonnet call was needed (ua lines written by Opus). **11 public offers on 12 cards** (target was 14–16; minimum 10 met).
- R1 (UWr, 6 offers, `sourced`: rules from the annex of Senate resolution 75/2026 for 2027/28, read in full): **Pedagogika** (`edukacja`; Dawida 1),
  **Historia sztuki** (`historia-sztuki`; Szewska 36), **Psychologia** (`psychologia`; jednolite 5 years; Dawida 1), **Prawo** (`prawo`; jednolite;
  budynek A, Uniwersytecka 22/26), **Dziennikarstwo i komunikacja społeczna** (`media`; św. Jadwigi 3/4), **Informatyka** (`software`; 3.5 years;
  extended maths only, at least 250 points; Joliot-Curie 15). Campus = institute or faculty address from its own contact page. The UWr course pages
  could not be read, so `next` uses facts from the resolution and the course list (II stopnia exists) instead of a career sentence.
- R2 (PWr, 1 offer, `check`): **Architektura** (`architektura`; I stopnia, 8 semesters = 4 years, inżynier architekt; WI formula and drawing
  exam (min. 240 points) from the 2027/28 main document; "przedmiot dodatkowy (fizyka)" from the course page, which shows no year; annex 3 not read;
  Wydział Architektury, Prusa 53/55). Automatyka i robotyka, Inżynieria biomedyczna, Energetyka: the pages found are 2nd cycle only, so skipped.
- R3 (UMW 4, UEW 0, UPWr 0): UMW **Kierunek lekarski** (`medycyna`; 6 years; extended biologia + chemia/matematyka/fizyka, annex 1 to resolution
  2918/2026; Wydział Lekarski, Mikulicza-Radeckiego 5), **Farmacja** (`farmacja` + `laboratorium`; 5 years; Borowska 211), **Fizjoterapia**
  (`rehabilitacja`; 5 years; Chałubińskiego 3), all `sourced`; **Dietetyka** (`zywienie`; 3 years; Borowska 211) `check` (annex 1 does not list it;
  the subjects come from the UMW conditions page without a year).
- RC: a second reader re-checked 4 facts against the pages (UWr Informatyka and Prawo rows, PWr Architektura 8 semesters + fizyka + 240 points,
  UMW lengths 6/5/3, WKSM address): all confirmed.
- SR: all tests pass (syntax, run 42 of 42 with the same top lists, "cities: 11 offers in Wrocław, on 12 cards", liceum, liceum_ui unchanged,
  snapshot unchanged, i18n_leaks, i18n_export, parent_print). `ui_text.py`: only `dlugosc` changed for the 3 kids (new "Wrocław" chip), then `--update`.
  Radar: Kraków 154, Katowice i okolice 33, Warszawa 25 unchanged, Wrocław 11, nothing below level 3. Headless browser (persona A + Wrocław,
  + Warszawa) at 375 and 1280 px, calm / neon / pop: chip on `dlugosc`, story card "Wrocław: 11 kierunków", 12 "W mieście: Wrocław" groups with the
  Ratusz drawing next to 26 Warszawa groups, 23 campus lines "Wrocław: dojazd albo mieszkanie na miejscu" (no bracket), 12 official links, no console
  errors (only the blocked visit counter), no page wider than the screen. Star, compare and file save/load were not clicked tonight (the export round
  trip test covers the file).
- **Moved to v6.0 (rest of Wrocław, with Poznań):** UEW Finanse i rachunkowość (only 2026/27 rules readable, no length on a page read),
  UPWr Weterynaria (every UPWr page refused tonight), PWr Automatyka i robotyka, Inżynieria biomedyczna, Energetyka, Lotnictwo (first-cycle pages
  and annex 3 not reached), UWr course pages for a career sentence in `next`; PWr Architektura and UMW Dietetyka to `sourced` once annex 3 /
  the 2027/28 UMW annex for Dietetyka is read.
- Note for v4.20: with Warszawa + Wrocław picked, the results page lists 80 city groups; the city filter will help.


#### v4.20 tasks (Usability 2: choosing between cities; planned 27 Dec 2026, 21:50)

**Planner notes.** `appVersion` 4.19.0 is pushed, so v4.20 is next (19 Dec table; the 26 Dec weekend proposal is still not answered, and it keeps
v4.20 = choosing between cities too). No mail about Kompas in the last 2 days, no comments in the spec doc. No UJ results in `kompas/tools/`
(UJ thresholds stay parked). München round 2 still waits for his yes.
**Tests at plan time (1b4427f):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (13 scripts, 53 data files; only `awf-wf`, `zse1-administracja` without url),
`run.mjs` (Katowice i okolice 33, Warszawa 25 on 26 cards, Wrocław 11 on 12 cards), `liceum.mjs`, `ui_text.py` (60 screens unchanged) all pass.
Radar: Kraków 154, Katowice i okolice 33, Warszawa 25, Wrocław 11, nothing below level 3.
**No data change, no scoring change, no new network call, no browser storage.** Screen work only.

**What the planner measured tonight (headless Chromium, 375 × 740 px, `?test`, file loaded through "Wczytaj plik"; persona A; persona A + Katowice i okolice
+ Warszawa + Wrocław + private "tak"; persona 7 + Warszawa + private "tak").** No page errors, page width 375 on every screen.
1. **`wyniki` gets long with cities and has no way to look at one city.** Persona A: 15 200 px (20.5 phone screens). With 3 cities: 17 200 px (23 screens),
   **63 "W mieście: …" groups**, 618 tap targets below 36 px. Persona 7 + Warszawa: 26 city groups. A kid who wants "only Wrocław" must scroll past all of it.
   Same in the story "Kierunki" panel and the side panel (they use the same offer groups).
2. **Compare has no city row.** "Uczelnia" shows the campus name and street, "Dojazd" says "Wrocław: dojazd albo mieszkanie na miejscu". The city is there,
   but hidden in small text; two starred offers from two cities do not read as "Kraków vs Wrocław" at a glance.
3. **Calendar "Moje uczelnie" says nothing about the other cities.** For persona A + 3 cities the list is the same as for Kraków only (UJ open day, UKEN
   recruitment, CKE). The calendar has no dates for Katowice, Warszawa or Wrocław universities, and the page does not say so, so the kid may think there are none.
4. **`kompas` tab bar** (9 tabs, from U-A): no hint that it scrolls sideways; "Deklaracja" is cut at the edge.
5. **Story is 31–32 phone screens** and `sily` 5 screens (U-A) — too big for tonight; left in U-A.

**Size: about 1–1.5 h, light on usage (no research helpers, no Sonnet call: ≤ 6 new keys, Opus writes pl/ua/en).** Order: **G0 → A0 → U1 → U2 → U3 → U4 → (U5 only if time) → SR**.
All Opus (one session). If usage gets tight: ship U1 + U2 + U3 and move U4/U5 to a later usability release; say so. Never ship half a task.
**Polish app for the test kids must not change:** no test kid picks a second city, and every change below shows only for a kid with ≥ 2 picked cities
(U1, U2, U3) or is CSS only (U4, no text). So `ui_text.py` (60 screens) and `snapshot.mjs` (export) stay **unchanged**. The export is not filtered.
**Shared styles:** U4 touches `story.css` (Studia only); if anything goes into `style.css` / `v11.css`, run `liceum.mjs` + `liceum_ui.py` and look at Liceum at 375 px.

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec doc comments; if Szymon wrote about this plan, follow him.
- [x] **A0 (Opus, 10 min) Re-run the click-through.** Small Playwright script in the scratchpad (not in the repo): build the three kid files with
  `buildMarkdown` + `tests/_data.mjs` (`allOffers()`, `allCampuses()`), with `studyCities` / `privateOk` set in the answers as above; load each through
  `[data-load]` at 375 × 740, `?test`; per route print page height, width, `.citysec` count, targets below 36 px. Confirm 1–4. Keep it for SR.
- [x] **U1 (Opus, 30 min) City filter chips: "Pokaż miasto".** Files: `studia/app.js` (`cityGroups`, `cardHtml`, `panelHtml`, results view near `#r-opcje` ~line 1644),
  `studia/story.js` (`s-kierunki`, above `.explore`), CSS in `story.css` / `v11.css` if needed. Only when the kid picked **2 or more cities that have offers**:
  one chip row "Pokaż miasto:" → "Wszystkie" (on by default) + one chip per picked city (home first, order of `config.cities`, with the `cityArt` drawing as on `dlugosc`).
  One choice at a time (radio-like, `aria-pressed`). How: give the Kraków group (`<section class="grp">` with "W Krakowie") and each `citysec` a `data-city="<id>"`;
  the chip sets `data-cityview="<id>"` on the results wrapper / `#epanel` and CSS hides the other groups (`[data-cityview="wroclaw"] [data-city]:not([data-city="wroclaw"]) { display:none }`).
  No full `render()` (keeps the scroll place). The choice lives in a module variable only (no storage, not in the file, back to "Wszystkie" on reload);
  the story panel and `wyniki` share it, so a new panel (`data-pickopt`) gets the same attribute. Abroad and the path/experiment sections stay visible.
  If a card has no offers in the chosen city, show one muted line "W tym mieście nie ma jeszcze studiów dla tej karty." instead of an empty card body part.
  New keys (pl/ua/en): `app.cityview.label` "Pokaż miasto:" (ua "Показати місто:", en "Show city:"), `app.cityview.all` "Wszystkie" (ua "Усі", en "All"),
  `app.cityview.none` (line above; ua "У цьому місті ще немає навчання для цієї картки.", en "No study offers for this card in this city yet.").
  Check: persona A + 3 cities at 375 px: tap "Wrocław" → only "W mieście: Wrocław" groups left in `wyniki` and in the story panel; page height of `wyniki` clearly lower
  (write the number); tap "Wszystkie" → as before. Persona A (Kraków only): no chip row, `ui_text.py` unchanged. `syntax.mjs` key parity.
  Commit "Kompas Studia v4.20 U1: city filter chips".
- [x] **U2 (Opus, 10 min) City row in compare.** `compareRows` (`studia/app.js` ~line 1381): when the kid picked ≥ 2 cities, a first row "Miasto" with the city
  name (`cityName(offerRegion(o))`, home = "Kraków", abroad = country name as today) and the small `cityArt` drawing. New key `app.compare.row_city` "Miasto"
  (ua "Місто", en "City"). Kids with Kraków only: no row (test kids unchanged). Check: star one Kraków and one Wrocław offer (persona A + 3 cities), compare at 375 px
  (table still scrolls inside its box, nothing wider than the screen) and 1280 px; also the story compare (`#cmpwrap`). Commit "… U2: city row in compare".
- [x] **U3 (Opus, 10 min) Calendar says which cities have no dates yet.** `vCalendar` (~line 341): when "Moje uczelnie" is on and the kid picked non-home cities,
  one muted line under the basis line: "Dla uczelni w: Katowice i okolice, Warszawa, Wrocław nie mamy jeszcze dat. Sprawdź na stronie uczelni (link przy studiach)."
  List only picked cities whose institutions have no calendar entry (computed, so it fixes itself when dates are added later). No new dates, no new facts.
  New key `app.cal.mine_nocity` (ua "Для університетів у: {list} ще немає дат. Перевір на сторінці університету (посилання біля навчання).",
  en "No dates yet for universities in: {list}. Check the university page (link next to the course)."). Check: persona A + 3 cities shows the line; persona A not;
  `ui_text.py` unchanged. Commit "… U3: calendar note for other cities".
- [x] **U4 (Opus, 10 min) Tab bar on `kompas` shows that it scrolls.** `story.css` (`.snav`): a soft fade on the right edge (mask or gradient over the bar
  background, in all three looks and dark mode) while there is more to scroll; it goes away at the end (small `scroll` listener in `story.js` toggling a class, or
  `scroll-snap` + fade, coder chooses). The active tab scrolls into view (`scrollIntoView({inline:'nearest'})` where the active link is set, ~line 337).
  No text change. Check: 375 px, three looks + dark: fade visible at start, gone at the end; tap "Plik" → bar shows it; 1280 px unchanged. Commit "… U4: tab bar scroll hint".
- [x] **U5 (Opus, 15 min, only if time) Shorter city groups.** In `cityGroups` output: when "Wszystkie" is chosen and a city group has more than 2 offers, show the
  first 2 (reachable first, as today) and the rest in `<details class="small"><summary>+{n} więcej w mieście: {city}</summary>`. Key `app.card.city_more` with
  one/few/many (ua/en). Only city groups, never "W Krakowie". Check: persona A + 3 cities, `wyniki` height lower again (write it); `ui_text.py` unchanged.
  Commit "… U5: shorter city groups". If not done: move to U-A.
- [x] **SR (Opus, 15 min) Review and release 4.20.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py` (unchanged), `snapshot` (unchanged), `ui_text.py`
  (**unchanged**), `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`; radar unchanged (no data). A0 script again: write the new `wyniki` heights.
  Browser at 375 and 1280 px, calm / neon / pop and dark: persona A full flow (start → Pokaż wyniki), persona A + 3 cities on `kompas` (Kierunki panel, chips,
  compare) and `wyniki` (chips, filter, compare), `kalendarz` with "Moje uczelnie"; switch to `?lang=ua` and `?lang=en` once to see the new keys. No console errors
  (blocked visit counter is fine), no page wider than the screen. Version 4.20.0 in the four places; **no `dataVersion` change**. Spec doc "Tab 1": short
  "Kompas Studia v4.20.0" section. Tick, set the release table row (both tables), update U-A (remove the tab-bar item; keep story length, `sily`, header), push
  (`git pull --rebase` first).

**Done 27 Dec 2026 (4.20.0), coder notes.** No mail, no doc comments, so the safest readings were taken: (1) the filter is not saved, (2) U5 was done (time was left).
Measured (headless Chromium, `?test`, persona A + Katowice i okolice + Warszawa + Wrocław + private "tak"): `wyniki` at 375 px 17 412 px with "Wszystkie",
15 161 px with "Wrocław" (cards closed as on load); with every card opened 240 502 px → 126 625 px. Page width 375 on every screen, three looks + dark, no page errors.
U1: groups carry `data-cvcity`; the chip toggles a `cv-off` class (no render); the story road shows only that city's studies and its caption says "W mieście: …";
a story city card always resets the filter so its group shows. U2: "Miasto" row (home offers: campus city; abroad: country). U3: computed per picked city.
U4: `.snav.more` mask fade in `story.css`, active tab scrolled into the bar (bar only, never the page). U5: for persona A + 3 cities only 1 city group has
more than 2 offers among his cards, so the gain is small (~850 px with all cards open); choosing one city opens the fold. Tests: syntax, run, liceum,
snapshot (30 kids unchanged), ui_text (60 screens unchanged), liceum_ui (79 unchanged), i18n_leaks, i18n_export, parent_print all pass; radar unchanged.
Not done: separate commits per task (one release commit tonight).

**Open for Szymon (the coder takes the safest reading if no answer):**
(1) The city filter is not saved (back to "Wszystkie" after reload, not in the file), because the app keeps no browser storage. Safest: **yes, not saved**.
(2) Shorter city groups (show 2 per city, the rest behind "+N więcej") only if time is left after U1–U4? Safest: **yes, only if time**.
(3) The weekend proposal of 26 Dec is still not answered; until he answers, v4.21 = travel from Kraków, then v5.0 review.

#### v4.21 tasks (Travel from Kraków; planned 28 Dec 2026, 21:50)

**Planner notes.** `appVersion` 4.20.0 is pushed, so v4.21 is next (19 Dec table; the 26 Dec weekend proposal is still not answered, and it keeps
v4.21 = travel from Kraków too). No mail about Kompas in the last 2 days, no comments in the spec doc. No UJ results in `kompas/tools/`
(UJ thresholds stay parked). München round 2 still waits for his yes.
**Tests at plan time (2113ae6):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (13 scripts, 53 data files; only `awf-wf`, `zse1-administracja` without url),
`run.mjs` (Warszawa 25 on 26 cards, Wrocław 11 on 12 cards), `liceum.mjs`, `ui_text.py` (60 screens unchanged) all pass. Radar: nothing below level 3 (no data change since v4.19).
**No scoring change, no new network call, no browser storage.** The minutes are data (typed once from official timetables), not computed in the app.

**What the planner found about sources tonight (so the coder does not search again).** There is **no official rail GTFS** that is easy to reach:
the PKP Intercity feed on mobilitydatabase.org (mdb-2088) is a community feed from mkuran.pl (third party, expired Aug 2026); the Koleje Śląskie feed (mdb-3122)
is a community proxy on GitHub (gtfs-proxies). **Do not use them as sources** (rule 3; see question 1 for Szymon). The PKP Intercity press release for the
2026/2027 timetable (intercity.pl, 12 Oct 2026) gives only frequency for Kraków–Warszawa (32 trains a day, 14 express), **no minutes**. So the minutes must come
from the operators' or the rail manager's own timetable pages: **portalpasazera.pl** (PKP PLK, official timetable search and station posters "rozkład plakatowy"
for Kraków Główny), **intercity.pl** (timetable PDFs / connection search), **kolejeslaskie.com** and **polregio.pl** (regional Kraków–Katowice). Many of these pages are
built with JavaScript; a station poster PDF is the most likely page to open.

**Design (decided, so the coder does not choose again).**
- One line per non-home city: **"Z Krakowa pociągiem: zwykle ok. 2 h 30 min, najszybciej 2 h 15 min"** (to the city's main station: Katowice, Warszawa Centralna, Wrocław Główny).
  "zwykle" = median of the direct trains leaving Kraków Główny between 6:00 and 10:00 on a weekday (Tuesday) in the 2026/27 timetable; "najszybciej" = fastest direct train
  of the whole day. If the source gives only one train or only the fastest, show only "najszybciej …". Times round to 5 min.
- Data in `studia/data/config.json` → each city in `cities` gets `"fromHome": {"mode": "train", "station": "Katowice", "typMin": 125, "fastMin": 110, "sourceId": "…"}`.
  New sources in `studia/data/sources.json` (`asOf` 2026-12, the timetable valid from 14 Dec 2026). `dataVersion` = release date.
- Shown **only to a kid who picked that city** (so the test kids, who pick only Kraków, see nothing new), except the `zasieg` chips (T2, the one wanted change).
- A city with no confirmed source gets **no line** (no `fromHome`); the code must handle that.

**Size: about 1–1.5 h, light on usage (one Sonnet research call, ≤ 4 new keys, Opus writes pl/ua/en).** Order: **G0 → R1 → D1 → T1 → T2 → SR**.
If R1 confirms **no city at all**: do not ship an empty release; instead v4.21 = shorter `sily` screen on phones (U-A item, Opus, same night), and travel moves to v6.0; say so.
Never ship half a task.

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec doc comments; if Szymon wrote about this plan, follow him.
- [x] **R1 (Sonnet research, 20 min; Opus checks).** One Sonnet subagent (web-fetch) for the three trips Kraków Główny → Katowice, → Warszawa Centralna, → Wrocław Główny,
  timetable 2026/27. **Official pages only** (portalpasazera.pl, intercity.pl, kolejeslaskie.com, polregio.pl; not koleo, e-podroznik, mkuran, Google, Wikipedia).
  Per trip it returns: fastest direct train (number, departure, arrival, minutes), the direct trains leaving 6:00–10:00 on a weekday with minutes, the exact URL,
  the page date or timetable period, and a short quote. Opus then opens **one URL per city itself** and checks one train; only checked cities go into D1.
  Write what was not confirmed in the coder notes.
- [x] **D1 (Opus, 15 min) Data + test.** `fromHome` in `config.json` for each confirmed city, sources in `sources.json`. `tests/syntax.mjs`: `fromHome.sourceId`
  resolves, `fastMin ≤ typMin` when both are there, minutes between 30 and 600, only on cities with `"db": true`; "every source used" stays true. `tests/run.mjs`: print
  one line per city ("from Kraków: Katowice typ 125, fast 110"). `dataVersion`. Commit "Kompas Studia v4.21 D1: train times from Kraków (data)".
- [x] **T1 (Opus, 25 min) Show the line where the kid compares cities.** One helper in `studia/app.js` (e.g. `fromHomeLine(cityId)`, returns '' when no data) and
  a minutes formatter (`75` → "1 h 15 min"). Places: (a) under every "W mieście: …" heading: card detail / `wyniki` city groups (`citysec`, ~line 991) and `cityHead` in
  the story panel (~line 1613); (b) the compare "Miasto" row (~line 1426), small line under the city name; (c) the story city cards `citymore` (`studia/story.js` ~line 260);
  (d) the saved file: one line under each city in `core/export.js` (~line 60) through a `core.export.from_home` key. Not on the campus line (it stays as in v4.20).
  New keys (pl/ua/en): `app.city.from_home` "Z Krakowa pociągiem: zwykle ok. {typ}, najszybciej {fast}" (ua "З Кракова потягом: зазвичай близько {typ}, найшвидше {fast}",
  en "From Kraków by train: usually about {typ}, fastest {fast}"), `app.city.from_home_fast` "Z Krakowa pociągiem: najszybciej {fast}" (ua "З Кракова потягом: найшвидше {fast}",
  en "From Kraków by train: fastest {fast}"), `app.time.hm` "{h} h {m} min" (ua "{h} год {m} хв", en "{h} h {m} min"), `core.export.from_home` (same words as `app.city.from_home`).
  Check: persona A + Katowice i okolice + Warszawa + Wrocław at 375 px and 1280 px: line under each city heading, in compare (star one Kraków and one Wrocław offer), on the story city
  cards, in the saved file; persona A (Kraków only): nothing new. `snapshot.mjs` **unchanged**, `i18n_export.mjs` passes, `syntax.mjs` key parity.
  Commit "Kompas Studia v4.21 T1: train time from Kraków on city headings, compare and file".
- [x] **T2 (Opus, 10 min) Time under the city chips on `zasieg`.** Under each non-home chip of "Gdzie chcesz studiować?" (~line 761) a small muted line with the fastest
  time only ("najszybciej 2 h 15 min" → key `app.city.chip_time` "pociągiem od {fast}", ua "потягом від {fast}", en "by train from {fast}"), so the kid sees the distance
  **while choosing**. **This is the one wanted change for the test kids:** `ui_text.py` changes on the `zasieg` screen only (run `--update` and check the diff shows only
  these lines); `snapshot.mjs` unchanged. Chips keep 44 px tap targets; 375 px, three looks, no overflow. Commit "… T2: train time under the city chips".
- [x] **SR (Opus, 15 min) Review and release 4.21.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py` (unchanged), `snapshot` (unchanged), `ui_text.py`
  (only the `zasieg` change from T2), `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`; radar unchanged. Browser at 375 and 1280 px, calm / neon / pop and dark:
  persona A full flow; persona A + 3 cities on `zasieg`, `kompas` (Kierunki panel, city cards, compare) and `wyniki`; `?lang=ua` and `?lang=en` once. No console errors
  (blocked visit counter is fine), no page wider than the screen. Version 4.21.0 in the four places; `dataVersion` set in D1. Spec doc "Tab 1": short
  "Kompas Studia v4.21.0" section. Tick, set the release table row (both tables), push (`git pull --rebase` first).

**Done 28 Dec 2026 (4.21.0), coder notes.** No mail, no doc comments, so the safest readings were taken: (1) official pages only (no community copies),
(2) T2 done. **What R1 found (official pages read through text extraction, no layouts seen):**
- **Katowice i okolice: shown, source `ks-s3-rj-2026-27` (status `check`).** Koleje Śląskie S3 PDF (valid 13 XII 2026 – 13 III 2027, "Obowiązuje do 16 lutego",
  state 4 XII 2026). 23 departures from Kraków Główny, 19 arrivals in Katowice; the 4 left over are exactly the 4 trains numbered 341xx (8:13, 12:05, 16:11, 21:20), so the
  other 19 pair in order. 6:00–10:00: 6:09→7:27 (78), 7:32→8:43 (71), 8:18→9:52 (94), 9:28→10:30 (62) → median 74.5 → **typMin 75**; fastest 21:44→22:44 (34050/1) → **fastMin 60**.
  Not checked: PKP Intercity and Polregio trains (the Polregio PDF and the Kraków Główny IC poster could not be read), Tuesday running per column, the S3 timetable from 17 Feb.
- **Warszawa: shown, fastest only, source `plk-rj-2026-27`.** PKP PLK press release 16.10.2026 (timetable from 13 Dec 2026): "podróż z Krakowa do Warszawy zajmie
  najszybszym pociągiem 2 godz. 15 min" → **fastMin 135**, no typMin (no train list could be read; portalpasazera.pl failed).
- **Wrocław: no line** (no `fromHome`). The intercity.pl Wrocław poster lists departures only, no arrival time; the 2015 "3 h 10 min" page is too old. Moved to v6.0.
Code: `hm()` and `fromHomeText()` in `core/export.js` (shared by the app and the file); keys `core.time.hm|h|m` instead of the planned `app.time.hm` (the file needs
them too), `core.export.from_home(_fast)`, `app.city.from_home(_fast)`, `app.city.chip_time`. The file shows the train line **once per city** (under its first line), not
under every card. The city chips sit on `dlugosc` since v4.15, so the wanted `ui_text.py` change is on `dlugosc` (0, 7, 21: only "pociągiem od 1 h", "pociągiem od 2 h 15 min").
Checked (headless Chromium, `?test`, persona A and persona A + 3 cities + private "tak"; 375 and 1280 px; calm, neon, pop, dark; `?lang=ua`, `?lang=en`): page width = screen
everywhere, no page errors; persona A + 3 cities: 2 lines on the story city cards, 51 on `wyniki` with all folds open, 2 in compare (story and `wyniki`); persona A: only the chip lines.
Tests: syntax, run, liceum, snapshot (30 kids unchanged), ui_text (60, only the `dlugosc` change), liceum_ui (79 unchanged), i18n_leaks, i18n_export, parent_print pass; radar unchanged.
Not done: separate commits for T1 and T2 (one commit).

**Open for Szymon (the coder takes the safest reading if no answer):**
(1) If the official timetable pages do not open for the night run, may the coder use a community timetable copy (mkuran.pl or the GitHub copy of Koleje Śląskie data)
as the source? Safest: **no**, only official pages; a city without a confirmed time gets no line.
(2) T2 puts the train time under the city chips on `zasieg`, the only change the test kids will see. Safest: **yes, do it** (it helps exactly when choosing a city).
(3) The weekend proposal of 26 Dec is still not answered; after v4.21 comes the v5.0 review.

#### v5.0 tasks (Review: four cities you can compare; planned 29 Dec 2026, 21:50)

**Planner notes.** `appVersion` 4.21.0 is pushed, so the next row of the release table is **v5.0 = Review** (19 Dec order; the 26 Dec weekend
proposal is still not answered, so its extra v4.22 is **not** planned). No mail about Kompas in the last 2 days, no comments in the spec doc.
No UJ results in `kompas/tools/` (UJ thresholds stay parked). München round 2 still waits for his yes.
**Tests at plan time (6864a50):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (13 scripts, 53 data files; only `awf-wf`, `zse1-administracja` without url),
`run.mjs` (Katowice typ 75 / fast 60, Warszawa fast 135; Warszawa 25 offers on 26 cards, Wrocław 11 on 12; private tests for Kraków and every city pass),
`liceum.mjs`, `ui_text.py` (60 screens unchanged) all pass. Radar: nothing below level 3.
**State the planner counted (offers / private / `check` / cards with at least one offer, of 42):** Kraków 154 / 13 / 12 / 42; Katowice i okolice 33 / 10 / 12 / 25;
Warszawa 25 / 0 / 12 / 26; Wrocław 11 / 0 / 2 / 12. So a kid who picks Wrocław sees nothing there for 30 of 42 cards.

**What v5.0 is (decided, so the coder does not choose again).** A **check and tidy-up release, no new data and no new feature.** It proves the v5.0 goal
("Kraków and Katowice i okolice with public + private, Warszawa, Wrocław, city filter, train times from Kraków") with numbers and tests, fixes only real bugs
found on the way, writes the result down, and gives the weekend review a clean list for v6.0. **The weekend review itself (new goals with Szymon) is not part of
tonight**: the weekend review task does it as usual. No scoring change, no new network call, Polish app for the test kids unchanged (`snapshot.mjs` and `ui_text.py`
must stay unchanged; the only allowed exception is V3-b below, and only for kids who picked another city, which no test kid does).

**Size: about 1–1.25 h, light on usage (Opus only, no research subagent, at most 1 new UI key).** Order: **G0 → V1 → V2 → V3 → V4 → SR**. Never ship half a task;
if time runs out, drop V3-b first, then V4's spec-doc table (keep the BACKLOG part).

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec doc comments; if Szymon answered the 26 Dec proposal or wrote about
  this plan, follow him (if he asks for the v4.22 usability fixes first, do v4.22 tonight instead and move this plan down one number; say so).
- [x] **V1 (Opus, 15 min) City summary in the radar.** `tools/coverage_radar.py`: after the field table, a second small table "Cities" with one row per city in
  `config.cities` (`db: true`): offers, private, `check`, without `url`, cards with at least one offer (of 42), campuses, train time from Kraków (yes/no). Then one line
  per non-home city: "cards with no offer: …" (card ids). Read-only tool, no data change. Check: numbers match the planner's counts above.
  Commit "Kompas Studia v5.0 V1: city summary in the coverage radar".
- [x] **V2 (Opus, 15 min) "Four cities" test.** In `tests/run.mjs`, one block (generic over `config.cities` with `db`): (a) every city has ≥ 10 offers and every offer has
  `url`, `sourceId`, `requires` and level/length (the url allow-list stays as it is); (b) a kid who picks **all** cities (`studyCities` = every city name, built from persona A,
  not a new persona) gets a city group for every city that has an offer on one of his top cards, and his Kraków cards, order and slots are the same as persona A's
  (scoring from Kraków only, rule 4); (c) `privateOk: "nie"` with all cities: no private offer anywhere (screen result, declaration helper, saved file); (d) every city with
  `fromHome` shows its train line in the saved file of that kid, a city without it (Wrocław) shows none. Print one summary line per city. The per-city private tests of v4.14
  stay. Check: `run.mjs` passes, snapshot unchanged. Commit "Kompas Studia v5.0 V2: four cities test".
- [x] **V3 (Opus, 25 min) End-to-end click-through, bugs only.** Headless Chromium, `?test`, 375 px and 1280 px, calm / neon / pop and dark, persona A + all 4 cities with
  `privateOk` "tak", then the same with "nie"; once `?lang=ua` and once `?lang=en`. Walk: `zasieg`/`dlugosc` chips (train times), `kompas` story (Kierunki panel, city cards,
  "Pokaż miasto" chips), `wyniki` (city groups, folds, filter), compare (star one offer each in Kraków, Katowice, Warszawa, Wrocław: "Miasto" row and train lines), calendar
  (city note), the saved file, `#/rodzic`. Look for: page errors, page wider than the screen, wrong city name, a private offer for "nie", Polish text in ua/en on the new
  city lines, a city group that is empty or says "+0 więcej".
  - **V3-a (always):** fix real bugs found (≤ 3 small fixes, one commit). A bigger problem goes to the v6.0 list in V4, not fixed tonight.
  - **V3-b (only if the click-through shows it and time is left):** when the city filter or a city heading shows a city with **no offer for this card**, show one muted line
    instead of nothing: key `app.city.none_yet` "W tym mieście Kompas nie ma jeszcze kierunków dla tej karty" (ua "У цьому місті Kompas ще не має напрямів для цієї картки",
    en "Kompas has no courses for this card in this city yet"). Only for kids who picked that city (test kids: no change). If the screen already handles this well, skip V3-b.
  Commit "Kompas Studia v5.0 V3: fixes from the four-city click-through" (skip the commit if nothing was found; write "no bugs found" in the notes).
- [x] **V4 (Opus, 15 min) Write the result down.** (a) BACKLOG Part 3, under "Major goals": a short **"v5.0 result (4 cities), <date>"** paragraph like the v3.0 result:
  the V1 numbers per city, what the tests prove, what V3 found and fixed. (b) Under it a **"v6.0 candidates (from v4.11–v5.0, for the weekend review)"** list, one line each,
  with where it was moved from: Poznań; Graphics 2 (R04 waits for Szymon); private Warszawa/Wrocław (needs his yes); München round 2 (needs his yes); Wrocław more public
  offers (UEW, UPWr, PWr Automatyka/Inż. biomedyczna/Energetyka/Lotnictwo; v4.19); Wrocław train time, usual time for Warszawa, other operators for Katowice, S3 from 17 Feb 2027
  (v4.21); Warszawa Transport/Logistyka, UW Ukrainistyka, U278 UW 2027/28 rules (v4.18); AWF and ASP Katowice, WSTI, AG Stosunki międzynarodowe, AWSB Ratownictwo, AG/AWSB fees
  (v4.12, v4.14); Ignatianum, WSE Tischner, WSEI, UAFM medical sources (v4.13); `check` clean-up (36 city offers + Kraków 12); U-A items (long `kompas` and `wyniki`, small
  chips in folds, `sily`, tall header); bugs from V3 not fixed; UJ thresholds (parked). **Do not set v6.0 goals or order**: that is for the weekend review with Szymon.
  (c) Spec doc "Tab 1": section "Kompas Studia v5.0.0" with the city table from V1 (3–5 lines + table). Commit with SR.
- [x] **SR (Opus, 10 min) Release 5.0.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py` (unchanged), `snapshot` (unchanged), `ui_text.py` (unchanged),
  `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`; radar runs. Version **5.0.0** in the four places (`appVersion`, two in `index.html`, line 1 of `app.js`);
  search "4.21.0" in `kompas/studia` so none is left. `dataVersion` unchanged (no data change). Tick, set the release table row v5.0 (both tables) to done with a short
  result, push (`git pull --rebase` first). Commit "Kompas Studia v5.0.0: review, four cities you can compare".

**Open for Szymon (the coder takes the safest reading if no answer by 22:45):**
(1) The 26 Dec weekend proposal is still not answered. Tonight = v5.0 review (no new data), v4.22 small usability fixes not planned. Safest: **go ahead with v5.0**.
(2) V3-b: a short "no courses here yet" line when a picked city has nothing for a card (Wrocław: 30 of 42 cards). Safest: **yes, only if the screen is confusing without it**.


**Done 29 Dec 2026 (coder, 5.0.0).** G0: no mail about Kompas in the last 2 days, no spec-doc comments, so the safest readings: (1) v5.0 tonight, (2) V3-b skipped,
because `wyniki` (`app.cityview.none`, v4.20) and the story "Kierunki" panel already show "W tym mieście nie ma jeszcze studiów dla tej karty." when a picked city has
nothing for the card; no new UI key. V1: numbers match the planner's counts (`check` in the 3 other cities is 26, not 36 as in the V4 list). V2: block "four cities"
in `run.mjs`. V3: 9 looks × 6 screens + calendar "Moje uczelnie" and compare in pl/ua/en: **no bugs found**, so no V3 commit. The only flags were the blocked
visit counter (test only), wide strips that scroll inside their box, and the "Szybki start" card (school after matura, not a city card). Nothing moved.

----
#### v5.1 tasks (Cities 6: Poznań part 1; planned 30 Dec 2026, 21:50)

**Planner notes.** `appVersion` 5.0.0 is pushed and the release table had no planned row after v5.0 (v6.0 goals are for the weekend review, 2 Jan).
Szymon's goal of 18 Dec is "more cities, then usability and graphics", city order Katowice → Warszawa → Wrocław → **Poznań**, and the rhythm after a
review starts with a city. Poznań is the first item on the v6.0 candidate list (agreed for v6.0 on 19 Dec), so **v5.1 = first Poznań night**, a step toward
v6.0 that does not set v6.0 goals. Graphics 2 still waits (no R04 pictures in `studia/art/`, only r01–r03), UJ results are not in `kompas/tools/`
(UJ thresholds stay parked), München round 2 still waits for his yes. No mail about Kompas in the last 2 days, no comments in the spec doc.
**Tests at plan time (a68aaef):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (13 scripts, 53 data files; only `awf-wf`, `zse1-administracja` without url),
`run.mjs` (incl. "four cities" block), `liceum.mjs`, `ui_text.py` (60 screens unchanged) all pass. Radar runs: Kraków 154, Katowice i okolice 33, Warszawa 25, Wrocław 11.
**Public universities only** (private Poznań, like private Warszawa/Wrocław, needs his yes). No scoring change (rule 4), no new network call (static city file, same origin).

**What the planner checked in the code tonight (so the coder does not look again).** Poznań is in `config.cities` (`{"id":"poznan","name":"Poznań"}`) but has
**no `"db": true`** and no folder `studia/data/db/pl/poznan/`. Ready and generic since v4.19: loader, `tests/_data.mjs`, city loops in `run.mjs` (incl. the v5.0
"four cities" block, which then covers 5 cities: Poznań needs **≥ 10 offers** or that block fails), radar column and "Cities" table, story city card, private counter,
`commute(c)` ("Poznań: dojazd albo mieszkanie na miejscu"), the Ratusz Poznań drawing in `cityart.js`, place names "Познань" / "Poznan" in `i18n/{ua,en}/questions.json`.
No `fromHome` for Poznań tonight (no train line; same as Wrocław). So the only code-ish change is `"db": true` + two new files. **No new UI key expected.**
Cards kids pick most, with today's city coverage, to aim at first: `edukacja`, `zywienie`, `historia-sztuki`, `psychologia`, `prawo`, `software`, `medycyna`, `finanse`.

**Lead pages from tonight's web search (the coder opens each page again before writing a fact; use only to find pages):**
- UAM (prefix `uam-`, Uniwersytet im. Adama Mickiewicza w Poznaniu): `amu.edu.pl/wiadomosci/aktualnosci/kandydaci/rekrutacja-na-uam-zasady-rekrutacji`;
  Senate resolutions on `bip.amu.edu.pl` (look for the 2027/2028 "warunki, tryb oraz termin rozpoczęcia i zakończenia rekrutacji" resolution and its annex with the subjects per course).
- PP (prefix `pp-`, Politechnika Poznańska): `put.poznan.pl/sites/default/files/2026-09/Poradnik_kandydata_2027-2028.pdf` (guide for 2027/28, per course),
  `put.poznan.pl/rekrutacja/przed-rekrutacja/akty-prawne`, `www.put.poznan.pl/zasady-rekrutacji/uchwaly`.
- UMP (prefix `ump-`, Uniwersytet Medyczny im. Karoli Marcinkowskiego w Poznaniu): resolution 113/2026 `www.ump.edu.pl/media/uid/84798bd5fee76f2a629_/cb284a.pdf`
  (check it is the 2027/28 rule), course pages `www.ump.edu.pl/rekrutacja/lekarski`, `/farmacja`, `/pielegniarstwo`, `/analityka-medyczna`.
- UEP (prefix `uep-`, Uniwersytet Ekonomiczny w Poznaniu): `ue.poznan.pl/kandydaci/informacje-dla-kandydatow-studia-i-i-ii-stopnia/zasady-rekrutacji/`,
  Senate resolution 40 (2025/2026) `ue.poznan.pl/pobierz/fl9EUl9RWVdVXHwJFgMIDgcBAwg/` (check which year it covers), course list `ue.poznan.pl/kandydaci/kierunki-studiow/opisy-kierunkow-studiow/`.
- UPP (prefix `upp-`, Uniwersytet Przyrodniczy w Poznaniu): find the 2027/28 rules on `up.poznan.pl` (search limited to that domain).
- Also free (no address = no offer): UAP (Uniwersytet Artystyczny, `uap.edu.pl`) and AWF Poznań only if time is left; they are not targets tonight.

**Size: about 1–1.5 h, light on usage.** Order: **G0 → M1 → R1 + R2 + R3 (at the same time) → RC → W2 → SR**.
Target: **12–15 new public offers** (ceiling 16; **minimum 10**, else the "four cities" test fails: then keep `"db"` off, ship nothing for Poznań and say so).
The rest of Poznań goes to a later city release. If usage gets tight: stop at 10–12 with at least one offer per big university (UAM, PP, UMP). Never ship half an offer.

**How to read pages (same as v4.19, it worked).** The **coder** runs web searches limited to the official domains (`amu.edu.pl`, `bip.amu.edu.pl`, `put.poznan.pl`,
`bip.put.poznan.pl`, `ump.edu.pl`, `ue.poznan.pl`, `up.poznan.pl`) and gives the found addresses to **web-fetch** helpers (4–6 pages each, several at the same time);
ask each helper for the exact subjects, weights, semesters, year and address, with the URL each came from. If a page is refused: do not go around the block,
take another official page of the same university or skip the offer. No Sonnet research subagent tonight unless the helpers cannot be used (it costs more and
was not needed in v4.19).

**Rules for every offer (same as v4.19).** Copy the shape of `uwr-pedagogika` / `umw-farmacja`. Full-time (stacjonarne) first-cycle or long-cycle courses in
Poznań only (no branches: UAM Kalisz, Gniezno, Piła, Słubice; PP and UPP outside Poznań). Per offer: `name`, `institution` (official Polish name), `kind`,
`level`, `durationYears`, `campus`, `cards`, `requires` (from the **2027/28** rules; only 2026/27 out → `status: "check"` + `statusNote`), `next` (a page fact, as in v4.19),
`url` (official course or recruitment page), `sourceId` (+ `requiresSourceId` for a rule document), `asOf` 2026-12. Semesters → years (6 = 3, 7 = 3.5, 8 = 4, 10 = 5,
11 = 5.5, 12 = 6). Subject lists use only the app's subject names (others stay in the note). New campuses in `poznan/campuses.json` with `city: "Poznań"`,
`region: "poznan"`, official `address`, `outside: true`, `status: "outside"`. No address on an official page = no offer. Reuse one campus when the address is the same.

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec doc comments; if Szymon wrote about this plan, follow him
  (if he asks for Wrocław part 2 instead, use the same steps with the v4.19 moved list: UEW, UPWr, PWr Automatyka/Inż. biomedyczna/Energetyka/Lotnictwo; say so).
- [x] **M1 (Opus, 5 min) Poznań switched on.** Files: `studia/data/config.json` (`"db": true` on `poznan`, **only after RC has ≥ 10 offers**), `studia/data/db/pl/poznan/{offers,campuses}.json`
  (new). Check: `syntax.mjs`, `run.mjs`. May be one commit with W1.
- [x] **R1 (coder + web-fetch helpers, 25 min) UAM: 5–6 offers.** **Pedagogika** (`edukacja`), **Historia sztuki** (`historia-sztuki`), **Psychologia** (`psychologia`, jednolite),
  **Prawo** (`prawo`, jednolite), **Informatyka** (`software`), only if time is left **Dziennikarstwo i komunikacja społeczna** (`media`). Rules from the 2027/28 UAM
  resolution annex if it reads; else course page (2026/27) → `check`. Campus = the faculty address on the faculty page (Morasko, Szamarzewskiego, Collegium Novum …).
- [x] **R2 (same way, at the same time, 20 min) PP: 3–4 offers.** **Architektura** (`architektura`; drawing exam note like `pwr-architektura`), **Automatyka i robotyka**
  (`automatyka`), **Inżynieria biomedyczna** (`inz-biomed`), **Logistyka** (`logistyka`; Warszawa and Wrocław have none). Rules and semesters from the 2027/28
  "Poradnik kandydata" + the rule resolution (`sourced` if year and subject rows read clearly). Campus: Piotrowo 3 only where the faculty page says so.
- [x] **R3 (same way, at the same time, 20 min) UMP + UEP + UPP: 4–5 offers.** UMP: **Kierunek lekarski** (`medycyna`, 6 years), **Farmacja** (`farmacja` + `laboratorium`),
  **Dietetyka** (`zywienie`, top card; only with a UMP page for 2027/28 or 2026/27 → `check`). UEP: **Finanse i rachunkowość** (`finanse`). UPP: **Weterynaria** (`weterynaria`,
  jednolite) or **Technologia żywności i żywienie człowieka** (`zywienie`) if the UPP pages open.
- [x] **RC (Opus, 10 min) Check and write.** Open 4 offers at random against their page (at least 1 UAM rule, 1 PP semester count, 1 UMP length, 1 campus address).
  Drop any offer whose page does not say what the JSON says. Write `poznan/offers.json`, `poznan/campuses.json`, `sources.json`, and the `put(...)` lines in
  `tools/coverage_radar.py` (same field as the Wrocław twin, e.g. `ump-…` like `umw-…`; the script fails if a city offer has no field). Check: `syntax.mjs`, `run.mjs`
  (42 of 42, same top lists; new line "cities: N offers in Poznań, on M cards"; "four cities" block now loops over 5 cities and passes), radar.
  Commit "Kompas Studia v5.1 P1: Poznań offers (N)".
- [x] **W2 (Opus, 10 min, or one short Sonnet batch) ua lines** in `studia/i18n/ua/offers.json` (`name`, `requires.note`, `next`, `statusNote` if set); reuse the
  Ukrainian names of the same Kraków/Wrocław/Warsaw courses; university names stay Polish. Mechanical, only because `syntax.mjs` requires it. Check: `syntax.mjs`.
- [x] **SR (Opus, 15 min) Review and release 5.1.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py`, `snapshot` (**unchanged**: no test kid picks a city),
  `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`, radar (Kraków 154, Katowice 33, Warszawa 25, Wrocław 11 unchanged; Poznań new).
  **`ui_text.py`: the one wanted change** is the new "Poznań" chip (with the Ratusz drawing) in "Gdzie chcesz studiować?" on `dlugosc` for the 3 kids (as the Wrocław chip
  in v4.19); look at the diff, nothing else may change, then `--update`.
  Headless browser at 375 and 1280 px, calm + one skin: persona A + Poznań: chip on `dlugosc`, story card "Poznań: N kierunków…", "W mieście: Poznań" groups with the
  Ratusz drawing, campus lines "Poznań: dojazd albo mieszkanie na miejscu", official links, "Pokaż miasto" chip for Poznań on `wyniki`, star one Poznań offer → compare
  "Miasto" row; persona A + all 5 cities: no page wider than the screen, no console errors (blocked visit counter is fine).
  Version 5.1.0 in the four places (`appVersion`, two in `index.html`, line 1 of `app.js`; search "5.0.0" in `kompas/studia`), `dataVersion` today. Spec doc "Tab 1":
  short "Kompas Studia v5.1.0" section. Tick, set the release table row v5.1 (both tables), push (`git pull --rebase` first). Write moved offers into the notes and the
  v6.0 candidate list (rest of Poznań).

**Open for Szymon (the coder takes the safest reading if no answer by 22:45):**
(1) Tonight Poznań part 1 (new city, his order), or Wrocław part 2 first (Wrocław has nothing for 30 of 42 cards)? Safest: **Poznań** (his city order; the
v4.19 Wrocław pages that were refused may still be refused).
(2) Public universities only in Poznań (UAM, PP, UMP, UEP, UPP), no branches outside Poznań? Safest: **yes**.


**Done 30 Dec 2026 (coder, 5.1.0).** G0: no mail about Kompas in the last 2 days, no spec-doc comments, so the safest readings: (1) Poznań tonight, (2) public only, no branches.
**11 public offers on 11 cards** (minimum 10 met, target 12–15 not met because many pages were refused to the page reader tonight):
UAM 4 (Psychologia, Prawo, Informatyka, Dziennikarstwo i KS; all from the 2027/28 course pages on `rekrutacja2027.amu.edu.pl`), PP 1 (Automatyka i robotyka; 2027/28 ranking formula + course page, 7 semesters),
UMP 5 (Kierunek lekarski, Farmacja, Analityka medyczna, Dietetyka, Fizjoterapia; all from resolution 113/2026 for 2027/28), UEP 1 (Finanse, audyt, inwestycje; `check`: subjects from the 2026/27 page, the 2027/28 annex not read).
8 campuses, 20 new sources. UMP fizjoterapia, analityka and dietetyka use the dean's-office address (ul. Bukowska 70, where the UMP page puts all faculty dean's offices), because no page read tonight names their teaching building.
RC: 5 facts re-opened by a second page reader (UAM Prawo subjects and weights, PP Automatyka 7 semesters, UMP lekarski 6 years and 60%, WPiK address, UMP dean's offices): all match.
W2: 11 ua lines written by Opus (no Sonnet batch needed). Tests: `syntax`, `run` (new "cities: 11 offers in Poznań, on 11 cards"; "four cities" block passes for 5 cities), `liceum`, `liceum_ui.py`,
`snapshot` (unchanged), `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`, radar (Kraków 154, Katowice 33, Warszawa 25, Wrocław 11 unchanged; Poznań 11, 1 `check`).
`ui_text.py`: the one wanted change (the "Poznań" chip on `dlugosc` for the 3 kids), then `--update`. Browser: persona A + Poznań and + all 5 cities at 375/1280 px, calm/neon/pop, pl/ua/en:
Poznań chip, story card "Poznań: 11 kierunków dla twoich kart", "Pokaż miasto: Poznań" filter, campus lines "Poznań: dojazd albo mieszkanie na miejscu", official links, star → compare; no page errors, nothing wider than the screen.
**Moved to v6.0 (rest of Poznań):** UAM Pedagogika (the 2027/28 list has only specialty entries in Poznań and plain Pedagogika in Kalisz), UAM Historia sztuki (page refused), PP Architektura, Logistyka (course pages refused),
PP Inżynieria biomedyczna (2027/28 formula and 7 semesters read, but no faculty address read), UPP (not reached), UEP 2027/28 subjects (annex 1 to resolution 40), PP amendment 143/2024-2028 of 23 Dec 2026 (not read; it may change resolution 114).

**Fix 5.1.1 (30 Dec 2026, Szymon's request in chat): city switch.** Szymon wants only **Kraków and Warszawa** for users for now and the other cities added
one by one later. `config.cities[].live` (Warszawa `true`; Katowice i okolice, Wrocław, Poznań `false`); `app.js` loads a city's files only when it is on
(`cityOn`), or with `?cities=all` for a preview; a loaded file keeps only cities that are on. New test block "city switch" in `run.mjs`. `ui_text.py`: the one wanted
change (the Katowice, Wrocław and Poznań chips gone from `dlugosc`), then `--update`. Browser at 375/1280 px, three looks, pl/ua/en: only the Warszawa chip,
no hidden city files fetched, no hidden city on any screen; `?cities=all` shows all 5. **Rule for city nights from now on:** build a city with `"live": false`,
check it with `?cities=all`, and switch it on only with Szymon's yes.

#### v5.2 tasks (Cities 7: Warszawa part 3; planned 31 Dec 2026, 21:50)

**Planner notes.** `appVersion` 5.1.1 is pushed and the release table had no planned row after v5.1. Since fix 5.1.1 (Szymon, 30 Dec) only **Kraków and Warszawa**
are live; Katowice i okolice, Wrocław and Poznań are hidden (`"live": false`, preview `?cities=all`). The rhythm after the v5.0 review is city, city, usability, so v5.2 is
a city night. **Warszawa part 3** is the city night that kids can actually see: Warszawa has nothing for 16 of 42 cards (radar). Poznań part 2 would stay hidden.
Graphics 2 still waits (no R04 pictures in `studia/art/`), UJ results are not in `kompas/tools/` (UJ thresholds parked), München round 2 still waits for his yes,
private Warszawa still needs his yes. No mail about Kompas in the last 2 days, no spec-doc comments.
**Tests at plan time (1006a66):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (13 scripts, 55 data files; only `awf-wf`, `zse1-administracja` without url),
`run.mjs` (incl. "four cities" and "city switch"), `liceum.mjs`, `ui_text.py` (60 screens unchanged) all pass. Radar: Kraków 154, Katowice i okolice 33, Warszawa 25
(12 `check`: 11 UW + SGGW), Wrocław 11, Poznań 11.
**Public universities only.** No scoring change (rule 4), no new network call (same static `warszawa/` files), no new UI key expected. Warszawa is already live,
so the new offers show for users tonight (the "build hidden" rule of 5.1.1 is for new cities).

**Empty Warszawa cards and the target offer for each** (Kraków twin in brackets, copy its `cards` and shape):
`ukraina` → UW **Ukrainistyka** (moved from v4.18; twin `uj-filologia-ukrainska…`); `nauka` → UW **Fizyka** (twin UJ Fizyka); `atom` → UW **Energetyka i chemia jądrowa**
(twin AGH Energetyka / Fizyka techniczna); `dane-medyczne` → UW **Bioinformatyka i biologia systemów** (twin UJ Informatyka analityczna); `handel` → SGH **Zarządzanie**
or UW **Zarządzanie** (twin UEK Marketing / Zarządzanie); `sport` → AWF **Wychowanie fizyczne**; `turystyka` → AWF **Turystyka i rekreacja**; `logistyka` → PW **Transport**
(Wydział Transportu; twin PK Transport i logistyka; moved from v4.18 because the faculty address was not read); `cyber` → PW **Cyberbezpieczeństwo** (EiTI); `sluzby` → WUM
**Ratownictwo medyczne** (twin UJ CM Ratownictwo medyczne). Only if time is left: `mowa` (UW or APS Logopedia, only if a first-cycle or long-cycle full-time course exists),
`obronnosc` (WAT civil studies), `projektowanie` (ASP Warszawa Architektura wnętrz, exam note). `morze`, `media-cyfrowe`, `sztuka-scena` not tonight.

**Lead pages from tonight's web search (the coder opens each page again before writing a fact; use only to find pages):**
- UW 2027/28: `rekrutacja.uw.edu.pl/akty-prawne/akty-prawne-2027-2028/` and annex 1 to Senate resolution 278 `monitor.uw.edu.pl/Lists/Uchway/Attachments/7830/Za%C5%82%C4%85cznik%20nr%201.pdf`
  (check it is the 2027/28 rule and has a row per course); course pages on `irk.uw.edu.pl`.
- AWF Warszawa (prefix `awfw-`, so it does not clash with Kraków `awf-wf`): 2027/28 rule `www.awf.edu.pl/__data/assets/pdf_file/0004/71455/U_8_zasady-i-tryb-przyjec-2728.pdf`,
  `www.awf.edu.pl/kandydat/Studia-I-stopnia-i-jednolite-magisterskie/Rekrutacja`, `www.awf.edu.pl/wtir/rekrutacja/oferta-edukacyjna/studia-i-stopnia`. Fitness tests: put them in the note, as for AKF Kraków.
- PW Transport: `www.pw.edu.pl/studia/studia-i-stopnia/transport`, `www.wt.pw.edu.pl/Kandydaci/Studia-I-stopnia`, `www.wt.pw.edu.pl/Kandydaci/Rekrutacja` (the found rule PDF is 2025/26: only use a 2027/28 rule; else `check`).
  PW Cyberbezpieczeństwo: find the course page under `www.pw.edu.pl/studia/studia-i-stopnia/`; PW rules as for `pw-automatyka` (same source if it is the 2027/28 one).
- WUM Ratownictwo medyczne: `rekrutacja-info.wum.edu.pl/uchwala-rekrutacyjna-2027-2028-0`, `www.wum.edu.pl/kierunek/kierunek-ratownictwo-medyczne`
  (reuse the WUM rule source of `wum-lekarski` if it is the same resolution).
- SGH Zarządzanie: same SGH rule source as `sgh-finanse-i-rachunkowosc` if it lists Zarządzanie; campus as that offer if the page gives the same address.

**Size: about 1–1.5 h, light on usage.** Order: **G0 → R1 + R2 + R3 (at the same time) → U278 → RC → W2 → SR**.
Target: **10–12 new public offers** (ceiling 14). If usage gets tight: stop at 8 with at least one offer each from UW, AWF, PW and WUM. Never ship half an offer.
**U278 is a must this time, but no half change:** if annex 1 does not give a row for an offer, that offer stays `check`.

**How to read pages (same as v4.19 and v5.1, it worked).** The **coder** runs web searches limited to the official domains (`uw.edu.pl`, `irk.uw.edu.pl`, `rekrutacja.uw.edu.pl`,
`monitor.uw.edu.pl`, `awf.edu.pl`, `pw.edu.pl`, `wt.pw.edu.pl`, `elka.pw.edu.pl`, `sgh.waw.pl`, `wum.edu.pl`, `rekrutacja-info.wum.edu.pl`) and gives the found addresses to **web-fetch** helpers
(4–6 pages each, several at the same time); ask each helper for the exact subjects, weights, semesters, year and address, with the URL each came from. A PDF the helper saves:
read it from the file the harness note names. If a page is refused: do not go around the block, take another official page of the same university or skip the offer.

**Rules for every offer (same as v4.18).** Copy the shape of `uw-historia` / `pw-automatyka` / `wum-fizjoterapia`. Full-time (stacjonarne) first-cycle or long-cycle courses in Warszawa only
(no branches: AWF Biała Podlaska, PW Płock). Per offer: `name`, `institution` (official Polish name), `kind`, `level`, `durationYears`, `campus`, `cards`, `requires` (from the **2027/28**
rules; only 2026/27 out → `status: "check"` + `statusNote`), `next` (a page fact), `url` (official course or recruitment page), `sourceId` (+ `requiresSourceId` for a rule document),
`asOf` 2026-12. Semesters → years (6 = 3, 7 = 3.5, 8 = 4, 10 = 5, 12 = 6). Subject lists use only the app's subject names (others stay in the note). New campuses in
`warszawa/campuses.json` as the existing ones (official `address`). No address on an official page = no offer. Reuse one campus when the address is the same (UW Pasteur campus, PW Koszykowa/Nowowiejska …).

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec-doc comments; if Szymon wrote about this plan, follow him
  (if he asks for Poznań part 2 instead: build it hidden, `"live"` stays `false`, check with `?cities=all`, with the v6.0 Poznań list; say so).
- [x] **R1 (coder + web-fetch helpers, 25 min) UW: 4–5 offers** from annex 1 of resolution 278: Ukrainistyka (`ukraina`), Fizyka (`nauka`), Energetyka i chemia jądrowa (`atom`),
  Bioinformatyka i biologia systemów (`dane-medyczne`), Zarządzanie (`handel`) if SGH Zarządzanie is not read in R3. Campus = the faculty address on the faculty page.
- [x] **R2 (same way, at the same time, 20 min) AWF + PW: 4 offers.** AWF Wychowanie fizyczne (`sport`) and Turystyka i rekreacja (`turystyka`) from rule U_8 2027/28 (campus
  ul. Marymoncka 34 only if an AWF page says it); PW Transport (`logistyka`) and Cyberbezpieczeństwo (`cyber`), semesters from the course page.
- [x] **R3 (same way, at the same time, 15 min) WUM + SGH: 2 offers.** WUM Ratownictwo medyczne (`sluzby`, 3 years) from the 2027/28 rule; SGH Zarządzanie (`handel`).
- [x] **U278 (Opus, 15 min) UW 2027/28 rules for the 11 UW `check` offers** (`uw-historia-sztuki`, `uw-psychologia`, `uw-stosunki-miedzynarodowe`, `uw-prawo`, `uw-informatyka`,
  `uw-dziennikarstwo`, `uw-pedagogika`, `uw-socjologia`, `uw-historia`, `uw-geografia`, `uw-filologia-angielska`). For each offer whose row in annex 1 reads clearly: set `requires`
  from it, `status: "sourced"`, drop `statusNote` (and its ua line), `requiresSourceId` = the new source. A row that changes subjects: say which in the commit message.
  Note: a changed `requires` changes the subject check only for kids who pick Warszawa; no test kid does, so the snapshot stays unchanged.
- [x] **RC (Opus, 10 min) Check and write.** Open 4 facts at random against their page (at least 1 UW rule row, 1 AWF subject or fitness test, 1 PW semester count, 1 campus address).
  Drop any offer whose page does not say what the JSON says. Write `warszawa/offers.json`, `warszawa/campuses.json`, `sources.json`, and the `put(...)` lines in
  `tools/coverage_radar.py` (same field as the Kraków twin). Check: `syntax.mjs`, `run.mjs` (42 of 42, same top lists; "cities: N offers in Warszawa, on M cards"; "four cities"
  and "city switch" blocks pass), radar. Commit "Kompas Studia v5.2 W1: Warszawa offers (N) + UW 2027/28 rules".
- [x] **W2 (Opus, 10 min, or one short Sonnet batch) ua lines** in `studia/i18n/ua/offers.json` for every new offer (`name`, `requires.note`, `next`, `statusNote` if set), and remove the ua
  `statusNote` of offers that became `sourced`. Reuse the Ukrainian names of the same Kraków courses; university names stay Polish. Mechanical, only because `syntax.mjs` requires it.
- [x] **SR (Opus, 15 min) Review and release 5.2.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py`, `snapshot` (**unchanged**: no test kid picks a city),
  `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`, radar (Kraków 154, Katowice 33, Wrocław 11, Poznań 11 unchanged; Warszawa grows, `check` goes down).
  **`ui_text.py`: expected unchanged** (no new key, no test kid picks Warszawa); if it shows a diff, look at it: only Warszawa offer lines may change, else find the bug.
  Headless browser at 375 and 1280 px, calm + one skin, pl and ua: persona A + Warszawa: new offers in the "W mieście: Warszawa" groups, story card count, campus lines, official links,
  "Pokaż miasto: Warszawa" filter, star one new offer → compare "Miasto" row; hidden cities still hidden without `?cities=all`; no page wider than the screen, no console errors
  (blocked visit counter is fine). Version 5.2.0 in the four places (`appVersion`, two in `index.html`, line 1 of `app.js`; search "5.1.1" in `kompas/studia`), `dataVersion` today.
  Spec doc "Tab 1": short "Kompas Studia v5.2.0" section. Tick, set the release table row v5.2 (both tables), push (`git pull --rebase` first). Write moved offers into the notes
  and the v6.0 candidate list.

**Open for Szymon (the coder takes the safest reading if no answer by 22:45):**
(1) Tonight Warszawa part 3 (the live city), or Poznań part 2 built hidden? Safest: **Warszawa** (kids see it today).
(2) The new Warszawa offers go live tonight (Warszawa is already on)? Safest: **yes** (same as v4.16 and v4.18).
(3) Public universities only, no private Warszawa? Safest: **yes** (private Warszawa still needs his yes).

**Done 31 Dec 2026 (5.2.0, coder run 21:46).** No answer from Szymon (no Kompas mail, no spec-doc comments), so the safe readings: Warszawa, live, public only.
- **R1 UW (5):** `uw-fizyka` (nauka), `uw-energetyka-jadrowa` (atom + energetyka; the course is "Energetyka jądrowa", not "… i chemia jądrowa"), `uw-bioinformatyka`
  (dane-medyczne + software), `uw-ukrainistyka` ("Ukrainistyka z językiem angielskim", ukraina + jezyki), `uw-zarzadzanie` (handel). `requires` from annex 1 to resolution 278
  (2027/28), facts from the IRK 2026/27 pages. New campuses `uw-wf` (Pasteura 5), `uw-wz` (Szturmowa 1/3), `uw-ukrainistyka` (Dobra 55).
- **R2 PW (2):** `pw-cyberbezpieczenstwo` (cyber, EiTI, 7 sem.), `pw-transport` (logistyka, Wydział Transportu, 7 sem., new campus `pw-wt` Koszykowa 75); weights from
  Tabela 2.1 of the PW 2027/28 rule (same source as `pw-automatyka`). **AWF moved:** the found PDF `U_8…2728` is the Wydział Rehabilitacji rule only (no WF, no TiR),
  the TiR page is from 2019/20, the AWF "Akty prawne" and "Zasady rekrutacji" pages were refused (robots.txt). Next time: find the 2027/28 Senate rule for all AWF courses.
- **R3 WUM (1):** `wum-ratownictwo` (sluzby + medycyna), annex 14 to resolution 42/2026, campus `wum-wnoz`. **SGH Zarządzanie moved:** course page has no duration and the rule page was refused.
- **U278:** all 11 UW offers `sourced` (`requiresSourceId` `uw-uchwala-278-zal1`). Subject changes: `uw-psychologia` now also takes a second foreign language as the
  extended subject (angielski, niemiecki added to `countFrom`); `uw-prawo` note: one of the two extended subjects may be a second foreign language. Weights in notes checked.
  **Open:** page 1 lists two changes to annex 1 (25.11.2026, Monitor 8014; 9.12.2026, Monitor 8026). Their PDFs were refused tonight; check them in the next city night.
- **RC:** 4 facts re-opened by a fresh reader: PW Transport + Cyber rows of Tabela 2.1, WUM annex 14 subjects, UW Zarządzanie 3 years + Szturmowa 1/3, WT address: all match.
- **Pages refused by provenance:** links copied from this plan were refused; the same links found by a web search worked. Next planner: say "find via web search".
- **SR:** all tests pass (snapshot 30 kids and `ui_text.py` 60 screens unchanged), radar: Warszawa 33 offers, 34 cards, 1 `check`; others unchanged. Browser: persona A, O, U, AB
  with Warszawa at 375 and 1280 px, calm/neon/pop, pl and ua: new offers in "W mieście: Warszawa", campus lines, links; no page wider than the screen, no console errors.


#### v5.3 tasks (Usability 3: broken Kraków travel data + shorter results on phones; planned 1 Jan 2027, 21:50)

**Planner notes.** `appVersion` 5.2.0 is pushed, so v5.3 is next. Rhythm after v5.0 is city, city, usability (v5.1 Poznań, v5.2 Warszawa), so **v5.3 = Usability 3**.
No mail about Kompas in the last 2 days, no comments in the spec doc (the 26 Dec proposal is still not answered). No UJ results in `kompas/tools/` (UJ thresholds stay
parked), no R04 pictures in `studia/art/` (Graphics 2 still waits). City switch unchanged (Kraków + Warszawa live).
**Tests at plan time (c364917):** `snapshot.mjs` (30 kids unchanged), `syntax.mjs` (13 scripts, 55 data files, url allow-list 2), `run.mjs`, `liceum.mjs` pass.
Radar: Kraków 154, Katowice i okolice 33, Warszawa 33 (34 cards), Wrocław 11, Poznań 11. **`ui_text.py` FAILS on 9 screens** (`0|7|21` × `kompas`, `wyniki`, `rodzic`).

**Why it fails (checked by the planner, full text diff old vs new `transport.json`).** The quarterly GTFS bot commit c364917 (1 Jan 2027, 06:07, `asOf` 2026-12-22 → 2027-01-05)
wrote **broken data, not just newer times**: **28 of 34 Kraków campuses lost every bus line** (only trams left), UKEN (`uken`) and PK Architektura (`pk-wa`) lost both travel
times (kids now read "linie: brak danych · czas dojazdu: brak danych"), and many times went up only because buses are missing (AGH from Rynek 19–24 → 32–37 min, UR 16 → 26 min).
With the 22 Dec file put back, `ui_text.py` passes (60 screens unchanged). Most likely cause: the bus feed `GTFS_KRK_A.zip` has no (or almost no) active trips on the
chosen service day Tuesday 5 Jan 2027 (new-year timetable change), and `tools/transport.py` does not check it. This is a real bug kids see tonight, so it goes first.

**What the planner measured tonight (headless Chromium, 375 × 740 px, `?test`, file loaded through "Wczytaj plik"; persona A; persona A + Warszawa + private "tak";
persona 7 + Warszawa; persona 21).** No page errors, page width 375 on every screen.
1. **`wyniki` is ~20 phone screens** (persona A 14 900 px, with Warszawa 16 000 px). Biggest blocks: the first option card (open on load) 3 800 px, of it "W Krakowie"
   1 160 px for 4 offers (~290 px per offer); **the same campus line repeats under every offer** (persona A: "UKEN, ul. Podchorążych 2 · …" three times in one group);
   "Gdzie to jest" 2 090 px (10 places for A, 12 for 7, each with the long stops line).
2. **On `wyniki` 152 px of the 740 px screen are always covered** (sticky header 101 px + sticky `rmenu` 52 px) = one fifth of the phone screen.
3. **`sily` is 5 phone screens**; at the end one `.small` paragraph of 783 characters lists 30 more areas in bold with "·" (hard to read, nothing to tap).
4. Checked and fine (no task): the "?" term buttons are 24 px but already have a 44 px tap area (`style.css` line 579); `refleksja` already has tap ideas (the text fields are optional);
   the story `kompas` (~31 screens) is a scroll story with a tab bar (v4.20) — left in U-A.

**Size: about 1.5 h, light on usage (no research helpers, no Sonnet call: ≤ 3 new keys, Opus writes pl/ua/en).** Order: **G0 → B0 → U1 → U2 → U3 → (U4 only if time) → SR**.
All Opus (one session). If usage gets tight: ship B0 + U2 + U3, move U1/U4 to U-A, say so. Never ship half a task.
**Polish app for the test kids: wanted changes only.** B0 brings back the 22 Dec travel lines (then `ui_text.py` is unchanged again). U1 changes `wyniki` and `kompas` (campus
line once per group), U2 changes `wyniki` ("Gdzie to jest" fold), U3 changes `sily` (fold). So after U1–U3 **`ui_text.py --update` is allowed only for `0|7|21` × `wyniki`, `kompas`,
`sily`**, and only after the coder reads the text diff (`/tmp/ui_texts_pl.json` before/after) and sees nothing else changed. **`snapshot.mjs` (the file) must stay unchanged**:
do not touch `core/export.js`. No scoring change, no data change except B0, no new network call, no browser storage.
**Shared styles:** if anything goes into `style.css` / `v11.css`, run `liceum.mjs` + `liceum_ui.py` (unchanged) and look at Liceum at 375 px.

- [x] **G0 (coder, 2 min).** `git pull --rebase`. Check Gmail ("Kompas", last day) and spec doc comments; if Szymon wrote about this plan, follow him.
- [x] **B0 (Opus, 25 min) Put back good Kraków travel data and stop the bot from writing broken data.** Files: `kompas/studia/data/db/pl/krakow/transport.json`,
  `kompas/tools/transport.py`, `kompas/tests/run.mjs`. (a) `git show d7155ba:kompas/studia/data/db/pl/krakow/transport.json > kompas/studia/data/db/pl/krakow/transport.json`
  (the 22 Dec file; check it parses and `asOf` is 2026-12-22). (b) In `transport.py` `load_feed`: if a feed has 0 active trips on the chosen Tuesday, try the next Tuesdays
  (up to 4 weeks) and use the first day where **both** feeds have trips (same day for both). (c) Before writing: compare with the old file; if the number of campuses with
  at least one bus line falls by more than half, or more than 2 campuses lose `fromRynek`, print why and `sys.exit(1)` without writing (the workflow then does not commit;
  the failed run shows in Actions). (d) A test in `run.mjs`: "transport.json: at least half of the Kraków campuses list a bus line and every campus has `fromRynek`"
  (the 22 Dec file passes; if one campus has no `fromRynek` there too, use "at most 2 without"). The night run cannot download the GTFS (network allow-list), so test (b)/(c)
  on a tiny fake feed in the scratchpad, not in the repo. Check: `ui_text.py` **unchanged** (60 screens), `run.mjs` passes, `python3 -c "import ast;ast.parse(open('kompas/tools/transport.py').read())"`.
  No `dataVersion` change (the data is the old one). Commit "Kompas Studia v5.3 B0: good Kraków travel data back, guard in transport.py".
- [x] **U1 (Opus, 25 min) Campus line once per group.** `studia/app.js` `offerHtml` and its callers (card detail, side panel, story "Kierunki"; the "W Krakowie" and city groups):
  when two or more offers in the **same group** have the same `campus`, the campus line (address · stops · time · "Zaplanuj dojazd") shows under the first of them only;
  the next ones get one short muted line "Ten sam adres co wyżej." New key `app.card.same_campus` (ua "Та сама адреса, що вище.", en "Same address as above.").
  Groups with one offer per campus look as today. Export and compare are not touched. Check: persona A `wyniki`, first card, "W Krakowie": UKEN line once, then 2 × short line;
  write the new `wyniki` height; `syntax.mjs` key parity; text diff shows only these lines. Commit "… U1: campus line once per group".
- [x] **U2 (Opus, 15 min) "Gdzie to jest": first 4 places, the rest folded.** `studia/app.js` near line 1715 (`#r-miejsca` card, `pins`): show the first 4 `pins` as today and the
  rest in `<details class="small"><summary>Pokaż pozostałe miejsca ({n})</summary>…</details>` inside the same card (same `<li>` markup); the transport note stays at the end.
  Print: the fold must print open (as other folds on `wyniki`; check `@media print`). New key `app.path.where_more` "Pokaż pozostałe miejsca ({n})"
  (ua "Показати інші місця ({n})", en "Show other places ({n})"). Fewer than 5 pins: no fold. Check: persona A (10 pins → 4 + "(6)"), persona 21 (7 → 4 + "(3)"); `parent_print.py` passes.
  Commit "… U2: fold the places list".
- [x] **U3 (Opus, 15 min) `sily`: the long list of other areas as a fold with chips.** `studia/app.js` `vForces` (~line 650): the 783-character paragraph ("Nie wszystko mieści się
  w sześciu sektorach…") keeps its first sentence; the area names move into `<details class="small"><summary>Inne obszary, które też rosną ({n})</summary>` as a plain chip list
  (same look as other chip lists, not buttons: nothing new to tap inside). New key `app.forces.more_areas` (ua "Інші галузі, які теж зростають ({n})",
  en "Other areas that are growing too ({n})"). The closing lines under it stay. Check: `sily` at 375 px shorter (write the height; was 3 870 px), three looks + dark,
  ua and en show the same fold. Commit "… U3: other areas as a fold".
- [x] **U4 (Opus, 10 min, only if time) `wyniki` on phones: the header hides on scroll down.** CSS + a small `scroll` listener (passive) in `studia/app.js`: on screens ≤ 600 px,
  **only on `wyniki`**, `header.top` slides up when the kid scrolls down and comes back on scroll up or at the top; the `rmenu` then sits at `top: 0`. No text change.
  Only if Szymon says "all screens" (question 2 below) also on the other screens. Check: 375 px, three looks + dark, scroll down/up on `wyniki`; `kompas` story header
  (`sbar`) not touched; 1280 px unchanged; `ui_text.py` not affected. Commit "… U4: header hides on scroll (wyniki, phones)". If not done: keep it in U-A.
- [x] **SR (Opus, 15 min) Review and release 5.3.0.** All tests: `syntax`, `run`, `liceum`, `liceum_ui.py` (unchanged), `snapshot` (**unchanged**), `ui_text.py`
  (**changed only on `0|7|21` × `wyniki`, `kompas`, `sily`; read the diff, then `--update`**), `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py`; radar unchanged.
  Headless browser at 375 and 1280 px, calm / neon / pop and dark: persona A and persona A + Warszawa through `sily`, `kompas` (Kierunki panel), `wyniki` (first card,
  "Gdzie to jest" fold, city filter still works with U1), `rodzic` (travel lines back); `?lang=ua` and `?lang=en` once for the 3 new keys. No console errors (blocked visit
  counter is fine), no page wider than the screen. Write the new page heights (`wyniki`, `sily`) under "Done". Version 5.3.0 in the four places (search "5.2.0" in
  `kompas/studia`); **no `dataVersion` change**. Spec doc "Tab 1": short "Kompas Studia v5.3.0" section. Tick, set the release table row v5.3 (both tables), update U-A
  (remove what was done; add anything new), push (`git pull --rebase` first; keep both sides).

**Open for Szymon (the coder takes the safest reading if no answer by 22:45):**
(1) Put back the 22 Dec travel times (buses included) and block the bot from writing data with missing buses? Safest: **yes** (the new data is wrong, kids see "brak danych").
(2) Header that hides on scroll down: only on `wyniki`, or on all screens? Safest: **only `wyniki`, and only if time is left**.
(3) Next after v5.3: the rhythm says city (v5.4). Poznań part 2 stays hidden (only Kraków + Warszawa live); so Warszawa part 4 (AWF, SGH Zarządzanie, UW annex changes)
    or Poznań part 2? Safest: **Warszawa part 4** (kids see it), unless the weekend review on 2 Jan sets v6.0 goals first.

**Done 1 Jan 2027 (5.3.0, coder run 21:46).** No mail about Kompas, no spec-doc comments: the safest readings were used ((1) yes, (2) only `wyniki`).
- B0: `transport.json` is the 22 Dec file again (`asOf` 2026-12-22; 28 of 34 campuses list a bus line, every campus has `fromHub` and `fromRynek`). `transport.py`:
  `pick_day()` takes the first Tuesday (up to 4) on which **both** feeds have trips; `guard()` stops the write (exit 1) when campuses with a bus line fall by more than half
  or more than 2 campuses lose `fromRynek` (on the 1 Jan file it says "campuses with a bus line fell from 28 to 0"). Checked on fake feeds in the scratchpad (late bus feed,
  removed days, dead feed). New `run.mjs` test (fails on the 1 Jan file, passes on the 22 Dec one). **Note:** the push changes `transport.py`, so the "Kompas transport data"
  Action runs once; with good feeds it commits newer times (normal bot work), with broken feeds it fails and writes nothing. Look at that run.
  **It ran at 21:58 (run 53205877530):** the bus feed now has trips on 5 Jan (tram 2 753, bus 9 464), so it wrote good new data (commit 2874945, `asOf` 2027-01-05:
  28 of 34 campuses with buses, all have `fromRynek`, 16 Rynek times moved by 1–5 min). `ui_text.py` diff read: only travel lines on `kompas`, `wyniki`, `rodzic` → `--update`.
- U1: `offerHtml(o, chk, seen)`; one `Set` per group (home group incl. blocked and private fold, each city group incl. its fold, abroad). Persona A: 2 × "Ten sam adres co wyżej.".
  Side panel and quick offer unchanged. The story "Kierunki" text did not change for the 3 test kids (no repeated campus there).
- U2: `.wheremore` fold after 4 places (persona A "(6)", with Warszawa "(9)", persona V "(3)"); print opens all folds (`doExport('print')`), `parent_print.py` passes.
- U3: `app.forces.rest` is now the first sentence only (pl/ua/en); the 23 areas are `.tag-s` chips in `.morearea` ("Inne obszary, które też rosną (23)").
- U4: `html.hidetop` (≤ 600 px, only on `wyniki`, after 80 px, 6 px threshold); `.top` slides up, `.rmenu` goes to `top: 0`; removed on every render. CSS in `v11.css`
  (no effect on Liceum: the class is never set there; Liceum at 375 px checked).
- Heights at 375 px (persona A, calm): `wyniki` 13 787 px (was ~14 900), with Warszawa 14 424 (was ~16 000); `sily` 3 568 px (was 3 870). 1280 px: `wyniki` 10 464, `sily` 2 515.
- Tests: `syntax`, `run`, `liceum`, `snapshot` (unchanged, 30 kids), `liceum_ui.py` (unchanged), `ui_text.py` (changed only on `0|7|21` × `wyniki`, `sily`; diff read, then
  `--update`; `kompas` did not change), `i18n_leaks.py`, `i18n_export.mjs`, `parent_print.py` all pass; radar unchanged. Browser: persona A (+ Warszawa), V, at 375 and
  1280 px, calm/neon/pop, dark, pl/ua/en: no page wider than the screen, no console errors (blocked visit counter only), city filter works with U1.
- Left for later (U-A): the `kompas` story is long (~31 screens at 375 px); the first option card on `wyniki` is still the biggest block. Footer still says "grudzień 2026"
  (not in the plan; changing it changes all 60 `ui_text` screens, so it needs a planned task).

