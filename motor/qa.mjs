// QA automático de apresentação.  Uso:  node motor/qa.mjs apresentacoes/<nome>/index.html
// Abre o deck no navegador (Edge/Chrome já instalados), percorre todos os slides em 3 telas,
// tira print e reprova: erro de script, conteúdo que passa do slide, texto menor que 22px no palco,
// imagem quebrada, campo "a preencher" sobrando, slide vazio. Saída: qa/relatorio.md + qa/prints/.
import { chromium } from 'playwright-core';
import { pathToFileURL } from 'url';
import { mkdirSync, writeFileSync, existsSync } from 'fs';
import { dirname, join, resolve } from 'path';

const arq = resolve(process.argv[2] || '');
if (!existsSync(arq)) { console.error('Arquivo não encontrado: ' + arq); process.exit(2); }
const pasta = join(dirname(arq), 'qa'); const prints = join(pasta, 'prints');
mkdirSync(prints, { recursive: true });

let browser;
for (const channel of ['msedge', 'chrome', undefined]) {
  try { browser = await chromium.launch(channel ? { channel } : {}); break; } catch (e) { /* tenta o próximo */ }
}
if (!browser) { console.error('Nenhum navegador encontrado (Edge ou Chrome).'); process.exit(3); }

const telas = [[1920, 1080], [1366, 768], [1280, 720]];
const problemas = []; const erros = [];
const add = (nivel, slide, msg) => problemas.push({ nivel, slide, msg });

for (const [w, h] of telas) {
  const p = await browser.newPage({ viewport: { width: w, height: h } });
  p.on('pageerror', e => erros.push(`${w}x${h}: ${e}`));
  p.on('console', m => { if (m.type() === 'error') erros.push(`${w}x${h}: ${m.text()}`); });
  await p.goto(pathToFileURL(arq).href); await p.waitForTimeout(600);
  const n = await p.evaluate(() => window.Deck && Deck.count);
  if (!n) { add('ERRO', 0, 'O motor não iniciou (window.Deck ausente).'); await p.close(); continue; }
  for (let i = 0; i < n; i++) {
    await p.evaluate(i => Deck.go(i, 1), i); await p.waitForTimeout(400);
    // revela todos os passos para medir o slide completo
    await p.evaluate(() => { document.querySelectorAll('.frame.on [data-step]').forEach(e => e.classList.add('shown')); });
    await p.waitForTimeout(2200);
    const r = await p.evaluate(() => {
      const s = document.querySelector('.frame.on .slide'); const box = s.getBoundingClientRect();
      const k = box.width / 1920; const out = [];
      const vistos = new Set();
      s.querySelectorAll('*').forEach(e => {
        if (e.closest('.chrome') || e.closest('.pattern') || e.closest('.notes-src') || e.closest('.detail:not(.open)')) return;
        const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') return;
        const b = e.getBoundingClientRect(); if (b.width === 0 || b.height === 0) return;
        const folga = 2;
        if (!e.closest('.float') && (b.right > box.right + folga || b.bottom > box.bottom + folga || b.left < box.left - folga || b.top < box.top - folga) && !e.closest('.wi') && !e.closest('.w'))
          if (!vistos.has('o' + e.tagName + e.className)) { vistos.add('o' + e.tagName + e.className); out.push(['estoura', `<${e.tagName.toLowerCase()} class="${e.className}"> passa da borda do slide`]); }
        const temTexto = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1);
        if (temTexto) { const fs = parseFloat(cs.fontSize) / k; if (fs < 21.5 && !vistos.has('f' + e.className + e.tagName)) { vistos.add('f' + e.className + e.tagName); out.push(['fonte', `texto de ${Math.round(fs)}px no palco (mínimo 22): "${e.textContent.trim().slice(0, 40)}"`]); } }
      });
      s.querySelectorAll('img').forEach(i => { if (!i.complete || i.naturalWidth === 0) out.push(['imagem', 'imagem quebrada: ' + i.getAttribute('src')]); });
      const tbd = s.querySelectorAll('.tbd').length; if (tbd) out.push(['preencher', `${tbd} campo(s) "a preencher" ainda no slide`]);
      const txt = s.innerText.replace(/\s+/g, ' ').trim().length; if (txt < 8) out.push(['vazio', 'slide sem texto']);
      if (txt > 520) out.push(['texto', `slide com ${txt} caracteres (muito texto; ideal < 520)`]);
      return out;
    });
    r.forEach(([t, m]) => add(t === 'preencher' || t === 'texto' ? 'AVISO' : 'ERRO', i + 1, `[${w}x${h}] ${m}`));
    if (w === 1366) await p.screenshot({ path: join(prints, `slide-${String(i + 1).padStart(2, '0')}.png`) });
  }
  await p.close();
}
await browser.close();

// resume: dedupe
const vistos = new Set(); const lista = problemas.filter(x => { const k = x.nivel + x.slide + x.msg.replace(/\[.*?\] /, ''); if (vistos.has(k)) return false; vistos.add(k); return true; });
erros.slice(0, 5).forEach(e => lista.unshift({ nivel: 'ERRO', slide: 0, msg: 'Erro de script: ' + e }));
const reprova = lista.filter(x => x.nivel === 'ERRO').length;
const md = ['# Relatório de QA', '', reprova ? `**REPROVADO** — ${reprova} problema(s) a corrigir antes de mostrar.` : '**APROVADO** na checagem técnica.', '',
  ...(lista.length ? ['| Nível | Slide | Problema |', '|---|---|---|', ...lista.map(x => `| ${x.nivel} | ${x.slide || '—'} | ${x.msg} |`)] : ['Nada encontrado.']),
  '', 'Prints de cada slide em `qa/prints/`. Falta ainda a checagem humana de história e de olho (ver skill apresentacao-revisar).'].join('\n');
writeFileSync(join(pasta, 'relatorio.md'), md);
console.log(md); process.exit(reprova ? 1 : 0);
