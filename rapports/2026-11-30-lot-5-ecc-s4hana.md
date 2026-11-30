# Test persona-pm · Lot 5 « De ECC à S/4HANA » (français)

- Date : 2026-11-30
- Testeur : persona-pm (chef de projet senior, débutant en SAP)
- Périmètre : US-049 à US-054, version française publiée le 30/11/2026. Besoin B-007.
- Matière : JSON des pages `schemas/ecc-s4hana.html`, `ecc-entrepot.html`, `ecc-changements.html`, `flux-p2p.html`, `flux-o2c.html` ; `shared/ecc.js`, `shared/flux.js` ; `shared/libelles/fr.json` ; `documents.json` ; `glossaire.json` ; dossier `contenus/ecc-vs-s4hana.md` ; captures `outils/captures/reference/` (ecc-*, flux-*-s4). Pas de navigateur : je juge sur le code et les captures.
- Ma situation de test : je prépare un comité de conversion. Je veux en sortir avec trois messages, les chiffres à demander et les décisions à faire prendre.
- Hors champ : exactitude SAP (pas mon rôle), versions anglaises (US-055 à US-057).

## Verdict

Prêt avec réserves.

Le fond est très utile. C'est le premier endroit du portail où je comprends pourquoi une conversion est un programme. Mais les niveaux d'impact et d'effort ne racontent pas la même histoire d'une page à l'autre. En comité, c'est ce qu'on me renverra en premier.

## Mon parcours, en bref

J'arrive sur l'accueil. La section « De ECC à S/4HANA » est bien placée, juste sous le parcours. J'ouvre « ECC et S/4HANA en un coup d'œil ». Le message du haut fait mouche : « un programme, pas une montée de version ». Je le reprends tel quel en comité. Les six rangées se lisent en trente secondes. Le bandeau des échéances me donne le compte à rebours. Ensuite je me perds un peu : les textes parlent de « schéma 2 », « schéma 3 », « rangée 5 », et aucune page ne porte ces numéros.

## Bloquant

Aucun.

## Important

### 1. Impact et effort ne concordent pas entre les flux et la page des changements
- Où : `flux-p2p.html` étape 5, `flux-o2c.html` étape 5, `ecc-changements.html` cartes 2, 8, 11.
- Ce que j'ai vu : P2P étape 5 (facture, Universal Journal, Material Ledger) : « Fort · côté finance ». Dans « Disparaît, remplacé, obligatoire », les mêmes sujets sont « Effort : Moyen » (carte 2, tables de la finance ; carte 11, Universal Journal et Material Ledger). O2C étape 5 (éditions) : « Faible à moyen » ; carte 8 (NAST → output management) : « Moyen ».
- Autre écart : la carte 11 est « Préalable à la conversion ». L'étape P2P 5, qui parle des mêmes objets, ne porte pas le mot « préalable ».
- En plus, les flux disent « Impact » et la page des changements dit « Effort ». Je ne sais pas si c'est la même échelle.
- Ce que j'attendais : une même échelle, ou une phrase qui dit pourquoi les deux diffèrent (« l'impact d'une étape cumule plusieurs changements »). Sinon un sponsor me dira : « Fort ou Moyen, il faut savoir. »

### 2. Dans les flux, l'entrepôt est « Fort » d'office, alors que la page entrepôt laisse le choix
- Où : `flux-p2p.html` étape 3 (réception) et `flux-o2c.html` étape 4 (préparation et sortie).
- Ce que j'ai vu : les deux étapes sont « Fort » et supposent EWM (« Prélèvement par tâches EWM »). Or O2C étape 3 est « Faible à fort (selon l'entrepôt) », et la page entrepôt présente quatre options, dont Stock Room Management à effort « Faible à moyen ».
- Ce que j'attendais : la même fourchette « selon l'entrepôt » sur P2P 3 et O2C 4, ou une mention « si EWM ».

### 3. La légende des flux compte les fourchettes à leur niveau haut
- Où : légende sous le dessin, vue « ECC → S/4HANA » d'O2C (capture `flux-o2c-s4-bureau-clair.png`).
- Ce que j'ai vu : « Fort · 4 étapes ; Moyen · 1 étape ; Faible · 1 étape ». L'étape 3 est « Faible à fort » mais comptée en Fort ; l'étape 5, « Faible à moyen », comptée en Moyen.
- Ce que j'attendais : un compte qui ne gonfle pas le « Fort ». Si je recopie « 4 étapes sur 6 à fort impact » dans un support de comité, c'est faux.

