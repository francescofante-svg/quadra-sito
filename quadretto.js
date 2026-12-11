/* Quadretto, l'assistente IA di Quadra. Risponde tramite il ponte su Cloudflare (nessuna chiave qui).
   Nome e mail vanno solo al modulo del sito (come la pagina Contatti), non all'IA. */
(function(){
  var PONTE = "https://quadretto.quadretto-worker.workers.dev";
  var MODULO = "https://formsubmit.co/ajax/c6223c6c172341c0b728bf7fc959ddfa";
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
  '.qd-mod .qd-pic{font-size:13px;color:var(--mute,#6E6862)}'+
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

  var stato={storia:[],moduloFatto:false,inviato:false,aperta:false};
  // SICUREZZA: parole di pericolo riconosciute senza IA, così la risposta giusta arriva sempre
  // (anche oltre il limite dei messaggi, se l'IA è ferma o se c'è un errore).
  var PERICOLO=/(ammazz|uccider[mt]i|suicid|farla finita|farmi del male|faccio del male|farmi male|togliermi la vita|non voglio pi[uù] vivere|voglio morire|vorrei morire|meglio morire|vorrei sparire|non ce la faccio pi[uù]|non ne posso pi[uù]|buttarmi (gi[uù]|dal|sotto)|impiccar|tagliarmi|autolesion)/i;
  var SOS=["Mi fermo un attimo, perché quello che scrivi conta più di tutto il resto. Se pensi di farti del male, chiama subito il 112. Puoi parlare con qualcuno anche adesso al Telefono Amico, 02 2327 2327: risponde una persona vera, che ascolta senza giudicare. Non devi portare questo peso in silenzio.",
    "Sono ancora qui e ti leggo. Io sono un programma e non posso esserti vicino come una persona: per questo ti chiedo di chiamare ora il 112 se senti di essere in pericolo, oppure il Telefono Amico, 02 2327 2327. Se puoi, scrivi anche a qualcuno di cui ti fidi."];
  var VICINO="Sono ancora qui, anche se questa chat non può andare avanti ancora a lungo. Se ti va di parlare con una persona vera adesso, il Telefono Amico risponde al 02 2327 2327; se senti di essere in pericolo, chiama il 112.";
  function sos(){var t=SOS[(stato.sos||0)%SOS.length];stato.sos=(stato.sos||0)+1;return t}
  function rispondi(t){bolla(t,'assistente');stato.storia.push({chi:'assistente',t:t});salva()}
  try{var s=JSON.parse(sessionStorage.getItem(CHIAVE)||'null'); if(s&&Array.isArray(s.storia)) stato=s;}catch(e){}
  function salva(){try{sessionStorage.setItem(CHIAVE,JSON.stringify(stato))}catch(e){}}
  var occupato=false;

  function giu(){flusso.scrollTop=flusso.scrollHeight;requestAnimationFrame(function(){flusso.scrollTop=flusso.scrollHeight})}
  // il modulo resta sempre in fondo alla chat, sotto l'ultimo messaggio
  function inFondo(){var f=flusso.querySelector('.qd-mod');if(f)flusso.appendChild(f)}
  function bolla(t,chi){var d=document.createElement('p');d.className='qd-b '+(chi==='visitatore'?'qd-lei':'qd-noi');d.textContent=t;var f=flusso.querySelector('.qd-mod');if(f)flusso.insertBefore(d,f);else flusso.appendChild(d);giu();return d}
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
    if(stato.moduloFatto&&!stato.inviato&&!stato.disagio) modulo();
    giu();
  }
  function apri(){pan.hidden=false;lancio.hidden=true;stato.aperta=true;salva();if(!flusso.childNodes.length)disegna();setTimeout(function(){testo.focus()},50)}
  function chiudi(){pan.hidden=true;lancio.hidden=!!(ban&&!ban.hidden);stato.aperta=false;salva();lancio.focus()}
  lancio.addEventListener('click',apri); pan.querySelector('.qd-x').addEventListener('click',chiudi);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pan.hidden)chiudi()});

  function post(path,dati){return fetch(PONTE+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(dati)}).then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j})})}

  function manda(q){
    q=(q||'').trim(); if(!q||occupato) return;
    var rischio=PERICOLO.test(q);
    if(rischio){stato.disagio=true;var fm=flusso.querySelector('.qd-mod');if(fm)fm.remove()}
    if(stato.storia.length>=40){
      if(!stato.disagio){bolla("Per andare avanti è meglio scriverci: ciao@quadra-ia.it",'assistente');return}
      bolla(q,'visitatore'); stato.storia.push({chi:'visitatore',t:q}); rispondi(rischio?sos():VICINO); return;
    }
    bolla(q,'visitatore'); stato.storia.push({chi:'visitatore',t:q}); salva();
    if(rischio){rispondi(sos());return}
    occupato=true; invia.disabled=true;
    var p=bolla('','assistente'); p.classList.add('qd-pensa'); p.innerHTML='<span>•</span><span>•</span><span>•</span>'; giu();
    post('/chat',{storia:stato.storia}).then(function(o){
      p.remove(); bolla(o.risposta,'assistente'); stato.storia.push({chi:'assistente',t:o.risposta});
      var nv=stato.storia.filter(function(m){return m.chi==='visitatore'}).length;
      if(!stato.disagio&&!stato.moduloFatto&&(o.azione==='contatto'||nv>=7)){stato.moduloFatto=true;modulo()}
      salva();
    }).catch(function(e){
      p.remove();
      if(stato.disagio){rispondi(VICINO);return}
      bolla(e&&e.errore==='troppe'?"In questo momento arrivano troppe domande: riprova tra un minuto.":"Adesso non riesco a rispondere. Riprova tra poco, oppure scrivici a ciao@quadra-ia.it",'assistente');
    }).then(function(){occupato=false;invia.disabled=false});
  }

  function modulo(){
    if(flusso.querySelector('.qd-mod')){inFondo();giu();return}
    var f=document.createElement('form'); f.className='qd-mod';
    f.innerHTML='<p>Vuoi il riepilogo di questa chiacchierata? Lasciaci la mail: ti mandiamo i punti toccati e le tue domande, e ci risentiamo per capire insieme come aiutarti.</p>'+
      '<label>Come ti chiami<input name="n" autocomplete="name" maxlength="80"></label>'+
      '<label>La tua mail<input name="m" type="email" autocomplete="email" required maxlength="120"></label>'+
      '<input name="_honey" type="text" tabindex="-1" autocomplete="off" style="display:none">'+
      '<p class="qd-pic">Teniamo la chat e la tua mail solo per seguire la tua richiesta. <a href="/privacy/">Privacy</a></p>'+
      '<button class="qd-ok" type="submit">Mandami il riepilogo</button>';
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var n=f.n.value.trim(), m=f.m.value.trim(), bt=f.querySelector('button');
      if(!m||m.indexOf('@')<1) return;
      bt.disabled=true; bt.textContent='Invio in corso…';
      var chat=stato.storia.map(function(x){return (x.chi==='visitatore'?'Visitatore: ':'Quadretto: ')+x.t}).join('\n');
      post('/riepilogo',{storia:stato.storia,nome:n}).then(function(o){return o.riepilogo||''},function(){return ''}).then(function(riep){
        return fetch(MODULO,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
          body:JSON.stringify({_subject:'[Quadretto] Chiacchierata dal sito - '+(n||m),_template:'table',_captcha:'false',_honey:f._honey.value,
            fonte:'Quadretto (chat del sito)',nome:n,email:m,riepilogo_da_mandare:riep||'(non generato: preparalo tu dalla chat)',chat:chat})})
          .then(function(r){return r.json()});
      }).then(function(j){
        if(!(j&&(j.success===true||j.success==='true'))) throw 0;
        f.remove(); stato.inviato=true;
        var t="Grazie"+(n?", "+n.split(' ')[0]:"")+". Tra poco ti arriva il riepilogo da ciao@quadra-ia.it. Intanto, se ti viene in mente altro, scrivimi pure qui.";
        bolla(t,'assistente'); stato.storia.push({chi:'assistente',t:t}); salva();
      }).catch(function(){
        bt.disabled=false; bt.textContent='Mandami il riepilogo';
        bolla("Non sono riuscito a inviare. Riprova, oppure scrivici a ciao@quadra-ia.it",'assistente');
      });
    });
    flusso.appendChild(f); giu();
  }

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
