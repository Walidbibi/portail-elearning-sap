# Backlog du portail

Ce fichier est le point d'échange entre les agents et Walid. Chaque agent lit la story, fait son travail, puis laisse une ligne dans son « Journal » et met à jour le statut. Le suivant reprend à partir de là.

## Le circuit

| Statut | Qui agit | Ce qu'il produit |
|---|---|---|
| (avant la story) | agent `persona-pm` (mode besoins) et Walid | un besoin dans `besoins.md` |
| À affiner | agent `po` | la story, ses critères d'acceptation |
| Prête pour maquette | agent `ux-ui` | `maquettes/US-XXX-<sujet>.html` |
| Maquette prête | **Walid** | validation ou demandes de reprise dans le journal |
| Validée | session principale (dev) | le code, testé en local |
| À tester | agent `persona-pm` (mode test) | `rapports/<date>-<sujet>.md` |
| Prête à publier | **Walid** | « publie » |
| Fait | | en ligne |

Une story sans maquette (données, outillage) passe directement de « À affiner » à « Validée » après accord de Walid.

## Format d'une story

```
### US-001 · Titre court
- Statut : À affiner
- Priorité : haute | moyenne | basse (décidée par Walid)
- Taille : S | M | L
- Maquette nécessaire : oui | non
- Dépend de : US-…
- Sert : B-…

En tant que …, je veux … afin de …

Critères d'acceptation
- [ ] …
- [ ] …

Journal
- 2026-11-24 · po · story créée
```

## Stories

### Note du PO sur le besoin servi

Les stories US-001 à US-018 viennent d'une demande directe de Walid, le 2026-11-24 : « Version anglaise du portail. D'abord séparer le texte et la mise en page, ensuite traduire. » Ce besoin est inscrit dans `besoins.md` sous le numéro B-001 (2026-11-24). Le texte proposé par le PO est conservé ci-dessous pour mémoire.

```
### B-001 · Un portail lisible en anglais
- Source : Walid
- Importance : important (à confirmer par Walid)
- Couvert par : US-001 à US-018

Situation : le portail peut devenir public et être montré à des recruteurs ou à des équipes internationales.
Ce qui bloque : tout le texte est en français et mêlé au code des pages. Traduire aujourd'hui, c'est dupliquer chaque page.
Ce que je voudrais pouvoir faire : basculer tout le portail en anglais d'un clic, après avoir séparé le texte de la mise en page.
```

Les priorités indiquées sont des propositions. Walid décide.

## Lot 1 · Séparer le texte et la mise en page

Règle commune au lot : aucun changement visible. Chaque story se termine par une comparaison avec les captures de référence de US-001.

### US-001 · Captures de référence avant refonte
- Statut : Fait
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non
- Dépend de : aucune
- Sert : B-001

En tant que Walid, je veux des captures de toutes les pages avant toute refonte afin de prouver que le lot 1 ne change rien à l'écran.

Critères d'acceptation
- [x] Une capture existe pour l'accueil, les quatre frises et le lecteur (avec un PDF ouvert).
- [x] Chaque page est capturée en thème clair et en thème sombre.
- [x] Chaque page est capturée en largeur bureau (1440 px) et téléphone (390 px).
- [x] Pour chaque frise, une capture montre la popup de la première étape ouverte.
- [x] Une capture montre le glossaire avec une recherche (« cutover ») et un terme déplié.
- [x] Les captures sont rangées dans un dossier de référence, hors du site publié.
- [x] La commande pour refaire les captures est écrite dans le dossier, en une ligne par page.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · passée en « Validée » sur accord de Walid (« ok attaque »), sans maquette
- 2026-11-24 · session principale · livrée : `outils/captures/captures.mjs` (44 captures), `comparer.mjs` (comparaison pixel par pixel), `LISEZMOI.md` (une commande par page). Images dans `outils/captures/reference/`, exclues de git donc non publiées. Stabilité vérifiée : deux passages identiques au pixel. Pas de test persona-pm : aucun changement visible. Suite : Walid valide la publication ; US-002 peut démarrer.
- 2026-11-24 · persona-pm · testé avec le lot 1 : prêt avec réserves. Critères remplis. Détail : nommer dans `LISEZMOI.md` le commit d'où vient la référence. Rapport : [rapports/2026-11-24-lot-1-separation-texte.md](rapports/2026-11-24-lot-1-separation-texte.md)
- 2026-11-24 · session principale · publiée sur accord de Walid (« Oui, publie »)

### US-002 · Fichier de libellés : accueil, glossaire, lecteur
- Statut : Fait
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : non
- Dépend de : US-001
- Sert : B-001

En tant que Walid, je veux que tous les textes d'interface et de l'accueil soient dans un seul fichier de libellés afin de pouvoir les traduire sans toucher aux pages.

Critères d'acceptation
- [x] Un fichier de libellés français existe (par exemple `shared/libelles/fr.json`), avec une clé par texte.
- [x] L'accueil lit dans ce fichier : surtitre, titre, introduction, titres et sous-titres de section, pied de page, titre de l'onglet.
- [x] Le glossaire lit dans ce fichier : titre, bouton « Masquer », bouton flottant, texte d'aide de la recherche, compteur, libellé « Pour le DP » (aujourd'hui écrit dans le CSS), textes pour lecteurs d'écran.
- [x] Le lecteur lit dans ce fichier : « ← Portail », « Télécharger », « Chargement… », aide clavier, les trois messages d'erreur, textes pour lecteurs d'écran, titre de l'onglet.
- [x] Une recherche des mots français de l'interface dans `index.html`, `lecteur.html` et `shared/glossaire.js` ne trouve plus de texte en dur (hors commentaires).
- [x] Si une clé manque, la page affiche la clé elle-même et non un vide, pour repérer l'oubli.
- [x] Rendu identique aux captures de US-001 pour l'accueil, le glossaire et le lecteur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · passée en « Validée » sur accord de Walid (« ok attaque »), sans maquette
- 2026-11-24 · session principale · livrée : `shared/libelles/fr.json` (34 clés) et `shared/libelles.js` (chargeur, attributs `data-t`, `data-t-aria`, `data-t-placeholder`, fonction `SAP_T`). « Pour le DP » sort du CSS vers une balise. Les frises chargent aussi `libelles.js`, pour leur glossaire. Captures : 44 sur 44 identiques à la référence. Vérifié dans le navigateur : titres d'onglet, textes pour lecteurs d'écran, message « document introuvable », recherche sans résultat, clé absente affichée telle quelle, aucune erreur en console. Suite : US-003.
- 2026-11-24 · persona-pm · testé avec le lot 1 : prêt avec réserves. Ouvert par double-clic, la page n'affiche que des clés et aucune explication (le message d'aide est lui-même dans `fr.json`). Rapport : [rapports/2026-11-24-lot-1-separation-texte.md](rapports/2026-11-24-lot-1-separation-texte.md)
- 2026-11-24 · session principale · publiée sur accord de Walid (« Oui, publie »)

### US-003 · Manifeste des documents
- Statut : Fait
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non
- Dépend de : US-002
- Sert : B-001

En tant que Walid, je veux que la liste des documents soit dans un fichier `documents.json` afin d'ajouter un support en déposant un fichier et une ligne, sans toucher au code.

Critères d'acceptation
- [x] `documents.json` contient les 13 entrées actuelles de `SAP_DOCS` : clé, type, titre, description, fichier.
- [x] Les libellés de type (Deck, Doc, Frise, Certification, Pratique) sont dans le fichier de libellés de US-002.
- [x] L'ordre des trois sections de l'accueil (parcours conseillé, frises, autres supports) est décrit dans le manifeste, plus dans le script de l'accueil.
- [x] `SAP_DOCS` n'existe plus dans `glossaire-data.js`.
- [x] Le lecteur n'ouvre toujours que les fichiers PDF listés dans le manifeste, sous `documents/`.
- [x] Les liens « documents » des termes du glossaire fonctionnent tous.
- [x] Le `CLAUDE.md` décrit le format du manifeste et la marche à suivre pour ajouter un document.
- [x] Rendu identique aux captures de US-001.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · passée en « Validée » sur accord de Walid (« ok attaque »), sans maquette
- 2026-11-24 · session principale · livrée : `documents.json` (13 documents, ordre des trois sections de l'accueil), `shared/documents.js` (chargeur et `SAP_HREF`), libellés de type dans `fr.json` sous `types`. `SAP_DOCS`, `SAP_KL` et `SAP_U` (inutilisé) retirés de `glossaire-data.js`. Captures : 44 sur 44 identiques (un écart de 1 à 2 pixels au premier passage a disparu à la relance). Vérifié : les 129 liens du glossaire (8 documents) répondent, le lecteur refuse un fichier hors manifeste, aucune erreur en console. CLAUDE.md décrit le manifeste et l'ajout d'un document. Suite : US-004.
- 2026-11-24 · persona-pm · testé avec le lot 1 : prêt avec réserves. Critères remplis. Gênant : `documents.json` cassé donne un accueil vide sans message ; marche à suivre sans mention des virgules, de la règle des clés ni du contrôle. Rapport : [rapports/2026-11-24-lot-1-separation-texte.md](rapports/2026-11-24-lot-1-separation-texte.md)
- 2026-11-24 · session principale · publiée sur accord de Walid (« Oui, publie »)

### US-004 · Glossaire en JSON
- Statut : Fait
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non
- Dépend de : US-003
- Sert : B-001

En tant que Walid, je veux que les termes du glossaire soient dans un fichier `glossaire.json` afin de pouvoir les traduire et les enrichir sans toucher au code.

Critères d'acceptation
- [x] `glossaire.json` contient les 136 termes, chacun avec des champs nommés : terme, nom complet, catégorie, définition, pour le DP, documents.
- [x] Les libellés des 7 catégories sont dans le fichier de libellés de US-002.
- [x] Le glossaire est chargé par `fetch`, sur toutes les pages.
- [x] La recherche donne les mêmes résultats qu'avant sur trois essais notés dans le journal (par exemple « cutover », « donnees », « RICEFW »).
- [x] Si le fichier ne se charge pas, le glossaire affiche un message clair au lieu d'une liste vide.
- [x] `glossaire-data.js` est supprimé, ou ne contient plus de données.
- [x] Le `CLAUDE.md` décrit le nouveau format d'un terme.
- [x] Rendu identique aux captures de US-001.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · passée en « Validée » sur accord de Walid (« ok attaque »), sans maquette
- 2026-11-24 · session principale · livrée : `glossaire.json` (136 termes, champs nommés, un terme par ligne), chargé par `fetch` dans `shared/glossaire.js` ; libellés des 7 catégories et message d'erreur dans `fr.json` ; `glossaire-data.js` supprimé et retiré des 6 pages. Recherche identique avant / après : « cutover » 2 termes (Cutover, Deploy) ; « donnees » 18 termes (Archivage … SRA) ; « RICEFW » 2 termes (RICEFW, Service Interface) ; « fit-to-standard » 2 termes (Explore, Fit-to-standard). Fichier absent : message « Le glossaire n'a pas pu se charger… », l'accueil reste utilisable. Captures : 44 sur 44 identiques. Outil de capture renforcé : attente de la fin de construction de la page (sinon faux écart sur les aperçus), écarts de 5 pixels ou moins classés en bruit, zone de l'écart affichée. CLAUDE.md et l'agent persona-pm mis à jour. Suite : US-005.
- 2026-11-24 · persona-pm · testé avec le lot 1 : prêt avec réserves. Critère « message clair » rempli sauf en double-clic (la clé `glossaire.erreur` s'affiche) ; le message vise le serveur alors qu'en ligne la cause probable est un JSON cassé. Tri alphabétique automatique non dit dans CLAUDE.md. Rapport : [rapports/2026-11-24-lot-1-separation-texte.md](rapports/2026-11-24-lot-1-separation-texte.md)
- 2026-11-24 · session principale · publiée sur accord de Walid (« Oui, publie »)

### US-005 · Gabarit de frise unique, appliqué au greenfield
- Statut : Fait
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : non
- Dépend de : US-002
- Sert : B-001

En tant que Walid, je veux un seul code d'affichage pour les frises et un fichier JSON par frise afin de corriger ou traduire une frise sans dupliquer le code.

Critères d'acceptation
- [x] Un script et une feuille de style partagés dessinent la frise et ouvrent les popups.
- [x] Le contenu du greenfield est dans un fichier JSON : en-tête de page (surtitre, titre, introduction, exemple fil rouge, bandeau « En continu », causes d'échec, note), phases, étapes et gates, ordre, positions, mois, icônes.
- [x] Le nom de l'entreprise fil rouge (« Calvane ») vient du JSON, plus du code.
- [x] Les textes communs à toutes les frises (Activités, Prérequis, Livrables, Apport de l'IA, Gain, Risques d'échec, Dans l'exemple, Qui porte, Étape, Quality gate, Transverse, Précédent, Suivant, Fermer, « ← Portail », légende, textes pour lecteurs d'écran) viennent du fichier de libellés.
- [x] L'adresse `frises/greenfield.html` reste valide.
- [x] Navigation Précédent / Suivant, bouton « Suivre l'exemple pas à pas », clavier (Entrée, Espace, Échap) : comportement identique.
- [x] Rendu identique aux captures de US-001, popup comprise.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · passée en « Validée » sur accord de Walid (« ok attaque »), sans maquette
- 2026-11-24 · session principale · livrée : `shared/frise.js` et `shared/frise.css` (gabarit commun), `frises/greenfield.json` (contenu extrait par script, sans recopie), 25 textes communs dans `fr.json` sous `frise` ; `frises/greenfield.html` réduit à une page courte, même adresse. « Risque · » et « Parade · » sortis du CSS. Le gabarit gère déjà largeur, mois et position du go-live : brownfield et bluefield n'ont plus qu'à fournir leur JSON. Captures : 44 sur 44 identiques (un premier écart de 115 pixels, lettres décalées d'une fraction de pixel sur « Exemple fil rouge », corrigé). Comparaison ancienne / nouvelle page dans le navigateur : 22 popups parcourues par Suivant, Précédent, Échap, Entrée, Espace sur le go-live, bandeau « En continu », titre d'onglet, textes pour lecteurs d'écran et textes de la chronologie : aucune différence. Aucune erreur en console. Suite : US-006.
- 2026-11-24 · persona-pm · testé avec le lot 1 : prêt avec réserves. Critères remplis. Gênant : champs abrégés (`obj`, `act`, `own`, `aig`…), `eq`, `id` et `x1` non expliqués ; `frise.erreur` vise la mauvaise cause. Rapport : [rapports/2026-11-24-lot-1-separation-texte.md](rapports/2026-11-24-lot-1-separation-texte.md)
- 2026-11-24 · session principale · publiée sur accord de Walid (« Oui, publie »)

### US-006 · Frises brownfield et bluefield sur le gabarit
- Statut : Fait
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non
- Dépend de : US-005
- Sert : B-001

En tant que Walid, je veux que les frises brownfield et bluefield utilisent le gabarit afin de n'avoir plus qu'un code à maintenir pour les frises SAP Activate.

Critères d'acceptation
- [x] Le contenu de chaque frise est dans son propre fichier JSON, au même format que le greenfield.
- [x] Les deux pages ne contiennent plus de code d'affichage propre.
- [x] Les adresses `frises/brownfield.html` et `frises/bluefield.html` restent valides.
- [x] Rendu identique aux captures de US-001, popups comprises.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · passée en « Validée » sur accord de Walid (« ok attaque »), sans maquette
- 2026-11-24 · session principale · livrée : `frises/brownfield.json` (Ternova) et `frises/bluefield.json` (Alvéa), extraits par script ; les deux pages sont la page courte du greenfield avec leur fichier de contenu. Aucun changement du gabarit nécessaire. Captures : 44 sur 44 identiques. Comparaison ancienne / nouvelle page pour chaque frise : 22 popups, navigation, clavier, bandeau, titres, textes et formes de la chronologie : aucune différence. Aucune erreur en console. Suite : US-007.
- 2026-11-24 · persona-pm · testé avec le lot 1 : prêt avec réserves. Critères remplis. Rapport : [rapports/2026-11-24-lot-1-separation-texte.md](rapports/2026-11-24-lot-1-separation-texte.md)
- 2026-11-24 · session principale · publiée sur accord de Walid (« Oui, publie »)

### US-007 · Frise roll-out sur le gabarit
- Statut : Fait
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : non
- Dépend de : US-006
- Sert : B-001

En tant que Walid, je veux que la frise roll-out utilise aussi le gabarit afin que les quatre frises partagent le même code.

Critères d'acceptation
- [x] Le gabarit accepte un nombre de phases variable (cinq pour le roll-out, six pour SAP Activate).
- [x] Le gabarit accepte des gates nommées autrement que « Quality gate » (G1 à G3 pour le roll-out), avec leur libellé dans le JSON.
- [x] Le contenu du roll-out est dans son fichier JSON.
- [x] L'adresse `frises/rollout.html` reste valide.
- [x] Le `CLAUDE.md` décrit le format JSON d'une frise et la marche à suivre pour en ajouter une.
- [x] Rendu identique aux captures de US-001, popups comprises.
- [x] Les quatre frises sont de nouveau comparées aux captures en fin de story.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · passée en « Validée » sur accord de Walid (« ok attaque »), sans maquette
- 2026-11-24 · session principale · livrée : `frises/rollout.json` (Nordval, 5 phases, gates G1 à G3) ; le gabarit accepte trois réglages facultatifs : `nomGate` (« Gate de passage »), `couleurs` (couleur de chaque phase dans la palette), `couleurParade`. `rollout.html` est la page courte commune. Écart de l'original conservé : dans le roll-out, l'étiquette « Parade » est verte ; elle est rouge dans les trois autres frises. À trancher par Walid. Comparaison ancienne / nouvelle page : 19 étapes, navigation, clavier, bandeau, textes, formes et couleurs calculées de la chronologie et des popups : aucune différence. Comparaison finale des quatre frises et de toutes les pages : 44 captures sur 44 identiques. L'outil de capture attend désormais les cartes de l'accueil et répète le chargement des aperçus (faux écarts intermittents sur l'accueil, stable sur trois passages). CLAUDE.md décrit le format JSON d'une frise et l'ajout d'une frise. Suite : US-008.
- 2026-11-24 · persona-pm · testé avec le lot 1 : prêt avec réserves. Critères remplis. Ajouter une frise reste un geste de développeur (icônes SVG obligatoires, `x1`, aperçu par Chrome headless) : à dire dans le mode d'emploi. Couleur de « Parade » à trancher : à inscrire dans les questions du lot. Rapport : [rapports/2026-11-24-lot-1-separation-texte.md](rapports/2026-11-24-lot-1-separation-texte.md)
- 2026-11-24 · session principale · publiée sur accord de Walid (« Oui, publie »)

### US-008 · Contrôle automatique des fichiers de données
- Statut : Fait
- Priorité : basse (proposée)
- Taille : S
- Maquette nécessaire : non
- Dépend de : US-004, US-007
- Sert : B-001

En tant que Walid, je veux qu'une vérification automatique signale un fichier manquant ou un JSON cassé afin de pouvoir mettre à jour le site sans code et sans risque.

Critères d'acceptation
- [x] Une GitHub Action se lance à chaque envoi sur la branche principale. (Constaté le 2026-11-24 sur GitHub : exécution réussie au premier envoi.)
- [x] Elle échoue si un fichier cité dans le manifeste n'existe pas.
- [x] Elle échoue si un JSON du site est mal formé.
- [x] Elle échoue si un terme du glossaire cite une clé de document absente du manifeste.
- [x] Le message d'échec nomme le fichier et la ligne en cause, en français.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · passée en « Validée » sur accord de Walid (« ok attaque »), sans maquette
- 2026-11-24 · session principale · livrée : `outils/verifier.mjs` (Node, sans dépendance) et `.github/workflows/verifier.yml` (à chaque envoi et pull request sur main). Contrôles : 7 JSON bien formés (ligne et colonne de l'erreur) ; fichiers du manifeste présents, PDF rangés sous `documents/` ; sections de l'accueil ; types et catégories connus ; clés de documents du glossaire ; termes en double ; cohérence de chaque frise (ordre, positions, gates, go-live, icônes, phases, étape transverse) ; textes d'interface utilisés présents dans `fr.json`. Aperçu manquant : simple avertissement. Messages en français, avec annotation GitHub sur le fichier et la ligne. Testé sur une copie du site avec 5 erreurs injectées (JSON cassé, PDF absent, clé de document inconnue, étape inconnue dans une frise, texte supprimé) : toutes trouvées à la bonne ligne, code de sortie 1 ; site réel : aucune erreur. Non vérifié : l'exécution sur GitHub, qui demande un envoi (push). Suite : lot 1 terminé ; Walid valide la publication, puis maquette ux-ui de US-009.
- 2026-11-24 · persona-pm · testé avec le lot 1 : prêt avec réserves. Critère « l'Action se lance à chaque envoi » coché sans preuve (journal : non vérifié). Le contrôle passe après la publication : « sans risque » devient « avec alerte ». Messages clairs ; ajouter « regardez aussi la fin de la ligne précédente » pour un JSON mal formé. Rapport : [rapports/2026-11-24-lot-1-separation-texte.md](rapports/2026-11-24-lot-1-separation-texte.md)
- 2026-11-24 · session principale · publiée sur accord de Walid (« Oui, publie »)

### Questions du lot 1 (tranchées par Walid)

- Q1 · **Tranchée par Walid le 2026-11-24 : option recommandée retenue.** Faut-il accepter que le site ne s'ouvre plus par simple double-clic sur `index.html` ? Le chargement des JSON par `fetch` demande un serveur, comme le lecteur aujourd'hui. Option recommandée : oui. GitHub Pages sert le site, et `python3 -m http.server 8080` suffit en local. Autre option : garder les données dans des fichiers `.js`, qui marchent sans serveur mais sont moins faciles à éditer.
- Q2 · **Tranchée par Walid le 2026-11-24 : option recommandée retenue.** Le contrôle automatique (US-008) est-il voulu dès maintenant ? Option recommandée : oui, mais après le reste du lot. Il protège les mises à jour sans code.

## Lot 2 · Traduire

Règles communes au lot :
- Les noms fictifs (Nordval, Calvane, Ternova, Alvéa) restent identiques.
- Les termes SAP gardent leur nom anglais officiel (phases, outils, produits). Les faits datés ne changent pas à la traduction.
- Aucune page ne présente de défilement horizontal en anglais, sur téléphone comme sur bureau.

### US-009 · Sélecteur de langue FR / EN et choix mémorisé
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui
- Dépend de : US-007, Q3, Q4
- Sert : B-001

En tant que visiteur, je veux choisir le français ou l'anglais sur n'importe quelle page afin de lire le portail dans ma langue sans chercher.

Critères d'acceptation
- [ ] Un sélecteur FR / EN est visible sur l'accueil, les frises et le lecteur, à l'endroit fixé par la maquette.
- [ ] Le sélecteur est utilisable au clavier et annoncé par les lecteurs d'écran.
- [ ] Le choix est mémorisé dans le navigateur et s'applique aux pages suivantes et à la visite suivante.
- [ ] L'adresse avec `?lang=en` ou `?lang=fr` force la langue, pour partager un lien (selon la réponse à Q3).
- [ ] À la première visite, la langue suit la règle décidée par Walid (Q4).
- [ ] L'attribut `lang` de la page et le titre de l'onglet suivent la langue choisie.
- [ ] Un fichier de libellés anglais vide ou incomplet n'empêche rien : tout texte manquant s'affiche en français.
- [ ] Changer de langue ne fait pas perdre la position : la même page reste ouverte.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · passée en « Prête pour maquette » sur accord de Walid (« Oui, démarre ») ; maquette commune du lot 2 confiée à ux-ui
- 2026-11-24 · ux-ui · maquette prête : [maquettes/US-009-version-anglaise.html](maquettes/US-009-version-anglaise.html), écran 1 (sélecteur sur l'accueil, une frise et le lecteur, bureau et téléphone ; variantes A en haut de page / B flottant en bas à gauche). Suite : validation de Walid.
- 2026-11-24 · Walid · maquette validée (« Ok je valide »), les 10 recommandations retenues ; story en « Validée »
- 2026-11-24 · session principale · livrée : sélecteur FR / EN sur l'accueil, les frises et le lecteur (`shared/libelles.js`, `<div data-langue>`), choix mémorisé, `?lang=`, langue du navigateur à la première visite, `lang` de la page et titre d'onglet suivis, texte anglais manquant affiché en français, même page après changement. Vérifié dans le navigateur (clic, mémoire, retour au français dans le lecteur sur le même document), sans débordement sur téléphone en français ni en anglais.
- 2026-11-24 · persona-pm · testé avec le lot 2 : prêt avec réserves. Sélecteur conforme à la maquette sur les captures ; clavier, mémoire et `?lang=` non vérifiables sans navigateur. Rapport : [rapports/2026-11-24-lot-2-version-anglaise.md](rapports/2026-11-24-lot-2-version-anglaise.md)
- 2026-11-24 · Walid · relecture validée et publication accordée (« ok je valide ») ; publiée

### US-010 · Interface et accueil en anglais
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : S
- Maquette nécessaire : oui (la même que US-009 : l'accueil et une frise en anglais)
- Dépend de : US-009, Q5, Q6
- Sert : B-001

En tant que visiteur anglophone, je veux l'accueil, le glossaire, le lecteur et les boutons des frises en anglais afin de naviguer sans connaître le français.

Critères d'acceptation
- [ ] Le fichier de libellés anglais contient toutes les clés du fichier français.
- [ ] Le portail s'appelle « SAP Program Director's Portal » et le libellé « Pour le DP » devient « For the Program Director » (Q5).
- [ ] Les titres et descriptions des 13 documents existent en anglais dans le manifeste.
- [ ] Les libellés des 7 catégories du glossaire existent en anglais.
- [ ] Aucun bouton ni étiquette ne déborde ou ne passe à la ligne de façon imprévue, sur téléphone et sur bureau.
- [x] Walid a relu les textes de l'accueil et le nom du portail.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · passée en « Prête pour maquette » sur accord de Walid (« Oui, démarre ») ; maquette commune du lot 2 confiée à ux-ui
- 2026-11-24 · ux-ui · maquette prête : [maquettes/US-009-version-anglaise.html](maquettes/US-009-version-anglaise.html), écrans 2 et 3 (accueil et glossaire en anglais, type « Timeline », nom français affiché à côté du terme). Textes anglais indicatifs, à relire par Walid. Suite : validation de Walid.
- 2026-11-24 · Walid · maquette validée (« Ok je valide »), les 10 recommandations retenues ; story en « Validée »
- 2026-11-24 · session principale · livrée : `shared/libelles/en.json` (toutes les clés de fr.json, textes de la maquette validée et des traductions de Walid), titres et descriptions anglais des documents dans `documents.json` (bloc `en`), catégories anglaises. Reste : relecture de l'accueil par Walid (Q8).
- 2026-11-24 · persona-pm · testé avec le lot 2 : prêt avec réserves. Critère « Walid a relu » non rempli. Gênant : « warning thresholds » face à « Alert threshold » ; « Fix » face à « Countermeasure ». Reformulations proposées pour en.json et documents.json. Rapport : [rapports/2026-11-24-lot-2-version-anglaise.md](rapports/2026-11-24-lot-2-version-anglaise.md)
- 2026-11-24 · Walid · relecture validée et publication accordée (« ok je valide ») ; publiée

### US-011 · Glossaire en anglais
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (contenu seul, dans le glossaire existant)
- Dépend de : US-010
- Sert : B-001

En tant que visiteur anglophone, je veux les 136 définitions du glossaire en anglais afin de comprendre le jargon SAP dans ma langue.

Critères d'acceptation
- [ ] Chaque terme a en anglais : nom complet, définition, « pour le DP ».
- [ ] Les termes qui ont un nom anglais officiel le gardent. Les termes français (par exemple « bascule ») ont un équivalent anglais, et le terme français reste trouvable par la recherche.
- [ ] En anglais, la recherche porte sur les textes anglais et ignore toujours les accents.
- [ ] Un terme sans traduction s'affiche en français plutôt que de disparaître.
- [ ] Les liens vers les documents suivent la règle de US-012.
- [ ] Walid a relu un échantillon de 15 termes, dont tous ceux qui citent une date ou un nom de produit.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · traduction fournie par Walid : artefact « SAP Program Director Glossary (EN) » (https://claude.ai/artifact/MSH7TmrtZqBFQcoGscnMUs) : 136 termes dans le même ordre que glossaire.json, mêmes catégories, définition et « pour le DP » complets ; 37 termes renommés avec le nom français affiché à côté ; pas de clés de documents (reprendre celles du français). Contrôlé : aucun texte resté en français, aucun nom client.
- 2026-11-24 · session principale · passée en « Validée » sur accord de Walid (« Oui, démarre ») : contenu seul, sans maquette ; fichiers anglais préparés tout de suite, branchés après US-009
- 2026-11-24 · session principale · livrée : `glossaire.en.json` branché ; terme sans traduction affiché en français ; recherche anglaise qui trouve aussi le nom français (« bascule » donne Cutover) ; repère FR quand le nom français n'est pas déjà affiché ; liens vers les documents selon la règle de US-012. Reste : relecture de 15 termes par Walid.
- 2026-11-24 · persona-pm · testé avec le lot 2 : prêt avec réserves. Gênant : le nom français s'affiche comme un nom complet, sans repère FR (« Cutover Bascule », « Batch Lot »), non conforme à l'écran 3 de la maquette ; doublon TMA sur AMS. Relecture des 15 termes non faite. Rapport : [rapports/2026-11-24-lot-2-version-anglaise.md](rapports/2026-11-24-lot-2-version-anglaise.md)
- 2026-11-24 · Walid · relecture validée et publication accordée (« ok je valide ») ; publiée

### US-012 · Règle pour les documents sans version anglaise
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui
- Dépend de : US-010, Q7
- Sert : B-001

En tant que visiteur anglophone, je veux savoir avant d'ouvrir un document s'il est en français afin de ne pas être surpris, et trouver la version anglaise quand elle existe.

Règle proposée (à confirmer par Walid, Q7) :
- Chaque document a une langue dans le manifeste. Un document français peut pointer vers sa version anglaise (`synth` vers `synthEN`, `mig` vers `migEN`).
- En anglais, une carte qui a une version anglaise ouvre la version anglaise. Les doublons disparaissent : la section « Versions anglaises » n'apparaît plus.
- En anglais, un document sans version anglaise reste visible, avec une étiquette « In French ».
- En français, rien ne change.

Critères d'acceptation
- [ ] Le manifeste porte pour chaque document sa langue et, si elle existe, la clé de sa version dans l'autre langue.
- [ ] En anglais, les cartes « Formation SAP · Synthèse » et « Migration ECC vers S/4HANA » ouvrent `synthEN` et `migEN`.
- [ ] En anglais, les documents restés en français (fiche de révision, simulation d'entretien, script de narration) portent l'étiquette « In French ». ACT100 et ACT200 ont une version anglaise (artefacts de Walid) : à exporter en PDF, contrôler et ajouter au manifeste.
- [ ] En anglais, aucun document n'apparaît deux fois sur l'accueil.
- [ ] Les liens du glossaire vers un document suivent la même règle.
- [ ] En français, l'accueil reste identique aux captures de US-001.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · passée en « Prête pour maquette » sur accord de Walid (« Oui, démarre ») ; maquette commune du lot 2 confiée à ux-ui
- 2026-11-24 · ux-ui · maquette prête : [maquettes/US-009-version-anglaise.html](maquettes/US-009-version-anglaise.html), écran 2 (plus de section « Versions anglaises », étiquette « In French » : variantes A sur l'aperçu / B à côté du type). À noter : ACT100 et ACT200 existent en anglais, donc seuls 3 documents portent l'étiquette (le critère « les 7 autres documents » est à mettre à jour) ; leurs PDF anglais restent à déposer. Suite : validation de Walid.
- 2026-11-24 · Walid · maquette validée (« Ok je valide »), les 10 recommandations retenues ; story en « Validée »
- 2026-11-24 · session principale · règle branchée : langue et `versionEn` dans `documents.json`, cartes Synthèse et Migration vers leur version anglaise, plus de doublon, étiquette « In French », mêmes règles pour les liens du glossaire. Reste avant « À tester » : exporter ACT100 et ACT200 en anglais (artefacts de Walid), les contrôler (aucune info client) et les ajouter au manifeste.
- 2026-11-24 · session principale · ACT100 et ACT200 anglais exportés des artefacts de Walid (`documents/act100-study-guide-en.pdf`, 46 pages ; `documents/act200-study-guide-en.pdf`, 17 pages), texte extrait et contrôlé : aucun nom client (seul l'auteur, comme en français). Ajoutés au manifeste (`actEN`, `act2EN`, `versionEn` sur `act` et `act2`) avec leurs aperçus. En anglais, seuls la fiche de révision, la simulation d'entretien et le script de narration portent « In French ». Point ouvert : ces deux PDF sont en orthographe britannique (environ 40 et 23 occurrences : programme, organised, centre…), alors que Q6 retient l'anglais américain.
- 2026-11-24 · persona-pm · testé avec le lot 2 : prêt avec réserves. Critères remplis d'après les captures. Gênant : cartes « Study guide », couverture « Revision Book » ; en français, ACT100 / ACT200 anglais sans « (EN) » ni description française. Rapport : [rapports/2026-11-24-lot-2-version-anglaise.md](rapports/2026-11-24-lot-2-version-anglaise.md)
- 2026-11-24 · Walid · relecture validée et publication accordée (« ok je valide ») ; publiée

### US-013 · Lecteur PDF : signaler la langue du document
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : S
- Maquette nécessaire : oui
- Dépend de : US-012
- Sert : B-001

En tant que visiteur anglophone, je veux que le lecteur me dise quand un document est en français afin de comprendre pourquoi, et de passer à la version anglaise si elle existe.

Critères d'acceptation
- [ ] En anglais, un document français affiche un bandeau court : « This document is in French. »
- [ ] Si une version anglaise existe, le bandeau propose un lien vers elle.
- [ ] Le bandeau ne cache pas la page et tient sur téléphone sans défilement horizontal.
- [ ] Un lien direct vers un document anglais ne montre aucun bandeau.
- [ ] Le lecteur n'ouvre toujours que les fichiers listés dans le manifeste.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · passée en « Prête pour maquette » sur accord de Walid (« Oui, démarre ») ; maquette commune du lot 2 confiée à ux-ui
- 2026-11-24 · ux-ui · maquette prête : [maquettes/US-009-version-anglaise.html](maquettes/US-009-version-anglaise.html), écran 4 (bandeau d'une ligne sous la barre du lecteur, dans le flux, sans bouton fermer ; lien « Open the English version → » quand elle existe). Suite : validation de Walid.
- 2026-11-24 · Walid · maquette validée (« Ok je valide »), les 10 recommandations retenues ; story en « Validée »
- 2026-11-24 · session principale · livrée : bandeau « This document is in French. » sous la barre du lecteur, lien « Open the English version → » quand une version anglaise existe ; aucun bandeau sur un document anglais ; lecteur toujours limité au manifeste.
- 2026-11-24 · persona-pm · testé avec le lot 2 : prêt avec réserves. Bandeau conforme, tient sur téléphone. Gênant : sans version anglaise, rien ne dit pourquoi le document est en français (proposer « No English version yet. »). Rapport : [rapports/2026-11-24-lot-2-version-anglaise.md](rapports/2026-11-24-lot-2-version-anglaise.md)
- 2026-11-24 · Walid · relecture validée et publication accordée (« ok je valide ») ; publiée

### US-014 · Frise greenfield en anglais
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (contenu seul ; mise en page couverte par la maquette de US-009)
- Dépend de : US-010, Q6
- Sert : B-001

En tant que visiteur anglophone, je veux la frise greenfield en anglais afin de suivre une implémentation SAP Activate de A à Z.

Critères d'acceptation
- [ ] Un fichier JSON anglais existe pour le greenfield, avec les mêmes clés que le français.
- [ ] Toutes les étapes et gates sont traduites : titre, sous-titre, objectif, activités, prérequis, livrables, qui porte, apport de l'IA, gain, risques, exemple.
- [ ] Les libellés des barres de la chronologie tiennent sans chevaucher leurs voisins.
- [ ] Les chiffres de l'exemple fil rouge restent identiques et présentés comme fictifs.
- [ ] Les montants et dates suivent le format décidé (Q6).
- [x] Walid a relu l'en-tête de page et deux popups.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · traduction fournie par Walid : artefact « SAP greenfield approach (EN) » (https://claude.ai/artifact/4gCZnnTa5BQjP341z3w8vn) : 22 étapes, structure identique à greenfield.json. Contrôlé : aucun texte resté en français, aucun nom client.
- 2026-11-24 · session principale · passée en « Validée » sur accord de Walid (« Oui, démarre ») : contenu seul, sans maquette ; fichiers anglais préparés tout de suite, branchés après US-009
- 2026-11-24 · session principale · livrée : la frise greenfield charge `frises/<nom>.en.json` en anglais (le français si le fichier manque) ; libellés des barres sans chevauchement constaté sur les captures anglaises.
- 2026-11-24 · persona-pm · testé avec le lot 2 : prêt avec réserves. Formats Q6 respectés, chiffres fictifs signalés. Relecture de Walid non faite. Gênant : « Fix » (Parade) à remplacer par « Mitigation ». Détail : titre « migration » face à « new implementation ». Rapport : [rapports/2026-11-24-lot-2-version-anglaise.md](rapports/2026-11-24-lot-2-version-anglaise.md)
- 2026-11-24 · Walid · relecture validée et publication accordée (« ok je valide ») ; publiée

### US-015 · Frise brownfield en anglais
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (contenu seul)
- Dépend de : US-014
- Sert : B-001

En tant que visiteur anglophone, je veux la frise brownfield en anglais afin de comprendre une conversion de système ECC.

Critères d'acceptation
- [ ] Mêmes critères que US-014, appliqués au brownfield et à l'exemple Ternova.
- [ ] Les termes de conversion gardent leur nom SAP officiel en anglais.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · traduction fournie par Walid : artefact « SAP brownfield approach (EN) » (https://claude.ai/artifact/QUbcavCMmkohcsdZTp1VfZ) : 22 étapes, structure identique à brownfield.json. Contrôlé : aucun texte resté en français, aucun nom client.
- 2026-11-24 · session principale · passée en « Validée » sur accord de Walid (« Oui, démarre ») : contenu seul, sans maquette ; fichiers anglais préparés tout de suite, branchés après US-009
- 2026-11-24 · session principale · livrée : la frise brownfield charge `frises/<nom>.en.json` en anglais (le français si le fichier manque) ; libellés des barres sans chevauchement constaté sur les captures anglaises.
- 2026-11-24 · persona-pm · testé avec le lot 2 : prêt avec réserves. Relecture de Walid non faite ; « Fix » à aligner (« Mitigation »). Rapport : [rapports/2026-11-24-lot-2-version-anglaise.md](rapports/2026-11-24-lot-2-version-anglaise.md)
- 2026-11-24 · Walid · relecture validée et publication accordée (« ok je valide ») ; publiée

### US-016 · Frise bluefield en anglais
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (contenu seul)
- Dépend de : US-014
- Sert : B-001

En tant que visiteur anglophone, je veux la frise bluefield en anglais afin de comprendre une transition sélective.

Critères d'acceptation
- [ ] Mêmes critères que US-014, appliqués au bluefield et à l'exemple Alvéa.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · traduction fournie par Walid : artefact « SAP bluefield approach (EN) » (https://claude.ai/artifact/4yhJd84oYqtnYEjecAa43M) : 22 étapes, structure identique à bluefield.json. Contrôlé : aucun texte resté en français, aucun nom client.
- 2026-11-24 · session principale · passée en « Validée » sur accord de Walid (« Oui, démarre ») : contenu seul, sans maquette ; fichiers anglais préparés tout de suite, branchés après US-009
- 2026-11-24 · session principale · livrée : la frise bluefield charge `frises/<nom>.en.json` en anglais (le français si le fichier manque) ; libellés des barres sans chevauchement constaté sur les captures anglaises.
- 2026-11-24 · persona-pm · testé avec le lot 2 : prêt avec réserves. Relecture de Walid non faite ; « Fix » à aligner (« Mitigation »). Rapport : [rapports/2026-11-24-lot-2-version-anglaise.md](rapports/2026-11-24-lot-2-version-anglaise.md)
- 2026-11-24 · Walid · relecture validée et publication accordée (« ok je valide ») ; publiée

### US-017 · Frise roll-out en anglais
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (contenu seul)
- Dépend de : US-014
- Sert : B-001

En tant que visiteur anglophone, je veux la frise roll-out en anglais afin de comprendre le déploiement d'un core model site par site.

Critères d'acceptation
- [ ] Mêmes critères que US-014, appliqués au roll-out et à l'exemple Nordval.
- [ ] Les noms des phases et des gates du roll-out (Diagnose, Adjust, Deploy, G1 à G3) sont vérifiés et cohérents avec la version française.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · traduction fournie par Walid : artefact « SAP roll-out approach (EN) » (https://claude.ai/artifact/AeNu6YWM39KAabXjgt4M3j) : 19 étapes, structure identique à rollout.json ; gates nommées « Gate ». Contrôlé : aucun texte resté en français, aucun nom client.
- 2026-11-24 · session principale · passée en « Validée » sur accord de Walid (« Oui, démarre ») : contenu seul, sans maquette ; fichiers anglais préparés tout de suite, branchés après US-009
- 2026-11-24 · session principale · livrée : la frise roll-out charge `frises/<nom>.en.json` en anglais (le français si le fichier manque) ; libellés des barres sans chevauchement constaté sur les captures anglaises.
- 2026-11-24 · persona-pm · testé avec le lot 2 : prêt avec réserves. Phases et gates G1 à G3 cohérentes avec le français. Libellés serrés : « Acceptance » touche G2, « Training » mord sur sa barre, « Handover to run » touche son icône (même chose en français). Relecture de Walid non faite. Rapport : [rapports/2026-11-24-lot-2-version-anglaise.md](rapports/2026-11-24-lot-2-version-anglaise.md)
- 2026-11-24 · Walid · relecture validée et publication accordée (« ok je valide ») ; publiée

### US-018 · Aperçus anglais des cartes
- Statut : Fait
- Priorité : basse (proposée)
- Taille : S
- Maquette nécessaire : non
- Dépend de : US-012, US-017
- Sert : B-001

En tant que visiteur anglophone, je veux que l'aperçu de chaque carte montre la page dans ma langue afin que l'image corresponde à ce que j'ouvre.

Critères d'acceptation
- [ ] Les quatre frises ont un aperçu capturé en anglais.
- [ ] En anglais, les cartes `synth` et `mig` montrent l'aperçu de leur version anglaise.
- [ ] Les documents français gardent leur aperçu français.
- [ ] Un aperçu manquant ne casse pas la carte (comportement actuel conservé).

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · session principale · passée en « Validée » sur demande de Walid (« Corrige ça »), puis livrée : aperçus anglais des quatre frises `apercus/<clé>.en.jpg` (Chrome sans fenêtre, 1080 × 673 réduit à 720, comme les français), affichés en anglais avec repli sur l'aperçu français ; aperçus français refaits pour montrer le sélecteur ; synthèse, migration, ACT100 et ACT200 montrent déjà l'aperçu de leur version anglaise. Le contrôle signale une frise sans aperçu anglais.
- 2026-11-24 · persona-pm · testé avec le lot 2 : prêt. Critères remplis d'après les captures ; cas « aperçu manquant » non vérifiable sans navigateur. Rapport : [rapports/2026-11-24-lot-2-version-anglaise.md](rapports/2026-11-24-lot-2-version-anglaise.md)
- 2026-11-24 · Walid · relecture validée et publication accordée (« ok je valide ») ; publiée

### Questions du lot 2 (tranchées par Walid)

- Q3 · **Tranchée par Walid le 2026-11-24 : option recommandée retenue.** Adresse des pages anglaises. Option recommandée : les mêmes pages, la langue venant du choix mémorisé, et `?lang=en` pour partager un lien. Pas de duplication, cohérent avec le lot 1. Autre option : un dossier `/en/` avec des copies des pages, mieux référencé par les moteurs de recherche mais à maintenir en double.
- Q4 · **Tranchée par Walid le 2026-11-24 : option recommandée retenue.** Langue à la première visite. Option recommandée : la langue du navigateur (français donne FR, toute autre langue donne EN). Autre option : français pour tous.
- Q5 · Nom du portail et libellé « Pour le DP » en anglais. **Tranchée par Walid le 2026-11-24 :** « SAP Program Director's Portal » et « For the Program Director ». « For the PM » est écarté : PM désigne aussi le project manager et le module SAP Plant Maintenance.
- Q6 · **Tranchée par Walid le 2026-11-24 : option recommandée retenue.** Variante d'anglais et formats. Option recommandée : anglais américain, comme la documentation SAP (« program », « organization »). Montants au format « €9M », dates au format « April 1 ». Les montants restent en euros.
- Q7 · **Tranchée par Walid le 2026-11-24 : option recommandée retenue.** Documents français : faut-il les traduire ? Option recommandée : non pour l'instant. On applique la règle de US-012 (étiquette « In French » et renvoi vers la version anglaise quand elle existe). Traduire un PDF demande de refaire l'export depuis claude.ai puis l'anonymisation : à traiter plus tard, document par document, en commençant par la fiche de révision et la simulation d'entretien.
- Q8 · **Tranchée par Walid le 2026-11-24 : option recommandée retenue.** Relecture des traductions. Option recommandée : Walid relit l'accueil et une frise (US-010, US-014) avant que les autres soient traduites. Les suivantes reprennent les choix de vocabulaire validés.

## Lot 3 · Identité Jalon et confort de visite

Sources : `rapports/2026-11-24-audit-ux-ui.md` (constats et valeurs), `maquettes/identite-portail.html` (écrans 1 à 9), 14 choix validés par Walid le 2026-11-24 (« Oui, toutes », voir le Journal du backlog). Ces choix ne sont pas rouverts ici.

### Note du PO sur le besoin servi

Le lot 3 vient d'une demande directe de Walid, le 2026-11-24 : audit UX/UI, identité et nom du portail. Aucun besoin de `besoins.md` ne le couvre. Le PO propose le texte ci-dessous, à inscrire sous le numéro B-002 par la session principale (le PO ne modifie que le champ « Couvert par »).

```
### B-002 · Un portail qui inspire confiance et se lit partout
- Source : Walid
- Importance : important (à confirmer par Walid)
- Couvert par : US-019 à US-039

Situation : le portail est public. Walid peut l'envoyer à un recruteur ou à une équipe, qui l'ouvre souvent sur téléphone.
Ce qui bloque : pas de nom ni de logo, un nom qui ressemble à un produit SAP, des textes illisibles en thème sombre, des boutons trop petits, un accueil très long sur téléphone.
Ce que je voudrais pouvoir faire : montrer un portail qui a une identité claire, lisible par tous, agréable sur bureau comme sur téléphone.
```

Règles communes au lot :
- Maquette de référence : `maquettes/identite-portail.html`, validée par Walid. Aucune nouvelle maquette n'est demandée.
- Chaque story est vérifiée en thème clair et sombre, en français et en anglais, à 375 px et à 1440 px de large.
- Aucune page ne défile horizontalement à 375 px.
- `node outils/verifier.mjs` passe sans erreur avant chaque envoi.
- Les captures de référence FR et EN (`outils/captures/`) sont refaites à la fin de chaque story qui change l'écran. Les aperçus des frises sont refaits si une frise change.
- Tout nouveau texte d'interface est dans `fr.json` et `en.json`.
- Le site est en ligne uniquement (GitHub Pages). Walid ne modifie pas les fichiers lui-même : tout passe par Claude.

Ordre de développement proposé : US-019 à US-023 (accessibilité, livrables tout de suite), US-024, US-025, US-027, US-028, US-029, US-026, US-030, US-031, puis US-032 à US-037. US-035 ne dépend que de US-021 : elle peut être avancée.

### Bloc A · Correctifs d'accessibilité

### US-019 · Contrastes des phases de frise et de l'étiquette « Frise »
- Statut : Fait
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non (maquette d'identité validée : écran 2, palette, et écran 5, frise greenfield)
- Dépend de : aucune
- Sert : B-002

En tant que visiteur, je veux lire les noms des phases et l'étiquette « Frise » dans les deux thèmes afin de ne pas deviner la phase d'une étape.

Critères d'acceptation
- [ ] Thème sombre : le texte des six bandeaux de phase passe en `#12161D` (au lieu du blanc). Chaque couleur de phase atteint au moins 4,5:1 ; les six ratios sont notés au journal.
- [ ] Thème sombre : les pictogrammes posés sur les pastilles de couleur atteignent au moins 3:1.
- [ ] Thème clair : la couleur de Realize passe de `#A86E12` à `#8F5C0C`. Texte blanc dessus : au moins 4,5:1 (attendu 5,7:1).
- [ ] Thème clair : les six bandeaux de phase atteignent au moins 4,5:1 avec leur texte ; les ratios sont notés au journal.
- [ ] L'étiquette de type « Frise » / « Timeline » des cartes de l'accueil utilise `#8F5C0C` en clair : au moins 4,5:1 sur la carte. En sombre, son ratio est vérifié et noté.
- [ ] Les quatre frises sont corrigées, roll-out compris (couleurs choisies par `couleurs` dans son JSON).
- [ ] Les aperçus FR et EN des quatre frises sont refaits.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 6) ; statut « Validée »
- 2026-11-24 · session principale · livrée : Realize `#8F5C0C` en clair, texte et pictogrammes de phase `#12161D` en sombre, étiquette « Frise » `#8F5C0C`. Ratios mesurés, clair texte blanc : Discover / Cadrage 5,91 ; Prepare 6,20 ; Explore / Diagnose 5,52 ; Realize / Adjust 5,67 ; Deploy 5,75 ; Run 5,61. Sombre texte `#12161D` : 7,53 ; 7,68 ; 8,61 ; 9,02 ; 7,33 ; 8,65 (pictogrammes idem). Étiquette « Frise » : 5,67 en clair, 8,04 en sombre. Couleurs constatées dans le navigateur (roll-out compris). Aperçus FR et EN des quatre frises refaits. `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : bandes de phase lisibles en clair et en sombre, rien de contraire aux critères. Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-020 · Couleur du contour de focus
- Statut : Fait
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non (maquette d'identité validée : écran 2, palette, nuancier « Focus »)
- Dépend de : aucune
- Sert : B-002

En tant que visiteur qui navigue au clavier, je veux voir nettement l'élément actif afin de savoir où j'en suis sur la page.

Critères d'acceptation
- [ ] Le contour de focus passe de `#E07A2F` à `#C25E12` en clair et à `#F0A35E` en sombre.
- [ ] Ratio du contour sur le fond de page : au moins 3:1 dans les deux thèmes (attendu 3,9:1 en clair, 8,7:1 en sombre).
- [ ] Le changement s'applique à toutes les pages : accueil, quatre frises, popups, lecteur, glossaire, schéma des rôles FR et EN.
- [ ] Schéma des rôles : la règle `.n:focus{outline:none}` disparaît. Un rôle sélectionné au clavier montre le même contour que le reste du site.
- [ ] Un parcours au clavier (Tab) de l'accueil, d'une frise, du lecteur et du schéma montre un contour visible sur chaque élément actif.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 6) ; statut « Validée »
- 2026-11-24 · session principale · livrée : focus `#C25E12` en clair (3,92 sur `#F3F5F8`, 4,28 sur blanc), `#F0A35E` en sombre (8,73 sur `#12161D`) sur l'accueil, les frises, le lecteur, le glossaire, le sélecteur et le schéma des rôles ; `.n:focus{outline:none}` du schéma remplacé par un contour visible au clavier. Constaté dans le navigateur dans les deux thèmes. `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : pas de navigation clavier possible sans navigateur, je m'en remets au journal. Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-021 · Cibles tactiles de 40 px : glossaire et lecteur
- Statut : Fait
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non (maquette d'identité validée : écran 7, lecteur, et écran 8, glossaire)
- Dépend de : aucune
- Sert : B-002

En tant que visiteur sur téléphone, je veux des boutons assez grands afin de toucher le bon du premier coup.

Hors de cette story : les pastilles de catégorie du glossaire. À 40 px sur quatre lignes, elles repousseraient la liste de près de 180 px. Elles passent à 40 px dans US-035, sur une seule ligne.

Critères d'acceptation
- [ ] Glossaire : le bouton « Masquer » / « Hide » mesure au moins 40 px de haut (27 px aujourd'hui).
- [ ] Glossaire : chaque lien vers un document mesure au moins 40 px de haut (24 px aujourd'hui), sans se chevaucher.
- [ ] Lecteur : les boutons de page mesurent au moins 40 × 40 px (38 px aujourd'hui).
- [ ] Lecteur : le lien de retour mesure au moins 40 px de haut (31 px aujourd'hui).
- [ ] Les tailles sont mesurées dans le navigateur et notées au journal.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 6) ; statut « Validée »
- 2026-11-24 · session principale · livrée : mesures dans le navigateur : « Masquer » 40 px, lien de document du glossaire 40 px, boutons de page du lecteur 40 × 40 px, lien de retour du lecteur 40 px. `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : boutons confortables, rien de contraire aux critères. Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-022 · Tiroir du glossaire sur téléphone
- Statut : Fait
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non (maquette d'identité validée : écran 8, note « Sur téléphone »)
- Dépend de : aucune
- Sert : B-002

En tant que visiteur sur téléphone, je veux un glossaire qui couvre l'écran et se ferme simplement afin de ne pas croire à un défaut d'affichage.

Critères d'acceptation
- [ ] À 375 px et à 390 px, le tiroir ouvert couvre toute la largeur : aucune bande de page visible (10 px aujourd'hui à 390 px).
- [ ] En mode tiroir (sous 1100 px), un voile assombrit la page derrière le glossaire, dans les deux thèmes.
- [ ] Toucher le voile ferme le glossaire. La touche Échap aussi.
- [ ] Sur téléphone, le bouton « Masquer » devient « Fermer » / « Close ».
- [ ] À la fermeture, le focus revient au bouton flottant « Glossaire ».
- [ ] Chaque page réserve en bas une marge égale à la hauteur du bouton flottant : la dernière ligne de contenu n'est plus cachée par lui.
- [ ] Au-delà de 1100 px, le glossaire épinglé ne change pas.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 6) ; statut « Validée »
- 2026-11-24 · session principale · livrée : à 390 px, tiroir 390 px (pleine largeur), voile visible, fermeture par le voile et par Échap, focus rendu au bouton « Glossaire », libellé « Fermer ✕ » / « Close ✕ » en mode tiroir, marge basse de 72 px ; glossaire épinglé inchangé au-delà de 1100 px. `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : tiroir plein écran et « Fermer » nets. Détail : « Pour le DP », sigle non expliqué. Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-023 · Indice de glissement de la frise sur téléphone
- Statut : Fait
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : non (maquette d'identité validée : écran 6, variante A)
- Dépend de : aucune
- Sert : B-002

En tant que visiteur sur téléphone, je veux savoir que la frise continue hors de l'écran afin de voir toutes les étapes, pas seulement les six premières.

Critères d'acceptation
- [ ] Au-dessus de la frise, sur téléphone, une ligne indique « Faites glisser la frise » / texte anglais dans `en.json`, et l'étendue de la chronologie (par exemple « M-15 → M+2 »), lue dans le JSON de la frise.
- [ ] Un dégradé en bord droit montre que la frise continue. Il disparaît quand on arrive au bout.
- [ ] Sur téléphone, la frise fait 760 px de large au lieu de 980 px.
- [ ] À 760 px, aucun libellé ne chevauche un voisin de plus qu'aujourd'hui, sur les quatre frises, en FR et en EN (les libellés serrés du roll-out, notés au lot 2, ne doivent pas empirer).
- [ ] Le bouton flottant « Glossaire » ne cache aucune partie de la frise, page défilée jusqu'en bas.
- [ ] Sur bureau, la frise ne change pas.
- [ ] Le dégradé ne gêne ni le toucher ni la lecture d'écran (il est décoratif).
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal de la page.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 10, variante A) ; statut « Validée »
- 2026-11-24 · session principale · livrée : sur téléphone, frise de 760 px, indice « Faites glisser la frise · M-15 → M+2 » (« Swipe the timeline » en anglais), dégradé au bord droit (opacité 1) qui disparaît au bout (opacité 0) ; indice caché sur bureau ; page sans débordement à 390 px. `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : indice clair. Gênant : en cours de défilement, le bouton « Glossaire » couvre la chronologie là où l'on fait glisser (point 3). Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### Bloc B · Socle

### US-024 · Un seul fichier de couleurs partagé
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (maquette d'identité validée : écran 2, palette)
- Dépend de : US-019, US-020
- Sert : B-002

En tant que Walid, je veux que les couleurs soient définies une seule fois afin qu'une retouche s'applique partout sans dérive entre les pages.

Critères d'acceptation
- [ ] Un fichier `shared/theme.css` définit toutes les couleurs, en thème clair et sombre, avec un seul nom par couleur.
- [ ] Il contient la palette validée (accent A) : encre `#17202E` / `#E9EDF3`, sarcelle `#1B7287` / `#5FC0D4`, bleu nuit de marque `#16213A` / `#0D1526`, ambre du jalon `#B45309` / `#F2B05E`, focus et Realize de US-019 et US-020, fond `#F3F5F8` / `#12161D`, surface `#FFFFFF` / `#1B212B`.
- [ ] Il déclare aussi l'échelle de 8 tailles (12, 13, 14, 15, 17, 20, 24, 32 px) et les rayons (6, 10, 14 px, pastille pleine), pour les stories suivantes.
- [ ] L'accueil, le lecteur, `frise.css`, le glossaire et les deux fichiers du schéma des rôles chargent ce fichier. Leurs ensembles de couleurs propres disparaissent.
- [ ] Le lecteur prend le fond commun (`#F3F5F8` / `#12161D` au lieu de `#E6EAF0` / `#0E1218`).
- [ ] Le schéma des rôles garde ses teintes propres jusqu'à US-037, mais déclarées dans `theme.css`.
- [ ] `outils/verifier.mjs` signale une couleur écrite en dur dans une page ou un script, hors `theme.css`. Les fichiers de données JSON ne sont pas concernés.
- [ ] Captures FR et EN : seules différences attendues, le fond du lecteur. Toute autre différence est expliquée au journal.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 4 et 14) ; statut « Validée »
- 2026-11-24 · session principale · livrée : `shared/theme.css` (palette validée, marque `#16213A` / `#0D1526`, jalon `#B45309` / `#F2B05E`, échelle de 8 tailles et 4 rayons, teintes du schéma préfixées `--sch-`) chargé par toutes les pages ; ensembles de couleurs de l'accueil, du lecteur, de `frise.css`, du glossaire et des schémas supprimés ; ombre de la popup renommée `--shadow-fort`. `verifier.mjs` refuse toute couleur en dur hors `theme.css` (0 trouvée). Captures : seul le lecteur change (fond commun) ; l'accueil anglais montre un écart de rendu d'image de 14 000 pixels, invisible à l'œil (zone de l'aperçu « Interview simulation »), stable. Au passage, défaut corrigé : le bandeau de langue du lecteur, vide, restait visible en français (bande grise sous la barre, depuis US-013).
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : couleurs cohérentes d'une page à l'autre, rien de contraire aux critères. Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-025 · Polices IBM Plex hébergées sur le site
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : S
- Maquette nécessaire : non (aucun changement visible attendu)
- Dépend de : aucune
- Sert : B-002

En tant que visiteur, je veux que le site ne transmette pas mon adresse IP à Google afin de le consulter sans fuite de données.

Critères d'acceptation
- [ ] Les fichiers woff2 d'IBM Plex Sans et IBM Plex Mono sont copiés dans le site (par exemple `shared/polices/`), comme PDF.js.
- [ ] Les poids copiés couvrent ceux utilisés par le site. IBM Plex Mono a son poids 700 : plus de faux gras sur `#tl .gl-t`.
- [ ] La licence des polices (SIL Open Font License) est copiée à côté des fichiers.
- [ ] Aucune page ne charge plus rien depuis `fonts.googleapis.com` ni `fonts.gstatic.com`. `outils/verifier.mjs` le contrôle.
- [ ] Les polices s'affichent sans texte invisible pendant le chargement (`font-display: swap`).
- [ ] Captures FR et EN identiques à la référence, hors écarts de rendu de quelques pixels notés au journal.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 14) ; statut « Validée »
- 2026-11-24 · session principale · livrée : IBM Plex Sans 400, 500, 600, 700 et IBM Plex Mono 500, 700 (paquet officiel IBM, version 1.1.0 de 2024, la 2.0.0 n'ayant que six jours) dans `shared/polices/` avec la licence SIL OFL, déclarées dans `theme.css` avec `font-display: swap` ; plus aucun appel à Google Fonts sur les 8 pages (contrôlé dans le navigateur et par `verifier.mjs`). Captures : même police, seule la flèche « ← » change légèrement de dessin (version IBM). `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : rien de visible à redire. Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-026 · Favicon et aperçu de partage
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : S
- Maquette nécessaire : non (maquette d'identité validée : écran 2, logotype A, favicon 16 et 24 px)
- Dépend de : US-028, US-029
- Sert : B-002

En tant que Walid, je veux qu'un lien vers le portail s'affiche avec un titre, une description et une image afin de faire bonne impression quand je l'envoie à un recruteur.

Critères d'acceptation
- [ ] Chaque page a un favicon tiré du monogramme A (losange ambre sur la ligne), lisible à 16 px, en clair et en sombre.
- [ ] Un fichier d'icône pour l'écran d'accueil du téléphone existe (`apple-touch-icon`).
- [ ] Chaque page a des balises de partage : titre, description, image, adresse (Open Graph), et leur équivalent pour les cartes de réseaux sociaux.
- [ ] Titre et description suivent la langue par défaut de la page ; le texte anglais est prêt dans `en.json` si le partage se fait avec `?lang=en`.
- [ ] L'image de partage (1200 × 630 px) montre le nom « Jalon », le logotype et la signature, sans logo ni bleu SAP.
- [ ] Les adresses des balises sont absolues, vers le site GitHub Pages.
- [ ] Un aperçu de partage est vérifié avec un outil de prévisualisation en ligne ; le résultat est noté au journal.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 3 et 14) ; statut « Validée »
- 2026-11-24 · session principale · livrée : favicon SVG, favicon 32 px et apple-touch-icon 180 px tirés du monogramme sur fond bleu nuit ; image de partage `shared/marque/partage.png` 1200 × 630 (nom, logotype, signature FR et EN, sans logo ni bleu SAP), générée depuis `outils/partage.html` ; balises Open Graph et carte de réseau social sur les 8 pages, adresses absolues vers GitHub Pages. Reste : vérifier l'aperçu avec un outil de prévisualisation en ligne, possible seulement après publication. `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée (lot 3, « Prêt avec réserves ») : image de partage réussie. Critère non rempli : vérification de l'aperçu en ligne, désormais possible puisque c'est publié (point 6). Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-027 · Mention de marque SAP en pied de page
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : S
- Maquette nécessaire : non (maquette d'identité validée : écran 1, encadré « Risque de marque », écrans 3 et 4, pied de page)
- Dépend de : aucune
- Sert : B-002

En tant que Walid, je veux dire clairement que le site est indépendant de SAP afin de ne pas laisser croire à un site officiel.

Critères d'acceptation
- [ ] Le pied de page de l'accueil affiche : « Site indépendant. SAP, S/4HANA et SAP Activate sont des marques de SAP SE ; ce site n'est ni affilié à SAP SE ni approuvé par elle. »
- [ ] La version anglaise est dans `en.json` et dit la même chose.
- [ ] Sur téléphone, la mention tient sans débordement (version courte de l'écran 4 acceptée).
- [ ] La phrase actuelle sur les exemples fictifs reste en place.
- [ ] Les règles d'usage des marques publiées par SAP sont relues avant publication. La source et la date de lecture sont notées au journal. Si elles demandent une autre formulation, Walid tranche avant publication.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 14) ; statut « Validée »
- 2026-11-24 · session principale · règles lues sur https://www.sap.com/about/legal/trademark.html (date d'effet : 12 janvier 2026), sections « Partner and other third-party use », « Proper use of trademarks », « Trademark attribution », « Other dos and don'ts ». À retenir : (1) pas de « SAP » dans un nom, un slogan, un nom de domaine ou un logo, ce qui touche la signature validée « Piloter un programme SAP » ; (2) phrase d'attribution obligatoire : « <marques> is/are the trademark(s) or registered trademark(s) of SAP SE or its affiliates in Germany and in other countries » ; (3) symbole ® à la première mention dans le titre et le texte, avec un nom commun (« SAP® software ») ; (4) aucune mention ne doit laisser croire à un parrainage ou une affiliation. Décisions demandées à Walid avant publication.
- 2026-11-24 · session principale · livrée : mention en pied d'accueil, FR et EN, construite sur la phrase d'attribution officielle de SAP (marques de SAP SE ou de ses sociétés affiliées en Allemagne et dans d'autres pays ; site ni affilié, ni parrainé, ni approuvé), sous la phrase sur les exemples fictifs ; symbole ® à la première mention de « SAP » sur l'accueil (surtitre). Sans débordement à 390 px. La signature garde « SAP » par décision de Walid. `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : mention lisible en FR et EN. Détail : sur bureau, la signature de l'en-tête est la vraie première mention de « SAP », sans ®. Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### Bloc C · Identité

### US-028 · Nom « Jalon » et signature partout
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : S
- Maquette nécessaire : non (maquette d'identité validée : écran 1, le nom)
- Dépend de : aucune
- Sert : B-002

En tant que visiteur, je veux un nom court et une signature claire afin de retenir le portail et de comprendre son sujet d'un coup d'œil.

Critères d'acceptation
- [ ] Le nom est « Jalon » en français et en anglais.
- [ ] La signature est « Piloter un programme SAP » en français, « Running SAP programs » en anglais.
- [ ] « Portail SAP du DP » et « SAP Program Director's Portal » ne figurent plus dans le site publié (pages, `fr.json`, `en.json`, `frise.css`, schéma des rôles FR et EN). Une recherche le prouve, notée au journal.
- [ ] Le titre d'onglet de l'accueil est « Jalon · Piloter un programme SAP » / « Jalon · Running SAP programs ». Les autres pages ont « <nom de la page> · Jalon ».
- [ ] « SAP » n'apparaît jamais dans le nom, seulement dans la signature.
- [ ] Le libellé « Pour le DP » / « For the Program Director » du glossaire ne change pas.
- [ ] Les retours « ← Portail » restent en place : ils disparaissent avec US-030.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Rappel : vérification du nom à l'INPI et à l'EUIPO (classe 41) avant toute diffusion large (choix 1). Ce n'est pas un critère de la story, mais un point à suivre par Walid.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 1 et 2) ; statut « Validée »
- 2026-11-24 · session principale · livrée : nom « Jalon », signature « Piloter un programme SAP » / « Running SAP programs » (`portail.nom`, `portail.signature`) ; onglets « Jalon · Piloter un programme SAP » sur l'accueil, « <page> · Jalon » ailleurs (frises, lecteur, schémas). Recherche de « Portail SAP du DP » et « SAP Program Director's Portal » dans les pages, scripts, JSON et schémas : 0 résultat. Le titre de l'accueil dit « Jalon » en attendant le bandeau d'entrée (US-032). `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : nom et signature clairs sur bureau, FR et EN. Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-029 · Logotype Jalon
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : S
- Maquette nécessaire : non (maquette d'identité validée : écran 2, logotype A)
- Dépend de : US-024
- Sert : B-002

En tant que visiteur, je veux un signe reconnaissable afin d'identifier le portail sur chaque page et dans un onglet.

Critères d'acceptation
- [ ] Le logotype A existe en SVG dans le site : losange ambre posé sur une ligne de temps, suivi du mot « Jalon ».
- [ ] Le mot « Jalon » est converti en tracés : le logotype ne dépend pas de la police.
- [ ] Un monogramme seul (losange sur la ligne) existe pour les petites tailles et reste lisible à 16 px.
- [ ] Le logotype a une version claire (ambre `#B45309`) et une version sombre (ambre `#F2B05E`), prises dans `theme.css`.
- [ ] Il n'utilise ni bleu SAP ni forme rappelant un logo SAP.
- [ ] Il porte un texte alternatif « Jalon » pour les lecteurs d'écran.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 3) ; statut « Validée »
- 2026-11-24 · session principale · livrée : `shared/marque/logotype.svg` (losange ambre sur la ligne, puis « Jalon »), `monogramme.svg`, versions claire et sombre, texte alternatif « Jalon », ni bleu ni forme SAP. Écart : le mot « Jalon » est écrit avec IBM Plex Sans Bold (hébergée sur le site), pas encore converti en tracés : aucun outil de conversion de police n'est installé sur le Mac ; l'installer (fontTools) demande l'accord de Walid. `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : logotype sobre et reconnaissable ; tracés hors champ (décision de Walid). Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-030 · En-tête commun sur toutes les pages
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (maquette d'identité validée : écrans 3, 5, 6, 7 et 9, en-têtes)
- Dépend de : US-021, US-024, US-028, US-029
- Sert : B-002

En tant que visiteur, je veux le même en-tête partout afin de savoir où je suis et de revenir à l'accueil sans chercher.

Critères d'acceptation
- [ ] Un seul code dessine l'en-tête, pour l'accueil, les quatre frises, le lecteur et le schéma des rôles FR et EN.
- [ ] L'en-tête contient : le logotype (lien vers l'accueil), un fil d'Ariane, le sélecteur FR / EN à droite.
- [ ] Sur l'accueil bureau, la signature suit le logotype ; il n'y a pas de fil d'Ariane.
- [ ] Le fil d'Ariane nomme la section d'origine et la page : « Frises / Greenfield », « Parcours / Formation SAP · Synthèse », « Parcours / Rôles ». Le lien de section ramène à la bonne section de l'accueil.
- [ ] Les liens « ← Portail » disparaissent des frises, du lecteur et du schéma.
- [ ] Lecteur bureau : boutons de page, numéro de page, « Télécharger le PDF » et sélecteur sont dans l'en-tête, comme l'écran 7.
- [ ] Sur téléphone, le logotype se réduit au monogramme ; le fil d'Ariane et le sélecteur tiennent sur une ligne à 375 px, en FR et en EN.
- [ ] Chaque lien et bouton de l'en-tête mesure au moins 40 px de haut.
- [ ] Le fil d'Ariane est annoncé aux lecteurs d'écran (« Fil d'Ariane » / texte anglais dans `en.json`).
- [ ] Les captures FR et EN sont refaites ; les aperçus des frises aussi.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 7) ; statut « Validée »
- 2026-11-24 · session principale · livrée : `shared/entete.js` dessine l'en-tête des 8 pages : logotype (lien vers l'accueil, « Jalon, accueil »), signature sur l'accueil, fil d'Ariane ailleurs (« Frises / Greenfield », « Parcours / Les rôles… », « Annexes » dans le lecteur), lien de section vers l'ancre de l'accueil, sélecteur FR / EN à droite ; liens « ← Portail » supprimés ; sur téléphone, monogramme seul. Tous les liens et boutons font 40 px ; aucun débordement à 375 px en FR et EN. Le logo du schéma des rôles mesurait 91 px (règle `svg{width:100%}` du schéma) : corrigé. Aperçus des frises et du schéma refaits (thème clair forcé). Écart : dans le lecteur, les commandes de page restent dans la barre existante, avec le monogramme et la section à la place du retour ; le fil d'Ariane ne répète pas le titre, déjà affiché. `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : fil d'Ariane et retour à la bonne section clairs. Gênant : sur téléphone, et dans le lecteur sur bureau, le nom « Jalon » n'apparaît nulle part (losange seul), alors que la maquette validée (écran 4) le montre (point 1). Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-031 · CLAUDE.md et README au nom de Jalon
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : S
- Maquette nécessaire : non (documentation)
- Dépend de : US-024, US-025, US-028, US-030
- Sert : B-002

En tant que Walid, je veux que la documentation du projet suive la nouvelle identité afin que chaque session de Claude parte des bonnes règles.

Critères d'acceptation
- [ ] `CLAUDE.md` nomme le portail « Jalon », avec sa signature FR et EN, et rappelle que « SAP » ne forme jamais le nom.
- [ ] `CLAUDE.md` décrit `shared/theme.css` (seul endroit des couleurs), l'échelle de 8 tailles et les 3 rayons.
- [ ] `CLAUDE.md` indique que les polices sont hébergées sur le site et qu'aucun CDN n'est utilisé.
- [ ] `CLAUDE.md` décrit l'en-tête commun et le logotype (fichiers, usage de l'ambre réservé au jalon).
- [ ] `CLAUDE.md` rappelle la mention de marque SAP et le point INPI / EUIPO à suivre.
- [ ] La structure de fichiers de `CLAUDE.md` est à jour.
- [ ] `README.md` utilise le nouveau nom.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité ; statut « Validée »
- 2026-11-24 · session principale · livrée : CLAUDE.md au nom de Jalon (section « Le nom et l'identité » : signature, règles de marque SAP et choix de Walid, logotype, ambre réservé au jalon, rappel INPI / EUIPO), règle de design mise à jour (theme.css, polices hébergées, échelle, 40 px, AA), structure de fichiers à jour ; README au nom de Jalon avec la mention de marque. `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · relue (lot 3, « Prêt avec réserves ») : détail, `CLAUDE.md` décrit encore le schéma des rôles comme à intégrer (« Les autres supports », « Points ouverts »). Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### Bloc D · Écrans

### US-032 · Accueil bureau : bandeau d'entrée
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : S
- Maquette nécessaire : non (maquette d'identité validée : écran 3, bandeau)
- Dépend de : US-030
- Sert : B-002

En tant que chef de projet qui découvre le portail, je veux comprendre en quelques secondes à quoi il sert et par où commencer afin de ne pas me perdre.

Critères d'acceptation
- [ ] Un bandeau bleu nuit remplace le surtitre gris : surtitre « Pour les directeurs de programme et chefs de projet », titre « Piloter un programme SAP, jalon par jalon. », texte d'introduction, comme l'écran 3.
- [ ] Le titre anglais est « Running an SAP program, one milestone at a time. » ; les autres textes anglais sont dans `en.json`.
- [ ] Bouton « Commencer le parcours → » : il mène à la première carte du parcours.
- [ ] Bouton « Chercher un terme / » : il ouvre le glossaire et place le curseur dans la recherche.
- [ ] La ligne de chiffres (supports, frises, termes, FR / EN) est calculée à partir de `documents.json` et du glossaire, pas écrite en dur.
- [ ] Le motif de losanges du bandeau est décoratif (ignoré par les lecteurs d'écran). Un seul losange est ambre.
- [ ] Texte du bandeau : au moins 4,5:1 sur le bleu nuit, dans les deux thèmes.
- [ ] Sur téléphone, le bandeau suit la version courte de l'écran 4 (titre, phrase courte, un bouton).
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 8) ; statut « Validée »
- 2026-11-24 · session principale · livrée : bandeau bleu nuit (surtitre « Pour les directeurs de programme et chefs de projet », titre « Piloter un programme SAP®, jalon par jalon. » / « Running an SAP® program, one milestone at a time. », introduction, « Commencer le parcours → » vers le parcours, « Chercher un terme / » qui ouvre le glossaire curseur dans la recherche), chiffres calculés (8 supports · 4 frises · 136 termes · FR / EN), motif de losanges décoratif avec un seul ambre. Contrastes sur `#16213A` / `#0D1526` : texte 16,0 / 18,2 ; texte secondaire 8,9 / 8,7 ; surtitre ambre 8,5 / 9,7. Téléphone : titre, phrase courte calculée, un bouton pleine largeur. Aucun débordement à 375 px, `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : en dix secondes je sais quoi et pour qui. Manque une ligne sur l'auteur du site (point 5). Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-033 · Accueil bureau : grilles à 4 colonnes, vignettes de frise, lignes
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (maquette d'identité validée : écran 3, sections)
- Dépend de : US-024, US-030
- Sert : B-002

En tant que visiteur sur bureau, je veux un accueil équilibré et lisible afin de voir tous les supports sans carte isolée ni image éblouissante.

Critères d'acceptation
- [ ] Parcours conseillé et frises : 4 colonnes sur bureau, glossaire épinglé compris. Aux largeurs intermédiaires, 2 colonnes. Jamais 3 : aucune carte seule sur sa ligne.
- [ ] Le numéro d'étape du parcours passe dans le corps de la carte : il ne masque plus l'aperçu ni son titre.
- [ ] Chaque titre de section porte un compteur (« 4 étapes », « 4 démarches ») calculé à partir des données.
- [ ] Les cartes de frise montrent une vignette schématique : bandes de phases proportionnelles, nom de l'exemple suivi de « (fictif) ». Les données viennent du JSON de chaque frise, pas d'une recopie.
- [ ] Certification SAP Activate et Supports annexes passent en lignes sans aperçu, côte à côte sur bureau.
- [ ] « Supports annexes » reçoit le sous-titre « Pour s'entraîner et pour produire l'eLearning. » et son équivalent anglais.
- [ ] En sombre, les aperçus PDF sont posés sur un fond mat et atténués : plus de rectangle blanc éblouissant.
- [ ] Les titres de section passent à 24 px, les titres de carte restent nettement plus petits (échelle de `theme.css`).
- [ ] L'étiquette « In French » reste visible en anglais.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px, 1100 px et 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 8) ; statut « Validée »
- 2026-11-24 · session principale · livrée : grilles à 4 colonnes, 2 sous 820 px de contenu (requête de conteneur), jamais 3 ; numéro d'étape dans le corps de la carte ; compteurs « 4 étapes » / « 4 démarches » calculés ; vignettes de frise tirées du JSON de chaque frise (bandes de phases proportionnelles, nom seulement pour la phase la plus longue pour éviter les noms tronqués, exemple « (fictif) ») ; certification et annexes en lignes côte à côte ; sous-titre des annexes ; aperçus sur fond mat et atténués en sombre ; titres de section 24 px. Vérifié à 1100 px (2 colonnes) et 1440 px (4 colonnes), FR et EN. Aucun débordement à 375 px, `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves »), avec la ligne « Exemple : Calvane (fictif), fabricant de pompes » : exemples fictifs enfin compris. Gênant : les lignes grises des vignettes ressemblent à un chargement (point 2) ; « fictif » absent de la popup et du pied de page (point 4). Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-034 · Accueil téléphone compact
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (maquette d'identité validée : écran 4)
- Dépend de : US-033
- Sert : B-002

En tant que visiteur sur téléphone, je veux un accueil court afin de trouver un support sans faire défiler treize grandes images.

Critères d'acceptation
- [ ] Le parcours s'affiche en lignes compactes : numéro, vignette de 72 px à gauche, type et titre.
- [ ] Les frises s'affichent en 2 × 2, avec leur vignette schématique et le nom de l'exemple.
- [ ] Certification et annexes s'affichent en lignes : type, titre, flèche.
- [ ] Chaque ligne mesure au moins 40 px de haut et se touche sur toute sa largeur.
- [ ] À 390 px, la page fait au plus 2 400 px de haut en français (4 638 px aujourd'hui). La hauteur FR et EN est notée au journal.
- [ ] Une marge basse laisse la dernière ligne visible au-dessus du bouton « Glossaire ».
- [ ] Sur bureau, l'accueil de US-033 ne change pas.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 9) ; statut « Validée »
- 2026-11-24 · session principale · livrée : parcours en lignes (numéro, vignette 72 px, type, titre), frises en 2 × 2, certification et annexes en lignes, lignes de 56 px. Hauteur à 390 px : 1 848 px en français, 1 829 px en anglais (4 638 px avant ; plafond 2 400). Aucun débordement à 375 px, `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : accueil court et facile au pouce. Gênant : le bouton « Glossaire » couvre une carte de frise en cours de défilement (point 3). Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-035 · Glossaire : filtres sur une seule ligne
- Statut : Fait
- Priorité : haute (proposée : termine la correction des cibles tactiles)
- Taille : S
- Maquette nécessaire : non (maquette d'identité validée : écran 8, variante A)
- Dépend de : US-021
- Sert : B-002

En tant que visiteur, je veux filtrer le glossaire d'un seul toucher et voir les termes tout de suite afin de chercher vite, même sur téléphone.

Critères d'acceptation
- [ ] Les pastilles de catégorie mesurent au moins 40 px de haut (25 px aujourd'hui).
- [ ] Elles tiennent sur une seule ligne, qui défile à l'horizontale dans le glossaire. La page, elle, ne défile pas.
- [ ] Les libellés sont raccourcis (« Méthode », « Processus », « Technique », « Données », « Tests », « Run », « Agile ») ; les libellés anglais courts sont dans `en.json`.
- [ ] Le nom complet de la catégorie reste en infobulle et dans l'annonce des lecteurs d'écran.
- [ ] La pastille active est annoncée (`aria-pressed`) et visible sans la couleur seule.
- [ ] La hauteur entre le haut du glossaire et le premier terme baisse nettement (120 px de pastilles aujourd'hui) ; la valeur est notée au journal.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 11, variante A) ; statut « Validée »
- 2026-11-24 · session principale · livrée : pastilles de 40 px sur une ligne qui défile (« Tout, Méthode, Processus, Technique, Données, Tests, Run, Agile » / « All, Method, Processes, Technical, Data, Testing, Run, Agile »), nom complet en infobulle et pour les lecteurs d'écran, pastille active annoncée (`aria-pressed`) et marquée d'un ✓. Haut du glossaire jusqu'au premier terme : 260 px avant, 176 px après. Aucun débordement à 375 px, `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : filtres sur une ligne, pastille active visible, rien de contraire aux critères. Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-036 · Lecteur sur téléphone
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (maquette d'identité validée : écran 7, téléphone)
- Dépend de : US-021, US-030
- Sert : B-002

En tant que visiteur sur téléphone, je veux tourner les pages avec le pouce afin de lire un support sans viser le haut de l'écran.

Critères d'acceptation
- [ ] Sur téléphone, la navigation de page (précédent, numéro, suivant) est en bas de l'écran, au-dessus de la zone sûre.
- [ ] Le bouton de téléchargement garde un libellé court : « PDF ».
- [ ] En haut : retour vers la section d'origine (« ← Parcours », « ← Certification »…) à gauche, sélecteur FR / EN à droite.
- [ ] Sous l'en-tête : le type et le titre du document.
- [ ] Une phrase d'aide invite à tourner le téléphone pour lire plus grand ; texte anglais dans `en.json`.
- [ ] Le bandeau de langue (US-013) reste dans le flux et ne cache pas la page.
- [ ] Chaque bouton mesure au moins 40 × 40 px.
- [ ] Le bouton « Glossaire » ne recouvre pas la barre de navigation du bas.
- [ ] Sur bureau, le lecteur de US-030 ne change pas.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 12) ; statut « Validée »
- 2026-11-24 · session principale · livrée : sur téléphone, barre du bas (précédent, numéro, suivant, « PDF ») collée en bas avec la zone sûre, boutons 40 × 40 px ; en haut « ← Parcours » (section d'origine) et FR / EN ; type et titre dessous ; phrase « Glissez vers la gauche… Tournez le téléphone pour lire plus grand. » ; bandeau de langue toujours dans le flux ; bouton « Glossaire » au-dessus de la barre. Barre de bureau inchangée (comparée à la capture). Aucun débordement à 375 px, `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur captures (lot 3, « Prêt avec réserves ») : critères remplis, lecture agréable. Détail : la phrase d'aide pourrait disparaître après la première page. Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-037 · Schéma des rôles harmonisé
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (maquette d'identité validée : écran 9)
- Dépend de : US-020, US-024, US-030
- Sert : B-002

En tant que visiteur, je veux que le schéma des rôles ressemble au reste du portail afin de ne pas croire que j'ai changé de site.

Critères d'acceptation
- [ ] Les deux fichiers (FR et EN) prennent le fond, la surface et l'encre du site (plus de fond crème `#F7F6F2`).
- [ ] Côté client : violet du site `#6A4FA3`. Côté intégrateur : sarcelle `#1B7287`. Instances : gris neutre du site. Les teintes sombres sont prises dans `theme.css`.
- [ ] Chaque texte atteint au moins 4,5:1 sur son fond, dans les deux thèmes ; les ratios des trois familles sont notés au journal.
- [ ] Le titre suit l'échelle du site (32 px sur bureau, 24 px sur téléphone).
- [ ] Le sens des couleurs ne change pas : client, intégrateur, instances restent distincts.
- [ ] Sous 620 px, le schéma se replie en une colonne.
- [ ] Le texte des rôles et l'exemple de la vanne ne changent pas.
- [ ] L'aperçu `apercus/roles.jpg` (et sa version anglaise s'il y en a une) est refait.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée
- 2026-11-24 · po · validée par Walid le 2026-11-24 avec la maquette d'identité (choix 13) ; statut « Validée »
- 2026-11-24 · session principale · livrée : teintes du schéma alignées sur le site dans `theme.css` (fond, surface, encre du site ; client violet `#6A4FA3`, intégrateur sarcelle `#1B7287`, instances gris). Contrastes titre / sous-titre, clair : instances 14,2 / 5,1 ; client 7,0 / 6,4 ; intégrateur 7,3 / 5,4 ; sombre : 12,4 / 6,4 ; 11,9 / 9,0 ; 11,8 / 9,1. Titre 32 px (24 px sur téléphone). Sous 620 px, liste en une colonne groupée par famille, construite à partir du dessin (`shared/schema.js`), qui ouvre le même panneau. Textes des rôles inchangés. Aperçus FR et EN refaits. Aucun débordement à 375 px, `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testée sur l'aperçu seulement (lot 3, « Prêt avec réserves ») : même allure que le reste du site. Non vérifiable : le schéma n'est pas dans les captures de référence (téléphone, sombre) ; à y ajouter. Rapport : [rapports/2026-11-24-lot-3-identite-jalon.md](rapports/2026-11-24-lot-3-identite-jalon.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### Bloc E · Finitions

### US-038 · Retouches de la frise sur bureau
- Statut : Fait
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (maquette d'identité validée : écran 5, frise greenfield, bureau)
- Dépend de : US-023, US-024, US-030
- Sert : B-002

En tant que visiteur sur bureau, je veux une frise de scénario où chaque libellé se lit sans obstacle et une popup qui ne se cache pas sous le glossaire afin de suivre les étapes sans effort.

Ces retouches figurent dans l'écran 5 de la maquette mais pas dans les 14 choix. Elles s'appliquent aux quatre scénarios de mise en œuvre (greenfield, brownfield, bluefield, roll-out), tous sur le gabarit `frises/`.

Critères d'acceptation
- [ ] Libellés d'étape : chaque libellé est hors de sa barre, à droite. Pour une barre qui commence après le go-live, le libellé est à gauche de la barre (comme « Préparation bascule » et « Hypercare » dans la maquette).
- [ ] Aucun libellé d'étape n'est traversé par la ligne du go-live ni posé sur une autre barre, sur les quatre scénarios, en FR et en EN, à 1440 px.
- [ ] Sur téléphone (frise de 760 px, US-023), aucun libellé ne chevauche un voisin de plus qu'avant cette story.
- [ ] Exemple fil rouge dans la popup : encadré avec filet gauche de 4 px et titre « Exemple fil rouge · fictif » dans la couleur du jalon (`--jalon`), fond `--soft`, au lieu de la couleur de la phase. Sous réserve de Q12.
- [ ] Le bandeau d'exemple au-dessus de la frise prend le même repère : filet gauche de 4 px et étiquette en `--jalon`. Sous réserve de Q12.
- [ ] Le titre de l'encadré atteint au moins 4,5:1 sur son fond, en clair et en sombre ; ratios notés au journal.
- [ ] Au-delà de 1100 px, glossaire épinglé ouvert : la popup est centrée dans la colonne de contenu et ne recouvre pas le glossaire. Glossaire masqué : elle est centrée dans la fenêtre. Sous 1100 px : comportement inchangé.
- [ ] « Qui porte » : étiquette rectangulaire (rayon 6 px, filet `--line`, fond `--surface`), mot « Qui porte » / « Owner » en IBM Plex Mono, en capitales, couleur `--muted`, suivi du porteur. Le libellé est séparé du porteur dans `fr.json` et `en.json` (aujourd'hui une seule chaîne « Qui porte : {qui} »). Plus de gélule.
- [ ] Bouton « Précédent » désactivé (première étape) : contour en pointillés, texte `--muted`, sans opacité réduite. Le texte atteint au moins 4,5:1. Il reste annoncé comme désactivé aux lecteurs d'écran.
- [ ] Tout nouveau texte d'interface est dans `fr.json` et `en.json`.
- [ ] Captures de référence FR et EN refaites ; aperçus FR et EN des quatre scénarios refaits.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée depuis l'écran 5 de la maquette d'identité (Q9)
- 2026-11-24 · po · validée par Walid le 2026-11-24 (Q9 / Q11) ; statut « Validée ». Les deux critères d'encadré ambre attendent Q12.
- 2026-11-24 · session principale · livrée : libellés d'étape toujours hors des barres (à droite ; à gauche si la barre commence après le go-live, si le libellé traverserait le go-live ou sortirait du dessin), vérifiés par calcul sur les 132 libellés des 8 fichiers FR et EN : aucun hors du dessin ; 8 libellés longs de barres courtes après le go-live passent forcément devant la ligne, interrompue derrière eux par un halo couleur de fond. Encadré « Exemple fil rouge · Calvane (fictif) » à filet ambre sur `--soft` ; bandeau d'exemple au-dessus de la frise avec le même filet. Titre en ambre de texte `--jalon-texte` (`#9A4708` en clair : 5,55:1 ; `#F2B05E` en sombre : 7,75:1), l'ambre de base n'atteignant que 4,35:1. Popup centrée dans la colonne de contenu quand le glossaire est épinglé (mesuré : centre 530 / 530). « Qui porte » en étiquette rectangulaire, libellé séparé (`frise.quiPorteLabel`). « Précédent » désactivé en pointillés, opacité 1 (5,89:1 et 7,14:1). Croix de fermeture 40 px (Q14). Aperçus FR et EN refaits. `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testé sur captures : Prêt avec réserves. Encadré fil rouge de la popup absent des captures, ligne du go-live coupée par « Run et innovation ». Rapport : [rapports/2026-11-24-us-038-039.md](rapports/2026-11-24-us-038-039.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### US-039 · Finition : échelle de tailles et rayons
- Statut : Fait
- Priorité : basse (proposée)
- Taille : S
- Maquette nécessaire : non (maquette d'identité validée : échelle déclarée par US-024)
- Dépend de : US-024, US-035, US-036, US-038
- Sert : B-002

En tant que Walid, je veux que les frises, le lecteur et le glossaire utilisent la même échelle de tailles et de rayons que le reste du site afin qu'une retouche s'applique partout sans dérive.

`shared/theme.css` déclare 8 tailles (`--t-12` à `--t-32`) et les rayons `--r-6`, `--r-10`, `--r-14`, `--r-pastille`. L'accueil, l'en-tête et le schéma les appliquent déjà. Cette story ne change pas l'aspect des pages.

Critères d'acceptation
- [ ] Dans `shared/frise.css`, `lecteur.html` et `shared/glossaire.js`, chaque taille de texte et chaque rayon écrit en dur est remplacé par la variable la plus proche, quand l'écart est de 1 px au plus (par exemple 11 → 12, 12,5 → 12 ou 13, 13,5 → 13 ou 14, 14,5 → 14 ou 15, 25 → 24).
- [ ] Les rayons de pastille (20 px, 24 px sur une gélule) passent à `--r-pastille` sans changement visible.
- [ ] Restent en dur, sans être des écarts : les rayons de 4 px et moins, les cercles (50 %), les lettres des quality gates et des repères SVG sous 12 px.
- [ ] Les valeurs à plus de 1 px de l'échelle (titre 30 px, titre de popup 22 px, rayons 8 px et 12 px, 16 px, 10,5 px) sont traitées selon Q13. Sans réponse, elles restent en dur et sont listées au journal.
- [ ] Captures de référence FR et EN avant et après : aucune différence au-delà d'arrondis de 1 px. Toute autre différence est expliquée au journal.
- [ ] Les quatre scénarios, le lecteur et le glossaire sont vérifiés ; les aperçus ne sont refaits que si une frise change à l'œil.
- [ ] Vérifié en clair et en sombre, en FR et en EN, à 375 px et à 1440 px : aucun débordement horizontal.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-24 · po · story créée (Q11 : story de finition en fin de lot)
- 2026-11-24 · po · validée par Walid le 2026-11-24 (Q9 / Q11) ; statut « Validée ». Les écarts de plus de 1 px attendent Q13.
- 2026-11-24 · session principale · livrée : 83 tailles et rayons remplacés par les variables de l'échelle dans `frise.css` (49), `lecteur.html` (13) et `glossaire.js` (21). Q13 appliquée : titre de scénario 30 → 32 px, titre de popup 22 → 24 px, rayons 8 → 6 et 12 → 10 px, 16 → 17 px. Restent en dur : rayons de 2 à 4 px, lettres de 10 et 10,5 px (gates, étiquettes). Captures : accueil et schéma ne changent que de 88 pixels (coins du champ de recherche du glossaire, 8 → 6 px). `node outils/verifier.mjs` sans erreur.
- 2026-11-24 · persona-pm · testé sur captures : aucun changement d'aspect gênant vu. Rapport commun avec US-038 : [rapports/2026-11-24-us-038-039.md](rapports/2026-11-24-us-038-039.md)
- 2026-11-24 · Walid · testée, réserves acceptées, publiée ; story en « Fait »

### Questions du lot 3 (à trancher par Walid)

- Q9 · Frise sur bureau. L'écran 5 de la maquette montre des retouches qui ne figurent pas dans les 14 choix : libellés d'étape toujours à droite de la barre (à gauche après le go-live), exemple fil rouge en encadré ambre, popup centrée dans la colonne de contenu (plus sous le glossaire), « Qui porte » en étiquette rectangulaire, bouton « Précédent » désactivé en pointillés au lieu d'un pavé délavé. Option recommandée : une story de plus (US-038, taille M), après US-030. Autre option : les laisser de côté pour l'instant. La couleur de « Parade » (verte dans le roll-out, rouge ailleurs) pourrait être tranchée dans la même story.
- Q10 · Lecteur sur téléphone : geste de balayage pour tourner les pages. La maquette le note « option de développement, à confirmer ». Option recommandée : non dans US-036 (boutons en bas seulement), à ajouter plus tard si le besoin se confirme. Autre option : l'inclure, ce qui fait passer US-036 en taille L.
- Q11 · Échelle de tailles (8 valeurs) et rayons (3 valeurs). US-024 les déclare ; l'accueil, l'en-tête et le schéma les appliquent. Les frises, le lecteur et le glossaire gardent leurs tailles actuelles. Option recommandée : les appliquer à ces pages dans une story de finition à la fin du lot. Autre option : les appliquer au fil des stories qui touchent ces pages.
- Q9 à Q11 tranchées par Walid le 2026-11-24 : options recommandées. Q9 devient US-038, Q11 devient US-039.
- Q12 · Ambre de l'exemple fil rouge (US-038). CLAUDE.md réserve l'ambre (`--jalon`) au jalon : « ne pas l'utiliser ailleurs ». La maquette validée l'utilise pour l'encadré et le bandeau d'exemple, et sa palette le décrit comme « Losange, repère fil rouge. Rare, jamais en fond ». L'accueil l'utilise déjà hors du losange (sur-titre du bandeau, focus des boutons). Option recommandée : suivre la maquette (filet et titre en ambre, jamais en fond) et corriger la phrase de CLAUDE.md en « réservé au jalon et au repère fil rouge ». Autre option : garder la couleur de la phase pour l'encadré et retirer ces deux critères de US-038.
- Q13 · Valeurs à plus de 1 px de l'échelle (US-039) : titre de frise 30 px, titre de popup 22 px, rayons 8 px (boutons, étapes) et 12 px (couloirs, chronologie), 16 px, 10,5 px. La règle « pas de changement au-delà de 1 px » les exclut. Option recommandée : les aligner sur la maquette d'identité validée (32 px, 24 px, rayons 6 px et 10 px), soit 2 px d'écart visible, noté au journal. Autre option : les laisser en dur.
- Q14 · Deux écarts de la maquette, hors du périmètre demandé pour US-038. La croix de fermeture de la popup mesure 36 px (40 px dans la maquette et la règle de US-021). La couleur de « Parade » varie (verte dans le roll-out, rouge ailleurs), point ouvert depuis le lot 2. Option recommandée : passer la croix à 40 px dans US-038 (accessibilité, effort faible) ; laisser « Parade » telle quelle. Autre option : les traiter plus tard.

## Lot 4 · Se préparer : questions de comité

Sert B-003 (« Mes questions de comité, prêtes en trente secondes », source persona-pm, importance vitale). Maquette : [`maquettes/lot4-comite-entrainement.html`](maquettes/lot4-comite-entrainement.html), écrans 1 (accueil, option A), 2 (popup d'étape) et 3 (Préparer un comité). L'outil « S'entraîner » (écran 4, liens « Me tester ») relève de B-004 : il n'est pas développé dans ce lot, seule sa place est prévue.

Les stories suivent les recommandations de la maquette pour Q1 à Q6. Chaque choix est marqué « à valider par Walid » dans la story concernée et repris dans « Questions du lot 4 ».

Ordre proposé : US-040 (format et Explore), puis US-043 (page), qui peut se livrer avec la seule banque Explore ; US-041 et US-042 en parallèle ; puis US-044, US-045, US-046 ; l'anglais (US-047, US-048) en dernier.

### Bloc A · Contenu

### US-040 · Banques de questions de comité : format, contrôle et phase Explore
- Statut : À affiner
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : non (données)
- Dépend de : aucune
- Sert : B-003

En tant que chef de projet qui prépare un comité, je veux une banque de questions fiable pour la phase Explore, avec la preuve à demander et le signal d'alerte, afin de vérifier qu'un avancement annoncé (« fit-to-standard terminé à 90 % ») est réel.

Explore sert de banque pilote : elle fixe le format, que US-041 et US-042 reprennent.

Critères d'acceptation
- [ ] Un fichier de données unique contient les banques de questions (nom proposé : `comite.json` à la racine, à confirmer par la session principale), un bloc par banque : `discover`, `prepare`, `explore`, `realize`, `deploy`, `run`, `rollout`. Seule `explore` est remplie dans cette story.
- [ ] Chaque banque porte son nom affiché (« Explore ») et sa liste de questions.
- [ ] Chaque question a : `id` (unique et stable, il sert à la mémoire du navigateur), `question`, `preuve` (preuve à demander), `alerte` (signal d'alerte), `essentielle` (vrai ou faux). Champs facultatifs : `termes` (termes de `glossaire.json`), `sources` (clés de `documents.json`).
- [ ] Champ facultatif `scenario` (par exemple « brownfield » pour une question propre à la conversion), sous réserve de Q4 (à valider par Walid).
- [ ] Chaque banque a exactement 5 questions essentielles. Leur ordre dans le fichier est leur ordre d'affichage.
- [ ] La banque Explore compte de 12 à 20 questions.
- [ ] Longueurs, pour une lecture en 5 minutes sur téléphone : question de 120 caractères au plus, preuve et alerte de 160 caractères au plus chacune.
- [ ] Le contenu est rédigé par l'agent `expert-sap` dans un dossier `contenus/comite-explore.md`, puis passé en JSON par la session principale.
- [ ] Les 5 essentielles sont proposées par l'expert SAP et relues par Walid (Q3, à valider par Walid). La relecture est notée au journal de la story.
- [ ] Aucune information propre à un client : ni nom, ni système, ni interface, ni site réel. Un exemple cite au plus une entreprise fictive du portail, marquée « fictif ».
- [ ] Aucun chiffre n'est présenté comme une norme. Un fait SAP daté ou nommé est vérifié, avec sa source et sa date de lecture dans le dossier de l'expert.
- [ ] Chaque terme technique employé figure dans le glossaire, ou dans la liste des termes à ajouter (FR et EN) en fin de dossier.
- [ ] `node outils/verifier.mjs` contrôle le fichier et signale le fichier et la ligne en cause : JSON bien formé, champs obligatoires non vides, `id` uniques, exactement 5 essentielles par banque remplie, au moins 10 questions par banque remplie, longueurs maximales, termes présents dans `glossaire.json`, sources présentes dans `documents.json`. Une banque vide est acceptée.
- [ ] `CLAUDE.md` décrit le fichier, ses champs et la marche à suivre pour ajouter une question.

Journal
- 2026-11-26 · po · story créée depuis B-003 et la maquette du lot 4

### US-041 · Banques de questions : Discover, Prepare, Realize
- Statut : À affiner
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : non (données)
- Dépend de : US-040
- Sert : B-003

En tant que chef de projet dont le programme est en début de cycle ou en construction, je veux les questions de comité de Discover, Prepare et Realize afin de préparer un comité quelle que soit la phase.

Critères d'acceptation
- [ ] Les banques `discover`, `prepare` et `realize` sont remplies au format de US-040, de 12 à 20 questions chacune, 5 essentielles chacune.
- [ ] Realize couvre au moins : construction et développements, tests (dont SIT et UAT), données (migrations à blanc), préparation de la bascule.
- [ ] Questions propres à un scénario marquées par le champ `scenario`, selon la réponse de Walid à Q4 (à valider par Walid). Sans réponse, aucune question n'est marquée.
- [ ] Contenu rédigé par l'agent `expert-sap` (`contenus/comite-discover-prepare-realize.md`), 5 essentielles de chaque phase relues par Walid (Q3), relecture notée au journal.
- [ ] Mêmes règles qu'US-040 : aucune information client, aucun chiffre présenté comme une norme, faits datés vérifiés avec source, termes au glossaire ou listés à ajouter.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-26 · po · story créée depuis B-003 et la maquette du lot 4

### US-042 · Banques de questions : Deploy, Run et roll-out
- Statut : À affiner
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : non (données)
- Dépend de : US-040
- Sert : B-003

En tant que chef de projet qui approche du go-live ou pilote un déploiement pays, je veux les questions de comité de Deploy, de Run et du roll-out afin de challenger la bascule, l'hypercare et le déploiement d'un core model.

Le roll-out a sa propre banque : ses phases (Diagnose, Adjust, Deploy) ne sont pas celles de SAP Activate.

Critères d'acceptation
- [ ] Les banques `deploy`, `run` et `rollout` sont remplies au format de US-040, de 12 à 20 questions chacune, 5 essentielles chacune.
- [ ] Deploy couvre au moins : répétitions de bascule, critères de go / no-go, plan de retour arrière, formation des utilisateurs.
- [ ] Run couvre au moins : critères de sortie d'hypercare, transfert à l'équipe de run, suivi des incidents.
- [ ] Rollout couvre les trois phases Diagnose, Adjust et Deploy : core model figé, écarts locaux justifiés, autorité de design, bascule du pays.
- [ ] Questions propres à un scénario marquées par le champ `scenario`, selon Q4 (à valider par Walid).
- [ ] Contenu rédigé par l'agent `expert-sap` (`contenus/comite-deploy-run-rollout.md`), 5 essentielles de chaque banque relues par Walid (Q3), relecture notée au journal.
- [ ] Mêmes règles qu'US-040 : aucune information client, aucun chiffre présenté comme une norme (aucun nombre « standard » de répétitions ni de semaines d'hypercare), faits datés vérifiés avec source, termes au glossaire ou listés à ajouter.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-26 · po · story créée depuis B-003 et la maquette du lot 4

### Bloc B · Écrans

### US-043 · Page « Préparer un comité »
- Statut : Maquette prête
- Priorité : haute (proposée)
- Taille : L
- Maquette nécessaire : oui · Maquette : maquettes/lot4-comite-entrainement.html (écran 3)
- Dépend de : US-040 (la page peut se livrer avec la seule banque Explore)
- Sert : B-003

En tant que chef de projet qui révise le soir sur téléphone, je veux choisir la phase de mon projet et lire d'un coup d'œil les questions à poser, la preuve à demander et le signal d'alerte afin de relire l'essentiel en cinq minutes avant d'entrer en salle.

Critères d'acceptation
- [ ] Une page `comite.html` existe, avec l'en-tête commun (logotype, fil d'Ariane « Se préparer / Préparer un comité », FR / EN) et le glossaire.
- [ ] En haut : surtitre « Se préparer », titre « Préparer un comité », phrase d'introduction de la maquette.
- [ ] Une rangée de pastilles de phase : Discover, Prepare, Explore, Realize, Deploy, Run, puis Roll-out séparé par un filet sur bureau. N'apparaissent que les banques remplies. La pastille active est annoncée aux lecteurs d'écran (`aria-pressed`).
- [ ] `comite.html?phase=explore` ouvre Explore. Changer de phase met à jour l'adresse sans recharger la page. Sans paramètre, ou avec une phase inconnue : la dernière phase consultée, sinon la première banque remplie.
- [ ] La dernière phase consultée est retenue dans le navigateur (stockage local, rien n'est envoyé). Elle sert à la carte de l'accueil (US-045).
- [ ] Titre de liste « Explore · les 5 essentielles » et compteur « 5 sur 18 affichées », mis à jour à chaque ajout.
- [ ] Chaque question : numéro, question en gras, « Preuve à demander » (filet et libellé vert `--c5`) et « Signal d'alerte » (filet et libellé rouge `--risk`). Sur bureau, preuve et alerte côte à côte. Sur téléphone, l'une sous l'autre, libellés courts « Preuve » et « Alerte ».
- [ ] Les 5 essentielles s'affichent d'abord, toujours les mêmes, dans l'ordre du fichier.
- [ ] « 5 autres questions » tire 5 questions au hasard parmi celles pas encore affichées et les ajoute sous les précédentes (Q2, à valider par Walid). Un séparateur « 5 autres, tirées au hasard » les précède, leurs cartes sont en pointillés, la numérotation continue. Le focus clavier passe sur la première question ajoutée.
- [ ] Moins de 5 questions restantes : le bouton les ajoute toutes. Plus aucune : le bouton disparaît.
- [ ] « Tout voir (18) » affiche toutes les questions de la phase, essentielles d'abord, puis les autres dans l'ordre du fichier. Les deux boutons disparaissent ensuite.
- [ ] Changer de phase repart des 5 essentielles de la nouvelle phase.
- [ ] Si le fichier des questions ne se charge pas, la page affiche un message d'erreur au lieu d'une liste vide.
- [ ] Tous les textes d'interface sont dans `shared/libelles/fr.json` ; les questions viennent du fichier de US-040.
- [ ] Couleurs, tailles et rayons uniquement depuis `shared/theme.css`. Boutons d'outil en sarcelle (`--accent`). Pas d'ambre.
- [ ] Libellés « Preuve à demander » et « Signal d'alerte » à 4,5:1 au moins sur leur fond, en clair et en sombre ; ratios notés au journal.
- [ ] Cibles d'au moins 40 px (pastilles), 44 px pour les boutons.
- [ ] Vérifié à 375 px et à 1440 px, en clair et en sombre : aucun débordement horizontal.
- [ ] La page est ajoutée aux captures de référence (`outils/captures/`). `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-26 · po · story créée depuis la maquette du lot 4 (écran 3) ; Q2 à valider par Walid

### US-044 · Page comité : bloc « Pour aller plus loin »
- Statut : Maquette prête
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui · Maquette : maquettes/lot4-comite-entrainement.html (écran 3, colonne de droite)
- Dépend de : US-043
- Sert : B-003

En tant que chef de projet qui a lu ses questions, je veux retrouver l'étape du scénario, les termes et les supports liés à la phase afin d'approfondir un point qui m'inquiète.

Critères d'acceptation
- [ ] Sur bureau, un bloc « Pour aller plus loin » de 300 px à droite des questions. Sur téléphone, il passe sous les boutons « 5 autres questions » et « Tout voir ».
- [ ] Lien « Voir Explore dans le scénario greenfield » : il ouvre le scénario sur la première étape de la phase. Pour Roll-out, le scénario roll-out. Si le gabarit des frises n'ouvre pas encore une étape par l'adresse, la story ajoute ce paramètre (par exemple `?etape=`) sans changer le reste des frises. Scénario visé pour les phases SAP Activate : greenfield, sous réserve de Q4 et Q9 (à valider par Walid).
- [ ] « Termes de cette phase » : les termes cités par les questions de la phase (champ `termes`), sans doublon. Un clic ouvre le glossaire sur ce terme.
- [ ] « Sources » : les supports cités (champ `sources`), titres lus dans `documents.json`, liens par `SAP_HREF` (lecteur pour un PDF).
- [ ] Une rubrique sans contenu ne s'affiche pas.
- [ ] Le lien « Me tester sur Explore » n'apparaît pas : il viendra avec B-004. Sa place est prévue sous le lien vers le scénario.
- [ ] Textes d'interface dans `fr.json`. Cibles de 44 px. Aucun débordement à 375 px. Les quatre scénarios restent identiques à leurs captures de référence quand on les ouvre sans paramètre.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-26 · po · story créée depuis la maquette du lot 4 (écran 3) ; Q4 et Q9 à valider par Walid

### US-045 · Accueil : section « Se préparer » et carte « Préparer un comité »
- Statut : Maquette prête
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : oui · Maquette : maquettes/lot4-comite-entrainement.html (écran 1, option A)
- Dépend de : US-043
- Sert : B-003

En tant que chef de projet qui a un comité demain, je veux trouver l'outil de préparation dès l'accueil, sans défiler, afin de reprendre là où j'en étais en un geste.

Critères d'acceptation
- [ ] Une section « Se préparer » est placée sous le bandeau, avant le parcours conseillé (Q1, option A, à valider par Walid). Sous-titre « Avant un comité, ou entre deux réunions. »
- [ ] Sur bureau : une grille de deux colonnes. La carte « Préparer un comité » occupe la première. La carte « S'entraîner » (B-004) n'est pas affichée ; la grille l'accueillera sans autre changement de mise en page.
- [ ] La carte montre : icône, étiquette « Outil », titre, description de la maquette, et une ligne d'état. La ligne d'état indique « Dernière phase consultée : Explore » si le navigateur l'a retenue, et toujours « N phases · M questions », calculé depuis le fichier des questions.
- [ ] Étiquette « Outil » : nouveau type `outil` dans le manifeste, en sarcelle, sans nouvelle couleur (Q5, à valider par Walid). Si Walid refuse, l'étiquette est un simple libellé de `fr.json` et le manifeste ne change pas.
- [ ] Sur téléphone : une ligne de 64 px (icône, titre, « Reprendre : Explore » ou une description courte, flèche). À 375 × 667, la ligne est visible sans défiler.
- [ ] Un clic ouvre `comite.html`, sur la dernière phase consultée s'il y en a une.
- [ ] Pastille « Nouveau » à côté du titre de section, comme dans la maquette ; durée d'affichage selon Q8 (à valider par Walid).
- [ ] Le texte du bandeau ne change pas dans cette story : la phrase de la maquette annonce aussi l'entraînement, qui n'existe pas encore (Q7, à valider par Walid).
- [ ] Textes dans `fr.json`. Couleurs depuis `theme.css`, pas d'ambre. Cibles d'au moins 40 px. Aucun débordement à 375 px, en clair et en sombre.
- [ ] Captures de référence de l'accueil refaites (FR). `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-26 · po · story créée depuis la maquette du lot 4 (écran 1, option A) ; Q1, Q5, Q7 et Q8 à valider par Walid

### US-046 · Popups des scénarios : lien « Questions de comité »
- Statut : Maquette prête
- Priorité : moyenne (proposée)
- Taille : S
- Maquette nécessaire : oui · Maquette : maquettes/lot4-comite-entrainement.html (écran 2, popup d'étape)
- Dépend de : US-043
- Sert : B-003

En tant que chef de projet qui lit une étape d'un scénario, je veux ouvrir en un clic les questions de comité de cette phase afin de passer de la compréhension au pilotage.

Critères d'acceptation
- [ ] En bas de chaque popup d'étape, au-dessus de Précédent / Suivant : une bande « Se préparer · phase Explore » (fond `--soft`) avec un bouton « Questions de comité » (contour sarcelle).
- [ ] Le bouton ouvre `comite.html?phase=<banque>` : la phase de l'étape. Une gate ouvre la phase qu'elle clôt. Toute étape du roll-out ouvre la banque `rollout`.
- [ ] Brownfield et bluefield ouvrent les banques SAP Activate, sous réserve de Q4 (à valider par Walid).
- [ ] L'étape « En continu » (`transverse`) n'a pas de bande. Une phase sans banque remplie n'a pas de bande.
- [ ] La correspondance entre phase de scénario et banque est déclarée dans les données des scénarios, pas écrite en dur dans `shared/frise.js`. `node outils/verifier.mjs` vérifie qu'elle renvoie à une banque existante.
- [ ] Le bouton « Me tester sur Explore » n'apparaît pas : il viendra avec B-004.
- [ ] Clavier : le bouton est atteint par Tab ; Échap ferme toujours la popup.
- [ ] Bouton de 44 px. Aucun débordement de la popup à 375 px.
- [ ] Vérifié sur les quatre scénarios, en clair et en sombre. Captures de référence des popups refaites ; aperçus des cartes inchangés (popup fermée).
- [ ] Textes dans `fr.json`. `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-26 · po · story créée depuis la maquette du lot 4 (écran 2) ; Q4 à valider par Walid

### Bloc C · Anglais (Q6 : français d'abord, à valider par Walid)

### US-047 · Préparer un comité : textes d'interface en anglais
- Statut : Maquette prête
- Priorité : basse (proposée)
- Taille : S
- Maquette nécessaire : oui · Maquette : maquettes/lot4-comite-entrainement.html (écrans 1 à 3, transposés selon la maquette du lot 2)
- Dépend de : US-043, US-044, US-045, US-046
- Sert : B-003, B-001

En tant que visiteur anglophone, je veux la page comité, la carte de l'accueil et la bande des popups en anglais afin d'utiliser l'outil dans ma langue.

Critères d'acceptation
- [ ] Tous les textes d'interface ajoutés au lot 4 existent dans `shared/libelles/en.json` (titre proposé : « Prepare a steering committee », section « Get ready » ; libellés exacts relus par Walid).
- [ ] Les noms de phase restent en anglais dans les deux langues (Discover à Run, Roll-out).
- [ ] Tant qu'une banque n'est pas traduite, ses questions s'affichent en français, avec l'étiquette « In French », comme pour un document.
- [ ] Vérifié à 375 px et à 1440 px : aucun débordement (les libellés anglais sont parfois plus longs). Captures de référence anglaises refaites.
- [ ] `node outils/verifier.mjs` vérifie l'alignement de `en.json` sur `fr.json` et passe sans erreur.

Journal
- 2026-11-26 · po · story créée (Q6 : anglais dans une story séparée, à valider par Walid)

### US-048 · Banques de questions de comité en anglais
- Statut : À affiner
- Priorité : basse (proposée)
- Taille : M
- Maquette nécessaire : non (données)
- Dépend de : US-040, US-041, US-042, US-047
- Sert : B-003, B-001

En tant que visiteur anglophone, je veux les questions, preuves et signaux d'alerte en anglais afin de préparer un comité dans ma langue.

Critères d'acceptation
- [ ] Un fichier anglais de même structure que le français (nom proposé : `comite.en.json`) contient toutes les banques remplies, avec les mêmes `id`.
- [ ] Traduction fournie par l'agent `expert-sap` (règle des deux langues), avec le vocabulaire de `glossaire.en.json` (par exemple « Mitigation », « cutover »).
- [ ] Une question absente en anglais s'affiche en français ; l'étiquette « In French » disparaît pour une banque entièrement traduite.
- [ ] Mêmes longueurs maximales qu'en français.
- [ ] `node outils/verifier.mjs` vérifie que les deux fichiers ont les mêmes banques, les mêmes `id` et les mêmes questions essentielles, et passe sans erreur.
- [ ] Walid relit les 5 essentielles d'au moins une banque (Explore) ; relecture notée au journal.

Journal
- 2026-11-26 · po · story créée (Q6 : anglais dans une story séparée, à valider par Walid)

### Questions du lot 4 (à trancher par Walid)

Q1 à Q6 viennent de la maquette ; les stories suivent la recommandation de l'UX/UI. Q7 à Q9 sont des questions du PO.

- Q1 · Accueil : section « Se préparer » sous le bandeau, avant le parcours conseillé (option A), ou trois boutons dans le bandeau (B) ? Recommandé : A. Écrit ainsi dans US-045.
- Q2 · « 5 autres questions » ajoute sous les précédentes, ou remplace ? Recommandé : ajouter. Écrit ainsi dans US-043.
- Q3 · Les 5 essentielles de chaque phase : proposées par l'agent `expert-sap`, relues par vous ? Recommandé : oui. Écrit ainsi dans US-040 à US-042.
- Q4 · Banques : phases SAP Activate (Discover à Run) plus roll-out. Pour brownfield et bluefield, deux options : (a) les banques SAP Activate, avec quelques questions marquées « brownfield » ou « bluefield » (recommandé par l'UX/UI, déjà prévu par le champ `scenario`) ; (b) des banques propres, qui demanderaient deux stories de contenu de plus. Concerne aussi le scénario ouvert par « Voir dans le scénario » (US-044) et la bande des popups (US-046).
- Q5 · Nouveau type « Outil » dans le manifeste, en sarcelle, sans nouvelle couleur ? Recommandé : oui. Écrit ainsi dans US-045, avec une solution de repli.
- Q6 · Français d'abord, anglais ensuite (US-047, US-048) ? Recommandé : oui.
- Q7 · Bandeau de l'accueil. La maquette ajoute « Et maintenant : vos questions de comité et un entraînement. » Option recommandée : ne pas toucher au bandeau avant que « S'entraîner » existe (B-004). Autre option : une phrase limitée au comité dès US-045.
- Q8 · Pastille « Nouveau » sur la section « Se préparer » : combien de temps ? Option recommandée : jusqu'à la publication suivante qui ne touche pas ce lot, retrait sur votre demande. Autre option : pas de pastille.
- Q9 · « Voir Explore dans le scénario » (US-044) : vers quel scénario pour les phases SAP Activate ? Option recommandée : greenfield (comme la maquette), le plus complet. Autre option : un lien par scénario (greenfield, brownfield, bluefield).

## Lot 5 · De ECC à S/4HANA

Sert B-007, partie « ce qui change entre l'ancien système et S/4HANA » (source persona-pm, importance « important »). Le schéma 0 vient d'une demande directe de Walid.

Sources :
- Contenu : `contenus/ecc-vs-s4hana.md`, dossier de l'expert SAP du 26/11/2026, relu et corrigé. Les textes des schémas sont repris de ce dossier, sans réécriture. Toute retouche de fond passe par l'expert SAP.
- Maquette : [`maquettes/ecc-s4hana.html`](maquettes/ecc-s4hana.html), validée par l'expert SAP, puis par Walid.

Décisions de Walid le 26/11/2026 (« ok vasy avec les recommandations ») :
- Q1 accueil : option A, une section « De ECC à S/4HANA » juste après le parcours conseillé.
- Q2 schéma 0 sur une page à part (comme le schéma des rôles, FR et EN).
- Q3 niveaux d'impact Faible / Moyen / Fort avec fourchettes.
- Q4 popup du schéma 3 : avant et après côte à côte.
- Q5 règles d'estompage du schéma 2 : celles écrites dans le dossier, relues par l'expert.
- Q6 Business Partner : une seule carte, dans « Devient obligatoire ».

Règles communes au lot :
- ECC en gris neutre, S/4HANA en couleur de la palette, sur les quatre schémas. Couleurs, tailles et rayons uniquement depuis `shared/theme.css`.
- Impact, effort et « Préalable » : toujours un mot, jamais une couleur seule.
- Ambre : logotype et repère « Exemple fil rouge » seulement. Chiffres et entreprises de l'exemple marqués « fictif ».
- Les termes en gras du dossier ouvrent le glossaire ; chacun existe dans `glossaire.json`.
- Une popup commune aux schémas 0, 2 et 3 (construite par US-049). Le schéma 1 garde le détail actuel des flux.
- Les faits datés restent ceux du dossier, avec leur mention « à vérifier » quand elle y figure. Mention « Dates lues le 26/11/2026 » sur les schémas 0 et 2.
- Vérifié en clair et en sombre, à 375 px et à 1440 px : aucun débordement horizontal. Cibles d'au moins 40 px, contraste AA.
- Tout texte d'interface nouveau est dans `fr.json` (et `en.json` dans les stories anglaises). `node outils/verifier.mjs` passe sans erreur.
- Noms de fichiers proposés (`schemas/ecc-s4hana.html`, `schemas/ecc-entrepot.html`, `schemas/ecc-changements.html`, version anglaise en `-en.html`) : à confirmer par la session principale.

Ordre de développement proposé : US-050 (termes), US-049 (schéma 0 et popup commune), US-051 (schéma 1), US-052 (schéma 2), US-053 (schéma 3), US-054 (accueil) ; puis l'anglais : US-055, US-056, US-057. US-058 (deck « Migration ») est à faire par Walid, de préférence avant la publication du schéma 0, qui renvoie au deck.

### Bloc A · Français

### US-049 · Schéma 0 : page « ECC et S/4HANA en un coup d'œil »
- Statut : À tester
- Priorité : haute (proposée)
- Taille : L
- Maquette nécessaire : oui · Maquette : maquettes/ecc-s4hana.html (écran 2)
- Dépend de : US-050
- Sert : B-007

En tant que chef de projet débutant en SAP, je veux voir sur une seule page ce qui distingue ECC de S/4HANA afin de comprendre pourquoi le passage est un programme et pas une montée de version.

Critères d'acceptation
- [x] Une page française à part existe dans `schemas/`, comme le schéma des rôles (Q2, décision de Walid du 26/11/2026). Elle a l'en-tête commun, le fil d'Ariane « De ECC à S/4HANA / ECC et S/4HANA en un coup d'œil », le sélecteur FR / EN et le glossaire.
- [x] Le contenu est un JSON dans la page, comme les flux. Champs par élément : `id`, `dimension`, `qui`, `ecc`, `s4`, `enEcc`, `enS4`, `concret`, `exemple`, `dp`. Textes repris de la section S0.1 du dossier.
- [x] En haut : surtitre « De ECC à S/4HANA », titre, puis le message central du dossier (« S/4HANA n'est pas une nouvelle version d'ECC… »).
- [x] Titres de colonne : « ECC · SAP ERP 6.0 » / « L'ERP historique, toutes bases de données » ; « S/4HANA » / « Le successeur, sur HANA seule, depuis 2015 ».
- [x] Six rangées, dans cet ordre : base de données, modèle de données, interface, analytique, extension, déploiement et rythme de mise à jour. Chaque rangée montre la valeur ECC, la dimension avec une flèche, la valeur S/4HANA, et « Qui le voit » en mots.
- [x] Clic, Entrée ou Espace sur une rangée : popup avec, dans cet ordre, « En ECC », « En S/4HANA », « Ce que ça change concrètement », « Pour le DP ». En tête : « Rangée 2 sur 6 », étiquettes « Qui le voit », « ECC » et « S/4HANA ».
- [x] L'exemple de la popup porte le repère ambre « Exemple fil rouge ».
- [x] Précédent / Suivant parcourent les six rangées, puis le bandeau. Échap ferme et rend le focus à l'élément cliqué. Sur téléphone, la popup monte du bas de l'écran.
- [x] La popup est un composant partagé (script et style dans `shared/`), prêt pour les schémas 2 et 3.
- [x] Bandeau « Passer de l'un à l'autre » (Qui le voit : Direction · Contrat) : repère « Aujourd'hui », fin 2027, fin 2030, « 2031 à 2033 (2035) », fin 2040. Trois boutons ouvrent les scénarios : Greenfield (Calvane, fictif), Brownfield (Ternova, fictif), Bluefield (Alvéa, fictif). Un clic sur le titre du bandeau ouvre sa popup.
- [x] Bloc « Pour aller plus loin » : schéma 1 (flux P2P), schéma 2, schéma 3, deck « Migration ECC vers S/4HANA » (lien par `SAP_HREF`). Un lien vers un schéma pas encore livré n'est pas affiché.
- [x] Mention « Dates lues le 26/11/2026. » en pied.
- [x] Sur téléphone, les rangées deviennent des cartes empilées : nom de la dimension, puis « ECC : … » et « S/4HANA : … » sur deux lignes.
- [x] Chaque rangée a un nom accessible complet (dimension, valeur ECC, valeur S/4HANA). Les ratios de contraste des colonnes ECC et S/4HANA sont notés au journal, en clair et en sombre.
- [x] La page est ajoutée aux captures de référence (`outils/captures/`).

Journal
- 2026-11-26 · po · story créée depuis le dossier de l'expert SAP (schéma 0) et l'écran 2 de la maquette
- 2026-11-26 · Walid · maquette validée, Q1 à Q6 tranchées (« ok vasy avec les recommandations ») ; statut « Validée » (inscrit par le po)
- 2026-11-27 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; ratios notés : texte ECC sur fond ECC 13,9:1 (clair) et 12,4:1 (sombre) ; S/4HANA 13,6:1 et 12,6:1 ; titre S/4HANA 5,7:1 et 7,7:1. Non publiée.
- 2026-11-30 · persona-pm · testée : « Prêt avec réserves » (points 6 à 10, 14, 17 du rapport) : [rapports/2026-11-30-lot-5-ecc-s4hana.md](rapports/2026-11-30-lot-5-ecc-s4hana.md)


### US-050 · Glossaire : six termes du schéma 0, FR et EN
- Statut : À tester
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non (données)
- Dépend de : aucune
- Sert : B-007

En tant que chef de projet débutant en SAP, je veux trouver dans le glossaire les mots du schéma 0 afin de ne pas buter sur SAP GUI ou BW en lisant la comparaison.

Critères d'acceptation
- [x] `glossaire.json` reçoit les six termes de la section 5 du dossier (« Termes du schéma 0 à ajouter »), avec leur nom complet, catégorie, définition et « Pour le DP » : SAP GUI (`tech`), BW (`tech`), Analytique embarquée (`tech`), EhP (`run`), Feature Pack Stack (`run`), Suite on HANA (`tech`).
- [x] `documents` vaut `["mig"]` pour les six ; la clé du schéma 0 est ajoutée par US-054.
- [x] `glossaire.en.json` reçoit les six termes anglais du dossier, reliés par `termeFr`. « Embedded analytics » porte `nomFr` « Analytique embarquée ».
- [x] Le terme « Feature » (catégorie agile) ne change pas. Une recherche « feature » trouve les deux termes.
- [x] Chaque nouveau terme est trouvé par sa recherche, en français et en anglais.
- [x] Le glossaire compte 314 termes ; le compteur de l'accueil l'affiche. `CLAUDE.md` donne le bon nombre.
- [x] `node outils/verifier.mjs` passe sans erreur (anglais aligné sur le français).

Journal
- 2026-11-26 · po · story créée depuis la section 5 du dossier de l'expert SAP
- 2026-11-27 · Walid · Q7 : « Validée » sans maquette (« Oui »)
- 2026-11-27 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; six termes FR et EN ajoutés, glossaire à 314. Non publiée.
- 2026-11-30 · persona-pm · testée : critères tenus ; termes absents ou non reliés listés (points 11, 12, 18) : [rapports/2026-11-30-lot-5-ecc-s4hana.md](rapports/2026-11-30-lot-5-ecc-s4hana.md)


### US-051 · Schéma 1 : bascule ECC → S/4HANA dans les flux P2P et O2C
- Statut : À tester
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : oui · Maquette : maquettes/ecc-s4hana.html (écran 3)
- Dépend de : aucune
- Sert : B-007

En tant que chef de projet du domaine logistique, je veux voir, étape par étape d'un flux que je connais, ce qui change en S/4HANA afin de savoir où se situent l'effort et les risques de mon domaine.

Critères d'acceptation
- [x] `shared/flux.js` et `shared/flux.css` ajoutent dans l'en-tête du flux une bascule à deux positions, « Le flux » / « ECC → S/4HANA ». « Le flux » est la position par défaut. La position active est annoncée aux lecteurs d'écran (`aria-pressed`).
- [ ] En position « Le flux », les quatre flux FR et EN restent identiques à leurs captures de référence. (Plan-to-Produce, Record-to-Report et les pages anglaises : inchangés. P2P et O2C : dessin et détail inchangés, mais la ligne de la bascule s'ajoute au-dessus du dessin.)
- [x] La bascule n'apparaît que si le JSON du flux contient des données `s4`. Plan-to-Produce, Record-to-Report et les pages anglaises n'en ont pas dans cette story.
- [x] Champs ajoutés à chaque étape du JSON de `schemas/flux-p2p.html` et `schemas/flux-o2c.html` : `s4.impact` (`faible`, `moyen` ou `fort`), `s4.de` (bas de la fourchette, facultatif), `s4.precision` (facultatif), `s4.ecc`, `s4.s4`, `s4.qui`, `s4.dp`. Textes repris des sections 1.1 et 1.2 du dossier.
- [x] En position « ECC → S/4HANA », chaque étape porte une pastille d'impact écrite en mots : Faible, Moyen ou Fort, fourchette permise, avec un mot de précision (Q3, décision de Walid du 26/11/2026).
- [x] Niveaux affichés. P2P : 1 Faible ; 2 Fort (préalable) ; 3 Moyen à fort (selon l'entrepôt, depuis le 30/11/2026) ; 4 Faible ; 5 Fort (côté finance) ; 6 Faible. O2C : 1 Fort (préalable) ; 2 Fort ; 3 Faible à fort (selon l'entrepôt) ; 4 Moyen à fort (selon l'entrepôt, depuis le 30/11/2026) ; 5 Faible à moyen ; 6 Faible.
- [x] Le détail de l'étape affiche un bloc « ECC → S/4HANA » avec sa pastille et quatre rubriques : « En ECC », « En S/4HANA », « Qui est touché », « Pour le DP ». Il se place avant « Ce que surveille le DP ». Le reste du détail ne change pas.
- [x] Changer d'étape garde la position de la bascule. Clavier : Entrée et Espace sur une étape, comme aujourd'hui.
- [x] Textes de la bascule, des niveaux et des rubriques dans `fr.json`.
- [x] Pastilles lisibles à 4,5:1 au moins en clair et en sombre ; ratios notés au journal. Bascule de 40 px de haut au moins.
- [x] Captures de référence de P2P et O2C ajoutées en position « ECC → S/4HANA ».

Journal
- 2026-11-26 · po · story créée depuis le dossier de l'expert SAP (schéma 1) et l'écran 3 de la maquette
- 2026-11-26 · Walid · maquette validée, Q1 à Q6 tranchées (« ok vasy avec les recommandations ») ; statut « Validée » (inscrit par le po)
- 2026-11-27 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; pastilles Faible 13,9:1 / 12,4:1, Moyen 14,2:1 / 12,1:1, Fort 13,3:1 / 12,5:1 (clair / sombre) ; bascule active 6,2:1 (P2P) et 5,6:1 (O2C) en clair, 6,9:1 et 7,7:1 en sombre ; bascule de 40 px. Non publiée.
- 2026-11-30 · persona-pm · testée : « Prêt avec réserves » ; précision absente des pastilles du dessin (critère tenu à moitié), niveaux discordants avec le schéma 3, légende (points 1 à 5) : [rapports/2026-11-30-lot-5-ecc-s4hana.md](rapports/2026-11-30-lot-5-ecc-s4hana.md)


### US-052 · Schéma 2 : page « L'entrepôt : quelle cible pour un LE-WM d'ECC »
- Statut : À tester
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui · Maquette : maquettes/ecc-s4hana.html (écran 4)
- Dépend de : US-049 (popup commune)
- Sert : B-007

En tant que chef de projet du domaine logistique, je veux comparer les quatre devenirs d'un entrepôt LE-WM et trier ceux qui conviennent à mon cas afin de poser la bonne question d'entrepôt dès le cadrage.

Critères d'acceptation
- [x] Une page française existe dans `schemas/`, avec l'en-tête commun, le fil d'Ariane « De ECC à S/4HANA / L'entrepôt », le sélecteur FR / EN et le glossaire. Contenu en JSON dans la page, repris de la section 2.1 du dossier.
- [x] En haut : surtitre, titre, phrase d'introduction de la maquette.
- [x] Trois questions à réponse Oui / Non (Q1 contrat cloud, Q2 entrepôt automatisé ou autonome, Q3 processus simples). Un second clic sur la réponse choisie l'efface. Un bouton « Effacer les réponses » remet tout à zéro.
- [x] Règles d'estompage, celles du dossier relues par l'expert (Q5, décision de Walid du 26/11/2026) :
  - A : écartée si Q1 = Non (voie fermée depuis le 31/05/2026) ; « À étudier » si Q1 = Oui (sursis jusqu'à fin 2030).
  - B : écartée si Q2 = Oui ou Q3 = Non ; « À étudier » si Q3 = Oui et Q2 n'est pas Oui.
  - C : jamais écartée ; « À étudier » dès qu'une réponse est donnée, avec la mention « Si l'entrepôt doit tourner quand l'ERP s'arrête, préférer D ».
  - D : écartée si Q2 = Non ; « À étudier » si Q2 = Oui.
  - Sans réponse : « Répondez aux questions ». Réponses qui ne tranchent pas : « Non tranchée ». Tout à Non ne laisse que C.
- [x] Une option écartée s'estompe, dit pourquoi en une phrase et reste cliquable.
- [x] La phrase « Aide à la réflexion, pas une décision » est toujours visible près des questions.
- [x] Quatre options cliquables, avec leur date limite, une jauge d'effort en mots (A Faible, B Faible à moyen, C Moyen à fort, D Fort) et leur cas d'usage. L'option A est présentée comme un sursis, pas une cible.
- [x] Clic sur une option : popup commune, rubriques « En ECC », « En S/4HANA », « Qui est touché », « Pour le DP ». Précédent / Suivant passent d'une option à l'autre.
- [x] Ligne de temps 2025 à 2031 : 31/12/2025 (fin annoncée à l'origine, marquée comme ancienne), 31/05/2026, 31/12/2027, 31/12/2030, et un repère « Aujourd'hui » placé à la date du jour. Sur téléphone, elle devient une liste.
- [x] Mention « Dates lues le 26/11/2026. Elles ont changé deux fois en 2026 : à revérifier avant chaque comité. »
- [x] Bloc « Pour aller plus loin » vers les schémas 0, 1 et 3 (un schéma pas encore livré n'est pas affiché).
- [x] Les réponses sont annoncées aux lecteurs d'écran (`aria-pressed`), et le changement d'état des options aussi.
- [x] La page est ajoutée aux captures de référence.

Journal
- 2026-11-26 · po · story créée depuis le dossier de l'expert SAP (schéma 2) et l'écran 4 de la maquette
- 2026-11-26 · Walid · maquette validée, Q1 à Q6 tranchées (« ok vasy avec les recommandations ») ; statut « Validée » (inscrit par le po)
- 2026-11-27 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; règles d'estompage dans le JSON de chaque option, testées (tout à Non ne laisse que C). Non publiée.
- 2026-11-30 · persona-pm · testée : critères tenus ; réserves sur « à vérifier » de LE-WM, Q2, jauge, popup (points 8, 13, 15, 16, 19) : [rapports/2026-11-30-lot-5-ecc-s4hana.md](rapports/2026-11-30-lot-5-ecc-s4hana.md)


### US-053 · Schéma 3 : page « Disparaît, remplacé, devient obligatoire »
- Statut : À tester
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui · Maquette : maquettes/ecc-s4hana.html (écran 5, popup en variante B)
- Dépend de : US-049 (popup commune)
- Sert : B-007

En tant que chef de projet qui suit une conversion en comité, je veux la liste des changements imposés par S/4HANA dans mon domaine, avec l'effort et les préalables, afin de savoir quoi suivre et quoi lancer en premier.

Critères d'acceptation
- [x] Une page française existe dans `schemas/`, avec l'en-tête commun, le fil d'Ariane « De ECC à S/4HANA / Disparaît, remplacé, obligatoire », le sélecteur FR / EN et le glossaire. Contenu en JSON dans la page, repris de la section 3.1 du dossier.
- [x] Trois colonnes : « Disparaît », « Remplacé par », « Devient obligatoire », chacune avec son nombre de cartes.
- [x] 13 cartes. Business Partner n'a qu'une carte, dans « Devient obligatoire » (Q6, décision de Walid du 26/11/2026). Elle reprend le texte ECC de la carte 3 du dossier, le texte S/4HANA de la carte 13 (« … la conversion ne démarre pas »), et « Qui est touché » et « Pour le DP » de la carte 3. « Disparaît » compte donc 3 cartes, « Remplacé par » 6, « Devient obligatoire » 4.
- [x] Chaque carte porte : un nom, une étiquette de domaine, une jauge d'effort en mots, et « Préalable à la conversion » quand c'est le cas (Base HANA, Universal Journal et Material Ledger, Business Partner).
- [x] Filtres : domaine (Tous, MM, SD, PP, WM, FI/CO, Données, Technique) et « Préalables seulement ». La carte « SAP GUI → Fiori » (Tous) reste sous chaque domaine. Un compteur « N cartes sur 13 » est annoncé aux lecteurs d'écran. Une colonne vide affiche « Aucune carte pour ce filtre ».
- [x] Clic sur une carte : popup commune, avec « En ECC » et « En S/4HANA » côte à côte sur bureau (Q4, décision de Walid du 26/11/2026), l'un sous l'autre sur téléphone, puis « Qui est touché » et « Pour le DP ».
- [x] Précédent / Suivant ne passent que par les cartes affichées par le filtre.
- [x] La carte « LE-WM » propose un lien vers le schéma 2 (s'il est livré).
- [x] Pied : « La liste exacte dépend de votre système : elle sort du SAP Readiness Check et du Simplification Item Check. », termes reliés au glossaire.
- [x] Bloc « Pour aller plus loin » vers les schémas 0, 1 et 2 (un schéma pas encore livré n'est pas affiché).
- [x] Sur téléphone, les colonnes s'empilent dans le même ordre. Filtres de 40 px de haut au moins.
- [x] La page est ajoutée aux captures de référence.

Journal
- 2026-11-26 · po · story créée depuis le dossier de l'expert SAP (schéma 3) et l'écran 5 de la maquette
- 2026-11-26 · Walid · maquette validée, Q1 à Q6 tranchées (« ok vasy avec les recommandations ») ; statut « Validée » (inscrit par le po)
- 2026-11-27 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; 13 cartes (3, 6, 4), Business Partner dans « Devient obligatoire » seulement. Non publiée.
- 2026-11-30 · persona-pm · testée : critères tenus ; efforts discordants avec les flux, jauge (points 1, 13) : [rapports/2026-11-30-lot-5-ecc-s4hana.md](rapports/2026-11-30-lot-5-ecc-s4hana.md)


### US-054 · Accueil : section « De ECC à S/4HANA »
- Statut : À tester
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui · Maquette : maquettes/ecc-s4hana.html (écran 1, option A)
- Dépend de : US-049, US-050, US-051, US-052, US-053
- Sert : B-007

En tant que chef de projet qui arrive sur le portail, je veux trouver d'un bloc tout ce qui explique le passage d'ECC à S/4HANA afin de ne pas chercher dans les PDF.

Critères d'acceptation
- [x] Une section « De ECC à S/4HANA » est placée juste après le parcours conseillé (Q1, option A, décision de Walid du 26/11/2026). Sous-titre : « Ce qui change quand on passe d'ECC à S/4HANA, vu du domaine logistique. »
- [x] `documents.json` déclare les trois pages (type `schema`) et la nouvelle section de l'accueil, dans l'ordre : schéma 0, schéma 2, schéma 3.
- [x] Trois cartes, avec titre et description de la maquette. Le compteur de section (« 3 schémas ») est calculé.
- [x] Sous les cartes, une ligne renvoie au schéma 1 : « Étape par étape : ouvrez Procure-to-Pay ou Order-to-Cash et choisissez la vue « ECC → S/4HANA ». », avec un lien vers chaque flux.
- [x] Dans la section des flux, les cartes P2P et O2C portent l'étiquette « ECC → S/4HANA ». Plan-to-Produce et Record-to-Report ne changent pas.
- [ ] Pastille « Nouveau » à côté du titre de section, comme dans la maquette. Durée : la même règle que la question Q8 du lot 4, une fois tranchée. (Pastille posée ; durée en attente de Q8 du lot 4.)
- [x] Les fils d'Ariane des trois pages ramènent à cette section.
- [x] Aperçus `apercus/<clé>.jpg` des trois pages, faits comme celui du schéma des rôles.
- [x] Les 18 termes ajoutés pour B-007 (12 déjà publiés, 6 de US-050) citent la clé du schéma qui les emploie, en plus de `mig`.
- [x] Sur téléphone, la section suit le format compact de l'accueil (US-034).
- [x] `CLAUDE.md` décrit la nouvelle section, les trois pages et le champ `s4` des flux.
- [x] Captures de référence de l'accueil refaites (FR).

Journal
- 2026-11-26 · po · story créée depuis l'écran 1 de la maquette (option A)
- 2026-11-26 · Walid · maquette validée, Q1 à Q6 tranchées (« ok vasy avec les recommandations ») ; statut « Validée » (inscrit par le po)
- 2026-11-27 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; section, cartes, ligne vers P2P et O2C, étiquettes, aperçus s0, s2, s3 ; termes reliés aux schémas. Non publiée.
- 2026-11-30 · persona-pm · testée : critères tenus sauf durée de la pastille (connu) ; renvoi PAM vers `s2` inexact (point 18) : [rapports/2026-11-30-lot-5-ecc-s4hana.md](rapports/2026-11-30-lot-5-ecc-s4hana.md)


### Bloc B · Anglais

Règles communes au bloc : textes anglais repris du dossier (S0.2, 1.3, 1.4, 2.2, 3.2), mis en anglais américain selon Q6 du lot 2 (« program », « organized », « authorizations », « license », « labor », « decentralized »). « For the PD » devient le libellé déjà en place sur le portail (« For the program director »). Noms des entreprises fictives inchangés.

### US-055 · Schéma 0 et section d'accueil en anglais
- Statut : À tester
- Priorité : basse (proposée)
- Taille : M
- Maquette nécessaire : non (traduction ; mise en page de US-049 et US-054)
- Dépend de : US-049, US-054
- Sert : B-007, B-001

En tant que visiteur anglophone, je veux la comparaison ECC / S/4HANA et sa section d'accueil en anglais afin de comprendre le passage dans ma langue.

Critères d'acceptation
- [x] Une page anglaise du schéma 0 existe (`-en.html`), avec `data-langue-fixe` et un lien `rel=alternate` vers la page française, comme le schéma des rôles. Le sélecteur bascule d'une page à l'autre.
- [x] Textes repris de la section S0.2 du dossier, selon les règles du bloc.
- [x] Les textes d'interface de la popup commune et de la page sont dans `en.json`.
- [x] En anglais, la section d'accueil, ses trois cartes, la ligne vers P2P et O2C et l'étiquette « ECC → S/4HANA » sont traduites (titres et descriptions anglais dans `documents.json`).
- [x] Une page des schémas 2 ou 3 pas encore traduite s'ouvre en français avec l'étiquette « In French ».
- [x] Aperçu anglais du schéma 0 (`apercus/<clé>.en.jpg`). Captures de référence anglaises refaites.
- [x] Vérifié à 375 px et à 1440 px : aucun débordement.

Journal
- 2026-11-26 · po · story créée
- 2026-11-27 · Walid · Q7 : « Validée » sans maquette (« Oui »)
- 2026-11-30 · session principale · livrée : textes des sections anglaises du dossier, en anglais américain ; règles d'estompage identiques au français (testées) ; vérifiée à 375 et 1440 px, clair et sombre, sans débordement ; aperçus s0EN, s2EN, s3EN. Non publiée.


### US-056 · Schéma 1 en anglais (P2P et O2C)
- Statut : À tester
- Priorité : basse (proposée)
- Taille : S
- Maquette nécessaire : non (traduction ; mise en page de US-051)
- Dépend de : US-051
- Sert : B-007, B-001

En tant que visiteur anglophone, je veux la vue « ECC → S/4HANA » des flux P2P et O2C en anglais afin de suivre le changement étape par étape dans ma langue.

Critères d'acceptation
- [x] Le JSON de `schemas/flux-p2p-en.html` et `schemas/flux-o2c-en.html` reçoit les champs `s4` des 12 étapes, repris des sections 1.3 et 1.4 du dossier, selon les règles du bloc.
- [x] Mêmes niveaux d'impact qu'en français, écrits Low / Medium / High, avec fourchettes et précisions (« prerequisite », « finance side », « depending on the warehouse »).
- [x] Textes de la bascule et des rubriques dans `en.json`.
- [x] La bascule apparaît sur les deux pages anglaises ; Plan-to-Produce et Record-to-Report n'en ont toujours pas.
- [x] Vérifié à 375 px et à 1440 px : aucun débordement. Captures de référence anglaises refaites.

Journal
- 2026-11-26 · po · story créée
- 2026-11-27 · Walid · Q7 : « Validée » sans maquette (« Oui »)
- 2026-11-30 · session principale · livrée : textes des sections anglaises du dossier, en anglais américain ; règles d'estompage identiques au français (testées) ; vérifiée à 375 et 1440 px, clair et sombre, sans débordement ; aperçus s0EN, s2EN, s3EN. Non publiée.


### US-057 · Schémas 2 et 3 en anglais
- Statut : À tester
- Priorité : basse (proposée)
- Taille : M
- Maquette nécessaire : non (traduction ; mise en page de US-052 et US-053)
- Dépend de : US-052, US-053, US-055
- Sert : B-007, B-001

En tant que visiteur anglophone, je veux les pages de l'entrepôt et des changements imposés en anglais afin de les utiliser en comité avec une équipe internationale.

Critères d'acceptation
- [x] Une page anglaise de chaque schéma existe (`-en.html`), avec `data-langue-fixe` et un lien `rel=alternate` vers la page française.
- [x] Textes repris des sections 2.2 et 3.2 du dossier, selon les règles du bloc. Questions, statuts des options (« Ruled out », « Worth studying »… libellés relus par Walid) et filtres traduits.
- [x] Schéma 3 : une seule carte Business Partner, dans « Becomes mandatory », construite comme en français (Q6).
- [x] Les règles d'estompage du schéma 2 donnent les mêmes résultats qu'en français.
- [x] Aperçus anglais des deux pages. L'étiquette « In French » disparaît de leurs cartes.
- [x] Vérifié à 375 px et à 1440 px : aucun débordement. Captures de référence anglaises refaites.

Journal
- 2026-11-26 · po · story créée
- 2026-11-27 · Walid · Q7 : « Validée » sans maquette (« Oui »)
- 2026-11-30 · session principale · livrée : textes des sections anglaises du dossier, en anglais américain ; règles d'estompage identiques au français (testées) ; vérifiée à 375 et 1440 px, clair et sombre, sans débordement ; aperçus s0EN, s2EN, s3EN. Non publiée.


### Bloc C · Supports existants

### US-058 · Deck « Migration » : dates et compatibility packs à jour
- Statut : À affiner
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non (PDF existant)
- Dépend de : aucune
- Sert : B-007

Seul Walid peut faire cette story : le deck est un artefact privé sur claude.ai. Claude Code contrôle ensuite le PDF et le remplace.

En tant que chef de projet qui lit le deck de migration après les schémas, je veux y trouver les mêmes dates afin de ne pas douter de l'un ou de l'autre.

Critères d'acceptation
- [ ] Diapositive « Le compte à rebours ECC » : la transition option reste « 2031 à 2033 », complétée de « jusqu'au 31/12/2035 sous conditions, depuis le 13/10/2026 » (écart 1 du dossier).
- [ ] Tableau « Ce qui change concrètement » : « EWM (WM en compatibilité) » devient « EWM ou Stock Room Management ; WM en compatibilité seulement sous contrat cloud, jusqu'à fin 2030 » (écart 2 du dossier).
- [ ] Même correction dans le deck anglais (`migEN`).
- [ ] Walid exporte les deux decks en PDF ; ils sont anonymisés et contrôlés (aucune information client) avant de remplacer les fichiers du même nom dans `documents/`.
- [ ] Aperçus `apercus/mig.jpg` et `apercus/migEN.jpg` refaits si la première page change.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-11-26 · po · story créée depuis la section 4 du dossier (« Écarts avec le contenu existant »)

### Questions du lot 5

Q1 à Q6 : tranchées par Walid le 26/11/2026 (voir en tête du lot).

- Q7 · (tranchée le 27/11/2026 : oui) US-050 et US-055 à US-057 n'ont pas de maquette propre (données et traduction). Peuvent-elles passer en « Validée » ? Option recommandée : oui, comme les traductions du lot 2.
- Q8 · Publication. Option recommandée : publier le français dès US-054 livrée, les quatre schémas ensemble. Autre option : publier le schéma 1 seul plus tôt : il ne crée aucune page, la vue par défaut des flux ne change pas.
- Q9 · (27/11/2026 : Walid publie le schéma 0 sans attendre la mise à jour du deck, en connaissance de l'écart) Deck « Migration » (US-058). Le dossier ne demande pas de remplacer 2035 par 2033 : il demande d'ajouter « jusqu'à fin 2035 sous conditions » à la période 2031 à 2033. À confirmer avant de modifier le deck.

## Lot 6 · L'entrepôt pas à pas

Sert B-007, partie « flux interne de l'entrepôt » (source persona-pm, importance « important ») : voir l'enchaînement livraison entrante, Handling Unit, EWM, sortie de marchandises, que P2P et O2C montrent en une ou deux cases.

Sources :
- Contenu : [`contenus/entrepot-ewm.md`](contenus/entrepot-ewm.md), dossier de l'expert SAP du 30/11/2026. Français : sections 1 et 2. Anglais : section 3. Glossaire : section 5. Les textes sont repris sans réécriture. Toute retouche de fond passe par l'expert SAP.
- Maquette : [`maquettes/entrepot-ewm.html`](maquettes/entrepot-ewm.html), validée par Walid le 30/11/2026 (« oui ok je valide »).

Décisions de Walid du 30/11/2026, sur le dossier (« ok on part là dessus ») :
- Deux flux dans le gabarit des flux : « Réception et rangement » et « Préparation et expédition », 6 étapes chacun, avec la vue « ECC → S/4HANA ».
- Tableau du bas « Ce que voit l'entrepôt », compté en vannes (évolution du gabarit, `ui.unitBoard`).
- Placés dans « Principaux flux logistiques ». Liens depuis P2P (étape 3) et O2C (étapes 3 et 4).
- Inventaire en fin de réception (6e étape). Écart de 2 vannes gardé. Points « à vérifier » du dossier affichés tels quels.

Décisions de Walid du 30/11/2026, sur la maquette (les 4 recommandations) :
- Couleur : celle du flux détaillé. Réception `k: 1` (bleu de P2P), expédition `k: 2` (vert d'O2C). Aucune couleur nouvelle.
- Lien : bandeau sous « Ce qui se passe » (champ `zoom` de l'étape), visible dans les deux vues. Depuis la vue « ECC → S/4HANA », il ouvre le zoom avec `?vue=s4`.
- Ordre de l'accueil : P2P, Réception et rangement, PtP, O2C, Préparation et expédition, R2R.
- Trois marques du zoom : surtitre « Zoom entrepôt », ligne « Détaille : … » (champ `zoomDe`), étiquette « Zoom entrepôt » sur la carte d'accueil. Plus le champ `acctNote` (« Même écriture que l'étape 3 du flux P2P. »).
- Versions anglaises dans le même lot. Elles suivent la règle Q7 du lot 5 : traduction sans maquette propre, « Validée ».

Règles communes au lot :
- Couleurs, tailles et rayons uniquement depuis `shared/theme.css`. Pas d'ambre : les flux n'ont pas de repère « Exemple fil rouge ».
- Impact toujours écrit en mots (Faible, Moyen, Fort, fourchette et précision), jamais une couleur seule.
- Chiffres de l'exemple marqués fictifs, comme dans le dossier.
- Les termes en gras des blocs `s4` ouvrent le glossaire ; chacun existe dans `glossaire.json` (pages anglaises : `glossaire.en.json`).
- Vérifié en clair et en sombre, à 375 px et à 1440 px : aucun défilement horizontal de la page (le dessin défile dans sa carte, comme P2P). Cibles d'au moins 40 px. Contraste AA, ratios notés au journal pour tout élément nouveau.
- Tout texte d'interface nouveau est dans `fr.json` (et `en.json` dans les stories anglaises), ou dans le bloc `ui` du flux comme les textes actuels du gabarit. `node outils/verifier.mjs` passe sans erreur.
- Aperçus `apercus/<clé>.jpg` faits comme ceux des flux existants. Captures de référence (`outils/captures/`) ajoutées ou refaites pour chaque page touchée.
- Noms proposés : `schemas/flux-reception.html` et `schemas/flux-expedition.html` (anglais en `-en.html`) ; clés `inb`, `outb`, `inbEN`, `outbEN`. À confirmer par la session principale.

Ordre de développement proposé : US-059 (glossaire), US-060 (gabarit), US-061 et US-062 (flux FR), US-063 (liens P2P et O2C), US-064 (accueil) ; puis l'anglais : US-065, US-066, US-067.

### Bloc A · Socle

### US-059 · Glossaire : neuf termes de l'entrepôt et Handling Unit corrigée, FR et EN
- Statut : À tester
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non (données)
- Dépend de : aucune
- Sert : B-007

En tant que chef de projet débutant en SAP, je veux trouver dans le glossaire les mots de l'entrepôt (tâche, ordre, vague, emplacement) afin de suivre un atelier EWM sans buter sur le vocabulaire.

Critères d'acceptation
- [ ] `glossaire.json` reçoit les neuf termes de la section 5 du dossier, textes repris tels quels : Tâche d'entrepôt, Ordre d'entrepôt, Ordre de transfert, Vague d'entrepôt, Emplacement, Inventaire physique, Unité de transport (`proc`), Terminal RF (`tech`), SAP TM (`proc`).
- [ ] `glossaire.en.json` reçoit les neuf termes anglais du dossier, reliés par `termeFr`, avec `nomFr` quand le dossier le donne.
- [ ] « Handling Unit » est corrigé en FR et en EN : définition et « Pour le DP » de la section 5 (« Optionnelle dans ECC, centrale dans EWM »).
- [ ] Le terme « Wave » (catégorie `agile`) ne change pas. Une recherche « vague » ou « wave » trouve les deux termes.
- [ ] Champ `documents` : les clés `inb` et `outb` n'existent pas encore. En attendant US-064, les termes citent les clés déjà déclarées (`p2p` pour la réception, `o2c` pour l'expédition, `s2` pour Ordre de transfert). US-064 pose les clés du dossier.
- [ ] Chaque nouveau terme est trouvé par sa recherche, en français et en anglais.
- [ ] Le glossaire compte 328 termes ; le compteur de l'accueil l'affiche. `CLAUDE.md` donne le bon nombre.
- [ ] `node outils/verifier.mjs` passe sans erreur (anglais aligné sur le français).

Journal
- 2026-11-30 · po · story créée depuis la section 5 du dossier ; « Validée » selon la règle Q7 du lot 5 (données et traduction sans maquette, décision de Walid du 30/11/2026)
- 2026-11-30 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; FR et EN. Non publiée.
- 2026-11-30 · persona-pm · testée : critères tenus ; termes absents ou non reliés (Lot de contrôle, Décision d'emploi, Document article, SAP TM non en gras), « vague » à trois sens (points 12, 13) : [rapports/2026-11-30-lot-6-entrepot.md](rapports/2026-11-30-lot-6-entrepot.md)

### US-060 · Gabarit des flux : tableau en vannes, note d'écriture et marques du zoom
- Statut : À tester
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : oui · Maquette : maquettes/entrepot-ewm.html (écrans 1, 3 et 5)
- Dépend de : aucune
- Sert : B-007

En tant que chef de projet du domaine logistique, je veux un tableau qui compte les pièces dans l'entrepôt et des repères qui me disent que je lis un détail de P2P ou d'O2C afin de comprendre où est la marchandise sans perdre le fil du flux d'origine.

Critères d'acceptation
- [ ] `shared/flux.js` lit un champ facultatif `ui.unitBoard`, paire singulier / pluriel (`["vanne", "vannes"]`). Le tableau du bas l'utilise s'il existe : singulier si la valeur absolue est inférieure à 2 (« 0 vanne », « 2 vannes »), sinon pluriel. Sans ce champ, le tableau garde `ui.unit`.
- [ ] Les écritures comptables gardent `ui.unit` (« € ») dans tous les cas.
- [ ] Champ facultatif `acctNote` d'une étape : une ligne sous l'écriture, avant la note commune des écritures.
- [ ] Champ facultatif `zoomDe` du flux (`[libellé, adresse]`) : le surtitre devient « Principaux flux logistiques · Zoom entrepôt », et une ligne « Détaille : <libellé> → » s'affiche sous le sous-titre, avec un lien vers le flux d'origine. Le lien vise la même vue (« Le flux » ou `?vue=s4`) que la page en cours.
- [ ] L'étiquette « Zoom entrepôt » est neutre (gris de `theme.css`), sans couleur nouvelle.
- [ ] Le champ `k` accepte toujours 1 à 4 ; aucune entrée nouvelle dans `COULEURS`.
- [ ] Sans ces champs, rien ne change : P2P, PtP, O2C et R2R, FR et EN, dans les deux vues, restent identiques à leurs captures de référence.
- [ ] Les textes « Zoom entrepôt » et « Détaille : » sont dans `fr.json` (ou le bloc `ui`, comme les textes du gabarit).
- [ ] Le lien « Détaille » a une cible de 40 px de haut au moins et un focus visible.
- [ ] `CLAUDE.md` décrit les champs `ui.unitBoard`, `acctNote` et `zoomDe`.

Journal
- 2026-11-30 · po · story créée depuis la maquette (écrans 1, 3, 5) ; « Validée » sur la maquette validée par Walid le 30/11/2026 (inscrit par le po)
- 2026-11-30 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; FR et EN. Non publiée.
- 2026-11-30 · persona-pm · testée : « Prêt avec réserves » ; ligne « Détaille » qui ne suit pas la bascule, `acctNote` après la note commune (points 5, 8) : [rapports/2026-11-30-lot-6-entrepot.md](rapports/2026-11-30-lot-6-entrepot.md)

### Bloc B · Français

### US-061 · Flux « Réception et rangement »
- Statut : À tester
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : oui · Maquette : maquettes/entrepot-ewm.html (écrans 1 à 3, flux « Réception et rangement »)
- Dépend de : US-059, US-060
- Sert : B-007

En tant que chef de projet du domaine logistique, je veux suivre pas à pas ce qui se passe dans l'entrepôt entre l'annonce du fournisseur et la pièce rangée afin de savoir qui agit, quand le stock SAP change, et où sont les risques.

Critères d'acceptation
- [ ] Une page française existe dans `schemas/`, sur le gabarit des flux, avec l'en-tête commun, le fil d'Ariane « Principaux flux logistiques / Réception et rangement », le sélecteur FR / EN et le glossaire. Contenu en JSON dans la page, repris de la section 1 du dossier.
- [ ] En-tête : surtitre avec « Zoom entrepôt », titre, sous-titre et intro du dossier ; ligne « Détaille : Procure-to-Pay (P2P), étape 3 « Réception de la marchandise » → » vers `flux-p2p.html`.
- [ ] Couleur `k: 1`, le bleu de P2P.
- [ ] Quatre équipes : Achats (MM-PUR), Quai de réception (EWM), Qualité (QM), Magasin (EWM · MM-IM).
- [ ] Six étapes dans cet ordre : Annonce de l'arrivée, Déchargement et Handling Units, Entrée de marchandises, Contrôle qualité, Rangement, Inventaire. Chacune avec toutes ses rubriques du dossier (qui, module, document, ce qui se passe, dans SAP, exemple, ce que surveille le DP, mots à connaître).
- [ ] Écritures : étape 3, débit « Stock », crédit « GR/IR (reçu non facturé) », 620 000 €, avec `acctNote` « Même écriture que l'étape 3 du flux P2P. » ; étape 6, débit « Écart d'inventaire (charge) », crédit « Stock », 1 000 €. Les autres étapes affichent leur phrase « aucune écriture comptable ».
- [ ] Tableau « Ce que voit l'entrepôt », en vannes, cinq lignes à base 0 : annoncées, au quai, en stock SAP, dont bloquées en contrôle, rangées. Variations du dossier, étape par étape. État final : 0, 0, 1 238, 0, 1 238.
- [ ] Vue « ECC → S/4HANA » : 1 Faible à moyen ; 2 Faible à fort ; 3 Moyen ; 4 Faible ; 5 Faible à fort ; 6 Faible à moyen. Précision « selon l'entrepôt » sur les fourchettes. Quatre rubriques par étape, textes du dossier.
- [ ] Liens du bloc `s4` : étape 3 « Voir le flux P2P » vers `flux-p2p.html?vue=s4` ; étape 5 « Voir la page L'entrepôt » vers `ecc-entrepot.html`.
- [ ] Le point « à vérifier » de l'étape 4 (cas de contrôle limités, note SAP) est affiché tel quel.
- [ ] Les termes en gras des blocs `s4` ouvrent le glossaire.
- [ ] « Dérouler l'exemple », Précédent / Suivant, clavier (Entrée, Espace) et `?vue=s4` marchent comme sur P2P.
- [ ] La page est ajoutée aux captures de référence, dans les deux vues.

Journal
- 2026-11-30 · po · story créée depuis la section 1 du dossier et la maquette ; « Validée » sur la maquette validée par Walid le 30/11/2026 (inscrit par le po)
- 2026-11-30 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; FR et EN. Non publiée.
- 2026-11-30 · persona-pm · testée : « Prêt avec réserves » ; chiffres et niveaux justes ; ordre contrôle / rangement contraire à P2P, captures de référence introuvables, inventaire non annoncé (points 1, 4, 14) : [rapports/2026-11-30-lot-6-entrepot.md](rapports/2026-11-30-lot-6-entrepot.md)

### US-062 · Flux « Préparation et expédition »
- Statut : À tester
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : oui · Maquette : maquettes/entrepot-ewm.html (écrans 1 et 2, flux « Préparation et expédition »)
- Dépend de : US-059, US-060
- Sert : B-007

En tant que chef de projet du domaine logistique, je veux suivre pas à pas la préparation d'une livraison jusqu'au départ du camion afin de comprendre ce qui peut retarder une expédition ou fausser le stock.

Critères d'acceptation
- [ ] Une page française existe dans `schemas/`, sur le gabarit des flux, avec l'en-tête commun, le fil d'Ariane « Principaux flux logistiques / Préparation et expédition », le sélecteur FR / EN et le glossaire. Contenu en JSON dans la page, repris de la section 2 du dossier.
- [ ] En-tête : surtitre avec « Zoom entrepôt », titre, sous-titre et intro du dossier ; ligne « Détaille : Order-to-Cash (O2C), étapes 3 « Livraison sortante » et 4 « Préparation et sortie » → » vers `flux-o2c.html`.
- [ ] Couleur `k: 2`, le vert d'O2C.
- [ ] Quatre équipes : Expéditions (SD), Pilotage de l'entrepôt (EWM), Préparation (EWM), Quai d'expédition (EWM · MM-IM).
- [ ] Six étapes dans cet ordre : Demande de livraison à l'entrepôt, Vague et ordres d'entrepôt, Prélèvement, Emballage, Chargement, Sortie de marchandises. Chacune avec toutes ses rubriques du dossier.
- [ ] Écriture de l'étape 6 : débit « Coût des ventes », crédit « Stock », 6 000 €, avec `acctNote` « Même écriture que l'étape 4 du flux O2C. ». Les autres étapes affichent leur phrase « aucune écriture comptable ».
- [ ] Tableau « Ce que voit l'entrepôt », en vannes, six lignes : stock SAP total et dont en emplacement (base 1 238), à prélever, prélevées à emballer, emballées, chargées (base 0). Note `bnoteBase` du dossier (stock de départ laissé par la réception). État final : 1 226, 1 226, puis 0 partout.
- [ ] Vue « ECC → S/4HANA » : étapes 1 à 5 Faible à fort ; 6 Moyen. Précision « selon l'entrepôt », et « selon l'entrepôt et le transport » à l'étape 5. Quatre rubriques par étape, textes du dossier.
- [ ] Liens du bloc `s4` : étapes 1 et 6 « Voir le flux O2C » vers `flux-o2c.html?vue=s4`.
- [ ] Les points « à vérifier » sont affichés tels quels : étape 2 (vagues et Stock Room Management, note SAP), étape 4 (mécanisme d'édition d'EWM, emballage avec Stock Room Management).
- [ ] Étape 5 : l'échéance du transport d'ECC (LE-TRA, fin 2030) et son successeur SAP TM sont ceux du dossier.
- [ ] Les termes en gras des blocs `s4` ouvrent le glossaire.
- [ ] « Dérouler l'exemple », Précédent / Suivant, clavier et `?vue=s4` marchent comme sur O2C.
- [ ] La page est ajoutée aux captures de référence, dans les deux vues.

Journal
- 2026-11-30 · po · story créée depuis la section 2 du dossier et la maquette ; « Validée » sur la maquette validée par Walid le 30/11/2026 (inscrit par le po)
- 2026-11-30 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; FR et EN. Non publiée.
- 2026-11-30 · persona-pm · testée : « Prêt avec réserves » ; chiffres et niveaux justes ; captures de référence introuvables, stock de départ 1 238 présenté comme total (points 4, 9) : [rapports/2026-11-30-lot-6-entrepot.md](rapports/2026-11-30-lot-6-entrepot.md)

### US-063 · P2P et O2C : bandeau « Voir le détail dans l'entrepôt »
- Statut : À tester
- Priorité : moyenne (proposée)
- Taille : S
- Maquette nécessaire : oui · Maquette : maquettes/entrepot-ewm.html (écran 4, variante A)
- Dépend de : US-061, US-062
- Sert : B-007

En tant que chef de projet qui lit P2P ou O2C, je veux voir, à l'étape où l'entrepôt intervient, qu'un détail existe afin de l'ouvrir sans revenir à l'accueil.

Critères d'acceptation
- [ ] `shared/flux.js` lit un champ facultatif `zoom` d'une étape (`[libellé, clé ou adresse, ligne secondaire]`) et affiche un bandeau juste sous « Ce qui se passe », avant les encadrés. (format livré : `{href, titre, n, etape}` ; `etape` ouvre le zoom directement à cette étape, par `?etape=N`.)
- [ ] P2P étape 3 : « Voir le détail dans l'entrepôt », ligne « Réception et rangement · 6 étapes », vers la réception. O2C étapes 3 et 4 : même libellé, ligne « Préparation et expédition · 6 étapes », vers l'expédition.
- [ ] Le bandeau est visible dans les deux vues. Dans la vue « Le flux », il ouvre le zoom sur sa vue par défaut ; dans la vue « ECC → S/4HANA », il l'ouvre avec `?vue=s4`. Le zoom s'ouvre sur l'étape 1.
- [ ] Dans la vue « ECC → S/4HANA », le lien existant vers la page « L'entrepôt » reste dans « Pour le DP ».
- [ ] Bandeau de 40 px de haut au moins ; sur téléphone, il tient en deux lignes sans débordement. Focus visible.
- [ ] Le libellé du bandeau est dans `fr.json` (ou le bloc `ui`).
- [ ] PtP et R2R ne changent pas. Captures de référence de P2P et O2C refaites, dans les deux vues.

Journal
- 2026-11-30 · po · story créée depuis l'écran 4 de la maquette (variante A) ; « Validée » sur la maquette validée par Walid le 30/11/2026 (inscrit par le po)
- 2026-11-30 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; FR et EN. Non publiée.
- 2026-11-30 · persona-pm · testée : comportement conforme ; deux liens « entrepôt » aux noms voisins, niveau du parent non expliqué, format du champ `zoom` différent de la story (points 2, 10, 11, 15) : [rapports/2026-11-30-lot-6-entrepot.md](rapports/2026-11-30-lot-6-entrepot.md)

### US-064 · Accueil : deux zooms dans « Principaux flux logistiques »
- Statut : À tester
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui · Maquette : maquettes/entrepot-ewm.html (écran 6, variante A)
- Dépend de : US-059, US-061, US-062
- Sert : B-007

En tant que chef de projet qui arrive sur le portail, je veux trouver les deux flux de l'entrepôt à côté des flux qu'ils détaillent afin de les ouvrir sans les chercher.

Critères d'acceptation
- [ ] `documents.json` déclare les deux pages (type `schema`, `vueS4: true`), avec titre et description de la maquette : « Réception et rangement » / « De l'annonce du fournisseur à la vanne sur son étagère. » ; « Préparation et expédition » / « De la livraison demandée au camion qui part. ».
- [ ] Section `flux` de l'accueil, dans cet ordre : P2P, Réception et rangement, PtP, O2C, Préparation et expédition, R2R.
- [ ] Les deux cartes portent l'étiquette « ECC → S/4HANA » et une étiquette neutre « Zoom entrepôt » (gris, sans couleur nouvelle).
- [ ] Compteur de section : « 6 flux », calculé. Sous-titre : « Les quatre grands flux d'un ERP SAP, et deux zooms sur l'entrepôt, étape par étape : qui agit, quel document naît, quelle écriture comptable suit. »
- [ ] Les fils d'Ariane des deux pages ramènent à cette section.
- [ ] Aperçus `apercus/<clé>.jpg` des deux pages.
- [ ] Les termes du glossaire de US-059 et « Handling Unit » citent les clés des deux pages, comme le propose la section 5 du dossier (clés provisoires de US-059 remplacées).
- [ ] Sur bureau, les cartes passent sur deux lignes sans trou ; sur téléphone, la section suit le format compact de l'accueil (US-034).
- [ ] `CLAUDE.md` décrit les deux pages et leur place sur l'accueil.
- [ ] Captures de référence de l'accueil refaites (FR).

Journal
- 2026-11-30 · po · story créée depuis l'écran 6 de la maquette (variante A) ; « Validée » sur la maquette validée par Walid le 30/11/2026 (inscrit par le po)
- 2026-11-30 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; FR et EN. Non publiée.
- 2026-11-30 · persona-pm · testée : compteur « 4 flux · 2 zooms » et sous-titre différents du critère, sans décision notée (point 6) : [rapports/2026-11-30-lot-6-entrepot.md](rapports/2026-11-30-lot-6-entrepot.md)

### Bloc C · Anglais

Règles communes au bloc : textes anglais repris de la section 3 du dossier (anglais américain, selon Q6 du lot 2). « For the PD » devient le libellé déjà en place (« For the program director »). Noms des entreprises fictives et chiffres inchangés. Les libellés d'interface nouveaux qui ne sont pas dans le dossier (marques du zoom, bandeau, sous-titre de l'accueil) sont proposés par la session principale et relus par Walid avant publication (question Q1 du lot 6).

### US-065 · Flux « Receiving and putaway » en anglais
- Statut : À tester
- Priorité : basse (proposée)
- Taille : M
- Maquette nécessaire : non (traduction ; mise en page de US-061)
- Dépend de : US-061
- Sert : B-007, B-001

En tant que visiteur anglophone, je veux le flux de réception de l'entrepôt en anglais afin de le suivre dans ma langue.

Critères d'acceptation
- [ ] Une page anglaise existe (`-en.html`), avec `data-langue-fixe` et un lien `rel=alternate` vers la page française, comme P2P. Le sélecteur bascule d'une page à l'autre.
- [ ] Contenu repris de la section 3.1 du dossier, selon les règles du bloc : en-tête, équipes, tableau (`unitBoard` « valve » / « valves », écritures en €), six étapes, blocs `s4`.
- [ ] Mêmes niveaux d'impact qu'en français, écrits Low / Medium / High, avec fourchettes et précision (« depending on the warehouse »).
- [ ] Liens vers les pages anglaises : `flux-p2p-en.html?vue=s4` (étape 3), `ecc-entrepot-en.html` (étape 5) ; ligne « Détaille » vers `flux-p2p-en.html`.
- [ ] Les termes en gras ouvrent le glossaire anglais ; `verifier.mjs` les trouve dans `glossaire.en.json`.
- [ ] Vérifié à 375 px et à 1440 px, clair et sombre : aucun débordement. Captures de référence anglaises ajoutées, dans les deux vues.

Journal
- 2026-11-30 · po · story créée depuis la section 3.1 du dossier ; « Validée » selon la règle Q7 du lot 5 (traduction sans maquette propre, décision de Walid du 30/11/2026)
- 2026-11-30 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; FR et EN. Non publiée.
- 2026-11-30 · persona-pm · testée : anglais clair, niveaux et liens conformes ; captures anglaises introuvables (points 4, 16) : [rapports/2026-11-30-lot-6-entrepot.md](rapports/2026-11-30-lot-6-entrepot.md)

### US-066 · Flux « Picking and shipping » en anglais
- Statut : À tester
- Priorité : basse (proposée)
- Taille : M
- Maquette nécessaire : non (traduction ; mise en page de US-062)
- Dépend de : US-062
- Sert : B-007, B-001

En tant que visiteur anglophone, je veux le flux d'expédition de l'entrepôt en anglais afin de le suivre dans ma langue.

Critères d'acceptation
- [ ] Une page anglaise existe (`-en.html`), avec `data-langue-fixe` et un lien `rel=alternate` vers la page française.
- [ ] Contenu repris de la section 3.2 du dossier, selon les règles du bloc, avec la note `bnoteBase` anglaise.
- [ ] Mêmes niveaux d'impact qu'en français, en anglais ; précision « depending on the warehouse and transportation » à l'étape 5.
- [ ] Liens vers les pages anglaises : `flux-o2c-en.html?vue=s4` (étapes 1 et 6) ; ligne « Détaille » vers `flux-o2c-en.html`.
- [ ] Les points « to be checked » sont affichés tels quels.
- [ ] Les termes en gras ouvrent le glossaire anglais ; `verifier.mjs` les trouve dans `glossaire.en.json`.
- [ ] Vérifié à 375 px et à 1440 px, clair et sombre : aucun débordement. Captures de référence anglaises ajoutées, dans les deux vues.

Journal
- 2026-11-30 · po · story créée depuis la section 3.2 du dossier ; « Validée » selon la règle Q7 du lot 5 (traduction sans maquette propre, décision de Walid du 30/11/2026)
- 2026-11-30 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; FR et EN. Non publiée.
- 2026-11-30 · persona-pm · testée : anglais clair, « to be checked » affichés, niveaux conformes ; captures anglaises introuvables (points 4, 16) : [rapports/2026-11-30-lot-6-entrepot.md](rapports/2026-11-30-lot-6-entrepot.md)

### US-067 · Bandeaux, marques du zoom et accueil en anglais
- Statut : À tester
- Priorité : basse (proposée)
- Taille : S
- Maquette nécessaire : non (traduction ; mise en page de US-060, US-063, US-064)
- Dépend de : US-063, US-064, US-065, US-066
- Sert : B-007, B-001

En tant que visiteur anglophone, je veux trouver les deux zooms de l'entrepôt depuis P2P, O2C et l'accueil anglais afin de ne pas tomber sur une page française.

Critères d'acceptation
- [ ] `flux-p2p-en.html` (étape 3) et `flux-o2c-en.html` (étapes 3 et 4) portent le bandeau, vers les pages anglaises, avec `?vue=s4` depuis la vue « ECC → S/4HANA ».
- [ ] Textes de l'étiquette « Zoom entrepôt », de la ligne « Détaille : », du bandeau et de sa ligne secondaire dans `en.json` (ou le bloc `ui` des pages anglaises), relus par Walid (Q1 du lot 6). La ligne « Détaille » reprend les titres anglais des étapes : « Goods receipt », « Outbound delivery », « Picking and issue ».
- [ ] `documents.json` : titres et descriptions anglais des deux cartes ; `versionEn` relie chaque page à sa version anglaise, qui n'apparaît pas une seconde fois sur l'accueil.
- [ ] Accueil anglais : même ordre qu'en français, compteur « 6 flows », sous-titre anglais, étiquettes « ECC → S/4HANA » et zoom traduites. Aucune carte « In French ».
- [ ] Aperçus anglais des deux pages (`apercus/<clé>.en.jpg` ou clé `EN`, comme P2P).
- [ ] Vérifié à 375 px et à 1440 px : aucun débordement. Captures de référence anglaises de l'accueil, de P2P et d'O2C refaites.

Journal
- 2026-11-30 · po · story créée ; « Validée » selon la règle Q7 du lot 5 (traduction sans maquette propre, décision de Walid du 30/11/2026)
- 2026-11-30 · session principale · livrée, vérifiée à 375 et 1440 px en clair et en sombre, sans débordement ; FR et EN. Non publiée.
- 2026-11-30 · persona-pm · testée : « 4 flows · 2 zooms » au lieu de « 6 flows », relecture Q1 de Walid non tracée, captures anglaises introuvables (points 4, 6, 7) : [rapports/2026-11-30-lot-6-entrepot.md](rapports/2026-11-30-lot-6-entrepot.md)

### Questions du lot 6

- Q1 · Libellés anglais absents du dossier (marques du zoom, bandeau, sous-titre de l'accueil). Proposition : « Warehouse zoom », « Zooms into: », « See the warehouse detail », « The four main flows of an SAP ERP, and two warehouse zooms, step by step… ». Relecture par Walid ou par l'expert SAP avant publication ?
- Q2 · Publication. Option recommandée : français et anglais ensemble, après US-067. Autre option : français dès US-064.
- Q3 · Pastille « Nouveau » sur les deux cartes ? La maquette n'en montre pas, et Q8 du lot 4 (durée) n'est pas tranchée. Option recommandée : pas de pastille.
- Q4 · Le dossier (section 4) classe trois faits en « connaissance d'intégrateur, non relue sur source » : LE-WM ne suit pas le chargement ; inventaire LE-WM par emplacement ; Handling Units optionnelles dans ECC. Risque jugé faible par l'expert. Les faire relire avant publication, ou publier tels quels ?

## Confort de lecture des flux

### US-068 · Flux logistiques : le détail d'une étape en popup
- Statut : Publiée le 30/11/2026 (accord de Walid)
- Priorité : haute (demande directe de Walid, à confirmer)
- Taille : L
- Maquette nécessaire : oui ([maquettes/flux-detail-popup.html](maquettes/flux-detail-popup.html), variante A choisie par Walid le 30/11/2026)
- Dépend de : US-051, US-060, US-063
- Sert : B-007

En tant que chef de projet qui découvre un flux logistique, je veux lire le détail d'une étape dans une popup, sans quitter le schéma des yeux, afin de ne pas défiler loin du schéma et de garder l'enchaînement en tête.

Critères d'acceptation
- [x] Les 12 pages `schemas/flux-*.html` (p2p, o2c, ptp, r2r, reception, expedition, FR et EN) ne montrent plus que l'intro, le bouton et le schéma.
- [x] Clic, Entrée ou Espace sur une étape ouvre une popup modale avec voile (`role="dialog"`, `aria-modal`, `aria-labelledby`).
- [x] En tête de popup, un mini-parcours des étapes : pastille numérotée et libellé court (`court`), `aria-current="step"` sur l'étape ouverte, cibles de 40 px, numéros seuls sous 900 px.
- [x] `verifier.mjs` signale une étape sans `court` et l'absence des textes `ui.play`, `ui.close`, `ui.mini`, `ui.keys`.
- [x] La popup contient le détail complet, le bloc « ECC → S/4HANA » de US-051 (vue `?vue=s4`), le bandeau vers les zooms de l'entrepôt, les liens du glossaire et « Ce que voit la comptabilité » en version compacte.
- [x] Précédent / Suivant collés en bas de la popup, avec un compteur.
- [x] Clavier : ← et → changent d'étape, Échap ferme, le focus revient à l'étape du schéma, Tab reste dans la popup. Le glossaire garde ses touches quand son tiroir est ouvert.
- [x] « Dérouler l'exemple » devient « Suivre l'exemple pas à pas » / « Follow the example step by step » et ouvre l'étape 1.
- [x] `?etape=N` ouvre la popup sur l'étape N.
- [x] Popup recentrée quand le glossaire est épinglé ; plein écran sous 720 px.
- [x] Jeton `--voile` dans `shared/theme.css` (clair et sombre), utilisé par les flux et les frises ; `frise.css` sans `rgba` (dégradé vers `transparent`) ; Tab bouclé dans les popups des frises.
- [x] Contrôlé : `verifier.mjs` sans erreur ; P2P FR en vue ECC → S/4HANA (popup, bloc S/4, bandeau zoom, liens du glossaire, ← →, Échap, retour du focus) ; Réception FR avec `?etape=3` ; PtP EN à 375 px (aucun défilement horizontal, pastilles de 40 px).
- [x] Captures de référence refaites (FR et EN, `outils/captures/` : pages flux-p2p et flux-p2p-popup ajoutées au script, flux de l'entrepôt et vues S/4 refaits).
- [x] Contraste mesuré sur les six flux : pastille courante, pastilles faites, surtitre, variations et Débit / Crédit de 5,61 à 6,44:1 en clair et de 6,85 à 8,04:1 en sombre ; texte des pastilles à venir 16,37 et 13,76:1 ; Suivant 16,37 et 15,43:1.
- [x] Glossaire épinglé vérifié à 1440 px : popup de 120 à 940 px, glossaire à partir de 1060 px, aucun chevauchement.
- [x] Frises re-testées au clavier (greenfield, brownfield FR ; roll-out, bluefield EN) : Tab et Maj+Tab bouclent, Échap ferme, focus rendu.

Journal
- 2026-11-30 · po · story créée a posteriori depuis la demande de Walid du 30/11/2026 (« il faut trop défiler pour voir le détail d'une étape, on perd le schéma ») et la maquette ux-ui, variante A (« ok pour option A »). Une première version avait reçu « Oui, publie » mais n'a pas pu être envoyée (dépôt en ligne en avance) ; story redéveloppée sur la version à jour. Statut : développée, en attente de l'accord de Walid pour publier. Quatre critères restent ouverts.
- 2026-11-30 · session principale · quatre contrôles restants faits (captures, contraste, glossaire épinglé, frises au clavier) : tous les critères sont cochés.

## Accueil lisible

### US-069 · Accueil : section « Zoom sur l'entrepôt »
- Statut : Publiée le 01/12/2026 (accord de Walid ; maquette, variante A, choisie par Walid le 01/12/2026)
- Priorité : moyenne (proposée ; demande directe de Walid)
- Taille : M
- Maquette nécessaire : oui · Maquette : [maquettes/accueil-sections.html](maquettes/accueil-sections.html) (variante A, « section ajoutée »)
- Dépend de : US-064, US-067
- Sert : B-007

En tant que chef de projet qui arrive sur l'accueil, je veux trouver les deux zooms de l'entrepôt dans une section à part, qui dit de quelle étape de P2P et d'O2C chacun est le détail, afin de distinguer les flux de bout en bout de leurs détails sans chercher.

Critères d'acceptation
- [ ] `documents.json` : nouvelle section `accueil.zoom` = `["inb","outb"]` ; `accueil.flux` = `["p2p","ptp","o2c","r2r"]`, sans `inb` ni `outb`.
- [ ] `index.html` : nouveau bloc « Zoom sur l'entrepôt » / « Warehouse close-up », placé juste après « Principaux flux logistiques », FR et EN.
- [ ] Introduction de la section, FR : « Deux flux vus de l'intérieur de l'entrepôt. « Réception et rangement » détaille l'étape « Réception de la marchandise » de P2P. « Préparation et expédition » détaille les étapes « Livraison sortante » et « Préparation et sortie » d'O2C. » Les noms d'étapes sont ceux des pages de flux (`flux-p2p.html` étape 3, `flux-o2c.html` étapes 3 et 4).
- [ ] Introduction anglaise équivalente, avec les noms d'étapes des pages anglaises : « Goods receipt » (P2P), « Outbound delivery » et « Picking and issue » (O2C).
- [ ] Cartes couchées, aperçu à gauche : deux par ligne sur bureau (à 1440 px), lignes compactes sur téléphone, comme les autres sections (US-034).
- [ ] Chaque carte garde la pastille « ECC → S/4HANA ». La pastille « Zoom entrepôt » est remplacée par « Détail de P2P » (inb) ou « Détail d'O2C » (outb), en anglais selon Q1 ci-dessous. Gris neutre, sans couleur nouvelle.
- [ ] Compteur de « Principaux flux logistiques » : « 4 flux » / « 4 flows ». Sous-titre des flux : « Les quatre grands flux d'un ERP SAP, étape par étape : qui agit, quel document naît, quelle écriture comptable suit. » (et son équivalent anglais).
- [ ] Compteur propre à la nouvelle section, calculé : « 2 zooms » / « 2 close-ups » (anglais selon Q1).
- [ ] Les chiffres du bandeau d'accueil comptent les documents de la section `zoom` : le nombre de supports affiché est le même qu'avant la story.
- [ ] `shared/entete.js` : `zoom:'entrepot'` dans `ANCRES`, après `flux` ; `#entrepot` a le même `scroll-margin-top` que les autres sections (titre visible sous l'en-tête après un clic).
- [ ] Fil d'Ariane des deux zooms, FR et EN : « Jalon / Entrepôt / Réception et rangement » (et Préparation et expédition) ; « Jalon / Warehouse / … ». Le lien « Entrepôt » ramène à `index.html#entrepot`.
- [ ] Libellés nouveaux dans `shared/libelles/fr.json` et `en.json` (`entete.zoom`, `accueil.zoomTitre`, `accueil.zoomSousTitre`, `accueil.compteZooms`, pastilles « Détail de … »). Libellés devenus inutiles retirés (`accueil.zoom`, `compteFluxZoom`).
- [ ] `node outils/verifier.mjs` : aucune erreur.
- [ ] À 375 px : aucun défilement horizontal de la page, FR et EN.
- [ ] Cibles des cartes et du fil d'Ariane d'au moins 40 px.
- [ ] Contraste AA des pastilles, du compteur et de l'introduction, thème clair et sombre.
- [ ] Captures de référence de l'accueil refaites, FR et EN (`outils/captures/`), et captures des deux zooms (fil d'Ariane changé).
- [ ] `CLAUDE.md`, « Structure actuelle » : la ligne `index.html` cite la section « Zoom sur l'entrepôt » ; le paragraphe du manifeste liste toutes les sections de `accueil` dans l'ordre réel (`parcours`, `ecc`, `flux`, `zoom`, `certification`, `frises`, `autres`), au lieu de « cinq sections ».

Journal
- 2026-12-01 · po · story créée depuis la demande de Walid du 30/11/2026 (« l'accueil devient un fourre-tout ») et la maquette ux-ui [maquettes/accueil-sections.html](maquettes/accueil-sections.html). « Validée » inscrit par le po sur le choix de Walid du 01/12/2026 (« A, section entrepôt »), transmis par la session principale. Remplace l'emplacement des deux zooms décidé dans US-064 (section `flux`, compteur « 4 flux · 2 zooms »). Q1 ouverte : libellés anglais absents de la maquette.
- 2026-12-01 · session principale · développée : section `zoom` (inb, outb) dans documents.json, bloc et cartes couchées dans index.html, étiquettes « Détail de P2P / d'O2C » (« P2P in detail / O2C in detail »), ancre `entrepot` et fil d'Ariane « Entrepôt / Warehouse », compteurs (4 flux, 2 zooms, 16 supports), libellés `zoom` et `compteFluxZoom` retirés, CLAUDE.md à jour, captures de l'accueil refaites. Contrôlé : verifier.mjs sans erreur ; accueil FR à 1280 px et EN à 375 px (pas de défilement horizontal) ; fil d'Ariane des deux zooms FR et EN. Libellés anglais (Q1) à relire par Walid.

### Questions de US-069

- Q1 · Libellés anglais que la maquette ne donne pas. Proposition : pastilles « P2P detail » / « O2C detail » ; compteur « 2 close-ups » ; introduction « Two flows seen from inside the warehouse. "Receiving and putaway" details the "Goods receipt" step of P2P. "Picking and shipping" details the "Outbound delivery" and "Picking and issue" steps of O2C. » Relecture par Walid avant publication ?

## Lot 7 · Données

Choix de Walid du 01/12/2026 : lancer le lot « Données », avec les sujets 10, 1 et 2 de l'inventaire de l'expert SAP ([`contenus/manques-portail.md`](contenus/manques-portail.md), sections 1, 2, 6 et 7). Les sujets 8 (gouvernance) et 3 (migration), rangés dans ce lot par l'expert, n'en font pas partie pour l'instant.

Le portail explique les flux, pas les données sur lesquelles ils tournent. Ce lot pose une page d'entrée et deux schémas, comme le recommande l'expert (section 7, question 2) :
- page d'entrée « Les trois familles de données » (sujet 10) ;
- schéma « La structure organisationnelle » (sujet 1) ;
- schéma « Les données de base logistiques » : la fiche article et ses vues (sujet 2).

### Note du PO sur le besoin servi

Aucun besoin de `besoins.md` ne couvre ce sujet. B-007 parle des flux, pas des données ; B-005 parle des repères de planning. Le PO propose un nouveau besoin, B-011, à inscrire dans `besoins.md` par la session principale après accord de Walid (le PO ne modifie que le champ « Couvert par »). Texte proposé :

```
### B-011 · Comprendre les données sur lesquelles tournent les flux
- Source : Walid (choix du lot « Données » le 01/12/2026, sur l'inventaire de l'expert SAP)
- Importance : vital (proposé, à confirmer par Walid)
- Couvert par : US-070 à US-078

Situation : atelier de conception, comité d'architecture, cadrage de la migration, préparation d'un roll-out. Les consultants parlent de société, de division, de magasin, de fiche article, de données de base et de paramétrage.
Ce qui bloque : le portail montre la vanne qui bouge dans les flux, pas sa fiche ni la charpente de l'entreprise. Aucun de ces mots n'est défini dans le glossaire. Je ne sais pas ce qui se migre, ce qui se paramètre, ce qui coûte cher à changer, ni pourquoi un test échoue « alors que le paramétrage est bon ».
Ce que je voudrais pouvoir faire : distinguer les familles de données, voir comment s'emboîte la structure organisationnelle, comprendre la fiche article et ses vues, et savoir ce que chacune change pour mon pilotage. En français et en anglais.

Suivi
- 2026-12-01 · po · besoin proposé dans `backlog.md` (lot 7), à inscrire après accord de Walid
```

Les stories citent « B-011 » jusqu'à l'inscription. Les stories anglaises servent aussi B-001.

### Sources et règles communes au lot

Sources :
- Contenu : dossiers de l'expert SAP `contenus/donnees-*.md`, en cours d'écriture (un par sujet, FR et EN, avec les définitions du glossaire). Les noms exacts sont à reporter dans chaque story quand les dossiers sont livrés. Les textes sont repris sans réécriture ; toute retouche de fond passe par l'expert SAP.
- Inventaire : [`contenus/manques-portail.md`](contenus/manques-portail.md), sections 2 (sujets 1, 2, 10) et 6 (termes).
- Maquette : à faire par l'agent `ux-ui`. Proposition : une maquette commune au lot, `maquettes/donnees.html` (page d'entrée, deux schémas, bureau et téléphone, et la place sur l'accueil).

Règles :
- Les deux langues sont exigées (Walid). Les pages anglaises reprennent la mise en page validée en français, sans maquette propre (règle Q7 du lot 5).
- Couleurs, tailles et rayons uniquement depuis `shared/theme.css`. Aucune couleur nouvelle sans accord de Walid.
- Ambre : repère « Exemple fil rouge » seulement. Entreprises et chiffres de l'exemple marqués « fictif » (Nordval, Ternova ; vanne de carburant).
- Aucune information propre à un client : structure, sites et fiches sont ceux des entreprises fictives.
- Les faits « à vérifier » du dossier restent affichés comme tels (rattachement du numéro d'entrepôt EWM aux divisions et magasins ; numéro d'article à 40 caractères ; liste des vues de la fiche article en S/4HANA).
- Les termes en gras du dossier ouvrent le glossaire et existent dans `glossaire.json` (pages anglaises : `glossaire.en.json`). Les pages se développent donc après US-070.
- Vérifié en clair et en sombre, à 375 px et à 1440 px : aucun défilement horizontal de la page. Cibles d'au moins 40 px. Contraste AA, ratios notés au journal pour tout élément nouveau.
- Clavier : chaque élément cliquable s'ouvre avec Entrée ou Espace ; Échap ferme une popup et rend le focus à l'élément cliqué.
- Tout texte d'interface nouveau est dans `fr.json` (et `en.json` dans les stories anglaises). `node outils/verifier.mjs` passe sans erreur.
- Chaque page nouvelle a son aperçu `apercus/<clé>.jpg` et ses captures de référence (`outils/captures/`).
- Noms proposés, à confirmer par la session principale : `schemas/donnees-familles.html`, `schemas/donnees-organisation.html`, `schemas/donnees-base.html`, anglais en `-en.html`.

Ordre de développement proposé : US-070 (glossaire), US-071 (page d'entrée), US-072 (structure organisationnelle), US-073 puis US-074 (données de base), US-075 (accueil) ; puis l'anglais : US-076, US-077, US-078. Publication proposée : français et anglais ensemble.

### Bloc A · Socle

### US-070 · Glossaire : quatorze termes des données, FR et EN
- Statut : Publiée le 01/12/2026 (accord de Walid ; maquette maquettes/donnees.html validée le 01/12/2026, accueil variante A)
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non (données)
- Dépend de : dossiers de l'expert SAP `contenus/donnees-*.md` (définitions)
- Sert : B-011, B-001

En tant que chef de projet débutant en SAP, je veux trouver dans le glossaire les mots de la charpente et des fiches (société, division, magasin, fiche article…) afin de suivre un atelier de conception sans buter sur le vocabulaire.

Critères d'acceptation
- [ ] `glossaire.json` reçoit les quatorze termes de la section 6 de l'inventaire liés au lot, textes repris des dossiers de l'expert SAP. Sujet 1, catégorie `data` : Structure organisationnelle, Société, Division, Magasin, Numéro d'entrepôt, Organisation d'achat, Organisation commerciale, Point d'expédition. Sujet 2, catégorie `data` : Fiche article, Fiche info-achat, Gamme. Sujet 10 : Données organisationnelles (`data`), Données transactionnelles (`data`), Paramétrage (`tech`).
- [ ] Chaque terme a un nom complet, une définition et un « Pour le DP ». Le nom anglais SAP figure dans le nom complet quand le dossier le donne (par exemple Division : « Plant »).
- [ ] `glossaire.en.json` reçoit les quatorze termes anglais de l'inventaire (Organizational structure, Company code, Plant, Storage location, Warehouse number, Purchasing organization, Sales organization, Shipping point, Material master, Purchasing info record, Routing, Organizational data, Transactional data, Configuration (Customizing)), reliés par `termeFr`, avec `nomFr`.
- [ ] Les termes existants liés au lot ne changent pas, sauf correction écrite par l'expert SAP : Données de base, Données ouvertes, Business Partner, CVI, Nomenclature, Core model.
- [ ] Champ `documents` : les clés des nouvelles pages n'existent pas encore. En attendant US-075, les termes citent une clé déjà déclarée quand elle existe (par exemple `p2p` pour Fiche info-achat, `ptp` pour Gamme), sinon une liste vide. US-075 pose les clés des nouvelles pages.
- [ ] Chaque nouveau terme est trouvé par sa recherche, en français et en anglais (« division » trouve Division ; « plant » trouve Plant).
- [ ] Liens automatiques (`SAP_GL_LIER`) : Société, Division, Magasin, Gamme et Paramétrage sont aussi des mots courants. Les liens qu'ils créent dans les flux, les frises et les pages ECC / S/4HANA, FR et EN, sont relus ; un lien faux est évité selon la décision de Walid (question Q3 du lot).
- [ ] Le glossaire compte 345 termes ; le compteur de l'accueil l'affiche. `CLAUDE.md` donne le bon nombre.
- [ ] `node outils/verifier.mjs` passe sans erreur (anglais aligné sur le français).

Journal
- 2026-12-01 · po · story créée depuis la section 6 de [contenus/manques-portail.md](contenus/manques-portail.md) (sujets 1, 2 et 10). Sans maquette ; passe en « Validée » sur accord de Walid (règle Q7 du lot 5).

### Bloc B · Français

### US-071 · Page « Les trois familles de données »
- Statut : Publiée le 01/12/2026 (accord de Walid ; maquette maquettes/donnees.html validée le 01/12/2026, accueil variante A)
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : oui · Maquette : [maquettes/donnees.html](maquettes/donnees.html), écran 1
- Dépend de : US-070 ; dossier de l'expert SAP du sujet 10
- Sert : B-011

En tant que chef de projet débutant en SAP, je veux voir sur une page courte ce qui distingue les données organisationnelles, les données de base, les données transactionnelles et le paramétrage afin de savoir ce qui se migre, ce qui se paramètre et qui en répond.

Critères d'acceptation
- [ ] Une page française existe dans `schemas/`, avec l'en-tête commun, un fil d'Ariane qui ramène à la section d'accueil du lot (US-075), le sélecteur FR / EN et le glossaire. Contenu en JSON dans la page, repris du dossier du sujet 10.
- [ ] Trois étages, de bas en haut : organisationnelle (la charpente), de base (les fiches durables), transactionnelle (les documents du quotidien). Le paramétrage est montré à part, hors des étages.
- [ ] Chaque étage dit, en mots : ce qu'il contient, s'il se migre ou se paramètre, à quel rythme il change, et un exemple avec la vanne.
- [ ] L'étage transactionnel dit que seules les **Données ouvertes** se reprennent, et que l'historique reste dans l'ancien système ou se convertit (brownfield).
- [ ] Le bloc « Paramétrage » dit qu'il vit dans le transport, pas dans la migration.
- [ ] Clic, Entrée ou Espace sur un étage ou sur le paramétrage : un détail s'ouvre (popup ou panneau, selon la maquette), avec les rubriques du dossier, dont « Pour le DP ».
- [ ] L'exemple fil rouge relie les trois étages : la division de Ternova (organisationnelle) porte la fiche de la vanne (de base), qui apparaît dans la commande d'achat de 1 240 vannes (transactionnelle). Repère ambre « Exemple fil rouge », Ternova et chiffres marqués « fictif ».
- [ ] L'étage organisationnel renvoie au schéma de la structure organisationnelle (US-072), l'étage de base au schéma des données de base (US-073). Un lien vers une page pas encore livrée n'est pas affiché. L'étage transactionnel renvoie aux flux existants (par exemple P2P), en attendant une page migration.
- [ ] Sur téléphone, les étages s'empilent dans le même ordre de lecture que sur bureau, sans défilement horizontal.
- [ ] Les termes en gras ouvrent le glossaire.

Journal
- 2026-12-01 · po · story créée depuis le sujet 10 de [contenus/manques-portail.md](contenus/manques-portail.md) (forme suggérée : schéma court à trois étages)
- 2026-12-01 · ux-ui · maquette prête : [maquettes/donnees.html](maquettes/donnees.html), écran 1. Pile de trois étages lue de bas en haut (ordre du clavier : charpente d'abord), paramétrage à part en pointillés, trait ambre continu du fil rouge (TN10, fiche de la vanne, commande de 1 240 vannes), anatomie de la commande en en-tête et poste. Couleurs des familles : `--c1`, `--c5`, `--c2`, `--c0` (question Q-B). Sur téléphone, détail en popup plutôt qu'en blocs à déplier. Suite : validation de Walid.

### US-072 · Schéma « La structure organisationnelle »
- Statut : Publiée le 01/12/2026 (accord de Walid ; maquette maquettes/donnees.html validée le 01/12/2026, accueil variante A)
- Priorité : haute (proposée)
- Taille : L
- Maquette nécessaire : oui · Maquette : [maquettes/donnees.html](maquettes/donnees.html), écran 2
- Dépend de : US-070 ; dossier de l'expert SAP du sujet 1
- Sert : B-011

En tant que chef de projet qui entend « société », « division » ou « numéro d'entrepôt » dans chaque atelier, je veux voir comment ces niveaux s'emboîtent et ce que chacun représente dans la vraie vie afin de comprendre ce qui coûte cher à changer et de préparer un roll-out.

Critères d'acceptation
- [ ] Une page française existe dans `schemas/`, avec l'en-tête commun, le fil d'Ariane, le sélecteur FR / EN et le glossaire. Contenu en JSON dans la page, repris du dossier du sujet 1.
- [ ] Les niveaux du dossier sont montrés emboîtés, chacun dans une boîte : au moins société, division, magasin, numéro d'entrepôt, organisation d'achat, organisation commerciale, point d'expédition. Chaque boîte porte son nom français et une phrase sur ce qu'il représente.
- [ ] Les liens qui ne sont pas un simple emboîtement sont visibles et dits en mots : une division appartient à une seule société ; un numéro d'entrepôt peut servir plusieurs divisions et magasins ; une organisation d'achat peut acheter pour plusieurs divisions.
- [ ] Deux vues commutables, « Logistique » et « Finance », qui montrent la même charpente. La vue active est annoncée aux lecteurs d'écran (`aria-pressed`). Contenu de chaque vue : celui du dossier.
- [ ] Clic, Entrée ou Espace sur un niveau : popup avec, dans cet ordre, « Ce que c'est », « Exemple », « Qui décide », « Pour le DP ». Précédent / Suivant parcourent les niveaux.
- [ ] Un bloc dit ce qui se décide une fois pour toutes et ce qui se change encore : ajouter un niveau est facile, fusionner ou découper est un projet.
- [ ] Un bloc « Ce qui change en S/4HANA » : la structure reste la même dans ses grandes lignes ; avec EWM, le rattachement du numéro d'entrepôt aux couples division / magasin est affiché « à vérifier » tant que le dossier le marque ainsi.
- [ ] Un bloc « Dans un roll-out » : ce que le core model impose, ce que le site ajoute. Exemple fil rouge Nordval (fictif) : nouvelle division, deux magasins (« pièces » et « quarantaine »), un numéro d'entrepôt EWM ; société et organisation d'achat réutilisées. Repère ambre « Exemple fil rouge ».
- [ ] Sur téléphone, l'emboîtement devient une liste à déplier, dans le même ordre ; chaque ligne a 40 px de haut au moins.
- [ ] Chaque boîte a un nom accessible qui dit son niveau et son parent (par exemple « Magasin, dans la division »).
- [ ] Bloc « Pour aller plus loin » vers la page d'entrée (US-071), le schéma des données de base (US-073) et la frise roll-out. Un lien vers une page pas encore livrée n'est pas affiché.

Journal
- 2026-12-01 · po · story créée depuis le sujet 1 de [contenus/manques-portail.md](contenus/manques-portail.md) (forme suggérée : schéma interactif emboîté, deux vues, liste à déplier sur téléphone)
- 2026-12-01 · ux-ui · maquette prête : [maquettes/donnees.html](maquettes/donnees.html), écran 2. Dessin emboîté (mandant, société, division au même endroit dans les deux vues), pastilles de cardinalité cliquables et liste « Les liens, en mots », bouton « Exemple Ternova », liste à déplier sur téléphone avec « Relié à ». Deux textes demandés par la story manquent au dossier (introduction de « Ce qui change en S/4HANA », exemple Nordval du roll-out) : signalés dans la maquette, question Q-D. Ordre des rubriques de la popup : celui du dossier, question Q-C. Suite : validation de Walid.

### US-073 · Schéma « Les données de base logistiques » : la fiche article et ses vues
- Statut : Publiée le 01/12/2026 (accord de Walid ; maquette maquettes/donnees.html validée le 01/12/2026, accueil variante A)
- Priorité : haute (proposée)
- Taille : L
- Maquette nécessaire : oui · Maquette : [maquettes/donnees.html](maquettes/donnees.html), écran 3
- Dépend de : US-070 ; dossier de l'expert SAP du sujet 2
- Sert : B-011

En tant que chef de projet qui suit les tests et la reprise de données, je veux voir la fiche de la vanne et ses vues, qui la remplit et ce qui casse si elle est fausse, afin de comprendre pourquoi un test échoue alors que « le paramétrage est bon ».

Critères d'acceptation
- [ ] Une page française existe dans `schemas/`, avec l'en-tête commun, le fil d'Ariane, le sélecteur FR / EN et le glossaire. Contenu en JSON dans la page, repris du dossier du sujet 2.
- [ ] La fiche de la vanne est au centre, ses vues autour, chacune cliquable. Vues : celles du dossier, au moins achats, ventes, MRP, entrepôt, qualité, comptabilité.
- [ ] Chaque vue affiche le niveau d'organisation où elle se remplit (société, division, magasin ou entrepôt), avec les mots du schéma de la structure organisationnelle (US-072).
- [ ] Clic, Entrée ou Espace sur une vue : popup avec, dans cet ordre, « Ce qu'elle contient », « Qui la remplit », « Ce qui casse si elle est fausse », « Pour le DP ». Précédent / Suivant parcourent les vues.
- [ ] Chaque vue que le dossier relie à un flux a un bouton qui ouvre l'étape de ce flux (`?etape=N`) : par exemple vue achats vers P2P étape 2, vue entrepôt vers Réception et rangement étape 5. Les étapes visées sont celles du dossier, vérifiées sur les pages.
- [ ] La liste des vues en S/4HANA est affichée « à vérifier » tant que le dossier la marque ainsi.
- [ ] Exemple fil rouge Ternova (fictif) : vue achats remplie, vue entrepôt sans stratégie de rangement ; les 1 240 vannes sont reçues, mais EWM ne propose aucun emplacement ; le test échoue sans que le paramétrage soit en cause. Repère ambre « Exemple fil rouge ».
- [ ] Sur téléphone, les vues deviennent une liste sous la fiche, dans le même ordre ; chaque ligne a 40 px de haut au moins.
- [ ] Chaque vue a un nom accessible complet (nom de la vue et niveau d'organisation).

Journal
- 2026-12-01 · po · story créée depuis le sujet 2 de [contenus/manques-portail.md](contenus/manques-portail.md), points 1, 4, 6 (forme suggérée : « la fiche et ses vues ») ; points 2, 3 et 5 dans US-074
- 2026-12-01 · ux-ui · maquette prête : [maquettes/donnees.html](maquettes/donnees.html), écran 3. Fiche de la vanne au centre, ses 8 vues dedans avec leur niveau d'organisation, liste des vues S/4HANA « à vérifier ». « Le test qui échoue » allume les vues étape par étape (OK, puis Bloqué sur la vue entrepôt). Étapes des flux vérifiées sur les pages : P2P 2, 3, 4 ; O2C 3 ; Plan-to-Produce 2 ; Réception et rangement 5. Couleur par métier écartée (trop de métiers pour la palette). Suite : validation de Walid.

### US-074 · Données de base : Business Partner, nomenclature, achats et ce qui change en S/4HANA
- Statut : Publiée le 01/12/2026 (accord de Walid ; maquette maquettes/donnees.html validée le 01/12/2026, accueil variante A)
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui · Maquette : [maquettes/donnees.html](maquettes/donnees.html), écran 3
- Dépend de : US-073
- Sert : B-011

En tant que chef de projet qui cadre une reprise de données, je veux voir les autres données de base de la logistique et ce que S/4HANA y change afin d'estimer la charge de reprise sans oublier une famille de fiches.

Critères d'acceptation
- [ ] Sur la page de US-073, un bloc montre les autres données de base du dossier, chacune avec une phrase et un détail cliquable : au moins **Business Partner**, **Nomenclature**, **Gamme**, **Fiche info-achat**, conditions de prix, accords-cadres. Place et forme selon la maquette.
- [ ] Les données propres à l'entrepôt sont dites : emplacements, données EWM de l'article (stratégies de rangement et de prélèvement, unités de manutention), qui n'existent pas dans un LE-WM simple.
- [ ] Business Partner : une fiche unique pour client et fournisseur, ses rôles, et la conversion **CVI** en brownfield ; lien vers la carte Business Partner de la page « Disparaît, remplacé, obligatoire » (pas de texte recopié).
- [ ] Bloc « Ce qui change en S/4HANA » : Business Partner obligatoire ; numéro d'article jusqu'à 40 caractères, affiché « à vérifier » (désactivé par défaut selon des sources secondaires) ; applications Fiori de gestion des fiches.
- [ ] Les liens vers d'autres pages (Plan-to-Produce pour la nomenclature et la gamme, P2P pour la fiche info-achat) ouvrent l'étape visée par le dossier.
- [ ] Sur téléphone, le bloc s'empile sous la liste des vues, sans défilement horizontal.

Journal
- 2026-12-01 · po · story créée depuis le sujet 2 de [contenus/manques-portail.md](contenus/manques-portail.md), points 2, 3, 4 et 5 ; découpée de US-073 pour tenir en une session
- 2026-12-01 · ux-ui · maquette prête : [maquettes/donnees.html](maquettes/donnees.html), écran 3. Quatre objets autour de la fiche (Business Partner, fiche info-achat et accords, nomenclature, données d'entrepôt), reliés par un trait ; conditions de prix, contrat-cadre et programme de livraison dans les parties de la fiche info-achat. Bloc « Ce qui change en S/4HANA » en trois lignes (Business Partner, numéro à 40 caractères « à vérifier », Fiori), textes du dossier. Sur téléphone, les objets s'empilent sous les vues. Suite : validation de Walid.

### US-075 · Accueil : place des pages « Données »
- Statut : Publiée le 01/12/2026 (accord de Walid ; maquette maquettes/donnees.html validée le 01/12/2026, accueil variante A)
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui · Maquette : [maquettes/donnees.html](maquettes/donnees.html), écran 4 (variantes A / B)
- Dépend de : US-071, US-072, US-073
- Sert : B-011, B-001

En tant que chef de projet qui arrive sur l'accueil, je veux trouver la page d'entrée et les deux schémas des données au même endroit, à côté des flux qu'ils expliquent, afin de les lire dans le bon ordre.

Question ouverte pour l'ux-ui et Walid (Q2 du lot) : nouvelle section ou section existante. Les critères ci-dessous valent pour l'option retenue.

Critères d'acceptation
- [ ] La place choisie par Walid sur la maquette est appliquée, en français et en anglais (titre, sous-titre et compteur de la section si elle est nouvelle).
- [ ] `documents.json` déclare les trois pages (type `schema`), titres et descriptions FR et EN, et les range dans la section retenue, dans l'ordre : trois familles, structure organisationnelle, données de base.
- [ ] Si la section est nouvelle : son bloc dans `index.html`, ses libellés dans `fr.json` et `en.json`, son ancre dans `ANCRES` de `shared/entete.js`, avec le même `scroll-margin-top` que les autres sections ; compteur calculé.
- [ ] Les fils d'Ariane des trois pages ramènent à cette section.
- [ ] Les chiffres du bandeau d'accueil comptent les trois nouveaux supports.
- [ ] Les quatorze termes de US-070 citent la clé de la page qui les emploie.
- [ ] Aperçus `apercus/<clé>.jpg` des trois pages.
- [ ] Sur téléphone, la section suit le format compact de l'accueil (US-034). À 375 px, aucun défilement horizontal, FR et EN.
- [ ] Pastille « Nouveau » : selon Q8 du lot 4, pas encore tranchée.
- [ ] Captures de référence de l'accueil refaites, FR et EN.
- [ ] `CLAUDE.md` à jour : ligne `index.html` et liste des sections de `accueil` dans « Structure actuelle », les trois pages et leur format de contenu.

Journal
- 2026-12-01 · po · story créée ; place sur l'accueil laissée ouverte (Q2 du lot, ux-ui et Walid)
- 2026-12-01 · ux-ui · maquette prête : [maquettes/donnees.html](maquettes/donnees.html), écran 4. Variante A recommandée : section « Les données de l'entreprise » (3 schémas) entre « De ECC à S/4HANA » et « Principaux flux logistiques ». Variante B : page d'entrée en étape 4 du parcours (5 étapes, cartes plus étroites), deux schémas dans la section. Vignettes dessinées en attendant les aperçus. Chiffres du bandeau : 19 supports, 345 termes. Suite : choix de Walid (Q2).

### Bloc C · Anglais

Règles communes au bloc : textes anglais repris des dossiers de l'expert SAP, en anglais américain (Q6 du lot 2). « For the program director » comme ailleurs sur le portail. Noms des entreprises fictives inchangés. Page anglaise à part (`-en.html`), avec `data-langue-fixe` et un lien `rel=alternate` vers la page française, comme les pages ECC / S/4HANA. Pas de maquette propre : mise en page des stories françaises.

### US-076 · Page « The three kinds of data » en anglais
- Statut : Publiée le 01/12/2026 (accord de Walid ; maquette maquettes/donnees.html validée le 01/12/2026, accueil variante A)
- Priorité : moyenne (proposée)
- Taille : S
- Maquette nécessaire : non (traduction ; mise en page de US-071)
- Dépend de : US-071, US-070
- Sert : B-011, B-001

En tant que visiteur anglophone, je veux la page d'entrée des données en anglais afin de distinguer les familles de données dans ma langue.

Critères d'acceptation
- [ ] Une page anglaise existe, construite comme la page française, textes repris du dossier du sujet 10, selon les règles du bloc.
- [ ] Les textes d'interface nouveaux sont dans `en.json`.
- [ ] Les termes en gras ouvrent le glossaire anglais ; chacun existe dans `glossaire.en.json`.
- [ ] `documents.json` : version anglaise déclarée (`versionEn`), carte d'accueil en anglais sans l'étiquette « In French ». Aperçu `apercus/<clé>.en.jpg`.
- [ ] Vérifié à 375 px et à 1440 px, clair et sombre : aucun débordement. Captures de référence anglaises ajoutées.

Journal
- 2026-12-01 · po · story créée ; sans maquette propre, passe en « Validée » sur accord de Walid (règle Q7 du lot 5)

### US-077 · Schéma « Organizational structure » en anglais
- Statut : Publiée le 01/12/2026 (accord de Walid ; maquette maquettes/donnees.html validée le 01/12/2026, accueil variante A)
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (traduction ; mise en page de US-072)
- Dépend de : US-072, US-070
- Sert : B-011, B-001

En tant que visiteur anglophone, je veux le schéma de la structure organisationnelle en anglais, avec les noms SAP des niveaux (Company code, Plant, Storage location…), afin de le relier au vocabulaire des ateliers internationaux.

Critères d'acceptation
- [ ] Une page anglaise existe, construite comme la page française, textes repris du dossier du sujet 1, selon les règles du bloc.
- [ ] Les niveaux portent les noms anglais de l'inventaire : Company code, Plant, Storage location, Warehouse number, Purchasing organization, Sales organization, Shipping point.
- [ ] Vues « Logistics » / « Finance », rubriques de la popup et blocs (ce qui se change, S/4HANA, roll-out) traduits ; textes d'interface dans `en.json`.
- [ ] Les mentions « à vérifier » du français ont leur équivalent anglais.
- [ ] `documents.json` : version anglaise déclarée, carte d'accueil en anglais. Aperçu anglais.
- [ ] Vérifié à 375 px et à 1440 px, clair et sombre : aucun débordement. Captures de référence anglaises ajoutées.

Journal
- 2026-12-01 · po · story créée ; sans maquette propre, passe en « Validée » sur accord de Walid (règle Q7 du lot 5)

### US-078 · Schéma « Logistics master data » en anglais
- Statut : Publiée le 01/12/2026 (accord de Walid ; maquette maquettes/donnees.html validée le 01/12/2026, accueil variante A)
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (traduction ; mise en page de US-073 et US-074)
- Dépend de : US-073, US-074, US-070
- Sert : B-011, B-001

En tant que visiteur anglophone, je veux la fiche article, ses vues et les autres données de base en anglais afin de suivre une revue de données avec une équipe internationale.

Critères d'acceptation
- [ ] Une page anglaise existe, construite comme la page française, textes repris du dossier du sujet 2, selon les règles du bloc.
- [ ] Les boutons vers les flux ouvrent les pages anglaises des flux, à la même étape (`?etape=N`).
- [ ] Le lien vers la carte Business Partner ouvre la page anglaise « Disappears, replaced, mandatory » (nom exact de la page anglaise).
- [ ] Les mentions « à vérifier » du français ont leur équivalent anglais ; textes d'interface dans `en.json`.
- [ ] `documents.json` : version anglaise déclarée, carte d'accueil en anglais. Aperçu anglais.
- [ ] Vérifié à 375 px et à 1440 px, clair et sombre : aucun débordement. Captures de référence anglaises ajoutées.

Journal
- 2026-12-01 · po · story créée ; sans maquette propre, passe en « Validée » sur accord de Walid (règle Q7 du lot 5)

### Questions du lot 7 (à trancher par Walid)

- Q1 · Besoin B-011 (texte proposé dans la note du lot). L'inscrire dans `besoins.md`, et avec quelle importance ? Option recommandée : oui, « vital » (l'expert classe les trois sujets « indispensables »).
- Q2 · Place sur l'accueil (avec l'ux-ui). Option A, recommandée : nouvelle section « Les données de l'entreprise », placée juste avant « Principaux flux logistiques » (les flux tournent sur ces données). Option B : page d'entrée dans le parcours conseillé, et les deux schémas dans une nouvelle section. Option C : dans « De ECC à S/4HANA » ; déconseillée, le sujet ne porte pas d'abord sur le passage à S/4HANA.
- Q3 · Liens automatiques du glossaire. Société, Division, Magasin, Gamme, Paramétrage (et en anglais Plant, Routing, Configuration) sont aussi des mots courants : « gamme de produits », « une division du groupe ». Option recommandée : ne pas les lier automatiquement ; ils restent cliquables là où le dossier les met en gras. Autre option : les lier partout, et relire chaque lien créé.
- Q4 · Publication. Option recommandée : français et anglais ensemble, après US-078, puisque les deux langues sont exigées. Autre option : le français d'abord, après US-075.
- Q5 · Sujet 8 (gouvernance des données) : l'expert propose d'en faire un onglet de la page des données de base. Option recommandée : hors de ce lot ; la rubrique « Qui la remplit » de US-073 suffit pour l'instant.
- Q6 · Statuts. Les stories d'écran sont en « Prête pour maquette » (le « À maquetter » demandé). US-070, US-076 à US-078 n'ont pas de maquette propre : peuvent-elles passer en « Validée » sur votre accord, comme les traductions des lots 5 et 6 ?

Questions de la maquette ([maquettes/donnees.html](maquettes/donnees.html), ux-ui, 01/12/2026) :
- Q-A · Place sur l'accueil (même question que Q2). Recommandé : variante A, nouvelle section avant les flux.
- Q-B · Couleurs des familles : charpente `--c1` (bleu), fiches `--c5` (vert), documents `--c2` (sarcelle), règles `--c0` (gris, pointillés). `--c3` écarté (proche de l'ambre en sombre), `--c4` réservé à l'alerte.
- Q-C · Ordre des rubriques de la popup d'un niveau (US-072) : celui du dossier (exemple Ternova juste avant « Pour le DP », comme les pages ECC), ou celui de la story (exemple en 2e position). La maquette suit le dossier.
- Q-D · Textes manquants au dossier pour US-072 : introduction du bloc « Ce qui change en S/4HANA » et exemple Nordval du bloc « Dans un roll-out ». Les demander à l'expert SAP, ou retirer ces deux critères.
- Q-E · Pastille « Nouveau » sur la section : non (Walid, 01/12/2026).

## Lot 8 · Démarrer sans casse

Lancé par Walid le 01/12/2026, après la publication du lot 7. Le lot reprend cinq sujets « indispensables » de l'inventaire de l'expert SAP ([`contenus/manques-portail.md`](contenus/manques-portail.md), sections 2, 6 et 7) :
- sujet 3, la migration des données (prévu au lot 7, pas fait ; annoncé à Walid dans ce lot) ;
- sujet 4, le cutover et l'hypercare côté logistique ;
- sujet 6, les tests : recette logistique et recette qui dérape ;
- sujet 5, les interfaces et l'intégration ;
- sujet 9, les autorisations et les rôles.

Ce sont les causes classiques d'un démarrage raté. Le portail les nomme (glossaire, une popup par étape dans les frises) sans les expliquer pour un domaine logistique.

### Note du PO sur les besoins servis

- Migration des données : B-011 (Walid, vital : « ce qui se migre ») et B-005 (repères : combien de migrations à blanc).
- Cutover et hypercare : B-005 (fenêtre de coupure, durée d'hypercare) et B-003 (ce qu'il faut demander au comité go / no-go).
- Tests : B-006 (lire un tableau de bord de recette, réagir à une dérive) et B-005 (part de l'effort, seuils).
- Interfaces et autorisations : aucun besoin de `besoins.md` ne les couvre. Le PO propose un nouveau besoin, B-012, à inscrire par la session principale après accord de Walid (le PO ne modifie que le champ « Couvert par »). Texte proposé :

```
### B-012 · Voir venir ce qui fait échouer un démarrage
- Source : Walid (lancement du lot « Démarrer sans casse » le 01/12/2026, sur l'inventaire de l'expert SAP)
- Importance : vital (proposé, à confirmer par Walid)
- Couvert par : US-089, US-093 à US-097, US-099, US-100

Situation : Realize, préparation de la bascule, comité go / no-go. L'intégrateur dit « les interfaces sont prêtes » et « les rôles seront attribués la semaine du démarrage ».
Ce qui bloque : je ne sais pas combien d'interfaces compte mon domaine, qui les surveille, ni pourquoi un partenaire externe peut bloquer ma date. Je ne sais pas pourquoi un magasinier peut ne pas pouvoir confirmer une réception le lundi matin, ni ce qu'est un conflit de séparation des tâches.
Ce que je voudrais pouvoir faire : voir les échanges de mon domaine et ce qui casse le plus souvent ; comprendre la chaîne utilisateur, rôle, droits ; savoir quand ces chantiers doivent être finis et quoi vérifier. En français et en anglais.

Suivi
- 2026-12-01 · po · besoin proposé dans `backlog.md` (lot 8), à inscrire après accord de Walid
```

Les stories citent « B-012 » jusqu'à l'inscription. Les stories anglaises servent aussi B-001.

B-012 est inscrit dans `besoins.md` le 01/12/2026, importance « vital » (Walid, Q1).

### Sources et règles communes au lot

Sources :
- Contenu : dossiers de l'expert SAP (un par sujet, FR et EN, avec les définitions du glossaire et les faits datés), livrés le 01/12/2026 : [`contenus/demarrer-migration.md`](contenus/demarrer-migration.md) (sujet 3), [`contenus/demarrer-cutover.md`](contenus/demarrer-cutover.md) (sujet 4), `contenus/demarrer-tests.md` (sujet 6), `contenus/demarrer-interfaces.md` (sujet 5), `contenus/demarrer-autorisations.md` (sujet 9). Quand une story et un dossier diffèrent, le dossier fait foi (décision de Walid, Q-G, 01/12/2026). Les textes sont repris sans réécriture ; toute retouche de fond passe par l'expert SAP. Le PO n'y touche pas.
- Inventaire : [`contenus/manques-portail.md`](contenus/manques-portail.md), sections 2 (sujets 3, 4, 5, 6, 9), 5 (faits datés) et 6 (termes).
- Forme validée au lot 7 : [`maquettes/donnees.html`](maquettes/donnees.html) et `shared/donnees.js` (page en JSON, popup commune avec rubriques, Précédent / Suivant, blocs « Ce qui change en S/4HANA » et « Pour aller plus loin », repère « à vérifier », liste sur téléphone).
- Maquettes : à faire par l'agent `ux-ui`. Proposition : une maquette par sous-lot, `maquettes/demarrer-bascule.html` (sous-lot 8a) et `maquettes/demarrer-recette.html` (sous-lot 8b), bureau et téléphone, avec la place sur l'accueil.

Forme proposée par sujet (réutiliser un gabarit existant chaque fois que possible) :

| Sujet | Forme | Gabarit réutilisé | Stories |
|---|---|---|---|
| 3 · Migration | Flux en six étapes (extraction à signature), tableau du bas en fiches ; page « données ouvertes et migrations à blanc » | `flux.js` (comme les zooms : `ui.unitBoard`, étapes sans écriture) ; `donnees.js` (popup et blocs) | US-081 à US-083 |
| 4 · Cutover et hypercare | Frise de J-15 à J+30, zoom sur le week-end ; page « tableau de bord d'hypercare » (cinq indicateurs cliquables) | `frise.js` (axe en jours et en heures, US-080) ; popup de `donnees.js` | US-080, US-084, US-085 |
| 6 · Tests | Page « tableau de bord de recette » (quatre graphiques fictifs cliquables), options face à une dérive, scénarios de bout en bout reliés aux flux | rendu des indicateurs de US-085 ; popup de `donnees.js` | US-090 à US-092 |
| 5 · Interfaces | Carte des échanges (S/4HANA au centre, partenaires fictifs autour, flèches cliquables, filtre par famille) ; blocs technologies, supervision, S/4HANA | mise en page « au centre, autour » de la page des données de base ; popup de `donnees.js` | US-093, US-094 |
| 9 · Autorisations | Schéma « de l'utilisateur à l'écran » en trois colonnes, conflit de séparation des tâches signalé ; calendrier du chantier | popup de `donnees.js` ; ligne de temps simple (comme celle du schéma 2 de `ecc.js`) | US-095, US-096 |

Le choix technique final (étendre `donnees.js` ou créer un fichier voisin qui reprend sa popup) revient à la session principale. Une seule popup pour tout le portail reste l'objectif.

Forme retenue pour le sous-lot 8a (maquette [`maquettes/demarrer-bascule.html`](maquettes/demarrer-bascule.html) validée par Walid le 01/12/2026, toutes recommandations) : le tableau ci-dessus est remplacé, pour les sujets 3 et 4, par quatre pages dans `schemas/`, sans le gabarit des flux ni celui des frises.
- Migration (Q-A) : six cartes en ligne, flèche de retour « cycle suivant », puis la ligne des cinq cycles et ses deux graphiques.
- Quatre pages (Q-B) : migration (avec les migrations à blanc), données ouvertes, bascule, hypercare.
- Bascule (Q-C, Q-D, Q4) : une seule ligne de temps en trois segments (jours, heures du week-end, semaines d'hypercare), construite hors de `frise.js`. Les quatre frises ne changent pas.
- Script : un script commun `shared/demarrer.js`, qui reprend la popup de `donnees.js`. Contenu en JSON dans chaque page.
- Fichiers retenus par la session principale : `schemas/demarrer-migration.html`, `schemas/demarrer-donnees-ouvertes.html`, `schemas/demarrer-bascule.html`, `schemas/demarrer-hypercare.html`, et leurs `-en.html`. Clés du manifeste : `mig8`, `dov`, `basc`, `hyp` ; en anglais `mig8EN`, `dovEN`, `bascEN`, `hypEN`. Les liens des dossiers qui visent `demarrer-cutover.html`, ou `demarrer-migration.html` pour les données ouvertes, visent ces fichiers.

Règles :
- Les deux langues sont exigées. Les pages anglaises reprennent la mise en page validée en français, sans maquette propre (règle Q7 du lot 5). Anglais américain (Q6 du lot 2), « For the program director ».
- Couleurs, tailles et rayons uniquement depuis `shared/theme.css`. Aucune couleur nouvelle sans accord de Walid. `--c4` reste réservé à l'alerte (dérive de recette, conflit de séparation des tâches, seuil dépassé).
- Ambre : repère « Exemple fil rouge » seulement. Entreprises et chiffres marqués « fictif » : Nordval, site de Porto (migration et données ouvertes, selon le dossier), Calvane (recette), Ternova (bascule, hypercare, interfaces, autorisations), vanne de carburant. Les cartes « Selon le scénario » gardent l'entreprise de chaque scénario.
- Aucune information propre à un client : partenaires, interfaces, rôles et sites sont fictifs. Aucun nom de système interne (SID) ni d'interface réelle.
- Repères chiffrés (B-005) : un repère sans source est affiché « dépend du projet », jamais comme une règle. Nombre de migrations à blanc, durée de la fenêtre de coupure, durée d'hypercare, seuils de recette : exemples fictifs, présentés comme tels.
- Les faits « à vérifier » du dossier restent affichés comme tels : arrêt de la transaction LTMC selon la version ; transfert direct en cloud public depuis la version 2402 ; maintenance de PI/PO 7.5 (fin 2027, étendue fin 2030) et au-delà ; SAP Access Control 12.0 et son successeur annoncé ; fin de SAP Identity Management.
- Les termes en gras du dossier ouvrent le glossaire et existent dans `glossaire.json` (pages anglaises : `glossaire.en.json`). Les pages d'un sous-lot se développent après la story de glossaire de ce sous-lot.
- Vérifié en clair et en sombre, à 375 px et à 1440 px : aucun défilement horizontal de la page. Cibles d'au moins 40 px. Contraste AA, ratios notés au journal pour tout élément nouveau.
- Clavier : chaque élément cliquable s'ouvre avec Entrée ou Espace ; Échap ferme une popup et rend le focus à l'élément cliqué.
- Tout texte d'interface nouveau est dans `fr.json` (et `en.json` dans les stories anglaises). `node outils/verifier.mjs` passe sans erreur.
- Chaque page nouvelle a son aperçu `apercus/<clé>.jpg` et ses captures de référence (`outils/captures/`).
- Noms du sous-lot 8a : voir « Forme retenue » ci-dessus. Noms proposés pour le sous-lot 8b, à confirmer par la session principale : `schemas/recette.html`, `schemas/interfaces.html`, `schemas/autorisations.html` (les dossiers proposent `demarrer-tests.html`, `demarrer-interfaces.html`, `demarrer-autorisations.html`) ; anglais en `-en.html`.
- Liens vers une page du sous-lot 8b (tests, interfaces, autorisations) : masqués jusqu'à sa livraison.
- Liens automatiques du glossaire (Q6) : les mots courants (« gel », « rôle », « interface »…) restent hors des liens automatiques (liste `EXCLUS`).

### Découpage en deux sous-lots

Le lot compte 22 stories : trop pour une seule publication. Le PO propose deux sous-lots, publiés chacun en français et en anglais. Retenu par Walid le 01/12/2026 (Q2, Q7).

- **Sous-lot 8a · Données ouvertes et bascule** (US-079 à US-088) : migration, cutover, hypercare. Raison : la migration est le reste dû du lot 7 (B-011, vital, Walid), et les données ouvertes se reprennent pendant la bascule. Les deux sujets racontent le même week-end.
- **Sous-lot 8b · Recette, interfaces, autorisations** (US-089 à US-100). Raison : trois chantiers qui se jouent en Realize et se vérifient au go / no-go. Ordre interne : recette d'abord (B-006), puis interfaces, puis autorisations.

Ordre de développement, sous-lot 8a (mis à jour le 01/12/2026, après la maquette) : US-079 (glossaire), US-081 (page migration et script commun), US-083 (cycles, signaux, outils), US-082 (données ouvertes), US-080 puis US-084 (bascule), US-085 (hypercare), US-086 (accueil), puis l'anglais : US-087, US-088. Publication du sous-lot en français et en anglais ensemble, après US-088 (Q7).
Sous-lot 8b : US-089 (glossaire), US-090, US-091, US-092 (recette), US-093, US-094 (interfaces), US-095, US-096 (autorisations), US-097 (accueil), puis l'anglais : US-098, US-099, US-100.

## Sous-lot 8a · Données ouvertes et bascule

### Bloc A · Socle

### US-079 · Glossaire : termes de la migration et de la bascule, FR et EN
- Statut : Validée
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non (données)
- Dépend de : [contenus/demarrer-migration.md](contenus/demarrer-migration.md) et [contenus/demarrer-cutover.md](contenus/demarrer-cutover.md), section 3 de chacun
- Sert : B-011, B-005, B-001

En tant que chef de projet débutant en SAP, je veux trouver dans le glossaire chaque mot des pages migration, données ouvertes, bascule et hypercare afin de lire ces pages sans buter sur le vocabulaire.

Critères d'acceptation
- [ ] `glossaire.json` reçoit les 8 termes « À créer » des deux dossiers (section 3), textes repris sans réécriture : Nettoyage des données (`data`), Objet de migration (`data`), Taux de rejet (`data`), Système hérité (`tech`), Gel (`test`), Stock tampon (`proc`), Test de démarrage (`test`), War room (`test`).
- [ ] Chaque terme a une catégorie, une définition et un « Pour le DP », repris du dossier ; nom complet si le dossier en donne un (sinon vide).
- [ ] `glossaire.en.json` reçoit les 8 termes en anglais (Data cleansing, Migration object, Reject rate, Legacy system, Freeze, Buffer stock, Smoke test, War room (cutover room)), reliés par `termeFr`, avec `nomFr`.
- [ ] Les termes que les dossiers utilisent en gras existent déjà et ne changent pas, sauf correction écrite par l'expert SAP : Data owner, Mapping, Migration Cockpit, Données ouvertes, Réconciliation, Runbook, Dress rehearsal, Lot, Compte GR/IR, ASN, Syniti ADMM, SAP LT, EWM embarqué, Terminal RF, Inventaire physique, Handling Unit, Sévérité, Hypercare, Shadowing, Go / no-go, Point de non-retour, Sortie d’hypercare, Fenêtre de coupure, Retour arrière, Seuil d'alerte, OTD.
- [ ] « Sortie d’hypercare » garde son apostrophe typographique (’) : le gras des pages reprend exactement ce caractère (dossier du sujet 4, section 3).
- [ ] Champ `documents` : liste vide pour les nouveaux termes ; US-086 pose les clés `mig8`, `dov`, `basc`, `hyp`.
- [ ] Chaque nouveau terme est trouvé par sa recherche, en français et en anglais (« gel » trouve Gel ; « smoke » trouve Smoke test).
- [ ] Liens automatiques (`SAP_GL_LIER`) : « Gel » et « Freeze » sont ajoutés à la liste `EXCLUS` (mots courants, décision de Walid, Q6 du lot 8). Ils restent cliquables quand une page les met en gras.
- [ ] Le compteur de l'accueil affiche le nouveau total (366 si aucun autre terme n'est ajouté entre-temps) ; `CLAUDE.md` donne le bon nombre.
- [ ] `node outils/verifier.mjs` passe sans erreur (anglais aligné sur le français).

Journal
- 2026-12-01 · po · story créée depuis les sujets 3 et 4 et la section 6 de [contenus/manques-portail.md](contenus/manques-portail.md). L'inventaire ne liste aucun terme manquant pour ces deux sujets : la liste viendra des dossiers `contenus/demarrer-*.md`.
- 2026-12-01 · po · critères réécrits sur les dossiers livrés : 8 termes nommés (4 par dossier), 26 termes existants à ne pas toucher, « Gel » et « Freeze » hors des liens automatiques (Q6). Statut « Validée » sur l'accord de Walid du 01/12/2026 (Q8 : validée avec la maquette du sous-lot).

### US-080 · Composant « ligne de temps de la bascule », en trois segments
- Statut : Validée
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : oui (`maquettes/demarrer-bascule.html`, écran 3, variante A)
- Dépend de : US-081 (script commun `shared/demarrer.js` et sa popup)
- Sert : B-005, B-003

En tant que chef de projet qui prépare une bascule, je veux voir sur une seule ligne le mois qui précède, le week-end heure par heure et les semaines d'hypercare afin de situer chaque tâche et chacune de mes trois décisions dans le temps.

Critères d'acceptation
- [ ] `shared/demarrer.js` dessine une ligne de temps à partir des champs du dossier du sujet 4 (section 0) : `segments[]` (`id`, `libelle`, `unite`, `debut`, `fin`, `graduations[]`), `etapes[]` (`seg`, `debut`, `fin`, `court`), `decisions[]` (`seg`, `position`, `court`), `gel` et `retour` (`seg`, `debut`, `fin`, `libelle`). Chaque position est dans l'unité de son segment.
- [ ] Trois segments côte à côte, chacun à sa propre échelle, séparés par une coupure visible (« // »). Le segment du week-end prend la plus grande part de la largeur (environ 58 % dans la maquette, au moins la moitié).
- [ ] Une ligne visible sous l'axe dit qu'il n'est pas proportionnel : « Axe non proportionnel : chaque segment a sa propre échelle (jours, heures, semaines). » (texte dans `fr.json`).
- [ ] Les étapes sont des barres avec leur libellé court ; les décisions sont des losanges, comme les gates des frises. Le gel est une zone grise, le retour arrière possible une zone hachurée, chacune avec son libellé et ses heures.
- [ ] Un repère « Premier camion · lun. 6 h » est marqué en couleur d'encre, pas en `--c4`. L'ambre n'est pas utilisé.
- [ ] Une légende nomme les cinq marques : étape, décision du DP, gel, retour arrière possible, premier camion. Chaque marque reste lisible sans la couleur (forme ou motif, et mot).
- [ ] Clic, Entrée ou Espace sur une étape ou une décision : popup commune ; sur le gel : popup courte ; sur la zone de retour arrière : la page défile jusqu'au bloc du plan de retour arrière, qui reçoit le focus. Chaque élément a un nom accessible qui dit quand et quoi.
- [ ] Sur téléphone, la ligne devient une liste verticale groupée par segment, avec l'heure en tête de chaque ligne ; une décision est une ligne en gras précédée de « Décision · » ; le gel et le retour arrière y ont leur ligne. Aucun glissement horizontal. Chaque ligne a 40 px de haut au moins.
- [ ] `shared/frise.js` et les quatre frises ne changent pas : captures de référence identiques, FR et EN.
- [ ] `CLAUDE.md` décrit le composant et ses champs.

Journal
- 2026-12-01 · po · story créée : la forme suggérée par l'expert pour le sujet 4 (frise heure par heure, zoom sur le week-end) demande un axe qui n'est pas en mois. Découpée de US-084 pour tenir en une session.
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-bascule.html](maquettes/demarrer-bascule.html), écran 3. Recommandation : ne pas étendre `frise.js` ; une ligne de temps à trois segments (jours, heures, semaines), branchée sur la popup commune. Les quatre frises ne bougent pas. Story à réécrire si Walid suit (Q-D de la maquette).
- 2026-12-01 · po · story réécrite sur la décision de Walid (Q-D, Q-C, Q4) : elle ne touche plus `frise.js` et devient le composant « ligne de temps de la bascule » de `shared/demarrer.js`. Gardée à part de US-084 pour tenir en une session : le composant ici, le contenu de la page dans US-084. Taille portée à M. Statut « Validée » sur la maquette validée par Walid le 01/12/2026.

### Bloc B · Français

### US-081 · Page « La migration des données » : le cycle en six étapes
- Statut : Validée
- Priorité : haute (proposée)
- Taille : L
- Maquette nécessaire : oui (`maquettes/demarrer-bascule.html`, écran 1)
- Dépend de : US-079 ; [contenus/demarrer-migration.md](contenus/demarrer-migration.md)
- Sert : B-011, B-005

En tant que chef de projet qui porte le planning de la migration, je veux suivre une reprise de données étape par étape, avec qui fait quoi, afin de savoir qui doit signer quoi et où la reprise peut déraper.

Critères d'acceptation
- [ ] `schemas/demarrer-migration.html` existe, avec l'en-tête commun, le fil d'Ariane (Jalon / Démarrer sans casse / La migration des données), le sélecteur FR / EN et le glossaire. Surtitre « Démarrer sans casse ».
- [ ] Contenu en JSON dans la page, champs de la section 0 du dossier (`entete`, `cycle`, `cycles`, `outils`, `alertes`), textes repris sans réécriture. Affichage dans `shared/demarrer.js` (et sa feuille de style), créé par cette story, qui reprend la popup de `donnees.js` : rubriques, Précédent / Suivant, compteur, Échap, focus rendu, panneau du bas sur téléphone. Les risques s'affichent comme dans les frises : le risque, puis « Parade ».
- [ ] En-tête : titre, sous-titre, introduction et ligne « Exemple fil rouge » du dossier : site de Porto de Nordval (fictif), repère ambre.
- [ ] Bloc « Le cycle de migration » : six cartes numérotées en ligne, dans l'ordre du dossier (Extraction, Nettoyage, **Mapping**, Chargement, **Réconciliation**, Signature), et une flèche de retour « cycle suivant » de la signature vers l'extraction. Pas d'anneau, pas le gabarit des flux. Sur téléphone, une liste numérotée et une ligne « Après la signature : cycle suivant, retour à l'extraction ».
- [ ] Chaque carte porte la couleur de qui agit, toujours avec le mot : `--c1` pour l'informatique et l'intégrateur (Extraction, Mapping, Chargement), `--c5` pour le métier (Nettoyage, Réconciliation, Signature). Une légende le dit.
- [ ] Clic, Entrée ou Espace sur une carte : popup « Ce qui se passe », « Qui agit », « Ce qu'elle produit », « L'indicateur à suivre », « Risques et parades », exemple Nordval (fictif), « Pour le DP » (champs `quoi`, `qui`, `livrable`, `indicateur`, `r`, `ex`, `dp`). Précédent / Suivant parcourent les six étapes puis les cinq cycles (US-083).
- [ ] Pas de tableau du bas « en fiches » : le dossier n'en a pas (décision Q-G).
- [ ] Bloc « Pour aller plus loin » : la page des données ouvertes (US-082), la page de la bascule (US-084) et « Les trois familles de données ». Un lien vers une page pas encore livrée n'est pas affiché.
- [ ] La page « Les trois familles de données » : l'étage transactionnel renvoie désormais à cette page (il renvoyait à P2P « en attendant une page migration », US-071).
- [ ] La page est ajoutée aux captures de référence (`outils/captures/`).

Journal
- 2026-12-01 · po · story créée depuis le sujet 3 de [contenus/manques-portail.md](contenus/manques-portail.md), points 1 et 5 (forme suggérée : flux dans le gabarit, tableau du bas en fiches). Points 2, 3, 4 et 6 dans US-082 et US-083.
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-bascule.html](maquettes/demarrer-bascule.html), écran 1. Six cartes en ligne et flèche de retour « cycle suivant », couleur de qui agit (informatique et intégrateur, métier), popup commune ; pas le gabarit des flux. Exemple Nordval (dossier), pas Calvane ; tableau du bas « en fiches » absent du dossier (Q-A, Q-G).
- 2026-12-01 · po · critères réécrits sur la maquette validée et le dossier (Q-A, Q-B, Q-G) : page `schemas/demarrer-migration.html`, six cartes et flèche de retour, couleur de qui agit, exemple Nordval, plus de tableau « en fiches » ni de gabarit des flux ; la story crée `shared/demarrer.js`. Les outils passent dans US-083. Statut « Validée » sur la maquette validée par Walid le 01/12/2026.

### US-082 · Page « Les données ouvertes de la logistique »
- Statut : Validée
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : oui (`maquettes/demarrer-bascule.html`, écran 2, variante A)
- Dépend de : US-079, US-081 (script commun) ; [contenus/demarrer-migration.md](contenus/demarrer-migration.md), blocs `ouvertes` et `scenarios`
- Sert : B-011, B-005

En tant que chef de projet qui prépare le runbook de bascule, je veux la liste des données ouvertes de la logistique, avec le moment où chacune se traite, afin de n'en oublier aucune et de comprendre pourquoi elles se reprennent au dernier moment.

Critères d'acceptation
- [ ] `schemas/demarrer-donnees-ouvertes.html` existe, avec l'en-tête commun, le fil d'Ariane (Jalon / Démarrer sans casse / Les données ouvertes de la logistique), le sélecteur FR / EN et le glossaire. Contenu en JSON dans la page, blocs `ouvertes` et `scenarios` du dossier, sans réécriture ; affichage par `shared/demarrer.js`.
- [ ] Introduction et ligne « Exemple fil rouge » : Nordval, site de Porto (fictif), repère ambre.
- [ ] Bloc « Pourquoi pendant la bascule, et pas avant » : le texte du dossier et la règle en trois temps, numérotés : réduire avant le gel, reprendre pendant la bascule, réconcilier tout de suite.
- [ ] Bloc « La liste, pour le runbook » : les 9 **Données ouvertes** du dossier, dans son ordre, numérotées. Chaque ligne montre son titre, son moment (« Avant le gel » ou « Pendant la bascule », en mot) et son contrôle.
- [ ] Filtre par moment : « Toutes (9) », « Avant le gel (4) », « Pendant la bascule (5) » ; le nombre de lignes affichées est annoncé aux lecteurs d'écran.
- [ ] Liste simple, sans case à cocher (décision de Walid, Q5, Q-F). Un bouton « Imprimer la liste » ouvre l'impression ; une feuille de style d'impression n'imprime que la liste (titre, moment, contrôle de chaque ligne).
- [ ] Clic, Entrée ou Espace sur une ligne : popup « Ce que c'est », « Comment on la reprend », « Le contrôle », exemple Nordval (fictif), « Pour le DP » (champs `quoi`, `comment`, `controle`, `ex`, `dp`). Précédent / Suivant parcourent les lignes affichées par le filtre.
- [ ] Bloc « Selon le scénario » : quatre cartes (Greenfield · Calvane, Brownfield · Ternova, Bluefield · Alvéa, Roll-out · Nordval), marquées « fictif ». Popup « Ce qu'on reprend », « L'outil », « Le piège », exemple, « Pour le DP », et le lien du dossier vers la frise du scénario (pas vers une étape précise, Q-G).
- [ ] Exemple de la vanne : celui du dossier (360 pièces comptées le vendredi soir à Porto), pas 1 238 (Q-G).
- [ ] Bloc « Pour aller plus loin » : la migration des données (US-081), la bascule (US-084), « Les trois familles de données ». Un lien vers une page pas encore livrée n'est pas affiché.
- [ ] Sur téléphone, la liste garde le même ordre ; les cartes de scénario s'empilent ; chaque ligne a 40 px de haut au moins.
- [ ] La page est ajoutée aux captures de référence.

Journal
- 2026-12-01 · po · story créée depuis le sujet 3 de [contenus/manques-portail.md](contenus/manques-portail.md), points 2 et 3 (forme suggérée : fiche « Les données ouvertes de la logistique »)
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-bascule.html](maquettes/demarrer-bascule.html), écran 2. Bloc « Pourquoi pendant la bascule », liste des 9 données ouvertes avec filtre « avant le gel / pendant la bascule », variantes A (liste imprimable, recommandée) et B (cases non mémorisées) pour Q5, quatre cartes « Selon le scénario ». Exemple Nordval, 360 vannes (dossier), pas 1 238 ; liens vers la frise, pas vers une étape précise (Q-G).
- 2026-12-01 · po · critères réécrits sur la maquette validée et le dossier : page `schemas/demarrer-donnees-ouvertes.html` (Q-B), 9 données ouvertes, filtre par moment, liste imprimable sans case (Q5, Q-F), quatre cartes de scénario reliées à leur frise, exemple Nordval (Q-G). Les migrations à blanc passent sur la page migration (US-083). Statut « Validée » sur la maquette validée par Walid le 01/12/2026.

### US-083 · Migration : les cycles successifs, les signaux d'alerte et les outils
- Statut : Validée
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui (`maquettes/demarrer-bascule.html`, écran 1, sous le cycle)
- Dépend de : US-081 ; [contenus/demarrer-migration.md](contenus/demarrer-migration.md), blocs `cycles`, `alertes`, `outils`
- Sert : B-005, B-011

En tant que chef de projet qui défend un planning de migration devant le sponsor, je veux savoir à quoi sert chaque migration à blanc et quels chiffres suivre de l'une à l'autre afin de dire si la reprise converge et si la bascule tiendra dans sa fenêtre.

Critères d'acceptation
- [ ] Sur la page de US-081, sous le cycle, un bloc « Les cycles successifs » : l'introduction du dossier, puis une ligne de cinq jalons (Migration à blanc 1, 2, 3, Répétition générale, Reprise finale).
- [ ] Le titre du bloc porte deux étiquettes : « Nombre de cycles : dépend du projet » et « fictif ». Aucun chiffre n'est présenté comme une norme (le dossier ne trouve aucune règle SAP publiée).
- [ ] Sous les jalons, deux graphiques alignés, valeurs du dossier (`resultat`) : le taux de rejet en barres (22 %, 4 %, 0,5 %, 0,3 %, 0,1 %) ; la durée en barres face à une ligne de la fenêtre de 8 heures (`resultat.duree` : MB1 « non mesurée », 9 h 30, 5 h 40, puis 9 h 10 pour la bascule complète à la répétition, dit en mots, et la reprise finale). Une ligne « Résultat » reprend le texte de chaque cycle.
- [ ] Une durée au-dessus de la fenêtre est marquée en `--c4` et par les mots « au-dessus de la fenêtre », lisible sans la couleur.
- [ ] Le groupe a un nom accessible qui annonce des chiffres fictifs détaillés sous chaque cycle ; les valeurs se lisent aussi en texte.
- [ ] Clic, Entrée ou Espace sur un jalon : popup « Objectif », « Périmètre », « Critère de sortie », « Résultat » (fictif, avec rejets et durée), exemple Nordval (fictif), « Pour le DP » ; le « Quand » en étiquette. Précédent / Suivant continuent depuis les six étapes du cycle (US-081).
- [ ] La conclusion du dossier suit les graphiques (« De 22 % à 0,5 % en trois cycles… »).
- [ ] Bloc « Les signaux d'alerte » : les 6 signaux du dossier, chacun avec la question « À demander ». Marque « ! », mot « Signal d'alerte » et couleur `--c4` : lisible sans la couleur.
- [ ] Bloc « Les outils, en un mot » : les 5 outils du dossier en boutons (nom et « quand »). Popup courte « Ce que c'est », « Quand », « Statut ». Les statuts que le dossier marque à vérifier (arrêt de LTMC, outils de reprise LE-WM vers EWM pour EWM embarqué) portent le repère « à vérifier ».
- [ ] Sur téléphone, la ligne des cycles devient une liste verticale, chaque cycle avec ses deux valeurs en clair ; aucun défilement horizontal.

Journal
- 2026-12-01 · po · story créée depuis le sujet 3 de [contenus/manques-portail.md](contenus/manques-portail.md), points 4 et 6 ; découpée de US-082 pour tenir en une session
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-bascule.html](maquettes/demarrer-bascule.html), écran 1, sous le cycle (proposé sur la page migration, pas sur celle des données ouvertes : Q-B). Cinq jalons, taux de rejet et durée face à la fenêtre de 8 heures, durée au-dessus de la fenêtre en `--c4` et en mots ; liste sur téléphone ; six signaux d'alerte avec leur question. Valeurs Nordval du dossier (22 %, 4 %, 0,5 %), pas Calvane.
- 2026-12-01 · po · critères réécrits sur la maquette validée et le dossier : bloc placé sur la page migration (Q-B), cinq cycles et deux graphiques (rejets, durée face à la fenêtre de 8 heures), valeurs Nordval (Q-G), six signaux d'alerte avec leur question ; le bloc « Les outils, en un mot » rejoint cette story. Dépend désormais de US-081, plus de US-082. Statut « Validée » sur la maquette validée par Walid le 01/12/2026.

### US-084 · Page « Le cutover logistique et l'hypercare » : la bascule de J-28 à J+28
- Statut : Validée
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : oui (`maquettes/demarrer-bascule.html`, écran 3, variante A)
- Dépend de : US-080, US-079 ; [contenus/demarrer-cutover.md](contenus/demarrer-cutover.md)
- Sert : B-005, B-003

En tant que chef de projet qui arbitre la fenêtre de coupure et le point de non-retour, je veux suivre le déroulé logistique d'une bascule, étape par étape, avec ses risques et ses parades, afin de savoir ce qui doit être fini avant le gel et ce que je décide pendant le week-end.

Critères d'acceptation
- [ ] `schemas/demarrer-bascule.html` existe, avec l'en-tête commun, le fil d'Ariane (Jalon / Démarrer sans casse / Le cutover logistique et l'hypercare), le sélecteur FR / EN et le glossaire. Titre, sous-titre, introduction et ligne « Exemple fil rouge » du dossier : Ternova (fictif), entrepôt central TN10, de LE-WM à EWM embarqué, repère ambre.
- [ ] Contenu en JSON dans la page, champs de la section 0 du dossier (`entete`, `segments`, `etapes`, `decisions`, `gel`, `retour`, `enContinu`), textes repris sans réécriture. La ligne de temps est celle de US-080.
- [ ] Trois segments du dossier : « Avant · J-28 à J-1 » (jours), « Le week-end de bascule » (heures, ven. 12 h à lun. 8 h), « Hypercare · J+1 à J+28 » (semaines S1 à S4).
- [ ] Les 12 étapes du dossier : répétition générale, stock tampon, préchargement, soldes des données ouvertes, gel, inventaire complet, reprise du stock dans EWM, réconciliation et signature, tests de démarrage, redémarrage progressif, hypercare semaine 1, semaines 2 à 4. Popup : « Quand » en étiquette, « Ce qui se passe », « Qui », « Prérequis », « Ce qui prouve que c'est fait », « Risques et parades », exemple Ternova (fictif), « Pour le DP ».
- [ ] Les 3 décisions du dossier, en losanges : **Go / no-go** (J-3), **Point de non-retour** (dim. 10 h), **Sortie d’hypercare** (J+28). Popup : la question, « Les critères, écrits à l'avance », « Qui décide », exemple, « Pour le DP ».
- [ ] « Suivre l'exemple pas à pas » ouvre la première étape ; Précédent / Suivant parcourent les 12 étapes et les 3 décisions dans l'ordre du temps (15 éléments).
- [ ] Zone du gel (ven. 14 h à dim. 14 h) : popup courte, texte et « Pour le DP » du dossier. Zone « Retour arrière possible » (ven. 14 h à dim. 10 h) : mène au bloc du plan de retour arrière.
- [ ] Bloc « Le plan de retour arrière », sous la ligne : deux colonnes « Avant le point de non-retour · dim. 10 h » et « Après » ; « Ce qui déclenche le retour arrière » (3 conditions), « Qui décide », « Pour le DP ».
- [ ] Bandeau « En continu : la cellule de bascule » : popup avec le texte et le « Pour le DP » du dossier (**War room**).
- [ ] Liens des popups, repris du dossier avec les noms de fichiers retenus : répétition vers la migration (US-081), soldes vers les données ouvertes (US-082), reprise du stock vers l'étape Rangement de « Réception et rangement » (`flux-reception.html?etape=5`), redémarrage vers « Préparation et expédition ». Les liens vers les autorisations (préchargement) et les tests (tests de démarrage) sont masqués jusqu'au sous-lot 8b.
- [ ] Chiffres du dossier, tous marqués fictifs : 1 240 vannes (pas 1 238), 4 800 références, 35 terminaux RF. Les durées (gel de 48 h, inventaire, hypercare de 4 semaines) sont des exemples fictifs, « dépend du projet ».
- [ ] Bloc « Pour aller plus loin » : le tableau de bord d'hypercare (US-085), les données ouvertes (US-082), la migration (US-081). Un lien vers une page pas encore livrée n'est pas affiché.
- [ ] Cette page est un schéma, pas une frise : type `schema` dans `documents.json`, clé `basc`, posée par US-086.
- [ ] La page est ajoutée aux captures de référence.

Journal
- 2026-12-01 · po · story créée depuis le sujet 4 de [contenus/manques-portail.md](contenus/manques-portail.md), points 1, 2, 3 et 5 (forme suggérée : frise heure par heure dans le gabarit existant)
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-bascule.html](maquettes/demarrer-bascule.html), écran 3. Variante A recommandée (trois segments, coupure « // », trois décisions en losanges, gel et retour arrière en zones, plan de retour arrière dessous) ; variante B (week-end seul, deux bandeaux). Téléphone : liste verticale par segment. Dossier : J-28 à J+28, 1 240 vannes (Q-C, Q-G).
- 2026-12-01 · po · story réécrite sur la maquette validée et le dossier : ce n'est plus une frise mais la page `schemas/demarrer-bascule.html`, sur la ligne de temps de US-080 (Q-C, Q-D) ; J-28 à J+28, 12 étapes, 3 décisions, gel, plan de retour arrière, cellule de bascule ; 1 240 vannes (Q-G) ; titre du dossier. Le tableau de bord d'hypercare reste sur sa page (US-085, Q-B). Taille ramenée à M (composant dans US-080). Statut « Validée » sur la maquette validée par Walid le 01/12/2026.

### US-085 · Page « Le tableau de bord d'hypercare »
- Statut : Validée
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui (`maquettes/demarrer-bascule.html`, écran 4)
- Dépend de : US-079, US-081 (script commun) ; [contenus/demarrer-cutover.md](contenus/demarrer-cutover.md), blocs `tableau`, décision `sortie`, étapes `hypercare1` et `hypercare2` ; réponse de l'expert SAP à Q-H (statut de deux tuiles)
- Sert : B-005, B-003

En tant que chef de projet qui anime les réunions quotidiennes d'hypercare, je veux savoir quels indicateurs suivre chaque jour, à partir de quel seuil m'inquiéter et qui agit, afin de décider vite et de savoir quand sortir de l'hypercare.

Critères d'acceptation
- [ ] `schemas/demarrer-hypercare.html` existe, avec l'en-tête commun, le fil d'Ariane (Jalon / Démarrer sans casse / Le tableau de bord d'hypercare), le sélecteur FR / EN et le glossaire. Contenu en JSON dans la page, repris du dossier sans réécriture ; ligne « Exemple fil rouge » Ternova (fictif), repère ambre.
- [ ] Une bande dit le rythme des points, repris des étapes du dossier : semaine 1, deux fois par jour (8 h et 17 h) ; semaines 2 à 4, un par jour, puis trois par semaine.
- [ ] Six tuiles, les indicateurs du dossier, dans son ordre : livraisons non transmises à l'entrepôt, tâches d'entrepôt en attente depuis plus de 4 heures, messages d'interface en erreur, écarts aux inventaires tournants, taux de livraison à l'heure (**OTD**), tickets ouverts par sévérité.
- [ ] Chaque tuile montre son nom, sa valeur de la semaine 1 (« semaine 1 · fictif »), sa tendance (flèche et mot : hausse, baisse, stable, sans couleur) et son **Seuil d'alerte**. Pas de courbe : le dossier ne donne pas de valeurs jour par jour.
- [ ] Un seuil dépassé se voit de trois façons : bord `--c4`, marque « ! », mots « Au-delà du seuil ». Sinon « Sous le seuil ». D'après le dossier : livraisons non transmises et tâches en attente au-delà ; écarts et tickets sous le seuil.
- [ ] « Messages d'interface en erreur » et « OTD » : statut selon la réponse de l'expert SAP à Q-H, reportée dans le dossier avant le développement. Sans réponse, la tuile n'affiche pas de statut, et la story ne passe pas « À tester ».
- [ ] Une ligne sous les tuiles : les seuils sont des exemples fictifs, ils dépendent du projet.
- [ ] Clic, Entrée ou Espace sur une tuile : popup « Ce qu'il mesure », « Seuil d'alerte (exemple fictif) », « Qui agit », exemple Ternova (fictif), « Pour le DP » ; étiquettes semaine 1, tendance, statut, « fictif ». Précédent / Suivant parcourent les six tuiles. Le lien de la tuile des interfaces est masqué jusqu'au sous-lot 8b.
- [ ] Bloc « Sortir de l'hypercare » (J+28) : la question, « Les critères, écrits à l'avance » (5 critères du dossier), « Qui décide », « Le passage au support » (dernière phrase de l'étape semaines 2 à 4, TMA / AMS), le risque et la parade de l'étape semaines 2 à 4 (**Shadowing**), exemple, « Pour le DP ».
- [ ] Composant commun des tuiles (Q9) : il est écrit dans `shared/demarrer.js` pour servir aussi au tableau de bord de recette (US-090), même composant, autre JSON.
- [ ] Bloc « Pour aller plus loin » : la bascule (US-084) et les données ouvertes (US-082). Un lien vers une page pas encore livrée n'est pas affiché.
- [ ] Sur téléphone, les tuiles s'empilent dans le même ordre ; chaque tuile a 40 px de haut au moins.
- [ ] La page est ajoutée aux captures de référence.

Journal
- 2026-12-01 · po · story créée depuis le sujet 4 de [contenus/manques-portail.md](contenus/manques-portail.md), points 4 et 5 (forme suggérée : schéma « tableau de bord d'hypercare », cinq indicateurs cliquables)
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-bascule.html](maquettes/demarrer-bascule.html), écran 4. Six tuiles (dossier), seuil dépassé en `--c4`, « ! » et « Au-delà du seuil » ; tendance en flèche et en mot, sans courbe (le dossier ne donne pas de valeurs jour par jour). Statut de « Interfaces en erreur » et « OTD » à préciser par l'expert (Q-H). Bloc « Sortir de l'hypercare » avec le passage au support.
- 2026-12-01 · po · critères réécrits sur la maquette validée et le dossier : six tuiles (et non cinq, Q-G), tendance en flèche et en mot sans courbe, seuil dépassé marqué trois fois, rythme des points, bloc « Sortir de l'hypercare » ; composant des tuiles porté par cette story et repris par US-090 (Q9). Statut de deux tuiles suspendu à Q-H (posée à l'expert SAP par la session principale). Statut « Validée » sur la maquette validée par Walid le 01/12/2026.

### US-086 · Accueil : place des pages du sous-lot 8a
- Statut : Validée
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui (`maquettes/demarrer-bascule.html`, écran 5, variante A)
- Dépend de : US-081, US-082, US-084, US-085
- Sert : B-005, B-011, B-001

En tant que chef de projet qui arrive sur l'accueil, je veux trouver la migration, la bascule et l'hypercare au même endroit, dans l'ordre où ils arrivent sur un programme, afin de préparer mon démarrage sans chercher.

Critères d'acceptation
- [ ] Nouvelle section « Démarrer sans casse » (variante A, Q3, Q-E), juste après « Les scénarios de mise en œuvre » : clé `demarrer` dans `accueil` de `documents.json`, après `frises`. Sous-titre de la maquette : « Ce qui fait échouer un démarrage, et comment le voir venir : la migration des données, la bascule et les premières semaines. Dans l'ordre où ils arrivent. » Compteur calculé (« 4 schémas »). Titre, sous-titre et compteur en français et en anglais.
- [ ] `documents.json` déclare les quatre pages, type `schema`, titres et descriptions FR et EN de la maquette (écran 5), clés `mig8`, `dov`, `basc`, `hyp`, dans l'ordre : migration, données ouvertes, bascule, hypercare.
- [ ] Son bloc dans `index.html`, ses libellés dans `fr.json` et `en.json` (`accueil.demarrerTitre`, `accueil.demarrerSousTitre`), son ancre dans `ANCRES` de `shared/entete.js` (`demarrer:'demarrer'`), avec le même `scroll-margin-top` que les autres sections. La section est prévue pour recevoir les pages du sous-lot 8b (US-097).
- [ ] Pas de pastille « Nouveau » (décision de Walid, Q3 du lot 8, comme au lot 7).
- [ ] Les fils d'Ariane des quatre pages (Jalon / Démarrer sans casse / titre) ramènent à cette section.
- [ ] Les chiffres du bandeau d'accueil comptent les nouveaux supports et termes (27 supports et 366 termes dans la maquette, à recompter au développement). « 4 scénarios » ne change pas.
- [ ] Les termes de US-079 citent la clé de la page qui les emploie.
- [ ] Chaque carte a son aperçu `apercus/<clé>.jpg`, capturé sur la page livrée comme les autres schémas (les vignettes dessinées de la maquette tiennent la place en attendant).
- [ ] Sur téléphone, la section suit le format compact de l'accueil (US-034). À 375 px, aucun défilement horizontal, FR et EN.
- [ ] Captures de référence de l'accueil refaites, FR et EN.
- [ ] `CLAUDE.md` à jour : ligne `index.html`, liste des sections de `accueil` (neuf sections), les quatre pages, `shared/demarrer.js` et le format de leur contenu.

Journal
- 2026-12-01 · po · story créée ; place sur l'accueil laissée ouverte (Q3 du lot, ux-ui et Walid)
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-bascule.html](maquettes/demarrer-bascule.html), écran 5. Variante A recommandée : section « Démarrer sans casse » (4 schémas) après « Les scénarios de mise en œuvre ». Variante C : migration et données ouvertes dans « Les données de l'entreprise » (5 schémas), bascule et hypercare dans la nouvelle section. B écartée. Vignettes dessinées ; bandeau : 27 supports, 366 termes (Q-E).
- 2026-12-01 · po · critères réécrits sur la variante A retenue par Walid (Q3, Q-E) : section `demarrer` après les scénarios, quatre cartes « Schéma » (`mig8`, `dov`, `basc`, `hyp`), sans pastille « Nouveau ». Statut « Validée » sur la maquette validée par Walid le 01/12/2026.

### Bloc C · Anglais

Règles communes au bloc : textes anglais repris de la section 2 des dossiers de l'expert SAP, sans réécriture. Pages `-en.html` avec `data-langue-fixe` et un lien `rel=alternate` vers la page française, même JSON de structure, même `shared/demarrer.js`. Pas de maquette propre : mise en page des stories françaises.

### US-087 · Migration et données ouvertes en anglais
- Statut : Validée
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (traduction ; mise en page de US-081 à US-083)
- Dépend de : US-081, US-082, US-083, US-079
- Sert : B-011, B-001

En tant que visiteur anglophone, je veux la page de migration et la page des données ouvertes en anglais afin de suivre une reprise de données avec une équipe internationale.

Critères d'acceptation
- [ ] `schemas/demarrer-migration-en.html` (« Data migration ») existe, construite comme le français : cycle, cycles successifs, signaux d'alerte, outils. Textes de la section 2 de [contenus/demarrer-migration.md](contenus/demarrer-migration.md) ; « MM1 » à « MM3 », « Rehearsal », « Cutover » pour les libellés courts des cycles.
- [ ] `schemas/demarrer-donnees-ouvertes-en.html` (« Logistics open items ») existe, construite comme le français : règle, liste imprimable et son filtre, cartes « By scenario ».
- [ ] Les liens entre les deux pages, vers la bascule, vers « The three kinds of data » et vers les frises (`?lang=en`) ouvrent les pages anglaises.
- [ ] Les mentions « à vérifier », « dépend du projet » et « fictif » ont leur équivalent anglais ; textes d'interface (rubriques, filtre, « Imprimer la liste », légende de qui agit, graphiques) dans `en.json`. Anglais américain.
- [ ] Les termes en gras ouvrent le glossaire anglais ; chacun existe dans `glossaire.en.json` (« **Batch**es » : si le gabarit ne l'accepte pas, « managed by **Batch** », note du dossier).
- [ ] `documents.json` : `mig8EN` et `dovEN` déclarées (`versionEn`), cartes d'accueil en anglais sans l'étiquette « In French ». Aperçus `apercus/<clé>.en.jpg`.
- [ ] Vérifié à 375 px et à 1440 px, clair et sombre : aucun débordement. Captures de référence anglaises ajoutées.

Journal
- 2026-12-01 · po · story créée ; sans maquette propre, peut passer en « Validée » sur accord de Walid (règle Q7 du lot 5)
- 2026-12-01 · po · critères réécrits : deux pages `-en.html` au lieu d'un flux et d'une page (Q-B), textes de la section 2 du dossier, clés `mig8EN` et `dovEN`. Statut « Validée » sur l'accord de Walid du 01/12/2026 (Q8 : validée avec la maquette du sous-lot).

### US-088 · Bascule et hypercare en anglais
- Statut : Validée
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (traduction ; mise en page de US-080, US-084 et US-085)
- Dépend de : US-084, US-085, US-079
- Sert : B-005, B-001

En tant que visiteur anglophone, je veux la page de la bascule et le tableau de bord d'hypercare en anglais afin de préparer un cutover avec une équipe internationale.

Critères d'acceptation
- [ ] `schemas/demarrer-bascule-en.html` (« Logistics cutover and hypercare ») existe, construite comme le français, textes de la section 2 de [contenus/demarrer-cutover.md](contenus/demarrer-cutover.md). Segments et graduations en anglais (« D-28 », « Fri 12 pm », « W1 »).
- [ ] La ligne « axe non proportionnel », la légende, la liste du téléphone et les noms accessibles de la ligne de temps sont en anglais (`en.json`).
- [ ] `schemas/demarrer-hypercare-en.html` (« The hypercare dashboard ») existe, construite comme le français ; statuts « Above threshold » / « Below threshold » et tendances en mots anglais.
- [ ] Les liens entre la bascule, l'hypercare, la migration, les données ouvertes et les zooms de l'entrepôt ouvrent les pages anglaises (`-en.html`). Liens vers le sous-lot 8b masqués, comme en français.
- [ ] Les mentions « dépend du projet » et « fictif » ont leur équivalent anglais ; textes d'interface dans `en.json`. Anglais américain.
- [ ] `documents.json` : `bascEN` et `hypEN` déclarées (`versionEn`). Aperçus `apercus/<clé>.en.jpg`.
- [ ] Vérifié à 375 px et à 1440 px, clair et sombre : aucun débordement. Captures de référence anglaises ajoutées.

Journal
- 2026-12-01 · po · story créée ; sans maquette propre, peut passer en « Validée » sur accord de Walid (règle Q7 du lot 5)
- 2026-12-01 · po · critères réécrits : plus de fichier de frise anglais (Q-D) ; deux pages `-en.html`, textes de la section 2 du dossier, clés `bascEN` et `hypEN`. Statut « Validée » sur l'accord de Walid du 01/12/2026 (Q8 : validée avec la maquette du sous-lot).

## Sous-lot 8b · Recette, interfaces, autorisations

### Bloc A · Socle

### US-089 · Glossaire : termes des tests, des interfaces et des autorisations, FR et EN
- Statut : À affiner
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non (données)
- Dépend de : dossiers de l'expert SAP `contenus/demarrer-*.md` des sujets 5, 6 et 9
- Sert : B-006, B-012, B-001

En tant que chef de projet débutant en SAP, je veux trouver dans le glossaire EDI, SoD, GRC et les autres mots de la recette, des interfaces et des autorisations afin de suivre un comité de recette ou une revue des rôles.

Critères d'acceptation
- [ ] `glossaire.json` reçoit les trois termes de la section 6 de l'inventaire liés au sous-lot : EDI (`tech`), SoD (séparation des tâches) (`tech`), GRC (`tech`), textes repris des dossiers.
- [ ] Il reçoit aussi tous les autres termes que les dossiers des sujets 5, 6 et 9 mettent en gras et qui n'y sont pas encore. La liste exacte est notée au journal.
- [ ] Chaque terme a un nom complet, une catégorie, une définition et un « Pour le DP ».
- [ ] `glossaire.en.json` reçoit les mêmes termes (EDI (Electronic Data Interchange), SoD (Segregation of duties), GRC (Governance, Risk and Compliance) et les autres), reliés par `termeFr`, avec `nomFr`.
- [ ] Les termes existants liés au sous-lot ne changent pas, sauf correction écrite par l'expert SAP : niveaux de test (Test unitaire, String test, SIT, UAT, Test de non-régression, Test de performance, Test de sécurité), Sévérité, Critères d'entrée et de sortie, Middleware, PI/PO, Integration Suite, IDoc, RFC, OData, API publiée, Business Roles / Business Catalogs.
- [ ] Liens automatiques : un nouveau terme qui est aussi un mot courant (par exemple « rôle », « interface ») est ajouté à la liste `EXCLUS` (décision de Walid, Q6 du lot 8).
- [ ] Chaque nouveau terme est trouvé par sa recherche, en français et en anglais (« sod » trouve SoD ; « edi » trouve EDI).
- [ ] Le compteur de l'accueil affiche le nouveau total ; `CLAUDE.md` donne le bon nombre.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-12-01 · po · story créée depuis les sujets 5, 6, 9 et la section 6 de [contenus/manques-portail.md](contenus/manques-portail.md)
- 2026-12-01 · po · Q6 tranchée (mots courants hors des liens automatiques), critère ajusté. À noter : SIT déjà corrigé dans `glossaire.json` par la session principale sur décision de Walid du 01/12/2026 (le SIT est mené par l'intégrateur, avec les key users ; le métier fait l'UAT, aussi appelé BAT). Cette correction est la référence ; `contenus/demarrer-tests.md` dit déjà la même chose (marche SIT : « Intégrateur, avec les key users » ; UAT menée par le métier, aussi appelée BAT). Statut inchangé.
- 2026-12-01 · ux-ui · maquette du sous-lot : [maquettes/demarrer-recette.html](maquettes/demarrer-recette.html). Liste des termes à créer (section 3 des trois dossiers, 15 termes, total 381) : Anomalie, Scénario de bout en bout, Taux de réussite, Courbe d'arrivée et de clôture, Âge des anomalies (`test`) ; EDI, Interface, Registre des interfaces (`tech`), Supervision des interfaces (`run`) ; Habilitation, Rôle, SoD, GRC, Contrôle compensatoire, Accès d'urgence (`tech`). « Interface » et « Rôle » vont dans `EXCLUS`. Deux retouches proposées par l'expert à des termes existants (PI/PO, Business Roles / Business Catalogs), à trancher par Walid. Statut inchangé (Q8 : validée avec la maquette).

### Bloc B · Français

### US-090 · Page « Lire un tableau de bord de recette »
- Statut : Maquette prête
- Priorité : haute (proposée)
- Taille : L
- Maquette nécessaire : oui (`maquettes/demarrer-recette.html`)
- Dépend de : US-089, US-085 (composant des indicateurs) ; dossier de l'expert SAP du sujet 6
- Sert : B-006, B-005

En tant que chef de projet à qui le responsable des tests montre un tableau d'anomalies, je veux savoir ce que montre chaque graphique et quelle tendance doit m'inquiéter afin de reconnaître une recette qui dérape avant que la date de fin ne tombe.

Critères d'acceptation
- [ ] Une page française existe dans `schemas/`, avec l'en-tête commun, le fil d'Ariane, le sélecteur FR / EN et le glossaire. Contenu en JSON dans la page, repris du dossier du sujet 6.
- [ ] Quatre graphiques fictifs, ceux du dossier, au moins : couverture, taux de réussite, anomalies ouvertes par **Sévérité**, courbe d'arrivée contre courbe de clôture. L'âge des anomalies figure dans le graphique ou la popup que le dossier indique.
- [ ] Clic, Entrée ou Espace sur un graphique : popup « Ce qu'il montre », « Tendance saine », « Tendance inquiétante », « Pour le DP ». Précédent / Suivant parcourent les graphiques.
- [ ] Chaque graphique a un texte équivalent pour les lecteurs d'écran (valeurs et tendance).
- [ ] Exemple fil rouge Calvane (fictif), semaine 6 : 140 anomalies ouvertes, 30 nouvelles par semaine, 20 clôturées ; la courbe ne converge pas. Repère ambre « Exemple fil rouge ».
- [ ] Les seuils sont des exemples fictifs ou « dépend du projet », jamais une norme.
- [ ] Un bloc court rappelle les niveaux de test et qui les mène, en renvoyant au glossaire (**Test unitaire**, **String test**, **SIT**, **UAT**, **Test de non-régression**, **Test de performance**), sans recopier les définitions. Qui mène : le SIT est mené par l'intégrateur, avec les key users ; l'UAT (aussi appelé BAT) est fait par le métier (Walid, 01/12/2026).
- [ ] Le composant des indicateurs de US-085 est réutilisé (pas de second composant).
- [ ] Sur téléphone, les graphiques s'empilent et tiennent dans la largeur, sans défilement horizontal.

Journal
- 2026-12-01 · po · story créée depuis le sujet 6 de [contenus/manques-portail.md](contenus/manques-portail.md), points 1 et 3 (forme suggérée : schéma « tableau de bord de recette », quatre graphiques cliquables)
- 2026-12-01 · po · critère des niveaux de test précisé sur la décision de Walid du 01/12/2026 (SIT mené par l'intégrateur avec les key users ; UAT, ou BAT, par le métier). Q9 tranchée : le composant des tuiles vient de US-085 (`shared/demarrer.js`). Statut inchangé.
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-recette.html](maquettes/demarrer-recette.html), écran 1 (escalier en sept marches, tableau de bord en tuiles d'hypercare avec graphique, variantes A tuile et graphique / B tuiles seules, bascule « Semaine 6 / Projection »). Écarts suivis (dossier, Q-G) : exemple Ternova, pas Calvane (mêmes chiffres en semaine 6) ; titre « Les tests » ; popups avec « La question à poser ». Valeur, tendance et statut des tuiles déduits par la maquette (Q-K). Suite : validation de Walid.

### US-091 · Recette : quand elle dérape, les options du DP
- Statut : Maquette prête
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : oui (`maquettes/demarrer-recette.html`)
- Dépend de : US-090
- Sert : B-006, B-005

En tant que chef de projet devant une recette qui dérape, je veux connaître mes options et leurs conséquences afin de décider en comité au lieu de subir la date.

Critères d'acceptation
- [ ] Sur la page de US-090, un bloc « Les signaux de dérive » reprend ceux du dossier.
- [ ] Un bloc « Vos options » montre au moins trois options : décaler, réduire le périmètre, renforcer. Chacune dit sa conséquence selon le dossier ; un clic ouvre le détail.
- [ ] Un bloc « Ce qui est propre à l'entrepôt » : tests avec terminaux RF, étiquettes, automatismes, volumes réels.
- [ ] L'exemple Calvane (US-090) relie le signal à une option, si le dossier le fait.
- [ ] Les blocs restent lisibles sans la couleur ; l'alerte utilise `--c4`.
- [ ] Sur téléphone, les blocs s'empilent sous les graphiques, sans défilement horizontal.

Journal
- 2026-12-01 · po · story créée depuis le sujet 6 de [contenus/manques-portail.md](contenus/manques-portail.md), points 4 et 5 ; découpée de US-090 pour tenir en une session
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-recette.html](maquettes/demarrer-recette.html), écran 1 (cinq signaux avec la question à poser, quatre options cliquables avec « Ce qu'on gagne / Ce que ça coûte », conclusion Ternova en fil rouge). Écarts : quatre options (avec « Démarrer avec des réserves ») ; « Ce qui est propre à l'entrepôt » n'est pas un bloc du dossier mais une rubrique de chaque marche, rassemblée en bloc dans la maquette (Q-M). Suite : validation de Walid.

### US-092 · Recette : les scénarios de bout en bout de la logistique
- Statut : Maquette prête
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui (`maquettes/demarrer-recette.html`)
- Dépend de : US-090
- Sert : B-006

En tant que chef de projet qui valide une stratégie de tests, je veux la liste des scénarios de bout en bout d'un domaine logistique, chacun relié au flux du portail, afin de vérifier que la recette joue des flux complets et pas des transactions isolées.

Critères d'acceptation
- [ ] Sur la page de US-090 (ou une page voisine, selon la maquette), une liste montre les scénarios du dossier (l'inventaire en annonce dix).
- [ ] Chaque scénario dit ce qu'il couvre, de bout en bout, avec ses écritures quand il en a.
- [ ] Chaque scénario qui correspond à un flux du portail a un lien qui ouvre ce flux (P2P, Plan-to-Produce, O2C, R2R, Réception et rangement, Préparation et expédition), à l'étape indiquée par le dossier.
- [ ] Un scénario sans flux sur le portail le dit, sans lien.
- [ ] Sur téléphone, chaque ligne a 40 px de haut au moins.

Journal
- 2026-12-01 · po · story créée depuis le sujet 6 de [contenus/manques-portail.md](contenus/manques-portail.md), point 2 (forme suggérée : fiche « Les dix scénarios de bout en bout »)
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-recette.html](maquettes/demarrer-recette.html), écran 1 (liste des dix scénarios, flux du portail sur chaque ligne, popup chemin, preuve, piège et « Voir le flux »). Liens du dossier vérifiés : étapes 6 de « Réception et rangement » (Inventaire) et 2 de Plan-to-Produce (Calcul des besoins) existent. Écart : les scénarios 5 (retour, vers O2C) et 6 (transfert, vers « Réception et rangement ») visent un flux sans cette étape (Q-N). Suite : validation de Walid.

### US-093 · Carte « Les interfaces de la logistique »
- Statut : Maquette prête
- Priorité : moyenne (proposée)
- Taille : L
- Maquette nécessaire : oui (`maquettes/demarrer-recette.html`)
- Dépend de : US-089 ; dossier de l'expert SAP du sujet 5
- Sert : B-012

En tant que chef de projet qui doit compter et surveiller les interfaces de son domaine, je veux voir les échanges de S/4HANA avec l'extérieur, et ce qui casse le plus souvent, afin d'en mesurer la complexité et de savoir qui corrige quand ça casse.

Critères d'acceptation
- [ ] Une page française existe dans `schemas/`, avec l'en-tête commun, le fil d'Ariane, le sélecteur FR / EN et le glossaire. Contenu en JSON dans la page, repris du dossier du sujet 5.
- [ ] S/4HANA est au centre, les partenaires fictifs autour, regroupés par famille : fournisseurs et clients (**EDI**), transporteurs, automatismes et terminaux d'entrepôt, MES de production, banques. Aucun partenaire ni format réel d'un client.
- [ ] Chaque échange (flèche ou ligne) est cliquable : popup « Ce qui passe », « Technologie », « Ce qui change en S/4HANA », « Ce qui casse le plus souvent », « Pour le DP ». Précédent / Suivant parcourent les échanges.
- [ ] Le sens de chaque échange (entrant, sortant) est dit en mots, pas seulement par la flèche.
- [ ] Un filtre par famille estompe les autres échanges ; le filtre actif est annoncé (`aria-pressed`).
- [ ] Exemple fil rouge Ternova (fictif) : l'avis d'expédition du fournisseur de la vanne arrive par EDI ; son format lit le numéro d'article sur 18 caractères ; un passage à 40 caractères oblige le partenaire à adapter son format, dans son propre calendrier. Le numéro à 40 caractères reste « à vérifier » comme au lot 7.
- [ ] Sur téléphone, la carte devient une liste par famille, dans le même ordre ; chaque ligne a 40 px de haut au moins.
- [ ] Chaque échange a un nom accessible complet (partenaire, sens, objet).

Journal
- 2026-12-01 · po · story créée depuis le sujet 5 de [contenus/manques-portail.md](contenus/manques-portail.md), points 1, 2 et 6 (forme suggérée : carte interactive des échanges, filtre par famille)
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-recette.html](maquettes/demarrer-recette.html), écran 2 (S/4HANA au centre, anneau du middleware cliquable, huit partenaires, sens écrit sur chaque carte, filtre par famille avec `aria-pressed`, couleurs « Avant / après la conversion » et inventaire de 46 interfaces ; liste par famille sur téléphone). Écarts (dossier, Q-G) : trois familles et huit partenaires, pas de MES ; exemple de la vanne : Ternova garde le numéro d'article sur 18 caractères (numéro long non activé), « à vérifier » posé sur cette option. Suite : validation de Walid.

### US-094 · Interfaces : technologies, supervision et ce qui change en S/4HANA
- Statut : Maquette prête
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui (`maquettes/demarrer-recette.html`)
- Dépend de : US-093
- Sert : B-012

En tant que chef de projet qui entend « IDoc », « middleware » ou « PI/PO » en comité d'architecture, je veux un mot sur chaque technologie et savoir ce que S/4HANA change aux interfaces afin de poser les bonnes questions sur le chantier.

Critères d'acceptation
- [ ] Sur la page de US-093, un bloc « Les technologies en un mot » : **IDoc**, **RFC**, **OData**, **API publiée**, **Middleware** (**PI/PO**, **Integration Suite**), une phrase chacune, renvoi au glossaire.
- [ ] Un bloc « Ce qui change en S/4HANA » reprend le dossier, au moins : interfaces qui lisent les anciennes tables ou les fiches clients et fournisseurs (**Business Partner**), numéro d'article plus long (« à vérifier »), EWM embarqué qui supprime l'interface ERP-entrepôt, fin de maintenance de PI/PO.
- [ ] Les dates de PI/PO 7.5 (fin 2027, étendue fin 2030) sont affichées avec leur statut du dossier ; l'après-2030 reste « à vérifier ».
- [ ] Un bloc « Supervision » : files en erreur, qui les regarde, à quelle fréquence, en hypercare comme en run. Il renvoie à l'indicateur « files d'interfaces en erreur » du tableau de bord d'hypercare (US-085).
- [ ] Un bloc « Le piège du partenaire externe » : son calendrier de tests et de bascule n'est pas celui du programme.
- [ ] Sur téléphone, les blocs s'empilent sous la carte, sans défilement horizontal.

Journal
- 2026-12-01 · po · story créée depuis le sujet 5 de [contenus/manques-portail.md](contenus/manques-portail.md), points 3, 4, 5 et 6 ; découpée de US-093 pour tenir en une session
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-recette.html](maquettes/demarrer-recette.html), écran 2 (six technologies en pastilles, « La vie d'une interface » en six étapes, « Les dates à connaître »). Écarts (dossier) : pas de bloc « Ce qui change en S/4HANA » à part (bascule de couleurs, inventaire, rubrique de chaque partenaire) ; la supervision est l'étape 6, avec un lien proposé vers l'hypercare (absent du dossier) ; « Le piège du partenaire externe » est dans les rubriques « Pour le DP », pas en bloc ; l'après-2030 de PI/PO n'est que dans la section 4 du dossier, ligne proposée. Suite : validation de Walid.

### US-095 · Schéma « De l'utilisateur à l'écran » : rôles et séparation des tâches
- Statut : Maquette prête
- Priorité : moyenne (proposée)
- Taille : L
- Maquette nécessaire : oui (`maquettes/demarrer-recette.html`)
- Dépend de : US-089 ; dossier de l'expert SAP du sujet 9
- Sert : B-012

En tant que chef de projet qui ne veut pas d'un magasinier bloqué le lundi matin, je veux voir comment un utilisateur reçoit ses droits, et ce qu'est un conflit de séparation des tâches, afin de suivre le chantier des autorisations sans être technicien.

Critères d'acceptation
- [ ] Une page française existe dans `schemas/`, avec l'en-tête commun, le fil d'Ariane, le sélecteur FR / EN et le glossaire. Contenu en JSON dans la page, repris du dossier du sujet 9.
- [ ] Trois colonnes reliées : personnes, rôles métier, droits (quelles applications, sur quelles divisions ou quels entrepôts). Au moins trois personnes du dossier : magasinier, acheteur, comptable fournisseurs.
- [ ] Les droits citent les niveaux de la structure organisationnelle avec les mots du lot 7 (division, numéro d'entrepôt), avec un lien vers le schéma de la structure organisationnelle.
- [ ] Clic, Entrée ou Espace sur une personne, un rôle ou un droit : popup aux rubriques du dossier, dont « Pour le DP ». Précédent / Suivant parcourent les éléments de la colonne.
- [ ] Un conflit de séparation des tâches (**SoD**) est montré : un même utilisateur qui crée un fournisseur et paie sa facture. Il est marqué en `--c4` et dit en mots, lisible sans la couleur.
- [ ] Exemple fil rouge Ternova (fictif) : le rôle « Magasinier réception » donne l'application de réception pour la division et le numéro d'entrepôt du site, pas les autres ; en UAT, le testeur l'utilise avec ce rôle, pas avec un compte à droits complets. Repère ambre.
- [ ] Sur téléphone, les trois colonnes deviennent une liste par personne (personne, puis ses rôles, puis ses droits) ; chaque ligne a 40 px de haut au moins.
- [ ] Chaque lien entre colonnes est dit en mots pour les lecteurs d'écran (par exemple « Magasinier réception : rôle Réception, division du site »).

Journal
- 2026-12-01 · po · story créée depuis le sujet 9 de [contenus/manques-portail.md](contenus/manques-portail.md), points 1 et 2 (forme suggérée : schéma « de l'utilisateur à l'écran », flèche rouge pour le conflit)
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-recette.html](maquettes/demarrer-recette.html), écran 3 (cinq personnes, six rôles, huit droits reliés par des traits, chemin allumé au survol et au clavier ; deux conflits en arcs `--c4` avec bouton « ! » ; bascule « Conception initiale / Après la revue des rôles » ; « Comment ça marche » ; liste par personne sur téléphone). Écarts : le rôle du magasinier s'appelle « Réception entrepôt TN10 » ; le lien vers la structure organisationnelle est à l'étape 2 du calendrier ; après la revue, « Lancement des paiements TN01 » n'a pas de titulaire dans le schéma. Suite : validation de Walid.

### US-096 · Autorisations : calendrier du chantier, S/4HANA et outils
- Statut : Maquette prête
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui (`maquettes/demarrer-recette.html`)
- Dépend de : US-095
- Sert : B-012

En tant que chef de projet qui voit le chantier des rôles chiffré trop bas et lancé trop tard, je veux savoir quand chaque étape doit être faite afin de l'exiger dans le planning.

Critères d'acceptation
- [ ] Sur la page de US-095, une ligne de temps simple montre le calendrier du dossier : conception en Explore, construction en Realize, tests avec les rôles réels en UAT, attribution avant la bascule. Chaque étape dit le risque si elle glisse.
- [ ] Un bloc « Ce qui change en S/4HANA » : rôles et catalogues Fiori (**Business Roles / Business Catalogs**) en plus des rôles classiques ; décision « qui garde SAP GUI », avec un lien vers la rangée 3 du schéma « ECC et S/4HANA en un coup d'œil » (pas de texte recopié).
- [ ] Un bloc « Les outils en un mot » : **GRC** Access Control et son successeur annoncé, gestion des identités. SAP Access Control 12.0 (fin 2027, étendue fin 2030), le successeur « SAP GRC for SAP HANA » et la fin de SAP Identity Management sont affichés « à vérifier » tant que le dossier les marque ainsi.
- [ ] Un lien renvoie à la frise de bascule (US-084), à l'étape où les rôles sont attribués, si le dossier la nomme.
- [ ] Sur téléphone, la ligne de temps devient une liste verticale, sans défilement horizontal.

Journal
- 2026-12-01 · po · story créée depuis le sujet 9 de [contenus/manques-portail.md](contenus/manques-portail.md), points 3, 4 et 5 ; découpée de US-095 pour tenir en une session
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-recette.html](maquettes/demarrer-recette.html), écran 3 (calendrier en six étapes sous les phases Explore, Realize, Deploy, Run, liste sur téléphone ; « Le lundi matin » en cinq heures réussi / bloqué ; « Les outils et leurs dates », tous « à vérifier »). Écarts : six étapes, pas quatre, avec risque et parade ; pas de bloc « Ce qui change en S/4HANA » (case « Applications » et lien de l'étape 1 vers le schéma 0) ; ouvrir la rangée 3 demande un paramètre absent de `ecc.js` ; lien vers la bascule à l'étape 5, et lien proposé à l'étape 4 vers « Ce qui se charge avant le gel » (Q-O). Suite : validation de Walid.

### US-097 · Accueil : place des pages du sous-lot 8b
- Statut : Maquette prête
- Priorité : moyenne (proposée)
- Taille : S
- Maquette nécessaire : oui (`maquettes/demarrer-recette.html`, ou reprise de la place validée pour US-086)
- Dépend de : US-086, US-090, US-093, US-095
- Sert : B-006, B-012, B-001

En tant que chef de projet qui arrive sur l'accueil, je veux trouver la recette, les interfaces et les autorisations à côté de la bascule afin de voir d'un coup tous les chantiers qui font échouer un démarrage.

Critères d'acceptation
- [ ] Les trois pages (recette, interfaces, autorisations) sont déclarées dans `documents.json`, titres et descriptions FR et EN, et rangées à la place retenue pour US-086, dans l'ordre : recette, interfaces, autorisations.
- [ ] Les fils d'Ariane des trois pages ramènent à cette section.
- [ ] Le compteur de la section et les chiffres du bandeau d'accueil comptent les nouveaux supports.
- [ ] Les termes de US-089 citent la clé de la page qui les emploie.
- [ ] Aperçus `apercus/<clé>.jpg` des trois pages.
- [ ] À 375 px, aucun défilement horizontal, FR et EN. Captures de référence de l'accueil refaites.
- [ ] `CLAUDE.md` à jour : les nouvelles pages et leur format de contenu.

Journal
- 2026-12-01 · po · story créée ; dépend de la place choisie pour US-086 (Q3 du lot)
- 2026-12-01 · ux-ui · maquette prête : [maquettes/demarrer-recette.html](maquettes/demarrer-recette.html), écran 4 (section « Démarrer sans casse » à sept cartes, sans pastille « Nouveau » ; variantes A à la suite de l'hypercare, ordre de la story / B ordre du programme, recommandée, car le sous-titre publié dit « dans l'ordre où ils arrivent »). Noms proposés : `schemas/demarrer-tests.html`, `demarrer-interfaces.html`, `demarrer-autorisations.html`, clés `tst`, `itf`, `aut` (Q-I). Liens masqués du 8a à activer : listés dans la note de la maquette. Suite : validation de Walid.

### Bloc C · Anglais

Mêmes règles que le bloc C du sous-lot 8a.

### US-098 · Tableau de bord de recette en anglais
- Statut : À affiner
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (traduction ; mise en page de US-090 à US-092)
- Dépend de : US-090, US-091, US-092, US-089
- Sert : B-006, B-001

En tant que visiteur anglophone, je veux la page de recette en anglais afin de lire un suivi de tests avec une équipe internationale.

Critères d'acceptation
- [ ] La page existe en anglais (`-en.html`), construite comme le français, textes du dossier du sujet 6.
- [ ] Les liens des scénarios ouvrent les flux anglais, à la même étape (`?etape=N`).
- [ ] Les mentions « fictif » et « dépend du projet » ont leur équivalent anglais ; textes d'interface dans `en.json`.
- [ ] Les textes équivalents des graphiques pour les lecteurs d'écran sont en anglais.
- [ ] `documents.json` : version anglaise déclarée, carte d'accueil en anglais. Aperçu anglais.
- [ ] Vérifié à 375 px et à 1440 px, clair et sombre : aucun débordement. Captures de référence anglaises ajoutées.

Journal
- 2026-12-01 · po · story créée ; sans maquette propre, peut passer en « Validée » sur accord de Walid (règle Q7 du lot 5)
- 2026-12-01 · ux-ui · mise en page de référence : [maquettes/demarrer-recette.html](maquettes/demarrer-recette.html), écran 1 ; textes anglais dans la section 2 de `contenus/demarrer-tests.md` (dont les libellés de la bascule « Week 6 · Projection to week 8 »). Libellés des tuiles déduits par la maquette (« Tendance inquiétante », repère de sortie) à traduire s'ils sont retenus. Statut inchangé (Q8).

### US-099 · Carte des interfaces en anglais
- Statut : À affiner
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (traduction ; mise en page de US-093 et US-094)
- Dépend de : US-093, US-094, US-089
- Sert : B-012, B-001

En tant que visiteur anglophone, je veux la carte des interfaces en anglais afin de préparer une revue d'intégration avec une équipe internationale.

Critères d'acceptation
- [ ] La page existe en anglais (`-en.html`), construite comme le français, textes du dossier du sujet 5.
- [ ] Les mentions « à vérifier » (PI/PO après 2030, numéro d'article à 40 caractères) ont leur équivalent anglais ; textes d'interface dans `en.json`.
- [ ] Les liens vers l'hypercare et le glossaire ouvrent les versions anglaises.
- [ ] `documents.json` : version anglaise déclarée, carte d'accueil en anglais. Aperçu anglais.
- [ ] Vérifié à 375 px et à 1440 px, clair et sombre : aucun débordement. Captures de référence anglaises ajoutées.

Journal
- 2026-12-01 · po · story créée ; sans maquette propre, peut passer en « Validée » sur accord de Walid (règle Q7 du lot 5)
- 2026-12-01 · ux-ui · mise en page de référence : [maquettes/demarrer-recette.html](maquettes/demarrer-recette.html), écran 2 ; textes anglais dans la section 2 de `contenus/demarrer-interfaces.md`. Le dossier anglais vise `demarrer-cutover-en.html` : viser `demarrer-bascule-en.html`. Statut inchangé (Q8).

### US-100 · Autorisations en anglais
- Statut : À affiner
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (traduction ; mise en page de US-095 et US-096)
- Dépend de : US-095, US-096, US-089
- Sert : B-012, B-001

En tant que visiteur anglophone, je veux le schéma « From user to screen » en anglais afin de suivre une revue des rôles avec une équipe internationale.

Critères d'acceptation
- [ ] La page existe en anglais (`-en.html`), construite comme le français, textes du dossier du sujet 9.
- [ ] Les liens vers « Organizational structure », « ECC and S/4HANA at a glance » (rangée 3) et la frise de bascule ouvrent les pages anglaises (noms exacts des pages anglaises).
- [ ] Les mentions « à vérifier » (Access Control, successeur, Identity Management) ont leur équivalent anglais ; textes d'interface dans `en.json`.
- [ ] `documents.json` : version anglaise déclarée, carte d'accueil en anglais. Aperçu anglais.
- [ ] Vérifié à 375 px et à 1440 px, clair et sombre : aucun débordement. Captures de référence anglaises ajoutées.

Journal
- 2026-12-01 · po · story créée ; sans maquette propre, peut passer en « Validée » sur accord de Walid (règle Q7 du lot 5)
- 2026-12-01 · ux-ui · mise en page de référence : [maquettes/demarrer-recette.html](maquettes/demarrer-recette.html), écran 3 ; textes anglais dans la section 2 de `contenus/demarrer-autorisations.md`. Même écart qu'en français : le lien « rangée 3 » demande un paramètre absent de `ecc.js`. Statut inchangé (Q8).

### Questions du lot 8 (tranchées par Walid le 01/12/2026)

Réponses de Walid, avec la validation de la maquette du sous-lot 8a ([`maquettes/demarrer-bascule.html`](maquettes/demarrer-bascule.html)), toutes recommandations retenues :
- Q1 · Oui : B-012 inscrit dans `besoins.md`, importance « vital ».
- Q2 · Deux sous-lots, 8a puis 8b.
- Q3 · Variante A : nouvelle section « Démarrer sans casse » après « Les scénarios de mise en œuvre » (clé `demarrer`), sans pastille « Nouveau ».
- Q4 · Une seule ligne de temps de bascule en trois segments (jours, heures du week-end, semaines d'hypercare), variante A. Elle va de J-28 à J+28 (dossier), pas de J-15 à J+30.
- Q5 · Liste imprimable des données ouvertes, sans case à cocher.
- Q6 · « Gel », « rôle », « interface » et les autres mots courants restent hors des liens automatiques.
- Q7 · Publication par sous-lot, français et anglais ensemble.
- Q8 · Oui : US-079, US-087, US-088 validées avec la maquette du sous-lot 8a. Pour le sous-lot 8b (US-089, US-098 à US-100), même règle avec la maquette de 8b.
- Q9 · Composant commun des tuiles hypercare / recette, porté par l'hypercare (US-085) et repris par la recette (US-090).
- Questions de la maquette : Q-A (migration en six cartes, flèche de retour, ligne des cycles, sans le gabarit des flux), Q-B (quatre pages), Q-C (axe variante A), Q-D (bascule hors de `frise.js`, US-080 réécrite), Q-E (accueil variante A), Q-F (liste imprimable), Q-G (les dossiers font foi là où ils diffèrent des stories) : recommandations retenues. Q-H (statut des tuiles « Interfaces en erreur » et « OTD ») : posée à l'expert SAP par la session principale ; ouverte.

Texte des questions, pour mémoire :

- Q1 · Besoin B-012 (texte proposé dans la note du lot) : l'inscrire dans `besoins.md`, et avec quelle importance ? Option recommandée : oui, « vital » (l'expert classe interfaces et autorisations « indispensables »).
- Q2 · Découpage. Option recommandée : deux sous-lots publiés l'un après l'autre, 8a (migration, bascule, hypercare) puis 8b (recette, interfaces, autorisations). Autre option : l'ordre de l'expert (bascule, recette, interfaces, autorisations, puis migration) en un seul lot.
- Q3 · Place sur l'accueil (avec l'ux-ui). Option A, recommandée : une nouvelle section « Démarrer sans casse », après « Scénarios de mise en œuvre » (ces pages détaillent les étapes de bascule et de tests des frises). Option B : répartir (migration dans « Les données de l'entreprise », frise de bascule dans « Scénarios de mise en œuvre », le reste dans une nouvelle section). Option C : nouvelle section, mais la migration reste dans « Les données de l'entreprise ».
- Q4 · Frise de bascule. Option recommandée : une seule frise de J-15 à J+30, axe non proportionnel (créneaux libellés, zoom sur le week-end), dit en une ligne sous l'axe. Autre option : deux frises, « les deux semaines avant » et « le week-end heure par heure ».
- Q5 · Liste à cocher des données ouvertes (US-082). Option recommandée : une liste simple, imprimable, sans case interactive (rien n'est mémorisé sans compte, B-004). Autre option : des cases cochables, non mémorisées.
- Q6 · Liens automatiques du glossaire : les nouveaux termes qui sont aussi des mots courants (« rôle », « interface », « gel »…) restent hors des liens automatiques, comme au lot 7 (Q3). À confirmer.
- Q7 · Publication. Option recommandée : par sous-lot, français et anglais ensemble (après US-088, puis après US-100). Autre option : tout le lot en une fois.
- Q8 · Statuts. US-079, US-087, US-088, US-089, US-098 à US-100 n'ont pas de maquette propre : peuvent-elles passer en « Validée » avec la maquette de leur sous-lot, comme au lot 7 ?
- Q9 · Composant commun des tableaux de bord. Le PO propose que l'hypercare (US-085) et la recette (US-090) partagent un même composant. Si Walid préfère sortir la recette en premier (B-006), US-090 porte le composant et US-085 le réutilise.

## Lot 9 · Mises en situation

Treize cas de comité difficiles, issus des jeux de rôle C_ACT (`contenus/jeux-de-role-act.md`). Sert le besoin B-013 (persona-pm).

Sources du lot :
- proposition ux-ui [maquettes/jeux-de-role-proposition.md](maquettes/jeux-de-role-proposition.md) : section d'accueil après « Démarrer sans casse », une page `schemas/mises-en-situation.html`, clé `mes`, type `prat`, 13 cartes, filtre par phase, popup avec « Voir la réponse modèle », `?cas=N`, gabarit du schéma 3 (`ecc.js`, `ecc.css`) ;
- avis de l'expert SAP [contenus/avis-expert-jeux-de-role.md](contenus/avis-expert-jeux-de-role.md) ;
- texte réécrit par l'expert SAP dans `contenus/mises-en-situation.md` (en cours le 21/12/2026). Ce dossier fait foi pour le contenu ; les pages le reprennent sans réécriture.

Décisions de Walid du 21/12/2026 : nom de section « Mises en situation » ; Ternova à la place de Méca-Sud ; une filiale de distribution de Calvane à la place de Distrimed (cas 12) ; aucune entreprise réelle (Airbus, Safran retirés).

Hors lot : le suivi des cas déjà travaillés (rejoint B-004, sans compte) ; les quatre schémas du document source (adoption × transition, leviers DVM, qui forme qui, options d'extension) ; les cinq cas manquants proposés par l'expert (données de l'entrepôt, WM vers EWM, EDI d'un grand client, autorisations au go-live, recette à 95 %).

### Bloc A · Socle

### US-101 · Glossaire : termes des mises en situation et correction de « Classic Extensibility », FR et EN
- Statut : À tester
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non (données)
- Dépend de : `contenus/mises-en-situation.md` (expert SAP)
- Sert : B-013, B-001

En tant que chef de projet débutant en SAP, je veux trouver dans le glossaire les mots des mises en situation (Retrofit, plan de release…) afin de comprendre la réponse modèle sans quitter la popup.

Critères d'acceptation
- [ ] `glossaire.json` reçoit les six termes de la partie 4 de l'avis de l'expert : Retrofit, Paysage de maintenance, Conversion à arrêt réduit, Plan de release, ERP à deux niveaux, Facturation électronique (réforme française). Textes de l'expert.
- [ ] Chaque terme a un nom complet, une catégorie, une définition et un « Pour le DP ».
- [ ] Pour chaque terme signalé absent par persona-pm dans B-013 (BPO, Business Data Owner, Executive Board, Guided Answers, Knowledge Base, Ask an Expert Peer, Custom Fields and Logic, CBC, les trois scénarios d'upgrade, System Conversion, New Implementation, Selective Data Transition), l'expert tranche : terme créé, ou cas réécrit avec le nom déjà présent au glossaire (Process owner, Data owner, Central Business Configuration, SDT, Brownfield, Greenfield…). La liste des choix est notée au journal.
- [ ] Tous les termes mis en gras dans `contenus/mises-en-situation.md` existent au glossaire.
- [ ] « Classic Extensibility » est corrigé selon l'expert : « Disponible en on-premise et en cloud privé, pas en cloud public. » La mention « N'existe pas en cloud » disparaît. Même correction dans `glossaire.en.json`.
- [ ] `glossaire.en.json` reçoit les mêmes termes, reliés par `termeFr`, avec `nomFr` si le nom diffère.
- [ ] Un nouveau terme qui est aussi un mot courant reste hors des liens automatiques (liste `EXCLUS`), comme au lot 8 (Q6).
- [ ] Chaque nouveau terme est trouvé par sa recherche, en français et en anglais (« retro » trouve Retrofit).
- [ ] Le compteur de l'accueil affiche le nouveau total ; `CLAUDE.md` donne le bon nombre.
- [ ] `node outils/verifier.mjs` passe sans erreur.

Journal
- 2026-12-21 · po · story créée depuis la partie 4 de l'avis de l'expert et la liste de persona-pm (B-013)
- 2026-12-21 · Walid · validée (maquette et recommandations Q-A à Q-C)
- 2026-12-21 · session principale · livrée, non publiée : glossaire : 11 termes FR et EN (Retrofit, Paysage de maintenance, Conversion à arrêt réduit, Plan de release, ERP à deux niveaux, Facturation électronique, Executive Board, Guided Answers, FUE, New Implementation, System Conversion), 377 au total ; Classic Extensibility corrigé, Key User Extensibility et Tricentis complétés, « BPO, Business Process Owner » dans Process owner ; arbitrages de l'expert (dossier, section 4.1) : BPO → Process owner, Business Data Owner → Data owner, Knowledge Base et Custom Fields and Logic sans terme, Ask an Expert Peer → Canaux d’expert SAP, CBC déjà dans Central Business Configuration.
- 2026-12-21 · persona-pm · testée : prêt avec réserves. Termes en gras présents ; restent sans lien RISE, Cloud ALM, Steering Committee, pluriels ; C_ACT et TN10 non expliqués ; nom complet « In-app » de Classic Extensibility à faire relire. [Rapport](rapports/2026-12-21-lot-9-mises-en-situation.md)

### US-102 · Contrôle des mises en situation dans `verifier.mjs`
- Statut : À tester
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : non (outillage)
- Dépend de : US-103 (format du JSON de la page)
- Sert : B-013

En tant que Walid, je veux que le contrôle automatique refuse un cas incomplet ou un nom interdit afin de publier sans relire les treize cas à la main à chaque retouche.

Critères d'acceptation
- [ ] `verifier.mjs` lit le JSON des pages `mises-en-situation.html` et `-en.html`.
- [ ] Il refuse un cas sans numéro, titre, interlocuteur, phase, cas, questions, réponse modèle ou « À retenir ».
- [ ] Il refuse une phase hors de la liste Discover, Prepare, Explore, Realize, Deploy, Run.
- [ ] Il refuse deux cas avec le même numéro, et des numéros qui ne vont pas de 1 à 13 sans trou.
- [ ] Il refuse un lien de « Pour aller plus loin » vers un fichier absent du site.
- [ ] Il refuse un terme en gras absent du glossaire (glossaire anglais pour la page anglaise), comme pour les autres schémas.
- [ ] Il refuse les noms et renvois retirés par Walid : Airbus, Safran, Méca-Sud, Distrimed, « chapitre 7 », « p. 50 ». La liste est en tête de `verifier.mjs`, avec une ligne qui dit pourquoi.
- [ ] La page anglaise a les mêmes numéros de cas et les mêmes phases que la française.
- [ ] Chaque erreur cite le fichier et le numéro du cas.

Journal
- 2026-12-21 · po · story créée
- 2026-12-21 · Walid · validée (maquette et recommandations Q-A à Q-C)
- 2026-12-21 · session principale · livrée, non publiée : section 4 octies de `verifier.mjs` : champs, phases, numéros 1 à 13, statuts de « À retenir », liens de « Pour aller plus loin », renvois, liens `?cas=N` des autres pages et accès de l'accueil, page anglaise alignée ; liste INTERDITS_MES en tête. Essai à rebours fait (Airbus, phase inconnue, numéro en double, document absent, lien vers un cas absent : tous refusés).
- 2026-12-21 · persona-pm · non testé (outillage), voir le rapport du lot [rapports/2026-12-21-lot-9-mises-en-situation.md](rapports/2026-12-21-lot-9-mises-en-situation.md)

### Bloc B · Français

### US-103 · Page « Mises en situation » : 13 cartes et filtre par phase
- Statut : À tester
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : oui
- Dépend de : `contenus/mises-en-situation.md` (expert SAP), US-101
- Sert : B-013

En tant que chef de projet qui prépare un comité, je veux voir les treize cas sur une seule page et filtrer par phase afin de trouver en quelques secondes celui qui ressemble à ma situation.

Critères d'acceptation
- [ ] La page `schemas/mises-en-situation.html` existe, avec l'en-tête commun, le fil d'Ariane, le sélecteur FR / EN et le glossaire.
- [ ] Le contenu est en JSON dans la page, repris de `contenus/mises-en-situation.md` sans réécriture.
- [ ] Treize cartes. Chacune montre : numéro, interlocuteur en étiquette IBM Plex Mono (DSI, sponsor, DAF, achats, métier, site, exploitation, DG…), titre court, phase, contexte en une ligne.
- [ ] Les cartes suivent l'ordre des phases (Discover à Run), puis le numéro.
- [ ] Un seul filtre, par phase, en pastilles : « Toutes », Discover, Prepare, Explore, Realize, Deploy, Run. Une phase sans cas n'a pas de pastille. Le filtre annonce le nombre de cas affichés aux lecteurs d'écran.
- [ ] Clic, Entrée ou Espace sur une carte ouvre sa popup (US-104).
- [ ] Les entreprises sont Ternova et une filiale de distribution de Calvane, marquées « (fictif) ». Aucune entreprise réelle. Les chiffres des cas portent la mention « fictif » (700 euros par jour, +12 %, 98 %, 600 objets…).
- [ ] Une ligne d'introduction dit que les cas sont construits, pas vécus, et qu'ils servent en comité, en entretien et aussi pour l'examen C_ACT.
- [ ] Le gabarit du schéma 3 (`shared/ecc.js`, `ecc.css`) est repris : aucun nouveau composant visuel, aucune nouvelle couleur hors `theme.css`.
- [ ] Sur téléphone (375 px), les pastilles passent à la ligne, les cartes s'empilent, aucun défilement horizontal. Cibles d'au moins 40 px. Contraste AA en clair et en sombre.

Journal
- 2026-12-21 · po · story créée depuis la proposition ux-ui (section 2) et B-013
- 2026-12-21 · ux-ui · maquette [maquettes/mises-en-situation.html](maquettes/mises-en-situation.html), écrans 2 et 5 : cartes groupées par phase (phases sans couleur), filtre en pastilles avec compte annoncé, gabarit du schéma 3. Statut « Maquette prête ».
- 2026-12-21 · Walid · validée (maquette et recommandations Q-A à Q-C)
- 2026-12-21 · session principale · livrée, non publiée : page `schemas/mises-en-situation.html` (data-schema « mes » dans `shared/ecc.js`, styles dans `ecc.css`), 13 cartes par phase, filtre par phase avec compte annoncé ; JSON tiré de `contenus/mises-en-situation.md` sans réécriture.
- 2026-12-21 · persona-pm · testée : prêt avec réserves. Manquent une légende des statuts de « À retenir » et une phrase sur l'ordre des numéros ; contexte des cartes trop répétitif (« Ternova · RISE · conversion »). [Rapport](rapports/2026-12-21-lot-9-mises-en-situation.md)

### US-104 · Popup d'un cas : la réponse modèle masquée jusqu'au clic
- Statut : À tester
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : oui
- Dépend de : US-103
- Sert : B-013

En tant que chef de projet qui s'entraîne, je veux lire la situation et les questions, réfléchir, puis seulement ouvrir la réponse modèle afin de comparer ma réponse à la bonne posture.

Critères d'acceptation
- [ ] La popup affiche, dans l'ordre : le cas (3 à 4 lignes) ; les questions de l'interlocuteur, numérotées, en citation ; l'invite « Prenez une minute. Que répondez-vous ? » ; le bouton « Voir la réponse modèle ».
- [ ] La réponse n'est pas visible à l'ouverture, ni lue par un lecteur d'écran. Le bouton fait au moins 40 px et porte `aria-expanded`.
- [ ] Au clic, la réponse s'affiche en deux ou trois temps titrés, selon le dossier (par exemple : ce que je reconnais, ma position, ce que je propose). Le focus va au titre de la réponse.
- [ ] Sous la réponse : l'encadré « À retenir » (la règle SAP en une ou deux lignes).
- [ ] Après la réponse modèle : les lignes « Qui décide » et « Ce que je ne promets jamais en séance » du dossier (Q4 du lot 9 : elles remplacent la ligne « En comité »).
- [ ] Ce qui ne sert qu'à l'examen est à part, dans une ligne « Pour l'examen ». Aucun renvoi au livre ACT100 par page ou par chapitre.
- [ ] Les mentions « exemple de terrain, pas un chiffre SAP » et « à vérifier » du dossier restent visibles, telles quelles.
- [ ] Précédent / Suivant parcourent les cas du filtre actif. La réponse se referme à chaque changement de cas.
- [ ] Échap ferme la popup ; le focus revient à la carte. Sur téléphone, la popup s'ouvre en panneau du bas, comme le schéma 3.
- [ ] Liens automatiques du glossaire dans tous les textes de la popup (`SAP_GL_LIER`, popup marquée `data-gl-popup`) ; un terme ouvre sa définition dans la popup.
- [ ] Pas de zone de saisie de réponse (Q2 du lot 9, recommandation ux-ui, à confirmer par Walid).

Journal
- 2026-12-21 · po · story créée depuis la proposition ux-ui (section 2, popup) et B-013 (réponse découpée, « À retenir », « Pour l'examen », décisions du comité)
- 2026-12-21 · ux-ui · maquette [maquettes/mises-en-situation.html](maquettes/mises-en-situation.html), écrans 3 et 5 : cas 2 en deux états (réponse masquée, réponse ouverte), trois temps numérotés, « Qui décide », « Ce que je ne promets jamais en séance », statuts de « À retenir » en toutes lettres, « Pour l'examen C_ACT » à part ; panneau du bas sur téléphone. Q-C pour Walid. Statut « Maquette prête ».
- 2026-12-21 · Walid · validée (maquette et recommandations Q-A à Q-C)
- 2026-12-21 · session principale · livrée, non publiée : popup : le cas, les questions, l'invite, « Voir la réponse modèle » (`aria-expanded`, réponse `hidden`, focus sur son titre), trois temps, « Qui décide », « Ce que je ne promets jamais en séance », « À retenir » avec statuts, « Pour l'examen C_ACT » ; refermée à chaque changement de cas ; panneau du bas à 375 px.
- 2026-12-21 · persona-pm · testée : prêt avec réserves. Critère « À retenir en une ou deux lignes » non rempli (4 à 9 lignes) ; « Ma position » des cas 1, 8, 9 et « Ce que je propose » du cas 12 trop longs sur téléphone. « Qui décide » et « jamais en séance » : très bien. [Rapport](rapports/2026-12-21-lot-9-mises-en-situation.md)

### US-105 · Ouvrir un cas par son adresse et renvoyer vers le portail
- Statut : À tester
- Priorité : haute (proposée)
- Taille : S
- Maquette nécessaire : oui
- Dépend de : US-104
- Sert : B-013

En tant que chef de projet, je veux, depuis un cas, ouvrir la page du portail qui explique le sujet afin de passer de la posture à la compréhension.

Critères d'acceptation
- [ ] `schemas/mises-en-situation.html?cas=7` ouvre la page avec la popup du cas 7. Un numéro absent ouvre la page sans popup, sans erreur.
- [ ] L'adresse suit le cas ouvert (Précédent / Suivant mettent à jour `?cas=`), pour pouvoir copier le lien d'un cas.
- [ ] Chaque popup a un bloc « Pour aller plus loin » de 1 à 3 liens vers le portail, pris dans le dossier. Au moins : cas 1 et 12 vers « ECC et S/4HANA en un coup d'œil » ; cas 2 vers la recette (frise ou page du sous-lot 8b si elle est publiée) ; cas 7 vers l'hypercare ; cas 9 vers la bascule ; cas 10 vers la migration et les données ouvertes ; cas 8 vers le schéma des rôles ; les cas de phase vers la frise brownfield (Ternova).
- [ ] Un lien vers une étape de frise ou de page ouvre la bonne étape quand la page accepte `?etape=`.
- [ ] Un lien vers le livre ACT100 ouvre le lecteur sur le document `act`, sans numéro de page.
- [ ] Le cas 9 renvoie au cas 1 (même sujet du chemin de transition), comme le recommande l'expert.

Journal
- 2026-12-21 · po · story créée
- 2026-12-21 · ux-ui · maquette [maquettes/mises-en-situation.html](maquettes/mises-en-situation.html), écran 3 : « Pour aller plus loin » du cas 2 (brownfield, bascule ; « Tests » quand le 8b sera publié), adresse `?cas=N` suivie à chaque cas. Statut « Maquette prête ».
- 2026-12-21 · Walid · validée (maquette et recommandations Q-A à Q-C)
- 2026-12-21 · session principale · livrée, non publiée : `?cas=N` ouvre le cas, l'adresse suit Précédent / Suivant et se nettoie à la fermeture ; « Pour aller plus loin » visible avant la réponse (Q-C), liens par clé de `documents.json` ; cas 9 → cas 1. `tst` à poser quand le 8b sera publié.
- 2026-12-21 · persona-pm · testée : prêt avec réserves. Aucun lien ne vise une étape (`?etape=`) : la frise brownfield s'ouvre en haut, je cherche seul la phase. [Rapport](rapports/2026-12-21-lot-9-mises-en-situation.md)

### US-106 · Depuis les pages du portail, un lien « Mise en situation » vers le cas
- Statut : À tester
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : oui
- Dépend de : US-105
- Sert : B-013

En tant que chef de projet qui lit la bascule ou l'hypercare, je veux un lien vers le cas de comité qui porte sur ce sujet afin de m'exercer juste après avoir compris.

Critères d'acceptation
- [ ] Les pages françaises citées dans « Pour aller plus loin » (US-105) portent un lien « Mise en situation » vers le cas correspondant (`?cas=N`) : au moins hypercare (cas 7), bascule (cas 9), migration et données ouvertes (cas 10), ECC et S/4HANA en un coup d'œil (cas 1).
- [ ] La place du lien est la même sur toutes ces pages (fixée par la maquette).
- [ ] Le lien est un texte, pas une nouvelle couleur ni un nouveau composant.
- [ ] Les pages anglaises ne portent le lien qu'après la publication de US-108 (version anglaise des cas).
- [ ] `verifier.mjs` refuse un lien vers un numéro de cas absent.

Journal
- 2026-12-21 · po · story créée depuis B-013 (« et inversement, depuis ces pages »)
- 2026-12-21 · ux-ui · maquette [maquettes/mises-en-situation.html](maquettes/mises-en-situation.html), écran 4 : exemple sur le tableau de bord d'hypercare (cas 7), variante A sous l'introduction, variante B en premier lien de « Pour aller plus loin » (recommandée). Q-B pour Walid. Statut « Maquette prête ».
- 2026-12-21 · Walid · validée (maquette et recommandations Q-A à Q-C)
- 2026-12-21 · session principale · livrée, non publiée : lien « Mise en situation » en tête de « Pour aller plus loin » (Q-B, variante B) : hypercare (7), bascule (9, 2), migration (10), données ouvertes (10), ECC et S/4HANA en un coup d'œil (1, 12, 13), entrepôt (3). Non posé : schéma des rôles (page fournie, sans bloc « Pour aller plus loin ») et frise brownfield (pas de bloc non plus).
- 2026-12-21 · persona-pm · testée : prêt avec réserves. Six pages OK, place identique. Manque le lien retour sur la frise brownfield et le schéma des rôles, là où je lis le plus : à prévoir en story à part. [Rapport](rapports/2026-12-21-lot-9-mises-en-situation.md)

### US-107 · Accueil : section « Mises en situation »
- Statut : À tester
- Priorité : haute (proposée)
- Taille : M
- Maquette nécessaire : oui
- Dépend de : US-103, US-105
- Sert : B-013

En tant que visiteur de l'accueil, je veux une section « Mises en situation » visible après « Démarrer sans casse » afin de savoir que le portail entraîne aussi à tenir un comité.

Critères d'acceptation
- [ ] `documents.json` déclare la page : clé `mes`, type `prat`, titre, description, `fichier`, `langue` `fr`.
- [ ] Une nouvelle section, après « Démarrer sans casse » et avant « Certification SAP Activate ». L'accueil passe à dix sections : bloc dans `index.html`, libellés dans `fr.json`, ancre dans `ANCRES` de `shared/entete.js`, clé de section dans `accueil`.
- [ ] Titre « Mises en situation ». Sous-titre repris de la maquette (proposition ux-ui : « Treize cas de terrain. L'interlocuteur vous pousse dans vos retranchements. Vous répondez, puis vous comparez. » ; persona-pm : « Ce que vous répondez quand on vous met la pression »). Le mot « terrain » ne doit pas laisser croire à des cas vécus.
- [ ] Une grande carte vers la page, plus trois accès directs à des cas (`?cas=N`). Les trois cas sont fixés par Walid (Q3 du lot 9).
- [ ] Une ligne dit que les cas servent aussi pour l'examen C_ACT (recommandation de l'expert).
- [ ] Aperçu `apercus/mes.jpg`, fait comme les autres schémas (Chrome headless 1080 × 673, thème clair, réduit à 720 de large).
- [ ] Sur téléphone, la section suit la mise en page compacte des autres sections, sans défilement horizontal.
- [ ] `CLAUDE.md` à jour : structure (page, section, clé), liste des sections de l'accueil.

Journal
- 2026-12-21 · po · story créée depuis la proposition ux-ui (section 1)
- 2026-12-21 · ux-ui · maquette [maquettes/mises-en-situation.html](maquettes/mises-en-situation.html), écran 1 : grande carte couchée vers la page et trois accès directs (cas 2, 9, 8) en lignes, ligne sur l'examen C_ACT, sans pastille « Nouveau » ; carte compacte sur téléphone. Sous-titre du dossier proposé (Q-A pour Walid). Statut « Maquette prête ».
- 2026-12-21 · Walid · validée (maquette et recommandations Q-A à Q-C)
- 2026-12-21 · session principale · livrée, non publiée : section d'accueil après « Démarrer sans casse » (clé `mes`, type `prat`, sous-titre Q-A), carte vers la page et accès directs 2, 9, 8 (champ `acces`), ligne sur l'examen, aperçu `apercus/mes.jpg` ; ancre `mes` dans `ANCRES` ; le fil d'Ariane ne répète plus le titre d'une page qui porte le nom de sa section ; CLAUDE.md à jour.
- 2026-12-21 · persona-pm · testée : prêt. Accès directs 2, 9, 8 : les bons. Détails : « Ils servent aussi » sans antécédent, « C_ACT » non expliqué. [Rapport](rapports/2026-12-21-lot-9-mises-en-situation.md)

### Bloc C · Anglais

### US-108 · Mises en situation en anglais
- Statut : À tester
- Priorité : moyenne (proposée)
- Taille : M
- Maquette nécessaire : non (traduction ; mise en page de US-103 à US-105, US-107)
- Dépend de : US-103, US-104, US-105, US-107, US-101 ; traduction de l'expert SAP ; Q1 du lot 9
- Sert : B-013, B-001

En tant que visiteur anglophone, je veux les treize cas en anglais afin de m'entraîner avant un comité ou un entretien en anglais.

Critères d'acceptation
- [ ] La page `schemas/mises-en-situation-en.html` existe, construite comme la française (lien `rel=alternate`, `data-langue-fixe`), textes de la traduction de l'expert.
- [ ] Mêmes numéros de cas et mêmes phases qu'en français ; `?cas=N` ouvre le même cas.
- [ ] Les liens de « Pour aller plus loin » ouvrent les pages anglaises (et le livre ACT100 anglais).
- [ ] Les mentions « fictif », « exemple de terrain, pas un chiffre SAP » et « à vérifier » ont leur équivalent anglais.
- [ ] Textes d'interface (bouton « See the model answer », invite, « Key takeaway », « For the exam », filtre) dans `en.json`.
- [ ] `documents.json` : `mesEN`, `versionEn` sur `mes`, titre et description `en`. Section d'accueil et ses trois accès en anglais. Aperçu `apercus/mes.en.jpg`.
- [ ] Liens « Mise en situation » des pages anglaises posés (suite de US-106).
- [ ] Vérifié à 375 px et à 1440 px, clair et sombre : aucun débordement.

Journal
- 2026-12-21 · po · story créée ; sans maquette propre, peut passer en « Validée » sur accord de Walid (règle Q7 du lot 5)
- 2026-12-23 · session principale · traduite et livrée sur demande de Walid, avec la page anglaise de « SAP Activate en schémas » ; relue par l'expert SAP (`rapports/2026-12-23-relecture-en-mises-en-situation.md`), corrections appliquées en FR et EN. Titre : « Practice cases ». Aperçu : `apercus/mesEN.jpg`. Publiée sur accord de Walid. Suite : test par `persona-pm`

### Questions du lot 9 (tranchées par Walid le 2026-12-21)

- Maquette · **Validée par Walid le 2026-12-21** avec les trois recommandations de l'ux-ui : Q-A sous-titre « Ce que vous répondez quand on vous met la pression. » ; Q-B lien « Mise en situation » en premier lien de « Pour aller plus loin » ; Q-C « Pour aller plus loin » visible avant la réponse.

- Q1 · **Tranchée par Walid le 2026-12-21 :** le français d'abord, l'anglais dans un second temps (US-108 suit US-107).
- Q2 · **Tranchée par Walid le 2026-12-21 :** pas de zone de saisie ; l'invite « Prenez une minute » suffit.
- Q3 · **Tranchée par Walid le 2026-12-21 :** accès directs aux cas 2 (UAT), 9 (Big Bang ou vagues) et 8 (nouveau DG).
- Q4 · **Tranchée par Walid le 2026-12-21 :** pas de ligne « En comité ». Les lignes « Qui décide » et « Ce que je ne promets jamais en séance », écrites par l'expert, la remplacent ; le critère de US-104 est ajusté en ce sens.
- Q5 · **Tranchée par Walid le 2026-12-21 :** pas de repère ambre ; mention « (fictif) » seulement.
- Q6 · **Tranchée par Walid le 2026-12-21 :** pas de pastille « Nouveau ».

## Journal du backlog

- 2026-11-24 · po · 18 stories créées (US-001 à US-018) depuis la demande de Walid « version anglaise du portail ». Lot 1 (US-001 à US-008) sans maquette ; lot 2 avec maquette pour US-009, US-010, US-012, US-013. Statut « À affiner » en attente des questions Q1 à Q8 et de l'inscription du besoin B-001 dans `besoins.md`. Suite : Walid répond aux questions et fixe les priorités ; le lot 1 peut démarrer par US-001 dès l'accord de Walid (pas de maquette).
- 2026-11-24 · session principale · Q5 tranchée par Walid : « SAP Program Director's Portal » et « For the Program Director ». Critère de US-010 mis à jour. Restent Q1 à Q4 et Q6 à Q8.
- 2026-11-24 · session principale · Walid retient les options recommandées pour Q1 à Q4 et Q6 à Q8 (Q5 déjà tranchée). Besoin B-001 inscrit dans `besoins.md`. Statuts inchangés (« À affiner ») : restent l'accord de Walid sur les stories et les priorités. Suite : lot 1 sans maquette, US-001 passe en « Validée » dès l'accord de Walid.
- 2026-11-24 · session principale · US-001 à US-008 passées en « Validée » sur accord de Walid. US-001 livrée, en « Prête à publier ». Suite : US-002 (fichier de libellés).
- 2026-11-24 · session principale · US-002 livrée, en « Prête à publier ». Suite : US-003 (manifeste des documents).
- 2026-11-24 · session principale · US-003 livrée, en « Prête à publier ». Suite : US-004 (glossaire en JSON).
- 2026-11-24 · session principale · US-004 livrée, en « Prête à publier ». Suite : US-005 (gabarit de frise, greenfield).
- 2026-11-24 · session principale · US-005 livrée, en « Prête à publier ». Suite : US-006 (brownfield et bluefield sur le gabarit).
- 2026-11-24 · session principale · US-006 livrée, en « Prête à publier ». Suite : US-007 (roll-out sur le gabarit).
- 2026-11-24 · session principale · US-007 livrée, en « Prête à publier ». Les quatre frises partagent le gabarit. Suite : US-008 (contrôle automatique des fichiers de données).
- 2026-11-24 · session principale · US-008 livrée, en « Prête à publier ». Lot 1 terminé (US-001 à US-008), aucun changement visible. Suite : Walid valide la publication (push) ; lot 2 : US-009 passe en « Prête pour maquette » sur accord de Walid.
- 2026-11-24 · session principale · US-001 à US-008 repassées de « Prête à publier » à « À tester » à la demande de Walid : le test persona-pm avait été sauté à tort (le lot change la façon d'ouvrir le site et de mettre à jour les données). Suite : persona-pm en mode test sur le lot 1.
- 2026-11-24 · session principale · Rapport persona-pm du lot 1 (« Prêt avec réserves ») examiné avec Walid. Réserves écartées : Walid ne modifie pas les fichiers lui-même dans GitHub, il passe par Claude, qui lance `node outils/verifier.mjs` avant chaque envoi ; le seul geste direct prévu (remplacer un PDF du même nom) ne touche aucun JSON. Le double-clic en local ne concerne pas le site en ligne. Points 7 et 8 (noms de champs des frises) à revoir avec la décision sur le rangement de l'anglais, au début du lot 2. Suite : publication du lot 1 sur accord de Walid.
- 2026-11-24 · session principale · Lot 1 publié (US-001 à US-008 en « Fait »). Suite : lot 2, décision sur le rangement de l'anglais, puis maquette ux-ui de US-009.
- 2026-11-24 · session principale · Walid a fourni les traductions anglaises du glossaire et des quatre frises (artefacts claude.ai), contrôlées et notées aux journaux de US-011 et US-014 à US-017. Ces stories deviennent de l'intégration, pas de la traduction. Existent aussi en anglais : ACT100 et ACT200 (livres de révision), à prendre en compte dans US-012.
- 2026-11-24 · session principale · Lot 2 démarré. Décision technique (session principale) : un fichier par langue, même structure que le français : `shared/libelles/en.json`, `glossaire.en.json`, `frises/<nom>.en.json` ; texte absent en anglais = texte français affiché. `documents.json` reçoit par document sa langue et la clé de sa version dans l'autre langue (US-012). Rappel du mode de travail : Walid ne modifie pas les fichiers lui-même, il passe par Claude. US-009, US-010, US-012, US-013 en « Prête pour maquette » (une maquette commune) ; US-011, US-014 à US-017 en « Validée ». US-018 reste « À affiner » (après US-012 et US-017). Ouvert : couleur de l'étiquette « Parade » (verte dans le roll-out, rouge ailleurs).
- 2026-11-24 · Walid · maquette du lot 2 validée avec ses 10 recommandations (sélecteur FR | EN sur chaque page, en haut à droite ; dans le lecteur à droite de Download ; « In French » à côté du type ; Frise → Timeline ; « Other resources » ; Study guide, Review sheet ; repère FR dans le glossaire ; bandeau du lecteur dans le flux). US-009, US-010, US-012, US-013 en « Validée ». Critère de US-012 corrigé (3 documents restent en français). Suite : développement de US-009 après le renouvellement de la limite d'usage.
- 2026-11-24 · session principale · Version anglaise branchée : US-009, US-010, US-011, US-013, US-014 à US-017 en « À tester ». US-012 attend les PDF anglais d'ACT100 et ACT200. Nouvelles captures de référence en français (le sélecteur décale chaque page d'environ 20 pixels) et en anglais (`reference-en`). Suite : export ACT100 / ACT200, puis test persona-pm et relecture de Walid (accueil, frise greenfield, 15 termes).
- 2026-11-24 · session principale · US-012 en « À tester » : ACT100 et ACT200 anglais ajoutés. Toutes les stories du lot 2 sauf US-018 sont « À tester ». Ouvert : orthographe britannique des deux livres ACT en anglais.
- 2026-11-24 · session principale · Walid garde l'orthographe britannique des livres ACT100 et ACT200 anglais (option 2 : différence de style, pas d'erreur). US-018 livrée. Tout le lot 2 est « À tester ». Suite : test persona-pm, relecture de Walid, publication.
- 2026-11-24 · session principale · Rapport persona-pm du lot 2 (« Prêt avec réserves », rapports/2026-11-24-lot-2-version-anglaise.md) traité : 1-2) glossaire anglais : le nom français sort du nom complet vers un champ `nomFr`, affiché avec le repère FR comme dans la maquette (40 termes, dont Cutover → FR Bascule, AMS → FR TMA) ; 3, 6) livres ACT anglais nommés « Revision book » comme leur couverture, avec « (EN) » et une description française côté français ; 4) « Fix » devient « Mitigation » dans les popups et le glossaire ; 5) « alert thresholds » ; 7) bandeau du lecteur : « No English version yet. » quand aucune version anglaise n'existe ; détails : « PD » remplacé par « program director », accueil « how AI helps ». Non retenus : titre « migration » du greenfield et intro qui cite le glossaire « à droite » (identiques en français) ; libellés serrés du roll-out (identiques en français). Captures de référence FR et EN refaites. Reste : relectures de Walid (accueil, frise greenfield, 15 termes), puis publication.
- 2026-11-24 · Walid · relectures validées et publication accordée (« ok je valide »). Lot 2 publié : US-009 à US-018 en « Fait ». Le portail existe en français et en anglais.
- 2026-11-24 · session principale · Demande directe de Walid : ACT100 et ACT200 sortent du parcours conseillé vers une section « SAP Activate Certification » de l'accueil (après le parcours, avec sous-titre, en français et en anglais ; en anglais, elle ouvre les versions anglaises). Le parcours garde 3 cartes. Pas de maquette : changement décrit précisément par Walid. Non publié.
- 2026-11-24 · Walid · titre français corrigé en « Certification SAP Activate » ; publication accordée (« Oui, publie »).
- 2026-11-24 · session principale · Correction du décalage de cache après publication (demande de Walid, « Oui, corrige ») : JSON toujours revalidés (`cache: 'no-cache'`), scripts et style versionnés (`?v=`) par `outils/version.mjs`, contrôlé par `verifier.mjs` ; procédure de publication ajoutée à CLAUDE.md. Aucun changement à l'écran (captures FR et EN identiques). Non publié.
- 2026-11-24 · Walid · correction du cache publiée (« Oui, publie »).
- 2026-11-24 · session principale · Demande directe de Walid : schéma des rôles d'un programme SAP (fichiers HTML fournis, FR et EN) ajouté au parcours conseillé avant la fiche de révision, dans `schemas/` avec retour au portail, sélecteur (qui bascule vers l'autre fichier) et glossaire ; contrôlé : aucun nom client, exemple de la vanne déjà public. Revision Sheet anglaise exportée de l'artefact de Walid (10 pages, aucun nom client) et reliée à la fiche (`versionEn`) : en anglais, seuls la simulation d'entretien et le script de narration restent « In French ». Nouveau type de document « schema » (Schéma / Diagram). Non publié.
- 2026-11-24 · Walid · en français, la section « Versions anglaises et supports annexes » devient « Supports annexes » (simulation d'entretien, script de narration) ; les versions anglaises restent accessibles par le sélecteur EN. Non publié.
- 2026-11-24 · Walid · publication accordée (« Oui, publie ») : schéma des rôles, Revision Sheet anglaise, section « Supports annexes ».
- 2026-11-24 · ux-ui · Demande de Walid (audit, identité, nom) : audit dans `rapports/2026-11-24-audit-ux-ui.md`, maquette dans [`maquettes/identite-portail.html`](maquettes/identite-portail.html) (nom proposé « Jalon », logotype en losange, palette, accueil, frise, lecteur, glossaire, schéma des rôles, bureau et téléphone). 14 choix à trancher par Walid en fin de maquette. Aucune story créée : à faire par le po après les choix de Walid ; les correctifs d'accessibilité peuvent former un lot à part.
- 2026-11-24 · Walid · audit UX/UI (rapports/2026-11-24-audit-ux-ui.md) et maquette d'identité (maquettes/identite-portail.html) validés, les 14 recommandations retenues (« Oui, toutes ») : nom « Jalon » (vérification INPI / EUIPO avant diffusion large), signature « Piloter un programme SAP » / « Running SAP programs », logotype A (losange ambre sur une ligne de temps), accent A (sarcelle + bleu nuit de marque, ambre réservé au jalon), IBM Plex Sans seule, correctifs d'accessibilité en premier et en lot séparé, en-tête commun, accueil refondu (bandeau, 4 colonnes), accueil téléphone compact, frise téléphone A (glisser avec indice), filtres du glossaire A, lecteur téléphone (boutons en bas, libellé PDF), schéma des rôles harmonisé, socle (couleurs partagées, polices IBM Plex hébergées, favicon, Open Graph, mention de marque SAP). Suite : le PO découpe le lot 3.
- 2026-11-24 · po · Lot 3 « Identité Jalon et confort de visite » écrit : 19 stories (US-019 à US-037), toutes en « Validée » sur la décision de Walid du 2026-11-24 (maquette d'identité et 14 choix), sans nouvelle maquette. Bloc A accessibilité US-019 à US-023 (sans dépendance, livrables tout de suite) ; bloc B socle US-024 à US-027 ; bloc C identité US-028 à US-031 ; bloc D écrans US-032 à US-037. US-026 (favicon, partage) attend le nom et le logotype : elle se développe après US-029. Besoin B-002 proposé dans la note du lot, à inscrire dans `besoins.md`. Questions ouvertes Q9 (retouches de la frise sur bureau, hors des 14 choix), Q10 (balayage dans le lecteur), Q11 (échelle de tailles sur les frises, le lecteur et le glossaire). Suite : session principale, US-019.
- 2026-11-24 · Walid · Q9 à Q11 du lot 3 : recommandations du PO retenues (« Oui, démarre ») : US-038 retouches de la frise bureau après US-030 ; pas de balayage dans le lecteur ; story de finition des tailles et rayons en fin de lot.
- 2026-11-24 · session principale · Bloc accessibilité livré : US-019 à US-023 en « À tester ». Non publié.
- 2026-11-24 · Walid · bloc accessibilité (US-019 à US-023) publié (« Oui, publie et enchaîne »).
- 2026-11-24 · Walid · décisions après lecture des règles de marque SAP : (1) signature gardée avec « SAP » (« Piloter un programme SAP »), en connaissance du risque (les règles SAP interdisent la marque dans un slogan) ; (2) symbole ® à la première mention sur l'accueil et phrase d'attribution en pied de page, PDF inchangés ; (3) adresse du site inchangée pour l'instant (dépôt `portail-elearning-sap`) ; (4) polices IBM Plex téléchargées depuis le paquet officiel IBM (npm, via jsDelivr) pour US-025.
- 2026-11-24 · session principale · Bloc socle livré : US-024, US-025, US-027 en « À tester ». Non publié. Suite : bloc identité (US-028 nom Jalon).
- 2026-11-24 · Walid · bloc socle (US-024, US-025, US-027) publié (« Oui, publie et enchaîne »).
- 2026-11-24 · session principale · Bloc identité livré : US-026, US-028 à US-031 en « À tester ». Non publié. Ouvert : conversion du mot « Jalon » en tracés (outil à installer, accord de Walid).
- 2026-11-24 · session principale · Bloc écrans livré : US-032 à US-037 en « À tester ». Non publié, comme le bloc identité. Restent à écrire par le PO : US-038 (retouches de la frise bureau, Q9) et la story de finition des tailles et rayons (Q11).
- 2026-11-24 · Walid · blocs identité (US-026, US-028 à US-031) et écrans (US-032 à US-037) publiés (« Oui, publie »).
- 2026-11-24 · Walid · script de narration retiré du site (« il sert à rien ») : manifeste, accueil, PDF et aperçu ; sous-titre des supports annexes adapté. Récupérable dans l'historique git.
- 2026-11-24 · Walid · cartes de frise de l'accueil : le nom seul de l'entreprise (« Nordval (fictif) ») ne disait pas qu'il s'agit d'un exemple ; remplacé par une ligne « Exemple : Calvane (fictif), fabricant de pompes » sous la description, tirée du JSON de chaque frise ; pas de durée, à la demande de Walid. Non publié.
- 2026-11-24 · session principale · Suite du rapport persona-pm du lot 3 (rapports/2026-11-24-lot-3-identite-jalon.md), sur accord de Walid : « Frises » renommées « Scénarios de mise en œuvre » / « Implementation scenarios » (choix d'expert SAP demandé par Walid) ; mot « Jalon » visible sur téléphone et dans le lecteur ; vignettes sans lignes grises ; bouton « Glossaire » en icône sur téléphone ; « (fictif) » dans les popups et entreprises fictives nommées en pied d'accueil ; « Pour le directeur de programme » ; ® sur la signature de l'en-tête ; étiquette « Pratique » en gris ardoise ; CLAUDE.md à jour ; schéma des rôles ajouté aux captures (48 par langue) ; image de partage refaite. Pas d'« À propos » pour l'instant (Walid). Non publié.
- 2026-11-24 · po · Bloc E « Finitions » écrit, après US-037 : US-038 retouches de la frise sur bureau (M, écran 5 de la maquette, Q9) et US-039 échelle de tailles et rayons sur les frises, le lecteur et le glossaire (S, Q11), en « Validée » sur la décision de Walid (Q9 / Q11). B-002 couvert par US-019 à US-039. Questions ouvertes : Q12 (ambre de l'exemple fil rouge contre la règle de CLAUDE.md), Q13 (valeurs à plus de 1 px de l'échelle), Q14 (croix de popup à 40 px, couleur de « Parade »). Suite : Walid tranche Q12 avant les critères d'encadré de US-038 ; US-039 se développe après US-038.
- 2026-11-24 · Walid · Q12 à Q14 : recommandations du PO retenues (« ok j'accepte ») : ambre réservé au jalon et au repère fil rouge (CLAUDE.md corrigé) ; valeurs à plus de 1 px alignées sur la maquette (titres 32 et 24 px, rayons 6 et 10 px) ; croix de fermeture des popups portée à 40 px dans US-038. « Parade » est déjà verte partout (décision antérieure), rien à faire.
- 2026-11-24 · session principale · US-038 et US-039 livrées, en « À tester ». Non publiées, avec les corrections du test du lot 3.
- 2026-11-24 · Walid · publication accordée (« Oui, publie ») : corrections du test du lot 3 (scénarios de mise en œuvre, Jalon sur téléphone, fictif, détails) et US-038, US-039.
- 2026-11-24 · Walid · remarques directes : bouton « Chercher un terme » retiré du bandeau (le glossaire est déjà ouvert par défaut) ; croix de fermeture (40 px, « Fermer le document ») ajoutée à droite de la barre du lecteur : retour à la page précédente du site, sinon à la section d'origine de l'accueil. Non publié.
- 2026-11-24 · Walid · lot 3 clos (« Oui, les deux ») : US-019 à US-039 en « Fait », réserves des tests acceptées (libellés devant le go-live avec halo, libellés à gauche de quatre barres). Publication du bouton retiré et de la croix du lecteur.
- 2026-11-26 · ux-ui · Lot 4, B-003 et B-004 (demande de Walid : où et comment intégrer, questions qui changent) : maquette [`maquettes/lot4-comite-entrainement.html`](maquettes/lot4-comite-entrainement.html). Recommandé : section « Se préparer » sous le bandeau de l'accueil (A), alternative trois boutons dans le bandeau (B) ; liens depuis les popups d'étape et le glossaire filtré ; pages « Préparer un comité » (5 essentielles, « 5 autres », « Tout voir ») et « S'entraîner » (départ, question, correction, fin de série, boîtes de Leitner). Six choix à trancher par Walid en fin de maquette (Q1 à Q6). Aucune story encore : à écrire par le po après les choix de Walid.
- 2026-11-26 · po · Lot 4 « Se préparer : questions de comité » écrit pour B-003, sur les recommandations de la maquette : 9 stories (US-040 à US-048). Contenu sans maquette, en « À affiner » : US-040 format, contrôle et banque Explore (M), US-041 Discover, Prepare, Realize (M), US-042 Deploy, Run, roll-out (M), US-048 banques en anglais (M). Écrans en « Maquette prête » : US-043 page « Préparer un comité » (L), US-044 bloc « Pour aller plus loin » (M), US-045 section d'accueil « Se préparer » (M), US-046 lien depuis les popups (S), US-047 interface en anglais (S). « S'entraîner » (B-004) non développé, sa place est prévue. Questions Q1 à Q9 du lot 4 à trancher par Walid. Suite : Walid valide la maquette et tranche les questions ; l'agent `expert-sap` peut rédiger la banque Explore (US-040) dès l'accord de Walid.
- 2026-11-26 · expert-sap · Dossier contenus/ecc-vs-s4hana.md livré pour B-007 (ce qui change entre ECC et S/4HANA) : 3 schémas proposés (1. bascule ECC → S/4HANA sur les flux P2P et O2C existants ; 2. entrepôt : LE-WM en compatibilité, Stock Room Management, EWM embarqué, EWM décentralisé ; 3. disparaît / remplacé / obligatoire), contenu FR et EN, faits datés sourcés, 12 termes de glossaire. Écarts signalés : deck mig (transition option jusqu'en 2035 depuis le 13/10/2026 ; compatibility packs hors cloud arrêtés le 31/05/2026) et terme LE-WM du glossaire. Suite : Walid choisit les schémas, puis PO.
- 2026-11-26 · expert-sap · contenus/ecc-vs-s4hana.md complété d'un schéma 0 « ECC et S/4HANA en un coup d'œil » (B-007), placé en tête, schémas 1 à 3 inchangés : deux colonnes reliées par six dimensions (base de données, modèle de données, interface, analytique, extension, déploiement et rythme de mise à jour) et un bandeau « Passer de l'un à l'autre » (échéances, greenfield / brownfield / bluefield vers les scénarios). Contenu FR et EN, faits sourcés (3 points à vérifier), 6 termes de glossaire à ajouter (SAP GUI, BW, Analytique embarquée, EhP, Feature Pack Stack, Suite on HANA). Suite : Walid valide le schéma 0, puis ux-ui (maquette) et PO.
- 2026-11-26 · ux-ui · B-007, maquette cliquable des quatre schémas ECC / S/4HANA : [`maquettes/ecc-s4hana.html`](maquettes/ecc-s4hana.html). Schéma 0 en page à part (bureau et téléphone, popup à quatre rubriques, bandeau vers les scénarios) ; schéma 1 dans le gabarit des flux (bascule « Le flux / ECC → S/4HANA », pastilles d'impact, bloc avant « Ce que surveille le DP », P2P complet et O2C) ; schéma 2 (trois questions qui estompent les options, matrice, ligne de temps 2025 à 2031) ; schéma 3 (trois colonnes, effort, « Préalable », filtres, popup en variante A bascule ou B côte à côte). Accueil : section dédiée « De ECC à S/4HANA » après le parcours conseillé (A, recommandée) ou place de l'expert (B). Maquette prête ; six questions pour Walid (Q1 à Q6 en fin de maquette). Aucune story encore : à écrire par le po après les choix de Walid.
- 2026-11-26 · expert-sap · Relecture SAP de [`maquettes/ecc-s4hana.html`](maquettes/ecc-s4hana.html) : validée avec corrections faites dans la maquette et le dossier. Corrigé : réception et facture d'achat présentées à tort comme écrites « en FI puis en CO » (pas d'écriture CO sur une entrée en stock) ; codes de transaction « quatre caractères ou plus » (faux) ; SAP ASE ajouté aux bases ECC ; bandeau « 2031 à 2035 » ramené à « 2031 à 2033 (2035) » ; « Préalable » des cartes 11 (HANA) et 12 (Universal Journal) précisé ; texte S/4HANA de la carte 13. Règles du schéma 2 jugées justes (écrites dans le dossier, nuance ajoutée sur C). Avis : Q3 Faible / Moyen / Fort avec fourchettes, oui ; Q4 variante B, oui ; Q6 une seule carte Business Partner recommandée. Suite : Walid voit la maquette.
- 2026-11-26 · po · Lot 5 « De ECC à S/4HANA » écrit pour B-007, avec les décisions de Walid du 26/11/2026 (« ok vasy avec les recommandations », Q1 à Q6) : 10 stories (US-049 à US-058). En « Validée » sur la maquette validée par Walid : US-049 schéma 0 et popup commune (L), US-051 schéma 1 dans P2P et O2C (M), US-052 schéma 2 entrepôt (M), US-053 schéma 3, une seule carte Business Partner (M), US-054 section d'accueil (M). En « À affiner » : US-050 six termes FR et EN (S), US-055 à US-057 versions anglaises (M, S, M), US-058 deck « Migration » à mettre à jour par Walid (S). Ordre proposé : US-050, US-049, US-051, US-052, US-053, US-054, puis US-055 à US-057. Questions Q7 à Q9 du lot 5 pour Walid. B-007 : « Couvert par » rempli.
- 2026-11-27 · Walid · « Je veux déployer la comparaison ECC S4 » : développement du lot 5 en français lancé ; Q7 oui (US-050, US-055 à US-057 en « Validée ») ; Q9 : publier le schéma 0 sans attendre la mise à jour du deck `mig`.
- 2026-11-27 · session principale · Lot 5 français livré : US-049 à US-054 en « À tester ». Pages `schemas/ecc-s4hana.html`, `ecc-entrepot.html`, `ecc-changements.html` ; popup commune `shared/ecc.js` / `ecc.css` ; bascule « ECC → S/4HANA » dans `shared/flux.js` ; section d'accueil ; un terme en gras ouvre le glossaire (`data-gl-terme`), contrôlé par `verifier.mjs` ; captures de référence ajoutées (`ecc-*`, `flux-*-s4`). Non publié. Suite : accord de Walid pour publier, puis persona-pm en mode test.
- 2026-11-30 · Walid · publication accordée (« Publie sur main ») : lot 5 français (US-049 à US-054). Suite : persona-pm en mode test.
- 2026-11-30 · persona-pm · test du lot 5 français (US-049 à US-054) : « Prêt avec réserves », aucun bloquant, 10 points importants (niveaux d'impact et d'effort discordants entre flux et schéma 3, entrepôt « Fort » d'office dans les flux, légende qui compte les fourchettes en haut, « préalable » d'O2C 1 inexpliqué et absent des pastilles du dessin, renvois « schéma 2 / 3 » invisibles, popup fermée par un clic glossaire, « à vérifier » du dossier non affichés, deck `mig` contradictoire, rangées du schéma 0 sans indice de clic). B-007 couvert en partie. Rapport : [rapports/2026-11-30-lot-5-ecc-s4hana.md](rapports/2026-11-30-lot-5-ecc-s4hana.md). Suite : Walid trie les points avec la session principale.
- 2026-11-30 · Walid · demande d'un schéma SAP Activate brownfield (6 phases, gates, livrables) abandonnée : le scénario brownfield existant (Ternova) le couvre déjà.
- 2026-11-30 · session principale · Bloc anglais du lot 5 livré : US-055 à US-057 en « À tester » (`schemas/ecc-*-en.html`, vue ECC → S/4HANA de P2P et O2C en anglais, libellés `ecc` dans en.json, documents s0EN, s2EN, s3EN). `verifier.mjs` contrôle aussi les termes des pages anglaises. Non publié.
- 2026-11-30 · Walid · publication accordée (« publie la version anglaise ») : US-055 à US-057. Suite : revue point par point du rapport persona-pm.
- 2026-11-30 · expert SAP · relecture et retouche du schéma 1 (point « étapes Fort d'office ») : P2P 3 et O2C 4 passent à « moyen à fort, selon l'entrepôt » ; « En S/4HANA » et « Pour le DP » distinguent Stock Room Management et EWM, FR et EN, dans [contenus/ecc-vs-s4hana.md](contenus/ecc-vs-s4hana.md) (sections 1.1 à 1.4, journal en tête). Site non touché. Suite : la session principale reporte les champs dans `flux-p2p`, `flux-o2c` et leurs pages anglaises.
- 2026-11-30 · session principale · Rapport persona-pm, point 1 (décision de Walid, texte relu par l'expert SAP) : P2P étape 3 et O2C étape 4 passent de « Fort » à « Moyen à fort, selon l'entrepôt », textes « En S/4HANA » et « Pour le DP » repris du dossier, FR et EN. La légende de la vue ECC → S/4HANA compte désormais chaque niveau tel qu'affiché (une fourchette n'est plus rangée à son niveau haut). Non publié.
- 2026-11-30 · expert SAP · relecture et retouche du point 2 du rapport (faits « à vérifier » affichés comme certains) dans [contenus/ecc-vs-s4hana.md](contenus/ecc-vs-s4hana.md) : schéma 0 rangée 3 « En S/4HANA » (cloud public : navigateur, Fiori et SAP GUI pour HTML pour certaines transactions), schéma 2 option A « En S/4HANA » (réserve note 2269324), FR et EN ; section 4 : EhP 8, rythme et accès du cloud public vérifiés le 30/11/2026 ; journal en tête. Site non touché. Suite : la session principale reporte les champs dans `ecc-s4hana`, `ecc-entrepot` et leurs pages anglaises.
- 2026-11-30 · session principale · Rapport persona-pm, point 2 (décision de Walid, texte relu par l'expert SAP) : schéma 0 rangée 3, accès en cloud public nuancé (navigateur : Fiori, et SAP GUI pour HTML pour certaines transactions) ; schéma 2 option A, classement de LE-WM « à confirmer dans la note 2269324 » (Walid n'a pas de compte S-user) ; terme SAP GUI du glossaire complété ; FR et EN. EhP 8 et rythme du cloud public vérifiés (dossier, section 4). Non publié.
- 2026-11-30 · session principale · Rapport persona-pm, point 3 (décision de Walid) : phrase qui distingue impact d'une étape et effort d'un changement, dans la légende de la vue ECC → S/4HANA et en pied du schéma 3, FR et EN ; aucun niveau changé. Non publié.
- 2026-11-30 · session principale · Rapport persona-pm, point 4 (décision de Walid) : renvois « schéma 2 / 3 », « rangée 2 / 5 » remplacés par le nom de la page ou de la ligne dans les pages FR et EN (le dossier garde sa numérotation de travail) ; schéma 0 : « Détail → » visible sur bureau et ligne « Cliquez sur une ligne pour le détail. ». Non publié.
- 2026-11-30 · expert SAP · Rapport persona-pm, point 5 (décision de Walid) : cinq termes de glossaire FR et EN (DP / Program director, NAST, BRF+, FSCM, SCM EWM), lignes JSON prêtes à coller dans [contenus/ecc-vs-s4hana.md](contenus/ecc-vs-s4hana.md), section 5, sous-section du 30/11/2026, avec sources ; ligne de temps du schéma 2 reformulée en clair (LE-TRA, CS, PP-PI), FR et EN, section 2. Fin de SCM EWM 9.5 toujours « à vérifier » (PAM). Site et glossaire non touchés. Suite : la session principale reporte les termes et la ligne de temps.
- 2026-11-30 · session principale · Rapport persona-pm, point 5 de la revue avec Walid (point 11 du rapport : jargon absent du glossaire) : DP, NAST, BRF+, FSCM, SCM EWM ajoutés en FR et EN, textes de l'expert SAP (glossaire à 319) ; ligne de temps du schéma 2 : LE-TRA, CS et PP-PI écrits en clair ; étiquettes ECC / S/4HANA du schéma 0 dans les libellés. Non publié.
- 2026-11-30 · session principale · Rapport persona-pm, point 6 de la revue (décision de Walid) : champ s4.prealable ; pastilles du dessin et légende « Fort · préalable », note « Préalable : à faire dans ECC, avant la conversion. » dans le détail ; FR et EN. Non publié.
- 2026-11-30 · session principale · Revue du rapport persona-pm, points 7 et 9 (décision de Walid) : dans une popup, un terme du glossaire affiche sa définition dans la popup, avec « Ouvrir dans le glossaire » ; schéma 0, phrase sous le lien du deck « Migration » (« Le deck date d'avant cette page : pour les échéances, cette page fait foi. »), à retirer avec US-058 ; FR et EN. Non publié.
- 2026-11-30 · session principale · Revue du rapport persona-pm, points mineurs (décision de Walid, « Ok part sur l'ensemble du tableau ») : jauge d'effort en pointillés pour une fourchette ; échéance 2031-2033 reformulée ; phrase « Sans réponse, la question reste ouverte » ; popup d'une option écartée avec sa raison, titre « Option A » ; liens des termes du glossaire corrigés (PAM, Output management, LE-WM, EWM embarqué / décentralisé, Material Ledger, Universal Journal) et définition d'EWM relue par l'expert SAP ; O2C dans « Pour aller plus loin » du schéma 0 ; étiquette « SD · FI/CO » ; bloc ECC → S/4HANA en tête du détail dans cette vue ; exemple O2C « un client industriel » ; FR et EN. Gardés tels quels : « Pour le DP » (point 12), téléphone (point 19). Non publié.
- 2026-11-30 · Walid · publication accordée (« ok publie ») : corrections de la revue du rapport persona-pm (points 1 à 9 et points mineurs), FR et EN.
- 2026-11-30 · expert SAP · B-007, partie restante (décision de Walid du 30/11/2026) : dossier [contenus/entrepot-ewm.md](contenus/entrepot-ewm.md). Deux flux dans le gabarit existant, « Réception et rangement » et « Préparation et expédition », 6 étapes chacun, avec vue ECC → S/4HANA (LE-WM / Stock Room Management / EWM), FR et EN, faits sourcés, 9 termes de glossaire FR et EN prêts à coller (3 obligatoires avant de poser les pages), 7 questions pour Walid. Évolution de gabarit proposée : unité séparée pour le tableau (vannes). Site et glossaire non touchés. Suite : réponses de Walid, puis `po`.
- 2026-11-30 · Walid · B-007, flux interne de l'entrepôt : recommandations retenues (« ok on part là dessus ») : deux flux (Réception et rangement, Préparation et expédition) dans le gabarit des flux, avec la vue ECC → S/4HANA ; tableau en vannes ; placés après P2P et après O2C dans « Principaux flux logistiques » ; liens depuis P2P (étape 3) et O2C (étapes 3 et 4) ; inventaire en fin de réception ; écart de 2 vannes gardé ; points « à vérifier » affichés. Suite : maquette ux-ui.
- 2026-11-30 · ux-ui · B-007, flux interne de l'entrepôt : maquette prête, [maquettes/entrepot-ewm.html](maquettes/entrepot-ewm.html). Les deux flux rendus en entier et cliquables (bureau, téléphone 375 px clair et sombre, vue ECC → S/4HANA), tableau « Ce que voit l'entrepôt » en vannes (`ui.unitBoard`), bandeau « Voir le détail dans l'entrepôt » dans P2P 3 et O2C 3 et 4 (deux vues), accueil à 6 cartes. Ajouts au gabarit : `zoom`, `zoomDe`, `acctNote`. 4 questions pour Walid (couleur A / B, place du lien A / B, ordre de l'accueil A / B, marques du zoom). Site non touché. Suite : validation de Walid, puis `po`.
- 2026-11-30 · Walid · maquette [maquettes/entrepot-ewm.html](maquettes/entrepot-ewm.html) validée avec ses 4 recommandations (« oui ok je valide ») : couleur du flux détaillé, bandeau sous « Ce qui se passe » dans les deux vues, ordre P2P, Réception, PtP, O2C, Expédition, R2R, trois marques du zoom et `acctNote`. Versions anglaises dans le même lot. (Inscrit par le po.)
- 2026-11-30 · po · Lot 6 « L'entrepôt pas à pas » écrit pour B-007 (flux interne de l'entrepôt), depuis [contenus/entrepot-ewm.md](contenus/entrepot-ewm.md) et la maquette validée : 9 stories, toutes en « Validée » (maquette validée ; glossaire et traductions selon la règle Q7 du lot 5). Socle : US-059 glossaire, 9 termes et Handling Unit corrigée, FR et EN (S) ; US-060 gabarit, `unitBoard`, `acctNote`, `zoomDe` (M). Français : US-061 Réception et rangement (M), US-062 Préparation et expédition (M), US-063 bandeau depuis P2P et O2C (S), US-064 accueil (M). Anglais : US-065 (M), US-066 (M), US-067 bandeaux, marques et accueil (S). Questions Q1 à Q4 du lot 6 pour Walid. B-007 : « Couvert par » complété. Suite : session principale, US-059.
- 2026-11-30 · session principale · Lot 6 livré : US-059 à US-067 en « À tester ». Pages `schemas/flux-reception.html`, `flux-expedition.html` et `-en.html` ; gabarit des flux : `unitBoard`, `acctNote`, `zoomDe`, `zoom` ; glossaire à 328 (9 termes, Handling Unit corrigée) ; bandeaux depuis P2P et O2C ; accueil : 4 flux · 2 zooms, étiquette « Zoom entrepôt » ; aperçus inb, outb, inbEN, outbEN. Q1 à Q4 du lot 6 : libellés anglais proposés par la session principale, publication FR et EN ensemble, pas de pastille « Nouveau », trois affirmations « connaissance d'intégrateur » laissées telles quelles (à trancher par Walid). Non publié.
- 2026-11-30 · session principale · Lot 6 : les trois affirmations « connaissance d'intégrateur » vérifiées sur sources publiques (inventaire WM par emplacement, HU optionnelles dans ECC, chargement suivi par EWM et non par WM) ; dossier mis à jour, section 4.
- 2026-11-30 · Walid · publication accordée (« ok publie ») : lot 6, US-059 à US-067, FR et EN.
- 2026-11-30 · persona-pm · test du lot 6 (US-059 à US-067) : « Prêt avec réserves », aucun bloquant, 7 points importants (ordre contrôle / rangement contraire à P2P étape 3 ; deux liens « entrepôt » aux noms voisins ; `ecc-entrepot` sans lien vers les zooms ; captures de référence des nouvelles pages et anglaises introuvables ; ligne « Détaille » qui ne suit pas la bascule ; compteur « 4 flux · 2 zooms » et sous-titre différents des critères, sans décision notée ; relecture Q1 non tracée), 9 mineurs. Chiffres de l'exemple et niveaux d'impact cohérents. B-007 couvert pour l'essentiel. Rapport : [rapports/2026-11-30-lot-6-entrepot.md](rapports/2026-11-30-lot-6-entrepot.md). Suite : Walid trie les points avec la session principale.
- 2026-11-30 · expert SAP · Rapport du lot 6, points 1, 10 et 12 (décision de Walid : corriger) : textes dans [contenus/entrepot-ewm.md](contenus/entrepot-ewm.md), section 7. P2P étape 3 alignée sur le zoom (vérification au quai, zone de contrôle, rangement après la décision qualité) : `what`, `sap`, `ex`, FR et EN ; phrase sur le plancher « moyen » à ajouter à `s4.dp` de P2P 3 et O2C 4, FR et EN ; 3 termes de glossaire FR et EN (Lot de contrôle, Décision d'emploi, Document article ; glossaire à 331). Zoom de réception inchangé. Site et glossaires non touchés. Suite : la session principale reporte les champs.
- 2026-11-30 · Walid · revue du rapport persona-pm du lot 6 : ensemble du tableau accepté ; compteur « 4 flux · 2 zooms » et sous-titre de l'accueil validés (au lieu de « 6 flux ») ; libellé anglais du bandeau « See the warehouse detail ».
- 2026-11-30 · session principale · Revue du lot 6 appliquée, FR et EN : P2P étape 3 alignée sur le zoom (contrôle avant rangement, texte de l'expert SAP) ; phrase sur le plancher « moyen » dans P2P 3 et O2C 4 ; trois termes (Lot de contrôle, Décision d'emploi, Document article, glossaire à 331) ; SAP TM relié ; MATDOC cite inb et outb ; lien « Choisir la cible d'entrepôt » partout ; page L'entrepôt renvoie aux deux zooms ; « Détaille » suit la vue ; O2C étape 4 ouvre le zoom au prélèvement (`?etape=`) ; note d'écriture en premier ; stock de départ simplifié ; Wave (agile) distingué ; intro de la réception annonce l'inventaire ; US-063 alignée sur le format livré ; captures de référence FR et EN des zooms, de P2P, d'O2C et de l'accueil. Non publié.
- 2026-11-30 · Walid · publication accordée (« ok publie sur main ») : corrections de la revue du lot 6, FR et EN.
- 2026-11-30 · Walid · remarque : des termes du glossaire ne sont pas cliquables (exemple : « Dans SAP » de Réception et rangement). Session principale : liens automatiques vers le glossaire dans tous les textes des flux (6 flux et 2 zooms, FR et EN), les popups des quatre frises et les popups ECC / S/4HANA ; première apparition par bloc ; mots courants exclus. Vérifié à 375 et 1440 px, sans débordement. Non publié.
- 2026-11-30 · Walid · publication accordée (« ok publie sur main ») : liens automatiques vers le glossaire.
- 2026-11-30 · Walid · recherche du glossaire limitée au nom du terme (« ERP » ne doit pas trouver Enterprise ni ECC). Session principale : le texte cherché doit commencer le terme ou l'un de ses mots ; nom français pris en compte en anglais ; définitions et noms complets exclus. Non publié.
- 2026-11-30 · Walid · publication accordée (« publie ») : recherche du glossaire sur le nom du terme.
- 2026-11-30 · po · US-068 « Flux logistiques : le détail d'une étape en popup » écrite pour B-007 (demande de Walid du 30/11/2026, maquette [maquettes/flux-detail-popup.html](maquettes/flux-detail-popup.html), variante A). Numéro repris de zéro : l'US-059 d'une session précédente n'existe plus, ce numéro sert au lot 6. Développée sur la version à jour du dépôt ; l'accord « Oui, publie » donné sur la première version, non envoyée, est à redemander. Restent ouverts : captures de référence, contraste, glossaire épinglé à 1440 px, frises au clavier. Suite : Walid décide de publier, avec ou sans ces quatre contrôles.
- 2026-12-01 · po · US-069 « Accueil : section « Zoom sur l'entrepôt » » écrite pour B-007 (demande de Walid du 30/11/2026, maquette [maquettes/accueil-sections.html](maquettes/accueil-sections.html), variante A choisie par Walid le 01/12/2026). Statut « Validée » inscrit par le po sur ce choix. Inb et outb quittent `flux` pour une section `zoom` ; revient sur le compteur « 4 flux · 2 zooms » de US-064. Q1 ouverte : libellés anglais (pastilles, compteur, introduction). B-007 : « Couvert par » complété. Suite : session principale, développement.
- 2026-12-01 · session principale · US-069 publiée sur main avec l'accord de Walid, avec la fin des contrôles de US-068. Restent : relecture des libellés anglais (Q1) et surtitre des pages de zoom (« Principaux flux logistiques · Zoom entrepôt »).
- 2026-12-01 · expert SAP · inventaire des sujets manquants livré : [contenus/manques-portail.md](contenus/manques-portail.md). 23 sujets classés (10 indispensables, 7 utiles, 6 accessoires), faits datés lus le 01/12/2026 (section 5), 30 termes à ajouter au glossaire (section 6), ordre en trois lots et 4 questions pour Walid (section 7). Site non touché. Suite : Walid choisit les sujets ; l'expert SAP écrit ensuite un dossier par sujet (FR et EN).
- 2026-12-01 · po · Lot 7 « Données » écrit sur le choix de Walid du 01/12/2026 (sujets 10, 1 et 2 de [contenus/manques-portail.md](contenus/manques-portail.md)) : 9 stories (US-070 à US-078). Socle : US-070 glossaire, 14 termes FR et EN (S, « À affiner », sans maquette). Français, en « Prête pour maquette » : US-071 page « Les trois familles de données » (M), US-072 schéma de la structure organisationnelle (L), US-073 fiche article et ses vues (L), US-074 autres données de base et ce qui change en S/4HANA (M), US-075 place sur l'accueil (M, ouverte : Q2). Anglais, « À affiner », sans maquette propre : US-076 (S), US-077 (M), US-078 (M). Aucun besoin existant ne convient : B-011 proposé dans la note du lot, à inscrire dans `besoins.md` après accord de Walid (Q1). Contenu attendu des dossiers `contenus/donnees-*.md` de l'expert SAP, en cours. Questions Q1 à Q6 du lot 7 pour Walid. Suite : ux-ui fait la maquette commune (`maquettes/donnees.html` proposé), Walid la valide et tranche les questions.
- 2026-12-01 · ux-ui · maquette commune du lot 7 prête : [maquettes/donnees.html](maquettes/donnees.html), quatre écrans (familles, structure, données de base, accueil A / B), grand écran et téléphone 375 px, textes des trois dossiers `contenus/donnees-*.md` sans réécriture. Popup et styles repris d'`ecc.js` / `ecc.css`. US-071 à US-075 en « Maquette prête ». Questions Q-A à Q-E ajoutées sous celles du lot. Suite : validation de Walid.
- 2026-12-01 · session principale · Lot 7 : Walid choisit la variante A de l'accueil (nouvelle section « Les données de l'entreprise », entre « De ECC à S/4HANA » et les flux), Q2 / Q-A tranchées. Autres questions du lot et validation de la maquette en attente.
- 2026-12-01 · session principale · B-011 inscrit dans besoins.md, importance « vital » (Walid). Les stories citent désormais B-011.
- 2026-12-01 · session principale · Lot 7 : Walid valide la maquette (maquettes/donnees.html) et les recommandations : couleurs des familles (--c1 charpente, --c5 fiches, --c2 documents, --c0 pointillé paramétrage) ; ordre des rubriques du dossier (Ternova avant « Pour le DP ») ; deux textes manquants demandés à l'expert SAP ; Société, Division, Magasin, Gamme, Paramétrage hors liens automatiques ; publication FR et EN ensemble après US-078 ; gouvernance des données hors lot ; US-070, US-076 à US-078 validées avec la maquette. Pas de pastille « Nouveau » sur la section (Q-E). US-070 à US-078 passent en « Validée ».
- 2026-12-01 · expert-sap · contenus/donnees-organisation.md complété : champ s4Intro (introduction de « Ce qui change en S/4HANA ») et rollout.exemple (Nordval, site de Porto, codes fictifs), FR et EN. Q-D tranchée.
- 2026-12-01 · session principale · Lot 7 développé (US-070 à US-078) : 27 termes ajoutés au glossaire, FR et EN (et non 14 : les pages mettent en gras tous les termes définis par l'expert), 358 termes ; trois pages schemas/donnees-*.html et leurs versions -en.html (shared/donnees.js, donnees.css) ; section d'accueil « Les données de l'entreprise » entre « De ECC à S/4HANA » et les flux, sans pastille « Nouveau » ; aperçus faits. verifier.mjs sans erreur ; pages testées au navigateur (popups, vues, test qui échoue, liens), 375 px sans défilement horizontal. En attente de l'accord de Walid pour publier.
- 2026-12-01 · session principale · Lot 7 (US-070 à US-078) publié sur main avec l'accord de Walid.
- 2026-12-01 · po · Lot 8 « Démarrer sans casse » créé : 22 stories (US-079 à US-100), sujets 3, 4, 6, 5 et 9 de [contenus/manques-portail.md](contenus/manques-portail.md), FR et EN. Deux sous-lots proposés : 8a (migration, bascule, hypercare, US-079 à US-088) puis 8b (recette, interfaces, autorisations, US-089 à US-100). Stories d'écran en « Prête pour maquette » (maquettes proposées : `maquettes/demarrer-bascule.html`, `maquettes/demarrer-recette.html`) ; glossaire et anglais en « À affiner ». Nouveau besoin B-012 proposé (interfaces, autorisations), à inscrire par la session principale après accord de Walid. « Couvert par » mis à jour pour B-003, B-005, B-006 et B-011. Contenu attendu des dossiers `contenus/demarrer-*.md` de l'expert SAP. Questions Q1 à Q9 pour Walid. Suite : réponses de Walid, puis maquette du sous-lot 8a par l'ux-ui.
- 2026-12-01 · ux-ui · maquette du sous-lot 8a prête : [maquettes/demarrer-bascule.html](maquettes/demarrer-bascule.html), cinq écrans (migration et migrations à blanc, données ouvertes, bascule A / B, hypercare, accueil A / C), grand écran et téléphone 375 px, thème clair et sombre, textes des dossiers `contenus/demarrer-migration.md` et `demarrer-cutover.md` sans réécriture. Recommandations : migration en six cartes et flèche de retour, sans le gabarit des flux ; axe de la bascule en trois segments sur une ligne (variante A, Q4) ; bascule construite hors de `frise.js`, sur la popup commune (US-080 à réécrire) ; section d'accueil « Démarrer sans casse » après les scénarios (A, Q3) ; liste imprimable (A, Q5). Écarts stories / dossiers notés dans la maquette (Nordval au lieu de Calvane pour la migration, J-28 à J+28, six indicateurs, 1 240 vannes). US-080 à US-086 en « Maquette prête ». Questions Q-A à Q-H dans la maquette. Suite : validation de Walid.
- 2026-12-01 · po · Sous-lot 8a : Walid a validé la maquette [maquettes/demarrer-bascule.html](maquettes/demarrer-bascule.html) avec toutes les recommandations et tranché Q1 à Q9 du lot et Q-A à Q-G de la maquette. US-079 à US-088 réécrites sur la maquette et les dossiers `contenus/demarrer-migration.md` et `demarrer-cutover.md` (Nordval pour la migration, 22 % / 4 % / 0,5 %, 360 vannes ; J-28 à J+28, 1 240 vannes, six indicateurs d'hypercare ; pas de tableau « en fiches »), puis passées en « Validée ». Quatre pages `schemas/demarrer-*.html` (et `-en.html`), clés `mig8`, `dov`, `basc`, `hyp`, script commun `shared/demarrer.js` créé par US-081. US-080 devient le composant « ligne de temps de la bascule » (hors de `frise.js`) ; US-084 devient une page, plus une frise ; les outils passent de US-081 à US-083. B-012 inscrit dans `besoins.md` (vital) ; « Couvert par » de B-003 complété (US-080). Sous-lot 8b : SIT et Q6 notés dans US-089 et US-090, statuts inchangés. Ouvert : Q-H (statut de deux tuiles d'hypercare), posée à l'expert SAP ; elle bloque le passage de US-085 en « À tester ». Suite : session principale, US-079, puis US-081.
- 2026-12-01 · expert-sap · Q-H tranchée dans [contenus/demarrer-cutover.md](contenus/demarrer-cutover.md) : nouveaux champs `statut` (`alerte` / `normal`) et `statutTexte` (FR, EN) sur les six indicateurs d'hypercare. Semaine 1 : alerte pour livraisons bloquées, tâches en attente, interfaces (22 messages en erreur depuis lundi sur un flux client) et OTD (91 %, sous 95 % chaque jour) ; sous le seuil pour écarts de stock et tickets. Décision de Walid reportée dans [contenus/demarrer-tests.md](contenus/demarrer-tests.md) (SIT : intégrateur avec les key users ; UAT, aussi appelée BAT : métier) ; ligne « à signaler à Walid » retirée. Suite : la maquette peut afficher le statut de chaque tuile.
- 2026-12-01 · session principale · Sous-lot 8a développé (US-079 à US-088), FR et EN : `schemas/demarrer-migration`, `demarrer-donnees-ouvertes`, `demarrer-bascule`, `demarrer-hypercare` (+ `-en`), `shared/demarrer.js` et `demarrer.css`, clés `mig8`, `dov`, `basc`, `hyp` (+ `EN`), section d'accueil `demarrer` après les scénarios, aperçus. Glossaire : 8 termes (366 au total) ; Gel et Freeze ajoutés à `EXCLUS`. Q-H appliquée : 4 tuiles sur 6 en alerte, `statutTexte` en tête de popup. Aperçus d'accueil : captures des pages, comme les autres schémas. Contrôle : popups, Précédent / Suivant, filtre, 375 px sans débordement, `verifier.mjs` sans erreur. Non publié : en attente de l'accord de Walid.
- 2026-12-21 · expert SAP · avis sur les 13 jeux de rôle C_ACT livré : [contenus/avis-expert-jeux-de-role.md](contenus/avis-expert-jeux-de-role.md). Une vingtaine de corrections (dont deux erreurs : niveau 4 de la gouvernance, jeu 8 ; extension in-app incomplète, jeu 12), recommandation de publication (Ternova à la place de Méca-Sud, filiale de Calvane à la place de Distrimed, Airbus, Safran et renvois au livre retirés, section « Cas de la vie réelle »), 5 cas manquants, 6 termes au glossaire et une erreur du glossaire (Classic Extensibility). `contenus/jeux-de-role-act.md` et le site non touchés. Suite : décision de Walid sur les noms, puis réécriture et version anglaise.
- 2026-12-21 · po · Lot 9 « Mises en situation » écrit pour B-013, sur la proposition ux-ui ([maquettes/jeux-de-role-proposition.md](maquettes/jeux-de-role-proposition.md)), l'avis de l'expert et les décisions de Walid du 21/12/2026 (nom de section, Ternova et filiale de Calvane, aucune entreprise réelle) : 8 stories (US-101 à US-108). Socle, « À affiner », sans maquette : US-101 glossaire, six termes de l'expert, arbitrage des termes signalés par persona-pm, correction de « Classic Extensibility », FR et EN (S) ; US-102 contrôle `verifier.mjs` (S). Français, « Prête pour maquette » : US-103 page et 13 cartes, filtre par phase (M) ; US-104 popup, réponse masquée, « À retenir », « Pour l'examen » (M) ; US-105 `?cas=N` et « Pour aller plus loin » (S) ; US-106 liens « Mise en situation » depuis les pages du portail (M) ; US-107 section d'accueil, clé `mes`, type `prat`, aperçu (M). Anglais, « À affiner » : US-108 (M). Aucune en « Validée ». B-013 : « Couvert par » rempli. Contenu attendu de `contenus/mises-en-situation.md` (expert, en cours). Questions Q1 à Q6 du lot 9 pour Walid (Q1 anglais après le français et Q2 sans zone de saisie : recommandations ux-ui). Suite : maquette HTML de l'ux-ui (US-103 à US-107), puis validation de Walid.
- 2026-12-21 · expert SAP · dossier publiable [contenus/mises-en-situation.md](contenus/mises-en-situation.md) livré (FR seulement) : 13 cas corrigés selon l'avis, Ternova (cas 1 à 11 et 13, cinq sites fictifs ; cas 3 placé dans le projet EWM de Ternova pour rester cohérent avec la frise brownfield) et une filiale de distribution de Calvane en cloud public (cas 12) ; aucune entreprise réelle ni renvoi au livre. Numéros d'origine gardés (US-102, US-105), tableau d'affichage par phase. Par cas : phase, interlocuteur, titre court et contexte de carte, réponse en trois temps (ce que je reconnais, ma position, ce que je propose), « Qui décide », « Ce que je ne promets jamais en séance » (répond à Q4 du lot 9), « À retenir » avec statut Règle SAP / Fait daté / Usage / À vérifier, « Pour l'examen », 1 à 3 clés de pages liées. Section 2 : liens inverses (US-106). Section 3 : 5 cas manquants listés, non écrits. Section 4 : 11 termes à créer et arbitrage des termes signalés par persona-pm (US-101), corrections de Classic Extensibility, Key User Extensibility, Tricentis. Points « à vérifier » listés en fin de dossier. Site et glossaire non touchés. Suite : maquette ux-ui, puis US-101.
- 2026-12-21 · ux-ui · maquette du lot 9 prête : [maquettes/mises-en-situation.html](maquettes/mises-en-situation.html). Cinq écrans : accueil (grande carte et accès aux cas 2, 9, 8), page (13 cartes groupées par phase, filtre), popup du cas 2 réponse masquée puis ouverte, lien « Mise en situation » sur la page hypercare (A / B), téléphone 375 px (panneau du bas). Clair et sombre, gabarit du schéma 3 (`ecc.css`), textes du dossier sans réécriture, décisions Q1 à Q6 appliquées. US-103 à US-107 en « Maquette prête ». Questions Q-A (sous-titre), Q-B (place du lien, B recommandée), Q-C (« Pour aller plus loin » visible avant la réponse) en tête de maquette. Site non touché. Suite : validation de Walid.
- 2026-12-21 · Walid · maquette du lot 9 validée (« Oui, je valide »), avec Q-A à Q-C. US-101 à US-107 en « Validée ».
- 2026-12-21 · session principale · Lot 9 français livré : US-101 à US-107 en « À tester ». Page `schemas/mises-en-situation.html`, section d'accueil, 11 termes de glossaire (377), liens depuis six pages, contrôle dans `verifier.mjs`. Non publié. Suite : accord de Walid pour publier, persona-pm en mode test, puis US-108 (anglais).
- 2026-12-21 · persona-pm · lot 9 testé : prêt avec réserves. Aucun bloquant ; cinq points importants (« À retenir » trop long, réponses longues sur téléphone, légende des statuts, liens sans étape, lien retour absent des frises). [rapports/2026-12-21-lot-9-mises-en-situation.md](rapports/2026-12-21-lot-9-mises-en-situation.md)
- 2026-12-21 · expert SAP · réserves du test traitées dans [contenus/mises-en-situation.md](contenus/mises-en-situation.md) : « Phrase à retenir » par cas (ligne `> Phrase à retenir :`, 6 puces au plus), temps longs coupés en paragraphes, étapes de la frise brownfield dans « Pages liées » (`brown?etape=…`), « (fictif) » complété, C_ACT, TN10, Near-Zero Downtime, Custom Fields / Logic et in-app expliqués, RISE with SAP, SAP Cloud ALM, Comité de pilotage en gras. Glossaire à faire par la session principale : créer C_ACT (4.1), corriger le `nomComplet` « In-app » de Classic, Key User et Managed Extensibility (4.2). Site et glossaire non touchés.
- 2026-12-21 · session principale · Réserves du test persona-pm du lot 9 traitées (accord de Walid, « Oui, vas-y ») : dossier retouché par l'expert SAP (phrase à retenir par cas, 6 puces au plus, temps longs coupés, « (fictif) » complétés, termes expliqués), page régénérée ; légende des statuts et ordre des numéros expliqués ; « Les cas servent aussi… » sur l'accueil ; `?etape=` dans les frises et liens des cas vers l'étape de la frise brownfield ; terme C_ACT ajouté (378) ; nom complet des trois extensions in-app précisé, FR et EN. Point 5 (liens retour depuis la frise brownfield et le schéma des rôles) laissé pour une story à part. Non publié.
- 2026-12-22 · expert SAP · `contenus/act100-reviser.json` relu et corrigé (36 cartes, 6 introductions de bloc) : examen et réalité distingués, vouvoiement, renvois au support retirés, jeu de rôle de c5g2 corrigé (8). Détail, points à vérifier, 9 termes de glossaire proposés et 6 à retoucher dans [contenus/act100-reviser-notes.md](contenus/act100-reviser-notes.md). Site et glossaire non touchés.
- 2026-12-22 · ux-ui · ACT100 · Réviser en cliquant : maquette prête, [maquettes/act100-reviser.html](maquettes/act100-reviser.html), chapitres 2 et 5 avec les textes relus. Panneau de détail à partir de 1 000 px utiles, popup commune en dessous ; losange des Q-Gates sombre comme dans les frises ; 7 liens de chapitre, liste déroulante sur téléphone ; accueil : variante A (première ligne de « Certification SAP Activate ») recommandée. Pas encore de story : à créer par po. Suite : validation de Walid.
- 2026-12-22 · session principale · ACT100 · Réviser en cliquant : Walid garde les trois cartes « Une même notion, trois noms » telles quelles (source : livre SAP Activate). Validation de la maquette encore attendue.
- 2026-12-22 · session principale · La page ACT100 s'appelle « SAP Activate en schémas » (choix de Walid, sur avis de l'expert SAP) ; fil d'Ariane « Activate en schémas », anglais « SAP Activate in diagrams », code ACT100 dans le sous-titre, rappel d'indépendance sur la page. Maquette mise à jour ; sa validation reste attendue.
- 2026-12-22 · Walid · maquette « SAP Activate en schémas » validée (« Oui, je valide »).
- 2026-12-22 · session principale · « SAP Activate en schémas » développé en français : [schemas/activate-en-schemas.html](schemas/activate-en-schemas.html), 7 chapitres, 162 cartes, panneau ou popup, liens vers la page du livre (`lecteur.html?…&page=N`) et vers les mises en situation ; première ligne de « Certification SAP Activate » ; étiquette des livres « Livre PDF » ; 9 termes de glossaire ajoutés (387) et 6 retouchés, FR et EN ; contrôle 4 nonies dans `verifier.mjs`. Vérifié à 1440, 1280 et 375 px. Reste : accord de Walid pour publier, version anglaise.
- 2026-12-22 · Walid · publication de « SAP Activate en schémas » (FR) acceptée (« Oui, publie »).
