---
name: apresentacao-revisar
description: Testa a apresentação antes de mostrar à pessoa (teste automático em 3 telas, prints, checagem de história e de números) e corrige o que reprovar. Use sempre depois de montar ou ajustar.
---
# Revisar antes de mostrar

Nunca mostre um deck que não passou aqui.

## 1. Teste automático (se Node estiver instalado)
Na pasta do kit: `node motor/qa.mjs apresentacoes/<nome>/index.html`
Ele abre o deck (Edge/Chrome), percorre cada slide em 1920×1080, 1366×768 e 1280×720 e escreve `apresentacoes/<nome>/qa/relatorio.md` e prints em `qa/prints/`.
- **ERRO** (conteúdo passa da borda, texto menor que 22px, imagem quebrada, slide vazio, erro de script): corrija e rode de novo, até aprovar. Máximo 3 voltas; se persistir, simplifique o slide.
- **AVISO** (campos "a preencher", slide com muito texto): campos a preencher são esperados e vão para a lista de pendências; muito texto, corte.
- Sem Node: faça a revisão pelo código (itens da seção 3) e diga à pessoa: "revisei pelo código; o teste automático não está instalado".

## 2. Olhe os prints
Abra 3 ou 4 prints (capa, um de dados, um de texto, o fechamento). Procure o que o teste não vê: texto apertado, vazio demais, hierarquia fraca, número ilegível, cor errada.

## 3. Checagem de história e de fatos
- Cada título é uma afirmação e sustenta o seguinte? Leia só os títulos em sequência: devem contar a história.
- Cada slide responde "e daí?"
- Todo número tem fonte (`[Fn]`) ou campo "a preencher"?
- Nenhum nome, prazo ou valor inventado? Compare com `fontes.md`.
- Último slide é **um** pedido?
- Interatividade existe só se o briefing pediu?
- Sem hex solto, sem CSS novo, sem biblioteca extra (`grep -n "#[0-9a-fA-F]\{6\}" index.html` deve vir vazio, exceto dentro de SVG de ícone).

## 4. Entregar
Abra a apresentação no navegador (Windows `start ""`, Mac `open`, Linux `xdg-open` + caminho completo de `index.html`) e diga:
- Onde está o arquivo (caminho completo).
- Que ela **roda no computador dela**, com as animações, e que as setas do teclado navegam, **F** tela cheia, **G** mapa, **N** notas, **L** modo ler, **?** ajuda.
- A lista de **pendências** (campos "a preencher").
- Pergunte: "O que quer ajustar?" e siga com `apresentacao-ajustar`.
