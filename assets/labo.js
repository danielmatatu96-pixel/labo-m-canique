/* Outils communs de l'Académie de Vel-Naur : stockage local, QCM avec explication par erreur,
   missions corrigées étape par étape, bandeau des tests avant / après. */
(function(){
const L={};
L.get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
L.set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
L.today=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
L.days=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
L.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
L.num=s=>parseFloat(String(s||'').trim().replace(/[−–]/g,'-').replace(/\s/g,'').replace(',','.').replace(/[×x]10\^?/i,'e'));

const st=document.createElement('style');st.textContent=
'.trace{margin:8px 0 0;padding:0;list-style:none}.trace li{padding:6px 10px;margin:4px 0;border-radius:10px;background:rgba(5,150,105,.10);font-size:15px}'+
'.trace li::before{content:"✓ ";color:#059669;font-weight:800}.stepp{margin-top:8px}.stepp .lab{font-weight:800}'+
'.choices{display:grid;gap:8px;margin-top:10px}.choices .btn{text-align:left;font-family:Nunito,sans-serif;font-weight:700}'+
'.choices .btn.right{background:#059669;color:#fff}.choices .btn.wrong{background:#dc2626;color:#fff}'+
'.dbanner{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;border-radius:14px;padding:10px 14px;margin:0 0 12px;background:rgba(245,158,11,.14);border:2px solid rgba(245,158,11,.5);font-weight:700}'+
'.dbanner a{background:#1d2430;color:#fff;text-decoration:none;border-radius:10px;padding:10px 14px;font-weight:800;white-space:nowrap}'+
'.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}';
document.head.appendChild(st);

/* QCM : affiche une question, explique la bonne réponse et l'erreur choisie. */
L.qcm=(box,q,opt={})=>{const order=L.shuffle(q.c.map((_,i)=>i));
  box.innerHTML='<p class="qcard">'+q.t+'</p><div class="choices">'+order.map(i=>'<button class="btn" data-i="'+i+'">'+q.c[i]+'</button>').join('')+'</div><div class="fb" role="status" aria-live="polite"></div>';
  const ch=box.querySelector('.choices'),fb=box.querySelector('.fb');
  ch.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||ch.dataset.done)return;ch.dataset.done=1;const i=+b.dataset.i,ok=i===0;
    if(opt.silent){b.classList.add('picked');opt.onAnswer&&opt.onAnswer(ok,i);return}
    ch.querySelectorAll('button').forEach(x=>{if(+x.dataset.i===0)x.classList.add('right')});if(!ok)b.classList.add('wrong');
    fb.className='fb '+(ok?'ok':'ko');fb.innerHTML=(ok?'<b>Bonne réponse.</b> ':'<b>Pas tout à fait.</b> '+(q.w&&q.w[i-1]?q.w[i-1]+' ':''))+q.why+(opt.next?' <button class="btn" data-n="1">'+opt.next+'</button>':'');
    const n=fb.querySelector('[data-n]');if(n)n.addEventListener('click',()=>opt.onNext&&opt.onNext());
    opt.onAnswer&&opt.onAnswer(ok,i)})};

/* Mission en plusieurs étapes, corrigées une par une.
   étape : {p, type:'num'|'choice', ans, tol, unit, ph, choices, w:[explication par mauvais choix], errs:[{v,tol,m}], ok, bad} */
