---
name: apresentacao-montar
description: Gera o index.html da apresentação a partir do roteiro aprovado, montando blocos da galeria com a marca Inectar, animações GSAP e navegação completa. Use só depois do OK ao roteiro.
---
# Montar a apresentação

Entrada: `roteiro.md` aprovado. Saída: `apresentacoes/<nome>/index.html`, que abre com duplo clique, **local e offline**, com animações.

## Como montar (não invente, copie)
1. Abra `apresentacoes/_galeria/index.html`. Cada `<section class="slide">` é um bloco aprovado com comentário `BLOCO: …`.
2. Crie `apresentacoes/<nome>/index.html` com este esqueleto (caminhos relativos exatos):
```html
<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>NOME DA APRESENTAÇÃO</title>
<link rel="stylesheet" href="../../marca/tokens.css">
<link rel="stylesheet" href="../../motor/deck.css">
</head><body data-marca="../../marca/">
<main id="deck">
  <!-- um <section class="slide" data-id="..." data-tone="light|soft|dark" data-title="..."> por slide -->
</main>
<script src="../../motor/gsap.min.js"></script>
<script src="../../motor/deck.js"></script>
</body></html>
```
3. Para cada linha do roteiro, copie o bloco indicado, troque só o conteúdo e mantenha as classes. `data-id` curto e único (`dor`, `plano`…), `data-title` para o mapa de slides.
4. Notas do apresentador do `roteiro.md`: `<aside class="notes-src">…</aside>` dentro do slide.

## Regras (o QA reprova se quebrar)
- **Só classes de `deck.css` e `var(--token)`.** Nada de hex solto, nada de `<style>` novo, nada de fonte nova, nada de biblioteca nova.
- **Nada rola.** O palco é 1920×1080 fixo. Se não cabe, divida em dois slides ou corte texto; nunca diminua a fonte abaixo de 22px.
- **Texto enxuto:** título até 12 palavras; até ~60 palavras de corpo por slide (menos é melhor); ao vivo, o que for explicação vai para as notas.
- **Todo número em mono** (`.num`, `.bigstat .v`). Contagem animada com `data-count="38"` (opcional `data-dec`, `data-prefix`, `data-suffix`).
- **Faltou valor/data/nome?** `<span class="tbd">[ descrição ]</span>`. Nunca preencha com palpite.
- **Fonte citável** em `.cap` embaixo do dado ou na nota: "Fonte: reunião de dd/mm [F1]".
- **Marca:** o motor insere logo e número do slide. A capa e o fechamento usam `data-chrome="off"` e o logo grande. Laranja é o único acento; o ouro (`--gold`) só no gradiente. Botão laranja sempre com texto escuro (`--on-primary`).
- **Ritmo de fundo:** alterne `light`, `soft`, `dark` conforme o roteiro.
- **Animação:** vem dos blocos (título por palavra, cascata `.rv`, contagem, barras, rosca, roadmap, linha do tempo, cartões flutuantes). Revelação por clique com `data-step` (aparece a cada →) só onde o roteiro pedir (passos, listas ao vivo).
- **Interatividade só se o briefing disser sim:** `data-open="idDoPainel"` abre um `<div class="detail" id="idDoPainel">`; `data-goto="idDoSlide"` salta. Fora isso, não use.
- **Acessibilidade:** contraste do tema já testado; imagens com `alt`; não dependa só de cor para informar.

## Gráficos
Barras: `.bars` com `.b style="--h:35"` (0–100) + `i`; rosca: `.donut data-pct="76"`; roadmap: `.road` com `--a` (início %) e `--w` (largura %). Valores só dos dados da pessoa.

## Imagens da pessoa
Se ela deu logo do cliente, print ou foto em `entrada/`, copie para `apresentacoes/<nome>/img/` e use `<img src="img/arquivo.png" alt="…">`. Sem imagem? Use infográfico, mockup (`.float`) ou número grande. **Nunca** use banco de imagem genérico.

## Ao terminar
Não mostre ainda. Rode `apresentacao-revisar`.
