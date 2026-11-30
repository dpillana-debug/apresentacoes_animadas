---
name: apresentacao-roteiro
description: Transforma o briefing em roteiro de storytelling, mostrado como tabela slide a slide para a pessoa ajustar e aprovar antes de gerar o HTML. Use depois da descoberta aprovada.
---
# Roteiro (a história antes do design)

Entrada: `briefing.md` (e `fontes.md`). Saída: `roteiro.md` aprovado. **Sem OK explícito da pessoa, não monte o HTML.**

## A curva da história
Toda apresentação conta uma história, não lista funcionalidades:
1. **Gancho** — por que esta plateia deve se importar agora (a dor, em um número ou cena).
2. **Contexto** — onde estamos, só o necessário.
3. **Tensão** — o que acontece se nada mudar.
4. **Virada** — a ideia/solução, em uma frase.
5. **Prova** — como funciona, evidência, exemplo, dado.
6. **Caminho** — como chegar lá (prazo, etapas, quem faz).
7. **Pedido** — um único pedido, claro, com data.
Adapte ao uso: ao vivo = menos texto e mais imagem; para ler sozinho = mais texto e fonte; os dois = texto nas notas e no modo ler.

## Tamanho por densidade
Enxuta 8–10 slides · Equilibrada 12–16 · Detalhada 18+ (com anexos depois do pedido). Calibre pela duração: cerca de 1,5 a 2 minutos por slide ao vivo.

## Regras de cada slide
- **Título é uma afirmação** (até 12 palavras): "O retrabalho consome 38% do tempo", nunca "Problemas".
- **Uma ideia por slide.** Se tem duas, são dois slides.
- **Toda afirmação tem fonte** (`[Fn]`) ou é rotulada "a confirmar". Número sem origem vira campo "a preencher".
- **Mostrar antes de explicar:** prefira número grande, comparativo, linha do tempo, gráfico, mockup a parágrafo.
- **Ritmo:** alterne fundos `light`, `soft`, `dark`. Capa e fechamento `dark`. Nunca mais de 3 slides seguidos do mesmo tom.
- **Interatividade só se pedida** (briefing item 8).
- **Fechamento:** um pedido, não um resumo.

## Escolha do bloco (da galeria `apresentacoes/_galeria/index.html`)
capa · dor com número grande · antes/depois · linha do tempo · comparativo · dados (barras + rosca) · roadmap em barras · hero escuro com cartões flutuantes · pilares com ícone · citação · passos com revelação por clique · pedido final. Se nenhum serve, escolha o mais próximo e registre em `MELHORIAS.md`. **Não invente bloco.**

## O que mostrar à pessoa: a tabela
Mostre uma tabela única e curta:

| # | Título (a afirmação) | Ideia / o que prova | Fonte | Bloco visual | Fundo |
|---|---|---|---|---|---|
| 1 | … | … | [F1] | capa | escuro |

Abaixo da tabela, em 4 linhas: a **história em uma frase**, quantos slides, duração estimada, e as **pendências** ("a preencher": valor, data…).

Pergunte: **"Quer mudar algo? Pode dizer 'tira o 5', 'junta 3 e 4', 'troca a ordem', 'esse título está fraco'. Quando estiver bom, diga OK e eu gero a apresentação."** Itere até o OK. A cada mudança, mostre a tabela atualizada.

Ao receber o OK, salve `roteiro.md` (a tabela final + notas do apresentador de cada slide, 2 a 4 linhas cada, com o que falar e de onde vem o dado) e avance para `apresentacao-montar`.
