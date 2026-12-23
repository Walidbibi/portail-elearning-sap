/* De ECC à S/4HANA (lot 5) : popup commune et affichage des schémas 0, 2 et 3.
   Chaque page porte <main id="ecc" data-schema="0|2|3|mes|act"></main> et son contenu dans
   <script type="application/json" id="ecc-data">. Textes d'interface : libellés « ecc » de shared/libelles.
   Dans les textes, **terme** devient un bouton qui ouvre le glossaire sur ce terme.
   Liens du JSON : chemins depuis la racine du site (un PDF passe par SAP_HREF, donc par le lecteur).
   À charger après libelles.js, documents.js, entete.js et glossaire.js. */
(function(){
const me=document.currentScript;
const BASE=new URL('..',me.src);
const D=JSON.parse(document.getElementById('ecc-data').textContent);
const root=document.getElementById('ecc');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// les termes en gras du dossier, puis les autres termes du glossaire (glossaire.js, une fois chargé)
const GL=h=>window.SAP_GL_LIER?window.SAP_GL_LIER(h):h;
const md=s=>GL(esc(s).replace(/\*\*(.+?)\*\*/g,(m,t)=>`<button type="button" class="gl-mot" data-gl-terme="${t}">${t}</button>`));
const href=u=>/^https?:/.test(u)?u:new URL((window.SAP_HREF||(x=>x))(u),BASE).href;
const LOS='<svg viewBox="0 0 10 10" aria-hidden="true" focusable="false"><rect x="2" y="2" width="6" height="6" transform="rotate(45 5 5)" fill="var(--jalon)"/></svg>';
const ARR='<svg viewBox="0 0 160 10" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M4 5H154M148 1L155 5L148 9"/></svg>';
let T=k=>k;

const rub=(cls,titre,html)=>`<div class="rub ${cls}"><h3>${esc(titre)}</h3><p>${html}</p></div>`;
const fil=t=>t?`<div class="fr"><div class="frl">${LOS}${esc(T('ecc.exemple'))}</div><p>${md(t)}</p></div>`:'';
// jauge d'effort : une fourchette (« Moyen à fort ») a un cadre en pointillés, comme dans les flux
const eff=(lbl,n)=>`<span class="eff${/ à | to /.test(lbl)?' plage':''}"><span class="bars" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=n?'f':''}"></i>`).join('')}</span>${esc(T('ecc.effort',{n:lbl}))}</span>`;
const plus=()=>D.plus&&D.plus.length?`<nav class="plus" aria-labelledby="plus-t"><h2 id="plus-t">${esc(T('ecc.plus'))}</h2><div class="pop-l">${D.plus.map(([l,u])=>`<a class="b" href="${href(u)}">${esc(l)}</a>`).join('')}</div>${D.plusNote?`<p class="plus-n">${esc(D.plusNote)}</p>`:''}</nav>`:'';
const lien=l=>l?` <a class="ln" href="${href(l[1])}">${esc(l[0])} →</a>`:'';

/* ---------- popup commune ----------
   ouvrir(liste, i, origine, rendu, nom) : rendu(élément, i, liste) rend {eb, titre, tags, corps} ;
   nom(élément) donne le libellé des boutons Précédent / Suivant. Échap ferme, le focus revient à l'origine. */
const dlg=document.createElement('dialog');dlg.className='pop';dlg.setAttribute('aria-labelledby','pop-t');
let P=null;
function popRender(){
  const it=P.liste[P.i],r=P.rendu(it,P.i,P.liste);
  dlg.innerHTML=`<div class="pop-h">${r.eb?`<div class="eb">${esc(r.eb)}</div>`:''}<h2 id="pop-t">${esc(r.titre)}</h2><div class="tags">${r.tags||''}</div><button type="button" class="pop-x" aria-label="${esc(T('ecc.fermer'))}">×</button></div>
  <div class="pop-b">${r.corps}</div>
  <div class="pop-f"><button type="button" class="b" data-pop="-1"${P.i===0?' disabled':''}>← ${esc(P.i>0?P.nom(P.liste[P.i-1]):T('ecc.precedent'))}</button><button type="button" class="b" data-pop="1"${P.i===P.liste.length-1?' disabled':''}>${esc(P.i<P.liste.length-1?P.nom(P.liste[P.i+1]):T('ecc.suivant'))} →</button><span class="cnt">${esc(T('ecc.surN',{i:P.i+1,n:P.liste.length}))}</span></div>`;
  if(P.apres)P.apres(it);
}
// opts facultatif : apres(élément) après chaque rendu, ferme() à la fermeture (mises en situation : adresse ?cas=)
function ouvrir(liste,i,origine,rendu,nom,opts){
  P=Object.assign({liste,i,origine,rendu,nom},opts);popRender();
  if(!dlg.open)dlg.showModal();
  dlg.querySelector('.pop-x').focus();
}
dlg.addEventListener('click',e=>{
  if(e.target===dlg){dlg.close();return;}
  if(e.target.closest('.pop-x')){dlg.close();return;}
  const b=e.target.closest('[data-pop]');
  if(b&&!b.disabled){P.i=Math.max(0,Math.min(P.liste.length-1,P.i+ +b.dataset.pop));popRender();
    const n=dlg.querySelector(`[data-pop="${b.dataset.pop}"]`);(n&&!n.disabled?n:dlg.querySelector('.pop-x')).focus();}
});
// le focus revient à l'élément cliqué, sauf si le glossaire vient de le prendre
dlg.addEventListener('close',()=>{if(P&&P.ferme)P.ferme();const gl=document.getElementById('gl');
  if(gl&&gl.contains(document.activeElement))return;
  if(P&&P.origine&&document.contains(P.origine))P.origine.focus();});

/* ---------- schéma 0 : ECC et S/4HANA en un coup d'œil ---------- */
function schema0(){
  const R=D.rangees,B=D.bandeau,tous=R.concat([B]);
  const mois=new Intl.DateTimeFormat(D.lang,{month:'short',year:'numeric'}).format(new Date());
  let h=`<div class="eb">${esc(D.eb)}</div><h1>${esc(D.titre)}</h1><p class="msg">${md(D.message)}</p><p class="aide0">${esc(T('ecc.s0.aide'))}</p>
  <div class="s0-head" aria-hidden="true"><div class="col"><b>${esc(D.colEcc[0])}</b><span>${esc(D.colEcc[1])}</span></div><div></div><div class="col s4"><b>${esc(D.colS4[0])}</b><span>${esc(D.colS4[1])}</span></div></div>
  <ol class="s0-rows">`;
  R.forEach((r,i)=>{h+=`<li><button type="button" class="s0-row" data-i="${i}" aria-label="${esc(T('ecc.s0.rangeeAria',{dim:r.dimension,ecc:r.ecc,s4:r.s4,qui:r.qui.join(', ')}))}">
    <span class="v ecc"><span class="lab">${esc(T('ecc.s0.labEcc'))}</span>${esc(r.ecc)}</span>
    <span class="dim"><span class="nm">${esc(r.dimension)}</span>${ARR}<span class="qui">${esc(T('ecc.quiVoit'))} : <b>${r.qui.map(esc).join(' · ')}</b></span></span>
    <span class="v s4"><span class="lab">${esc(T('ecc.s0.labS4'))}</span>${esc(r.s4)}</span><span class="ouv" aria-hidden="true">${esc(T('ecc.s0.detail'))} →</span></button></li>`;});
  h+=`</ol><section class="s0-band" aria-labelledby="band-t"><button type="button" class="bh" data-i="${R.length}"><h2 id="band-t">${esc(B.dimension)}</h2><span>${esc(B.sousTitre)} ${esc(T('ecc.quiVoit'))} : <b>${B.qui.map(esc).join(' · ')}</b>. ${esc(T('ecc.s0.cliquez'))}</span></button>
    <ol class="ech"><li class="now"><b>${esc(mois.charAt(0).toUpperCase()+mois.slice(1))}</b><span>${esc(T('ecc.aujourdhui'))}</span></li>${B.echeances.map(e=>`<li${e[2]?` class="${e[2]}"`:''}><b>${esc(e[0])}</b><span>${esc(e[1])}</span></li>`).join('')}</ol>
    <div class="chem"><span class="lbl">${esc(B.cheminsTitre)}</span>${B.chemins.map(c=>`<a class="b" href="${href(c[2])}">${esc(c[0])} <small>${esc(c[1])}</small></a>`).join('')}</div></section>
  ${plus()}<p class="dated">${esc(D.date)}</p>`;
  root.innerHTML=h;
  const rendu=(it,i)=>{const band=i===R.length;
    let tags=`<span class="tag"><i>${esc(T('ecc.quiVoit'))}</i>${it.qui.map(esc).join(' · ')}</span>`;
    if(!band)tags+=`<span class="tag"><i>ECC</i>${esc(it.ecc)}</span><span class="tag"><i>S/4HANA</i>${esc(it.s4)}</span>`;
    let corps=rub('ecc',T('ecc.enEcc'),md(it.enEcc))+rub('s4',T('ecc.enS4'),md(it.enS4))+rub('',T('ecc.concret'),md(it.concret));
    if(band)corps+=`<div class="pop-l">${B.chemins.map(c=>`<a class="b" href="${href(c[2])}">${esc(c[0])} · ${esc(c[1])}</a>`).join('')}</div>`;
    corps+=fil(it.exemple)+rub('dp',T('ecc.dp'),md(it.dp));
    return {eb:band?T('ecc.s0.bandeau'):T('ecc.s0.rangee',{i:i+1,n:R.length}),titre:band?B.titre:it.dimension,tags,corps};};
  root.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)ouvrir(tous,+b.dataset.i,b,rendu,x=>x.dimension);});
}

/* ---------- schéma 2 : l'entrepôt ----------
   Règles d'estompage dans le JSON de chaque option : "ecarte" et "etudier", listes de {si, pourquoi}.
   si : conditions séparées par « & », de la forme q1=oui, q2!=oui, ou « * » (au moins une réponse). */
function schema2(){
  const Q=D.questions,O=D.options,REP=Q.map(()=>null);
  const vrai=si=>si.split('&').every(c=>{c=c.trim();if(c==='*')return REP.some(Boolean);
    const m=c.match(/^q(\d)(!?=)(oui|non)$/);if(!m)return false;const v=REP[+m[1]-1];return m[2]==='='?v===m[3]:v!==m[3];});
  const etat=o=>({off:(o.ecarte||[]).filter(r=>vrai(r.si)).map(r=>r.pourquoi),fit:(o.etudier||[]).filter(r=>vrai(r.si)).map(r=>r.pourquoi)});
  const statut=o=>{const e=etat(o),any=REP.some(Boolean);
    if(e.off.length)return ['off',T('ecc.s2.ecartee'),e.off[0]];
    if(e.fit.length)return ['fit',T('ecc.s2.etudier'),e.fit[0]];
    return any?['',T('ecc.s2.nonTranchee'),T('ecc.s2.nonTrancheeTexte')]:['',T('ecc.s2.repondez'),T('ecc.s2.repondezTexte')];};
  const pos=s=>{const [y,m,d]=s.split('-').map(Number);const a=D.ligne.de,n=D.ligne.a-a;return ((y-a)+(m-1)/12+(d-1)/365)/n*100;};
  const auj=new Date(),iso=auj.toISOString().slice(0,10),dateFr=new Intl.DateTimeFormat(D.lang,{day:'2-digit',month:'2-digit',year:'numeric'}).format(auj);
  root.innerHTML=`<div class="eb">${esc(D.eb)}</div><h1>${esc(D.titre)}</h1><p class="lead">${md(D.intro)}</p>
  <ul class="qs" id="qs"></ul>
  <div class="qbar"><button type="button" class="b" id="raz">${esc(T('ecc.s2.effacer'))}</button><span>${esc(D.avertissement)} ${esc(T('ecc.s2.sansReponse'))}</span></div>
  <ul class="opts" id="opts"></ul><p class="sr" id="annonce" aria-live="polite"></p>
  <section class="tl" aria-labelledby="tl-t"><h2 id="tl-t">${esc(T('ecc.s2.ligne',{de:D.ligne.de,a:D.ligne.a}))}</h2><div class="tlw" id="tlw" aria-hidden="true"></div><ol class="tll" id="tll"></ol></section>
  <p class="dated">${esc(D.date)}</p>${plus()}`;
  // ligne de temps : une frise sur grand écran, une liste sur téléphone
  let w='<div class="axe"></div>';
  for(let y=D.ligne.de;y<=D.ligne.a;y++)w+=`<span class="yr" style="left:${pos(y+'-01-01')}%">${y}</span>`;
  D.ligne.evenements.forEach(e=>{const p=pos(e.date);const old=e.ancien?' old':'';
    w+=`<span class="pt${old}" style="left:${p}%"></span>`+(e.haut?`<span class="lk" style="left:${p}%;top:82px;height:18px"></span>`:`<span class="lk" style="left:${p}%;top:124px;height:8px"></span>`);
    w+=`<div class="ev ${e.haut?'up':'dn'}${old}" style="left:${Math.min(Math.max(p,9),91)}%"><b>${esc(e.libelle)}</b>${esc(e.texte)}</div>`;});
  const pn=pos(iso);
  if(pn>=0&&pn<=100)w+=`<span class="now" style="left:${pn}%"></span><span class="nowl" style="left:${pn}%">${esc(T('ecc.aujourdhui'))}</span>`;
  document.getElementById('tlw').innerHTML=w;
  const liste=D.ligne.evenements.map(e=>({...e})).concat([{date:iso,libelle:dateFr,texte:T('ecc.aujourdhui'),now:1}]).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
  document.getElementById('tll').innerHTML=liste.map(e=>`<li class="${e.now?'now':e.ancien?'old':''}"><b>${esc(e.libelle)}</b><span>${esc(e.texte)}</span></li>`).join('');
  function render(annoncer){
    document.getElementById('qs').innerHTML=Q.map((q,i)=>`<li><span class="q" id="q${i}"><b>${esc(q[0])}</b>${esc(q[1])}</span><span class="seg" role="group" aria-labelledby="q${i}"><button type="button" data-q="${i}" data-r="oui" aria-pressed="${REP[i]==='oui'}">${esc(T('ecc.s2.oui'))}</button><button type="button" data-q="${i}" data-r="non" aria-pressed="${REP[i]==='non'}">${esc(T('ecc.s2.non'))}</button></span></li>`).join('');
    document.getElementById('opts').innerHTML=O.map((o,i)=>{const [c,l,t]=statut(o);
      return `<li><button type="button" class="opt${o.k==='A'?' a':''}${c?' '+c:''}" data-o="${i}"><span class="ol">${esc(T('ecc.s2.option',{k:o.k}))}</span><b>${esc(o.t)}</b><span class="lim"><i>${esc(T('ecc.dateLimite'))}</i>${esc(o.lim)}</span>${eff(o.eff,o.n)}<span class="cas">${esc(o.cas)}</span><span class="st">${esc(l)}<span>${esc(t)}</span></span></button></li>`;}).join('');
    if(annoncer)document.getElementById('annonce').textContent=O.map(o=>T('ecc.s2.option',{k:o.k})+' : '+statut(o)[1]).join('. ')+'.';
  }
  const rendu=o=>{const e=etat(o);
    let tags=`<span class="tag"><i>${esc(T('ecc.dateLimite'))}</i>${esc(o.lim)}</span>${eff(o.eff,o.n)}`;
    if(e.off.length)tags+=`<span class="tag"><i>${esc(T('ecc.s2.vosReponses'))}</i>${esc(T('ecc.s2.ecartee'))}</span>`;
    // option écartée : la raison est redite dans la popup
    const pq=e.off.length?`<p class="pq"><b>${esc(T('ecc.s2.ecartee'))}.</b> ${esc(e.off[0])}</p>`:'';
    return {eb:T('ecc.s2.option',{k:o.k}),titre:o.t,tags,
      corps:pq+`<div class="duo">${rub('ecc',T('ecc.enEcc'),md(o.ecc))}${rub('s4',T('ecc.enS4'),md(o.s4))}</div>`+rub('',T('ecc.qui'),md(o.qui))+rub('dp',T('ecc.dp'),md(o.dp))};};
  root.addEventListener('click',e=>{
    const q=e.target.closest('[data-q]');
    if(q){const i=+q.dataset.q;REP[i]=REP[i]===q.dataset.r?null:q.dataset.r;render(true);root.querySelector(`[data-q="${i}"][data-r="${q.dataset.r}"]`).focus();return;}
    if(e.target.closest('#raz')){REP.fill(null);render(true);return;}
    const o=e.target.closest('[data-o]');if(o)ouvrir(O,+o.dataset.o,o,rendu,x=>T('ecc.s2.option',{k:x.k}));
  });
  render(false);
}

/* ---------- schéma 3 : disparaît, remplacé, devient obligatoire ---------- */
function schema3(){
  const C=D.cartes,S={dom:null,pre:false,vis:C};
  root.innerHTML=`<div class="eb">${esc(D.eb)}</div><h1>${esc(D.titre)}</h1><p class="lead">${md(D.intro)}</p>
  <div class="flt"><span class="lbl" id="dom-l">${esc(T('ecc.s3.domaine'))}</span>
    <span class="chips" id="dom" role="group" aria-labelledby="dom-l">${[['',T('ecc.s3.tous')]].concat(D.domaines.map(d=>[d,d])).map(([k,l])=>`<button type="button" class="chipb" data-d="${esc(k)}" aria-pressed="${k===''}">${esc(l)}</button>`).join('')}</span>
    <label class="chk"><input type="checkbox" id="pre"> ${esc(T('ecc.s3.prealables'))}</label>
    <span class="nb3" id="nb" aria-live="polite"></span></div>
  <div class="cols" id="cols"></div>
  <p class="pied3">${esc(T('ecc.s3.effortImpact'))}</p><p class="pied3">${md(D.pied)}</p>${plus()}`;
  function render(){
    S.vis=C.filter(c=>(!S.dom||c.dom.includes(S.dom)||c.dom.includes('*'))&&(!S.pre||c.pre));
    document.getElementById('nb').textContent=T(S.vis.length>1?'ecc.s3.compte':'ecc.s3.compteUn',{n:S.vis.length,total:C.length});
    document.getElementById('cols').innerHTML=D.colonnes.map(([k,l])=>{const cs=S.vis.filter(c=>c.c===k);
      return `<section class="col3 ${k}" aria-labelledby="col-${k}"><div class="colh"><h2 id="col-${k}">${esc(l)}</h2><span>${cs.length}</span></div>${cs.length?`<ul>${cs.map(c=>`<li><button type="button" class="c3" data-c="${c.n}"><b>${esc(c.t)}</b><span class="tags"><span class="tag">${esc(c.lbl)}</span>${eff(c.eff,c.e)}${c.pre?`<span class="prea">${esc(T('ecc.prealable'))}</span>`:''}</span></button></li>`).join('')}</ul>`:`<p class="vide">${esc(T('ecc.s3.vide'))}</p>`}</section>`;}).join('');
  }
  const rendu=c=>{const col=D.colonnes.find(x=>x[0]===c.c)[1];
    return {eb:T('ecc.s3.carte',{col,n:c.n}),titre:c.t,
      tags:`<span class="tag">${esc(c.lbl)}</span>${eff(c.eff,c.e)}${c.pre?`<span class="prea">${esc(T('ecc.prealable'))}</span>`:''}`,
      corps:`<div class="duo">${rub('ecc',T('ecc.enEcc'),md(c.ecc))}${rub('s4',T('ecc.enS4'),md(c.s4))}</div>`+rub('',T('ecc.qui'),md(c.qui))+rub('dp',T('ecc.dp'),md(c.dp)+lien(c.lien))};};
  root.addEventListener('click',e=>{
    const d=e.target.closest('[data-d]');
    if(d){S.dom=d.dataset.d||null;root.querySelectorAll('#dom button').forEach(x=>x.setAttribute('aria-pressed',x===d));render();return;}
    const c=e.target.closest('[data-c]');if(c){const i=S.vis.findIndex(x=>x.n===+c.dataset.c);ouvrir(S.vis,i,c,rendu,x=>x.t);}
  });
  root.addEventListener('change',e=>{if(e.target.id==='pre'){S.pre=e.target.checked;render();}});
  render();
}

/* ---------- Mises en situation (lot 9) ----------
   Cartes rangées par phase, filtre par phase, popup à réponse masquée, ?cas=N ouvre un cas.
   Les liens « Pour aller plus loin » sont des clés de documents.json (titre et fichier dans la langue de la page). */
async function schemaMes(){
  const M=window.SAP_DOCUMENTS?await window.SAP_DOCUMENTS.catch(()=>null):null;
  const C=D.cas,S={ph:null,vis:C};
  // une clé peut porter un paramètre : « brown?etape=s8 » ouvre la frise brownfield sur cette étape
  const doc=x=>{const [k,q]=x.split('?'),d=M&&M.doc(k);return d?`<a class="b" href="${href(d.fichier)}${q?'?'+esc(q):''}">${esc(d.titre)}</a>`:'';};
  const nb=p=>p?C.filter(c=>c.ph===p).length:C.length;
  const ph=[''].concat(D.phases.filter(nb));
  root.innerHTML=`<div class="eb">${esc(D.eb)}</div><h1>${esc(D.titre)}</h1><p class="lead">${md(D.intro)}</p>
  <div class="flt"><span class="lbl" id="ph-l">${esc(T('mes.phase'))}</span>
    <span class="chips" id="ph" role="group" aria-labelledby="ph-l">${ph.map(p=>`<button type="button" class="chipb" data-ph="${esc(p)}" aria-pressed="${p===''}">${esc(p||T('mes.toutes'))}<span aria-hidden="true">&nbsp;${nb(p)}</span></button>`).join('')}</span>
    <span class="nb3" id="nb" aria-live="polite"></span></div>
  <p class="aide">${esc(T('mes.aide'))}</p><p class="aide">${esc(T('mes.legende'))}</p><div id="grps"></div>
  ${D.plus&&D.plus.length?`<nav class="plus" aria-labelledby="plus-t"><h2 id="plus-t">${esc(T('ecc.plus'))}</h2><div class="pop-l">${D.plus.map(doc).join('')}</div></nav>`:''}`;
  const carte=c=>`<li><button type="button" class="c3 cas" data-cas="${c.n}" aria-label="${esc(c.titre)}"><b>${esc(c.court)}</b><span class="ctx">${esc(c.ctx)}</span><span class="ouv" aria-hidden="true">${esc(T('mes.ouvrir'))} →</span></button></li>`;
  function render(){
    S.vis=C.filter(c=>!S.ph||c.ph===S.ph);
    document.getElementById('nb').textContent=T(S.vis.length>1?'mes.compte':'mes.compteUn',{n:S.vis.length});
    document.getElementById('grps').innerHTML=D.phases.map(p=>{const l=S.vis.filter(c=>c.ph===p);if(!l.length)return '';
      return `<section class="grp" aria-labelledby="g-${p}"><div class="grp-h"><h2 id="g-${p}">${esc(p)}</h2><span>${esc(T(l.length>1?'mes.nbCas':'mes.nbCasUn',{n:l.length}))}</span></div><ul class="gcards">${l.map(carte).join('')}</ul></section>`;}).join('');
  }
  // un paragraphe par ligne du dossier (la position du cas 1 énumère ses options)
  const paras=s=>s.split('\n').map(x=>`<p>${md(x)}</p>`).join('');
  const rendu=c=>({eb:T('mes.eb'),titre:c.titre,
    tags:`<span class="tag">${esc(c.ph)}</span><span class="tag qui">${esc(c.qui)}</span><span class="tag">${esc(c.ctx.split(' · ')[0])} ${esc(T('mes.fictif'))}</span>`,
    corps:rub('',T('mes.leCas'),md(c.cas))
      +`<div class="rub qs3"><h3>${esc(c.qTitre)}</h3><ol>${c.q.map(q=>`<li>${md(q)}</li>`).join('')}</ol></div>`
      +`<div class="inv"><p>${esc(T('mes.invite'))}</p><button type="button" class="b rev" data-rev aria-expanded="false" aria-controls="rep">${esc(T('mes.voir'))}</button></div>`
      +`<div class="rep" id="rep" hidden><h3 tabindex="-1" id="rep-t">${esc(T('mes.reponse'))}</h3>`
      +`<ol class="tps">${c.rep.map(([t,x],k)=>`<li><span class="n" aria-hidden="true">${k+1}</span><div><h4>${esc(t)}</h4><blockquote>${paras(x)}</blockquote></div></li>`).join('')}</ol>`
      +`<div class="duo"><div class="rub dec"><h3>${esc(T('mes.decide'))}</h3><p>${md(c.decide)}</p></div><div class="rub jam"><h3>${esc(T('mes.jamais'))}</h3><p>${md(c.jamais)}</p></div></div>`
      +`<div class="ret"><h3>${esc(T('mes.retenir'))}</h3>${c.cle?`<p class="cle">${md(c.cle)}</p>`:''}<ul>${c.retenir.map(([k,l,x])=>`<li><span class="st ${esc(k)}">${esc(l)}</span><span>${md(x)}</span></li>`).join('')}</ul></div>`
      +`<div class="exam"><h3>${esc(T('mes.examen'))}</h3><p>${md(c.examen)}</p></div></div>`
      +`<div class="plus"><h3>${esc(T('ecc.plus'))}</h3><div class="pop-l">${c.plus.map(doc).join('')}${c.renvoi&&C.some(x=>x.n===c.renvoi)?`<a class="b" href="?cas=${c.renvoi}" data-renvoi="${c.renvoi}">${esc(T('mes.renvoi',{titre:C.find(x=>x.n===c.renvoi).titre}))}</a>`:''}</div></div>`});
  // l'adresse suit le cas ouvert, pour copier le lien d'un cas
  const adresse=n=>{const u=new URL(location.href);if(n)u.searchParams.set('cas',n);else u.searchParams.delete('cas');history.replaceState(null,'',u);};
  const opts={apres:c=>adresse(c.n),ferme:()=>adresse(null)};
  function ouvrirCas(n,origine){
    if(!S.vis.some(c=>c.n===n)){S.ph=null;root.querySelectorAll('#ph button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.ph===''));render();}
    const i=S.vis.findIndex(c=>c.n===n);if(i<0)return;
    ouvrir(S.vis,i,origine||root.querySelector(`[data-cas="${n}"]`),rendu,x=>x.court,opts);
  }
  root.addEventListener('click',e=>{
    const p=e.target.closest('[data-ph]');
    if(p){S.ph=p.dataset.ph||null;root.querySelectorAll('#ph button').forEach(x=>x.setAttribute('aria-pressed',x===p));render();return;}
    const c=e.target.closest('[data-cas]');if(c)ouvrirCas(+c.dataset.cas,c);
  });
  dlg.addEventListener('click',e=>{
    const r=e.target.closest('[data-renvoi]');
    if(r){e.preventDefault();ouvrirCas(+r.dataset.renvoi);return;}
    const b=e.target.closest('[data-rev]');if(!b)return;
    const z=dlg.querySelector('#rep'),ouvre=z.hidden;z.hidden=!ouvre;
    b.setAttribute('aria-expanded',ouvre);b.textContent=T(ouvre?'mes.masquer':'mes.voir');
    if(ouvre)dlg.querySelector('#rep-t').focus();
  });
  render();
  const n=+new URLSearchParams(location.search).get('cas');
  if(n&&C.some(c=>c.n===n))ouvrirCas(n);
}

/* ---------- SAP Activate en schémas ----------
   Sept chapitres de cartes. Le détail s'affiche dans un panneau à droite si la page a au moins 1 000 px utiles
   (activate.css), sinon dans la popup commune. Adresse : ?ch=2&carte=c2explore ; la carte l'emporte sur le chapitre.
   Une carte : [id, titre, sous-titre, corps HTML, piège d'examen, pages du livre, numéro de mise en situation]. */
async function schemaAct(){
  const M=window.SAP_DOCUMENTS?await window.SAP_DOCUMENTS.catch(()=>null):null;
  const livre=M&&M.doc('act'),mes=M&&M.doc('mes');
  const CH=D.chapitres,de=c=>c.blocks.flatMap(b=>b.groups?b.groups.flatMap(g=>g[1]):b.items);
  const L=CH.map(de),aGate=c=>c.blocks.some(b=>b.gates);
  const S={ch:0,carte:null};
  root.innerHTML=`<h1>${esc(D.titre)}</h1><p class="lead">${esc(D.intro)} <span class="indep">${esc(D.independant)}</span></p>
  <nav class="chn" aria-label="${esc(T('act.chapitres'))}"></nav>
  <div class="chs"><label for="chs">${esc(T('act.chapitre'))}</label><select id="chs">${CH.map((c,i)=>`<option value="${i}">${i+1}. ${esc(c.nom)}</option>`).join('')}</select></div>
  <div class="lay"><div class="sch"></div><section class="pan" aria-label="${esc(T('act.detail'))}"><div class="hd" aria-live="polite"></div><div class="bd" tabindex="0" role="group" aria-label="${esc(T('act.texte'))}"></div><div class="ft"><button type="button" class="b" data-pas="-1">← ${esc(T('ecc.precedent'))}</button><span class="cnt"></span><button type="button" class="b" data-pas="1">${esc(T('ecc.suivant'))} →</button></div></section></div>`;
  const $=q=>root.querySelector(q),pan=$('.pan');
  const large=()=>getComputedStyle(pan).display!=='none';
  const url=(ch,k)=>{const u=new URL(location.href);u.searchParams.set('ch',ch+1);if(k)u.searchParams.set('carte',k);else u.searchParams.delete('carte');return u.search;};

  /* dessin d'un chapitre */
  const bouton=(c,b)=>`<button type="button" class="k${b.hot===c[0]?' hot':''}" data-k="${c[0]}"><b>${esc(c[1])}</b>${c[2]?`<span>${esc(c[2])}</span>`:''}</button>`;
  function bloc(b){
    let h;const li=c=>`<li>${bouton(c,b)}</li>`;
    if(b.kind==='groups')h=b.groups.map(g=>`<div class="fam"><h4>${esc(g[0])}</h4><ul class="g">${g[1].map(li).join('')}</ul></div>`).join('');
    else if(b.kind==='stack'){const n=b.niv||b.items.map((_,i)=>i); // niv : marche de chaque carte (deux cartes peuvent partager la même)
      h=`<ul class="g stack${b.indent?' esc':''}">${b.items.map((c,i)=>`<li${i&&n[i]===n[i-1]?' class="pair"':''} style="--d:${b.indent?n[i]:0}">${bouton(c,b)}</li>`).join('')}</ul>`;}
    else h=`<ul class="g ${b.kind}${b.gates?' gates':''}" style="--n:${b.kind==='row'?b.cols:b.items.length%4?3:4}">${b.items.map(li).join('')}</ul>`;
    return `<section class="bl"><div class="bl-h"><h3>${esc(b.h)}</h3>${b.gates?`<button type="button" class="b lgq" data-k="${D.gate[0]}"><i class="dia" aria-hidden="true"></i>${esc(D.gate[1])}</button>`:''}</div>${b.lead?`<p class="ld">${esc(b.lead)}</p>`:''}<div class="gr">${h}</div></section>`;
  }
  const lienCh=(i,t)=>CH[i]?`<a class="b" href="${url(i)}" data-ch="${i}">${t}</a>`:'<span></span>';
  function chapitre(){
    const c=CH[S.ch],i=S.ch;
    $('.chn').innerHTML=CH.map((x,n)=>`<a href="${url(n)}" data-ch="${n}"${n===i?' aria-current="page"':''}><i>${n+1}</i>${esc(x.nom)}</a>`).join('');
    $('.chs select').value=i;
    $('.sch').innerHTML=`<h2>${esc(c.title)}</h2><p class="int">${esc(c.intro)}</p>${c.blocks.map(bloc).join('')}<nav class="chf" aria-label="${esc(T('act.suite'))}">${lienCh(i-1,`← ${i}. ${esc((CH[i-1]||{}).nom||'')}`)}${lienCh(i+1,`${i+2}. ${esc((CH[i+1]||{}).nom||'')} →`)}</nav>`;
  }

  /* contenu d'une carte, le même dans le panneau et dans la popup */
  function corps(c){
    // « p. 41 · FR p. 45-46 » : le livre anglais est plus court, la suite est dans le livre français
    const [ici,enFr]=c[5].startsWith('FR ')?['',c[5].slice(3)]:c[5].split(' · FR ');
    const liens=(l,f)=>f?l.replace('p. ','').split(', ').map(p=>`<a href="${href(f)}&page=${parseInt(p,10)}">p. ${esc(p)}</a>`).join(''):esc(l);
    const fr=M&&M.documents.act&&M.documents.act.fichier;
    const pages=(ici?`<div><span>${esc(T('act.livre'))}</span>${liens(ici,livre&&livre.fichier)}</div>`:'')+(enFr?`<div><span>${esc(T('act.livreFr'))}</span>${liens(enFr,fr)}</div>`:'');
    const cas=c[6]&&mes?`<div><a href="${href(mes.fichier)}?cas=${c[6]}">${esc(T('mes.renvoi',{titre:D.mes[c[6]]}))}</a></div>`:'';
    return `<div class="corps">${GL(c[3].replace(/&(?!\w+;)/g,'&amp;'))}</div><div class="piege"><h3>${esc(T('act.piege'))}</h3><p>${GL(esc(c[4]))}</p></div><div class="src">${pages}${cas}</div>`;
  }
  // le Q-Gate n'est pas une carte du chapitre : il s'ouvre seul
  const liste=k=>k===D.gate[0]?[D.gate]:L[S.ch];
  const marquer=k=>{root.querySelectorAll('.k[aria-current],.lgq[aria-current]').forEach(x=>x.removeAttribute('aria-current'));
    const b=k&&root.querySelector(`.sch [data-k="${k}"]`);if(b)b.setAttribute('aria-current','true');return b;};
  const suivre=k=>{S.carte=k;history.replaceState(null,'',url(S.ch,k));};
  const rendu=c=>({eb:'',titre:c[1],tags:c[2]?`<span class="sou">${esc(c[2])}</span>`:'',corps:corps(c)});
  // adresse : la carte est choisie par le lecteur, elle entre dans l'adresse
  function montrer(k,adresse){
    const l=liste(k),i=l.findIndex(c=>c[0]===k),c=l[i];
    if(large()){
      const b=marquer(k);
      $('.hd').innerHTML=`<h2>${esc(c[1])}</h2>${c[2]?`<p>${esc(c[2])}</p>`:''}`;
      $('.bd').innerHTML=corps(c);$('.bd').scrollTop=0;
      $('.pan .cnt').textContent=l.length>1?`${i+1} / ${l.length}`:'';
      root.querySelectorAll('[data-pas]').forEach(x=>{x.disabled=!l[i+ +x.dataset.pas];});
      S.vue=k;if(adresse){suivre(k);if(b)b.scrollIntoView({block:'nearest'});}
      return;
    }
    ouvrir(l,i,null,rendu,x=>x[1],{
      apres:x=>{P.origine=marquer(x[0]);suivre(x[0]);},
      // la popup se ferme aussi quand le panneau prend le relais : la carte reste alors choisie
      ferme:()=>{if(dlg.open||large())return;marquer(null);suivre(null);}});
  }
  function defaut(){const b=CH[S.ch].blocks[0];return b.hot||L[S.ch][0][0];}
  function lire(){
    const q=new URLSearchParams(location.search),k=q.get('carte');
    const parCarte=L.findIndex(l=>l.some(c=>c[0]===k)),n=(parseInt(q.get('ch'),10)||1)-1;
    S.ch=parCarte>=0?parCarte:CH[n]?n:0;
    S.carte=parCarte>=0||(k===D.gate[0]&&aGate(CH[S.ch]))?k:null;
  }
  function tout(){
    if(dlg.open)dlg.close();
    chapitre();hauteur();
    if(S.carte)montrer(S.carte,true);else if(large())montrer(defaut(),false);
  }
  function aller(n){
    S.ch=n;S.carte=null;history.pushState(null,'',url(n));tout();window.scrollTo(0,0);
    const f=$('.chn a[aria-current]');if(f&&f.offsetParent)f.focus({preventScroll:true});
  }
  // le bas du panneau reste visible, et au-dessus du bouton « Glossaire » quand le glossaire est masqué
  function hauteur(){
    if(!large())return;
    const haut=Math.max(16,$('.lay').getBoundingClientRect().top);
    pan.style.setProperty('--pan-h',Math.max(280,innerHeight-haut-(document.body.classList.contains('gl-pinned')?16:76))+'px');
  }
  root.addEventListener('click',e=>{
    const n=e.target.closest('[data-ch]');
    if(n){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();aller(+n.dataset.ch);return;}
    const k=e.target.closest('[data-k]');if(k){montrer(k.dataset.k,true);return;}
    const p=e.target.closest('[data-pas]');
    if(p&&!p.disabled){const l=liste(S.vue),c=l[l.findIndex(x=>x[0]===S.vue)+ +p.dataset.pas];if(c)montrer(c[0],true);
      if(p.disabled)root.querySelector(`[data-pas="${-p.dataset.pas}"]`).focus();}
  });
  $('.chs select').addEventListener('change',e=>aller(+e.target.value));
  window.addEventListener('popstate',()=>{lire();tout();});
  window.addEventListener('scroll',hauteur,{passive:true});window.addEventListener('resize',hauteur);
  lire();tout();
  // la largeur utile change (fenêtre, glossaire masqué) : le détail passe du panneau à la popup, ou l'inverse
  let avant=large();
  new ResizeObserver(()=>{hauteur();const l=large();if(l===avant)return;avant=l;
    if(l){const k=S.carte;if(dlg.open)dlg.close();montrer(k||defaut(),!!k);}else{marquer(null);suivre(null);}
  }).observe(root);
  // le glossaire arrive après la page : il prend sa place à droite et donne les liens des termes
  document.addEventListener('sap-glossaire-pret',()=>{
    avant=large();hauteur();
    if(dlg.open&&!avant){popRender();dlg.querySelector('.pop-x').focus();return;}
    if(avant)montrer(S.carte||defaut(),!!S.carte);else{marquer(null);if(S.carte)montrer(S.carte,true);}
  });
}

(window.SAP_LIBELLES||Promise.resolve(k=>k)).then(t=>{
  T=t;document.body.appendChild(dlg);
  ({0:schema0,2:schema2,3:schema3,mes:schemaMes,act:schemaAct})[root.dataset.schema]();
});
})();
