#!/usr/bin/env python3
# Unește page.html + scene.glsl + app.js în ../vertij.html (jocul, fișierul publicat), cu versiunea și data aplicației citite
# din ../index.html, apoi reface sigiliile (hash-urile CSP, mărimea, sha256 din fff-info, data-fff-hash) și cheia de cache din
# ../sw.js (sha256 peste index.html + vertij.html). app.json descrie aplicația (index.html), deci nu se scrie aici.
# page.html conține blocul fff-kit și bara „versiune nouă”; kitul se actualizează cu unealta lui, din afara acestui depozit.
# Rulează după orice modificare a surselor sau a index.html (și după uneltele hubului):  python3 src/build.py
# python3 src/build.py --check  : nu scrie nimic; iese cu 1 dacă vertij.html sau sw.js nu sunt la zi.
import os, re, sys, hashlib, base64
d = os.path.dirname(os.path.abspath(__file__))
r = lambda n: open(os.path.join(d, n), encoding='utf-8').read()
index = r('../index.html')
meta = lambda n: re.search(r'<meta name="%s" content="([^"]+)">' % n, index).group(1)
js = r('app.js')
p = r('page.html').replace('{{VERSION}}', meta('application-version')).replace('{{DATE}}', meta('last-updated'))
p = p.replace('{{SCENE}}', r('scene.glsl')).replace('{{JS}}', js)

# 1. CSP: câte un hash pentru fiecare script inline executabil, în ordinea din pagină
def executabil(atribute):
    t = re.search(r'\btype="([^"]*)"', atribute)
    return not t or t.group(1) in ('module', 'text/javascript')
hashes = ''.join(" 'sha256-%s'" % base64.b64encode(hashlib.sha256(corp.encode()).digest()).decode()
                 for atribute, corp in re.findall(r'<script\b([^>]*)>(.*?)</script>', p, re.S) if executabil(atribute))
p, gasit = re.subn(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*?script-src \'self\')(?: \'sha256-[^\']+\')*',
                   lambda m: m.group(1) + hashes, p, count=1)
assert gasit, 'CSP fără script-src \'self\''

# 2. mărimea și sha256 (calculat cu cele două câmpuri de hash golite, ca în fff-kit)
blank = lambda s: re.sub(r'"sha256":"[0-9a-f]*"', '"sha256":""', re.sub(r'data-fff-hash="[0-9a-f]*"', 'data-fff-hash=""', s))
for _ in range(3):
    n = len(p.encode())
    p = re.sub(r'"sizeBytes":\d+', '"sizeBytes":%d' % n, p)
sha = hashlib.sha256(blank(p).encode()).hexdigest()
p = re.sub(r'"sha256":"[0-9a-f]*"', '"sha256":"%s"' % sha, re.sub(r'data-fff-hash="[0-9a-f]*"', 'data-fff-hash="%s"' % sha, p))

# 3. cheia de cache din sw.js se schimbă când se schimbă oricare dintre cele două pagini
rb = lambda n: open(os.path.join(d, '..', n), 'rb').read()
key = hashlib.sha256(rb('index.html') + p.encode()).hexdigest()[:8]
sw = rb('sw.js').decode()
sw2, gasit = re.subn(r'^(var C=\'[^\']*?)\.u[0-9a-f]*\'', lambda m: m.group(1) + '.u' + key + "'", sw, count=1, flags=re.M)
assert gasit, 'sw.js: nu găsesc cheia de cache var C=\'….u…\''

new = {'vertij.html': p.encode(), 'sw.js': sw2.encode()}
if '--check' in sys.argv:
    stale = [n for n, b in new.items() if rb(n) != b]
    print('de refăcut (python3 src/build.py): ' + ', '.join(stale) if stale else 'vertij.html și sw.js sunt la zi')
    sys.exit(1 if stale else 0)
for n, b in new.items():
    open(os.path.join(d, '..', n), 'wb').write(b)
print(len(p.encode()), 'octeți', sha, '· cache .u' + key)
