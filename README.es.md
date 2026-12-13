# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Una montaña rusa por once mundos fractales, en un solo archivo HTML.**

Versión: 1.1.0 · Última actualización: 12 de diciembre de 2026 · Estado: experimental

![VERTIJ](assets/apollonian.jpg)

## Qué es

VERTIJ es un viaje 3D por fractales dibujados con trazado de rayos que funciona en el navegador: 13,2 km por vuelta, once mundos, tres carriles, cristales, trampas, bucles y un cubo de 729 salas numeradas. Sin instalación, sin cuenta, sin servidor y sin anuncios.

## Pruébalo

- En línea: abre la página de presentación y pulsa **Empezar el viaje**. → <https://chiuta.github.io/VERTIJ/>
- Directo al juego: <https://vertij.chiuta.ro/vertij.html>
- Campaña *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Sin conexión: descarga `vertij.html` y ábrelo en un navegador reciente. Todo está en ese archivo.

## Qué contiene

- **Once mundos**: Horizonte eterno, Catedral de Apolonio, Ciudad de Menger, Flota Mandelbox, Templos de Sierpinski, Tu Jardín, Arrecife giroide, Laberinto de cubos, Jardín Mandelbulb, Julia cuaterniónico, Hipercubo 4D.
- **El viaje**: carriles, saltos sobre huecos, planeo, bucles helicoidales, cámaras de Hilbert, bifurcaciones, retroceso de 5 segundos.
- **El caleidoscopio**: tres cristales seguidos pliegan el mundo en 3, 6, 8 o 12 espejos.
- **El cubo**: números de sala cuyas sumas de cifras son coordenadas; los primos indican trampas; el borde es la salida.
- **El taller**: editor de trazado, mundos a partir de una palabra, una foto o una canción, códigos de mundo para compartir.
- **El sonido**: banda sonora generada en sol menor a 85 BPM, o tu archivo de audio.
- **Comodidad**: campaña, modo relajado, modo sin mareo, viaje de oído, modo foto, VR lado a lado, cúpula de 180°.
- **Ecoul Stringurilor**: una segunda campaña con 79 trazados: uno por cada dimensión, desde 0D hasta la Singularidad Final. Las etapas 1D–52D llevan además un capítulo de la novela «Ecoul Stringurilor».
- **Bajo el capó**: cada mundo tiene su propio programa de shader, compilado en segundo plano: el viaje empieza al instante en un nivel ligero y sube de calidad solo mientras los fotogramas siguen siendo rápidos.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/es/joc.jpg) |

## Controles

Táctil: toca a la izquierda o a la derecha para cambiar de carril, arrastra para mirar alrededor. Teclado: ← → carril, ↑ ↓ velocidad, Intro salto, Espacio pausa, Q y E giran la cuarta dimensión.

## Límites conocidos

- Comprobado en Chromium, Firefox y WebKit, todos con renderizado por software. Los teléfonos reales, las tarjetas gráficas reales y el sonido aún no se han probado.
- La interfaz está en rumano e inglés (2 de 8). Los textos largos de ayuda están solo en rumano.
- El voto de la sala, el piloto con navegante y la orquesta funcionan también en el archivo independiente: los dispositivos se enlazan con un código de sala y un relé compatible con ntfy (ntfy.sh por defecto, que acepta como máximo 250 mensajes al día desde una dirección) y, en la misma red, pueden pasar a un enlace directo.
- La imagen se mueve deprisa y palpita. Quien sea sensible a las luces intermitentes o al mareo por movimiento debería usar el modo «Sin mareo» o evitar la aplicación.

## Documentación

[Guía (RO)](docs/GHID.md) · [Guía (EN)](docs/GUIDE.md) · [Nota técnica (RO)](docs/TEHNIC.md) · [Estado de la verificación](docs/VERIFICARE.es.md) · [Historial](CHANGELOG.md)

## Construcción

`cd src && python3 build.py` une `page.html`, `scene.glsl` y `app.js` en un solo archivo.

## Licencia

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). Proyecto personal, no un servicio oficial. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Apoyo

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)

<!-- traducere: es=automat -->
