---
name: apresentacao-ajustar
description: Ajusta uma apresentação já gerada a partir de pedidos em linguagem natural (enxugar, adicionar slide, trocar ordem, mudar tom, atualizar com material novo), preservando o motor e a marca. Use depois da primeira entrega.
---
# Ajustar a apresentação

## Princípios
- **A fonte de verdade é o `roteiro.md`.** Mudança de conteúdo ou estrutura: atualize primeiro o roteiro (mostre a tabela nova se a mudança for grande), depois o HTML. Mudança pequena de texto: edite direto o slide e o roteiro.
- **Guarde versão.** Antes de uma mudança grande, copie `index.html` para `index.v1.html` (v2, v3…). A pessoa pode voltar.
- **Edite só o conteúdo e os blocos da galeria.** Nunca mexa em `motor/` nem em `marca/`.
- Mantenha todas as regras de `apresentacao-montar` e rode `apresentacao-revisar` ao fim.

## Pedidos comuns
| Pedido | Como fazer |
|---|---|
| "Enxuga" | Corte slides de apoio, junte duas ideias parecidas, passe explicação para as notas. Reapresente a tabela. |
| "Mais detalhado" | Adicione slides de prova e um anexo depois do pedido final; o pedido continua sendo o último slide principal. |
| "Muito texto" | Troque parágrafo por número grande, lista curta ou comparativo; mova o resto para as notas. |
| "Adiciona slide de X" | Pergunte o dado que falta; escolha bloco da galeria; sem dado, campo "a preencher". |
| "Mais minimalista / mais editorial / mais visual" | Mude a densidade de texto e a escolha de blocos; nunca troque a identidade (cores, fontes, formas). |
| "Quero interatividade" | Confirme onde (abrir detalhe? pular de seção?), aplique `data-open`/`data-goto` só nesses pontos. |
| "Atualiza com a reunião de hoje" | Peça o arquivo em `entrada/`; atualize `fontes.md`; diga o que mudou e o que contradiz o que já valia; proponha só os slides afetados. |
| "Troca o laranja / outra marca" | Isso é mudança do kit, não do deck. Explique e não faça. |
| "Quero um PDF / compartilhar" | A apresentação roda no computador dela, com animação. Compartilhar é um passo à parte; ofereça ajuda depois, só se a pessoa quiser. |

## Ao terminar
Rode `apresentacao-revisar`, abra o resultado e liste: o que mudou, o que continua pendente.
