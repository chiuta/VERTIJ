#!/usr/bin/env python3
# Unește page.html + scene.glsl + app.js în ../vertij.html (fișierul publicat), apoi reface sigiliile:
# hash-ul CSP al scriptului principal, mărimea, sha256 din fff-info și data-fff-hash, plus ../app.json.
# page.html conține deja blocul fff-kit; kitul însuși se actualizează cu unealta lui, din afara acestui depozit.
import os, re, json, hashlib, base64
d = os.path.dirname(os.path.abspath(__file__))
r = lambda n: open(os.path.join(d, n), encoding='utf-8').read()
js = r('app.js')
p = r('page.html').replace('{{SCENE}}', r('scene.glsl')).replace('{{JS}}', js)

# 1. CSP: ultimul hash din script-src e al scriptului principal (primele trei sunt ale kitului)
h = base64.b64encode(hashlib.sha256(('\n' + js + '\n').encode()).digest()).decode()
csp = re.search(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*)"', p).group(1)
hs = re.findall(r"'sha256-[^']+'", csp)
p = p.replace(csp, csp.replace(hs[-1], "'sha256-" + h + "'"), 1)

# 2. mărimea și sha256 (calculat cu cele două câmpuri de hash golite, ca în fff-kit)
blank = lambda s: re.sub(r'"sha256":"[0-9a-f]*"', '"sha256":""', re.sub(r'data-fff-hash="[0-9a-f]*"', 'data-fff-hash=""', s))
for _ in range(3):
    n = len(p.encode())
    p = re.sub(r'"sizeBytes":\d+', '"sizeBytes":%d' % n, p)
sha = hashlib.sha256(blank(p).encode()).hexdigest()
p = re.sub(r'"sha256":"[0-9a-f]*"', '"sha256":"%s"' % sha, re.sub(r'data-fff-hash="[0-9a-f]*"', 'data-fff-hash="%s"' % sha, p))
open(os.path.join(d, '..', 'vertij.html'), 'w', encoding='utf-8', newline='').write(p)

# 3. app.json = fff-info, formatat
info = json.loads(re.search(r'<script type="application/json" id="fff-info">(.*?)</script>', p, re.S).group(1))
open(os.path.join(d, '..', 'app.json'), 'w', encoding='utf-8').write(json.dumps(info, ensure_ascii=False, indent=2) + '\n')
print(len(p.encode()), 'octeți', sha)
