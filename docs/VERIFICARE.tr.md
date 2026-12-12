# Doğrulama durumu

Sürüm 1.0.0, 11 Aralık 2026.

## Neler doğrulandı

| Öğe | Nasıl | Sonuç |
|---|---|---|
| Uygulamada ve sunumda fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) | `node fff-kit/build.mjs check` | iki sayfada da tamam |
| Güvenlik ilkesi (CSP): dış istek yok, betikler yalnızca dosyadan | `check` ve Chromium'da açma | konsol hatası yok |
| "Şeffaflık" iletişim kutusu (sürüm, ağ, saklanan veriler) | Chromium'da açıldı, 360 px | açılıyor, taşma yok |
| 3 dilde menü (de, yi, hy), her düğmeye basıldı | yazılım WebGL'li Chromium | hata yok, Romence metin kalmadı |
| Ecoul Stringurilor kampanyası: başlatma, seviye kartı, durdurma ve sürdürme | yazılım WebGL'li Chromium (ro, en, de, sr, yi) | hata yok, Romence metin kalmadı |
| Birkaç tarayıcı motorunda serbest oyun ve kampanya | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Bağımsız dosyada salon oylaması, orkestra, pilot ve navigatör | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| 27 dilin hepsinde sunum sayfası, 360 px | Chromium | taşma yok; Yidişçe sağdan sola |
| 27 README'deki ve kılavuzlardaki göreli bağlantılar | betik | hepsi çözümleniyor |
| Çevrimdışı mod (PWA) | ikinci ziyaret, ağ yok | çalışıyor |

## Neler doğrulanmadı

- Gerçek bir telefonda, gerçek bir GPU ile veya sesi dinleyerek hiçbir şey.
- Canlı oyun durumu (skor, küp kenarı uyarısı, çizilen atlas, sonuna kadar oynanan dersler).
- Romence ve İngilizce dışındaki 25 dile çeviriler yapay zekâ destekli olup anadili konuşanlarca gözden geçirilmedi; en düşük güven: Romani, Kırım Tatarcası, Rusinçe.
- claude.ai (artifact) kopyası kit olmadan yalnızca Romence ve İngilizce kalır.
- GitHub'da CI içinde çalıştırma.

<!-- traducere: tr=automat -->
