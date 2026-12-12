# Stan weryfikacji

Wersja 1.1.0, 12 grudnia 2026.

## Co zweryfikowano

| Element | Jak | Wynik |
|---|---|---|
| fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) w aplikacji i w prezentacji | `node fff-kit/build.mjs check` | ok na obu stronach |
| Polityka bezpieczeństwa (CSP): brak żądań zewnętrznych, skrypty tylko z pliku | `check` i otwarcie w Chromium | brak błędów w konsoli |
| Okno „Przejrzystość" (wersja, sieć, zapisane dane) | otwarte w Chromium, 360 px | otwiera się, bez przepełnienia |
| Menu w 3 językach (de, yi, hy), naciśnięto każdy przycisk | Chromium z programowym WebGL | bez błędów, nie został żaden rumuński tekst |
| Kampania Ecoul Stringurilor: start, karta poziomu, zatrzymanie i wznowienie | Chromium z programowym WebGL (ro, en, de, sr, yi) | bez błędów, nie został żaden rumuński tekst |
| Gra swobodna i kampania na kilku silnikach przeglądarek | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Głosowanie sali, orkiestra, pilot i nawigator w samodzielnym pliku | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| Strona prezentacji we wszystkich 27 językach przy 360 px | Chromium | bez przepełnienia; jidysz od prawej do lewej |
| Linki względne w 27 plikach README i w przewodnikach | skrypt | wszystkie się rozwiązują |
| Tryb offline (PWA) | druga wizyta, bez sieci | działa |

## Czego nie zweryfikowano

- Niczego na prawdziwym telefonie, z prawdziwym GPU ani ze słuchanym dźwiękiem.
- Bieżącego stanu gry (wynik, ostrzeżenie o krawędzi sześcianu, narysowany atlas, lekcje odegrane do końca).
- Tłumaczenia na 25 języków poza rumuńskim i angielskim powstały z pomocą AI i nie zostały sprawdzone przez rodzimych użytkowników; najmniejsza pewność: romski, krymskotatarski, rusiński.
- Kopia w claude.ai (artifact) pozostaje tylko po rumuńsku i angielsku, bez kitu.
- Uruchomienie w CI na GitHubie.

<!-- traducere: pl=automat -->
