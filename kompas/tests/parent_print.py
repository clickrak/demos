"""Parent page print check (Studia v3.10): python3 kompas/tests/parent_print.py [--all]
Loads test kids through the real "Wczytaj plik" input, opens #/rodzic and prints it to an A4 PDF in pl, ua and en.
Every kid must fit on exactly one page, with no script errors. Kids: A, C and C with four starred offers
(no persona has stars, so the test stars the first reachable offers of C's best cards). --all checks all 30 kids.
Needs: playwright, node. Starts its own static server."""
import json, subprocess, sys, threading, http.server, functools, socketserver, tempfile, re
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent
P = json.loads((ROOT / 'studia/data/personas.json').read_text())
KIDS = list(range(len(P))) if '--all' in sys.argv else [0, 2]
JS = """import {readFileSync} from 'node:fs';import {scoreAll} from '%s/core/scoring.js';import {buildMarkdown} from '%s/core/export.js';
const j=p=>JSON.parse(readFileSync('%s/'+p));
const data={dimensions:j('core/dimensions.json'),strengths:j('core/strengths.json'),config:j('studia/data/config.json'),questions:j('studia/data/questions.json'),opportunities:j('studia/data/opportunities.json'),offers:j('studia/data/db/pl/krakow/offers.json'),campuses:j('studia/data/db/pl/krakow/campuses.json'),sources:j('studia/data/sources.json'),scenarios:j('studia/data/scenarios.json')};
const P=j('studia/data/personas.json');const out=%s.map(i=>[P[i].id,buildMarkdown(P[i].answers,scoreAll(P[i].answers,data),data,'2026-12-04')]);
const c=structuredClone(P[2].answers),r=scoreAll(c,data);c.stars=[...new Set(r.cards.flatMap(x=>x.offers).filter(o=>o.check.reachable).map(o=>o.offer.id))].slice(0,4);
out.push([P[2].id+'*',buildMarkdown(c,scoreAll(c,data),data,'2026-12-04')]);console.log(JSON.stringify(out));""" % (ROOT, ROOT, ROOT, json.dumps(KIDS))
files = json.loads(subprocess.run(['node', '--input-type=module', '-e', JS], capture_output=True, text=True, check=True).stdout)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT))); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
bad = []; tmp = Path(tempfile.mkdtemp())
with sync_playwright() as p:
    b = p.chromium.launch()
    for lang in ['pl', 'ua', 'en']:
        for kid, md in files:
            pg = b.new_page(viewport={'width': 1280, 'height': 900}); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(f'http://127.0.0.1:{port}/studia/index.html' + ('' if lang == 'pl' else f'?lang={lang}')); pg.wait_for_timeout(600)
            f = tmp / 'kid.md'; f.write_text(md)
            pg.set_input_files('[data-load]', str(f)); pg.wait_for_timeout(400)
            if lang != 'pl': pg.evaluate(f"document.querySelector('[data-uilang=\"{lang}\"]')?.click()"); pg.wait_for_timeout(300)
            pg.evaluate("location.hash='#/rodzic'"); pg.wait_for_timeout(400)
            if not pg.query_selector('.parent'): bad.append(f'{lang}/{kid}: no parent page'); pg.close(); continue
            pdf = pg.pdf(format='A4', prefer_css_page_size=True)
            pages = len(re.findall(rb'/Type\s*/Page[^s]', pdf))
            print(f'{lang} {kid}: {pages} page(s)' + (f' ERR {errs[:1]}' if errs else ''))
            if pages != 1: bad.append(f'{lang}/{kid}: {pages} pages')
            if errs: bad.append(f'{lang}/{kid}: script error {errs[0]}')
            pg.close()
    b.close()
print('FAIL: ' + '; '.join(bad) if bad else f'OK: parent page is one A4 page ({len(files)} kids x 3 languages)'); sys.exit(1 if bad else 0)
