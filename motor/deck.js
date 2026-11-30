/* =========================================================
   MOTOR DE APRESENTAÇÃO — navegação e animação (GSAP)
   O usuário nunca mexe aqui. Slides são <section class="slide"> dentro de <main id="deck">.
   Atributos do slide: data-id, data-title, data-tone="light|soft|dark", data-chrome="off"
   Notas do apresentador: <aside class="notes-src">…</aside> dentro do slide.
   Teclas: ← → espaço · F tela cheia · G mapa · N notas · L modo ler · C contraste · ? ajuda
   ========================================================= */
(function(){
  'use strict';
  var W=1920,H=1080;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var marca=document.body.getAttribute('data-marca')||'../../marca/';
  var deck=document.getElementById('deck');
  var slides=[].slice.call(deck.querySelectorAll(':scope > .slide'));
  var frames=[],cur=-1,reading=false,stepIdx=[],hideT;
  var ICON={prev:'<path d="M15 6l-6 6 6 6"/>',next:'<path d="M9 6l6 6-6 6"/>',map:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    notes:'<path d="M6 4h12v16H6z"/><path d="M9 9h6M9 13h6"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',read:'<path d="M5 5h14M5 10h14M5 15h14M5 20h9"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5M12 17h.01"/>'};
  function svg(n){return '<svg viewBox="0 0 24 24">'+ICON[n]+'</svg>';}
  function pad(n){return n<10?'0'+n:''+n;}

  /* ---------- 1. prepara quadros, logo, número, títulos ---------- */
  function splitWords(el){
    var inGrad=el.classList&&el.classList.contains('grad');
    [].slice.call(el.childNodes).forEach(function(n){
      if(n.nodeType===3){
        var parts=n.textContent.split(/(\s+)/),f=document.createDocumentFragment();
        parts.forEach(function(p){
          if(!p)return;
          if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(' '));return;}
          var w=document.createElement('span');w.className='w';
          var i=document.createElement('span');i.className='wi'+(inGrad?' grad':'');i.textContent=p;w.appendChild(i);f.appendChild(w);
        });
        n.parentNode.replaceChild(f,n);
      }else if(n.nodeType===1&&n.tagName!=='BR'&&!n.classList.contains('w')){
        var g=n.classList.contains('grad');
        splitWords(n);
        if(g)n.classList.remove('grad');
      }
    });
  }
  slides.forEach(function(s,i){
    var f=document.createElement('div');f.className='frame';
    s.parentNode.insertBefore(f,s);f.appendChild(s);frames.push(f);
    if(!s.dataset.id)s.dataset.id='slide-'+(i+1);
    if(!s.dataset.title){var h=s.querySelector('h1,h2');s.dataset.title=h?h.textContent.replace(/\s+/g,' ').trim():'Slide '+(i+1);}
    var tone=s.dataset.tone||'light';
    var c=document.createElement('div');c.className='chrome';
    c.innerHTML='<img alt="Inectar" src="'+marca+(tone==='dark'?'logo-horizontal-fundo-escuro.svg':'logo-horizontal-fundo-claro.svg')+'"><span class="pg">'+pad(i+1)+' / '+pad(slides.length)+'</span>';
    s.insertBefore(c,s.firstChild);
    s.querySelectorAll('h1,h2').forEach(function(h){splitWords(h);});
    stepIdx[i]=0;
  });

  /* ---------- 2. interface do apresentador ---------- */
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e;}
  var prog=el('div','prog','<i></i>');
  var dock=el('div','dock');
  dock.innerHTML='<button data-a="prev" title="Anterior (←)" aria-label="Anterior">'+svg('prev')+'</button><span class="ct" id="ct"></span><button data-a="next" title="Próximo (→)" aria-label="Próximo">'+svg('next')+'</button>'+
    '<button data-a="map" title="Mapa (G)" aria-label="Mapa de slides">'+svg('map')+'</button><button data-a="notes" title="Notas (N)" aria-label="Notas">'+svg('notes')+'</button>'+
    '<button data-a="read" title="Modo ler (L)" aria-label="Modo ler">'+svg('read')+'</button><button data-a="full" title="Tela cheia (F)" aria-label="Tela cheia">'+svg('full')+'</button><button data-a="help" title="Ajuda (?)" aria-label="Ajuda">'+svg('help')+'</button>';
  var mapO=el('div','overlay'),helpO=el('div','overlay'),notes=el('div','notes'),hint=el('div','hint','Pressione <b>?</b> para ver os atalhos');
  helpO.innerHTML='<div class="help"><h5>Atalhos</h5><div><span>Avançar / voltar</span><span><kbd>→</kbd> <kbd>←</kbd> <kbd>espaço</kbd></span></div><div><span>Início / fim</span><span><kbd>Home</kbd> <kbd>End</kbd></span></div><div><span>Tela cheia</span><kbd>F</kbd></div><div><span>Mapa de slides</span><kbd>G</kbd></div><div><span>Notas do apresentador</span><kbd>N</kbd></div><div><span>Modo ler (rolagem, sem animação)</span><kbd>L</kbd></div><div><span>Alto contraste (projetor fraco)</span><kbd>C</kbd></div><div><span>Fechar</span><kbd>Esc</kbd></div></div>';
  [prog,dock,mapO,helpO,notes,hint].forEach(function(e){document.body.appendChild(e);});
  function buildMap(){
    mapO.innerHTML='<h5>Mapa de slides</h5><div class="map">'+slides.map(function(s,i){return '<button data-i="'+i+'" class="'+(i===cur?'cur':'')+'"><span class="n">'+pad(i+1)+'</span><span class="t">'+s.dataset.title.replace(/</g,'&lt;')+'</span></button>';}).join('')+'</div>';
  }

  /* ---------- 3. escala ---------- */
  function rescale(){
    var s=Math.min(innerWidth/W,innerHeight/H);
    slides.forEach(function(sl){sl.style.transform=reading?'':'scale('+s+')';});
    document.body.style.setProperty('--rs',Math.min(innerWidth-48,1500)/W);
  }
  addEventListener('resize',rescale);

  /* ---------- 4. coreografias (GSAP) ---------- */
  var EASE='power3.out';
  function fmt(v,dec){return v.toLocaleString('pt-BR',{minimumFractionDigits:dec,maximumFractionDigits:dec});}
  function animIn(s){
    var tl=gsap.timeline({defaults:{ease:EASE}});
    // revelar-titulo
    var wi=s.querySelectorAll('h1 .wi,h2 .wi');
    if(wi.length)tl.fromTo(wi,{yPercent:115},{yPercent:0,duration:.8,stagger:.045},0.05);
    // entrar-em-cascata
    var rv=[].slice.call(s.querySelectorAll('.rv'));
    if(!rv.length&&!s.querySelector('[data-count],.bars,.donut,.road,.tl,.float'))rv=[].slice.call(s.querySelectorAll(':scope > *:not(.chrome):not(.pattern):not(.notes-src)'));
    if(rv.length)tl.fromTo(rv,{y:36,opacity:0},{y:0,opacity:1,duration:.7,stagger:.09},0.25);
    // contar-numero
    s.querySelectorAll('[data-count]').forEach(function(n){
      var to=parseFloat(n.dataset.count),dec=parseInt(n.dataset.dec||'0',10),o={v:0},pre=n.dataset.prefix||'',suf=n.dataset.suffix||'';
      n.textContent=pre+fmt(0,dec)+suf;
      tl.to(o,{v:to,duration:1.4,ease:'power2.out',onUpdate:function(){n.textContent=pre+fmt(o.v,dec)+suf;},onComplete:function(){n.textContent=pre+fmt(to,dec)+suf;}},0.35);
    });
    // desenhar-linha / barras / rosca / roadmap / timeline
    s.querySelectorAll('.bars .b i').forEach(function(b,i){tl.fromTo(b,{scaleY:0},{scaleY:1,duration:.9,ease:'power3.out'},0.35+i*.08);});
    s.querySelectorAll('.donut').forEach(function(d){
      var p=d.querySelector('.p');if(!p)return;var r=p.r.baseVal.value,c=2*Math.PI*r,pct=parseFloat(d.dataset.pct||'0')/100;
      p.style.strokeDasharray=c;tl.fromTo(p,{strokeDashoffset:c},{strokeDashoffset:c*(1-pct),duration:1.3,ease:'power2.out'},0.35);
    });
    s.querySelectorAll('.road .bar').forEach(function(b,i){tl.fromTo(b,{scaleX:0},{scaleX:1,duration:.8},0.4+i*.1);});
    s.querySelectorAll('.tl .tlp').forEach(function(b){tl.fromTo(b,{scaleX:0},{scaleX:1,duration:1.2,ease:'power2.inOut'},0.3);});
    s.querySelectorAll('.tl .st').forEach(function(b,i){tl.fromTo(b,{y:24,opacity:0},{y:0,opacity:1,duration:.6},0.45+i*.18);});
    s.querySelectorAll('.draw').forEach(function(p,i){
      if(!p.getTotalLength)return;var L=p.getTotalLength();p.style.strokeDasharray=L;tl.fromTo(p,{strokeDashoffset:L},{strokeDashoffset:0,duration:1.2,ease:'power2.inOut'},0.3+i*.1);});
    s.querySelectorAll('.float .fc').forEach(function(c,i){tl.from(c,{y:90,opacity:0,duration:.9,ease:'power3.out'},0.3+i*.18);});
    return tl;
  }
  function settle(s){ // estado final, sem animação (modo ler / reduced-motion)
    var t=animIn(s);t.progress(1);
    s.querySelectorAll('[data-step]').forEach(function(e){e.classList.add('shown');});
  }

  /* ---------- 5. navegação ---------- */
  function update(){
    document.getElementById('ct').textContent=pad(cur+1)+' / '+pad(slides.length);
    prog.firstChild.style.width=((cur+1)/slides.length*100)+'%';
    var id=slides[cur].dataset.id;
    if(location.hash!=='#'+id)history.replaceState(null,'','#'+id);
    var n=slides[cur].querySelector('.notes-src');notes.innerHTML=n?n.innerHTML:'<i>Sem notas neste slide.</i>';
    mapO.querySelectorAll('button').forEach(function(b){b.classList.toggle('cur',+b.dataset.i===cur);});
  }
  var anims={};
  function go(i,dir){
    i=Math.max(0,Math.min(slides.length-1,i));
    if(reading){var f=frames[i];f.scrollIntoView({behavior:'smooth',block:'start'});cur=i;update();return;}
    if(i===cur)return;
    dir=dir||(i>cur?1:-1);
    var out=cur>=0?frames[cur]:null,inn=frames[i];
    gsap.killTweensOf(frames);
    frames.forEach(function(f,k){if(k!==i&&f!==out){f.classList.remove('on');}});
    if(anims[cur]){anims[cur].kill();}
    if(out){gsap.to(out,{opacity:0,x:-60*dir,duration:.35,ease:'power2.in',onComplete:function(){out.classList.remove('on');gsap.set(out,{clearProps:'opacity,transform'});}});}
    cur=i;
    var s=slides[i];
    // reinicia passos
    stepIdx[i]=dir<0?s.querySelectorAll('[data-step]').length:0;
    s.querySelectorAll('[data-step]').forEach(function(e,k){e.classList.toggle('shown',k<stepIdx[i]);});
    inn.classList.add('on');
    if(reduce){settle(s);gsap.set(inn,{opacity:1,x:0});}
    else{
      gsap.fromTo(inn,{opacity:0,x:60*dir},{opacity:1,x:0,duration:.55,ease:'power3.out',delay:out?.12:0});
      if(anims[i])anims[i].kill();
      anims[i]=animIn(s);
    }
    update();
  }
  function steps(){return slides[cur].querySelectorAll('[data-step]');}
  function next(){
    if(!reading){var st=steps();if(stepIdx[cur]<st.length){var e=st[stepIdx[cur]++];e.classList.add('shown');if(!reduce)gsap.fromTo(e,{y:30,opacity:0},{y:0,opacity:1,duration:.55,ease:EASE});return;}}
    go(cur+1,1);
  }
  function prev(){
    if(!reading){var st=steps();if(stepIdx[cur]>0){st[--stepIdx[cur]].classList.remove('shown');return;}}
    go(cur-1,-1);
  }
  function setRead(on){
    reading=on;document.body.classList.toggle('read',on);
    gsap.killTweensOf(frames);frames.forEach(function(f){gsap.set(f,{clearProps:'all'});});
    if(on){slides.forEach(function(s,i){settle(s);});frames.forEach(function(f){f.classList.add('on');});rescale();
      setTimeout(function(){frames[cur<0?0:cur].scrollIntoView({block:'start'});},30);}
    else{var k=cur;cur=-1;frames.forEach(function(f){f.classList.remove('on');});
      slides.forEach(function(s){s.querySelectorAll('[data-step]').forEach(function(e){e.classList.remove('shown');});});rescale();go(k<0?0:k,1);}
    dock.querySelector('[data-a=read]').classList.toggle('on',on);
  }
  function overlay(o,force){var open=force===undefined?!o.classList.contains('open'):force;[mapO,helpO].forEach(function(x){x.classList.remove('open');});if(open){if(o===mapO)buildMap();o.classList.add('open');}}
  function toggleNotes(){notes.classList.toggle('open');dock.querySelector('[data-a=notes]').classList.toggle('on',notes.classList.contains('open'));}
  function full(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();}

  dock.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    ({prev:prev,next:next,map:function(){overlay(mapO);},notes:toggleNotes,read:function(){setRead(!reading);},full:full,help:function(){overlay(helpO);}})[b.dataset.a]();});
  mapO.addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(b){overlay(mapO,false);go(+b.dataset.i);}else if(e.target===mapO)overlay(mapO,false);});
  helpO.addEventListener('click',function(){overlay(helpO,false);});

  document.addEventListener('keydown',function(e){
    if(e.metaKey||e.ctrlKey||e.altKey)return;
    var k=e.key;
    if(k==='Escape'){overlay(mapO,false);overlay(helpO,false);return;}
    if(mapO.classList.contains('open')||helpO.classList.contains('open'))return;
    if(k==='ArrowRight'||k==='PageDown'||k===' '||k==='Enter'){if(reading&&k===' ')return;e.preventDefault();next();}
    else if(k==='ArrowLeft'||k==='PageUp'||k==='Backspace'){e.preventDefault();prev();}
    else if(k==='Home'){e.preventDefault();go(0,-1);}
    else if(k==='End'){e.preventDefault();go(slides.length-1,1);}
    else if(k==='f'||k==='F')full();
    else if(k==='g'||k==='G')overlay(mapO);
    else if(k==='n'||k==='N')toggleNotes();
    else if(k==='l'||k==='L')setRead(!reading);
    else if(k==='c'||k==='C')document.body.classList.toggle('hc');
    else if(k==='?'||k==='h'||k==='H')overlay(helpO);
  });
  // deslizar no toque
  var tx=null;
  document.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;},{passive:true});
  document.addEventListener('touchend',function(e){if(tx===null||reading)return;var d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>60){d<0?next():prev();}},{passive:true});
  // interatividade opcional (só existe se o slide usar data-open / data-goto)
  deck.addEventListener('click',function(e){
    var o=e.target.closest('[data-open]');if(o){var t=document.getElementById(o.dataset.open);if(t){t.classList.toggle('open');if(!reduce&&t.classList.contains('open'))gsap.fromTo(t,{y:24,opacity:0},{y:0,opacity:1,duration:.45,ease:EASE});}return;}
    var g=e.target.closest('[data-goto]');if(g){var k=slides.findIndex(function(s){return s.dataset.id===g.dataset.goto;});if(k>=0)go(k);}
  });
  // dock aparece com o mouse e some sozinho
  function showUI(){document.body.classList.add('ui-on');clearTimeout(hideT);hideT=setTimeout(function(){document.body.classList.remove('ui-on');},2600);}
  document.addEventListener('mousemove',showUI);document.addEventListener('touchstart',showUI,{passive:true});
  addEventListener('hashchange',function(){var k=slides.findIndex(function(s){return '#'+s.dataset.id===location.hash;});if(k>=0&&k!==cur)go(k);});

  /* ---------- 6. início ---------- */
  rescale();
  var start=Math.max(0,slides.findIndex(function(s){return '#'+s.dataset.id===location.hash;}));
  var modeRead=/[?&]ler\b/.test(location.search);
  buildMap();
  if(modeRead){cur=start;setRead(true);}else{go(start,1);}
  showUI();hint.classList.add('show');setTimeout(function(){hint.classList.remove('show');},4200);
  window.Deck={go:go,next:next,prev:prev,count:slides.length,get index(){return cur;},setRead:setRead,slides:slides};
})();
