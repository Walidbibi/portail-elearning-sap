# Test du lot 6 « L'entrepôt pas à pas » (US-059 à US-067)

- Date : 2026-11-30
- Testeur : persona-pm (chef de projet senior, débutant en SAP, domaine logistique)
- Pages lues : `schemas/flux-reception.html`, `flux-expedition.html` et leurs `-en.html` ; `flux-p2p.html`, `flux-o2c.html` et leurs `-en.html` ; `index.html` ; `documents.json` ; `glossaire.json`, `glossaire.en.json` ; `shared/flux.js`, `flux.css` ; `shared/libelles/fr.json`, `en.json` ; `schemas/ecc-entrepot.html`.
- Limite : j'ai lu le JSON des pages et le code d'affichage. Je n'ai pas ouvert de navigateur ni lancé `verifier.mjs`. Rien sur le rendu à 375 px, le contraste ou le clavier : je m'en remets au journal.

## Verdict

Prêt avec réserves.

Aucun bloquant. C'est le meilleur contenu du site pour mon métier : je peux enfin suivre une vanne du quai au camion, et chaque étape me dit quoi surveiller. Les réserves portent sur une contradiction avec P2P, deux liens d'entrepôt qui se ressemblent, des critères d'acceptation pas tenus à la lettre et des captures de référence que je ne trouve pas.

## Chiffres de l'exemple : contrôle

| Chiffre | Où | Cohérent ? |
|---|---|---|
| 1 240 vannes reçues, 500 € pièce, 620 000 € | Réception étapes 1 à 3 ; P2P étapes 1 à 3 ; FR et EN | Oui |
| 2 vannes manquantes, 1 000 € d'écart | Réception étape 6 (2 × 500 €) ; FR et EN | Oui |
| 1 238 en fin de réception | Tableau de la réception (stock 1 238, rangées 1 238) ; base de l'expédition | Oui |
| 12 vannes vendues, 6 000 € de coût | Expédition étapes 1 à 6 ; O2C étapes 1 à 4 (900 € de prix de vente, 500 € de coût) | Oui |
| 1 226 en fin d'expédition | Tableau de l'expédition (stock 1 226, en emplacement 1 226, le reste à 0) | Oui |
| Fin 2030 pour LE-TRA | Expédition étape 5 ; glossaire SAP TM ; ligne de temps de `ecc-entrepot.html` | Oui |

Les calculs tiennent. Les écarts que je relève sont dans le récit, pas dans les nombres (points 1 et 9).

## Niveaux d'impact : contrôle

| Flux parent | Niveau du parent | Étapes du zoom | Cohérent ? |
|---|---|---|---|
| P2P étape 3 | Moyen à fort, selon l'entrepôt | Réception : 1 Faible à moyen, 2 Faible à fort, 3 Moyen, 4 Faible, 5 Faible à fort, 6 Faible à moyen | Oui sur le fond (le plancher « Moyen » vient de l'étape 3) ; non expliqué (point 10) |
| P2P étape 4 | Faible | Réception 4 : Faible | Oui |
| O2C étape 3 | Faible à fort, selon l'entrepôt | Expédition 1 et 2 : Faible à fort | Oui |
| O2C étape 4 | Moyen à fort, selon l'entrepôt | Expédition 3 à 5 : Faible à fort ; 6 : Moyen | Oui sur le fond ; non expliqué (point 10) |

Tous les niveaux demandés par US-061 et US-062 sont là, avec « selon l'entrepôt » et « selon l'entrepôt et le transport » (expédition 5). Pareil en anglais.

## Constats

### Bloquant

Aucun.

### Important

