"""Polish text left in the Ukrainian and English screens (Studia v4.8 L0): python3 kompas/tests/i18n_leaks.py [--list]
Loads the same three test kids as tests/ui_text.py through the real "Wczytaj plik" input, visits every screen of ui_text.py plus the
pages outside the flow (slownik, ukraina, zrodla) in pl, ua and en, with every <details> block open, and reports every line of 12+ characters that is the same as a
line on the same Polish screen and still holds a Polish word of 4+ letters.
Allowed (read from the data, so the list keeps itself up to date):
  en: card texts (opportunities.json) and offer texts (offers.json): they stay Polish in English (Szymon, 24 Nov 2026);
  both: university, campus, stop and source names, and the Polish terms the glossary keeps (glossary.json `pl`).
Exit 1 if a leak is left. Does not touch the ui_text.py snapshot. Needs: playwright, node. Starts its own static server."""
import re, json, subprocess, sys, threading, http.server, functools, socketserver
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent
S = ROOT / 'studia'
KIDS = [0, 7, 21]
# v4.10 E3: one extra file (not a persona, so the snapshot stays): kid B (index 1) who also picked Germany as a home place, starred one
# UEK offer and tapped expected matura %, so the abroad offers and the UEK points block are on the screens too.
EXTRA = {'from': 1, 'homePlaces': ['Niemcy'], 'stars': ['uek-finanse'], 'expected': {'matematyka': {'p': 70, 'r': 60}, 'angielski': {'p': 80}}}
ALL = KIDS + ['x']
# ui_text.py ROUTES plus the pages outside the flow. ('ja', 'swiat', 'droga' are chapter names, not routes: #/ja opens the start page.)
ROUTES = ['start','pewnosc','matura','jezyki','zajecia','sytuacje','styl','wartosci','mocne','odbicie','sily','karty','dlugosc','zasieg',
          'niepokoj','refleksja','kompas','wyniki','rodzic','kalendarz','slownik','ukraina','zrodla']
LANGS = ['ua', 'en']
j = lambda p: json.loads((S / p).read_text())

def strings(x):
    if isinstance(x, str): yield x
    elif isinstance(x, list):
        for v in x: yield from strings(v)
    elif isinstance(x, dict):
        for k, v in x.items():
            if k not in ('id', 'url', 'sourceId', 'cluster'): yield from strings(v)

# Allowed Polish pieces. Names: universities, campuses, stops, sources; glossary terms.
names = set()
for o in j('data/db/pl/krakow/offers.json'):
    names.add(o.get('institution', ''))
for c in j('data/db/pl/krakow/campuses.json'):
    names.update([c.get('name', ''), c.get('address', '')])
names.update(strings(j('data/db/pl/krakow/transport.json')))
for s in j('data/sources.json'):
    names.add(s.get('title', ''))
for g in j('i18n/glossary.json'):
    names.add(g.get('pl', ''))
allow = {'ua': set(names), 'en': set(names) | set(strings(j('data/opportunities.json'))) | set(strings(j('data/db/pl/krakow/offers.json')))}
# Short university names the app writes (`shortInst` in app.js), read from the code so the list follows it.
app = (S / 'app.js').read_text(); m = re.search(r'const shortInst = .*?;\n', app, re.S)
names |= set(re.findall(r", '([^']+)'\)", m.group(0))) if m else set()
allow['ua'] |= names; allow['en'] |= names
# Card lists (roles, places …) are shown one item at a time: allow each comma-separated part too.
allow['en'] |= {x.strip() for a in list(allow['en']) for x in a.split(',')}
allow['en'] |= {'Kraków'}  # the city keeps its Polish spelling in English
# Compare without spaces and case: the compass drawing splits names over lines and innerText joins them; CSS may set capitals.
N = lambda s: re.sub(r'\s+', '', s).lower()
allow = {k: sorted({N(a) for a in v if a and len(a) >= 3}, key=len, reverse=True) for k, v in allow.items()}

