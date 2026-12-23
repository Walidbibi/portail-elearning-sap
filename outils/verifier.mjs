// Contrôle des fichiers de données du portail. Aucune dépendance (Node 18+).
// Usage, depuis la racine du site : node outils/verifier.mjs
// Sort avec le code 1 s'il trouve une erreur. Lancé par .github/workflows/verifier.yml à chaque envoi.

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

// Mises en situation (lot 9) : noms et renvois retirés à la demande de Walid le 21/12/2026.
// Entreprises réelles (règle 1 de CLAUDE.md), anciens noms fictifs remplacés par Ternova et Calvane,
// renvois au livre ACT100 par chapitre ou par page (le site renvoie au livre entier).
const INTERDITS_MES = [/\bAirbus\b/i, /\bSafran\b/i, /Méca-Sud/i, /Distrimed/i, /chapitre \d+/i, /\bp\. ?\d+/, /\bchapter \d+/i];
// Pages du livre ACT100 citées par les cartes ; en anglais, « FR » désigne le livre français, plus complet aux chapitres 6 et 7
const LISTE_PAGES = 'p\\. \\d+(?:-\\d+)?(?:, \\d+(?:-\\d+)?)*';
const PAGES = new RegExp(`^${LISTE_PAGES}$`), PAGES_EN = new RegExp(`^(?:${LISTE_PAGES}(?: · FR ${LISTE_PAGES})?|FR ${LISTE_PAGES})$`);
const PHASES_MES = ['Discover', 'Prepare', 'Explore', 'Realize', 'Deploy', 'Run'];

const RACINE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const GITHUB = !!process.env.GITHUB_ACTIONS;
const erreurs = [], avertissements = [];

const rel = f => relative(RACINE, f).split('\\').join('/');
function signaler(liste, niveau, fichier, ligne, message) {
  liste.push({ fichier, ligne, message });
  const ou = ligne ? `${fichier}, ligne ${ligne}` : fichier;
  console.log(`${niveau === 'error' ? 'ERREUR' : 'ATTENTION'}  ${ou} : ${message}`);
  // annotation affichée par GitHub sur le fichier en cause
  if (GITHUB) console.log(`::${niveau} file=${fichier}${ligne ? `,line=${ligne}` : ''}::${message}`);
}
const erreur = (f, l, m) => signaler(erreurs, 'error', f, l, m);
const attention = (f, l, m) => signaler(avertissements, 'warning', f, l, m);

// Numéro de la première ligne qui contient le texte cherché (1 si introuvable).
function ligneDe(texte, cherche, apres = '') {
  const i = texte.indexOf(cherche, apres ? Math.max(0, texte.indexOf(apres)) : 0);
  return i < 0 ? 1 : texte.slice(0, i).split('\n').length;
}

// Lit un JSON ; en cas d'erreur de syntaxe, donne la ligne et la colonne.
function lireJSON(chemin) {
  const f = rel(chemin);
  if (!existsSync(chemin)) { erreur(f, 0, 'fichier introuvable'); return null; }
  const texte = readFileSync(chemin, 'utf8');
  try { return { texte, data: JSON.parse(texte) }; }
  catch (e) {
    let ligne = 0, col = 0;
    const lc = e.message.match(/line (\d+) column (\d+)/);
    const pos = e.message.match(/position (\d+)/);
    if (lc) { ligne = +lc[1]; col = +lc[2]; }
    else if (pos) { const avant = texte.slice(0, +pos[1]).split('\n'); ligne = avant.length; col = avant.at(-1).length + 1; }
    erreur(f, ligne, `JSON mal formé${col ? `, colonne ${col}` : ''} (virgule, guillemet ou accolade en trop ou manquante). Détail : ${e.message}`);
    return null;
  }
}

// 1. Tous les JSON du site sont bien formés
const jsons = ['documents.json', 'glossaire.json', ...(existsSync(join(RACINE, 'glossaire.en.json')) ? ['glossaire.en.json'] : []),
  ...readdirSync(join(RACINE, 'shared', 'libelles')).filter(f => f.endsWith('.json')).map(f => `shared/libelles/${f}`),
  ...readdirSync(join(RACINE, 'frises')).filter(f => f.endsWith('.json')).map(f => `frises/${f}`)];
const J = {};
for (const f of jsons) J[f] = lireJSON(join(RACINE, f));