### 4. Le mot « préalable » d'O2C étape 1 n'est pas expliqué
- Où : `flux-o2c.html`, étape 1, bloc « ECC → S/4HANA ».
- Ce que j'ai vu : « Impact : Fort · préalable ». Le texte parle du Business Partner, puis « Pour le DP » ne parle que des ristournes. Je ne sais pas ce qui est préalable, ni à quoi.
- Ce que j'attendais : comme en P2P étape 2, une phrase sur la conversion des fiches clients (CVI) avant la conversion du système.

### 5. Le « préalable » disparaît de la pastille du dessin
- Où : dessin des flux, vue « ECC → S/4HANA » (`shared/flux.js`, pastille du dessin et son nom accessible).
- Ce que j'ai vu : la pastille dit « Fort ». Le mot « préalable » ou « côté finance » n'apparaît que dans le détail de l'étape.
- Ce que j'attendais : critère de US-051 : « pastille d'impact écrite en mots… avec un mot de précision ». Sur le dessin, c'est là que je repère le chemin critique. Critère tenu à moitié.

### 6. Les renvois « schéma 2 », « schéma 3 », « rangée 5 » ne correspondent à rien de visible
- Où : `ecc-s4hana.html` (rangée 1 « rangée 2 », rangée 2 « Le détail est dans le schéma 3 », rangée 6 « rangée 5 ») ; `ecc-changements.html` carte 3 « voir schéma 2 » ; P2P étape 3 « voir schéma 2 » ; O2C étape 3 « Le choix d'entrepôt (schéma 2) ».
- Ce que j'ai vu : ni l'accueil ni les titres de page ne numérotent les schémas. Les rangées ne sont pas numérotées à l'écran (le numéro n'apparaît que dans la popup).
- Ce que j'attendais : le nom de la page (« la page de l'entrepôt »), ou un lien. C'est un vocabulaire de l'équipe projet, pas du lecteur.

### 7. Cliquer un terme du glossaire dans une popup ferme la popup
- Où : popups des schémas 0, 2, 3 (`shared/glossaire.js`, gestion de `data-gl-terme` : la popup ouverte est fermée).
- Ce que j'ai vu : je lis « Pour le DP » de la rangée 1, je clique « Sizing ». La définition s'ouvre, la popup disparaît. Je dois rouvrir la rangée, et je perds le fil Précédent / Suivant.
- Ce que j'attendais : garder la popup, ou y revenir d'un geste. Les popups sont l'endroit où il y a le plus de termes en gras.

### 8. Trois faits du schéma 0 sont « à vérifier » dans le dossier, mais affirmés sur la page
- Où : `ecc-s4hana.html`, rangée 3 (« En cloud public, l'accès passe par Fiori »), rangée 6 (« le dernier, l'EhP 8, date de 2016 » ; « deux versions par an, imposées par SAP »).
- Ce que j'ai vu : le dossier (section 4, « Faits du schéma 0 », et point ouvert 5) les classe « à vérifier ». La page les donne sans réserve. La règle du lot dit de garder la mention « à vérifier » quand elle figure au dossier. Elle figure dans le tableau des sources, pas dans le texte S0.1 : la page respecte la lettre, pas l'esprit.
- Même chose pour la page entrepôt : le classement exact de LE-WM dans les compatibility packs est « à vérifier » au dossier. Toute l'option A en dépend. La page ne le dit pas.
- Ce que j'attendais : un « (à vérifier) » sur ces points, comme ailleurs. Je préfère une réserve affichée à une date contestée en comité.

### 9. Le schéma 0 renvoie au deck « Migration », qui le contredit (écart connu, US-058)
- Où : `ecc-s4hana.html`, « Pour aller plus loin », dernier bouton.
- Ce que j'ai vu : d'après le dossier (section 4, écarts 1 et 2), le deck annonce la transition option sur 2031 à 2033 seulement, et « EWM (WM en compatibilité) » sans la fin du 31/05/2026 hors cloud. Je n'ai pas relu le PDF moi-même. Walid a publié en connaissance de cause.
- Ce que j'attendais : tant que US-058 n'est pas faite, une ligne près du lien : « Deck à jour au … ; dates de cette page plus récentes. » Sinon, je ne sais pas lequel croire.

