# VERTIJ: guia do utilizador

Versão: 1.1.0 · Última atualização: 12 de dezembro de 2026 · [English](GUIDE.md) · [Română](GHID.md) · [Français](GUIDE.fr.md) · [Italiano](GUIDE.it.md) · [Español](GUIDE.es.md) · [Português](GUIDE.pt.md) · [Deutsch](GUIDE.de.md) · [Magyar](GUIDE.hu.md) · [Українська](GUIDE.uk.md) · [Romani čhib](GUIDE.rmy.md) · [Türkçe](GUIDE.tr.md) · [Qırımtatarca](GUIDE.crh.md) · [Русский](GUIDE.ru.md) · [Српски](GUIDE.sr.md) · [Slovenčina](GUIDE.sk.md) · [Български](GUIDE.bg.md) · [Hrvatski](GUIDE.hr.md) · [Ελληνικά](GUIDE.el.md) · [ייִדיש](GUIDE.yi.md) · [Čeština](GUIDE.cs.md) · [Polski](GUIDE.pl.md) · [Հայերեն](GUIDE.hy.md) · [Русиньскый язык](GUIDE.rue.md) · [Shqip](GUIDE.sq.md) · [Македонски](GUIDE.mk.md) · [Esperanto](GUIDE.eo.md) · [Latina](GUIDE.la.md)

## Antes de começares

A imagem move-se depressa, roda e pulsa. Se és sensível a luzes intermitentes ou enjoas com o movimento, carrega em **Sem tonturas** logo na introdução ou não uses a aplicação. Pára se sentires mal-estar.

Precisas de um navegador recente com WebGL. Em equipamentos fracos, a imagem passa sozinha para uma qualidade menor e avisa-te. Muda o idioma da interface em Menu → Ajustes → Idioma (27 idiomas).

## O ecrã

- **Em cima, à esquerda**: o nome do mundo, os três números da sala, a escala, as coordenadas no cubo e, quando é caso disso, a missão ou o objetivo do capítulo.
- **Em cima, à direita**: velocidade, pontuação, cadeia de cristais, vidas, recorde e força G.
- **Em baixo**: Travão, Salto, Turbo, Recuar 5 s, Pausa, Menu e o cursor 4D.

## Comandos

| Ação | Toque | Teclado |
|---|---|---|
| Mudar de faixa | tocas à esquerda ou à direita | ← → |
| Olhar à volta | arrastas com o dedo | |
| Velocidade | Travão, Turbo | ↓ ↑ |
| Salto | Salto | Enter |
| Pausa | Pausa | Espaço |
| Rodar a quarta dimensão | cursor 4D | Q, E |
| Em voo livre, subir ou descer | | ↑ ↓ |

## Como se joga

1. Os **cristais** ficam em três faixas e têm três cores. Três seguidos da mesma cor ativam o **bónus de caleidoscópio** durante 12 segundos.
2. No bónus, o mundo dobra-se em 3, 6, 8 ou 12 espelhos (escolhes no menu; mais espelhos, maior multiplicador). Só uma fatia é real; as outras mostram as faixas trocadas.
3. Os **buracos** no carril são de dois tipos: curtos, que se saltam, e longos, que se sobrevoam.
4. As **bifurcações** movem-te um passo num dos eixos do cubo.
5. Os **laços** e as **salas Hilbert** aparecem perto do fim de cada mundo.
6. No fim da volta, os mundos misturam-se e a escala desce.

## O cubo

Cada sala tem três números. A soma dos algarismos de cada um é uma coordenada entre 10 e 18. Se um dos números for **primo**, a sala tem uma armadilha: cubo, laser ou paredes. As salas cujas somas são todas divisíveis por 3 são seguras. Quando chegas a 10 ou a 18 numa coordenada, encontraste a saída e a volta termina mais cedo, com prémio.

## O menu

### Separador Jogo

