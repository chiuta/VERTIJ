# Tekşerüv aläti

Sürüm 1.0.0, 2026 senesi decabr 11.

## Neler tekşerildi

| Unsur | Nasıl | Netice |
|---|---|---|
| Ilovede ve taqdimatta fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) | `node fff-kit/build.mjs check` | eki sayfada da tamam |
| Emniyet siyaseti (CSP): hariciy talap yoq, skriptler yalnız faylden | `check` ve Chromium'da açuv | konsolda hata yoq |
| "Şeffaflıq" diyalog penceresi (sürüm, ağ, saqlanğan malümat) | Chromium'da açıldı, 360 px | açıla, taşma yoq |
| 3 tilde menü (de, yi, hy), er bir tüymege basıldı | yazılım WebGL ile Chromium | hata yoq, romen metini qalmadı |
| Ecoul Stringurilor kampaniyası: başlatuv, seviye kartı, toqtatuv ve devam ettirüv | yazılım WebGL ile Chromium (ro, en, de, sr, yi) | hata yoq, romen metini qalmadı |
| Bir qaç brauzer motorında serbest oyun ve kampaniya | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Mustaqil faylda salon rey berüvi, orkestr, pilot ve navigator | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| 27 tilniñ episinde taqdimat sayfası, 360 px | Chromium | taşma yoq; yidiş sağdan solğa |
| 27 README'deki ve rehberlerdeki nisbiy bağlantılar | skript | episi açıla |
| Oflayn rejim (PWA) | ekinci ziyaret, ağ yoq | çalışa |

## Neler tekşerilmedi

- Aqiqiy telefonda, aqiqiy GPU ile yaki sesni diñlep hiç bir şey.
- Canlı oyun alı (hesap, kub qırı haqqında añlatma, çizilgen atlas, soñuna qadar oynalğan dersler).
- Romen ve ingliz tillerinden maada 25 tilge tercimeler suniy zekâ yardımı ile yapıldı ve ana tili sahipleri tarafından közden keçirilmedi; eñ aşağı añaşıq: romani, qırımtatar, rusin.
- claude.ai (artifact) nusqası kitsiz yalnız romen ve ingliz tillerinde qalır.
- GitHub'da CI içinde çalıştırıv.

<!-- traducere: crh=automat -->
