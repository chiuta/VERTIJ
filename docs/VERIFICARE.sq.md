# Gjendja e verifikimit

Versioni 1.1.0, 12 dhjetor 2026.

## Çfarë u verifikua

| Elementi | Si | Rezultati |
|---|---|---|
| fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) në aplikacion dhe në prezantim | `node fff-kit/build.mjs check` | në rregull në të dyja faqet |
| Politika e sigurisë (CSP): pa kërkesa të jashtme, skriptet vetëm nga skedari | `check` dhe hapja në Chromium | pa gabime në konsolë |
| Dritarja "Transparenca" (versioni, rrjeti, të dhënat e ruajtura) | hapur në Chromium, 360 px | hapet, pa tejkalim |
| Menyja në 3 gjuhë (de, yi, hy), çdo buton i shtypur | Chromium me WebGL softuerik | pa gabime, pa tekst rumanisht të mbetur |
| Fushata Ecoul Stringurilor: nisja, fleta e nivelit, ndalimi dhe vazhdimi | Chromium me WebGL softuerik (ro, en, de, sr, yi) | pa gabime, pa tekst rumanisht të mbetur |
| Lojë e lirë dhe fushatë në disa motorë shfletuesish | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Votimi i sallës, orkestra, piloti dhe navigatori në skedarin e pavarur | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| Faqja e prezantimit në të 27 gjuhët në 360 px | Chromium | pa tejkalim; jidishja nga e djathta në të majtë |
| Lidhjet relative në 27 README-t dhe në udhëzuesit | skript | të gjitha zgjidhen |
| Mënyra pa internet (PWA) | vizita e dytë, pa rrjet | funksionon |

## Çfarë nuk u verifikua

- Asgjë në një telefon të vërtetë, me GPU të vërtetë, ose me zërin të dëgjuar.
- Gjendja e drejtpërdrejtë e lojës (pikët, paralajmërimi i skajit të kubit, atlasi i vizatuar, mësimet e luajtura deri në fund).
- Përkthimet në 25 gjuhët e tjera përveç rumanishtes dhe anglishtes janë me ndihmën e IA-së dhe nuk janë shqyrtuar nga folës amtarë; besueshmëria më e ulët: romanishtja, tatarishtja e Krimesë, rusinishtja.
- Kopja në claude.ai (artefakt) mbetet vetëm në rumanisht dhe anglisht, pa kit.
- Ekzekutimi në CI në GitHub.

<!-- traducere: sq=automat -->
