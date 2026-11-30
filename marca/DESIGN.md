# Design system das apresentações

Editorial, institucional e calmo: tela branca, tinta quase preta, faixas cinza suaves e heróis escuros de ponta a ponta. **Um único acento: o laranja Inectar (`--primary` #EC661C).** Tudo vive em `tokens.css` e `motor/deck.css`.

## Cor
- `--primary` laranja: botão, ponto do rótulo, destaques, barra de progresso, a palavra em gradiente. **Escasso:** um ou dois momentos por slide.
- `--on-primary` (escuro): texto sobre laranja. Branco sobre #EC661C dá 3,2:1 e reprova; escuro dá cerca de 6:1.
- `--primary-active` #C9500F: texto-acento sobre fundo claro (4,5:1). Sobre fundo escuro, o texto-acento é o próprio laranja.
- `--gold` #FAB619: só no gradiente (início da marca) e ilustração. Nunca botão nem texto.
- Superfícies: `--canvas` branco, `--surface-soft` #F7F7F7, `--surface-strong` #EEF0F3, `--surface-dark` #0A0B0D, `--surface-dark-elevated` #16181C.
- Texto: `--ink`, `--body` #5B616E, `--muted`. Linhas: `--hairline`.
- `--up` verde e `--down` vermelho: só cor de texto, nunca fundo.
- `--tbd` âmbar: campo "a preencher".

## Tipo
Inter (display peso 400, títulos 600) e JetBrains Mono em **todo número**. Display com tracking negativo (-1,5%). Escala no palco 1920×1080: display 132 · h2 92 · h3 56 · h4 30 · lead 38 · corpo 30 · legenda 22 (mínimo).

## Forma
Pílula (100px) em tudo que é clicável ou rótulo; cartões e mockups 24px; ícones em círculo; **sem canto reto**. Uma sombra só (`--shadow`), flutuantes dos heróis escuros à parte.

## Ritmo
Alterna fundo claro, suave e escuro. Capa e fechamento escuros. 96px de respiro entre blocos; 24 a 40px entre cartões.

## Marca
Logo "iNectar" (SVG em `marca/`): versão para fundo claro e para fundo escuro, horizontal e vertical. Não esticar, comprimir, inverter nem trocar as cores. Padrão "i" (`padrao-i-*.svg`) como textura, sempre em cor institucional contra fundo contrastante.

## Não faça
- Segundo acento de cor. Hex solto. Sombra extra. Display em negrito. Verde/vermelho em botão. Canto reto em botão.
