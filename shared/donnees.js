/* Lot 7 « Données » : les trois familles de données, la structure organisationnelle, les données de base.
   Chaque page porte <main id="ecc" class="don" data-page="familles|organisation|base"></main> et son contenu dans
   <script type="application/json" id="donnees-data">. Textes d'interface : libellés « donnees » de shared/libelles.
   Repris de maquettes/donnees.html (validée par Walid le 01/12/2026). Popup : même gabarit que shared/ecc.js.
   Dans les textes, **terme** devient un bouton qui ouvre le glossaire sur ce terme.
   Liens du JSON : chemins depuis la racine du site.
   À charger après libelles.js, documents.js, entete.js et glossaire.js. */
(function(){
const me=document.currentScript;
const BASE=new URL('..',me.src);
const D=JSON.parse(document.getElementById('donnees-data').textContent);
const root=document.getElementById('ecc');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const GL=h=>window.SAP_GL_LIER?window.SAP_GL_LIER(h):h;
const gras=s=>esc(s).replace(/\*\*(.+?)\*\*/g,(m,t)=>`<button type="button" class="gl-mot" data-gl-terme="${t}">${t}</button>`);
const md=s=>GL(gras(s));
const plain=s=>String(s).replace(/\*\*/g,'');
const prem=s=>s.split('. ')[0].replace(/\.$/,'')+'.';
const href=u=>/^https?:/.test(u)?u:new URL(u,BASE).href;
const LOS='<svg viewBox="0 0 10 10" aria-hidden="true" focusable="false"><rect x="2" y="2" width="6" height="6" transform="rotate(45 5 5)" fill="var(--jalon)"/></svg>';
let T=k=>k;

const rub=(cls,t,h)=>`<div class="rub ${cls}"><h3>${esc(t)}</h3><p>${h}</p></div>`;
const rubL=(cls,t,items,ol)=>`<div class="rub ${cls}"><h3>${esc(t)}</h3><${ol?'ol':'ul'}>${items.map(i=>`<li>${i}</li>`).join('')}</${ol?'ol':'ul'}></div>`;
const fil=(t,lbl)=>`<div class="fr"><div class="frl">${LOS}${esc(lbl||T('donnees.exemple'))}</div><p>${md(t)}</p></div>`;
const lien=l=>l?` <a class="ln" href="${href(l[1])}">${esc(l[0])} →</a>`:'';
const plus=()=>D.plus&&D.plus.length?`<nav class="plus" aria-labelledby="plus-t"><h2 id="plus-t">${esc(T('donnees.plus'))}</h2><div class="pop-l">${D.plus.map(([l,u])=>`<a class="b" href="${href(u)}">${esc(l)}</a>`).join('')}</div></nav>`:'';
const NIV={faible:1,moyen:2,fort:3};
const nomI=k=>({faible:T('donnees.impact_faible'),moyen:T('donnees.impact_moyen'),fort:T('donnees.impact_fort')})[k];
const ipLbl=x=>x.de?T('donnees.plage',{de:nomI(x.de),a:nomI(x.impact).toLowerCase()}):nomI(x.impact);
const ip=(x,prec)=>`<span class="ip ${x.impact}${x.de?' plage':''}"><span class="bars" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=NIV[x.impact]?'f':''}"></i>`).join('')}</span>${esc(T('donnees.impact',{n:ipLbl(x)}))}${prec&&x.precision?' · '+esc(x.precision):''}</span>`;
const AV=()=>`<span class="tag av">${esc(T('donnees.aVerifier'))}</span>`;
const ternLbl=()=>T('donnees.exempleTernova');
const maj=x=>x.charAt(0).toUpperCase()+x.slice(1);

/* ---------- popup commune (comme shared/ecc.js) ---------- */
const dlg=document.createElement('dialog');dlg.className='pop';dlg.setAttribute('aria-labelledby','pop-t');
let P=null;
function popRender(){
  const r=P.rendu(P.liste[P.i],P.i,P.liste);
  dlg.className='pop'+(P.sm?' sm':'');
  dlg.innerHTML=`<div class="pop-h"><div class="eb">${esc(r.eb)}</div><h2 id="pop-t">${esc(r.titre)}</h2><div class="tags">${r.tags||''}</div><button type="button" class="pop-x" aria-label="${esc(T('donnees.fermer'))}">×</button></div>
  <div class="pop-b">${r.corps}</div>
  ${P.liste.length>1?`<div class="pop-f"><button type="button" class="b" data-pop="-1"${P.i===0?' disabled':''}>← ${esc(P.i>0?P.nom(P.liste[P.i-1]):T('donnees.precedent'))}</button><button type="button" class="b" data-pop="1"${P.i===P.liste.length-1?' disabled':''}>${esc(P.i<P.liste.length-1?P.nom(P.liste[P.i+1]):T('donnees.suivant'))} →</button><span class="cnt">${esc(T('donnees.surN',{i:P.i+1,n:P.liste.length}))}</span></div>`:''}`;
}
function ouvrir(liste,i,origine,rendu,nom,sm){P={liste,i,origine,rendu,nom,sm};popRender();if(!dlg.open)dlg.showModal();dlg.querySelector('.pop-x').focus();}
dlg.addEventListener('click',e=>{
  if(e.target===dlg||e.target.closest('.pop-x')){dlg.close();return;}
  const b=e.target.closest('[data-pop]');
  if(b&&!b.disabled){P.i=Math.max(0,Math.min(P.liste.length-1,P.i+ +b.dataset.pop));popRender();
    const n=dlg.querySelector(`[data-pop="${b.dataset.pop}"]`);(n&&!n.disabled?n:dlg.querySelector('.pop-x')).focus();}
});
dlg.addEventListener('close',()=>{const gl=document.getElementById('gl');
  if(gl&&gl.contains(document.activeElement))return;
  if(P&&P.origine&&document.contains(P.origine))P.origine.focus();});

/* ---------- page 1 : les trois familles ---------- */
function familles(){
  const FAM=D.familles,CH=D.champs,POD=D.commande,ANA=D.anatomie,ORDRE=D.ordre;
  const famTag=k=>{const f=FAM.find(x=>x.id===k);return `<span class="tag f-${k}"><span class="dot${k==='param'?' p':''}" aria-hidden="true"></span>${esc(f.nom)}</span>`;};
  const reprise=f=>plain(f.reprise.split('. ').slice(0,2).join('. ')).replace(/\.?$/,'.');
  const etg=(f,i)=>{const ex=f.exemples[f.ex];return `<li><button type="button" class="etg f-${f.id}" data-fam="${i}" aria-label="${esc(T('donnees.f.etageAria',{i:i+1,nom:f.nom,court:f.nomCourt.toLowerCase(),reprise:plain(f.reprise.split('. ')[0])}))}">
    <span class="etg-n" aria-hidden="true">${i+1}</span>
    <span class="etg-c"><span class="eb2">${esc(T('donnees.f.etage',{i:i+1}))} · ${esc(f.nomCourt)}</span><b>${esc(f.nom)}</b><span class="etg-q">${esc(plain(f.quoi.split('. ')[0]))}.</span>
      <span class="kv"><span class="k">${esc(T('donnees.f.reprise'))}</span><span>${esc(reprise(f))}</span><span class="k">${esc(T('donnees.f.rythme'))}</span><span>${esc(f.frequence.split('. ')[0])}.</span></span></span>
    <span class="etg-v"><b>${esc(ex)}</b>${esc(prem(f.vanne))}</span>
    <span class="ouv" aria-hidden="true">${esc(T('donnees.detail'))} →</span></button></li>`;};
  const pa=FAM[3];
  const nb=k=>Object.values(CH).filter(c=>c[2]===k).length;
  const ch=k=>{const c=CH[k],f=FAM.find(x=>x.id===c[2]);return `<li><button type="button" class="chp f-${c[2]}" data-ch="${k}" aria-label="${esc(T('donnees.f.champAria',{c:c[0],v:c[1],f:f.nom}))}"><span class="cl">${esc(c[0])}</span><span class="cv">${esc(c[1])}</span><span class="cf"><span class="dot${c[2]==='param'?' p':''}" aria-hidden="true"></span>${esc(f.nomCourt)}</span></button></li>`;};
  root.innerHTML=`<div class="eb">${esc(D.eb)}</div><h1>${esc(D.titre)}</h1>
  <p class="lead">${md(D.intro)}</p>
  ${fil(D.fil)}
  <div class="fam">
    <div><div class="colh"><span>${esc(T('donnees.f.lecture'))}</span><span class="fr"><span class="frl">${LOS}${esc(T('donnees.f.vanneEtages'))}</span></span></div>
      <ol class="pile">${FAM.slice(0,3).map(etg).join('')}</ol></div>
    <div><div class="colh"><span>${esc(T('donnees.f.aPartTitre'))}</span></div>
      <button type="button" class="param f-param" data-fam="3" aria-label="${esc(T('donnees.f.paramAria',{nom:pa.nom}))}">
        <span class="eb2">${esc(T('donnees.f.aPart'))} · ${esc(pa.nomCourt)}</span><b>${esc(pa.nom)}</b>
        <span class="etg-q">${esc(pa.quoi.split('. ')[0])}.</span>
        <span class="kv"><span class="k">${esc(T('donnees.f.reprise'))}</span><span>${esc(reprise(pa))}</span><span class="k">${esc(T('donnees.f.rythme'))}</span><span>${esc(pa.frequence.split('. ')[0])}.</span></span>
        <span class="ouv" aria-hidden="true">${esc(T('donnees.detail'))} →</span></button></div>
  </div>
  <div class="sous"><button type="button" class="b" data-ordre="1">${esc(ORDRE.titre)}</button><span>${esc(T('donnees.f.ordreAide'))}</span></div>
  <section class="ana" aria-labelledby="ana-t"><h2 class="h" id="ana-t">${esc(ANA.titre)}</h2>
    <p class="lead">${esc(ANA.intro)}</p>
    <div class="leg2" role="list" aria-label="${esc(T('donnees.f.legende'))}">${FAM.map(f=>`<span role="listitem" class="f-${f.id}"><span class="dot${f.id==='param'?' p':''}" aria-hidden="true"></span>${esc(f.nomCourt)} · ${esc(T(nb(f.id)>1?'donnees.f.champs':'donnees.f.champ',{n:nb(f.id)}))}</span>`).join('')}</div>
    <div class="pod"><div class="pod-h"><span class="fr"><span class="frl">${LOS}${esc(T('donnees.exemple'))}</span></span><b>${esc(ANA.document)}</b><span class="tag">${esc(T('donnees.fictif'))}</span></div>
      <div class="pod-g">${POD.map(([t,ks])=>`<h3>${esc(t)}</h3><ul class="champs">${ks.map(ch).join('')}</ul>`).join('')}</div></div>
    <p class="concl">${esc(ANA.conclusion)}</p>
  </section>${plus()}`;
  const famRendu=(f,i)=>({eb:f.id==='param'?T('donnees.f.aPart')+' · '+f.nomCourt:T('donnees.f.etageSur',{i:i+1})+' · '+f.nomCourt,titre:f.nom,
    tags:famTag(f.id)+`<span class="tag"><i>${esc(T('donnees.f.rythme'))}</i>${esc(f.frequence.split('. ')[0])}</span>`,
    corps:`<p class="img">${esc(f.image)}</p>`+rub('',T('donnees.f.quoi'),md(f.quoi))+rub('',T('donnees.f.qui'),md(f.qui))+`<div class="duo">${rub('',T('donnees.f.migration'),md(f.reprise))+rub('',T('donnees.f.rythme'),md(f.frequence))}</div>`+rub('casse',T('donnees.f.risque'),md(f.risque))+rubL('',T('donnees.f.exemples'),f.exemples.map(esc))+fil(f.vanne)+rub('dp',T('donnees.dp'),md(f.dp)+lien(f.lien))});
  const ks=POD.flatMap(p=>p[1]);
  const champRendu=k=>{const c=CH[k];return {eb:T('donnees.f.champSur',{i:ks.indexOf(k)+1,n:ks.length}),titre:c[0],tags:famTag(c[2])+`<span class="tag"><i>${esc(T('donnees.f.valeur'))}</i>${esc(c[1])}</span>`,
    corps:rub('',T('donnees.f.vient'),md(c[3]))+rub('casse',T('donnees.f.faux'),md(c[4]))};};
  const ordreRendu=()=>({eb:T('donnees.f.lesTrois'),titre:ORDRE.titre,tags:'',corps:`<p style="margin:0">${md(ORDRE.texte)}</p>`+rubL('',T('donnees.f.etapes'),ORDRE.etapes.map(md),1)});
  root.addEventListener('click',e=>{
    const t=e.target.closest('[data-fam],[data-ch],[data-ordre]');if(!t)return;const d=t.dataset;
    if(d.fam)return ouvrir(FAM,+d.fam,t,famRendu,x=>x.nom);
    if(d.ch)return ouvrir(ks,ks.indexOf(d.ch),t,champRendu,k=>CH[k][0],1);
    if(d.ordre)return ouvrir([0],0,t,ordreRendu,()=>'',1);
  });
}

/* ---------- page 2 : la structure organisationnelle ---------- */
function organisation(){
  const NV=D.niveaux,L=D.liens,DEPTH=D.profondeur,S={vue:'logistique',tern:false,ouverts:new Set()};
  const vueLettre=()=>S.vue==='finance'?'f':'l';
  const vueNom=()=>T(S.vue==='finance'?'donnees.o.vueNomFin':'donnees.o.vueNomLog');
  const dansVue=id=>NV[id].v.includes(vueLettre());
  const tous=()=>Object.keys(NV).sort((a,b)=>NV[a].o-NV[b].o);
  const niveauxVue=()=>tous().filter(dansVue);
  const liensVue=()=>L.map((l,i)=>[l,i]).filter(([l])=>l[4].includes(vueLettre()));
  // dans les cases : le nom entre « » s'il y en a un (pages anglaises : le nom français), sinon le nom SAP
  const sapC=x=>(String(x).match(/«\s*(.+?)\s*»/)||[])[1]||x;
  const nomId=id=>id==='canal+secteur'?T('donnees.o.canalSecteur'):NV[id].nom;
  const nb=(id,cls='')=>{const n=NV[id],t=S.tern;
    return `<button type="button" class="nb${cls}" data-nv="${id}" aria-label="${esc(n.nom+', '+n.dans+(t?', '+n.code+' '+n.nomEx:'')+'. '+T('donnees.ouvrirDetail'))}"><b>${esc(n.nom)}</b><span class="sap">${esc(sapC(n.sap))}</span>${t?`<span class="cd">${esc(n.code)}</span>${n.vanne?'<span class="ls" aria-hidden="true"></span>':''}`:''}<span class="vv">${esc(t?n.nomEx:n.vv)}</span></button>`;};
  const leaf=id=>nb(id,' leaf');
  const lk=i=>{const l=L[i];return `<button type="button" class="lkb" data-lk="${i}" aria-label="${esc(T('donnees.o.lienAria',{a:nomId(l[0]),b:nomId(l[1]),c:l[2],t:l[3]}))}"><span>${esc(l[2])}</span></button>`;};
  const up=(i,id)=>`<div class="upc">${lk(i)}${leaf(id)}</div>`;
  const F=D.fantomes;
  const dessin=()=>{const fin=S.vue==='finance',t=S.tern?1:0;
    return `<div class="org-d" role="group" aria-label="${esc(T('donnees.o.schemaAria',{v:vueNom()}))}">
    <div class="bx nv0"><div class="bxh">${nb('mandant')}${fin?`${lk(12)}<div style="flex:0 1 300px">${leaf('perimetre')}</div>`:''}</div>
     <div class="bx nv1"><div class="bxh">${nb('societe')}${lk(0)}</div>
      <div class="sg">
       <div class="l">${leaf(fin?'centreCouts':'orgAchats')}</div>
       <div class="cn cl">${fin?lk(11):lk(4)+lk(5)}</div>
       <div class="m"><div class="bx nv2 div"><div class="bxh">${nb('division')}${lk(1)}</div>${fin?'':`<div class="mags">${lk(3)}${leaf('magasin')}<div class="ghost" aria-hidden="true">${esc(F.magasin[t])}</div></div>`}</div><div class="ghost gd" aria-hidden="true">${esc(F.division[t])}</div></div>
       <div class="cn cr">${fin?lk(13):lk(6)+lk(8)}</div>
       <div class="r">${fin?leaf('centreProfit'):`<div class="bx nv2"><div class="bxh">${nb('orgCommerciale')}</div><div class="cs">${lk(7)}${leaf('canal')}${leaf('secteur')}</div></div>`}</div>
       <div class="bt">${fin?up(2,'valorisation'):up(9,'pointExpedition')+up(10,'entrepot')}</div>
      </div></div></div></div>`;};
  const liste=()=>`<ol class="olist" aria-label="${esc(T('donnees.o.niveauxAria',{v:vueNom()}))}">${niveauxVue().map(id=>{const n=NV[id],o=S.ouverts.has(id),d=DEPTH[id];
    const rel=liensVue().filter(([l])=>l[0]===id||l[1]===id||(l[1]==='canal+secteur'&&(id==='canal'||id==='secteur'))).map(([l])=>{const autre=l[0]===id?l[1]:l[0];return `${nomId(autre)} (${l[2]})`;});
    return `<li><button type="button" class="orow" style="--d:${d}" data-ol="${id}" aria-expanded="${o}" aria-controls="op-${id}"><span class="nm"><b>${esc(n.nom)}</b><span class="sap">${esc(sapC(n.sap))}</span>${S.tern?`<span class="cd">${esc(n.code)}</span>`:''}<span class="dans">${esc(n.dans.charAt(0).toUpperCase()+n.dans.slice(1))}</span></span><span class="ch" aria-hidden="true">›</span></button>
    ${o?`<div class="opan" id="op-${id}" style="--d:${d}"><p>${esc(S.tern?n.ex:n.vv)}</p><p class="rel"><b>${esc(T('donnees.o.relie'))}</b>${esc(rel.join(' · '))}</p><div><button type="button" class="b" data-nv="${id}">${esc(T('donnees.o.ouvrirNiveau'))}</button></div></div>`:''}</li>`;}).join('')}</ol>`;
  function render(focus){
    const R=D.rollout;
    root.innerHTML=`<div class="eb">${esc(D.eb)}</div><h1>${esc(D.titre)}</h1>
    <p class="lead">${md(D.intro)}</p>
    <div class="otb"><span class="seg" role="group" aria-label="${esc(T('donnees.o.vue'))}"><button type="button" data-vue="logistique" aria-pressed="${S.vue==='logistique'}">${esc(T('donnees.o.vueLog'))}</button><button type="button" data-vue="finance" aria-pressed="${S.vue==='finance'}">${esc(T('donnees.o.vueFin'))}</button></span>
      <button type="button" class="b tog" data-tern="1" aria-pressed="${S.tern}">${esc(T('donnees.o.tern'))}</button>
      <span class="aide">${esc(T('donnees.o.nbNiveaux',{n:niveauxVue().length}))}</span></div>
    ${S.tern?fil(D.ternFil,ternLbl()):''}
    <p class="sr" aria-live="polite" id="ann2"></p>
    ${dessin()}${liste()}
    <h2 class="h">${esc(T('donnees.o.liensTitre'))}</h2>
    <ul class="liens">${liensVue().map(([l])=>`<li><span class="q">${esc(nomId(l[0]))} – ${esc(nomId(l[1]))}</span><span class="c">${esc(l[2])}</span><span class="x">${esc(l[3])}</span></li>`).join('')}</ul>
    <h2 class="h">${esc(T('donnees.o.changerTitre'))}</h2>
    <div class="chg">${D.changer.map(c=>`<details><summary>${esc(c[0])} <span class="tag">${esc(c[1])}</span></summary><div class="in"><p>${md(c[2])}</p>${rub('dp',T('donnees.dp'),md(c[3]))}</div></details>`).join('')}</div>
    <h2 class="h">${esc(T('donnees.s4Titre'))}</h2>
    <p class="lead">${md(D.s4Intro)}</p>
    <ul class="s4l">${D.s4.map(id=>{const n=NV[id];return `<li><button type="button" class="s4r" data-nv="${id}"><span class="t"><b>${esc(n.nom)}</b>${ip(n)}${n.av?AV():''}</span><span class="x">${esc(plain(n.s4))}${n.avTexte?`<br><b>${esc(T('donnees.aVerifierDeux'))}</b> ${esc(n.avTexte)}`:''}</span></button></li>`;}).join('')}</ul>
    <h2 class="h">${esc(T('donnees.o.rolloutTitre'))}</h2>
    <div class="ro"><div><h3>${esc(T('donnees.o.impose'))}</h3><ul>${R.impose.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h3>${esc(T('donnees.o.ajoute'))}</h3><ul>${R.ajoute.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>
    <div class="blk">${rub('dp',T('donnees.dp'),md(R.dp))}${fil(R.exemple.texte,R.exemple.titre)}</div>
    ${plus()}`;
    if(focus){const f=root.querySelector(focus);if(f)f.focus();}
  }
  const cond=['donnees.o.condAut','donnees.o.condRep','donnees.o.condEcr','donnees.o.condRoll'];
  const nvRendu=(id,i,liste)=>{const n=NV[id];
    return {eb:T('donnees.o.niveauSur',{i:i+1,n:liste.length})+(liste.length===Object.keys(NV).length?'':' · '+maj(T('donnees.o.vueX',{v:vueNom()}))),titre:n.nom,
    tags:`<span class="tag"><i>SAP</i>${esc(n.sap)}</span>${ip(n)}${S.tern?`<span class="tag"><i>Ternova</i>${esc(n.code)}</span>`:''}`,
    corps:rub('',T('donnees.o.def'),md(n.def))+rub('',T('donnees.o.dvv'),md(n.vv))+rub('',T('donnees.o.card'),md(n.card))
     +rubL('',T('donnees.o.conditionne'),n.cond.map((c,j)=>`<b>${esc(T(cond[j]))} :</b> ${md(c)}`))+rub('',T('donnees.o.quiDecide'),md(n.qui))
     +`<div class="duo">${rub('ecc',T('donnees.enEcc'),md(n.ecc))}${rub('s4',T('donnees.enS4'),md(n.s4)+(n.precision?`<br>${ip(n,1)}`:''))}</div>`
     +fil(n.ex,ternLbl())+rub('dp',T('donnees.dp'),md(n.dp)+lien(n.lien))};};
  const lkRendu=([l])=>({eb:T('donnees.o.lienEb'),titre:`${nomId(l[0])} – ${nomId(l[1])}`,tags:`<span class="tag"><i>${esc(T('donnees.o.cardinalite'))}</i>${esc(l[2])}</span>`,corps:rub('',T('donnees.o.enMots'),md(l[3]))});
  root.addEventListener('click',e=>{
    if(e.target.closest('.gl-mot'))return;
    const t=e.target.closest('[data-vue],[data-tern],[data-nv],[data-lk],[data-ol]');if(!t)return;const d=t.dataset;
    if(d.vue){S.vue=d.vue;render(`[data-vue="${d.vue}"]`);document.getElementById('ann2').textContent=maj(T('donnees.o.annonceVue',{v:vueNom(),n:niveauxVue().length}));return;}
    if(d.tern){S.tern=!S.tern;render('[data-tern]');return;}
    if(d.nv){let l=niveauxVue();if(!l.includes(d.nv))l=tous();return ouvrir(l,l.indexOf(d.nv),t,nvRendu,x=>NV[x].nom);}
    if(d.lk){const l=liensVue(),i=l.findIndex(([,k])=>k===+d.lk);return ouvrir(l,i,t,lkRendu,([x])=>x[2],1);}
    if(d.ol){S.ouverts.has(d.ol)?S.ouverts.delete(d.ol):S.ouverts.add(d.ol);render(`[data-ol="${d.ol}"]`);return;}
  });
  render();
}

/* ---------- page 3 : les données de base ---------- */
function base(){
  const VUES=D.vues,OBJ=D.objets,SCN=D.scenario,S={sc:0};
  const N=SCN.etapes.length;
  const statutVue=id=>{for(let k=0;k<S.sc;k++){if(SCN.etapes[k][0]===id)return [SCN.etapes[k][1],k===S.sc-1];}return null;};
  const stLbl=s=>T(s==='ok'?'donnees.b.ok':'donnees.b.bloque');
  const LISTE=VUES.map(v=>({k:'vue',v})).concat(D.ordreObjets.map(id=>({k:'obj',id})));
  const tile=(v,i)=>{const st=statutVue(v.id);
    return `<li><button type="button" class="vue${st?' '+st[0]:''}${st&&st[1]?' cur':''}" data-vue3="${i}" aria-label="${esc(T('donnees.b.vueAria',{i:i+1,nom:v.nom,nc:v.nc})+(st?'. '+T('donnees.b.test')+' : '+stLbl(st[0]):'')+'. '+T('donnees.ouvrirDetail'))}"><span class="vn">${esc(T('donnees.b.vueN',{i:i+1}))}</span><b>${esc(v.nom)}</b><span class="nv">${esc(v.nc)}</span>${st?`<span class="stw ${st[0]}">${esc(stLbl(st[0]))}</span>`:''}</button></li>`;};
  const obj=(id,cls)=>{const o=OBJ[id];return `<button type="button" class="obj ${cls}" data-obj="${id}"><b>${esc(o.nom)}</b><span class="sap">${esc(o.sap.split(' (')[0])}</span><span class="q">${esc(o.q)}</span>${ip(o)}</button>`;};
  function render(focus){
    const A=OBJ.article,vis=SCN.etapes.slice(0,S.sc);
    root.innerHTML=`<div class="eb">${esc(D.eb)}</div><h1>${esc(D.titre)}</h1>
    <p class="lead">${md(D.intro)}</p>
    ${fil(D.fil)}
    <div class="mdg">
      <section class="fiche" aria-labelledby="fi-t">
        <button type="button" class="fiche-h" data-obj="article"><span class="eb">${esc(T('donnees.b.ficheCentre'))}</span><b id="fi-t">${esc(A.court)}</b><span class="sap">${esc(A.sap)}</span><span class="ouv">${esc(T('donnees.b.ceQuEst'))} →</span></button>
        <div class="vh"><b>${esc(T('donnees.b.huitVues',{n:VUES.length}))}</b><span>${esc(T('donnees.b.vuesAide'))}</span><span>${esc(T('donnees.b.vuesS4'))}</span>${AV()}</div>
        <ol class="vues" aria-label="${esc(T('donnees.b.vuesAria',{n:VUES.length}))}">${VUES.map(tile).join('')}</ol>
      </section>
      <p class="o-tit">${esc(T('donnees.b.autour'))}</p>
      ${obj('bp','o-bp')}${obj('infoAchat','o-ia')}${obj('nomenclature','o-nom')}${obj('entrepot','o-ent')}
    </div>
    <section class="scn" aria-labelledby="scn-t">
      <div class="fr"><div class="frl">${LOS}${esc(ternLbl())}</div></div>
      <h2 id="scn-t">${esc(SCN.titre)}</h2><p class="lead">${esc(SCN.intro)}</p>
      <div class="ctl">${S.sc<N?`<button type="button" class="b" data-sc="+">${esc(S.sc===0?T('donnees.b.derouler'):T('donnees.b.etapeSuivante',{i:S.sc+1,n:N}))} →</button>`:''}${S.sc>0?`<button type="button" class="b" data-sc="0">${esc(T('donnees.b.recommencer'))}</button>`:''}<span class="aide" style="font-size:var(--t-13);color:var(--muted)">${esc(T('donnees.b.scnAide'))}</span></div>
      <ol aria-live="polite">${vis.map(([v,st,t],k)=>`<li><span class="stw ${st}">${esc(stLbl(st))}</span><span><span class="vl">${esc(T('donnees.b.etapeVue',{i:k+1,v:VUES.find(x=>x.id===v).nom.toLowerCase()}))}</span>${esc(t)}</span></li>`).join('')}</ol>
      ${S.sc===N?`<div class="fin"><p>${md(SCN.conclusion)}</p>${rub('dp',T('donnees.dp'),md(SCN.dp))}</div>`:''}
    </section>
    <h2 class="h">${esc(T('donnees.s4Titre'))}</h2>
    <ul class="s4l">${D.s4.map(x=>`<li><button type="button" class="s4r" data-obj="${x.obj}"><span class="t"><b>${esc(x.titre)}</b>${x.impact?ip(OBJ[x.obj]):''}${x.prea?`<span class="prea">${esc(T('donnees.b.prealable'))}</span>`:''}${x.av?AV():''}</span><span class="x">${esc(plain(x.texte))}</span></button></li>`).join('')}</ul>
    <p class="pas" style="font-size:var(--t-14);color:var(--muted)">${esc(D.s4Note)}${lien(D.s4Lien)}</p>
    ${plus()}`;
    if(focus){const f=root.querySelector(focus);if(f)f.focus();}
  }
  const rendu=x=>{
    if(x.k==='vue'){const v=x.v,n=VUES.indexOf(v)+1;
      return {eb:T('donnees.b.vueSur',{i:n,n:VUES.length}),titre:v.nom,tags:`<span class="tag"><i>${esc(T('donnees.b.niveau'))}</i>${esc(v.nc)}</span>`,
       corps:`<p class="nivl"><b>${esc(T('donnees.b.remplitPar'))}</b>${esc(v.niveau)}</p>`+rub('',T('donnees.b.contient'),md(v.champs))+rub('',T('donnees.b.quiRemplit'),md(v.qui))+rub('casse',T('donnees.b.casse'),md(v.casse))+rub('dp',T('donnees.dp'),md(v.dp))+(v.flux?`<div class="pop-l"><a class="b" href="${href(v.flux[1])}">${esc(v.flux[0])} →</a></div>`:'')};}
    const o=OBJ[x.id];
    return {eb:x.id==='article'?T('donnees.b.laFiche'):T('donnees.b.autour'),titre:o.nom,tags:`<span class="tag"><i>SAP</i>${esc(o.sap)}</span>${ip(o)}`,
     corps:rub('',T('donnees.f.quoi'),md(o.quoi))+rub('',T('donnees.b.possede'),md(o.possede))+rub('',T('donnees.b.niveauOrg'),md(o.niveau))
      +(o.parties?rubL('',T('donnees.b.parties'),o.parties.map(p=>`<b>${esc(p[0])}</b> · ${esc(p[1])} · ${md(p[2])}`)):'')
      +rubL('casse',T('donnees.b.erreurs'),o.erreurs.map(md))
      +`<div class="duo">${rub('ecc',T('donnees.enEcc'),md(o.ecc))}${rub('s4',T('donnees.enS4'),md(o.s4)+(o.precision?`<br>${ip(o,1)}`:''))}</div>`
      +fil(o.exemple,ternLbl())+rub('dp',T('donnees.dp'),md(o.dp)+lien(o.lien))};};
  const nom=x=>x.k==='vue'?T('donnees.b.vueNom',{v:x.v.nom.toLowerCase()}):OBJ[x.id].nom;
  root.addEventListener('click',e=>{
    if(e.target.closest('.gl-mot'))return;
    const t=e.target.closest('[data-vue3],[data-obj],[data-sc]');if(!t)return;const d=t.dataset;
    if(d.vue3)return ouvrir(LISTE,+d.vue3,t,rendu,nom);
    if(d.obj)return ouvrir(LISTE,LISTE.findIndex(x=>x.id===d.obj),t,rendu,nom);
    if(d.sc){S.sc=d.sc==='+'?Math.min(N,S.sc+1):0;render(S.sc<N?'[data-sc="+"]':'[data-sc="0"]');}
  });
  render();
}

(window.SAP_LIBELLES||Promise.resolve(k=>k)).then(t=>{
  T=t;document.body.appendChild(dlg);
  ({familles,organisation,base})[root.dataset.page]();
});
})();