- **Campanha**: 11 capítulos que desbloqueiam as mecânicas uma a uma. Enquanto um capítulo decorre, o resto do menu fica bloqueado.
- **Ecoul Stringurilor**: uma segunda campanha com 79 traçados: um para cada dimensão, de 0D até à Singularidade Final. As etapas 1D–52D trazem também um capítulo do romance «Ecoul Stringurilor». O botão no separador Jogo inicia-a, continua-a ou para-a. Antes de cada nível vês a dimensão, o resumo do capítulo e o objetivo. O progresso fica no dispositivo e, quando paras a campanha, o teu traçado anterior regressa. O mundo constrói-se degrau a degrau: em 0D vês apenas os cristais, em 1D o carril aparece como uma linha sinuosa, em 2D a grelha, em 3D a rede de cubos e, a partir de 4D, os mundos fractais. A partir de 1D, junto ao carril está a criatura do capítulo: uma linha, depois uma figura plana, depois um fractal que cresce com a dimensão. A partir de 5D surgem no carril portões com tantos lados quantas dimensões tem a etapa. Nos capítulos com uma personagem ameaçadora, a criatura estende um braço sobre a faixa do seu lado: muda de faixa ou salta. Ao longo do carril vibram cordas: quanto maior a dimensão, mais são e mais apertada é a sua onda.
- No telemóvel, o ecrã fica ligado enquanto a corrida decorre; em pausa pode voltar a desligar-se.
- **Realizador**: ajusta o ritmo da corrida à tua maneira de jogar.
- **Modo**: normal, relaxado, desafio, especialista.
- **Velocidade**, **Zona seguinte**, **Controlo** (toques, volante, inclinação), **Sem tonturas**, **Introdução**.
- **Caleidoscópio** e **Simetria bónus**: o tipo e o número de espelhos.
- **Horário do cubo**: as armadilhas mudam de lugar a cada 8 segundos.
- **Teoremas no carril**: tarefas com o crivo de Eratóstenes, Collatz e Fibonacci.
- **Tudo ao ritmo**: a velocidade segue o ritmo da música.
- **Dueto com o fantasma**: corres ao lado da tua melhor volta.
- **Cubo do dia**: o mesmo desafio para todos, uma vez por dia.
- **Corrida de ouvido**: jogas só pelo som.
- **Percurso de demonstração**: a corrida avança sozinha.
- **Sala**: votação, piloto com navegador e orquestra, para vários dispositivos (vê Limites).

### Separador Criação

- **Editor de traçado**: desenhas as subidas, as curvas e a velocidade com harmónicos; podes ouvi-lo, alinhá-lo com as notas, assiná-lo ou passá-lo pela **Prova do engenheiro**.
- **Mundos e códigos**: escreves o código do teu mundo, aplicas o de outra pessoa, crias um mundo a partir de uma palavra ou de uma foto, cruzas dois mundos, levas a tua gravação para outro dispositivo.
- **Lição da zona**: que fractal vês e como se constrói, com um cursor de iterações.
- **Modo foto**, **Atlas da corrida**, **História do caminho**, **Mapa do cubo**, **Partitura dos ecos**.
- **Livro no carril**: colas um texto ou carregas um ficheiro .txt e ouves a leitura durante a corrida.

### Separador Ajustes

- **Qualidade**: auto, eco, ultra, cinema.
- **VR lado a lado**, **Cúpula 180°**, **Ecrã completo**, **Ocultar comandos**.
- **Idioma**: 27 idiomas, à escolha numa lista.
- **Som e música**, **Música** («Horizonte eterno» ou «segundo as colinas»), **A tua música a partir de um ficheiro**.
- **Rasto das voltas**, **Fractal inicial**.
- **Registo de ajustes**: um resumo da tua corrida, que podes copiar e enviar ao autor.

## Os teus dados

Os recordes, os rastos e os ajustes ficam no dispositivo, na memória do navegador. A aplicação não envia nada para lado nenhum. Para os levares para outro dispositivo, usa **Escrever o código de gravação** e **Aplicar gravação**.

## Limites

- Verificado em Chromium, Firefox e WebKit, todos com renderização por software. Telemóveis reais, placas gráficas reais e som ainda não foram experimentados.
- O voto da sala, o piloto com navegador e a orquestra funcionam também no ficheiro autónomo: os dispositivos ligam-se por um código de sala e um relé compatível com ntfy (ntfy.sh por predefinição, que aceita no máximo 250 mensagens por dia de um endereço) e, na mesma rede, podem passar para uma ligação direta.
- A variante de imagem mais simples não tem salas Hilbert nem rastos das voltas.
- As traduções foram feitas com ajuda de IA e não foram revistas por falantes nativos.

## Problemas e ideias

<https://github.com/chiuta/VERTIJ/issues> ou alexio@trom.tf. Ajuda muito se colares também o **Registo de ajustes**.

<!-- traducere: pt=automat -->