**1. P2P et le zoom de réception ne racontent pas le même ordre.**
- Page : `flux-p2p.html`, étape 3, face à `flux-reception.html`, étapes 4 et 5 (et pages EN).
- Ce que j'ai vu : P2P étape 3 dit « la contrôle à la porte, la comptabilise et la range à un emplacement précis », exemple « rangement vers la zone des pièces sous contrôle » ; le contrôle qualité vient ensuite (étape 4). Le zoom fait l'inverse : contrôle qualité (étape 4), puis rangement « vers la zone des pièces critiques » (étape 5).
- Ce que j'attendais : le même ordre partout, ou une phrase qui dit que P2P simplifie. En comité, je vais répéter l'une des deux versions. Si un consultant me reprend, je perds la face. À faire relire par l'expert SAP.

**2. Deux liens « entrepôt » côte à côte, avec des noms qui se ressemblent.**
- Page : `flux-p2p.html` étape 3 et `flux-o2c.html` étapes 3 et 4, vue « ECC → S/4HANA ».
- Ce que j'ai vu : le bandeau « Voir le détail dans l'entrepôt » en haut, puis, dans « Pour le DP », « Voir le schéma de l'entrepôt ». Dans le zoom de réception, le même lien s'appelle « Voir la page L'entrepôt ».
- Ce que j'attendais : deux noms qui disent la différence : « le pas à pas » contre « le choix d'entrepôt (LE-WM, Stock Room Management, EWM) ». Et le même libellé partout pour la page `ecc-entrepot.html`.

**3. La page « L'entrepôt » ne renvoie pas aux deux zooms.**
- Page : `schemas/ecc-entrepot.html` (FR et EN).
- Ce que j'ai vu : aucun lien vers `flux-reception` ni `flux-expedition`. Le zoom renvoie vers cette page (réception étape 5), mais pas l'inverse.
- Ce que j'attendais : c'est sur cette page que je prépare le choix d'entrepôt. Je veux pouvoir cliquer « Voir ce que ça change au quai et en préparation ». Hors critères, mais c'est un trou de parcours.

**4. Captures de référence des nouvelles pages introuvables.**
- Page : `outils/captures/reference/`.
- Ce que j'ai vu : `captures.mjs` déclare `flux-reception` (vue « Le flux » seulement) et `flux-expedition` (vue s4 seulement). Aucune image `flux-reception-*` ni `flux-expedition-*` dans le dossier. Pas de capture anglaise non plus.
- Ce que j'attendais : US-061, US-062, US-065, US-066 demandent les deux vues ; US-067 les captures anglaises de l'accueil, de P2P et d'O2C. Critères non remplis, alors que les stories sont livrées et publiées. Sans référence, la prochaine retouche du gabarit ne sera pas contrôlée sur ces pages.

**5. La ligne « Détaille » ne suit pas la vue choisie sur la page.**
- Page : `flux-reception.html`, `flux-expedition.html` et EN ; `shared/flux.js`, ligne 103.
- Ce que j'ai vu : le lien est calculé une fois, à l'ouverture, depuis l'adresse. Si j'ouvre le zoom en vue « Le flux » puis je bascule en « ECC → S/4HANA », « Détaille » me renvoie à P2P en vue « Le flux ». Le bandeau de P2P, lui, suit bien la bascule.
- Ce que j'attendais : US-060 dit « Le lien vise la même vue que la page en cours ». Critère tenu à moitié.

**6. Critères de l'accueil changés sans trace de décision.**
- Page : `index.html`, section « Principaux flux logistiques » ; `fr.json` et `en.json` (`compteFluxZoom`, `fluxSousTitre`).
- Ce que j'ai vu : compteur « 4 flux · 2 zooms » (« 4 flows · 2 zooms ») ; sous-titre « Les quatre grands flux… Deux zooms détaillent ce qui se passe dans l'entrepôt. »
- Ce que j'attendais : US-064 et US-067 demandent « 6 flux » / « 6 flows » et un autre sous-titre. Personnellement, je préfère la version livrée : elle est plus claire. Mais le changement doit être noté et validé par Walid, sinon les critères restent faux.

