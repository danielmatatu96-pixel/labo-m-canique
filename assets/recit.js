/* Récit « Les Architectes du Réel » pour l'Académie de Vel-Naur.
   Activé par défaut ; le bouton « Récit » le coupe sur toutes les pages (préférence gardée).
   Tout ce qui porte la classe .recit disparaît quand le récit est coupé ; le contenu de physique reste. */
(function(){
const K='vn-recit',root=document.documentElement;
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const VN={};
VN.on=()=>get(K,true)!==false;
const apply=()=>root.classList.toggle('recit-off',!VN.on());
apply();
const PERSO={Aelys:'#b45309',Farid:'#0e7490',Maya:'#be185d',Zak:'#c2410c',Lina:'#047857',Keryn:'#6d28d9',Viennot:'#334155'};
VN.voix=n=>'<span class="voix" style="--v:'+(PERSO[n]||'#334155')+'">'+n+'</span> ';

const css=document.createElement('style');css.textContent=
'.recit-off .recit{display:none!important}'+
'.voix{display:inline-block;font-weight:800;font-size:13px;color:#fff;background:var(--v);border-radius:999px;padding:1px 9px;margin-right:2px;vertical-align:1px}'+
'.recit-off .voix{display:none}'+
'.scene{border:2px solid rgba(109,40,217,.35);background:linear-gradient(135deg,rgba(109,40,217,.08),rgba(180,83,9,.06));border-radius:18px;padding:0;margin:0 0 14px}'+
'.scene>summary{cursor:pointer;list-style:none;padding:12px 16px;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;min-height:44px}'+
'.scene>summary::-webkit-details-marker{display:none}.scene>summary::after{content:"Afficher";margin-left:auto;font-size:13px;font-weight:800;color:#6d28d9}.scene[open]>summary::after{content:"Replier"}'+
'.scene .arc{font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#6d28d9}.scene .lieu{font-family:Fredoka,Nunito,sans-serif;font-size:19px}'+
'.scene .sc{padding:0 16px 14px}.scene .nar{font-style:italic;margin:0 0 8px}.scene .rep{margin:6px 0}.scene .lead{margin:10px 0 0;font-weight:700}'+
'.scene .ep{margin-top:12px;border-top:1px dashed rgba(109,40,217,.35);padding-top:12px}.scene .ep svg{width:100%;max-width:460px;height:auto;display:block;margin:6px 0 10px}'+
'.scene .vig{margin-top:12px;background:var(--card,#fff);border:1px solid var(--line,#ddd);border-radius:14px;padding:12px 14px}.scene .vig h4{margin:0 0 6px;font-family:Fredoka,Nunito,sans-serif;font-size:17px}'+
'.scene .vig p{margin:0 0 8px}.scene .vig .qr{font-weight:700}.scene .src{font-size:13px;opacity:.75}'+
'#vn-toggle{position:fixed;right:12px;bottom:12px;z-index:50;border:2px solid #6d28d9;background:var(--card,#fff);color:var(--ink,#1d2430);border-radius:999px;padding:8px 14px;font:800 14px Nunito,system-ui,sans-serif;cursor:pointer;min-height:44px;box-shadow:0 4px 14px rgba(0,0,0,.15)}'+
'#vn-toggle:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}body{padding-bottom:64px}';
document.head.appendChild(css);

function toggleBtn(){if(document.getElementById('vn-toggle'))return;const b=document.createElement('button');b.id='vn-toggle';
  const lab=()=>{b.textContent='Récit : '+(VN.on()?'activé':'coupé');b.setAttribute('aria-pressed',VN.on());b.title=VN.on()?'Couper le récit des Architectes du Réel':'Activer le récit des Architectes du Réel'};
  b.addEventListener('click',()=>{put(K,!VN.on());apply();lab();document.dispatchEvent(new Event('vn-recit'))});lab();document.body.appendChild(b)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',toggleBtn);else toggleBtn();

/* Scène d'ouverture d'un niveau, avec une épreuve tirée du chapitre et sa vignette historique.
   cfg : {id, arc, lieu, nar, lignes:[[perso,texte]], lead, epreuve:{bouton, intro, svg, steps, fin}, vignette:{titre, html, question, source}} */
VN.scene=(el,cfg)=>{const vus=get('vn-vu',{}),ok=get('vn-epreuves',{});
  const vig=v=>'<div class="vig"><h4>'+v.titre+'</h4>'+v.html+'<p class="qr">Question pour le lecteur : '+v.question+'</p>'+(v.source?'<p class="src">'+v.source+'</p>':'')+'</div>';
  el.innerHTML='<details class="scene recit"'+(vus[cfg.id]?'':' open')+'><summary><span class="arc">'+cfg.arc+'</span><span class="lieu">'+cfg.lieu+'</span></summary><div class="sc">'+
    (cfg.nar?'<p class="nar">'+cfg.nar+'</p>':'')+(cfg.lignes||[]).map(l=>'<p class="rep">'+VN.voix(l[0])+'« '+l[1]+' »</p>').join('')+
    (cfg.lead?'<p class="lead">'+cfg.lead+'</p>':'')+
    (cfg.epreuve?'<div class="ep"><button class="btn go" data-ep>'+(ok[cfg.id]?'Rejouer l\'épreuve : ':'Relever l\'épreuve : ')+cfg.epreuve.bouton+(ok[cfg.id]?' (réussie ★)':'')+'</button><div data-zone></div><div class="fb" role="status" aria-live="polite"></div></div>':'')+
    (cfg.vignette?'<div data-vig>'+(ok[cfg.id]||!cfg.epreuve?vig(cfg.vignette):'')+'</div>':'')+'</div></details>';
  const d=el.querySelector('details');d.addEventListener('toggle',()=>{if(!d.open){const v=get('vn-vu',{});v[cfg.id]=1;put('vn-vu',v)}});
  const b=el.querySelector('[data-ep]');if(!b)return;
  b.addEventListener('click',()=>{const E=cfg.epreuve,z=el.querySelector('[data-zone]'),fb=el.querySelector('.ep .fb');b.style.display='none';fb.className='fb';
    z.innerHTML='<p>'+E.intro+'</p>'+(E.svg||'')+'<div data-st></div>';
    LABO.stepper(z.querySelector('[data-st]'),fb,E.steps,()=>{const o=get('vn-epreuves',{});o[cfg.id]=1;put('vn-epreuves',o);
      fb.className='fb ok';fb.innerHTML=E.fin+' <b>★ Épreuve réussie.</b>';if(cfg.vignette)el.querySelector('[data-vig]').innerHTML=vig(cfg.vignette)})})};
window.VN=VN;
})();