# Polish vocabulary: words of 4+ letters in the Polish texts that never appear in the English texts (so "Kraków", "matura", "Test" are not counted
# when English uses them too). Any word with a Polish letter counts.
WORD = re.compile(r"[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]{4,}")
def words(x): return {w.lower() for s in strings(x) for w in WORD.findall(s)}
pl_words = words(j('i18n/pl.json')) | words(json.loads((ROOT / 'core/i18n/pl.json').read_text())) | words(j('data/questions.json'))
en_words = words(j('i18n/en.json')) | words(json.loads((ROOT / 'core/i18n/en.json').read_text()))
for p in (S / 'i18n/en').glob('*.json'): en_words |= words(json.loads(p.read_text()))
POLISH = (pl_words - en_words)
def polish_word(line):
    return [w for w in WORD.findall(line) if re.search('[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]', w) or w.lower() in POLISH]

def leak(line, lang):
    rest = N(line)
    for a in allow[lang]:
        if a in rest: rest = rest.replace(a, '|')
    return [w for w in polish_word(line) if w.lower() in rest]

JS = """import {readFileSync} from 'node:fs';import {scoreAll} from '%s/core/scoring.js';import {buildMarkdown} from '%s/core/export.js';
const j=p=>JSON.parse(readFileSync('%s/'+p));
const data={dimensions:j('core/dimensions.json'),strengths:j('core/strengths.json'),config:j('studia/data/config.json'),questions:j('studia/data/questions.json'),opportunities:j('studia/data/opportunities.json'),offers:j('studia/data/db/pl/krakow/offers.json'),campuses:j('studia/data/db/pl/krakow/campuses.json'),sources:j('studia/data/sources.json'),scenarios:j('studia/data/scenarios.json')};
const P=j('studia/data/personas.json');const E=%s;const b=P[E.from].answers;const x={...b,homePlaces:[...(b.homePlaces||[]),...E.homePlaces],stars:E.stars,expected:E.expected};
const out=[...%s.map(i=>P[i].answers),x].map(a=>buildMarkdown(a,scoreAll(a,data),data,'2026-11-21'));console.log(JSON.stringify(out));""" % (ROOT, ROOT, ROOT, json.dumps(EXTRA), json.dumps(KIDS))
files = json.loads(subprocess.run(['node', '--input-type=module', '-e', JS], capture_output=True, text=True, check=True).stdout)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT))); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
GRAB = "(()=>{document.querySelectorAll('details').forEach(d=>d.open=true);const hid=[...document.querySelectorAll('[data-onlylang][hidden]')].map(e=>[e,e.parentNode,e.nextSibling]);hid.forEach(([e])=>e.remove());const out=[...document.querySelectorAll('header.top, main, footer.foot')].map(e=>e.innerText).join('\\n');hid.forEach(([e,p,n])=>p.insertBefore(e,n));return out})()"
texts = {}; errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for lang in ['pl'] + LANGS:
        for ki, md in zip(ALL, files):
            pg = b.new_page(viewport={'width': 1280, 'height': 900})
            pg.on('pageerror', lambda e, lang=lang, ki=ki: errs.append(f'{lang}/{ki}: {e}'))
            pg.route(re.compile(r'gc\.zgo\.at'), lambda r: r.abort())  # the site-wide counter: not part of the test
            pg.clock.set_fixed_time('2026-11-21T12:00:00')
            pg.goto(f'http://127.0.0.1:{port}/studia/index.html' + ('' if lang == 'pl' else f'?lang={lang}')); pg.wait_for_timeout(600)
            md_path = Path(f'/tmp/kid_leaks_{ki}.md'); md_path.write_text(md)
            pg.set_input_files('[data-load]', str(md_path)); pg.wait_for_timeout(400)
            for r in ROUTES:
                pg.evaluate(f"location.hash='#/{r}'"); pg.wait_for_timeout(300)
                t = pg.evaluate(GRAB)
                texts[(lang, ki, r)] = [l.strip() for l in t.split('\n') if l.strip()]
            pg.close()
    b.close()
found = {}
for lang in LANGS:
    for ki in ALL:
        for r in ROUTES:
            pl = set(texts[('pl', ki, r)])
            for line in texts[(lang, ki, r)]:
                if len(line) < 12 or line not in pl: continue
                w = leak(line, lang)
                if w: found.setdefault((lang, line), set()).add(r)
for e in errs[:5]: print('JS error', e)
if not found:
    print(f'No Polish text left in {"/".join(LANGS)} ({len(ROUTES)} screens x {len(ALL)} kids)'); sys.exit(1 if errs else 0)
print(f'Polish text left: {len(found)} lines')
for (lang, line), rs in sorted(found.items()):
    print(f'  {lang} [{",".join(sorted(rs))}] {line[:140]}')
sys.exit(1)