// Libellés français, aplatis en « cle.sous-cle »
const LIB = {};
const LIB_OK = !!J['shared/libelles/fr.json']; // si le fichier est illisible, on ne contrôle pas les textes (erreur déjà signalée)
(function aplatir(o, p) { for (const [k, v] of Object.entries(o || {})) { const c = p ? `${p}.${k}` : k; if (v && typeof v === 'object') aplatir(v, c); else LIB[c] = v; } })(J['shared/libelles/fr.json']?.data, '');

// 2. Manifeste des documents
const M = J['documents.json'];
const docs = M?.data?.documents || {};
if (M) {
  const f = 'documents.json';
  if (!M.data.documents) erreur(f, 1, 'bloc « documents » absent');
  for (const [cle, d] of Object.entries(docs)) {
    const l = ligneDe(M.texte, `"${cle}": {`);
    for (const champ of ['type', 'titre', 'description', 'fichier'])
      if (!d[champ]) erreur(f, l, `le document « ${cle} » n'a pas de champ « ${champ} »`);
    if (d.fichier && !/^https?:/.test(d.fichier)) {
      if (!existsSync(join(RACINE, d.fichier))) erreur(f, ligneDe(M.texte, `"${d.fichier}"`), `le fichier « ${d.fichier} » du document « ${cle} » n'existe pas`);
      if (/\.pdf$/i.test(d.fichier) && !/^documents\/[\w.-]+\.pdf$/.test(d.fichier))
        erreur(f, ligneDe(M.texte, `"${d.fichier}"`), `« ${d.fichier} » : un PDF doit être rangé dans documents/, avec un nom sans espace ni accent, sinon le lecteur refuse de l'ouvrir`);
    }
    if (LIB_OK && d.type && LIB['types.' + d.type] === undefined) erreur(f, l, `le type « ${d.type} » du document « ${cle} » n'a pas de libellé dans shared/libelles/fr.json (types)`);
    if (!existsSync(join(RACINE, 'apercus', `${cle}.jpg`))) attention(f, l, `pas d'aperçu apercus/${cle}.jpg : la carte s'affichera sans image`);
    if (d.langue === 'fr en' && !existsSync(join(RACINE, 'apercus', `${cle}.en.jpg`))) attention(f, l, `pas d'aperçu anglais apercus/${cle}.en.jpg : la version anglaise montrera l'aperçu français`);
  }
  for (const [section, cles] of Object.entries(M.data.accueil || {}))
    for (const cle of cles) if (!docs[cle]) erreur(f, ligneDe(M.texte, `"${section}"`), `la section « ${section} » de l'accueil cite le document « ${cle} », absent du bloc « documents »`);
}

// 3. Glossaire
const G = J['glossaire.json'];
if (G) {
  const f = 'glossaire.json';
  const termes = G.data.termes;
  if (!Array.isArray(termes)) erreur(f, 1, 'tableau « termes » absent');
  const vus = new Set();
  for (const t of termes || []) {
    const l = ligneDe(G.texte, `"terme":${JSON.stringify(t.terme)}`);
    if (!t.terme || !t.definition) erreur(f, l, `un terme n'a pas de « terme » ou de « definition »`);
    if (vus.has(t.terme)) erreur(f, l, `le terme « ${t.terme} » est en double`); vus.add(t.terme);
    if (LIB_OK && LIB['categories.' + t.categorie] === undefined) erreur(f, l, `le terme « ${t.terme} » a une catégorie inconnue : « ${t.categorie} » (attendu : meth, proc, tech, data, test, run, agile)`);
    for (const k of t.documents || []) if (!docs[k]) erreur(f, l, `le terme « ${t.terme} » cite le document « ${k} », absent de documents.json`);
  }
}

