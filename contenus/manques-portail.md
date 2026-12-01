# Ce qui manque au portail : les sujets à expliquer

Dossier de l'expert SAP, 01/12/2026. Demande de Walid : « quels sujets manquent au portail et devraient y être expliqués ? ».

Ce dossier est un inventaire. Il ne contient pas encore le contenu des schémas. Pour chaque sujet retenu par Walid, l'expert SAP écrira ensuite un dossier propre (`contenus/<sujet>.md`), avec les textes complets en français et en anglais, comme pour `ecc-vs-s4hana.md` et `entrepot-ewm.md`.

Exemple fil rouge : la vanne de carburant (1 240 vannes à 500 € reçues, 12 vendues à 900 €). Les entreprises sont fictives : Nordval (roll-out), Calvane (greenfield), Ternova (brownfield), Alvéa (bluefield). Tous les chiffres sont fictifs.

---

## 0. Ce que couvre le portail aujourd'hui

Lu le 01/12/2026 : `documents.json`, l'accueil, les quatre frises (titres des étapes), les deux dossiers de `contenus/`, `besoins.md`, `glossaire.json` (331 termes).

| Bloc | Ce qu'il couvre bien | Ce qu'il ne couvre pas |
|---|---|---|
| Flux logistiques (P2P, Plan-to-Produce, O2C, R2R) et zooms entrepôt | Le cas nominal : un achat, une fabrication, une vente, une clôture. Les écritures. Ce qui change en S/4HANA. | Les cas qui ne sont pas « un achat, une vente » : retours, transferts entre sites, sous-traitance, gestion des stocks hors entrée et sortie. |
| De ECC à S/4HANA | Les différences, l'entrepôt, la liste des changements. | Les données de l'entreprise : sur quoi ces flux tournent (structure, fiches). |
| Scénarios de mise en œuvre | Les étapes du programme, dont migration de données, tests, bascule et hypercare, en une popup chacune. | Le détail de ces étapes pour un domaine logistique : ce qu'on fait, dans quel ordre, ce qui fait échouer. |
| Glossaire | Beaucoup de termes de méthode, de cutover, de tests, d'intégration et de Clean Core. | Les objets de base : société, division, magasin, numéro d'entrepôt, fiche article, type de stock. Aucun n'est défini. |

Le constat tient en une phrase : le portail explique bien les **flux** et le **programme**, mais pas les **données** sur lesquelles les flux tournent, ni les **chantiers transverses** (interfaces, autorisations, tests, bascule) qui font échouer un démarrage logistique.

---

## 1. Vue d'ensemble, par priorité

Critère de priorité : à quel point un DP ou un chef de projet logistique est mis en difficulté s'il ne connaît pas le sujet. « Indispensable » : il prend une mauvaise décision ou ne voit pas venir un risque de démarrage. « Utile » : il comprend moins bien une partie du périmètre. « Accessoire » : il peut s'en passer, ou le sujet sort du domaine logistique.

