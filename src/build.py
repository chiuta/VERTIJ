#!/usr/bin/env python3
# Unește page.html + scene.glsl + app.js în ../vertij.html (fișierul publicat).
import os
d=os.path.dirname(os.path.abspath(__file__)); r=lambda n: open(os.path.join(d,n),encoding='utf-8').read()
p=r('page.html').replace('{{SCENE}}',r('scene.glsl')).replace('{{JS}}',r('app.js'))
p=p.replace('</head>','<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="assets/icon.svg" type="image/svg+xml"><meta name="theme-color" content="#07050d">\n</head>',1)
open(os.path.join(d,'..','vertij.html'),'w',encoding='utf-8').write(p); print(len(p),'caractere')