### 10. Les rangées du schéma 0 ne semblent pas cliquables sur bureau
- Où : `ecc-s4hana.html`, capture `ecc-s4hana-bureau-clair.png`.
- Ce que j'ai vu : aucun « Détail → » visible sur les rangées. Seul le bandeau dit « Cliquez pour le détail. ». J'aurais pu lire la page sans ouvrir une seule popup, donc sans voir « Pour le DP », qui est le plus utile.
- Ce que j'attendais : une indication sur la page (« Cliquez sur une rangée ») ou le « Détail → » visible.

## Mineur

### 11. Jargon non expliqué sur place et absent du glossaire
Vérifié dans `glossaire.json`, tableau `termes` :
- Absents : « DP » (partout : « Pour le DP », « un DP logistique »), FSCM, BRF+, NAST, ACDOCA (seulement en nom complet du Universal Journal), MKPF / MSEG, SCM EWM, kitting, LE-TRA, CS et PP-PI (ligne de temps de l'entrepôt), « WM » (filtre de la page des changements ; seul LE-WM existe).
- Présents mais pas reliés sur la page : RISE with SAP (question Q1), compatibility packs (option A), Stock Room Management, SAP Readiness Check (bandeau du schéma 0), Suite on HANA (rangée 1, texte « concret »), DMO (exemple de la rangée 1), MD01 et ME21N (codes non expliqués, ce n'est pas grave).
- Suggestion : relier les termes existants ; ajouter DP, NAST, BRF+, FSCM ; remplacer « LE-TRA, CS et PP-PI » par « sauf trois composants hors logistique » ou les expliquer.

### 12. « Pour le DP » ici, « Pour le directeur de programme » dans le glossaire
- Où : `fr.json`, `ecc.dp` ; flux « Ce que surveille le DP ».
- Le lot 3 avait remplacé « PD » par « program director » en anglais, et le glossaire dit « Pour le directeur de programme ». Ici on revient au sigle. Choisir une forme.

### 13. La jauge d'effort confond des niveaux différents
- Où : `ecc-entrepot.html` options C (« Moyen à fort ») et D (« Fort ») : trois barres toutes les deux. `ecc-changements.html` carte 4 (« Moyen à fort ») = trois barres comme « Fort » ; carte 13 (« Faible à moyen ») = deux barres comme « Moyen ».
- Le mot est juste, la jauge trompe. Les flux ont un style « pointillés » pour les fourchettes ; les schémas 2 et 3 non.

### 14. Bandeau des échéances : libellé lourd
- Où : `ecc-s4hana.html`, échéance « 2031 à 2033 (2035) ».
- Texte : « Transition option, cloud privé, sous conditions ; jusqu'à fin 2035 sous conditions de plus ». « Sous conditions » deux fois, « de plus » ambigu. Suggestion : « Prolongation payante en cloud privé, sous conditions ; jusqu'à fin 2035 pour certains. »
- Formats de date différents : « Fin 2027 » au schéma 0, « 31/12/2027 » au schéma 2. Pas faux, mais à harmoniser pour recopier en comité.

### 15. Question Q2 de l'entrepôt : trois questions en une
- Où : `ecc-entrepot.html`, Q2 « automatisé, à fort volume, ou doit tourner si l'ERP s'arrête ».
- Un entrepôt à fort volume mais non automatisé : je réponds quoi ? Et en cadrage je ne connais pas toujours la réponse à Q1 (contrat cloud). La page ne dit pas que « pas de réponse » veut dire « je ne sais pas ».

### 16. La popup d'une option écartée ne dit pas pourquoi
- Où : popup des options du schéma 2. L'étiquette « Vos réponses : Écartée » apparaît, sans la raison, qui n'est que sur la carte. Aussi : en-tête « Option A sur D », formulation étrange.

### 17. Textes d'interface écrits dans le script
- Où : `shared/ecc.js`, rangées du schéma 0 : « ECC : » et « S/4HANA : » sont écrits en dur. La règle du lot veut tout texte d'interface dans `fr.json`. Gênera la version anglaise (US-055).

### 18. Glossaire : renvois de documents imprécis
- `Product Availability Matrix` cite `s2`, mais la page entrepôt ne la nomme plus (le dossier disait « à vérifier sur la Product Availability Matrix », la page a gardé « (à vérifier) » seul).
- `Output management` ne cite pas `o2c`, qui l'emploie (étape 5). LE-WM, EWM embarqué, EWM décentralisé, Material Ledger, Universal Journal ne citent que `mig`, alors que les nouveaux schémas en sont pleins. Hors des 18 termes du critère, mais c'est là que je les ai rencontrés.
- Définition d'EWM : « Remplace LE-WM ». La page entrepôt montre que ce n'est pas le seul successeur.

### 19. Téléphone
- `ecc-entrepot-telephone-clair.png` : fil d'Ariane coupé (« / De ECC à S/4HANA / L ») ; le bouton flottant du glossaire masque la date limite de l'option A.
- Les questions sont en haut, les options plus bas : après chaque réponse, je dois défiler pour voir l'effet. Rien de grave.

### 20. Divers
- Schéma 0, « Pour aller plus loin » : P2P seulement, pas O2C (les schémas 2 et 3 donnent les deux).
- Arrivé dans un flux depuis la section ECC, le fil d'Ariane me ramène à « Flux », pas à « De ECC à S/4HANA ».
- Page des changements : étiquette « SD/FI » sur la carte 4, alors que le filtre dit « FI/CO ».
- Flux : le bloc « ECC → S/4HANA » vient après « Dans SAP », l'exemple et l'écriture. En vue S/4HANA, je dois défiler pour atteindre ce que je suis venu chercher (conforme au critère, mais long sur téléphone).
- O2C : « une compagnie aérienne » toujours dans l'exemple (point ouvert connu).

## Critères d'acceptation non tenus ou tenus à moitié

- US-049 : tous cochés et vérifiés, sauf la règle commune « tout texte d'interface dans `fr.json` » (point 17).
- US-050 : tenu.
- US-051 : critère 2 non tenu (déjà décoché, la ligne de bascule s'ajoute au-dessus du dessin). Critère « pastille… avec un mot de précision » : tenu dans le détail, pas sur le dessin (point 5).
- US-052 : tenu. Réserve : la raison d'estompage n'est pas dans la popup (point 16), le critère ne l'exigeait pas.
- US-053 : tenu (13 cartes, 3 / 6 / 4, Business Partner unique, trois préalables).
- US-054 : pastille « Nouveau » sans durée (déjà décoché, Q8 du lot 4). Critère des 18 termes : tenu sur la forme, mais `Product Availability Matrix` cite une page qui ne l'emploie pas (point 18).
- Règle commune du lot « les faits datés gardent leur mention à vérifier » : tenue à la lettre, pas sur le fond (point 8).

## B-007 : couvert ?

En partie. La partie « ce qui change entre l'ancien système et S/4HANA » est bien couverte, mieux que je ne l'espérais. La partie d'origine du besoin, « voir l'enchaînement livraison entrante, entrée de marchandises, Handling Unit, EWM, sortie », reste traitée seulement à gros grain par P2P et O2C. Le flux interne de l'entrepôt (réception, rangement, préparation, unités de manutention) n'a pas de page. Je laisserais B-007 ouvert sur ce point.

Besoin nouveau, à l'appréciation de Walid : une page « Ce que je dois demander au cadrage ». Les chiffres à obtenir sont dispersés dans une vingtaine de popups (programmes touchés selon ATC, fiches en erreur CVI, nombre de formulaires, rapports BW, volume de code Z, fonctions LE-WM utilisées). Réunis en une liste, c'est mon ordre du jour de comité.

## Ce qui marche bien

- Le message du schéma 0 et le bandeau des échéances : je peux les dire en deux minutes.
- Les rubriques « Pour le DP » : concrètes, orientées décision, avec le chiffre à demander.
- La page entrepôt : les questions trient vraiment, « Aide à la réflexion, pas une décision » est bien visible, l'option A est clairement un sursis.
- La page des changements : le filtre « Préalables seulement » donne en un clic la liste du chemin critique.
- La bascule des flux : je garde le flux que je connais et je vois ce qui change dessus.
- Les chiffres de l'exemple (1 240 vannes, 620 000 €, 12 vannes, marge 4 800 €) sont cohérents d'une page à l'autre et marqués fictifs.
