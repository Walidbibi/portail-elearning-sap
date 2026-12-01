/* Lot 8a « Démarrer sans casse » : la migration des données, les données ouvertes, la bascule, le tableau de bord d'hypercare.
   Chaque page porte <main id="ecc" class="don dem" data-page="migration|ouvertes|bascule|hypercare"></main> et son contenu dans
   <script type="application/json" id="demarrer-data">. Textes d'interface : libellés « demarrer » de shared/libelles.
   Repris de maquettes/demarrer-bascule.html (validée par Walid le 01/12/2026). Popup : même gabarit que shared/ecc.js et donnees.js.
   Dans les textes, **terme** devient un bouton qui ouvre le glossaire sur ce terme. Liens du JSON : chemins depuis la racine du site.
   Les tuiles d'indicateurs (hypercare) sont écrites pour resservir au tableau de bord de recette (sous-lot 8b).
   À charger après libelles.js, documents.js, entete.js et glossaire.js. */
(function(){
const me=document.currentScript;
const BASE=new URL('..',me.src);
const D=JSON.parse(document.getElementById('demarrer-data').textContent);
const root=document.getElementById('ecc');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const GL=h=>window.SAP_GL_LIER?window.SAP_GL_LIER(h):h;
const gras=s=>esc(s).replace(/\*\*(.+?)\*\*/g,(m,t)=>`<button type="button" class="gl-mot" data-gl-terme="${t}">${t}</button>`);
const md=s=>GL(gras(s));
const plain=s=>String(s).replace(/\*\*/g,'');
const href=u=>/^https?:/.test(u)?u:new URL(u,BASE).href;
const LOS='<svg viewBox="0 0 10 10" aria-hidden="true" focusable="false"><rect x="2" y="2" width="6" height="6" transform="rotate(45 5 5)" fill="var(--jalon)"/></svg>';
let T=k=>k;

const rub=(cls,t,h)=>`<div class="rub ${cls}"><h3>${esc(t)}</h3><p>${h}</p></div>`;
const rubL=(cls,t,items,ol)=>`<div class="rub ${cls}"><h3>${esc(t)}</h3><${ol?'ol':'ul'}>${items.map(i=>`<li>${i}</li>`).join('')}</${ol?'ol':'ul'}></div>`;
const fil=(t,lbl)=>`<div class="fr"><div class="frl">${LOS}${esc(lbl||T('demarrer.exemple'))}</div><p>${md(t)}</p></div>`;
const filE=t=>fil(t,T('demarrer.exempleDe',{e:D.entreprise}));
const risques=r=>`<div class="rub"><h3>${esc(T('demarrer.risques'))}</h3>${r.map(([a,b])=>`<div class="rk-r"><div><span class="rk-l">${esc(T('demarrer.risque'))}</span>${md(a)}</div><div><span class="rk-l">${esc(T('demarrer.parade'))}</span>${md(b)}</div></div>`).join('')}</div>`;
const liens=l=>(l||[]).map(([t,u])=>`<a class="ln mlien" href="${href(u)}">${esc(t)} →</a>`).join('');
const plus=()=>`<nav class="plus" aria-labelledby="plus-t"><h2 id="plus-t">${esc(T('demarrer.plus'))}</h2><div class="pop-l">${D.plus.map(([l,u])=>`<a class="b" href="${href(u)}">${esc(l)}</a>`).join('')}</div></nav>`;
const AV=()=>`<span class="tag av">${esc(T('demarrer.aVerifier'))}</span>`;
const FICTIF=()=>`<span class="tag">${esc(T('demarrer.fictif'))}</span>`;
const quandTag=q=>`<span class="tag"><i>${esc(T('demarrer.quand'))}</i>${esc(q)}</span>`;
const tete=(sst)=>`<div class="eb">${esc(T('demarrer.section'))}</div><h1>${esc(D.titre)}</h1>${sst?`<p class="sst">${esc(sst)}</p>`:''}`;

/* ---------- popup commune (comme shared/ecc.js) ---------- */
const dlg=document.createElement('dialog');dlg.className='pop';dlg.setAttribute('aria-labelledby','pop-t');
let P=null;
function popRender(){
  const r=P.rendu(P.liste[P.i],P.i,P.liste);
  dlg.className='pop'+(P.sm?' sm':'');
  dlg.innerHTML=`<div class="pop-h"><div class="eb">${esc(r.eb)}</div><h2 id="pop-t">${esc(r.titre)}</h2><div class="tags">${r.tags||''}</div><button type="button" class="pop-x" aria-label="${esc(T('demarrer.fermer'))}">×</button></div>
  <div class="pop-b">${r.corps}</div>
  ${P.liste.length>1?`<div class="pop-f"><button type="button" class="b" data-pop="-1"${P.i===0?' disabled':''}>← ${esc(P.i>0?P.nom(P.liste[P.i-1]):T('demarrer.precedent'))}</button><button type="button" class="b" data-pop="1"${P.i===P.liste.length-1?' disabled':''}>${esc(P.i<P.liste.length-1?P.nom(P.liste[P.i+1]):T('demarrer.suivant'))} →</button><span class="cnt">${esc(T('demarrer.surN',{i:P.i+1,n:P.liste.length}))}</span></div>`:''}`;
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

/* ---------- page 1 : la migration des données ---------- */
function migration(){
  const CY=D.cycle,E=CY.etapes,CS=D.cycles,C=CS.items,F=CS.fenetre;
  const ACT={it:T('demarrer.act_it'),met:T('demarrer.act_met')};
  const dec=T('demarrer.m.decimal');
  const pct=v=>String(v).replace('.',dec)+(dec===','?' %':'%');
  const hm=x=>{const h=Math.floor(x),m=Math.round((x-h)*60);return `${h} h ${String(m).padStart(2,'0')}`;};
  const achip=k=>`<span class="ach a-${k}">${esc(ACT[k])}</span>`;
  const ko=r=>r.duree!=null&&r.duree>F;
  const dureeTxt=(r,long)=>r.duree==null?T('demarrer.m.nonMesuree'):hm(r.duree)+(long&&r.complete?' '+T('demarrer.m.complete'):'')+(ko(r)?' · '+T('demarrer.m.auDessusFenetre'):'');
  const carte=(e,i)=>`<li><button type="button" class="cyc a-${e.ac}" data-mig="${i}" aria-label="${esc(T('demarrer.m.etapeAria',{n:e.n,t:e.t,s:e.s,a:ACT[e.ac]}))} ${esc(T('demarrer.ouvrirDetail'))}"><span class="n" aria-hidden="true">${e.n}</span><b>${esc(e.t)}</b><span class="s">${esc(e.s)}</span>${achip(e.ac)}<span class="ouv" aria-hidden="true">${esc(T('demarrer.detail'))} →</span></button></li>`;
  const jal=(c,i)=>`<div class="mb-j${i===0?' first':''}${i===C.length-1?' last':''}"><button type="button" class="mbb${i===C.length-1?' fin':''}" data-mig="${E.length+i}" aria-label="${esc(c.t)} : ${esc(c.quand)} ${esc(c.resultat.texte)} ${esc(T('demarrer.ouvrirDetail'))}"><b>${esc(c.court)}</b><span>${esc(c.t)}</span></button></div>`;
  const maxR=Math.max(...C.map(c=>c.resultat.rejets));
  const rej=c=>{const v=c.resultat.rejets,h=Math.max(2,v/maxR*96);return `<div class="mb-c" aria-hidden="true"><span class="bar" style="height:${h}px"></span><span class="val" style="bottom:${h+4}px">${pct(v)}</span></div>`;};
  const dur=c=>{const r=c.resultat;if(r.duree==null)return `<div class="mb-c du" aria-hidden="true"><span class="fen" style="bottom:${F*10}px"></span><span class="val nd" style="bottom:4px">${esc(T('demarrer.m.nonMesuree'))}</span></div>`;
    const h=r.duree*10,k=ko(r);return `<div class="mb-c du" aria-hidden="true"><span class="fen" style="bottom:${F*10}px"></span><span class="bar${k?' ko':''}" style="height:${h}px"></span><span class="val${k?' ko':''}" style="bottom:${h+4}px">${hm(r.duree)}${k?'<br>'+esc(T('demarrer.m.auDessus')):''}</span></div>`;};
  const lst=(c,i)=>{const r=c.resultat;return `<li><button type="button" class="mbl" data-mig="${E.length+i}"><span class="eb">${esc(c.court)} · ${esc(c.t)}</span><span class="q">${esc(c.quand)}</span><span class="chips"><span class="vchip">${esc(T('demarrer.m.rejets',{v:pct(r.rejets)}))}</span><span class="vchip${ko(r)?' ko':''}">${esc(T('demarrer.m.duree',{v:dureeTxt(r)}))}</span></span><span class="x">${esc(r.texte)}</span></button></li>`;};
  root.innerHTML=`${tete(D.sousTitre)}
  <p class="lead">${md(D.intro)}</p>
  ${fil(D.exemple)}
  <section aria-labelledby="cy-t"><h2 class="h" id="cy-t">${esc(CY.titre)}</h2>
    <p class="lead">${md(CY.intro)}</p>
    <div class="leg2" role="group" aria-label="${esc(T('demarrer.m.legendeAria'))}">${achip('it')}${achip('met')}<span class="mut">${esc(T('demarrer.m.legende'))}</span></div>
    <div class="cy"><ol class="cy-l">${E.map(carte).join('')}</ol><div class="cy-ret" aria-hidden="true"><span>↺ ${esc(CY.retour)}</span></div>
    <p class="cy-rt">↺ ${esc(T('demarrer.m.retourTexte',{r:CY.retour}))}</p></div>
  </section>
  <section aria-labelledby="mb-t"><h2 class="h" id="mb-t">${esc(CS.titre)} <span class="tag">${esc(T('demarrer.m.nbCycles'))}</span>${FICTIF()}</h2>
    <p class="lead">${md(CS.intro)}</p>
    <div class="mb-g" role="group" aria-label="${esc(T('demarrer.m.cyclesAria'))}">
      <div class="rl">${esc(T('demarrer.m.cycle'))}</div>${C.map(jal).join('')}
      <div class="rl">${esc(CS.legendeRejets)}</div>${C.map(rej).join('')}
      <div class="rl">${esc(T('demarrer.m.dureeAxe'))}<br><span class="fen-k"></span>${esc(T('demarrer.m.fenetre',{h:F}))}</div>${C.map(dur).join('')}
      <div class="rl">${esc(T('demarrer.m.resultat'))}</div>${C.map(c=>`<div class="mb-t">${esc(c.resultat.texte)}</div>`).join('')}
    </div>
    <ol class="mb-list">${C.map(lst).join('')}</ol>
    <p class="concl">${md(CS.conclusion)}</p>
  </section>
  <section aria-labelledby="al-t"><h2 class="h" id="al-t">${esc(D.alertes.titre)}</h2>
    <ul class="al">${D.alertes.items.map(([s,q])=>`<li><span class="al-i" aria-hidden="true">!</span><div><span class="al-l">${esc(T('demarrer.m.signal'))}</span><b>${md(s)}</b><p><i>${esc(T('demarrer.m.aDemander'))}</i>${md(q)}</p></div></li>`).join('')}</ul>
  </section>
  <section aria-labelledby="ol-t"><h2 class="h" id="ol-t">${esc(D.outils.titre)}</h2>
    <ul class="ol5">${D.outils.items.map((o,i)=>`<li><button type="button" class="olb" data-outil="${i}"><b>${esc(plain(o.nom))}</b><span>${esc(o.quand)}</span>${o.av?AV():''}</button></li>`).join('')}</ul>
  </section>
  ${plus()}`;
  const LISTE=E.map(e=>({k:'e',e})).concat(C.map(c=>({k:'c',c})));
  const rendu=x=>{
    if(x.k==='e'){const e=x.e;return {eb:`${T('demarrer.m.etapeSur',{i:e.n,n:E.length})} · ${CY.titre}`,titre:e.t,tags:achip(e.ac),
      corps:`<p class="img">${esc(e.s)}</p>`+rub('',T('demarrer.ceQuiSePasse'),md(e.quoi))+`<div class="duo">${rub('',T('demarrer.quiAgit'),md(e.qui))+rub('',T('demarrer.m.produit'),md(e.livrable))}</div>`
       +rub('',T('demarrer.m.indicateur'),md(e.indicateur))+risques(e.r)+filE(e.ex)+rub('dp',T('demarrer.dp'),md(e.dp))};}
    const c=x.c,k=C.indexOf(c)+1,r=c.resultat;
    return {eb:`${T('demarrer.m.cycleSur',{i:k,n:C.length})} · ${CS.titre}`,titre:c.t,tags:quandTag(c.quand.replace(/\.$/,'')),
      corps:`<div class="duo">${rub('',T('demarrer.m.objectif'),md(c.objectif))+rub('',T('demarrer.m.perimetre'),md(c.perimetre))}</div>`+rub('',T('demarrer.m.sortie'),md(c.sortie))
       +`<div class="rub"><h3>${esc(T('demarrer.m.resultat'))} ${FICTIF()}</h3><p>${esc(r.texte)}</p><p class="chips"><span class="vchip">${esc(T('demarrer.m.rejets',{v:pct(r.rejets)}))}</span> <span class="vchip${ko(r)?' ko':''}">${esc(T('demarrer.m.duree',{v:dureeTxt(r,1)}))}</span></p></div>`
       +filE(c.ex)+rub('dp',T('demarrer.dp'),md(c.dp))};
  };
  const nom=x=>x.k==='e'?x.e.t:x.c.t;
  const outil=o=>({eb:D.outils.titre,titre:plain(o.nom),tags:o.av?AV():'',corps:rub('',T('demarrer.ceQueCest'),md(o.quoi))+rub('',T('demarrer.quand'),md(o.quand))+rub('',T('demarrer.m.statut'),md(o.statut))});
  root.addEventListener('click',e=>{
    if(e.target.closest('.gl-mot'))return;
    const t=e.target.closest('[data-mig],[data-outil]');if(!t)return;
    if(t.dataset.mig)return ouvrir(LISTE,+t.dataset.mig,t,rendu,nom);
    ouvrir(D.outils.items,+t.dataset.outil,t,outil,o=>plain(o.nom),1);
  });
  const n=+new URLSearchParams(location.search).get('etape');
  if(n>=1&&n<=E.length){const b=root.querySelector(`[data-mig="${n-1}"]`);ouvrir(LISTE,n-1,b,rendu,nom);}
}

/* ---------- page 2 : les données ouvertes ---------- */
function ouvertes(){
  const S={f:'tout'},IT=D.items,SC=D.scenarios;
  const QL={avant:T('demarrer.o.q_avant'),bascule:T('demarrer.o.q_bascule')};
  const qn=q=>`<span class="qn ${q}">${esc(QL[q])}</span>`;
  const nb=q=>IT.filter(o=>o.quand===q).length;
  const vis=()=>IT.map((o,i)=>[o,i]).filter(([o])=>S.f==='tout'||o.quand===S.f);
  const ligne=([o,i])=>`<li><button type="button" class="ovb" data-ouv="${i}" aria-label="${esc(T('demarrer.o.ligneAria',{i:i+1,t:o.t,q:QL[o.quand].toLowerCase(),c:plain(o.controle)}))} ${esc(T('demarrer.ouvrirDetail'))}"><span class="n" aria-hidden="true">${i+1}</span><span class="t"><b>${esc(o.t)}</b>${qn(o.quand)}</span><span class="k"><i>${esc(T('demarrer.o.controle'))}</i>${esc(plain(o.controle))}</span><span class="ouv" aria-hidden="true">${esc(T('demarrer.detail'))} →</span></button></li>`;
  const filtre=()=>`<button type="button" data-f="tout" aria-pressed="${S.f==='tout'}">${esc(T('demarrer.o.toutes',{n:IT.length}))}</button><button type="button" data-f="avant" aria-pressed="${S.f==='avant'}">${esc(QL.avant)} (${nb('avant')})</button><button type="button" data-f="bascule" aria-pressed="${S.f==='bascule'}">${esc(QL.bascule)} (${nb('bascule')})</button>`;
  root.innerHTML=`${tete()}
  <p class="lead">${md(D.intro1)} ${esc(T('demarrer.o.cliquer'))}</p>
  ${fil(D.exemple)}
  <section class="regle" aria-labelledby="rg-t"><h2 id="rg-t">${esc(T('demarrer.o.pourquoi'))}</h2>
    <p>${md(D.intro2)} ${esc(T('demarrer.o.regle'))}</p>
    <ol class="rg3">${D.regle.map((r,i)=>`<li><span class="n" aria-hidden="true">${i+1}</span>${esc(r)}</li>`).join('')}</ol>
  </section>
  <section class="imp" aria-labelledby="ov-t"><h2 class="h" id="ov-t">${esc(T('demarrer.o.liste'))}</h2>
    <div class="otb2"><span class="seg" role="group" aria-label="${esc(T('demarrer.o.filtreAria'))}" id="filtre">${filtre()}</span>
      <button type="button" class="b" id="imprimer">${esc(T('demarrer.o.imprimer'))}</button>
      <span class="aide">${esc(T('demarrer.o.aide'))}</span></div>
    <p class="sr" aria-live="polite" id="ann"></p>
    <ol class="ovl" id="ovl">${vis().map(ligne).join('')}</ol>
  </section>
  <section aria-labelledby="sc-t"><h2 class="h" id="sc-t">${esc(SC.titre)}</h2><p class="lead">${md(SC.intro)}</p>
    <ul class="sc4">${SC.items.map((s,i)=>`<li><button type="button" class="scb" data-scn="${i}"><span class="eb">${esc(s.scenario)}</span><b>${esc(s.entreprise)}</b>${FICTIF()}<span class="x">${esc(plain(s.reprise).split('. ')[0].replace(/\.$/,''))}.</span><span class="ouv" aria-hidden="true">${esc(T('demarrer.detail'))} →</span></button></li>`).join('')}</ul>
  </section>
  ${plus()}`;
  const rendu=o=>({eb:T('demarrer.o.donneeSur',{i:IT.indexOf(o)+1,n:IT.length}),titre:o.t,tags:qn(o.quand),
    corps:rub('',T('demarrer.ceQueCest'),md(o.quoi))+rub('',T('demarrer.o.comment'),md(o.comment))+rub('',T('demarrer.o.leControle'),md(o.controle))+filE(o.ex)+rub('dp',T('demarrer.dp'),md(o.dp))});
  const scn=s=>({eb:`${SC.titre} · ${s.scenario}`,titre:`${s.scenario} · ${s.entreprise}`,tags:FICTIF(),
    corps:rub('',T('demarrer.o.reprend'),md(s.reprise))+rub('',T('demarrer.o.outil'),md(s.outil))+rub('casse',T('demarrer.o.piege'),md(s.piege))+fil(s.ex,T('demarrer.exempleDe',{e:s.entreprise}))+rub('dp',T('demarrer.dp'),md(s.dp)+liens(s.lien))});
  root.addEventListener('click',e=>{
    if(e.target.closest('.gl-mot'))return;
    const t=e.target.closest('[data-f],[data-ouv],[data-scn],#imprimer');if(!t)return;const d=t.dataset;
    if(t.id==='imprimer'){window.print();return;}
    if(d.f){S.f=d.f;root.querySelector('#filtre').innerHTML=filtre();root.querySelector('#ovl').innerHTML=vis().map(ligne).join('');
      root.querySelector('#ann').textContent=T('demarrer.o.affichees',{n:vis().length});root.querySelector(`[data-f="${d.f}"]`).focus();return;}
    if(d.ouv){const l=vis().map(([o])=>o);return ouvrir(l,l.indexOf(IT[+d.ouv]),t,rendu,o=>o.t);}
    ouvrir(SC.items,+d.scn,t,scn,s=>s.scenario);
  });
}

/* ---------- page 3 : la bascule (ligne de temps à trois segments) ---------- */
function bascule(){
  const SEG=D.segments,ETB=D.etapes,DEC=D.decisions,GEL=D.gel,RET=D.retour,ENC=D.enContinu,R=D.reperes;
  const segOf=id=>SEG.find(s=>s.id===id);
  const pos=(s,v)=>(v-s.d)/(s.f-s.d)*100;
  const ITEM=id=>ETB.find(e=>e.id===id)||DEC.find(d=>d.id===id);
  const LB=D.ordre.map(ITEM);
  const OA=T('demarrer.ouvrirDetail');
  function segment(s){
    const st=ETB.filter(e=>e.seg===s.id),dc=DEC.filter(d=>d.seg===s.id);
    const bar=e=>{const x=pos(s,e.a),wd=pos(s,e.b)-x,top=e.lane*52;
      const place=e.ancre==='d'?`right:${(100-x-wd).toFixed(2)}%`:`left:${x.toFixed(2)}%`;
      return `<span class="bar" style="left:${x.toFixed(2)}%;width:${wd.toFixed(2)}%;top:${top}px" aria-hidden="true"></span><button type="button" class="stp" data-bas="${e.id}" style="${place};min-width:${wd.toFixed(2)}%;top:${top+10}px" aria-label="${esc(T('demarrer.b.etapeAria',{q:e.quand,t:e.t}))} ${esc(OA)}">${esc(e.court)}</button>`;};
    const dec=d=>{const p=pos(s,d.p);return `<span class="dl" style="left:${p.toFixed(2)}%" aria-hidden="true"></span><button type="button" class="dc" data-bas="${d.id}" style="right:calc(${(100-p).toFixed(2)}% - 11px)" aria-label="${esc(T('demarrer.b.decisionAria',{q:d.quand,t:d.t,question:d.question}))} ${esc(OA)}"><span class="ls" aria-hidden="true"></span><span class="t">${esc(d.court)}<small>${esc(d.cq)}</small></span></button>`;};
    let lanes=st.map(bar).join(''),zones='',deco='';
    if(s.id==='weekend'){
      const g1=pos(s,GEL.a),g2=pos(s,GEL.b),r2=pos(s,RET.b),c=pos(s,R.camionH);
      lanes=`<span class="gelz" style="left:${g1.toFixed(2)}%;width:${(g2-g1).toFixed(2)}%" aria-hidden="true"></span>`+lanes
        +`<span class="gotx" style="right:${(100-c).toFixed(2)}%" aria-hidden="true">${esc(T('demarrer.b.camion',{q:R.camion}))}</span>`;
      deco=`<span class="gol" style="left:${c.toFixed(2)}%" aria-hidden="true"></span>`;
      zones=`<button type="button" class="zb gel" data-gel="1" style="left:${g1.toFixed(2)}%;width:${(g2-g1).toFixed(2)}%" aria-label="${esc(T('demarrer.b.zoneAria',{l:GEL.libelle,q:R.gelLong}))} ${esc(OA)}"><span>${esc(GEL.libelle)} · ${esc(R.gel)}</span></button>
        <button type="button" class="zb ret" data-ret="1" style="left:${g1.toFixed(2)}%;width:${(r2-g1).toFixed(2)}%" aria-label="${esc(T('demarrer.b.retourAria',{l:RET.libelle,q:R.retour}))}"><span>${esc(RET.libelle)} · ${esc(R.retour)}</span></button>`;}
    const ticks=s.grad.map(([l,v,c])=>{const p=pos(s,v);const lab=s.id==='weekend'?esc(l).replace(' ','<br>'):esc(l);return `<span class="tk${c==='l'?' l':c==='r'?' r':c==='opt'?' opt':''}" style="left:${p.toFixed(2)}%">${lab}</span>`;}).join('');
    return `<div class="sg3 s-${s.id}" style="flex:${s.w} 1 0" role="group" aria-label="${esc(T('demarrer.b.segAria',{l:s.libelle,u:s.unite}))}">
      <div class="sg-h"><b>${esc(s.libelle)}</b><span>${esc(s.unite)}</span></div>
      <div class="sg-d">${dc.map(dec).join('')}</div>
      <div class="sg-l">${lanes}</div>
      <div class="sg-z">${zones}</div>
      <div class="sg-a">${ticks}</div>${deco}</div>`;
  }
  const listeTel=()=>{
    const it=x=>{const d=!!x.dec;return `<li><button type="button" class="tlr${d?' dec':''}" data-bas="${x.id}"><span class="q">${esc(x.quand)}</span><b>${d?esc(T('demarrer.b.decision'))+' · ':''}${esc(x.t)}</b></button></li>`
      +(x.id==='gel'?`<li><button type="button" class="tlr zn" data-gel="1"><span class="q">${esc(R.gelLong)}</span><b>${esc(GEL.libelle)}</b></button></li><li><button type="button" class="tlr zn ret" data-ret="1"><span class="q">${esc(R.retourLong)}</span><b>${esc(RET.libelle)}</b></button></li>`:'');};
    return `<div class="tll3">${SEG.map(s=>`<div class="s-${s.id}"><h3>${esc(s.libelle)}<span>${esc(s.unite)}</span></h3><ol>${LB.filter(x=>x.seg===s.id).map(it).join('')}</ol></div>`).join('')}</div>`;};
  const sep='<div class="brk" aria-hidden="true"><span>//</span></div>';
  root.innerHTML=`${tete(D.sousTitre)}
  <p class="lead">${md(D.intro)}</p>
  ${fil(D.exemple)}
  <div class="vt"><button type="button" class="b" data-suivre="1">${esc(T('demarrer.b.suivre'))}</button></div>
  <div class="tlb"><div class="tlb-r">${SEG.map(segment).join(sep)}</div></div>
  <p class="tl-n">${esc(T('demarrer.b.axeNote'))}</p>
  <div class="tleg"><span><i class="lg-b"></i>${esc(T('demarrer.b.l_etape'))}</span><span><i class="lg-d"></i>${esc(T('demarrer.b.l_decision'))}</span><span><i class="lg-g"></i>${esc(T('demarrer.b.l_gel'))}</span><span><i class="lg-r"></i>${esc(T('demarrer.b.l_retour'))}</span><span><i class="lg-c"></i>${esc(T('demarrer.b.l_camion'))}</span></div>
  ${listeTel()}
  <button type="button" class="enc" data-enc="1"><b>${esc(ENC.libelle)}</b><span>${esc(T('demarrer.b.encAide'))}</span></button>
  <section id="retour" tabindex="-1" aria-labelledby="rt-t"><h2 class="h" id="rt-t">${esc(RET.titre)}</h2>
    <div class="ro"><div class="av3"><h3>${esc(T('demarrer.b.avantPnr',{q:R.pnr}))}</h3><ul>${RET.avant.map(x=>`<li>${md(x)}</li>`).join('')}</ul></div><div><h3 class="ap">${esc(T('demarrer.b.apres'))}</h3><ul>${RET.apres.map(x=>`<li>${md(x)}</li>`).join('')}</ul></div></div>
    <div class="blk">${rubL('casse',T('demarrer.b.declenche'),RET.conditions.map(md))}${rub('',T('demarrer.quiDecide'),md(RET.decideur))}${rub('dp',T('demarrer.dp'),md(RET.dp))}</div>
  </section>
  ${plus()}`;
  const nbE=ETB.length,nbD=DEC.length;
  const rendu=x=>{const s=segOf(x.seg);
    if(x.dec)return {eb:T('demarrer.b.decisionSur',{i:x.dec,n:nbD,s:s.libelle}),titre:x.t,tags:`<span class="prea">${esc(T('demarrer.b.decision'))}</span>${quandTag(x.quand)}`,
      corps:`<p class="qst">${md(x.question)}</p>`+rubL('',T('demarrer.b.criteres'),x.criteres.map(md))+rub('',T('demarrer.quiDecide'),md(x.decideur))+filE(x.ex)+rub('dp',T('demarrer.dp'),md(x.dp))};
    return {eb:T('demarrer.b.etapeSur',{i:ETB.indexOf(x)+1,n:nbE,s:s.libelle}),titre:x.t,tags:quandTag(x.quand),
      corps:rub('',T('demarrer.ceQuiSePasse'),md(x.quoi))+`<div class="duo">${rub('',T('demarrer.qui'),md(x.qui))+rub('',T('demarrer.b.prerequis'),md(x.pre))}</div>`+rub('',T('demarrer.b.preuve'),md(x.preuve))
       +risques(x.r)+filE(x.ex)+rub('dp',T('demarrer.dp'),md(x.dp)+liens(x.lien))};};
  const gel=()=>({eb:T('demarrer.b.zone',{s:segOf('weekend').libelle}),titre:GEL.libelle,tags:quandTag(R.gel),corps:`<p class="pz">${md(GEL.texte)}</p>`+rub('dp',T('demarrer.dp'),md(GEL.dp))});
  const enc=()=>({eb:T('demarrer.b.enContinu'),titre:ENC.libelle,tags:'',corps:`<p class="pz">${md(ENC.texte)}</p>`+rub('dp',T('demarrer.dp'),md(ENC.dp))});
  root.addEventListener('click',e=>{
    if(e.target.closest('.gl-mot'))return;
    const t=e.target.closest('[data-suivre],[data-bas],[data-gel],[data-ret],[data-enc]');if(!t)return;const d=t.dataset;
    if(d.suivre)return ouvrir(LB,0,t,rendu,x=>x.t);
    if(d.bas)return ouvrir(LB,D.ordre.indexOf(d.bas),t,rendu,x=>x.t);
    if(d.gel)return ouvrir([0],0,t,gel,()=>'',1);
    if(d.enc)return ouvrir([0],0,t,enc,()=>'',1);
    if(d.ret){const r=root.querySelector('#retour');r.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});r.focus({preventScroll:true});}
  });
}

/* ---------- page 4 : le tableau de bord d'hypercare (tuiles réutilisables) ---------- */
const TEND={baisse:'↘',hausse:'↗',stable:'→'};
function tuiles(items,clef){
  const tl=k=>({baisse:T('demarrer.h.tend_baisse'),hausse:T('demarrer.h.tend_hausse'),stable:T('demarrer.h.tend_stable')})[k];
  const sl=k=>({alerte:T('demarrer.h.stat_alerte'),normal:T('demarrer.h.stat_normal')})[k];
  return {tl,sl,html:`<ul class="hcg">${items.map((h,i)=>`<li><button type="button" class="hct${h.statut==='alerte'?' au':''}" data-${clef}="${i}" aria-label="${esc(T('demarrer.h.tuileAria',{nom:h.nom,v:h.valeur,t:tl(h.tendance),s:plain(h.seuil),st:sl(h.statut)}))} ${esc(T('demarrer.ouvrirDetail'))}">
      <span class="nm">${esc(h.nom)}</span>
      <span class="vl"><strong>${esc(h.valeur)}</strong><small>${esc(T('demarrer.h.semaine1'))}</small></span>
      <span class="tr"><span aria-hidden="true">${TEND[h.tendance]}</span> ${esc(tl(h.tendance))}</span>
      <span class="se"><i>${esc(T('demarrer.h.seuil'))}</i>${esc(plain(h.seuil))}</span>
      <span class="sts ${h.statut==='alerte'?'au':''}">${esc(sl(h.statut))}</span></button></li>`).join('')}</ul>`};
}
function hypercare(){
  const IT=D.items,SO=D.sortie,S1=D.semaine1,S2=D.semaines;
  const tu=tuiles(IT,'hc');
  const phr=s=>plain(s).split('. ');
  root.innerHTML=`${tete()}
  <p class="lead">${md(D.intro)} ${esc(T('demarrer.h.cliquer'))}</p>
  ${fil(D.exemple)}
  <div class="ryt"><span><b>${esc(T('demarrer.h.s1'))}</b>${esc(phr(S1.quoi)[1].replace(/\.?$/,'.'))}</span><span><b>${esc(T('demarrer.h.s2'))}</b>${esc(phr(S2.quoi)[0].replace(/\.?$/,'.'))}</span></div>
  ${tu.html}
  <p class="hnote">${esc(T('demarrer.h.note'))}</p>
  <section aria-labelledby="so-t"><h2 class="h" id="so-t">${esc(T('demarrer.h.sortie'))} ${quandTag(SO.quand)}</h2>
    <div class="sortie"><p class="qst">${md(SO.question)}</p>
      ${rubL('',T('demarrer.b.criteres'),SO.criteres.map(md))}
      <div class="duo">${rub('',T('demarrer.quiDecide'),md(SO.decideur))}${rub('',T('demarrer.h.passage'),esc(phr(S2.quoi).slice(-1)[0].replace(/\.?$/,'.')))}</div>
      ${risques(S2.r)}
      ${filE(SO.ex)}
      ${rub('dp',T('demarrer.dp'),md(SO.dp))}</div>
  </section>
  ${plus()}`;
  const rendu=(h,i)=>({eb:`${T('demarrer.h.indicateurSur',{i:i+1,n:IT.length})} · ${D.titre}`,titre:h.nom,
    tags:`<span class="tag"><i>${esc(T('demarrer.h.valeurS1'))}</i>${esc(h.valeur)}</span><span class="tag"><i>${esc(T('demarrer.h.tendance'))}</i>${TEND[h.tendance]} ${esc(tu.tl(h.tendance))}</span><span class="sts ${h.statut==='alerte'?'au':''}">${esc(tu.sl(h.statut))}</span>${FICTIF()}`,
    corps:rub(h.statut==='alerte'?'casse':'',T('demarrer.h.statut'),md(h.statutTexte))+rub('',T('demarrer.h.mesure'),md(h.mesure))+rub('',T('demarrer.h.seuilFictif'),md(h.seuil))+rub('',T('demarrer.quiAgit'),md(h.qui))+filE(h.ex)+rub('dp',T('demarrer.dp'),md(h.dp))});
  root.addEventListener('click',e=>{
    if(e.target.closest('.gl-mot'))return;
    const t=e.target.closest('[data-hc]');if(t)ouvrir(IT,+t.dataset.hc,t,rendu,h=>h.nom);
  });
}

(window.SAP_LIBELLES||Promise.resolve(k=>k)).then(t=>{
  T=t;document.body.appendChild(dlg);
  ({migration,ouvertes,bascule,hypercare})[root.dataset.page]();
});
})();