// 4. Frises : chaque page pointe vers un JSON cohérent
for (const page of readdirSync(join(RACINE, 'frises')).filter(f => f.endsWith('.html'))) {
  const html = readFileSync(join(RACINE, 'frises', page), 'utf8');
  const m = html.match(/data-frise="([^"]+)"/);
  if (!m) { erreur(`frises/${page}`, 1, 'la page ne déclare pas de fichier de contenu (data-frise)'); continue; }
  const fj = `frises/${m[1]}`;
  if (!J[fj]) { if (!existsSync(join(RACINE, fj))) erreur(`frises/${page}`, ligneDe(html, 'data-frise'), `le fichier de contenu « ${fj} » n'existe pas`); continue; }
  const { texte, data: F } = J[fj];
  const E = F.etapes || {};
  for (const champ of ['titreOnglet', 'titre', 'exemple', 'chronologie', 'phases', 'etenduePhases', 'ordre', 'positions', 'gates', 'icones', 'etapes'])
    if (F[champ] === undefined) erreur(fj, 1, `champ « ${champ} » absent`);
  for (const [p, cles] of Object.entries(F.ordre || {})) for (const k of cles) if (!E[k]) erreur(fj, ligneDe(texte, `"${k}"`, '"ordre"'), `la phase ${p} de « ordre » cite l'étape « ${k} », absente de « etapes »`);
  for (const k of Object.keys(F.positions || {})) {
    if (!E[k]) erreur(fj, ligneDe(texte, `"${k}"`, '"positions"'), `« positions » cite l'étape « ${k} », absente de « etapes »`);
    if (!(F.icones || {})[k]) erreur(fj, ligneDe(texte, `"icones"`), `l'étape « ${k} » n'a pas d'icône dans « icones »`);
  }
  for (const k of Object.keys(F.gates || {})) if (!E[k]) erreur(fj, ligneDe(texte, `"${k}"`, '"gates"'), `« gates » cite « ${k} », absente de « etapes »`);
  const g = F.chronologie?.golive;
  if (g && !E[g.etape]) erreur(fj, ligneDe(texte, `"golive"`), `le go-live ouvre l'étape « ${g.etape} », absente de « etapes »`);
  if (F.phases && F.etenduePhases && F.phases.length !== F.etenduePhases.length) erreur(fj, ligneDe(texte, `"etenduePhases"`), `${F.phases.length} phases mais ${F.etenduePhases.length} entrées dans « etenduePhases »`);
  if (F.couleurs && F.phases && F.couleurs.length !== F.phases.length) erreur(fj, ligneDe(texte, `"couleurs"`), `${F.phases.length} phases mais ${F.couleurs.length} couleurs`);
  for (const [k, d] of Object.entries(E)) {
    const l = ligneDe(texte, `"${k}": {`);
    if (F.phases && !F.phases[d.p]) erreur(fj, l, `l'étape « ${k} » est rattachée à une phase inexistante (p = ${d.p})`);
    for (const champ of ['t', 'obj', 'act', 'pre', 'liv', 'own', 'r']) if (d[champ] === undefined) erreur(fj, l, `l'étape « ${k} » n'a pas de champ « ${champ} »`);
  }
  if (!E.transverse) erreur(fj, 1, `étape « transverse » absente : le bandeau « En continu » n'ouvrirait rien`);
}

// 4 bis. Versions anglaises : chaque fichier .en.json reste aligné sur son fichier français
for (const fj of jsons.filter(f => /^frises\/.+\.en\.json$/.test(f))) {
  const ffr = fj.replace('.en.json', '.json');
  if (!J[fj] || !J[ffr]) { if (!existsSync(join(RACINE, ffr))) erreur(fj, 1, `pas de fichier français correspondant (${ffr})`); continue; }
  const E = J[fj].data, F = J[ffr].data, t = J[fj].texte;
  const memes = (a, b) => JSON.stringify(Object.keys(a || {})) === JSON.stringify(Object.keys(b || {}));
  if (!memes(E.etapes, F.etapes)) erreur(fj, ligneDe(t, '"etapes"'), `les étapes ne sont pas les mêmes que dans ${ffr}`);
  for (const champ of ['ordre', 'positions', 'gates', 'icones', 'etenduePhases'])
    if (JSON.stringify(champ === 'positions' ? Object.values(E[champ] || {}).map(v => v.slice(0, 2)) : champ === 'gates' ? Object.values(E[champ] || {}).map(v => v[0]) : E[champ])
      !== JSON.stringify(champ === 'positions' ? Object.values(F[champ] || {}).map(v => v.slice(0, 2)) : champ === 'gates' ? Object.values(F[champ] || {}).map(v => v[0]) : F[champ]))
      erreur(fj, ligneDe(t, `"${champ}"`), `« ${champ} » diffère de ${ffr} : la chronologie anglaise ne correspondrait plus`);
  if ((E.phases || []).length !== (F.phases || []).length) erreur(fj, ligneDe(t, '"phases"'), `nombre de phases différent de ${ffr}`);
  for (const [k, d] of Object.entries(E.etapes || {})) {
    const f = (F.etapes || {})[k]; if (!f) continue;
    for (const c of ['act', 'pre', 'liv', 'ai', 'r']) if ((d[c] || []).length !== (f[c] || []).length)
      erreur(fj, ligneDe(t, `"${k}": {`), `l'étape « ${k} » n'a pas le même nombre d'éléments dans « ${c} » qu'en français (${(d[c] || []).length} contre ${(f[c] || []).length})`);
  }
}
const GE = J['glossaire.en.json'];
if (GE && G) {
  const f = 'glossaire.en.json', te = GE.data.termes || [], tf = G.data.termes || [];
  if (te.length !== tf.length) erreur(f, 1, `${te.length} termes en anglais pour ${tf.length} en français`);
  te.forEach((t, i) => {
    const l = ligneDe(GE.texte, `"terme":${JSON.stringify(t.terme)}`);
    if (tf[i] && t.termeFr !== tf[i].terme) erreur(f, l, `le terme « ${t.terme} » est au rang ${i + 1} mais renvoie à « ${t.termeFr} », alors que le français a « ${tf[i].terme} » à ce rang`);
    if (!t.definition) erreur(f, l, `le terme « ${t.terme} » n'a pas de définition`);
    if (t.categorie !== (tf[i] || {}).categorie) erreur(f, l, `le terme « ${t.terme} » n'a pas la même catégorie qu'en français`);
    for (const k of t.documents || []) if (!docs[k]) erreur(f, l, `le terme « ${t.terme} » cite le document « ${k} », absent de documents.json`);
  });
}

