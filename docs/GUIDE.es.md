# VERTIJ: guía del usuario

Versión: 1.1.0 · Última actualización: 12 de diciembre de 2026 · [English](GUIDE.md) · [Română](GHID.md) · [Français](GUIDE.fr.md) · [Italiano](GUIDE.it.md) · [Español](GUIDE.es.md) · [Português](GUIDE.pt.md) · [Deutsch](GUIDE.de.md) · [Magyar](GUIDE.hu.md) · [Українська](GUIDE.uk.md) · [Romani čhib](GUIDE.rmy.md) · [Türkçe](GUIDE.tr.md) · [Qırımtatarca](GUIDE.crh.md) · [Русский](GUIDE.ru.md) · [Српски](GUIDE.sr.md) · [Slovenčina](GUIDE.sk.md) · [Български](GUIDE.bg.md) · [Hrvatski](GUIDE.hr.md) · [Ελληνικά](GUIDE.el.md) · [ייִדיש](GUIDE.yi.md) · [Čeština](GUIDE.cs.md) · [Polski](GUIDE.pl.md) · [Հայերեն](GUIDE.hy.md) · [Русиньскый язык](GUIDE.rue.md) · [Shqip](GUIDE.sq.md) · [Македонски](GUIDE.mk.md) · [Esperanto](GUIDE.eo.md) · [Latina](GUIDE.la.md)

## Antes de empezar

La imagen se mueve rápido, gira y pulsa. Si eres sensible a las luces intermitentes o te mareas con el movimiento, pulsa **Sin mareos** desde la introducción o no uses la aplicación. Detente si notas malestar.

Necesitas un navegador reciente con WebGL. En equipos modestos la imagen pasa sola a una calidad menor y te avisa. Cambia el idioma de la interfaz en Menú → Ajustes → Idioma (27 idiomas).

## La pantalla

- **Arriba, a la izquierda**: el nombre del mundo, los tres números de la habitación, la escala, las coordenadas en el cubo y, cuando toca, la misión o el objetivo del capítulo.
- **Arriba, a la derecha**: velocidad, puntuación, cadena de cristales, vidas, récord y fuerza G.
- **Abajo**: Freno, Salto, Turbo, Atrás 5 s, Pausa, Menú y el control deslizante 4D.

## Controles

| Acción | Táctil | Teclado |
|---|---|---|
| Cambiar de carril | tocas a la izquierda o a la derecha | ← → |
| Mirar alrededor | arrastras con el dedo | |
| Velocidad | Freno, Turbo | ↓ ↑ |
| Salto | Salto | Enter |
| Pausa | Pausa | Espacio |
| Rotar la cuarta dimensión | control deslizante 4D | Q, E |
| En vuelo libre, subir o bajar | | ↑ ↓ |

## Cómo se juega

1. Los **cristales** están en tres carriles y tienen tres colores. Tres seguidos del mismo color activan el **bonus de caleidoscopio** durante 12 segundos.
2. En el bonus, el mundo se pliega en 3, 6, 8 o 12 espejos (lo eliges en el menú; más espejos, mayor multiplicador). Solo un trozo es real; los demás muestran los carriles cambiados.
3. Los **huecos** del riel son de dos tipos: cortos, que se saltan, y largos, que se sobrevuelan.
4. Las **bifurcaciones** te mueven un paso por uno de los ejes del cubo.
5. Los **bucles** y las **habitaciones Hilbert** aparecen hacia el final de cada mundo.
6. Al final de la vuelta, los mundos se mezclan y la escala baja.

## El cubo

Cada habitación tiene tres números. La suma de las cifras de cada uno es una coordenada entre 10 y 18. Si uno de los números es **primo**, la habitación tiene una trampa: cubo, láser o paredes. Las habitaciones cuyas sumas son todas divisibles por 3 son seguras. Cuando llegas a 10 o a 18 en una coordenada, has encontrado la salida y la vuelta termina antes, con premio.

## El menú

### Pestaña Juego

