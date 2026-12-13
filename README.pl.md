# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Kolejka górska przez jedenaście fraktalnych światów, w jednym pliku HTML.**

Wersja: 1.1.0 · Ostatnia aktualizacja: 12 grudnia 2026 · Stan: eksperymentalny

![VERTIJ](assets/apollonian.jpg)

## Czym jest

VERTIJ to trójwymiarowy przejazd przez fraktale rysowane metodą raymarchingu, działający w przeglądarce: 13,2 km na okrążenie, jedenaście światów, trzy pasy, kryształy, pułapki, pętle i sześcian z 729 ponumerowanych pokoi. Nie wymaga instalacji, konta ani serwera i nie pokazuje reklam.

## Wypróbuj

- Online: otwórz stronę prezentacji i naciśnij **Zacznij przejazd**. → <https://vertij.chiuta.ro/>
- Prosto do gry: <https://vertij.chiuta.ro/vertij.html>
- Kampania *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Offline: pobierz `vertij.html` i otwórz go w aktualnej przeglądarce. Wszystko jest w tym jednym pliku.

## Co jest w środku

- **Jedenaście światów**: Wieczny Horyzont, Katedra Apollonian, Miasto Menger, Flota Mandelbox, Świątynie Sierpinski, Twój Ogród, Rafa gyroidu, Labirynt sześcianów, Ogród Mandelbulb, Kwaternionowa Julia, Hipersześcian 4D.
- **Przejazd**: pasy, skoki nad lukami, szybowanie, spiralne pętle, komnaty Hilberta, rozjazdy, 5-sekundowe cofnięcie.
- **Kalejdoskop**: trzy kryształy z rzędu składają świat w 3, 6, 8 lub 12 luster.
- **Sześcian**: numery pokoi, których sumy cyfr są współrzędnymi; liczby pierwsze oznaczają pułapki; krawędź to wyjście.
- **Pracownia**: edytor trasy, światy ze słowa, zdjęcia lub piosenki, kody światów do udostępniania.
- **Dźwięk**: generowana ścieżka dźwiękowa w g-moll, 85 BPM, albo twój własny plik audio.
- **Komfort**: kampania, tryb relaksu, tryb bez zawrotów głowy, przejazd tylko na słuch, tryb foto, VR obok siebie, kopuła 180°.
- **Ecoul Stringurilor**: druga kampania z 79 trasami: po jednej na każdy wymiar, od 0D do Ostatecznej Osobliwości. Etapy 1D–52D niosą też po rozdziale powieści „Ecoul Stringurilor”.
- **Pod maską**: każdy świat ma własny program shadera, kompilowany w tle: przejazd zaczyna się od razu na lekkim stopniu i podnosi jakość tylko wtedy, gdy klatki pozostają szybkie.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/pl/joc.jpg) |

## Sterowanie

Dotyk: dotknij lewej lub prawej strony, żeby zmienić pas, przeciągnij, żeby się rozejrzeć. Klawiatura: ← → pas, ↑ ↓ prędkość, Enter skok, Spacja pauza, Q i E obracają czwarty wymiar.

## Znane ograniczenia

- Sprawdzono w Chromium, Firefoksie i WebKicie, wszędzie z renderowaniem programowym. Prawdziwe telefony, prawdziwe karty graficzne i dźwięk nie zostały jeszcze wypróbowane.
- Interfejs, strona prezentacji i przewodnik użytkownika istnieją w 27 językach. Tłumaczenia powstały z pomocą SI i nie były sprawdzane przez rodzimych użytkowników języka; 19 języków poza pierwotnymi ośmioma było sprawdzanych najmniej.
- Głosowanie sali, pilot z nawigatorem i orkiestra działają także w samodzielnym pliku: urządzenia łączą się kodem sali i przekaźnikiem zgodnym z ntfy (domyślnie ntfy.sh, który przyjmuje najwyżej 250 wiadomości dziennie z jednego adresu), a w tej samej sieci mogą przejść na połączenie bezpośrednie.
- Obraz porusza się szybko i pulsuje. Osoby wrażliwe na migoczące światło lub cierpiące na chorobę lokomocyjną powinny użyć trybu „Bez zawrotów głowy” albo nie korzystać z aplikacji.

## Dokumentacja

[Przewodnik użytkownika (RO)](docs/GHID.md) · [Przewodnik użytkownika (EN)](docs/GUIDE.md) · [Nota techniczna (RO)](docs/TEHNIC.md) · [Stan weryfikacji](docs/VERIFICARE.pl.md) · [Historia wersji](CHANGELOG.md)

## Budowanie

`cd src && python3 build.py` łączy `page.html`, `scene.glsl` i `app.js` w jeden plik.

## Licencja

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). Projekt osobisty, nie oficjalna usługa. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Wsparcie

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)

<!-- traducere: pl=automat -->