// 4 ter. Libellés anglais : mêmes clés que le français ; langues et versions anglaises du manifeste
const LEN = J['shared/libelles/en.json'];
if (LEN && LIB_OK) {
  const cles = {}; (function a(o, p) { for (const [k, v] of Object.entries(o || {})) { const c = p ? `${p}.${k}` : k; if (v && typeof v === 'object') a(v, c); else cles[c] = v; } })(LEN.data, '');
  for (const c of Object.keys(LIB)) if (cles[c] === undefined) attention('shared/libelles/en.json', 1, `le texte « ${c} » n'existe pas en anglais : le français s'affichera`);
  for (const c of Object.keys(cles)) if (LIB[c] === undefined) erreur('shared/libelles/en.json', ligneDe(LEN.texte, `"${c.split('.').pop()}"`), `le texte « ${c} » n'existe pas en français`);
}
for (const [cle, d] of Object.entries(docs)) {
  const l = M ? ligneDe(M.texte, `"${cle}": {`) : 1;
  if (d.langue && !/^(fr|en|fr en)$/.test(d.langue)) erreur('documents.json', l, `langue « ${d.langue} » du document « ${cle} » : attendu fr, en ou « fr en »`);
  if (d.versionEn && !docs[d.versionEn]) erreur('documents.json', l, `le document « ${cle} » renvoie vers la version anglaise « ${d.versionEn} », absente du manifeste`);
  if (d.versionEn && docs[d.versionEn] && docs[d.versionEn].langue !== 'en') erreur('documents.json', l, `la version anglaise « ${d.versionEn} » du document « ${cle} » n'a pas la langue « en »`);
}

// 4 quater. Scripts et style versionnés (outils/version.mjs) : même numéro partout
{
  const versions = new Map();
  for (const p of ['index.html', 'lecteur.html', ...['frises', 'schemas'].flatMap(d => readdirSync(join(RACINE, d)).filter(f => f.endsWith('.html')).map(f => `${d}/${f}`))]) {
    const t = readFileSync(join(RACINE, p), 'utf8');
    for (const m of t.matchAll(/(?:src|href)="(?:\.\.\/)?(shared\/(?!pdfjs\/)[\w.-]+\.(?:js|css))(\?v=([\w.-]+))?"/g)) {
      if (!m[3]) erreur(p, ligneDe(t, m[1]), `« ${m[1]} » n'a pas de numéro de version : lancer node outils/version.mjs avant de publier`);
      else versions.set(m[3], (versions.get(m[3]) || []).concat(p));
    }
  }
  if (versions.size > 1) erreur('index.html', 1, `numéros de version différents selon les pages (${[...versions.keys()].join(', ')}) : lancer node outils/version.mjs`);
}