L.stepper=(box,fb,steps,onWin,onAttempt)=>{let k=0;const trace=[];
  const show=(cls,h)=>{fb.className='fb '+cls;fb.innerHTML=h};
  function render(){const s=steps[k],lab=steps.length>1?'<span class="lab">Étape '+(k+1)+' sur '+steps.length+' : </span>':'';
    box.innerHTML=(trace.length?'<ul class="trace">'+trace.map(t=>'<li>'+t+'</li>').join('')+'</ul>':'')+'<div class="stepp">'+lab+s.p+'</div><div class="q">'+
     (s.type==='num'?'<input type="text" inputmode="decimal" autocomplete="off" aria-label="Ta réponse" placeholder="'+(s.ph||'ta réponse')+'"> <span>'+(s.unit||'')+'</span><button class="btn go" data-k="num">Valider</button>'
      :s.choices.map((c,i)=>'<button class="btn" data-k="'+i+'">'+c+'</button>').join(''))+'</div>';
    const inp=box.querySelector('input');if(inp)inp.addEventListener('keydown',e=>{if(e.key==='Enter')box.querySelector('[data-k=num]').click()})}
  box.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const s=steps[k];let good,msg='';
    if(b.dataset.k==='num'){const v=L.num(box.querySelector('input').value);if(isNaN(v)){show('info','Écris un nombre, par exemple 9,5 ou 0,075.');return}
      good=Math.abs(v-s.ans)<=s.tol;if(!good){const e2=(s.errs||[]).find(x=>Math.abs(v-x.v)<=(x.tol||Math.abs(x.v)*0.03+1e-12));s.whoE=e2?{v:e2.who}:null;msg=e2?e2.m:(s.bad||'Ce n\'est pas la bonne valeur. Reprends le calcul.')}}
    else{const i=+b.dataset.k;good=i===s.ans;if(!good)msg=(s.w&&s.w[i])||s.bad||'Ce n\'est pas ça.'}
    onAttempt&&onAttempt(k,good);
    if(!good){const wh=(s.whoE&&s.whoE.v)||s.who;show('ko','<b>Pas encore.</b> '+(wh&&window.VN?VN.voix(wh):'')+msg);return}
    trace.push(s.ok);k++;if(k<steps.length){show('ok','<b>Juste !</b> '+s.ok+' Passe à l\'étape suivante.');render()}else{box.innerHTML='<ul class="trace">'+trace.map(t=>'<li>'+t+'</li>').join('')+'</ul>';onWin()}};
  render()};

/* Bandeau des tests diagnostics dans un jeu. */
L.banner=(jeu,done)=>{const d=L.get('labo-diag',{})[jeu]||{},fin=window.LABO_JEUX[jeu].fin,u='/test/?jeu='+jeu+'&p=';
  if(!d.avant)return '<div class="dbanner"><span>Avant de jouer : un test de départ de 5 questions (2 minutes) pour mesurer tes progrès.</span><a href="'+u+'avant">Faire le test de départ</a></div>';
  if(!d.apres&&done>=fin)return '<div class="dbanner"><span>Toutes les missions sont faites : refais le test pour voir tes progrès.</span><a href="'+u+'apres">Faire le test d\'arrivée</a></div>';
  if(d.apres&&!d.semaine&&L.days(d.apres.date,L.today())>=7)return '<div class="dbanner"><span>Une semaine a passé : qu\'as-tu retenu ?</span><a href="'+u+'semaine">Faire le test de rappel</a></div>';
  return ''};
/* Sauvegarde de la progression : tout ce qui commence par labo- ou vn- dans le navigateur. */
L.dump=()=>{const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^(labo-|vn-)/.test(k))o[k]=localStorage.getItem(k)}}catch(e){}return {app:'vel-naur',v:1,date:L.today(),data:o}};
L.load=obj=>{if(!obj||obj.app!=='vel-naur'||!obj.data)throw new Error('format');let n=0;for(const k in obj.data){if(/^(labo-|vn-)/.test(k)&&typeof obj.data[k]==='string'){localStorage.setItem(k,obj.data[k]);n++}}return n};
L.saveBox=()=>'<section class="card" id="savebox"><h2>Sauvegarder ma progression</h2><p>Ta progression est gardée dans ce navigateur seulement. Avant de changer d\'appareil ou de vider ton navigateur, télécharge ta sauvegarde, puis ouvre-la ici sur l\'autre appareil.</p>'+
  '<p><button class="btn go" id="sv-dl">Télécharger ma sauvegarde</button> <button class="btn" id="sv-op">Ouvrir une sauvegarde</button><input type="file" id="sv-in" accept=".json,application/json" class="sr" tabindex="-1" aria-hidden="true"></p><p id="sv-msg" role="status" class="muted"></p></section>';
L.saveWire=()=>{const d=document.getElementById('sv-dl'),f=document.getElementById('sv-in'),m=document.getElementById('sv-msg');if(!d)return;
  d.addEventListener('click',()=>{const b=new Blob([JSON.stringify(L.dump())],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='vel-naur-progression-'+L.today()+'.json';document.body.appendChild(a);a.click();a.remove();m.textContent='Sauvegarde téléchargée.'});
  document.getElementById('sv-op').addEventListener('click',()=>f.click());
  f.addEventListener('change',()=>{const file=f.files[0];if(!file)return;const r=new FileReader();r.onload=()=>{try{const n=L.load(JSON.parse(r.result));m.textContent='Progression restaurée ('+n+' éléments). La page va se recharger.';setTimeout(()=>location.reload(),900)}catch(e){m.textContent='Ce fichier n\'est pas une sauvegarde de l\'Académie.'}};r.readAsText(file)})};
window.LABO=L;
})();
