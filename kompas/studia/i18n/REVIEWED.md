# Ukrainian text: what a native reader has read

Nothing has been read by a native speaker yet. The footer of the Ukrainian interface says so.
When someone has read a part (use `review-ua.md`, made by `python3 kompas/tools/i18n_review.py`), add a line:

`YYYY-MM-DD, name or tool, part (for example "app.start, app.sort"), result (ok / corrections applied)`

When the whole interface has been read, remove the AI notice (`foot.ai`) in the next release.

2026-11-24, Sonnet 5.5 + Opus (AI), English interface and data texts, written; not yet read by a native speaker (`review-en.md` is ready)
2026-11-24, Sonnet + Opus (AI), Ukrainian card texts (42 cards, `studia/i18n/ua/opportunities.json`), written; not yet read by a native speaker (in `review-ua.md`)
2026-11-25, Sonnet + Opus (AI), Ukrainian offer texts (126 offers, `studia/i18n/ua/offers.json`) and study level names (`levelNames`), written; not yet read by a native speaker (in `review-ua.md`)
2026-11-26, Sonnet + Opus (AI), Ukraine page and notes (`app.ukr.*`, `core.export.*ukr*`, `ukraine.note`, 2 new offers), written; not yet read by a native speaker (in `review-ua.md`)
2026-11-27, Sonnet + Opus (AI), v3.8 strings (`app.offer.page_link*`, `app.compare.row_page`, `foot.sources`, `app.src.page.*`) in Ukrainian and English, written; not yet read by a native speaker
2026-12-03, Sonnet + Opus (AI), v3.9 travel strings (`app.length.start_*`, `app.length.old_start`, `app.commute.from_*`, `app.transport.method_*`, `app.path.transport`, `app.results.transport`, `story.krk.*_rynek`, `story.krakow.*_rynek`) in Ukrainian and English, written; not yet read by a native speaker
2026-12-04, Sonnet + Opus (AI), v3.10 parent page strings (`app.psum.*`, 20 keys) in Ukrainian and English, written; not yet read by a native speaker
2026-12-05, Sonnet + Opus (AI), v4.0 points estimate strings (`app.points.*`, `app.compare.row_points`, `core.export.points_*`, 25 keys) in Ukrainian and English, plus the Elektrotechnika requirement note (UA), written; not yet read by a native speaker
2026-12-15, Sonnet + Opus (AI), v4.7 new Ukraine lines and offers (`app.ukr.page.uken_lang`, `app.ukr.page.uken_doc` in Ukrainian and English; UKEN Filologia ukraińska offer texts in `ua/offers.json`), written by AI; not yet read by a native speaker
2026-12-16, machine leak check (`tests/i18n_leaks.py`, 23 screens x 3 kids, ua and en) + Opus, no new keys: the fit band now goes through the existing `app.psum.band.*` on 5 more places; no other Polish line found in ua/en (card and offer texts stay Polish in English by rule); written by AI; not yet read by a native speaker
2026-12-17, Sonnet + Opus (AI), v4.9 GUS 2024 job group names (`pay.group` in `ua/opportunities.json`, 18 new or renamed groups, 42 cards), written by AI; not yet read by a native speaker
2026-12-17, machine leak check of the saved file (`tests/i18n_export.mjs`, 30 kids, ua and en) + Opus, `core.band.0–2`, `core.need.wysoka|srednia|niska`, `core.deadline.declaration` (7 keys, same texts as the existing `app.psum.band.*`, `story.need.*` and `app.date.declaration`; also used on the screens for the resilience level and the declaration date), written by AI; not yet read by a native speaker