- **Campaña**: 11 capítulos que desbloquean las mecánicas una a una. Mientras dura un capítulo, el resto del menú está bloqueado.
- **Ecoul Stringurilor**: una segunda campaña con 79 trazados: uno por cada dimensión, desde 0D hasta la Singularidad Final. Las etapas 1D–52D llevan además un capítulo de la novela «Ecoul Stringurilor». El botón de la pestaña Juego la inicia, la continúa o la detiene. Antes de cada nivel ves la dimensión, el resumen del capítulo y el objetivo. El progreso se queda en el dispositivo y, cuando detienes la campaña, vuelve tu trazado anterior. El mundo se construye paso a paso: en 0D solo ves los cristales, en 1D el raíl aparece como una línea sinuosa, en 2D la cuadrícula, en 3D la red de cubos y desde 4D los mundos fractales. Desde 1D, junto al raíl está la criatura del capítulo: una línea, luego una figura plana, luego un fractal que crece con la dimensión. Desde 5D aparecen en el raíl puertas con tantos lados como dimensiones tiene la etapa. En los capítulos con un personaje amenazante, la criatura extiende un brazo sobre el carril de su lado: cambia de carril o salta. Junto al raíl vibran cuerdas: cuanto mayor es la dimensión, más son y más apretada es su onda.
- En el teléfono, la pantalla sigue encendida mientras el viaje está en marcha; en pausa puede volver a apagarse.
- **Director**: ajusta el ritmo de la carrera según cómo juegas.
- **Modo**: normal, relajado, desafío, experto.
- **Velocidad**, **Zona siguiente**, **Control** (toques, volante, inclinación), **Sin mareos**, **Introducción**.
- **Caleidoscopio** y **Simetría bonus**: el tipo y el número de espejos.
- **Horario del cubo**: las trampas se mueven cada 8 segundos.
- **Teoremas en el riel**: tareas con la criba de Eratóstenes, Collatz y Fibonacci.
- **Todo al ritmo**: la velocidad sigue el ritmo de la música.
- **Dúo con el fantasma**: corres junto a tu mejor vuelta.
- **Cubo del día**: el mismo desafío para todos, una vez al día.
- **Carrera de oído**: juegas solo con el sonido.
- **Recorrido de muestra**: la carrera avanza sola.
- **Sala**: votación, piloto con navegante y orquesta, para varios dispositivos (mira Límites).

### Pestaña Creación

- **Editor de trazado**: dibujas las subidas, las curvas y la velocidad con armónicos; puedes escucharlo, ajustarlo a las notas, firmarlo o pasarlo por la **Prueba del ingeniero**.
- **Mundos y códigos**: escribes el código de tu mundo, aplicas el de otra persona, creas un mundo a partir de una palabra o de una foto, cruzas dos mundos, trasladas tu guardado a otro dispositivo.
- **Lección de la zona**: qué fractal ves y cómo se construye, con un control de iteraciones.
- **Modo foto**, **Atlas de la carrera**, **Historia del camino**, **Mapa del cubo**, **Partitura de los ecos**.
- **Libro en el riel**: pegas un texto o cargas un archivo .txt y lo escuchas leído durante la carrera.

### Pestaña Ajustes

- **Calidad**: auto, eco, ultra, cinema.
- **VR en paralelo**, **Cúpula 180°**, **Pantalla completa**, **Ocultar controles**.
- **Idioma**: 27 idiomas, a elegir de una lista.
- **Sonido y música**, **Música** («Horizonte eterno» o «según las colinas»), **Tu música desde un archivo**.
- **Huella de las vueltas**, **Fractal inicial**.
- **Registro de ajustes**: un resumen de tu carrera, que puedes copiar y enviar al autor.

## Tus datos

Los récords, las huellas y los ajustes se quedan en tu dispositivo, en la memoria del navegador. La aplicación no envía nada a ninguna parte. Para trasladarlos, usa **Escribir código de guardado** y **Aplicar guardado**.

## Límites

- Comprobado en Chromium, Firefox y WebKit, todos con renderizado por software. Los teléfonos reales, las tarjetas gráficas reales y el sonido aún no se han probado.
- El voto de la sala, el piloto con navegante y la orquesta funcionan también en el archivo independiente: los dispositivos se enlazan con un código de sala y un relé compatible con ntfy (ntfy.sh por defecto, que acepta como máximo 250 mensajes al día desde una dirección) y, en la misma red, pueden pasar a un enlace directo.
- La variante de imagen más simple no tiene habitaciones Hilbert ni huellas de las vueltas.
- Las traducciones se hicieron con ayuda de IA y no las han revisado hablantes nativos.

## Problemas e ideas

<https://github.com/chiuta/VERTIJ/issues> o alexio@trom.tf. Ayuda mucho si pegas también el **Registro de ajustes**.

<!-- traducere: es=automat -->