// 4 quater bis. Flux logistiques : chaque étape a un libellé court (mini-parcours de la popup, US-068)
for (const f of readdirSync(join(RACINE, 'schemas')).filter(x => /^flux-.*\.html$/.test(x)).map(x => `schemas/${x}`)) {
  const t = readFileSync(join(RACINE, f), 'utf8');
  const m = t.match(/<script type="application\/json" id="flux-data">([\s\S]*?)<\/script>/);
  if (!m) { erreur(f, 1, 'contenu du flux (id="flux-data") introuvable'); continue; }
  let D; try { D = JSON.parse(m[1]); } catch (e) { erreur(f, ligneDe(t, 'flux-data'), `JSON du flux mal formé : ${e.message}`); continue; }
  (D.steps || []).forEach((st, i) => { if (!st.court) erreur(f, ligneDe(t, 'flux-data'), `étape ${i + 1} (« ${st.t} ») sans libellé court ("court")`); });
  for (const k of ['play', 'close', 'mini', 'keys']) if (!D.ui || !D.ui[k]) erreur(f, ligneDe(t, 'flux-data'), `texte d'interface « ui.${k} » absent`);
}

// 4 quinquies. Couleurs : seulement dans shared/theme.css (les JSON de données ne sont pas concernés)
for (const f of ['index.html', 'lecteur.html', ...['frises', 'schemas'].flatMap(d => readdirSync(join(RACINE, d)).filter(x => x.endsWith('.html')).map(x => `${d}/${x}`)),
  ...readdirSync(join(RACINE, 'shared')).filter(x => /\.(js|css)$/.test(x) && x !== 'theme.css').map(x => `shared/${x}`)]) {
  const t = readFileSync(join(RACINE, f), 'utf8');
  for (const m of t.matchAll(/(?<![\w&"'(=])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g))
    erreur(f, ligneDe(t, m[0]), `couleur ${m[0]} écrite en dur : la déclarer dans shared/theme.css et utiliser sa variable`);
}

// 4 sexies. Polices hébergées sur le site : aucun appel à Google Fonts
for (const f of ['index.html', 'lecteur.html', ...['frises', 'schemas'].flatMap(d => readdirSync(join(RACINE, d)).filter(x => x.endsWith('.html')).map(x => `${d}/${x}`)),
  ...readdirSync(join(RACINE, 'shared')).filter(x => /\.(js|css)$/.test(x)).map(x => `shared/${x}`)]) {
  const t = readFileSync(join(RACINE, f), 'utf8');
  const m = t.match(/fonts\.(googleapis|gstatic)\.com/);
  if (m) erreur(f, ligneDe(t, m[0]), `appel à ${m[0]} : les polices IBM Plex sont hébergées dans shared/polices/`);
}
for (const m of readFileSync(join(RACINE, 'shared', 'theme.css'), 'utf8').matchAll(/url\("(polices\/[^"]+)"\)/g))
  if (!existsSync(join(RACINE, 'shared', m[1]))) erreur('shared/theme.css', 1, `la police « ${m[1]} » n'existe pas`);

// 4 septies. Schémas : chaque **terme** du contenu existe dans le glossaire (il ouvre sa définition)
if (G?.data?.termes) {
  const sansAccent = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  // pages anglaises (-en.html) : contre glossaire.en.json, termes et nom français affiché (nomFr)
  const NOMS = { fr: G.data.termes.map(t => sansAccent(t.terme)),
    en: (J['glossaire.en.json']?.data?.termes || []).flatMap(t => [t.terme, t.nomFr].filter(Boolean)).map(sansAccent) };
  const trouve = (x, noms) => noms.some(n => n === x || n.startsWith(x) || x.startsWith(n) || n.endsWith(' ' + x));
  for (const f of readdirSync(join(RACINE, 'schemas')).filter(f => f.endsWith('.html'))) {
    const t = readFileSync(join(RACINE, 'schemas', f), 'utf8'), en = f.endsWith('-en.html');
    for (const m of new Set([...t.matchAll(/\*\*(.+?)\*\*/g)].map(m => m[1])))
      if (!trouve(sansAccent(m), en ? NOMS.en : NOMS.fr)) erreur(`schemas/${f}`, ligneDe(t, `**${m}**`), `le terme « ${m} » n'est pas dans ${en ? 'glossaire.en.json' : 'glossaire.json'} : son lien vers le glossaire ne trouvera rien`);
  }
}

// 4 octies. Mises en situation (lot 9) : cas complets, phases connues, numéros 1 à N sans trou, liens vivants, noms retirés
{
  const pages = readdirSync(join(RACINE, 'schemas')).filter(f => /^mises-en-situation(-en)?\.html$/.test(f));
  const parPage = {};
  for (const page of pages) {
    const f = `schemas/${page}`, t = readFileSync(join(RACINE, f), 'utf8');
    const m = t.match(/<script type="application\/json" id="ecc-data">([\s\S]*?)<\/script>/);
    if (!m) { erreur(f, 1, 'contenu des cas (id="ecc-data") introuvable'); continue; }
    let D; try { D = JSON.parse(m[1]); } catch (e) { erreur(f, ligneDe(t, 'ecc-data'), `JSON des cas mal formé : ${e.message}`); continue; }
    for (const re of INTERDITS_MES) { const x = t.match(re); if (x) erreur(f, ligneDe(t, x[0]), `« ${x[0]} » : nom ou renvoi retiré des mises en situation (voir INTERDITS_MES en tête de verifier.mjs)`); }
    const cas = D.cas || [], nums = cas.map(c => c.n);
    parPage[page] = cas;
    if (!cas.length) erreur(f, ligneDe(t, 'ecc-data'), 'aucun cas');
    for (const c of cas) {
      const l = ligneDe(t, `"n":${c.n},`), nom = `cas ${c.n ?? '?'}`;
      for (const champ of ['n', 'titre', 'court', 'ctx', 'qui', 'ph', 'cas', 'q', 'rep', 'decide', 'jamais', 'retenir', 'examen'])
        if (c[champ] === undefined || c[champ] === '' || (Array.isArray(c[champ]) && !c[champ].length)) erreur(f, l, `${nom} : champ « ${champ} » absent ou vide`);
      if (c.ph && !PHASES_MES.includes(c.ph)) erreur(f, l, `${nom} : phase « ${c.ph} » inconnue (attendu : ${PHASES_MES.join(', ')})`);
      for (const r of c.retenir || []) if (!['regle', 'fait', 'usage', 'verif'].includes(r[0])) erreur(f, l, `${nom} : statut « ${r[0]} » inconnu dans « À retenir » (attendu : regle, fait, usage, verif)`);
      for (const x of c.plus || []) {
        const [k, q] = x.split('?'), et = new URLSearchParams(q || '').get('etape');
        if (!docs[k]) { erreur(f, l, `${nom} : « Pour aller plus loin » cite le document « ${k} », absent de documents.json`); continue; }
        const fj = docs[k].fichier.replace(/\.html$/, '.json');
        if (et && J[fj] && !(J[fj].data.etapes || {})[et]) erreur(f, l, `${nom} : « ${x} » ouvre l'étape « ${et} », absente de ${fj}`);
      }
      if (c.renvoi && !nums.includes(c.renvoi)) erreur(f, l, `${nom} : renvoie au cas ${c.renvoi}, qui n'existe pas`);
    }
    for (const k of D.plus || []) if (!docs[k]) erreur(f, ligneDe(t, 'ecc-data'), `« Pour aller plus loin » de la page cite le document « ${k} », absent de documents.json`);
    for (const n of new Set(nums.filter((n, i) => nums.indexOf(n) !== i))) erreur(f, ligneDe(t, `"n":${n},`), `deux cas portent le numéro ${n}`);
    for (let n = 1; n <= nums.length; n++) if (!nums.includes(n)) erreur(f, ligneDe(t, 'ecc-data'), `le cas ${n} manque : les numéros doivent aller de 1 à ${nums.length} sans trou`);
  }
  const fr = parPage['mises-en-situation.html'], en = parPage['mises-en-situation-en.html'];
  if (fr && en) {
    const f = 'schemas/mises-en-situation-en.html', t = readFileSync(join(RACINE, f), 'utf8');
    if (JSON.stringify(fr.map(c => c.n)) !== JSON.stringify(en.map(c => c.n))) erreur(f, 1, 'les numéros de cas ou leur ordre diffèrent de la page française');
    // tout ce qui ne se traduit pas : phase, liens, renvoi, nombre de questions et de paragraphes, statuts de « À retenir »
    const forme = c => ({ phase: c.ph, 'Pour aller plus loin': c.plus, renvoi: c.renvoi, questions: c.q?.length, 'réponse modèle': c.rep?.map(r => r[1].split('\n').length), 'À retenir': c.retenir?.map(r => r[0]) });
    for (const c of en) {
      const x = fr.find(k => k.n === c.n); if (!x) continue;
      const a = forme(c), b = forme(x);
      for (const k of Object.keys(a)) if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) erreur(f, ligneDe(t, `"n":${c.n},`), `cas ${c.n} : « ${k} » diffère de la page française`);
    }
  }
  // liens « ?cas=N » des autres pages et accès directs de l'accueil : le cas doit exister
  if (fr) {
    const existe = n => fr.some(c => c.n === n);
    for (const p of ['index.html', 'documents.json', ...readdirSync(join(RACINE, 'schemas')).filter(x => x.endsWith('.html')).map(x => `schemas/${x}`)]) {
      const t = readFileSync(join(RACINE, p), 'utf8');
      for (const m of t.matchAll(/mises-en-situation(?:-en)?\.html\?cas=(\d+)/g)) if (!existe(+m[1])) erreur(p, ligneDe(t, m[0]), `lien vers le cas ${m[1]}, qui n'existe pas`);
    }
    for (const n of docs.mes?.acces || []) if (!existe(n)) erreur('documents.json', M ? ligneDe(M.texte, '"acces"') : 1, `l'accès direct de l'accueil vers le cas ${n} ne mène à rien`);
  }
}

// 4 nonies. SAP Activate en schémas (FR et EN) : 7 chapitres, cartes complètes, id uniques, pages du livre, titres des mises en situation à jour
{
  const parLangue = {};
  for (const en of [false, true]) {
  const suf = en ? '-en' : '', f = `schemas/activate-en-schemas${suf}.html`;
  if (existsSync(join(RACINE, f))) {
    const t = readFileSync(join(RACINE, f), 'utf8'), m = t.match(/<script type="application\/json" id="ecc-data">([\s\S]*?)<\/script>/);
    let D = null;
    if (!m) erreur(f, 1, 'contenu des chapitres (id="ecc-data") introuvable');
    else try { D = JSON.parse(m[1]); } catch (e) { erreur(f, ligneDe(t, 'ecc-data'), `JSON des chapitres mal formé : ${e.message}`); }
    if (D) {
      // les quatre premiers interdits sont des noms ; les renvois au livre par page sont voulus ici
      for (const re of INTERDITS_MES.slice(0, 4)) { const x = t.match(re); if (x) erreur(f, ligneDe(t, x[0]), `« ${x[0]} » : nom retiré du site`); }
      let cas = []; try { cas = JSON.parse(readFileSync(join(RACINE, `schemas/mises-en-situation${suf}.html`), 'utf8').match(/id="ecc-data">([\s\S]*?)<\/script>/)[1]).cas; } catch { /* signalé en 4 octies */ }
      const cartesDe = b => b.groups ? b.groups.flatMap(g => g[1]) : b.items || [];
      const toutes = D.chapitres.flatMap(c => c.blocks.flatMap(cartesDe)), vus = new Set();
      if (D.chapitres.length !== 7) erreur(f, ligneDe(t, 'ecc-data'), `${D.chapitres.length} chapitres au lieu de 7`);
      for (const c of [D.gate, ...toutes]) {
        const l = ligneDe(t, `["${c[0]}",`);
        if (vus.has(c[0])) erreur(f, l, `la carte « ${c[0]} » est en double`); vus.add(c[0]);
        if (!c[1] || !c[3] || !c[4]) erreur(f, l, `la carte « ${c[0]} » n'a pas de titre, de texte ou de piège d'examen`);
        if (!(en ? PAGES_EN : PAGES).test(c[5] || '')) erreur(f, l, `la carte « ${c[0]} » a une page mal écrite : « ${c[5]} » (attendu : p. 10-11, 54${en ? ' · FR p. 45' : ''})`);
        if (!c[6]) continue;
        const x = cas.find(k => k.n === c[6]);
        if (!x) erreur(f, l, `la carte « ${c[0]} » renvoie au cas ${c[6]}, qui n'existe pas`);
        else if (D.mes[c[6]] !== x.titre) erreur(f, ligneDe(t, '"mes":'), `le titre du cas ${c[6]} a changé dans les mises en situation : « ${x.titre} »`);
      }
      for (const b of D.chapitres.flatMap(c => c.blocks)) {
        const l = ligneDe(t, `"h":${JSON.stringify(b.h)}`);
        if (!['row', 'grid', 'stack', 'groups'].includes(b.kind)) erreur(f, l, `« ${b.h} » : type de schéma « ${b.kind} » inconnu`);
        if (b.hot && !cartesDe(b).some(x => x[0] === b.hot)) erreur(f, l, `« ${b.h} » met en avant la carte « ${b.hot} », absente du schéma`);
        if (b.niv && b.niv.length !== cartesDe(b).length) erreur(f, l, `« ${b.h} » : il faut autant de niveaux (niv) que de cartes`);
      }
      parLangue[en ? 'en' : 'fr'] = { D, t, f, toutes };
      const cle = en ? 'actSEN' : 'actS', n = ((en ? docs.actSEN?.en?.description : docs.actS?.description) || '').match(/(\d+) (?:cartes|cards)/);
      if (n && +n[1] !== toutes.length) erreur('documents.json', M ? ligneDe(M.texte, `"${cle}": {`) : 1, `la description annonce ${n[1]} cartes, la page en compte ${toutes.length}`);
    }
  }
  }
  // la page anglaise garde les identifiants, l'ordre, le dessin et les mises en situation de la page française
  const { fr, en } = parLangue;
  if (fr && en) {
    const cartes = x => [x.D.gate, ...x.toutes], a = cartes(fr), b = cartes(en);
    if (JSON.stringify(a.map(c => c[0])) !== JSON.stringify(b.map(c => c[0]))) erreur(en.f, 1, 'les cartes ou leur ordre diffèrent de la page française');
    const balises = h => ['p', 'li', 'tr', 'td', 'b'].map(x => h.split(`<${x}>`).length).join();
    for (const c of b) {
      const x = a.find(k => k[0] === c[0]); if (!x) continue;
      const l = ligneDe(en.t, `["${c[0]}",`);
      if (c[6] !== x[6]) erreur(en.f, l, `la carte « ${c[0]} » ne renvoie pas à la même mise en situation qu'en français`);
      if (!c[2] !== !x[2] || balises(c[3]) !== balises(x[3])) erreur(en.f, l, `la carte « ${c[0]} » n'a pas la même structure qu'en français (sous-titre, paragraphes, listes ou tableau)`);
    }
    const dessin = x => x.D.chapitres.map(c => [c.id, c.blocks.map(({ h, lead, items, groups, ...m }) => [m, !!lead, (groups || []).map(g => g[1].length)])]);
    if (JSON.stringify(dessin(fr)) !== JSON.stringify(dessin(en))) erreur(en.f, 1, 'le dessin des chapitres (blocs, colonnes, familles) diffère de la page française');
  }
}

// 4 decies. Pages en une seule langue : chaque page de schemas/ et son équivalent se renvoient l'un à l'autre (sélecteur FR / EN)
for (const d of Object.values(docs)) {
  if (!d.versionEn || !docs[d.versionEn] || !/^schemas\//.test(d.fichier)) continue;
  for (const [f, g, l] of [[d.fichier, docs[d.versionEn].fichier, 'en'], [docs[d.versionEn].fichier, d.fichier, 'fr']]) {
    if (!existsSync(join(RACINE, f))) continue;
    if (!readFileSync(join(RACINE, f), 'utf8').includes(`<link rel="alternate" hreflang="${l}" href="${g.replace('schemas/', '')}">`)) erreur(f, 1, `pas de lien vers « ${g} » (rel="alternate" hreflang="${l}") : le sélecteur FR / EN resterait sur la même page`);
  }
}

// 5. Chaque texte d'interface utilisé existe dans shared/libelles/fr.json
const sources = ['index.html', 'lecteur.html', ...['frises', 'schemas'].flatMap(d => readdirSync(join(RACINE, d)).filter(f => f.endsWith('.html')).map(f => `${d}/${f}`)),
  ...readdirSync(join(RACINE, 'shared')).filter(f => f.endsWith('.js')).map(f => `shared/${f}`)];
for (const f of sources) {
  const t = readFileSync(join(RACINE, f), 'utf8');
  const cles = [...t.matchAll(/data-t(?:-aria|-placeholder)?="([\w.]+)"/g), ...t.matchAll(/\bT\('([\w.]+)'/g)].map(m => m[1]);
  // une clé qui finit par « . » est complétée à l'exécution (types., categories.) : contrôlée plus haut
  if (LIB_OK) for (const c of new Set(cles)) if (!c.endsWith('.') && LIB[c] === undefined) erreur(f, ligneDe(t, c), `le texte « ${c} » n'existe pas dans shared/libelles/fr.json`);
}

console.log(erreurs.length
  ? `\n${erreurs.length} erreur(s), ${avertissements.length} avertissement(s). Corriger les erreurs : le site risque d'afficher une page vide ou un lien cassé.`
  : `\nAucune erreur (${jsons.length} fichiers JSON, ${Object.keys(docs).length} documents, ${G?.data?.termes?.length ?? 0} termes contrôlés${avertissements.length ? `, ${avertissements.length} avertissement(s)` : ''}).`);
process.exit(erreurs.length ? 1 : 0);
