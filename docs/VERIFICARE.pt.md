# Estado da verificação

Versão 1.1.0, 12 de dezembro de 2026.

## O que foi verificado

| Item | Como | Resultado |
|---|---|---|
| fff-kit 1.8.2 (core, store, dialog, view, a11y, label, bundle) na aplicação e na apresentação | `node fff-kit/build.mjs check` | ok nas duas páginas |
| Política de segurança (CSP): sem pedidos externos, scripts apenas a partir do ficheiro | `check` e abertura no Chromium | sem erros na consola |
| Caixa de diálogo «Transparência» (versão, rede, dados guardados) | aberta no Chromium, 360 px | abre, sem transbordo |
| Menu em 3 idiomas (de, yi, hy), cada botão premido | Chromium com WebGL por software | sem erros, sem texto romeno restante |
| A campanha Ecoul Stringurilor: início, ficha do nível, paragem e retoma | Chromium com WebGL por software (ro, en, de, sr, yi) | sem erros, sem texto romeno restante |
| Jogo livre e campanha em vários motores de navegador | Chromium 158 · 110 · 102, Firefox 155 · 108, WebKit 26.6 (+ iPhone 14, Pixel 7) | ✓ |
| Voto da sala, orquestra, piloto e navegador no ficheiro autónomo | Chromium ↔ Firefox ↔ WebKit, ntfy.sh | ✓ |
| Página de apresentação nos 27 idiomas a 360 px | Chromium | sem transbordo; iídiche da direita para a esquerda |
| Ligações relativas nos 27 README e nos guias | script | todas funcionam |
| Modo offline (PWA) | segunda visita, sem rede | funciona |

## O que não foi verificado

- Nada num telemóvel real, com uma GPU real, nem com o som ouvido.
- O estado do jogo em direto (pontuação, aviso de aresta do cubo, atlas desenhado, lições jogadas até ao fim).
- As traduções para os 25 idiomas além do romeno e do inglês são assistidas por IA e não foram revistas por falantes nativos; menor confiança: romani, tártaro da Crimeia, rusino.
- A cópia do claude.ai (artefacto) continua só em romeno e inglês, sem o kit.
- A execução em CI no GitHub.

<!-- traducere: pt=automat -->
