# VERTIJ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Uma montanha-russa por onze mundos fractais, num único ficheiro HTML.**

Versão: 1.1.0 · Última atualização: 12 de dezembro de 2026 · Estado: experimental

![VERTIJ](assets/apollonian.jpg)

## O que é

VERTIJ é uma corrida 3D por fractais desenhados com ray marching que funciona no navegador: 13,2 km por volta, onze mundos, três faixas, cristais, armadilhas, laços e um cubo de 729 salas numeradas. Sem instalação, sem conta, sem servidor e sem anúncios.

## Experimentar

- Online: abre a página de apresentação e carrega em **Começar a corrida**. → <https://chiuta.github.io/VERTIJ/>
- Direto ao jogo: <https://vertij.chiuta.ro/vertij.html>
- Campanha *Ecoul Stringurilor*: <https://vertij.chiuta.ro/vertij.html?ec=1>
- Offline: descarrega `vertij.html` e abre-o num navegador recente. Está tudo nesse ficheiro.

## O que contém

- **Onze mundos**: Horizonte eterno, Catedral de Apolónio, Cidade de Menger, Frota Mandelbox, Templos de Sierpinski, O teu Jardim, Recife giroide, Labirinto de cubos, Jardim Mandelbulb, Julia quaterniónico, Hipercubo 4D.
- **A corrida**: faixas, saltos sobre vazios, planar, laços helicoidais, câmaras de Hilbert, bifurcações, recuo de 5 segundos.
- **O caleidoscópio**: três cristais seguidos dobram o mundo em 3, 6, 8 ou 12 espelhos.
- **O cubo**: números de sala cujas somas de algarismos são coordenadas; os primos indicam armadilhas; a borda é a saída.
- **A oficina**: editor de traçado, mundos a partir de uma palavra, uma fotografia ou uma canção, códigos de mundo para partilhar.
- **O som**: banda sonora gerada em sol menor a 85 BPM, ou o teu ficheiro de áudio.
- **Conforto**: campanha, modo descontraído, modo sem tonturas, corrida de ouvido, modo de fotografia, VR lado a lado, cúpula de 180°.
- **Ecoul Stringurilor**: uma segunda campanha com 79 traçados: um para cada dimensão, de 0D até à Singularidade Final. As etapas 1D–52D trazem também um capítulo do romance «Ecoul Stringurilor».
- **Debaixo do capô**: cada mundo tem o seu próprio programa de shader, compilado em segundo plano: a corrida começa logo num nível leve e só sobe de qualidade enquanto os fotogramas se mantêm rápidos.

| | | |
|---|---|---|
| ![](assets/orizont.jpg) | ![](assets/menger.jpg) | ![](assets/camere.jpg) |
| ![](assets/mandelbulb.jpg) | ![](assets/hipercub.jpg) | ![](assets/shots/pt/joc.jpg) |

## Comandos

Tátil: toca à esquerda ou à direita para mudar de faixa, arrasta para olhar em volta. Teclado: ← → faixa, ↑ ↓ velocidade, Enter salto, Espaço pausa, Q e E rodam a quarta dimensão.

## Limites conhecidos

- Verificado em Chromium, Firefox e WebKit, todos com renderização por software. Telemóveis reais, placas gráficas reais e som ainda não foram experimentados.
- A interface está em romeno e inglês (2 de 8). Os textos longos de ajuda estão só em romeno.
- O voto da sala, o piloto com navegador e a orquestra funcionam também no ficheiro autónomo: os dispositivos ligam-se por um código de sala e um relé compatível com ntfy (ntfy.sh por predefinição, que aceita no máximo 250 mensagens por dia de um endereço) e, na mesma rede, podem passar para uma ligação direta.
- A imagem move-se depressa e pulsa. Quem for sensível a luzes intermitentes ou a enjoo de movimento deve usar o modo «Sem tonturas» ou evitar a aplicação.

## Documentação

[Guia (RO)](docs/GHID.md) · [Guia (EN)](docs/GUIDE.md) · [Nota técnica (RO)](docs/TEHNIC.md) · [Estado da verificação](docs/VERIFICARE.pt.md) · [Histórico](CHANGELOG.md)

## Construção

`cd src && python3 build.py` junta `page.html`, `scene.glsl` e `app.js` num único ficheiro.

## Licença

Apache-2.0. © 2026 Alexandru-Ionuț Chiuță (Alexio). Projeto pessoal, não um serviço oficial. [LICENSE](LICENSE) · [NOTICE](NOTICE)

## Apoio

[Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings) · [chiuta.ro](https://chiuta.ro)

<!-- traducere: pt=automat -->
