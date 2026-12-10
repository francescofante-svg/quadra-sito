/* Quadretto, l'assistente IA di Quadra. Risponde tramite il ponte su Cloudflare (nessuna chiave qui).
   Nome e mail non vanno mai all'IA: il ponte li mette solo nella mail a ciao@quadra-ia.it, a fine chat. */
(function(){
  var PONTE = "https://quadretto.quadretto-worker.workers.dev";
  var ATTESA = 10*60*1000; // 10 minuti senza scrivere = chiacchierata finita
  var CHIAVE = "quadretto-chat-v1";
  var css = ''+
  '.qd-l{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:60;display:flex;align-items:center;gap:10px;background:var(--azione,#4F5DB3);color:var(--su-azione,#fff);border:0;border-radius:999px;padding:0 16px 0 12px;min-height:44px;font:500 15px var(--sans,system-ui);box-shadow:0 8px 24px rgba(30,30,60,.22);cursor:pointer}'+
  '.qd-l[hidden],.qd-p[hidden]{display:none}'+
  '.qd-m{width:18px;height:18px;border-radius:6px;flex:none;background:radial-gradient(circle at 30% 30%,var(--menta,#BFE8DB),transparent 70%),radial-gradient(circle at 75% 70%,var(--pesca,#F6D5C0),transparent 70%),var(--lavanda,#D9CFEE);transform:rotate(10deg)}'+
  '.qd-p{position:fixed;z-index:70;right:16px;bottom:16px;width:360px;height:min(560px,calc(100dvh - 32px));background:var(--card,#fff);color:var(--ink,#1F1C1A);border:1px solid var(--linea,#E6E3DF);border-radius:22px;box-shadow:0 20px 50px rgba(20,20,40,.25);display:flex;flex-direction:column;overflow:hidden;font:15px/1.45 var(--sans,system-ui)}'+
  '@media(max-width:600px){.qd-p{left:0;right:0;bottom:0;width:auto;height:min(78dvh,620px);border-radius:20px 20px 0 0;border-bottom:0}}'+
  '.qd-t{display:flex;align-items:center;gap:10px;padding:8px 8px 8px 14px;border-bottom:1px solid var(--linea,#E6E3DF)}'+
  '.qd-t .qd-m{width:24px;height:24px}.qd-t b{display:block;font-weight:500}.qd-t small{display:block;color:var(--mute,#6E6862);font-size:12.5px;line-height:1.3}'+
  '.qd-x{margin-left:auto;width:40px;height:40px;border-radius:50%;border:0;background:var(--soft,#EFEDEA);color:var(--ink,#1F1C1A);font-size:22px;cursor:pointer;flex:none}'+
  '.qd-f{flex:1;min-height:0;overflow-y:auto;padding:12px 12px 14px;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain}'+
  '.qd-b{max-width:86%;padding:8px 12px;border-radius:16px;white-space:pre-wrap;overflow-wrap:anywhere;margin:0}'+
  '.qd-noi{background:var(--bolla-noi,#F1EFEC);align-self:flex-start;border-bottom-left-radius:6px}'+
  '.qd-lei{background:var(--bolla-lei,#E7E3F6);align-self:flex-end;border-bottom-right-radius:6px}'+
  '.qd-pensa{color:var(--ink,#1F1C1A);font-size:20px;line-height:1;letter-spacing:2px;padding:10px 14px;flex:none}.qd-b{flex:none}.qd-pensa span{display:inline-block;animation:qdp 1.2s infinite}.qd-pensa span:nth-child(2){animation-delay:.2s}.qd-pensa span:nth-child(3){animation-delay:.4s}'+
  '@keyframes qdp{0%,80%,100%{opacity:.25}40%{opacity:1}}@media(prefers-reduced-motion:reduce){.qd-pensa span{animation:none}}'+
  '.qd-c{display:flex;flex-wrap:wrap;gap:8px}.qd-chip{min-height:36px;padding:0 12px;border-radius:999px;border:1px solid var(--linea,#E6E3DF);background:var(--card,#fff);color:var(--ink,#1F1C1A);font:14px var(--sans,system-ui);cursor:pointer}'+
  '.qd-mod{align-self:stretch;background:var(--bg,#F6F5F3);border:1px solid var(--azione,#4F5DB3);border-radius:16px;padding:12px;display:grid;gap:8px}'+
  '.qd-mod p{margin:0;color:var(--body,#57524D);font-size:15px}.qd-mod label{font-size:14px;color:var(--mute,#6E6862);display:grid;gap:4px}'+
  '.qd-p .qd-s textarea:focus{border-color:var(--azione,#4F5DB3)}.qd-mod input{font:16px var(--sans,system-ui);padding:8px 12px;border-radius:12px;border:1px solid var(--linea,#E6E3DF);background:var(--card,#fff);color:var(--ink,#1F1C1A);width:100%}'+
  '.qd-mod .qd-pic{font-size:13px;color:var(--mute,#6E6862)}.qd-mod .qd-si{display:flex;gap:8px;align-items:center;font-size:14px;color:var(--body,#57524D)}.qd-mod .qd-si input{width:18px;height:18px;margin:0;accent-color:var(--azione,#4F5DB3)}'+
  '.qd-fine{align-self:flex-start;flex:none;background:var(--card,#fff);color:var(--azione,#4F5DB3);border:1px solid var(--azione,#4F5DB3);border-radius:999px;padding:6px 14px;font:500 14px var(--sans,system-ui);cursor:pointer}'+
  '.qd-ok{min-height:42px;border-radius:999px;border:0;background:var(--azione,#4F5DB3);color:var(--su-azione,#fff);font:500 16px var(--sans,system-ui);cursor:pointer}'+
  '.qd-s{display:flex;gap:8px;padding:8px 10px;border-top:1px solid var(--linea,#E6E3DF);padding-bottom:max(10px,env(safe-area-inset-bottom))}'+
  '.qd-p .qd-s textarea{min-height:42px;outline:none;flex:1;font:16px/1.4 var(--sans,system-ui);padding:9px 14px;border-radius:21px;border:1px solid var(--linea,#E6E3DF);background:var(--bg,#F6F5F3);color:var(--ink,#1F1C1A);resize:none;height:42px;max-height:110px}'+
  '.qd-i{width:42px;height:42px;border-radius:50%;border:0;background:var(--azione,#4F5DB3);color:var(--su-azione,#fff);cursor:pointer;flex:none;display:grid;place-items:center}.qd-i:disabled{opacity:.45}'+
  '.qd-pd{font-size:12px;color:var(--mute,#6E6862);text-align:center;padding:0 12px 6px;margin:0}.qd-pd a{color:var(--azione,#4F5DB3)}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  var lancio=document.createElement('button'); lancio.type='button'; lancio.className='qd-l';
  lancio.innerHTML='<span class="qd-m"></span>Hai una domanda?';
  var pan=document.createElement('div'); pan.className='qd-p'; pan.hidden=true;
  pan.setAttribute('role','dialog'); pan.setAttribute('aria-label',"Chat con Quadretto, l'assistente IA di Quadra");
  pan.innerHTML='<div class="qd-t"><span class="qd-m"></span><div><b>Quadretto</b><small>L’assistente IA di Quadra</small></div><button class="qd-x" type="button" aria-label="Chiudi la chat">×</button></div>'+
    '<div class="qd-f" aria-live="polite"></div>'+
    '<form class="qd-s"><textarea rows="1" maxlength="600" placeholder="Scrivi la tua domanda" aria-label="La tua domanda"></textarea><button class="qd-i" type="submit" aria-label="Invia"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>'+
    '<p class="qd-pd">Risposte scritte da un’IA: possono contenere errori. <a href="/privacy/">Privacy</a></p>';
  document.body.appendChild(lancio); document.body.appendChild(pan);
  var flusso=pan.querySelector('.qd-f'), form=pan.querySelector('.qd-s'), testo=form.querySelector('textarea'), invia=form.querySelector('.qd-i');

  var stato={storia:[],moduloFatto:false,inviato:false,aperta:false,contatto:null,ultimo:0,mandate:0};
  try{var s=JSON.parse(sessionStorage.getItem(CHIAVE)||'null'); if(s&&Array.isArray(s.storia)) stato=s;}catch(e){}
  function salva(){try{sessionStorage.setItem(CHIAVE,JSON.stringify(stato))}catch(e){}}
  var occupato=false;

  function giu(){flusso.scrollTop=flusso.scrollHeight;requestAnimationFrame(function(){flusso.scrollTop=flusso.scrollHeight})}
  // il modulo resta sempre in fondo alla chat, sotto l'ultimo messaggio
  function inFondo(){var f=flusso.querySelector('.qd-mod')||flusso.querySelector('.qd-fine');if(f)flusso.appendChild(f)}
  function bolla(t,chi){var d=document.createElement('p');d.className='qd-b '+(chi==='visitatore'?'qd-lei':'qd-noi');d.textContent=t;var f=flusso.querySelector('.qd-mod')||flusso.querySelector('.qd-fine');if(f)flusso.insertBefore(d,f);else flusso.appendChild(d);giu();return d}
  var SALUTO="Ciao, sono Quadretto, l’assistente di Quadra. Sono un’intelligenza artificiale. Chiedimi pure quello che vuoi, anche se non sai bene da dove cominciare: si parte sempre da lì. Ti racconto cosa facciamo e come lavoriamo.";

  function disegna(){
    flusso.innerHTML='';
    bolla(SALUTO,'assistente');
    stato.storia.forEach(function(m){bolla(m.t,m.chi)});
    if(!stato.storia.length){
      var c=document.createElement('div');c.className='qd-c';
      ['Rispondo a troppe mail','Cosa fate per le aziende?','Il primo incontro è gratuito?','Vorrei un preventivo'].forEach(function(q){
        var b=document.createElement('button');b.type='button';b.className='qd-chip';b.textContent=q;b.onclick=function(){c.remove();manda(q)};c.appendChild(b)});
      flusso.appendChild(c);
    }
    if(stato.moduloFatto&&!stato.contatto) modulo();
    if(stato.contatto&&!stato.inviato) bottoneFine();
    giu();
  }
  function apri(){pan.hidden=false;lancio.hidden=true;stato.aperta=true;salva();if(!flusso.childNodes.length)disegna();setTimeout(function(){testo.focus()},50)}
  function chiudi(){pan.hidden=true;lancio.hidden=!!(ban&&!ban.hidden);stato.aperta=false;salva();lancio.focus()}
  lancio.addEventListener('click',apri); pan.querySelector('.qd-x').addEventListener('click',chiudi);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pan.hidden)chiudi()});

  function post(path,dati){return fetch(PONTE+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(dati)}).then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j})})}

  function manda(q){
    q=(q||'').trim(); if(!q||occupato) return;
    if(stato.storia.length>=40){bolla("Per andare avanti è meglio scriverci: ciao@quadra-ia.it",'assistente');return}
    bolla(q,'visitatore'); stato.storia.push({chi:'visitatore',t:q});
    if(stato.contatto){ if(stato.inviato){stato.inviato=false;bottoneFine()} tocca(); }
    salva();
    occupato=true; invia.disabled=true;
    var p=bolla('','assistente'); p.classList.add('qd-pensa'); p.innerHTML='<span>•</span><span>•</span><span>•</span>'; giu();
    post('/chat',{storia:stato.storia}).then(function(o){
      p.remove(); bolla(o.risposta,'assistente'); stato.storia.push({chi:'assistente',t:o.risposta});
      var nv=stato.storia.filter(function(m){return m.chi==='visitatore'}).length;
      if(!stato.moduloFatto&&!stato.contatto&&(o.azione==='contatto'||nv>=7)){stato.moduloFatto=true;modulo()}
      salva();
    }).catch(function(e){
      p.remove();
      bolla(e&&e.errore==='troppe'?"In questo momento arrivano troppe domande: riprova tra un minuto.":"Adesso non riesco a rispondere. Riprova tra poco, oppure scrivici a ciao@quadra-ia.it",'assistente');
    }).then(function(){occupato=false;invia.disabled=false});
  }

  function modulo(){
    if(flusso.querySelector('.qd-mod')){inFondo();giu();return}
    var f=document.createElement('form'); f.className='qd-mod';
    f.innerHTML='<p>Ti va di lasciarci la mail? Così non perdiamo il filo: quando abbiamo finito ti scriviamo da ciao@quadra-ia.it e ci risentiamo per capire insieme come aiutarti.</p>'+
      '<label>Come ti chiami<input name="n" autocomplete="name" maxlength="80"></label>'+
      '<label>La tua mail<input name="m" type="email" autocomplete="email" required maxlength="120"></label>'+
      '<label class="qd-si"><input name="r" type="checkbox" checked>Mandami anche il riepilogo della chiacchierata</label>'+
      '<p class="qd-pic">Teniamo la chat e la tua mail solo per seguire la tua richiesta. <a href="/privacy/">Privacy</a></p>'+
      '<button class="qd-ok" type="submit">Lascia la mail</button>';
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var n=f.n.value.trim(), m=f.m.value.trim();
      if(!m||m.indexOf('@')<1) return;
      stato.contatto={n:n,m:m,r:!!f.r.checked}; f.remove();
      var nome=n?", "+n.split(' ')[0]:"";
      var t=stato.contatto.r?"Grazie"+nome+". Quando abbiamo finito ti mando il riepilogo da ciao@quadra-ia.it. Intanto continua pure a scrivermi: ci metto dentro anche quello.":"Grazie"+nome+". Intanto continua pure a scrivermi, quando abbiamo finito ti scriviamo da ciao@quadra-ia.it.";
      bolla(t,'assistente'); stato.storia.push({chi:'assistente',t:t}); tocca(); salva(); bottoneFine();
    });
    flusso.appendChild(f); giu();
  }

  // fine chiacchierata: tasto «Ho finito», 10 minuti senza scrivere, oppure uscita dal sito
  var timer=null;
  function tocca(){stato.ultimo=Date.now();salva();clearTimeout(timer);timer=setTimeout(function(){concludi('silenzio')},ATTESA)}
  function bottoneFine(){
    if(flusso.querySelector('.qd-fine')){inFondo();giu();return}
    var b=document.createElement('button'); b.type='button'; b.className='qd-fine';
    b.textContent=stato.contatto&&stato.contatto.r?'Ho finito, mandami il riepilogo':'Ho finito';
    b.onclick=function(){concludi('tasto')}; flusso.appendChild(b); giu();
  }
  function concludi(come){
    if(!stato.contatto||stato.inviato||!stato.storia.length) return;
    clearTimeout(timer); stato.inviato=true; stato.mandate=(stato.mandate||0)+1; salva();
    var b=flusso.querySelector('.qd-fine'); if(b) b.remove();
    var dati=JSON.stringify({nome:stato.contatto.n,email:stato.contatto.m,vuole_riepilogo:stato.contatto.r,aggiornamento:stato.mandate>1,fine:come,storia:stato.storia});
    // text/plain: arriva anche mentre la pagina si chiude
    try{fetch(PONTE+'/contatto',{method:'POST',keepalive:true,headers:{'Content-Type':'text/plain'},body:dati}).catch(function(){})}catch(e){}
    if(come==='tasto'){
      var t=stato.contatto.r?"Fatto: tra poco ti arriva il riepilogo da ciao@quadra-ia.it. Se ti viene in mente altro, scrivimi pure qui.":"Fatto, grazie della chiacchierata. Se ti viene in mente altro, scrivimi pure qui.";
      bolla(t,'assistente'); stato.storia.push({chi:'assistente',t:t}); salva();
    }
  }
  // un link interno non chiude la chiacchierata; uscire dal sito sì
  var interno=false;
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&a.host===location.host)interno=true},true);
  window.addEventListener('pagehide',function(){if(!interno)concludi('uscita')});
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&stato.contatto&&!stato.inviato&&stato.ultimo&&Date.now()-stato.ultimo>ATTESA)concludi('silenzio')});
  if(stato.contatto&&!stato.inviato&&stato.ultimo){ if(Date.now()-stato.ultimo>ATTESA) concludi('silenzio'); else {clearTimeout(timer);timer=setTimeout(function(){concludi('silenzio')},ATTESA-(Date.now()-stato.ultimo))} }

  form.addEventListener('submit',function(e){e.preventDefault();var q=testo.value;testo.value='';testo.style.height='';manda(q)});
  testo.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey&&window.matchMedia('(hover:hover)').matches){e.preventDefault();form.requestSubmit()}});
  testo.addEventListener('input',function(){testo.style.height='';testo.style.height=Math.min(testo.scrollHeight,120)+'px'});
  // il pulsante non copre il banner dei cookie: compare dopo la scelta
  var ban=document.getElementById('consenso');
  function vedi(){ if(pan.hidden) lancio.hidden=!!(ban&&!ban.hidden); }
  if(ban){ new MutationObserver(vedi).observe(ban,{attributes:true,attributeFilter:['hidden']}); }
  vedi();
  if(stato.aperta) apri();
})();
