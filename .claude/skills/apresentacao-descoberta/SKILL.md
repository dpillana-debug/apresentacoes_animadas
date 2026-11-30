---
name: apresentacao-descoberta
description: Conversa de descoberta para criar uma apresentação. Pergunta se a pessoa tem material para largar em entrada/, varre o que veio, descobre quais perguntas já estão respondidas, insiste nas vagas e fecha com um briefing para aprovar. Use no começo de qualquer apresentação nova.
---
# Descoberta da apresentação

Objetivo: sair com `apresentacoes/<nome>/briefing.md` aprovado. Sem briefing aprovado, não há roteiro.

## Regras da conversa
- **Uma pergunta por vez**, com 2 a 4 opções clicáveis + "outro". Linguagem simples.
- **Insista quando a resposta for vaga.** "Para todo mundo", "melhorar o processo", "ser bonito" não valem. Reformule com exemplo e pergunte de novo, até duas vezes. Se a pessoa não souber, ofereça um padrão, diga por que o escolheu e marque como "padrão assumido".
- **Devolva um resumo para confirmar** a cada bloco de respostas.
- **Nunca invente.** Dado que você deduz fica "a confirmar".

## Passo 1 — Nome e material
1. Pergunte o **nome curto** da apresentação (vira a pasta, em minúsculas e sem acento, ex. `proposta-ciclo-2`). Crie `apresentacoes/<nome>/`.
2. Pergunte: **"Você já tem algum material para me dar de contexto?"** Opções: *Tenho arquivos (PDF, reunião, proposta, planilha, e-mail)* · *Tenho só a ideia na cabeça* · *Tenho os dois*.
   - Se tiver arquivos: diga **"Arraste os arquivos para a pasta `entrada/` dentro de Apresentacoes-Inectar e me avise."** Mostre o caminho completo. Espere.
   - Se for transcrição de reunião: pergunte se os participantes sabiam que seria gravada/transcrita. Anote. Sem consentimento, não use a transcrição.

## Passo 2 — Varredura (só se houver material)
Leia tudo em `entrada/` (PDF, texto, docx, planilha, imagem). Para cada pergunta do quadro abaixo, classifique:
- **Respondida** — há trecho claro. Guarde a citação literal e o arquivo (`[F1]`, `[F2]`…).
- **Vaga** — há pista, mas não dá para afirmar. Vai para a conversa, **insistindo**.
- **Falta** — nada nos arquivos. Pergunta normal.

Escreva `apresentacoes/<nome>/fontes.md`: cada fato com chave `[Fn]`, trecho literal e arquivo. Três seções: **DITO** (quem disse, literal), **LEITURA** (sua interpretação, rotulada), **LACUNA** (o que falta, como pergunta). Hipótese não entra como fato.

Mostre à pessoa um **placar curto**: "Já entendi X, Y e Z. Preciso confirmar A e B. Não achei C." Depois pergunte só o que ficou vago ou faltando.

## Quadro de perguntas (cada uma gera uma linha no briefing)
| # | Pergunta | Insistir se… | Padrão se não souber |
|---|---|---|---|
| 1 | **Contexto:** que projeto, empresa e momento? | só tem o nome do cliente | extrair dos arquivos |
| 2 | **A dor:** quem sente, desde quando, o que custa (tempo, dinheiro, risco)? | não há consequência concreta | listar como hipótese a validar |
| 3 | **Quem assiste:** cargo, o que já sabe, o que teme, quantas pessoas? | "todo mundo" | decisor não técnico, até 6 pessoas |
| 4 | **Resultado esperado:** o que deve acontecer depois? (aprovar, entender, escolher, assinar) Qual frase você quer ouvir no fim? | não há ação clara | "aprovar o próximo passo" |
| 5 | **Como será usada:** ao vivo em tela cheia, enviada para ler sozinho, ou os dois? | — | os dois |
| 6 | **Densidade:** Enxuta (8–10 slides, uma ideia cada) · Equilibrada (12–16) · Detalhada (18+, com anexos) | — | Equilibrada |
| 7 | **Estilo:** Minimalista (muito ar, número grande) · Editorial (títulos longos, texto e infográfico) · Mais visual (dados e diagramas). Mesma marca nos três. | — | Editorial |
| 8 | **Interatividade:** quer clicar para abrir detalhes ou pular de seção? Só entra se a pessoa pedir. | — | Não |
| 9 | **Números, prazos, preços, nomes:** quais já estão certos? Confirme **cada um**. | número sem origem | campo "a preencher" |
| 10 | **Duração** da fala e **tom** (formal, direto, técnico, próximo). | — | 20 min, direto |

Para as perguntas 6 e 7, descreva cada opção em uma frase concreta e diga o que muda (ex.: "Enxuta: cada slide tem uma frase e um número; boa para decisores com pouco tempo").

## Passo 3 — Briefing
Escreva `apresentacoes/<nome>/briefing.md` com: nome, contexto, dor (com fonte), público, resultado esperado e frase final, uso, densidade, estilo, interatividade (sim/não), números confirmados, números pendentes, duração e tom. Marque "padrão assumido" onde couber. Se o estudo estiver incompleto (faltou material previsto), escreva no topo **PRELIMINAR** e diga o que falta.

Mostre o briefing em 8 a 10 linhas e pergunte: **"Posso seguir para o resumo slide a slide?"** Só avance com sim.