**7. Libellés anglais de Q1 : relecture de Walid non tracée.**
- Page : `en.json` (`ecc.zoom`, `accueil.zoom`, `fluxSousTitre`).
- Ce que j'ai vu : « Warehouse zoom », « Zooms in on: », « See the detail in the warehouse ». La question Q1 demandait une relecture avant publication. Le journal dit « proposés par la session principale », puis « ok publie ».
- Ce que j'attendais : une ligne qui dit si Walid a relu ces libellés (critère de US-067). « Zooms in on: » est correct ; « See the warehouse detail » (proposé en Q1) serait plus naturel que « See the detail in the warehouse ».

### Mineur

**8. Note d'écriture placée après la note commune.**
- Page : `shared/flux.js`, ligne 70 ; réception étape 3, expédition étape 6.
- Ce que j'ai vu : « Une écriture a toujours deux côtés… » puis « Même écriture que l'étape 3 du flux P2P. ».
- Ce que j'attendais : l'inverse, comme le dit US-060 et comme le montre la maquette. La phrase utile pour moi, c'est le renvoi à P2P : elle doit venir en premier.

**9. Le stock de départ de l'expédition contredit un peu P2P.**
- Page : `flux-expedition.html`, tableau (« Stock SAP total » 1 238) ; `flux-p2p.html` étape 1.
- Ce que j'ai vu : P2P commande parce que « le stock passe sous le seuil de sécurité », donc le stock n'était pas à zéro. L'expédition affiche 1 238 comme stock total.
- Ce que j'attendais : « stock de départ simplifié à 1 238 » dans la note `bnoteBase`, ou « dont reçues par le flux Réception ». Personne ne le verra en comité, mais un lecteur attentif oui.

**10. Le niveau du parent ne s'explique pas par ceux du zoom.**
- Page : P2P étape 3, O2C étape 4, vue « ECC → S/4HANA ».
- Ce que j'ai vu : le parent dit « Moyen à fort » ; trois des étapes du zoom disent « Faible à fort ».
- Ce que j'attendais : une phrase dans le bandeau ou dans « Pour le DP » : « le plancher est Moyen à cause de l'écriture (code spécifique à corriger dans tous les cas) ». Sinon je crois à une erreur.

**11. Le bandeau d'O2C étape 4 ouvre l'expédition à l'étape 1.**
- Page : `flux-o2c.html`, étape 4 « Préparation et sortie ».
- Ce que j'ai vu : le zoom s'ouvre sur « Demande de livraison à l'entrepôt », qui détaille l'étape 3 d'O2C, pas la 4.
- Ce que j'attendais : arriver au prélèvement (étape 3 du zoom). C'est conforme au critère, mais pas à mon besoin. À noter pour plus tard.

**12. Jargon non expliqué sur place et absent du glossaire.**
- Pages : réception et expédition, FR et EN.
- Absents du glossaire : « Lot de contrôle », « Décision d'emploi » (définie seulement dans « Mots à connaître » de l'étape 4), « Document article » (chip « Document créé » des étapes 3 et 6 ; seul MATDOC en parle), « EDI » (expliqué une fois en clair, sans terme), « LE-TRA » (pas de terme propre : on le trouve via la définition de SAP TM).
- Non reliés : « SAP Transportation Management (TM) » est en clair dans le bloc s4 de l'expédition étape 5, alors que le terme « SAP TM » vient d'être créé. Le mettre en gras.
- Le terme MATDOC, utilisé aux étapes 3 et 6, ne cite pas `inb` ni `outb` dans `documents`.

**13. « Vague » : trois sens dans le glossaire.**
- Page : glossaire, recherche « vague ».
- Ce que j'ai vu : « Wave » (agile, un groupe de sprints), « Vague d'entrepôt » et « Déploiement par vagues ». Le critère de US-059 est tenu.
- Ce que j'attendais : une phrase dans « Wave » (agile) : « À ne pas confondre avec la vague d'entrepôt ». En atelier EWM, le mot revient sans cesse ; je dois savoir lequel on entend.