| Rang | Sujet | Forme suggérée | Besoin lié |
|---|---|---|---|
| **Indispensable** | | | |
| 1 | Structure organisationnelle (société, division, magasin, numéro d'entrepôt…) | Schéma interactif emboîté | nouveau |
| 2 | Données de base logistiques (article, Business Partner, nomenclature…) | Schéma interactif « la fiche et ses vues » | nouveau |
| 3 | Migration des données | Flux dans le gabarit existant + fiche « données ouvertes » | B-005 |
| 4 | Cutover et hypercare côté logistique | Frise heure par heure (gabarit des frises) | B-003, B-005 |
| 5 | Interfaces et intégration | Carte interactive des échanges | nouveau |
| 6 | Tests : recette logistique et recette qui dérape | Schéma de tableau de bord + fiche | B-006 |
| 7 | Gestion des stocks et inventaire | Flux (gabarit) | B-007 |
| 8 | Gouvernance et qualité des données | Fiche + schéma des rôles de la donnée | nouveau |
| 9 | Autorisations et rôles | Schéma interactif « de l'utilisateur à la transaction » | nouveau |
| 10 | Les trois familles de données (porte d'entrée de 1 à 3) | Schéma court, une page | nouveau |
| **Utile** | | | |
| 11 | Transferts entre sites (STO) | Flux | B-007 |
| 12 | Retours clients et fournisseurs | Flux | B-007 |
| 13 | Sous-traitance | Flux | B-007 |
| 14 | Qualité de bout en bout (QM) | Flux | B-007 |
| 15 | Lots, numéros de série et traçabilité | Schéma interactif | B-007 |
| 16 | Fiori, rapports et analytique | Schéma interactif + fiche « inventaire des rapports » | nouveau |
| 17 | Extensions : Clean Core, BTP, niveaux A à D | Schéma interactif « quatre niveaux » | nouveau |
| **Accessoire** | | | |
| 18 | Maintenance (PM, Asset Management) | Flux | — |
| 19 | Transport (SAP TM, LE-TRA) | Fiche | — |
| 20 | Éditions et formulaires | Fiche | — |
| 21 | Outils du programme (Cloud ALM, Solution Manager) | Fiche | — |
| 22 | Après le démarrage : run, montées de version | Fiche | — |
| 23 | Archivage et volume de données | Fiche | — |

Transverse à tous les sujets : un **quiz** de cinq questions par sujet (besoin B-004, vital, pas encore couvert). Chaque dossier de sujet fournira ses questions.

---

## 2. Indispensables

### 1 · Structure organisationnelle · *Organizational structure*

**Pourquoi, et quand.** La structure organisationnelle (société, division, magasin, numéro d'entrepôt, organisation commerciale…) est la charpente du système. Elle se décide en cadrage et en Explore, et elle coûte très cher à changer après le démarrage. Elle conditionne tout le reste : les autorisations (on donne des droits par division), le reporting (on consolide par société), les interfaces (un automate parle à un numéro d'entrepôt), le roll-out (un nouveau site, c'est d'abord une nouvelle division). Un DP l'entend dans chaque atelier sans qu'on la lui explique jamais. Situations : atelier de conception, comité d'architecture (Design authority), préparation d'un roll-out.

**À expliquer.**
1. Les niveaux et leur emboîtement, en logistique et en finance : société (Company code), division (Plant), magasin (Storage location), numéro d'entrepôt (Warehouse number), organisation d'achat, organisation commerciale, point d'expédition. Un mot par niveau : ce qu'il représente dans la vraie vie.
2. Les liens qui ne sont pas un simple emboîtement : une division appartient à une seule société ; un numéro d'entrepôt peut servir plusieurs divisions et magasins ; une organisation d'achat peut acheter pour plusieurs divisions.
3. Ce qui se décide une fois pour toutes, et ce qui se change encore : l'ajout d'un niveau est facile, la fusion ou le découpage est un projet.
4. Ce que ça change en S/4HANA : la structure reste la même dans ses grandes lignes ; avec EWM, le numéro d'entrepôt EWM est relié aux couples division / magasin de l'ERP (le rattachement exact est à vérifier dans la documentation EWM de la version cible).
5. Dans un roll-out : ce que le core model impose (le modèle de structure) et ce que le site ajoute (sa division, ses magasins, son numéro d'entrepôt).

**Forme suggérée.** Schéma interactif emboîté (« poupées russes ») : chaque niveau est une boîte cliquable ; au clic, une popup « Ce que c'est », « Exemple », « Qui décide », « Pour le DP ». Deux vues commutables : « Logistique » et « Finance », pour montrer que les deux regardent la même charpente. Version téléphone : liste à déplier.

**Existe déjà.** Rien d'explicite. Le glossaire ne définit aucun niveau. Les flux citent des modules, pas des niveaux. La frise roll-out (Nordval) parle de core model et de site sans montrer la structure.

**Faits à vérifier.** Rattachement numéro d'entrepôt EWM / division / magasin dans EWM embarqué (documentation help.sap.com de la version cible). Aucune date en jeu.

**Exemple fil rouge (fictif).** Nordval ouvre un nouveau site qui stocke la vanne : une nouvelle division, deux magasins (« pièces » et « quarantaine »), un numéro d'entrepôt EWM. La société et l'organisation d'achat existent déjà : le site les réutilise.

---

### 2 · Données de base logistiques · *Logistics master data*

**Pourquoi, et quand.** Les flux du portail montrent la vanne qui bouge ; ils ne montrent pas la fiche de la vanne. Or la plupart des anomalies de démarrage logistique viennent d'une donnée de base fausse ou absente : unité de mesure, poids, type d'approvisionnement, emplacement de rangement, condition de prix. Le DP en a besoin pour juger la charge de reprise de données, lire un rapport de qualité de données et comprendre pourquoi un test échoue alors que « le paramétrage est bon ». Situations : cadrage de la migration, suivi des tests, revue go / no-go.

**À expliquer.**
1. La fiche article (Material master) et ses vues : une même fiche, remplie par plusieurs métiers (achats, ventes, MRP, entrepôt, qualité, comptabilité), chacun à son niveau d'organisation (société, division, magasin, entrepôt). C'est le lien direct avec le sujet 1.
2. Le **Business Partner** : une fiche unique pour client et fournisseur, ses rôles, et la conversion CVI en brownfield (déjà dans le portail : y renvoyer).
3. Les données de base de fabrication et d'achat : **Nomenclature**, gamme, fiche info-achat, conditions de prix, accords-cadres.
4. Les données propres à l'entrepôt : emplacements, données EWM de l'article (stratégies de rangement et de prélèvement, unités de manutention), qui n'existent pas dans un LE-WM simple.
5. Ce qui change en S/4HANA : Business Partner obligatoire ; numéro d'article jusqu'à 40 caractères (désactivé par défaut, à vérifier) ; des applications Fiori de gestion des fiches.
6. Qui crée et qui valide chaque donnée (lien avec le sujet 8).

**Forme suggérée.** Schéma interactif « la fiche et ses vues » : la fiche de la vanne au centre, chaque vue autour, cliquable. Popup : « Ce qu'elle contient », « Qui la remplit », « Ce qui casse si elle est fausse », « Pour le DP ». Un bouton par vue renvoie à l'étape du flux qui l'utilise (vue achats → P2P étape 2, vue entrepôt → Réception et rangement étape 5).

**Existe déjà.** Glossaire : Données de base, Business Partner, CVI, Nomenclature, Master Data Management, Data owner, Data steward. Schéma « Disparaît, remplacé, obligatoire » (carte Business Partner). Flux PtP (nomenclature). Personne n'explique la fiche article.

**Faits à vérifier.** Numéro d'article à 40 caractères : désactivé par défaut, à activer, limites des tranches de numéros et des interfaces (note SAP 2267140, accès S-user ; sources secondaires lues le 01/12/2026). Liste des vues de la fiche article en S/4HANA (help.sap.com, version cible).

**Exemple fil rouge (fictif).** La fiche de la vanne chez Ternova : vue achats remplie, vue entrepôt sans stratégie de rangement. Conséquence en test : les 1 240 vannes sont reçues, mais EWM ne propose aucun emplacement. Le test échoue ; le paramétrage n'est pas en cause.

---

### 3 · Migration des données · *Data migration*

**Pourquoi, et quand.** La migration de données est l'un des premiers chemins critiques d'un programme, et le DP en porte le planning. Il doit savoir combien de migrations à blanc prévoir, ce qu'est un taux de reprise acceptable, qui signe la réconciliation, et pourquoi les **données ouvertes** (stock, commandes en cours) se reprennent au dernier moment. Situations : cadrage (stratégie de migration), Realize (migrations à blanc), cutover (reprise finale et signature).

**À expliquer.**
1. Les étapes : extraction, nettoyage, **Mapping**, chargement, **Réconciliation**, signature métier. Qui fait chacune (intégrateur, métier, data owner).
2. Ce qu'on reprend selon le scénario : greenfield (données de base + données ouvertes, pas d'historique), brownfield (tout est converti, mais il faut nettoyer avant), bluefield (sélection) ; renvoi aux frises.
3. Les données ouvertes de la logistique : stock par emplacement et par lot, commandes d'achat ouvertes, livraisons en cours, compte **GR/IR**, ordres de fabrication en cours. Pourquoi elles se reprennent pendant la bascule et pas avant.
4. Les **Migrations à blanc** : combien, avec quel objectif chacune (volume, qualité, durée), et quel indicateur suivre de l'une à l'autre.
5. Les outils, en un mot chacun : **Migration Cockpit** (application Fiori « Migrate Your Data », par fichiers, tables de staging ou transfert direct depuis un système SAP), outils tiers.
6. Les signaux d'alerte : taux d'erreur qui ne baisse pas, réconciliation faite par l'intégrateur seul, données nettoyées « pendant le chargement ».

**Forme suggérée.** Un flux dans le gabarit existant (six étapes, de l'extraction à la signature), avec un tableau du bas en nombre de fiches (« extraites, nettoyées, chargées, en erreur, réconciliées »), comme le tableau en vannes des zooms. Plus une fiche « Les données ouvertes de la logistique », liste à cocher pour le runbook.

**Existe déjà.** Glossaire : Données de base, Données ouvertes, Migration Cockpit, Migration à blanc, Mapping, CVI, Réconciliation, Data Migration, Syniti ADMM. Frises : étapes « Migration de données » (greenfield), « Préparation des données dans ECC », « Première conversion à blanc », « Conversions successives » (brownfield). Le deck de synthèse en parle. Il manque la vue logistique de bout en bout et les repères de pilotage.

**Faits à vérifier.** Nom et approches du Migration Cockpit selon la version (l'ancienne transaction LTMC est remplacée par l'application « Migrate Your Data » ; la version exacte de l'arrêt diffère selon les sources, à vérifier dans la note de la version cible). Transfert direct en cloud public depuis la version 2402 (source SAP lue le 01/12/2026, à confirmer). Nombre de migrations à blanc : aucune règle SAP publiée à ma connaissance, à présenter comme « dépend du projet » (B-005).

**Exemple fil rouge (fictif).** Calvane reprend 3 200 fiches article. Migration à blanc 1 : 18 % en erreur. Migration à blanc 3 : 2 %. Le stock de vannes (1 238 après inventaire) se reprend le samedi de la bascule, après le dernier mouvement dans l'ancien système.

---

### 4 · Cutover et hypercare côté logistique · *Logistics cutover and hypercare*

**Pourquoi, et quand.** La bascule logistique est la plus visible : si l'entrepôt ne peut pas expédier le lundi, le client le voit le lundi. Le DP arbitre la fenêtre de coupure, le gel des mouvements, le plan de retour arrière et la sortie d'hypercare. Il doit savoir ce qui doit être fini avant le gel, ce qui se fait pendant, et ce qu'on surveille les premières semaines. Situations : préparation du runbook, répétitions générales (Dress rehearsal), comité go / no-go, réunions quotidiennes d'hypercare.

**À expliquer.**
1. Le déroulé logistique d'une bascule : arrêt des réceptions et des expéditions, solde ou reprise des livraisons en cours, inventaire et gel du stock, reprise du stock, contrôles, redémarrage progressif.
2. Les décisions du DP : durée de la **Fenêtre de coupure**, constitution de stock tampon chez les clients avant l'arrêt, **Point de non-retour**, critères de **Retour arrière**.
3. Ce qui est propre à l'entrepôt : terminaux RF, imprimantes d'étiquettes, automatismes, réétiquetage éventuel des Handling Units ; répétition en entrepôt réel.
4. L'hypercare logistique : indicateurs à suivre chaque jour (livraisons bloquées, commandes non transmises à l'entrepôt, files d'interfaces en erreur, écarts de stock, OTD), seuils et escalade.
5. La **Sortie d'hypercare** : critères, transfert au support (TMA / AMS).

**Forme suggérée.** Une frise dans le gabarit existant, mais à l'échelle des heures (J-15 à J+30, avec un zoom sur le week-end de bascule), chaque étape avec ses risques et parades. Plus un schéma « tableau de bord d'hypercare » : cinq indicateurs cliquables, chacun avec « Ce qu'il mesure », « Seuil d'alerte », « Qui agit », « Pour le DP ».

**Existe déjà.** Glossaire : Cutover, Runbook, Dress rehearsal, Point de non-retour, Retour arrière, Fenêtre de coupure, Go / no-go, Big bang, Déploiement par vagues, Hypercare, Sortie d'hypercare, Seuil d'alerte. Frises : étapes « Préparation de la bascule », « Go / no-go », « Bascule et go-live » ou « Conversion de production », « Hypercare ». Il manque la vue heure par heure et les spécificités de l'entrepôt.

**Faits à vérifier.** Aucune date SAP. Les durées (fenêtre, hypercare) dépendent du projet : à présenter comme repères fictifs ou « dépend du projet » (B-005).

**Exemple fil rouge (fictif).** Ternova arrête les expéditions le vendredi à 14 h. Inventaire de la vanne : 1 238 comptées. Reprise et contrôles le samedi, point de non-retour le dimanche à 10 h, première expédition le lundi à 6 h.

---

### 5 · Interfaces et intégration · *Interfaces and integration*

**Pourquoi, et quand.** Un domaine logistique dépend d'échanges avec l'extérieur : fournisseurs et clients (EDI), transporteurs, automatismes d'entrepôt, systèmes de production, banques. Les interfaces sont souvent la première cause d'anomalies en tests d'intégration et en hypercare. Le DP doit savoir en compter le nombre, en mesurer la complexité et en surveiller les files d'erreur. Situations : cadrage (inventaire des flux d'échange), Realize (SIT), hypercare (supervision).

**À expliquer.**
1. Ce qu'est une interface pour un DP : qui envoie, qui reçoit, quoi, quand, et qui corrige quand ça casse.
2. Les grandes familles d'échanges en logistique : EDI fournisseurs et clients (commandes, avis d'expédition), transporteurs, automatismes et terminaux d'entrepôt, MES de production, banques.
3. Les technologies en un mot chacune : **IDoc**, **RFC**, **OData** et **API publiée**, **Middleware** (**PI/PO**, **Integration Suite**).
4. Ce qui change en S/4HANA : interfaces qui lisent les anciennes tables ou les fiches clients et fournisseurs (Business Partner), numéro d'article plus long, EWM embarqué qui supprime l'interface ERP-entrepôt, fin de maintenance de PI/PO.
5. Supervision : files en erreur, qui les regarde, à quelle fréquence, en hypercare comme en run.
6. Le piège du « partenaire externe » : son calendrier de tests et de bascule n'est pas celui du programme.

**Forme suggérée.** Carte interactive des échanges : S/4HANA au centre, les partenaires autour (fictifs), chaque flèche cliquable. Popup : « Ce qui passe », « Technologie », « Ce qui change en S/4HANA », « Ce qui casse le plus souvent », « Pour le DP ». Un filtre par famille.

**Existe déjà.** Glossaire : Middleware, PI/PO, Integration Suite, Service Interface, IDoc, RFC, OData, API publiée, Cloud Connector, SAP Cloud Integration, SAP Business Accelerator Hub. Frise greenfield : « Conception données et interfaces », « Extensions et interfaces ». Flux O2C : EWM décentralisé garde l'interface. Il manque une vue d'ensemble et la conduite du chantier.

**Faits à vérifier.** PI/PO 7.5 : maintenance standard jusqu'à fin 2027, maintenance étendue optionnelle jusqu'à fin 2030 (SAP News 2020, lu le 01/12/2026, voir section 5) ; rien de prévu au-delà selon une source tierce : à vérifier. Le terme « EDI » est absent du glossaire.

**Exemple fil rouge (fictif).** L'avis d'expédition du fournisseur de la vanne arrive par EDI chez Ternova. Le format lit le numéro d'article sur 18 caractères. Si le programme passe à 40, le partenaire doit adapter son format : à prévoir dans son calendrier, pas seulement dans celui du programme.

---

### 6 · Tests : recette logistique et recette qui dérape · *Testing: logistics acceptance and a test phase going off track*

**Pourquoi, et quand.** Le besoin B-006 le dit : le DP ne sait pas lire un tableau de bord de recette. En logistique, un test « vert » sur une transaction ne prouve rien si le flux de bout en bout (réception, contrôle, rangement, prélèvement, expédition, facture) n'a pas été joué avec de vraies données et de vrais terminaux. Situations : stratégie de tests (Prepare, Explore), suivi hebdomadaire en Realize, critères de sortie, go / no-go.

**À expliquer.**
1. Les niveaux de test et qui les mène : **Test unitaire**, **String test**, **SIT**, **UAT**, **Test de non-régression**, **Test de performance** ; renvoi au glossaire.
2. Les scénarios de bout en bout de la logistique, construits à partir des flux du portail : un test = un flux complet avec ses écritures.
3. Le tableau de bord : couverture, taux de réussite, anomalies ouvertes par **Sévérité**, âge des anomalies, courbe d'arrivée contre courbe de clôture.
4. Les signaux de dérive et les options du DP (décaler, réduire le périmètre, renforcer), avec leurs conséquences.
5. Ce qui est propre à l'entrepôt : tests avec terminaux RF, étiquettes, automatismes, volumes réels.

**Forme suggérée.** Schéma interactif « tableau de bord de recette » : quatre graphiques fictifs, chacun cliquable (« Ce qu'il montre », « Tendance saine », « Tendance inquiétante », « Pour le DP »). Plus une fiche « Les dix scénarios de bout en bout d'un domaine logistique », chacune reliée au flux du portail.

**Existe déjà.** Glossaire très fourni (Test unitaire, SIT, UAT, String test, Test d'intégration, Test de non-régression, Test de performance, Test de sécurité, Sévérité, Critères d'entrée et de sortie, Qui mène quel test, Environnements de test, Test Automation Tool, Tricentis). Frises : « Tests d'intégration et recette », « Tests de régression et recette ». Flux : chaque « Pour le DP » de la vue S/4HANA dit ce qu'il faut tester. Il manque la lecture du tableau de bord.

**Faits à vérifier.** Aucune date. Les seuils (taux de réussite, nombre d'anomalies bloquantes) dépendent du projet : à présenter comme exemples fictifs.

**Exemple fil rouge (fictif).** Recette de Calvane, semaine 6 : 140 anomalies ouvertes, 30 nouvelles par semaine, 20 clôturées. La courbe ne converge pas : à ce rythme, la date de fin ne tient pas.

---

### 7 · Gestion des stocks et inventaire · *Inventory management and physical inventory*

**Pourquoi, et quand.** Le stock est le point où la logistique et la finance se rejoignent : chaque mouvement est une écriture. Les flux du portail montrent l'entrée et la sortie, pas ce qui se passe entre les deux : transferts entre magasins, changements de statut (libre, en contrôle, bloqué), stocks spéciaux (consignation, stock chez un sous-traitant), mise au rebut, inventaire. Le DP en a besoin pour comprendre un écart de stock en hypercare et pour arbitrer la reprise du stock à la bascule. Situations : ateliers MM-IM, tests, inventaire de bascule, hypercare.

**À expliquer.**
1. Les types de stock (libre, en contrôle qualité, bloqué) et les stocks spéciaux (consignation fournisseur, stock chez le sous-traitant, stock client).
2. Les mouvements : entrée, sortie, transfert, changement de statut, mise au rebut ; chacun crée un **Document article**, et la plupart une écriture comptable.
3. La valorisation : prix standard ou prix moyen, rôle du **Material Ledger** obligatoire en S/4HANA (renvoi au schéma 3).
4. L'**Inventaire physique** : annuel, tournant, par emplacement ; l'écart et son écriture (déjà au zoom « Réception et rangement »).
5. Ce qui change en S/4HANA : **MATDOC**, stock calculé à la volée, applications Fiori de suivi du stock.

**Forme suggérée.** Un flux dans le gabarit existant, « La vie du stock » : six étapes (réception en contrôle, libération, transfert vers un autre magasin, mise au rebut d'une vanne abîmée, inventaire, écart), tableau du bas en vannes par type de stock, écritures en euros, vue ECC → S/4HANA.

**Existe déjà.** Glossaire : MM-IM, Document article, MATDOC, Inventaire physique, Emplacement, Material Ledger, Lot, SLED, FIFO. Zoom « Réception et rangement » (inventaire et écart de 2 vannes). Les types de stock et les stocks spéciaux ne sont nulle part.

**Faits à vérifier.** Codes de mouvement : ne pas les citer (le public n'en a pas besoin). Fonctions d'inventaire EWM et MM-IM : documentation de la version cible.

**Exemple fil rouge (fictif).** Sur les 1 238 vannes, 24 restent en contrôle qualité, 2 sont mises au rebut, 120 partent vers le magasin d'un autre site. Le tableau montre chaque statut ; la finance voit 1 000 € de mise au rebut.

---

### 8 · Gouvernance et qualité des données · *Data governance and data quality*

**Pourquoi, et quand.** La migration (sujet 3) répare les données une fois. La gouvernance les empêche de se dégrader ensuite. Sans propriétaire nommé par donnée, le programme découvre en hypercare qu'une fiche article créée la veille bloque une expédition, et personne n'est responsable. Le DP doit obtenir ces nominations du métier, souvent dès Prepare. Situations : lancement et gouvernance du programme, conception des processus de création des fiches, sortie d'hypercare.

**À expliquer.**
1. Les rôles : **Data owner** (décide), **Data steward** (fait respecter), créateur (saisit), et leur place dans le **RACI**.
2. Le cycle de vie d'une fiche : demande, création, validation, modification, blocage, archivage.
3. Les indicateurs de qualité : complétude, doublons, cohérence entre vues ; leur suivi avant et après le démarrage.
4. Les outils, en un mot : **Master Data Management**, SAP Master Data Governance (MDG), workflows de création.
5. Le lien avec un roll-out : données globales (gérées par le core model) et données locales (gérées par le site).

**Forme suggérée.** Une fiche courte, plus un petit schéma « le circuit d'une fiche article » (cinq étapes cliquables, avec un rôle par étape). Peut s'intégrer à la page du sujet 2 comme un onglet.

**Existe déjà.** Glossaire : Data owner, Data steward, Master Data Management, Master Data Manager, Données de base. Schéma des rôles (à vérifier s'il cite le data owner). Pas de vue d'ensemble.

**Faits à vérifier.** Nom et offres actuelles de SAP Master Data Governance (sur site, cloud) : sap.com, à vérifier avant publication.

**Exemple fil rouge (fictif).** Chez Alvéa, la fiche de la vanne est globale : le data owner central valide la création ; le site ne complète que la vue entrepôt.

---

### 9 · Autorisations et rôles · *Authorizations and roles*

**Pourquoi, et quand.** Les autorisations sont un classique des démarrages ratés : le lundi matin, le magasinier n'a pas le droit de confirmer la réception. Le chantier est souvent chiffré trop bas et lancé trop tard, parce qu'il dépend de la conception des processus et de l'organisation (sujet 1). En S/4HANA, il change de nature avec Fiori (rôles par application). Le DP doit en suivre le planning, les tests et la séparation des tâches. Situations : Explore (conception des rôles), Realize (tests avec les vrais rôles), go / no-go, audit.

**À expliquer.**
1. La chaîne : utilisateur, rôle métier, droits (quelles applications, sur quelles divisions ou quels entrepôts).
2. La séparation des tâches (SoD) : pourquoi un même utilisateur ne doit pas créer un fournisseur et payer sa facture ; qui contrôle.
3. Ce qui change en S/4HANA : rôles et catalogues Fiori (**Business Roles / Business Catalogs**) en plus des rôles classiques ; décision « qui garde SAP GUI » (renvoi au schéma 0, rangée 3).
4. Le calendrier : conception en Explore, construction en Realize, **tests avec les rôles réels** en UAT (pas avec des droits complets), attribution avant la bascule.
5. Les outils, en un mot : GRC Access Control et son successeur annoncé, gestion des identités.

**Forme suggérée.** Schéma interactif « de l'utilisateur à l'écran » : trois colonnes (personnes, rôles, droits) reliées pour le magasinier, l'acheteur, le comptable fournisseurs. Popup par élément ; une flèche rouge montre un conflit de séparation des tâches.

**Existe déjà.** Glossaire : Business Roles / Business Catalogs, Test de sécurité. Schéma 0, rangée 3 (« le chantier des rôles et habilitations est souvent sous-estimé »). Pas de page dédiée.

**Faits à vérifier.** SAP Access Control 12.0 : maintenance standard jusqu'à fin 2027, étendue jusqu'à fin 2030 selon un blog SAP citant la note 3326989 ; successeur annoncé « SAP GRC for SAP HANA » : à vérifier dans la note (lu le 01/12/2026). Fin de SAP Identity Management : à vérifier. Le terme « SoD » est absent du glossaire.

**Exemple fil rouge (fictif).** Chez Ternova, le rôle « Magasinier réception » donne l'application de réception pour la division du site et le numéro d'entrepôt du site, pas les autres. En UAT, le testeur l'utilise avec ce rôle, pas avec un compte à droits complets.

---

### 10 · Les trois familles de données · *The three kinds of data*

**Pourquoi, et quand.** C'est la porte d'entrée des sujets 1 à 3 et 8. Un DP débutant entend « donnée de base », « donnée de référence », « donnée transactionnelle », « paramétrage » sans savoir ce qui les distingue. Or elles ne se migrent pas de la même façon, ne vieillissent pas au même rythme et n'ont pas le même propriétaire. Situations : cadrage de la migration, premier comité de données.

**À expliquer.**
1. Organisationnelle : la charpente (société, division, entrepôt). Se paramètre, ne se migre pas. Change rarement.
2. De base : les fiches durables (article, Business Partner, nomenclature). Se migre, se gouverne. Change de temps en temps.
3. Transactionnelle : les documents du quotidien (commande, livraison, document article, facture). Seules les **Données ouvertes** se reprennent ; l'historique reste dans l'ancien système ou se convertit (brownfield).
4. Le paramétrage, à part : les règles du système (types de document, stratégies), qui vivent dans le transport et pas dans la migration.

**Forme suggérée.** Un schéma court, trois étages (organisationnelle en bas, de base au milieu, transactionnelle en haut), avec la vanne à chaque étage ; chaque étage renvoie à sa page (sujets 1, 2, 3).

**Existe déjà.** Glossaire : Données de base, Données ouvertes. « Données transactionnelles » et « Données organisationnelles » n'y sont pas.

**Faits à vérifier.** Aucun.

**Exemple fil rouge (fictif).** La division de Ternova (organisationnelle) porte la fiche de la vanne (de base), qui apparaît dans la commande d'achat de 1 240 vannes (transactionnelle).

---

## 3. Utiles

### 11 · Transferts entre sites (STO) · *Stock transfers between sites*

**Pourquoi, et quand.** Dès qu'un groupe a plusieurs sites, une partie du stock circule entre eux, parfois entre deux sociétés (facturation interne). C'est un flux à part : commande de transfert, livraison, sortie, stock en transit, entrée, et éventuellement facture interne. Il est souvent découvert tard en roll-out. Situations : conception d'un roll-out (Nordval), tests intersociétés, clôture (stock en transit).

**À expliquer.** (1) Transfert dans la même société ou entre sociétés. (2) Une étape ou deux étapes, et le stock en transit. (3) Les écritures et la facturation interne. (4) Le lien avec les deux entrepôts (expédition d'un côté, réception de l'autre). (5) Ce qui change en S/4HANA : à vérifier dans le catalogue des simplification items.

**Forme.** Flux dans le gabarit, avec deux couloirs « site émetteur » et « site récepteur ».

**Existe déjà.** Rien, sauf les zooms qui couvrent chaque bout séparément. Terme « STO » absent du glossaire.

**Faits à vérifier.** Changements S/4HANA sur le transfert intersociétés et le stock en transit (catalogue des simplification items, accès S-user).

**Exemple (fictif).** Nordval envoie 120 vannes de son site historique vers le nouveau site.

### 12 · Retours clients et fournisseurs · *Customer and supplier returns*

**Pourquoi, et quand.** Les retours sont rares en volume mais lourds en anomalies : la vanne revient, il faut la contrôler, décider (remettre en stock, réparer, détruire, renvoyer au fournisseur) et faire l'avoir. Ils croisent SD, MM, QM, EWM et la finance. Situations : ateliers O2C, tests de bout en bout, hypercare (avoirs en retard).

**À expliquer.** (1) Retour client : commande de retour, réception, contrôle, décision, avoir. (2) Retour fournisseur. (3) La gestion avancée des retours (Advanced Returns Management, ARM) de S/4HANA. (4) Le côté entrepôt (zone de retour, contrôle). (5) Pour le DP : le délai de l'avoir, vu par le client.

**Forme.** Flux dans le gabarit, zoom d'O2C.

**Existe déjà.** Rien.

**Faits à vérifier.** ARM est la base de l'élément de périmètre SAP Best Practices « Customer Returns » (BKP) selon SAP Learning (lu le 01/12/2026) ; statut d'ARM selon le mode de déploiement et la licence : à vérifier.

**Exemple (fictif).** Un client de Calvane renvoie 2 des 12 vannes ; une est remise en stock, l'autre détruite.

### 13 · Sous-traitance · *Subcontracting*

**Pourquoi, et quand.** L'entreprise envoie des composants à un sous-traitant, qui renvoie un produit transformé. Le stock reste à l'entreprise pendant qu'il est chez le sous-traitant : c'est une source fréquente d'écarts de stock et de valorisation. Situations : ateliers achats et production, tests, inventaire (stock chez le sous-traitant).

**À expliquer.** (1) La commande de sous-traitance et sa nomenclature. (2) L'envoi des composants et le stock chez le sous-traitant. (3) La réception du produit fini et la consommation des composants. (4) La facture de la prestation. (5) Ce qui change en S/4HANA : à vérifier.

**Forme.** Flux dans le gabarit, entre P2P et Plan-to-Produce.

**Existe déjà.** Rien. Terme absent du glossaire.

**Faits à vérifier.** Évolutions S/4HANA de la sous-traitance (cockpit, sous-traitance avancée) : documentation de la version cible.

**Exemple (fictif).** Ternova envoie 100 corps de vanne à un traiteur de surface ; il en renvoie 100 traités.

### 14 · Qualité de bout en bout (QM) · *End-to-end quality management*

**Pourquoi, et quand.** Le portail montre le contrôle à la réception (P2P étape 4, zoom réception). Il ne montre pas la qualité en production, les avis qualité (non-conformités) et le lien avec le fournisseur (réclamation). Pour un produit réglementé comme une vanne de carburant, la qualité conditionne la libération du stock. Situations : ateliers QM, tests, audits.

**À expliquer.** (1) Les déclencheurs du contrôle (réception, production, expédition). (2) **Lot de contrôle** et **Décision d'emploi** (déjà au glossaire). (3) L'avis qualité et la réclamation fournisseur. (4) QM et EWM : qui bloque le stock. (5) Pour le DP : un circuit qualité mal testé bloque du stock au démarrage.

**Forme.** Flux dans le gabarit.

**Existe déjà.** P2P étape 4, zoom réception étape 4, glossaire (QM, Lot de contrôle, Décision d'emploi).

**Faits à vérifier.** Évolutions QM en S/4HANA : à vérifier, sans doute faibles (cohérent avec l'impact « faible » de P2P étape 4).

**Exemple (fictif).** 24 vannes en contrôle ; 1 non conforme, avis qualité, réclamation au fournisseur.

### 15 · Lots, numéros de série et traçabilité · *Batches, serial numbers and traceability*

**Pourquoi, et quand.** Une vanne de carburant se trace : quel lot, quel numéro de série, livré à quel client. Une gestion par lot ou par série décidée tard oblige à reprendre fiches, stock et processus. Situations : conception, migration du stock (par lot), rappel produit.

**À expliquer.** (1) Lot et numéro de série : différence. (2) Où ils se saisissent (réception, production, expédition). (3) La traçabilité amont et aval. (4) La reprise du stock par lot à la bascule. (5) Pour le DP : décision à prendre en Explore, pas en Realize.

**Forme.** Schéma interactif « la vie d'un lot » (de la réception au client), avec une question « rappel produit : quels clients ? ».

**Existe déjà.** Glossaire : Lot, SLED, FIFO. Numéro de série absent.

**Faits à vérifier.** Aucune date.

**Exemple (fictif).** Le lot de 124 vannes d'une palette ; 12 numéros de série expédiés chez un client de Calvane.

### 16 · Fiori, rapports et analytique · *Fiori, reports and analytics*

**Pourquoi, et quand.** Le schéma 0 dit qu'il faut inventorier les rapports. Il ne dit pas comment. Le DP doit savoir ce qu'est un rapport opérationnel, une application analytique, un entrepôt de données, et qui décide de garder, remplacer ou supprimer. Situations : cadrage (inventaire), Explore (choix par rapport), démarrage (« où est mon rapport du lundi ? »).

**À expliquer.** (1) Fiori : launchpad, applications par rôle. (2) Trois étages du reporting : opérationnel dans S/4HANA (**Analytique embarquée**, vues CDS), entrepôt de données (**BW**, Datasphere), tableaux de bord (**SAP Analytics Cloud**). (3) L'offre de données actuelle de SAP (SAP Business Data Cloud, annoncée en février 2025). (4) La méthode d'inventaire des rapports. (5) Pour le DP : un responsable du reporting nommé.

**Forme.** Schéma interactif à trois étages + fiche « inventaire des rapports » (garder, remplacer, supprimer).

**Existe déjà.** Schéma 0, rangées 3 et 4. Glossaire : Fiori, BW, SAP Analytics Cloud, Analytique embarquée, Business Roles / Business Catalogs.

**Faits à vérifier.** SAP Business Data Cloud annoncée en février 2025 (SAP News, lu le 01/12/2026). Fin de maintenance de BW 7.5 et de BW on HANA : sources secondaires seulement, à vérifier.

**Exemple (fictif).** Ternova a 240 rapports spécifiques ; 90 remplacés par des applications standard, 60 supprimés, 90 gardés.

### 17 · Extensions : Clean Core, BTP, niveaux A à D · *Extensions: clean core, BTP, levels A to D*

**Pourquoi, et quand.** Le glossaire est très riche sur le Clean Core, et le schéma 0 l'explique en une rangée. Ce qui manque : l'aide à la décision pour un développement donné, et le nouveau modèle de SAP en quatre niveaux (A à D), publié en août 2025, qui remplace l'ancien modèle à trois niveaux. Le DP s'en sert en Design authority pour accepter ou refuser un développement. Situations : revue des écarts, comité d'architecture, budget de run.

**À expliquer.** (1) Les quatre niveaux A à D, avec leur conséquence sur les montées de version. (2) Les voies d'extension (Key User, ABAP Cloud, BTP). (3) Un arbre de décision « standard, extension, développement ». (4) Le coût de run d'un développement. (5) Les indicateurs à suivre (part de code par niveau).

**Forme.** Schéma interactif « quatre niveaux » + petit arbre de décision.

**Existe déjà.** Schéma 0, rangée 5 ; une vingtaine de termes du glossaire (Clean Core, Clean Core Quality Gates, 5 Golden Rules, BTP, ABAP Cloud, Key User Extensibility…). Le modèle A à D n'est nulle part.

**Faits à vérifier.** Niveaux A à D : SAP News, 12/08/2025 (lu le 01/12/2026, vérifié). Vérifier que les textes existants du portail (« trois niveaux » du schéma 0, rangée 5) restent cohérents : les trois voies d'extension du schéma 0 ne contredisent pas les quatre niveaux, mais une phrase de raccord est à prévoir.

**Exemple (fictif).** Le champ « numéro de certification » de la vanne (exemple du schéma 0) : niveau A s'il est ajouté par Key User Extensibility.

---

## 4. Accessoires

| Sujet | Pourquoi accessoire | Forme si un jour | Existe déjà | À vérifier |
|---|---|---|---|---|
| 18 · Maintenance (PM, Asset Management) · *Plant maintenance* | Hors du domaine logistique du DP ; utile si le périmètre inclut les pièces de rechange. | Flux « de la panne à la pièce consommée » | Glossaire : PM | Nom actuel du domaine dans S/4HANA (« Asset Management ») |
| 19 · Transport (SAP TM, LE-TRA) · *Transportation* | Utile si le transport est au périmètre ; LE-TRA est un compatibility pack. | Fiche | Glossaire : SAP TM, Unité de transport ; schéma 2 (LE-TRA) | Droit d'usage de LE-TRA hors contrat cloud (note 2269324) |
| 20 · Éditions et formulaires · *Output and forms* | Sujet de détail ; souvent sous-estimé, déjà signalé dans O2C étape 5. | Fiche | Glossaire : Output management, NAST, BRF+ | Output management en S/4HANA (simplification items) |
| 21 · Outils du programme · *Programme tools* | Utile au PMO, pas au contenu SAP. | Fiche | Glossaire : SAP Cloud ALM, SAP Solution Manager | Solution Manager 7.2 : maintenance standard jusqu'à fin 2027, étendue jusqu'à fin 2030 sur un périmètre réduit (support.sap.com, lu le 01/12/2026) |
| 22 · Après le démarrage : run et montées de version · *Run and upgrades* | Le run est couvert en partie (frises, glossaire). | Fiche | Glossaire : TMA / AMS, Montée de version, Niveaux de support | Rythme des versions (déjà vérifié dans `ecc-vs-s4hana.md`) |
| 23 · Archivage et volume de données · *Archiving and data volume* | Sujet technique ; déjà cité en schéma 0. | Fiche | Glossaire : Archivage, Data Volume Management | Aucun |

---

## 5. Faits datés lus le 01/12/2026

| Fait | Valeur | Source | Statut |
|---|---|---|---|
| PI/PO 7.5 : maintenance | Standard jusqu'à fin 2027 ; étendue optionnelle jusqu'à fin 2030 (+2 points) | SAP News, 08/2020, « Aligned extended maintenance commitments » : https://news.sap.com/2020/08/aligned-extended-maintenance-commitments/ ; blog SAP sur la maintenance de NetWeaver 7.5 : https://blogs.sap.com/t5/technology-blogs-by-sap/maintenance-strategy-for-sap-netweaver-7-5-fully-aligned-with-sap-business/ba-p/13456253 | Vérifié (résumés de recherche). Après 2030 : « rien de prévu » selon une source tierce (LeverX), à vérifier |
| Solution Manager 7.2 : maintenance | Standard jusqu'à fin 2027 ; étendue jusqu'à fin 2030 pour un périmètre limité, sans surcoût pour les clients en maintenance étendue de Business Suite 7 ; SAP recommande Cloud ALM | https://support.sap.com/solution-manager ; https://support.sap.com/en/alm/faq.html | Vérifié (résumés). Une source tierce (SAPinsider) parle d'un surcoût : à vérifier sur le contrat |
| Clean Core : quatre niveaux A à D | A : interfaces publiées et stables ; B : API classiques en plus ; C : accès à des objets internes ; D : non recommandé | SAP News, 12/08/2025 : https://news.sap.com/2025/08/extend-sap-s4hana-cloud-right-way-clean-clear/ | Vérifié (page lue) |
| Migration Cockpit | Application Fiori « Migrate Your Data » ; fichiers ou tables de staging, transfert direct depuis un système SAP ; LTMC remplacée selon la version | FAQ SAP Community : https://community.sap.com/topics/s4hana-migration-cockpit/faq ; KBA 2988692 (aperçu) | Principe vérifié ; version exacte de l'arrêt de LTMC : sources contradictoires, à vérifier |
| Numéro d'article à 40 caractères | Désactivé par défaut, à activer ; contraintes sur tranches de numéros et interfaces | Note SAP 2267140 (non publique) ; KBA 2796917 et 3694495 (aperçus) ; blog SAP Community sur le numéro d'article long | Sources secondaires : à vérifier dans la note |
| SAP Business Data Cloud | Annoncée en février 2025, avec Databricks ; regroupe Datasphere, SAP Analytics Cloud, BW | SAP News, 02/2025 : https://news.sap.com/2025/02/sap-databricks-open-bold-new-era-data-ai/ | Vérifié (résumé) |
| BW 7.5 et BW on HANA : fins de maintenance | 2027 et 2030 selon des sources tierces | PwC, SAP Press | À vérifier sur support.sap.com |
| SAP Access Control 12.0 | Standard jusqu'à fin 2027, étendue jusqu'à fin 2030 (note 3326989) ; successeur annoncé « SAP GRC for SAP HANA » | Blog SAP « GRC Tuesdays » : https://community.sap.com/t5/financial-management-blog-posts-by-sap/grc-tuesdays-announcing-sap-s-plans-for-a-next-generation-governance-risk/ba-p/13570506 | Résumé de recherche ; à vérifier dans la note |
| Retours : ARM | Base de l'élément de périmètre « Customer Returns » (BKP) | SAP Learning : https://learning.sap.com/learning-journeys/exploring-functions-and-innovations-in-sap-s-4hana-sales/managing-customer-returns_f224d287-07ad-41fe-9897-2eb2ee4b33dc | Principe vérifié ; licence et disponibilité par mode de déploiement : à vérifier |
| SAP Identity Management : fin | — | Non cherché à cette date | À vérifier |

Faits déjà vérifiés dans `contenus/ecc-vs-s4hana.md` (section 4) et réutilisables tels quels : échéances d'ECC, transition option, compatibility packs, MATDOC, rythme des versions S/4HANA.

---

## 6. Termes à ajouter au glossaire

Vérifiés absents de `glossaire.json` (331 termes) le 01/12/2026. Les définitions seront écrites dans le dossier de chaque sujet.

| Français | Anglais | Catégorie | Sujet |
|---|---|---|---|
| Structure organisationnelle | Organizational structure | data | 1 |
| Société | Company code | data | 1 |
| Division | Plant | data | 1 |
| Magasin | Storage location | data | 1 |
| Numéro d'entrepôt | Warehouse number | data | 1 |
| Organisation d'achat | Purchasing organization | data | 1 |
| Organisation commerciale | Sales organization | data | 1 |
| Point d'expédition | Shipping point | data | 1 |
| Fiche article | Material master | data | 2 |
| Fiche info-achat | Purchasing info record | data | 2 |
| Gamme | Routing | data | 2 |
| Données organisationnelles | Organizational data | data | 10 |
| Données transactionnelles | Transactional data | data | 10 |
| Paramétrage | Configuration (Customizing) | tech | 10 |
| EDI | EDI (Electronic Data Interchange) | tech | 5 |
| Type de stock | Stock type | proc | 7 |
| Stock spécial | Special stock | proc | 7 |
| SoD (séparation des tâches) | SoD (Segregation of duties) | tech | 9 |
| GRC | GRC (Governance, Risk and Compliance) | tech | 9 |
| MDG | MDG (SAP Master Data Governance) | data | 8 |
| STO (commande de transfert) | STO (Stock transport order) | proc | 11 |
| Stock en transit | Stock in transit | proc | 11 |
| ARM (gestion avancée des retours) | ARM (Advanced Returns Management) | proc | 12 |
| Sous-traitance | Subcontracting | proc | 13 |
| Avis qualité | Quality notification | proc | 14 |
| Numéro de série | Serial number | proc | 15 |
| Vue CDS | CDS view | tech | 16 |
| SAP Datasphere | SAP Datasphere | tech | 16 |
| SAP Business Data Cloud | SAP Business Data Cloud | tech | 16 |
| Niveaux du Clean Core (A à D) | Clean core levels (A to D) | tech | 17 |

---

## 7. Proposition d'ordre et questions pour Walid

**Ordre proposé.** Trois lots, du plus structurant au plus spécifique.
- Lot « Données » : sujets 10, 1, 2, 8 (une porte d'entrée et trois pages), puis 3 (migration). Raison : tout le reste s'appuie dessus, et rien ne les couvre aujourd'hui.
- Lot « Démarrer sans casse » : sujets 4 (cutover et hypercare), 6 (tests), 5 (interfaces), 9 (autorisations). Raison : ce sont les causes de démarrage raté ; ils répondent à B-003, B-005 et B-006.
- Lot « Flux complémentaires » : 7, 11, 12, 13, 14, 15, dans le gabarit des flux existant (coût de développement bas). Raison : ils complètent B-007.

**Questions.**
1. Retenez-vous cet ordre, ou voulez-vous commencer par un sujet vécu sur votre programme (par exemple le cutover) ?
2. Les sujets 10, 1 et 2 forment-ils une seule page à trois onglets, ou trois pages ? Recommandation : une porte d'entrée (10) et deux schémas (1, 2).
3. Le quiz (B-004) : voulez-vous que chaque dossier de sujet fournisse cinq questions dès maintenant, avant que le quiz existe ?
4. Les sujets accessoires 18 à 23 : les garder en liste d'attente, ou les écarter du portail ?