**14. Le titre « Réception et rangement » n'annonce pas l'inventaire.**
- Page : `flux-reception.html`, étape 6.
- Ce que j'ai vu : l'inventaire, sujet de bascule majeur, est caché en fin de réception, « un mois plus tard ».
- Ce que j'attendais : une mention dans l'intro (« … et l'inventaire qui vérifie le stock »). Sinon je ne le cherche pas là.

**15. Format du champ `zoom` différent de la story.**
- Page : US-063, critère 1, face à `shared/flux.js` et `CLAUDE.md`.
- Ce que j'ai vu : la story décrit `[libellé, clé ou adresse, ligne secondaire]` ; le code et `CLAUDE.md` utilisent `{href, titre, n}`. Le comportement est bon.
- Ce que j'attendais : la story alignée sur ce qui est livré, pour que le prochain lecteur ne cherche pas.

**16. Anglais : rien de gênant, deux retouches possibles.**
- « What the PD watches » : sigle repris des flux existants, il est au glossaire anglais ; « What the program director watches » serait plus clair pour un lecteur qui arrive.
- « Have a workshop decide what triggers the goods issue » (expédition 6) : correct, un peu raide. Le reste se lit bien, en anglais américain, sans faux-sens repéré.

## Critères d'acceptation, story par story

| Story | Non remplis ou partiels |
|---|---|
| US-059 | Aucun écart vu. 328 termes, compteur et `CLAUDE.md` à jour ; `inb` / `outb` posés. `verifier.mjs` non lancé par moi. |
| US-060 | `acctNote` après la note commune (point 8) ; lien « Détaille » qui ne suit pas la bascule (point 5). L'étiquette « Zoom entrepôt » de l'accueil est neutre ; le surtitre de la page est à la couleur du flux (conforme à la maquette, je le note seulement). |
| US-061 | Captures de référence dans les deux vues : non trouvées (point 4). Le reste est tenu. |
| US-062 | Captures de référence dans les deux vues : non trouvées (point 4). Le reste est tenu, points « à vérifier » compris. |
| US-063 | Format du champ décrit autrement (point 15) ; captures de P2P et O2C en vue « Le flux » : non trouvées. Comportement conforme. |
| US-064 | Compteur « 6 flux » et sous-titre : changés (point 6). Aperçus présents. |
| US-065 | Captures anglaises : non trouvées (point 4). |
| US-066 | Captures anglaises : non trouvées (point 4). |
| US-067 | Compteur « 6 flows » changé (point 6) ; relecture de Walid non tracée (point 7) ; captures anglaises non trouvées (point 4). |

## Besoin B-007

Couvert pour l'essentiel. Je voulais suivre « livraison entrante, Handling Unit, EWM, sortie de marchandises » dans l'ordre, avec qui fait quoi et les risques. C'est fait, et mieux que je ne l'imaginais. Il reste à corriger l'ordre contrôle / rangement avec P2P (point 1) et à relier la page « L'entrepôt » aux zooms (point 3) pour que le besoin soit couvert sans réserve.

## Ce qui marche bien

- La rubrique « Ce que surveille le DP » de chaque étape : je peux la recopier telle quelle en indicateurs de comité (livraisons non transmises, tâches ouvertes en fin de journée, camions partis sans sortie).
- Le tableau en vannes : je vois où est la marchandise physiquement et dans SAP. La différence « au quai » / « en stock SAP » m'a fait comprendre l'entrée de marchandises.
- Les renvois « Même écriture que l'étape 3 du flux P2P » et « Ne pas la tester deux fois » : utiles pour challenger un plan de tests.
- Les blocs « Pour le DP » de la vue « ECC → S/4HANA » nomment des risques de planning concrets : matériel RF sur le chemin critique, modèles d'étiquettes oubliés, décision transport distincte (fin 2030).
- Les analogies (hôtel, retrait en magasin) : je les retiens.
- Les « à vérifier » restent affichés : je sais où ne pas m'avancer.
