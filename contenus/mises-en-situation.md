# Mises en situation · dossier de l'expert SAP

Version publiable des 13 jeux de rôle de `contenus/jeux-de-role-act.md`, corrigée selon `contenus/avis-expert-jeux-de-role.md`. Écrite le 21/12/2026. Français seulement (l'anglais viendra après, US-108). Site non touché.

Journal :
- 21/12/2026, expert SAP : retouche après le test persona-pm (`rapports/2026-12-21-lot-9-mises-en-situation.md`). Une « Phrase à retenir » par cas, 6 puces au plus ; temps longs coupés en paragraphes, sans changement de fond ; étape de la frise brownfield dans « Pages liées » ; « (fictif) » ajouté où il manquait ; C_ACT, TN10, Near-Zero Downtime, Custom Fields / Custom Logic, in-app expliqués ; termes créés passés de l'italique au gras ; RISE with SAP, SAP Cloud ALM, Comité de pilotage en gras ; arbitrage du `nomComplet` « In-app » (4.2).

Ce dossier fait foi pour le contenu du lot 9 : les pages le reprennent sans réécriture. Toute retouche de fond passe par l'expert SAP.

## 0. Règles du dossier

- **Sous-titre de la section** (proposé par persona-pm) : « Ce que vous répondez quand on vous met la pression ».
- **Introduction de la page** : « Treize cas construits, pas vécus. Ils entraînent au comité de pilotage et à l'entretien. Les cas servent aussi pour l'examen C_ACT (la certification SAP Activate pour chef de projet) : les lignes « Pour l'examen » le signalent. Entreprises et chiffres fictifs. »
- **Numéros.** Chaque cas garde le numéro du document source (1 à 13), comme le prévoient US-102 et US-105. La page range les cartes par phase (tableau ci-dessous), puis par numéro.
- **Entreprises.** Cas 1 à 11 et 13 : **Ternova** (fictif). Cas 12 : une filiale de distribution de **Calvane** (fictif). Aucune entreprise réelle : « ses grands clients » remplace les noms cités dans la source.
- **Chiffres.** Tous les chiffres des cas sont fictifs. Ils portent la mention « (fictif) » à leur première apparition dans le cas.
- **Règle ou usage.** Chaque ligne de « À retenir » commence par son statut : **Règle SAP** (écrite dans SAP Activate ou la documentation SAP), **Fait daté** (vérifié, avec sa date de lecture), **Usage** (pratique de terrain, pas une règle SAP), **À vérifier** (non tranché). Demande de persona-pm (B-013, rejoint B-005).
- **Pour l'examen.** Ce qui ne sert qu'à l'examen C_ACT est dans une ligne à part. Aucun renvoi au livre ACT100 par page ou par chapitre.
- **Glossaire.** Les termes en **gras** existent déjà dans `glossaire.json`, sous ce nom exact. Les termes à créer sont en *italique* : à passer en gras quand ils existeront (section 4). Dans les champs, ne garder le gras qu'à la première apparition par bloc. Les onze termes de 4.1 ont été créés : ils sont en gras depuis le 21/12/2026.
- **Phrase à retenir.** Chaque « À retenir » commence par une ligne `> Phrase à retenir : …` : une phrase, 25 mots au plus. Les puces (6 au plus) donnent le détail.
- **Paragraphes.** Dans un temps de la réponse, un retour à la ligne simple sépare deux paragraphes courts.
- **Pages liées.** 1 à 3 clés de `documents.json` par cas, dans l'ordre d'affichage. `tst` (sous-lot 8b) n'existe pas encore : à poser seulement quand la page sera publiée.

### Ternova pour ces cas

Ternova (fictif) est l'entreprise de la frise brownfield : un distributeur de pièces, sur ECC depuis 2009, converti en S/4HANA en cloud privé avec **RISE with SAP**. Mêmes codes que le reste du portail : entrepôt central TN10, atelier kits TN20. Pour les cas, on ajoute trois agences régionales, dont une au Maroc : cinq sites en tout, tous fictifs. Ternova vend notamment des pièces de rechange, comme la vanne de carburant du fil rouge, à de grands clients industriels exigeants.

Les cas reprennent Ternova, mais ne suivent pas pas à pas la chronologie de la frise : chaque cas a ses propres chiffres. Le cas 3 se passe dans le second projet de Ternova, le passage de l'entrepôt de LE-WM à EWM, que la frise annonce en Run.

### Les cas par phase (ordre d'affichage)

| Phase | Cas | Interlocuteur (étiquette) | Titre court | Contexte en une ligne (carte) |
|---|---|---|---|---|
| Discover | 1 | DSI | Le cloud public en gardant l'ECC | Ternova · avant le choix du chemin |
| Prepare | 4 | Architecte | Pas des outils SAP | Ternova · RISE · conversion |
| Prepare | 6 | Achats | Un prix ferme, tout de suite | Ternova · RISE · conversion · agile |
| Explore | 3 | Métier | Le fit-to-standard refusé | Ternova · projet EWM |
| Explore | 9 | Métier | Big bang ou par vagues | Ternova · RISE · conversion · 5 sites |
| Explore | 10 | Contrôle de gestion | Les données et l'historique | Ternova · RISE · conversion |
| Realize | 2 | Sponsor | Sauter l'UAT | Ternova · RISE · conversion · go-live à 5 semaines |
| Realize | 5 | DAF | Le correctif perdu | Ternova · RISE · conversion · gel de l'ECC |
| Realize | 8 | DG | Le nouveau directeur général | Ternova · RISE · conversion · sprint 4 sur 8 |
| Realize | 11 | Site | La résistance au changement | Ternova · agence du Maroc · go-live à 2 mois |
| Deploy | 7 | Exploitation | La sortie d'hypercare | Ternova · 6 semaines après le go-live |
| Run | 12 | DSI | Clean Core en cloud public | Filiale de Calvane · cloud public |
| Run | 13 | DSI | L'upgrade « purement technique » | Ternova · RISE · montée de version |

Le cas 9 est rangé en Explore : il se passe à la fin d'Explore, avant la quality gate vers Realize.

---

## 1. Les treize cas

### Cas 1 · Le DSI qui veut le cloud public en gardant son ECC

- Phase : Discover
- Interlocuteur : DSI
- Pages liées : `s0`, `brown?etape=s1`, `green`

**Le cas.** Ternova (fictif) tourne sur un ECC 6.0 depuis 2009. Le système est très spécifique : environ 1 500 objets de code maison (fictif). Le contrat d'étude avec l'intégrateur est signé. Premier atelier de cadrage avec le DSI.

**Les questions du DSI**
1. « Ma direction générale veut S/4HANA en cloud public. Elle veut garder notre ECC tel quel, nos développements et nos processus, et être en production dans 9 mois (fictif). Comment vous faites ça ? »
2. « Je ne vais pas remonter au comité de direction avec un simple non. Avec nos 1 500 développements, vous tenez les 9 mois, oui ou non ? »
3. « Quelles options je présente à mon DG, avec avantages et inconvénients ? Si on renonce à nos développements, le cloud public redevient possible ? Votre analyse prend combien de temps, et qui faut-il mobiliser ? »

**La réponse modèle**

*Ce que je reconnais.* « Votre direction a raison de vouloir le cloud. Et le calendrier presse : la maintenance standard d'ECC s'arrête fin 2027. Je ne vous dirai pas non. Mais l'ECC tel quel, vos développements, le cloud public et neuf mois ne tiennent pas ensemble. Je vous donne quatre options pour votre DG. »

*Ma position.* « Un : **RISE with SAP**, en cloud privé, avec une conversion. C'est du cloud et un contrat unique. Vous gardez développements et historique. Le risque porte sur le délai et le coût d'adaptation du code.
Deux : le cloud public, avec une nouvelle implémentation. On repart du standard. On reprend les données de base et les données ouvertes, pas l'historique. C'est souvent le coût d'exploitation le plus bas, mais c'est une vraie transformation. Neuf mois pour cinq sites, je n'y crois pas.
Trois : une transition sélective en cloud privé. On garde une partie de l'historique, on nettoie le reste.
Quatre : déplacer d'abord votre ECC tel quel en cloud privé, puis convertir plus tard. C'est la seule façon de garder l'ECC tel quel dans le cloud. Ce n'est pas une destination, c'est un sursis, à prix majoré.
Si vous renoncez à vos développements, le cloud public reste une nouvelle implémentation : on ne convertit pas un ECC en cloud public. Et il faut vérifier que le standard couvre votre métier.
Sur les neuf mois, je ne m'engage pas aujourd'hui. Avec 1 500 objets spécifiques, c'est très risqué. »

*Ce que je propose.* « Trois à quatre semaines d'analyse (ordre de grandeur de terrain) : le **SAP Readiness Check**, le tri du code spécifique, la couverture du standard.
Il me faut un responsable IT, vos responsables de processus et deux demi-journées de votre temps. Je reviens avec un chiffrage par option et une recommandation. La décision se prend en comité de direction. »

**Qui décide.** Le comité de direction choisit le chemin, sur la base de l'analyse. Le DSI porte la recommandation. L'intégrateur éclaire le choix, il ne le fait pas.

**Ce que je ne promets jamais en séance.** Un délai ou une date de go-live avant l'analyse.

**À retenir**
> Phrase à retenir : D'ECC vers le cloud public, pas de conversion, seulement une nouvelle implémentation ; et aucun délai promis avant l'analyse.
- Règle SAP : d'ECC vers le cloud public, pas de conversion. Seule la nouvelle implémentation (**Greenfield**) est possible. Le cloud privé (**RISE with SAP**) accepte une conversion (**Brownfield**). Voir **Cloud public / Cloud privé**.
- Règle SAP : une nouvelle implémentation peut reprendre des données d'ECC (**Migration Cockpit**, transfert direct de certains objets). On ne repart pas de rien côté données de base. Le périmètre du transfert direct change à chaque version.
- Règle SAP : le chemin se choisit en Discover et se confirme en Prepare. Pas dans les ateliers d'Explore.
- Fait daté : maintenance standard d'ECC jusqu'au 31/12/2027 ; **Maintenance étendue** payante jusqu'à fin 2030 ; au-delà, la **Transition option** de 2031 à 2033, et jusqu'à fin 2035 sous conditions, réservée aux systèmes déplacés en cloud privé avant fin 2030 (lu le 26/11/2026, dossier ECC / S/4HANA).
- Usage : « souvent le coût d'exploitation le plus bas » pour le cloud public. Le coût total dépend du volume de transformation, de la conduite du changement et des licences.
- À vérifier : la couverture du standard pour le métier de Ternova, processus par processus, dans le SAP Signavio Process Navigator.

**Pour l'examen.** Cloud public : New Implementation seulement. Cloud privé : New Implementation, System Conversion ou Selective Data Transition (**SDT**).

---

### Cas 2 · La sponsor qui veut sauter l'UAT

- Phase : Realize
- Interlocuteur : Sponsor
- Pages liées : `brown?etape=s11`, `basc` ; `tst` quand la page sera publiée (sous-lot 8b)

**Le cas.** Ternova (fictif), **RISE with SAP** en cloud privé, conversion, fin de Realize. Les tests d'intégration (**SIT**) ont 3 semaines de retard (fictif). 40 anomalies sont ouvertes, dont 6 bloquantes sur l'assemblage des kits (fictif). L'**UAT** devait durer 3 semaines (fictif). Le go-live est prévu dans 5 semaines (fictif), sur un week-end prolongé de mai.

**Les questions de la sponsor**
1. « Le go-live n'est pas négociable : nos grands clients sont prévenus. Mes équipes sont en pleine activité. La recette, on la saute, ou on la fait en une semaine : vos consultants ont testé. Les anomalies, vous les corrigerez après. Vous me confirmez la date ? »
2. « Il me faut une position aujourd'hui, pas dans une semaine. Pourquoi vos consultants ne feraient pas la recette à la place de mes équipes ? Et votre renfort, vous allez me le facturer ? Le retard vient de chez vous. »

**La réponse modèle**

*Ce que je reconnais.* « Vos équipes sont en pleine activité et vos clients attendent la date. Je l'entends. Et une partie du retard vient de chez nous. »

*Ma position.* « Je ne peux pas recommander un démarrage avec 6 anomalies bloquantes sur l'assemblage des kits. L'UAT, c'est votre acceptation, signée à la **Quality gate**. Mes consultants ne peuvent pas valider leur propre travail à votre place. »

*Ce que je propose.* « Pour ménager vos équipes : une UAT ciblée de 7 jours sur les scénarios critiques, avec 2 ou 3 key users par flux. Mes équipes préparent scripts et données et les accompagnent.
En parallèle, on prépare deux options pour un **Comité de pilotage** exceptionnel cette semaine. Un : démarrer à la date, avec un contournement manuel validé pour chaque flux pas prêt. Deux : décaler de quelques semaines, sans contournement. Pour chacune : le coût, le risque, l'impact sur vos clients.
Sur le renfort, je regarde d'où vient le retard. Ce qui relève de nous, nous l'absorberons. Je vous le confirme jeudi. »

**Qui décide.** La sponsor et ses key users signent l'UAT. Le comité de pilotage arbitre la date et le périmètre, puis prononce le **Go / no-go**. Le directeur de programme prépare les options, il ne tranche pas.

**Ce que je ne promets jamais en séance.** La date de go-live. Un renfort gratuit ou facturé : l'argent se confirme après analyse, pas en séance.

**À retenir**
> Phrase à retenir : L'UAT appartient au métier : on ne la saute pas, on la cible, et le comité de pilotage arbitre la date.
- Usage : zéro anomalie bloquante au go-live. C'est un critère usuel, à écrire dans les **Critères d'entrée et de sortie** du projet ; ce n'est pas une règle écrite de SAP Activate.
- Règle SAP : l'UAT est faite et signée par le métier.
- Règle SAP : le comité de pilotage arbitre le périmètre et le planning.
- Règle SAP : une conversion fait basculer tout le système d'un coup. « Réduire le périmètre » ne veut pas dire laisser une partie dans l'ECC : on démarre avec des contournements.
- Usage : UAT ciblée de 7 jours, 2 ou 3 key users par flux : exemples de terrain.

**Pour l'examen.** L'UAT est menée par le métier ; elle conditionne le passage de la quality gate de fin de Realize.

---

### Cas 3 · Le responsable métier qui refuse le fit-to-standard

- Phase : Explore
- Interlocuteur : Métier
- Pages liées : `s2`, `outb`, `roles`

**Le cas.** Après sa conversion, Ternova (fictif) lance un second projet : passer son entrepôt central (TN10, son numéro d'entrepôt dans SAP) de **LE-WM** à l'**EWM embarqué**. Phase Explore de ce projet. Après deux ateliers de **Fit-to-standard**, le directeur supply chain bloque tout. Il demande 23 écarts (fictif), dont un processus de préparation de commandes entièrement spécifique et 15 états de reporting maison. Ses key users n'osent pas le contredire.

**Les questions du responsable de processus**
1. « Votre standard ne connaît rien à nos clients. Notre préparation de commandes nous donne 98 % de taux de service (fictif) chez nos grands clients. Je veux notre processus tel quel, avec mes 15 états. Sinon, je vais voir la sponsor. »
2. « Votre Clean Core, c'est votre problème technique. Si je perds deux points, c'est ma tête qui saute. Le processus, c'est moi qui le porte : c'est moi qui décide, pas un comité. Prouvez-moi que votre standard tient la route chez nous. »

**La réponse modèle**

*Ce que je reconnais.* « Vous avez raison sur deux points. Votre 98 % est l'objectif numéro un. Et c'est vous le **Process owner** : vous décidez de votre processus. »

*Ma position.* « Je ne vous demande pas de me croire sur parole. Mais un **Écart** au standard ne se décide pas seul : il coûte à chaque montée de version. Si un écart reste nécessaire, vous le défendez devant le comité des écarts. Ce comité juge son coût dans la durée, pas votre métier. »

*Ce que je propose.* « La semaine prochaine, on rejoue trois de vos scénarios de préparation les plus critiques dans le standard EWM, avec un jeu de vos données. Si le standard ne tient pas, l'écart est justifié, et vous le défendez vous-même.
Vos 23 écarts, on les trie ensemble. Contrainte client ou légale : on garde, avec une extension propre. Habitude : on en discute. Pour vos 15 états, on regarde d'abord ce que donnent les applications standard.
Et j'inscris le 98 % comme critère de go-live : on ne démarre pas en dessous. Si vous voulez voir la sponsor, allons-y ensemble, avec ce plan. »

**Qui décide.** Le process owner décide de son processus. Chaque écart est validé par l'instance **Clean Core** du programme (**Solution Standardization Board** ou **Design authority**), qui juge sa faisabilité et son coût dans la durée. Le comité de pilotage le finance.

**Ce que je ne promets jamais en séance.** D'accepter un écart. Que le standard « fera aussi bien » avant la démonstration.

**À retenir**
> Phrase à retenir : Le process owner décide de son processus, mais chaque écart se défend, preuve à l'appui, devant la gouvernance Clean Core.
- Règle SAP : le process owner décide du processus. L'écart passe par la gouvernance Clean Core, puis le comité de pilotage le finance.
- Règle SAP : passer de LE-WM à EWM, c'est une nouvelle mise en œuvre de l'entrepôt, même dans un système déjà converti. Le fit-to-standard EWM est un vrai fit-to-standard, pas un delta.
- Fait daté : sous contrat cloud (RISE), LE-WM garde un droit d'usage jusqu'à fin 2030. C'est un sursis, pas une cible. Classement exact de LE-WM à confirmer dans la note SAP 2269324 (lu le 26/11/2026, dossier ECC / S/4HANA).
- Usage : parler d'abord le langage de l'interlocuteur (son taux de service), puis la règle.
- Usage : rejouer des scénarios « avec un jeu de vos données » suppose un bac à sable EWM déjà configuré et chargé.

**Pour l'examen.** Les ateliers de fit-to-standard ont lieu en Explore. Le Solution Standardization Board valide chaque écart, en s'appuyant sur les **5 Golden Rules**.

---

### Cas 4 · L'architecte qui ne veut pas des outils SAP

- Phase : Prepare
- Interlocuteur : Architecte
- Pages liées : `brown?etape=s2`, `act`

**Le cas.** Ternova (fictif), fin de Prepare. Le contrat **RISE with SAP** de Ternova comprend une partie de **SAP Signavio** et de **SAP LeanIX** ; le périmètre exact se lit dans le bon de commande. **SAP Cloud ALM** est fourni avec l'**Enterprise Support** et avec les abonnements cloud, dont RISE. Mais l'équipe tient son backlog dans un outil de tickets, ses processus dans un logiciel de dessin, et l'architecte d'entreprise sa cartographie dans un tableur depuis dix ans.

**Les questions de l'architecte**
1. « Pourquoi trois nouveaux outils ? Ils se recouvrent : on va saisir trois fois les mêmes informations. À quoi sert chacun, et pourquoi je ne garderais pas mes outils ? »
2. « "C'est déjà payé" n'est pas un argument. Pourquoi pas notre outil de tickets à la place de Cloud ALM ? Et les jalons, les dates de mise en production de chaque application, je les saisis où ? J'en ai besoin dans ma cartographie. »

**La réponse modèle**

*Ce que je reconnais.* « Vous avez raison : que ce soit payé ne justifie rien. Et votre tableur, c'est dix ans de connaissance. »

*Ma position.* « Ce qui compte, c'est la traçabilité. Chaque type de donnée a un seul outil maître et s'affiche dans les autres. Les applications dans **SAP LeanIX**. Les processus dans **SAP Signavio**. Les exigences et les tests dans **SAP Cloud ALM**.
Cloud ALM est relié aux processus SAP, aux tests et aux transports. C'est ce qui nous permet de prouver qu'un processus est testé avant le go-live. »

*Ce que je propose.* « On importe votre tableur une fois dans LeanIX. Vous en restez la propriétaire. Le cycle de vie des applications, décommissionnement compris, se gère là.
Les projets et leurs jalons sont tenus dans Cloud ALM. Une fois la liaison paramétrée, ils alimentent les fiches projet de LeanIX : vous voyez les jalons du projet dans votre cartographie, reliés aux applications concernées.
Si vos développeurs tiennent à leur outil de tickets, on étudie une synchronisation, avec un seul maître pour les exigences : Cloud ALM.
Je vous propose un pilote sur la logistique avant Explore, et deux demi-journées de formation pour votre équipe. »

**Qui décide.** L'architecte d'entreprise décide de son référentiel d'applications. Le comité de pilotage tranche l'outillage du programme, avec son coût.

**Ce que je ne promets jamais en séance.** Qu'un outil est « inclus » sans avoir lu le bon de commande. Qu'une synchronisation marche « automatiquement » sans paramétrage.

**À retenir**
> Phrase à retenir : Un seul outil maître par type de donnée : applications dans LeanIX, processus dans Signavio, exigences et tests dans Cloud ALM.
- Usage : un seul outil maître par type de donnée, les autres affichent.
- Fait daté : **RISE with SAP** comprend un « starter pack » Signavio limité. Depuis avril 2025, l'offre SAP Cloud ERP Private annonce aussi des capacités LeanIX et Signavio. Le périmètre dépend du contrat et de sa date (lu le 21/12/2026).
- Fait daté : de **SAP Cloud ALM** vers **SAP LeanIX**, la synchronisation remonte les projets et leurs jalons (statut, phase, jalons) dans les fiches projet de LeanIX. Elle demande le produit LeanIX « Architecture and Road Map Planning » (lu le 21/12/2026).
- À vérifier : si la synchronisation met à jour d'elle-même les dates de cycle de vie de chaque application.
- À vérifier : la nature exacte de l'intégration standard entre Cloud ALM et un outil de tickets du marché.
- Usage : pilote et durée de formation, exemples de terrain.

**Pour l'examen.** Cloud ALM porte exigences et tests ; LeanIX est maître du cycle de vie des applications ; les jalons vont de Cloud ALM vers LeanIX.

---

### Cas 5 · La DAF, le correctif perdu et le retrofit

- Phase : Realize
- Interlocuteur : DAF
- Pages liées : `brown?etape=s9`, `o2c`, `basc`

**Le cas.** Ternova (fictif), **RISE with SAP** en cloud privé, conversion, en plein Realize. Go-live dans 4 mois (fictif). Un gel des évolutions de l'ECC est en place depuis 3 mois (fictif) : urgences et obligations légales seulement, chacune reportée dans S/4HANA par **Retrofit**. Un correctif de juin sur le calcul du prix des pièces de rechange, dont la vanne de carburant, n'a jamais été reporté. Il est découvert par hasard en tests d'intégration. La directrice financière demande 12 évolutions dans l'ECC (fictif), dont 3 liées à la **Facturation électronique**.

**Les questions de la DAF**
1. « Vous avez perdu une correction sur nos prix : on aurait facturé faux à nos grands clients au démarrage. Comment vous me garantissez que ça ne se reproduira pas ? Et qu'est-ce que vous faites de mes 12 demandes ? »
2. « Que faites-vous d'ici votre plan pour vérifier qu'aucune autre correction n'a été perdue ? Si vous faites mes 12 demandes dans l'ECC, chacune devra être refaite dans S/4HANA : je paie deux fois et je prends deux fois le risque. Il n'y a pas mieux ? »

**La réponse modèle**

*Ce que je reconnais.* « Vous avez raison. C'est un défaut de notre processus, pas un hasard. J'en prends la responsabilité. »

*Ma position.* « Faire vos 12 demandes dans l'ECC, c'est payer deux fois et reprendre le même risque. Les 3 demandes sur la facturation électronique sont légales : elles passent dans l'ECC, avec un retrofit suivi et testé. Celles qui peuvent attendre le go-live, on les développe directement dans S/4HANA, une seule fois. »

*Ce que je propose.* « Dès cette semaine, on rapproche toutes les modifications faites dans l'ECC depuis juin avec ce qui existe dans S/4HANA, **Transport** par transport. Votre équipe valide les écarts côté finance. Vous avez le résultat vendredi, et le plan de correction du processus lundi.
Les autres demandes, on les regarde ensemble demain, chacune avec son coût de **Double maintenance**. On tranche au prochain comité. »

**Qui décide.** La DAF dit quelles demandes sont urgentes pour le métier. Le comité de pilotage accorde les exceptions au gel. L'intégrateur répond du processus de retrofit.

**Ce que je ne promets jamais en séance.** Qu'aucune autre correction n'a été perdue, avant le rapprochement.

**À retenir**
> Phrase à retenir : Pendant le gel des évolutions de l'ECC, seules les urgences et les obligations légales y passent, chacune avec un retrofit suivi et testé.
- Usage : face à une erreur, assumer, sécuriser l'existant, puis corriger le processus.
- Règle SAP : le retrofit reporte dans le paysage du projet les corrections faites dans le **Paysage de maintenance**, pendant la double maintenance.
- Usage : le « gel des évolutions de l'ECC » est une pratique de terrain, pas un terme de SAP Activate. À ne pas confondre avec le **Gel** de la bascule.
- Fait daté : réforme française de la facturation électronique. Depuis le 01/09/2026, toutes les entreprises doivent pouvoir recevoir des factures électroniques ; les grandes entreprises et les ETI doivent aussi les émettre. Émission pour les PME et micro-entreprises au 01/09/2027 (impots.gouv.fr et economie.gouv.fr, lus le 21/12/2026 par l'expert SAP). Pour Ternova, l'obligation court déjà.

**Pour l'examen.** Double maintenance et retrofit : synchroniser le paysage du projet avec le paysage de maintenance.

---

### Cas 6 · Le directeur des achats qui veut un prix ferme

- Phase : Prepare
- Interlocuteur : Achats
- Pages liées : `brown?etape=s2`, `roles`

**Le cas.** Ternova (fictif). Le chemin est validé : **RISE with SAP** en cloud privé, conversion. Le programme sera conduit en agile. L'intégrateur doit remettre son offre. Le SAP Readiness Check a compté 1 500 objets spécifiques, dont environ 600 inutilisés, à supprimer (fictif). Restent environ 900 objets à adapter. Le périmètre exact ne sera connu qu'à la fin d'Explore.

**Les questions du directeur des achats**
1. « Je veux un forfait global, prix ferme, de Prepare jusqu'à la fin de l'hypercare : mon conseil ne veut pas de surprise. La régie, c'est hors de question. Et l'agile n'est pas mon problème. Quel prix ferme, et sur quoi vous engagez-vous ? »
2. « Des consultants à 700 euros par jour (fictif) pendant 4 semaines, c'est de la régie. Une fois les ateliers finis, je serai coincé chez vous : qu'est-ce qui m'empêche de recevoir un chiffrage gonflé ? Et vos prérequis, je veux les connaître maintenant. »

**La réponse modèle**

*Ce que je reconnais.* « Votre conseil ne veut aucune surprise : c'est légitime. Je ne vous proposerai pas de **Régie**. »

*Ma position.* « Un prix ferme global aujourd'hui serait soit gonflé par prudence, soit faux. Le périmètre des 900 objets et des écarts se décide en Explore. »

*Ce que je propose.* « Trois engagements fermes.
Un : Explore au **Forfait**. Le nombre d'ateliers est calculé sur le périmètre des processus touchés par la conversion. Livrables : le **Backlog** priorisé et un chiffrage ferme de Realize, sous 10 semaines.
Deux : on signe dès maintenant un catalogue de prix par écart : simple, moyen, complexe. Le chiffrage de Realize ne fera qu'appliquer ce catalogue : je ne pourrai pas le gonfler.
Trois : à la fin d'Explore, vous êtes libre de continuer avec nous ou non.
Mes prérequis : des key users nommés et disponibles deux jours par semaine pendant Explore, une décision sur chaque écart sous 5 jours, l'accès aux systèmes dès la fin de Prepare. Je vous envoie la proposition détaillée vendredi. »

**Qui décide.** Les achats négocient le contrat. La direction signe l'enveloppe. L'intégrateur fixe ses conditions et ses prérequis.

**Ce que je ne promets jamais en séance.** Un prix global ferme sur un périmètre inconnu. Une remise improvisée.

**À retenir**
> Phrase à retenir : Pas de prix ferme sur un périmètre inconnu : Explore au forfait, un catalogue de prix par écart, puis un chiffrage ferme de Realize.
- Règle SAP : les ateliers de conception ont lieu en Explore, pas en Prepare. En conversion, ils portent surtout sur ce qui change (écarts, nouveautés, simplification items), pas sur tous les scope items comme en nouvelle implémentation.
- Règle SAP : SAP Activate décrit plusieurs **Contrats combinés**. Deux servent ici. Un forfait par phase : on peut changer d'intégrateur entre deux phases. Un contrat-cadre plus un forfait par release, epic ou sprint : adapté à l'agile.
- Usage : le catalogue de prix par écart est une pratique de terrain.
- Usage : 10 semaines, 5 jours, deux jours par semaine, 700 euros par jour : exemples fictifs, pas des chiffres SAP.

**Pour l'examen.** Forfait par phase ; contrat-cadre vide plus forfait par release, epic ou sprint pour l'agile.

---

### Cas 7 · La sortie d'hypercare et le support SAP

- Phase : Deploy
- Interlocuteur : Exploitation
- Pages liées : `hyp`, `basc`, `brown?etape=q4`

**Le cas.** Ternova (fictif) est en production depuis 6 semaines (fictif). L'**Hypercare** devait se terminer vendredi. Il reste 25 anomalies ouvertes, aucune bloquante : 18 mineures et 7 moyennes (fictif). Les consultants d'hypercare quittent le projet lundi. Les équipes de Ternova ont ouvert 12 tickets chez SAP (fictif), et SAP en a renvoyé la moitié comme relevant du « consulting ».

**Les questions du responsable de l'exploitation**
1. « Je ne signe pas la fin de l'hypercare vendredi : vous partez en me laissant 25 anomalies. On sort de l'hypercare quand il n'y a plus de bug, point. Et SAP a rejeté la moitié de nos 12 tickets en disant que c'était du consulting, alors qu'on paie le support Enterprise. Qu'est-ce que vous me proposez ? »
2. « Si les 7 anomalies moyennes ne sont pas corrigées jeudi, vous partez quand même ? Les 18 mineures, si je les accepte, qui les corrige ensuite ? Et vos "outils SAP", c'est trop vague : mes gars ont une question demain matin sur une transaction, ils font quoi, concrètement ? »

**La réponse modèle**

*Ce que je reconnais.* « Vous avez raison sur un point : vos équipes ne sont pas encore autonomes. C'est ça, le vrai sujet. »

*Ma position.* « Sortir de l'hypercare ne veut pas dire zéro bug. Cela veut dire que votre exploitation accepte de prendre en charge ce qui reste. Mon travail, c'est de vous mettre en état de l'accepter.
Et SAP applique sa règle : un défaut du logiciel, c'est du support ; une question "comment faire ?", c'est du consulting. »

*Ce que je propose.* « Pour les 7 moyennes, j'ai l'estimation ce soir. Si ça dépasse vendredi, je garde deux consultants la semaine prochaine, avec un plan validé en comité. On gèle aujourd'hui le backlog d'hypercare : ce qui arrive ensuite passe dans le circuit normal.
Les 18 mineures, on les passe en revue ensemble jeudi. Celles que vous acceptez passent à votre support applicatif, interne ou chez nous.
Pour demain matin : un défaut du logiciel, c'est un ticket SAP via **SAP for Me**. Une question "comment faire ?" : d'abord **Guided Answers**, la base de connaissances de SAP et la documentation de formation ; puis vos key users ; puis un expert externe validé par SAP (**Canaux d’expert SAP**), ou nous.
Je vous fais une fiche d'une page avec ce circuit, et deux sessions de transfert de connaissances avant lundi. »

**Qui décide.** L'exploitation accepte, ou non, les anomalies restantes : sans son accord, pas de sortie. Le comité de pilotage prononce la sortie de Deploy.

**Ce que je ne promets jamais en séance.** Une date de correction des 7 moyennes avant l'estimation. Que SAP traitera les questions de consulting.

**À retenir**
> Phrase à retenir : Sortir de l'hypercare, ce n'est pas zéro bug : c'est l'exploitation qui accepte de prendre en charge ce qui reste.
- Règle SAP : **Sortie d’hypercare**. Les critères de sortie sont atteints et l'exploitation accepte les problèmes restants. C'est une condition pour sortir de Deploy.
- Règle SAP : **Support vs Consulting**. Défaut du logiciel : support. « Comment faire ? » ou aide à la configuration : consulting.
- Usage : geler le backlog d'hypercare à une date fixée.
- À vérifier : l'organisation du support après le go-live se prépare en Realize ; qu'elle soit un critère de sortie nommé de Realize reste à vérifier dans le SAP Activate Roadmap Viewer.

**Pour l'examen.** Support contre consulting ; sortie d'hypercare comme condition de sortie de Deploy.

---

### Cas 8 · Le nouveau directeur général

- Phase : Realize
- Interlocuteur : DG
- Pages liées : `roles`, `brown?etape=s9`

**Le cas.** Ternova (fictif), milieu de Realize, sprint 4 sur 8 (fictif). Le budget dépasse de 12 % la prévision (fictif) : 40 écarts ont été acceptés en Explore au lieu des 25 prévus. Le directeur général qui avait lancé le programme est parti. Son remplaçant arrive de l'automobile, où il a vécu un projet ERP raté. Il reçoit le directeur de programme 15 minutes avant le comité de direction.

**Les questions du directeur général**
1. « J'ai vécu un projet ERP avec deux ans de retard et le double du budget. Pour moi, l'agile, c'est souvent une façon élégante de dire qu'on ne sait pas où on va. Et vous êtes déjà à +12 %. »
2. « Qui décide quoi sur ce programme ? »
3. « Comment je sais, moi, que vous êtes sur la bonne trajectoire ? »
4. « Pourquoi je ne devrais pas tout arrêter pour faire un audit ? »

**La réponse modèle**

*Ce que je reconnais.* « Vous avez raison de poser ces questions maintenant. Et vous avez raison de vous méfier d'un +12 %. »

*Ma position.* « Qui décide : vous siégez au niveau le plus haut, l'**Executive Board**. Il finance et fixe le cap. En dessous, le **Comité de pilotage** approuve tout changement de budget, de planning ou de périmètre.
Le comité opérationnel et le comité d'intégration coordonnent les équipes. Les réunions courantes gèrent le quotidien. Les responsables métier décident de leurs processus : c'est un rôle, pas un niveau.
Les +12 % ne sont pas une dérive cachée. Le comité de pilotage a financé 40 écarts au lieu de 25, et chaque décision est tracée. Chaque écart coûte aussi en tests, et à chaque montée de version.
L'agile, ici, n'est pas du flou. La date et le budget ont été fixés à la fin d'Explore, avec le **Plan de release** validé à la quality gate. Ce qui bouge, c'est le contenu des sprints. Jamais la date sans décision du comité. »

*Ce que je propose.* « On revoit ensemble les 40 écarts : certains peuvent être reportés après le go-live. Vous recevrez chaque mois cinq indicateurs : avancement par sprint, budget consommé contre travail réalisé, taux de tests réussis, risques principaux, prochaine quality gate.
L'audit est votre droit. Mais arrêter coûterait plus cher que vérifier en continuant. Je vous propose une revue indépendante de deux semaines, sans arrêter les équipes, et une réestimation complète du reste à faire au prochain comité. »

**Qui décide.** L'Executive Board finance, fixe le cap et peut arrêter le programme. Le comité de pilotage finance les écarts validés et approuve les changements. Les process owners décident de leurs processus.

**Ce que je ne promets jamais en séance.** Que le reste à faire tiendra dans le budget, avant la réestimation.

**À retenir**
> Phrase à retenir : Le comité de pilotage approuve chaque changement de budget, de planning ou de périmètre ; en agile, le contenu bouge, pas la date.
- Règle SAP : **Gouvernance à 4 niveaux**. Niveau 1, Executive Board : finance et vision. Niveau 2, **Comité de pilotage** (Steering Committee) : approuve objectifs et changements. Niveau 3, **Operating Committee** et **Integrating Committee** : coordination. Niveau 4 : réunions courantes. Le process owner est un rôle, pas un niveau.
- Règle SAP : une quality gate valide la sortie d'une phase. Un écart est validé par la gouvernance Clean Core ; le comité de pilotage le finance et approuve son effet sur le budget, le planning ou le périmètre.
- Usage : en fin d'Explore, le plan de release fixe la date et le budget de référence. Ensuite, on priorise le contenu des sprints ; la date ne flotte pas.
- Règle SAP : chaque écart accepté crée de la **Dette technique** : il coûte en tests et à chaque montée de version.
- Usage : cinq indicateurs mensuels, revue indépendante de deux semaines : exemples de terrain.

**Pour l'examen.** Les quatre niveaux et leurs rôles. SAP Activate ne prévoit pas de comité de contrôle des changements (CCB) à part : le Steering Committee approuve les changements.

---

### Cas 9 · Big bang ou par vagues

- Phase : Explore (fin)
- Interlocuteur : Métier
- Pages liées : `basc`, `brown?etape=q2`, `rollout`
- Renvoi : cas 1 (le choix du chemin)

**Le cas.** Ternova (fictif), fin d'Explore, **RISE with SAP** en cloud privé, conversion. La quality gate vers Realize est dans 3 semaines (fictif). L'équipe a proposé un **Déploiement par vagues** : l'entrepôt central en pilote, puis l'atelier kits et les deux agences françaises, puis l'agence du Maroc. Les 5 sites partagent les mêmes stocks et s'échangent des pièces tous les jours. L'agence du Maroc a la plus faible maturité informatique.

**Les questions du directeur des opérations**
1. « Votre plan par vagues, c'est deux systèmes en parallèle pendant des mois, avec des interfaces provisoires. Je veux un big bang. Et votre consultant parle de démarrer "en Passthrough" : si c'est démarrer avec des bugs, je refuse. Big bang ou pas ? Et c'est quoi, ce Passthrough ? »
2. « Si le big bang est obligatoire avec une conversion, pourquoi votre équipe m'a présenté un plan par vagues ? Le Maroc est le maillon faible : s'il plante, les 5 sites s'arrêtent. Qu'est-ce que vous faites concrètement pour sécuriser ce week-end ? Et vous, vous recommandez Passthrough ou Exhaustive ? »

**La réponse modèle**

*Ce que je reconnais.* « Vous avez raison, et je vous dois une correction. Une conversion transforme un seul système d'un coup : c'est par nature un **Big bang**. Le plan par vagues n'aurait pas dû vous être présenté sans le dire. C'est une erreur de notre part. »

*Ma position.* « Des vagues demanderaient un autre chemin : une transition sélective, ou une nouvelle implémentation. Plus long, plus cher, et avec les interfaces provisoires que vous redoutez.
Ce sont deux questions différentes. Big bang ou vagues, c'est l'approche d'adoption. **Passthrough** ou **Exhaustive**, c'est l'approche de transition : démarrer à la date et corriger ensuite, ou démarrer seulement quand tout est corrigé.
Pour cinq sites qui partagent leurs stocks, avec des clients peu tolérants au risque, je recommande une approche proche de l'Exhaustive. Zéro anomalie bloquante au démarrage ; les mineures, acceptées par votre exploitation. »

*Ce que je propose.* « Pour sécuriser le week-end : au moins deux **Dress rehearsal** de la bascule en Deploy, chronométrées, avec le Maroc dans la boucle. Un critère de go / no-go par site : les cinq doivent être verts pour démarrer, décision en comité.
Un plan de **Retour arrière**, valable jusqu'au **Point de non-retour** fixé dans le **Runbook**.
Pour le Maroc : des key users formés sur place et une présence renforcée pendant l'hypercare. Je vous présente ce plan en comité avant la quality gate. »

**Qui décide.** Le comité de pilotage choisit l'approche de transition et prononce le go / no-go. La quality gate valide le passage en Realize.

**Ce que je ne promets jamais en séance.** Un retour arrière possible « jusqu'au bout ». Un démarrage avec des anomalies bloquantes ouvertes.

**À retenir**
> Phrase à retenir : Une conversion est un big bang ; big bang ou vagues (adoption) et Passthrough ou Exhaustive (transition) sont deux choix distincts.
- Règle SAP : adoption = big bang ou **Phased** ; transition = Passthrough ou Exhaustive. Ce sont deux choix distincts.
- Règle SAP : la conversion d'un seul système est un big bang. Des vagues supposent une transition sélective ou une nouvelle implémentation (voir **Phased vs Big Bang en conversion**).
- Règle SAP : le retour arrière n'est possible qu'avant l'ouverture aux utilisateurs. Après, les saisies faites dans S/4HANA seraient perdues.
- Règle SAP : avec **DMO** (la base change, par exemple d'Oracle vers HANA), les données de la base source restent en l'état et permettent un retour arrière. Si l'ECC est déjà sur HANA et reste sur place, il n'y a en général pas de DMO : le repli repose sur une sauvegarde. Un DMO de HANA vers HANA existe pour déménager vers S/4HANA, sous conditions à vérifier (note SAP 3296427).
- Usage (probable) : en RISE, la conversion inclut souvent le déménagement vers le centre de données choisi par SAP, ce qui change le scénario de repli.
- Usage : deux répétitions générales au moins : exemple de terrain, pas un chiffre SAP.

**Pour l'examen.** Big Bang / Phased = adoption ; Passthrough / Exhaustive = transition. Une System Conversion est un big bang. **Customer Team Enablement** forme l'équipe projet avant les ateliers ; **Solution Adoption** forme les utilisateurs finaux jusqu'au go-live.

---

### Cas 10 · Les données et l'historique

- Phase : Explore
- Interlocuteur : Contrôle de gestion
- Pages liées : `mig8`, `dov`, `brown?etape=s6`

**Le cas.** Ternova (fictif), Explore, **RISE with SAP** en cloud privé, conversion. L'ECC contient plus de quinze ans de données, jamais archivées. Le SAP Readiness Check et les tests sur la sandbox montrent un dimensionnement **HANA** nettement plus élevé que prévu, et une conversion de test de près de 3 jours (fictif). Ternova n'accepte qu'un week-end d'arrêt. L'architecte technique propose d'archiver une partie des données avant la conversion.

**Les questions de la directrice du contrôle de gestion**
1. « On ne touche pas à mes données. J'ai besoin de tout l'historique pour la rentabilité par client et pour les audits de nos grands clients. On m'avait dit qu'avec une conversion, on gardait tout : c'était faux ? Et le volume n'est pas mon problème, c'est à vous de dimensionner. »
2. « Supprimer et archiver, pour moi, c'est perdre. Si un auditeur d'un grand client me demande une pièce de 2014, je la retrouve comment ? Qui décide de ce qu'on supprime ? Pourquoi le volume serait mon problème ? Et si après le nettoyage la conversion prend toujours plus d'un week-end, on fait quoi ? »

**La réponse modèle**

*Ce que je reconnais.* « Non, ce n'était pas faux. Une conversion garde tout l'historique. Personne ne vous le retirera sans votre accord. »

*Ma position.* « Archiver n'est pas perdre. Une donnée archivée sort de la base active, mais reste consultable : votre pièce de 2014, vous la retrouvez. Un point se contrôle avant la conversion : certains objets d'archivage changent avec S/4HANA. On vérifie la relecture des archives objet par objet.
On ne supprime que ce qui ne sert plus et n'a aucune obligation légale de conservation. C'est vous, ou les responsables de données que vous désignez, qui décidez. Mes consultants proposent, ils ne tranchent pas.
Le volume vous concerne pour deux raisons. Il pèse sur le coût de votre abonnement **RISE with SAP**. Et il fait la durée de la bascule, donc le temps d'arrêt de vos sites. »

*Ce que je propose.* « On applique les quatre leviers : éviter, agréger, supprimer, archiver. On relance la conversion de test et on mesure.
Si l'arrêt dépasse encore le week-end, je présente en comité des options chiffrées, dans cet ordre : une **Conversion à arrêt réduit**, archiver davantage, renforcer l'infrastructure pour la bascule, et en dernier, accepter un arrêt plus long.
On lance l'analyse avec vos responsables de données dès la semaine prochaine. »

**Qui décide.** Les **Data owner** décident de ce qu'on archive ou supprime, dans le respect des durées légales de conservation. Le comité de pilotage arbitre entre le coût et la durée d'arrêt.

**Ce que je ne promets jamais en séance.** Que la conversion tiendra dans un week-end, avant la mesure. Une décision de suppression à la place du métier.

**À retenir**
> Phrase à retenir : Une conversion garde tout l'historique ; archiver n'est pas perdre, et ce sont les data owners qui décident.
- Règle SAP : une conversion garde tout l'historique. On ne « choisit pas les données à migrer » : c'est la logique d'une nouvelle implémentation ou d'une transition sélective.
- Règle SAP : **Data Volume Management**, quatre leviers : éviter, agréger, supprimer, archiver. Une donnée en **Archivage** reste consultable.
- Usage (probable) : l'abonnement RISE se calcule d'abord sur les utilisateurs (métrique **FUE**). La taille de l'infrastructure joue au-delà de ce qui est inclus. À lire dans le contrat.
- À vérifier : la relecture des archives ECC après la conversion, objet d'archivage par objet d'archivage.
- Fait daté : SAP propose des variantes de conversion qui réduisent l'arrêt : voir **Conversion à arrêt réduit** (DMO optimisé pour l'arrêt, service Near-Zero Downtime, littéralement « arrêt quasi nul »). Leur existence est sûre ; conditions et coût à vérifier pour chaque cas.
- Usage : l'ordre des options du plan B est un exemple de terrain.

**Pour l'examen.** Les quatre leviers du Data Volume Management. Le responsable métier des données (data owner) répond de ses données.

---

### Cas 11 · La résistance au changement

- Phase : Realize (fin)
- Interlocuteur : Site
- Pages liées : `brown?etape=s12`, `roles`

**Le cas.** Ternova (fictif), fin de Realize, **RISE with SAP** en cloud privé, conversion. Go-live en big bang dans 2 mois (fictif). À l'agence du Maroc : sessions de formation à moitié vides ; magasiniers qui trouvent les nouveaux écrans plus lents que leurs anciennes transactions ; rumeur de réduction d'effectifs ; deux key users sur cinq (fictif) qui demandent à quitter le projet.

**Les questions du directeur de l'agence**
1. « Mes équipes ne veulent pas de votre système, et personne ne leur a expliqué pourquoi on change. Vos formations, c'est un consultant qui fait défiler des écrans en français, alors que la moitié de mes magasiniers sont plus à l'aise en arabe. Je ne forcerai personne pendant qu'on sort les commandes de nos grands clients. Décalez le Maroc de six mois. »
2. « Mes gars ne viennent pas parce qu'ils ont peur pour leur poste : un formateur en arabe ne réglera pas ça. Vous décalez le Maroc, oui ou non ? Et je ne libérerai personne pendant mon pic de commandes du mois prochain. »

**La réponse modèle**

*Ce que je reconnais.* « Vous avez raison sur l'essentiel. On a formé à des écrans sans expliquer pourquoi on change. C'est un défaut de notre conduite du changement. »

*Ma position.* « Sur la date, c'est non pour le Maroc seul. C'est la conversion d'un seul système, en big bang validé en comité. Décaler le Maroc, c'est décaler les cinq sites, et ce serait au comité de le décider. Sur la peur pour les postes, ce n'est pas à moi de répondre. C'est à votre direction. »

*Ce que je propose.* « Je demande aujourd'hui à la sponsor une communication officielle : ce que le projet change, et ne change pas, pour l'emploi. Vous la portez devant vos équipes.
Ensuite, on refait la formation autrement. Deux ambassadeurs, choisis parmi vos magasiniers, sont formés en premier. Ils forment ensuite leurs collègues en arabe, sur place, par sessions d'une heure, après votre pic.
Sur la lenteur des écrans : vos key users testent cette semaine les cinq opérations les plus fréquentes avec nos consultants. Si c'est réel, on le traite. Si c'est une habitude, ils le montreront eux-mêmes.
Et je viens voir vos deux key users qui veulent partir : sans eux, pas de recette. »

**Qui décide.** Le comité de pilotage décide de la date, pour les cinq sites à la fois. La direction de Ternova parle de l'emploi. Le directeur d'agence décide de la disponibilité de ses équipes.

**Ce que je ne promets jamais en séance.** Une garantie sur l'emploi. Le décalage d'un site seul.

**À retenir**
> Phrase à retenir : En big bang, on ne décale pas un site seul ; et l'emploi est un message de la direction, pas de l'intégrateur.
- Règle SAP : Solution Adoption regroupe la formation des utilisateurs finaux, le **Value Management** et l'**OCM**.
- Règle SAP : quatre analyses OCM : impact du changement, besoins de communication, besoins de formation, parties prenantes. L'analyse d'impact se fait en Explore.
- Règle SAP : deux leviers, les **Change agent** (ambassadeurs) et le **Train the Trainer**.
- Usage : ne jamais garantir l'emploi à la place du client. Ce message revient à sa direction.
- Règle SAP : en big bang sur un seul système, on ne décale pas un site seul.
- Usage : dans un entrepôt sous EWM, les magasiniers travaillent surtout sur des **Terminal RF** ; **Fiori** sert surtout aux bureaux. Les « nouveaux écrans » ne sont pas les mêmes selon le poste.

**Pour l'examen.** Les trois volets de Solution Adoption et les quatre analyses OCM.

---

### Cas 12 · Clean Core en cloud public

- Phase : Run
- Interlocuteur : DSI
- Pages liées : `s0`, `green`

**Le cas.** Calvane (fictif), fabricant de pompes, tourne au siège sur S/4HANA en cloud privé (**RISE with SAP**). Sa filiale de distribution, 150 personnes (fictif), est sur S/4HANA Cloud Public Edition depuis 8 mois (fictif) : c'est un **ERP à deux niveaux**. La dernière mise à jour de SAP a modifié l'écran de saisie des commandes, et les commerciaux se plaignent. Le métier demande un calcul de remise spécifique pour les collectivités publiques. L'équipe de l'intégrateur propose une extension key user pour la partie simple, et **BTP** pour la partie complexe.

**Les questions du DSI de la filiale**
1. « SAP change nos écrans quand il veut. Notre ancien prestataire, sur notre ancien ERP, aurait modifié le programme de calcul des prix en deux jours. Vous, vous me parlez de BTP, de licences et de semaines de travail. Pourquoi vous ne modifiez pas simplement le code SAP ? »
2. « Est-ce qu'on peut bloquer les mises à jour de SAP, le temps de souffler ? »

**La réponse modèle**

*Ce que je reconnais.* « Je comprends. Voir ses écrans changer, c'est déstabilisant pour vos commerciaux. Et votre ancien prestataire allait vite, c'est vrai. »

*Ma position.* « En cloud public, on ne modifie pas le code SAP. C'est voulu : c'est ce qui permet à SAP de livrer ses nouveautés sans que rien ne casse. Votre ancien prestataire allait vite, mais chaque modification était à retester et à corriger à chaque nouvelle version.
On ne peut pas non plus bloquer les mises à jour. En cloud public, SAP fixe le calendrier : deux versions par an. En revanche, on peut ne plus les subir. »

*Ce que je propose.* « Pour la remise, on regarde d'abord le standard : une remise par type de client se règle souvent avec les conditions de prix standard.
S'il manque quelque chose, une extension key user, avec des champs et une logique personnalisés : faite sans développeur, dans le système. Pour les règles plus complexes, un développement en **ABAP Cloud** dans le système, ou une application à part sur BTP. Je vous donne le coût exact avant que vous décidiez, crédits BTP compris.
Pour les mises à jour, on inscrit les dates au planning. Votre système de test est mis à jour avant la production : on y passe des tests automatisés.
Vos key users présentent ensuite les changements aux commerciaux, avant la mise en production. On met cela en place dès la prochaine version. »

**Qui décide.** SAP fixe le calendrier des mises à jour. Le métier décide de la règle de remise. La design authority du groupe valide le type d'extension.

**Ce que je ne promets jamais en séance.** De bloquer ou de décaler une mise à jour. De modifier le code SAP. Un coût BTP sans chiffrage.

**À retenir**
> Phrase à retenir : En cloud public, on ne modifie pas le code SAP et on ne bloque pas les mises à jour : on étend proprement, on anticipe.
- Règle SAP : en cloud public, pas de modification du code SAP. La configuration passe par **Central Business Configuration** et les écrans **SSCUI**, pas par **SPRO**.
- Règle SAP : en cloud public, les mises à jour suivent le calendrier de SAP et ne se bloquent pas. Le système de test est mis à jour avant la production, ce qui laisse une fenêtre de test.
- À vérifier : le délai exact entre la mise à jour du système de test et celle de la production, dans le calendrier publié par SAP.
- Règle SAP : en cloud public, deux façons d'étendre dans le système lui-même (« in-app », par opposition à « side-by-side », à côté) ; la troisième, l'ABAP classique, n'existe pas en cloud public. **Key User Extensibility** : champs et logique personnalisés, sans développeur (deux applications depuis la version 2105 : « Custom Fields » ajoute des champs, « Custom Logic » des règles). **Managed Extensibility** : développement en ABAP Cloud, avec le paysage à trois systèmes, disponible depuis la version 2208. À côté du système : l'**Extension side-by-side** sur BTP. BTP n'est donc pas le seul recours pour la partie complexe.
- Usage (probable) : l'offre cloud (**GROW with SAP** ou RISE en cloud public) comprend des crédits BTP ; au-delà, la consommation est facturée (contrat BTPEA, qui succède au **CPEA** pour les nouveaux clients). Montant selon le contrat.
- Usage (probable) : en cloud public, le **Test Automation Tool** réutilise les scénarios du **SAP Signavio Process Navigator** pour la non-régression.

**Pour l'examen.** Extensions in-app (key user, développeur en ABAP Cloud) et side-by-side sur BTP, selon les **5 Golden Rules**. Configuration par CBC et SSCUI en cloud public.

---

### Cas 13 · L'upgrade « purement technique »

- Phase : Run
- Interlocuteur : DSI
- Pages liées : `s0`, `brown?etape=s17`

**Le cas.** Quelques années après le go-live, la version de S/4HANA de Ternova (fictif, **RISE with SAP** en cloud privé) approche de sa fin de maintenance standard. Il faut monter de version. Le système compte environ 150 extensions, dont une trentaine en ABAP classique, et 45 interfaces, dont 12 avec ses grands clients (fictif). La logistique veut une nouvelle fonction EWM de la version cible. Les tests automatisés du go-live n'ont pas été tenus à jour : la régression se ferait presque toute à la main.

**Les questions de la DSI**
1. « C'est un upgrade purement technique, SAP s'en occupe en cloud privé. Je le veux en un mois, sans mobiliser le métier, en plein pic d'activité. Vos 6 semaines de tests, c'est du gonflement : si SAP livre une version testée, pourquoi retester ? Et la fonction EWM, on la fera plus tard : vous êtes d'accord ? »
2. « Vos 20 % de gain avec l'automatisation, ça sort d'où ? L'automatisation est un projet en soi, je ne veux pas la payer cachée dans un upgrade. Le délai d'un mois, vous le tenez ou pas ? Et si le métier n'est pas mobilisé, qui valide les tests ? »

**La réponse modèle**

*Ce que je reconnais.* « Vous avez raison sur deux points. En RISE, SAP exécute la partie technique de la montée de version. Et l'automatisation est un projet en soi : je la sors de l'upgrade. »

*Ma position.* « Mais SAP teste son standard. Pas vos 150 extensions, ni vos 45 interfaces, dont 12 avec vos grands clients. L'adaptation du code, les tests et la validation restent chez vous et chez nous.
Un upgrade, même technique, se joue sur la régression : c'est le poste le plus lourd. Un mois, je ne m'y engage pas. Et je retire le chiffre de 20 % : je ne peux pas le prouver pour votre cas. »

*Ce que je propose.* « En cloud privé, la date se convient avec SAP : je propose de la placer juste après votre pic. L'IT exécute les tests de régression. Le métier ne valide que les scénarios critiques, avec deux key users par flux pendant quelques jours.
Je chiffre l'upgrade seul, avec des tests manuels, et l'automatisation à part, en option. Sa licence est couverte aujourd'hui par votre support Enterprise : le coût porte sur la construction des tests.
Sur EWM, ce sont deux scénarios différents : purement technique, ou avec adoption de nouveautés. Le second demande aussi de la formation. Je vous présente les deux, chiffrés, au prochain comité. »

**Qui décide.** La DSI convient de la fenêtre avec SAP. Le comité choisit le scénario (technique seul, ou avec nouveautés) et son budget. Le métier valide les scénarios critiques.

**Ce que je ne promets jamais en séance.** Un délai d'un mois sans analyse. Un gain chiffré que je ne peux pas prouver.

**À retenir**
> Phrase à retenir : SAP teste son standard, pas vos extensions ni vos interfaces : même un upgrade technique se joue sur la régression.
- Règle SAP : **Scénarios de montée de version**. Trois scénarios couverts par une seule roadmap : purement technique, adoption de nouveautés, intégration de produits complémentaires. Si les écrans changent, il faut former (Solution Adoption).
- Règle SAP : le workstream Testing est souvent le plus lourd d'une **Montée de version**, à cause du **Test de non-régression**.
- Fait daté : chaque version de S/4HANA sur site ou en cloud privé est maintenue sept ans, depuis la version 2023 (lu le 26/11/2026, dossier ECC / S/4HANA).
- Usage (probable) : en RISE, SAP exécute la montée de version technique ; le client garde l'adaptation du code spécifique, les tests et la validation métier. La date se convient avec SAP, dans le respect de la maintenance. Répartition exacte à relire dans le document « Roles and Responsibilities » de SAP.
- Fait daté : en cloud privé, l'outil d'automatisation est Tricentis Test Automation for SAP (**Tricentis**), relié à **SAP Cloud ALM**. Sa licence est incluse dans l'Enterprise Support, à ce jour jusqu'au 31/07/2027 selon la page des droits d'usage de SAP (lue le 21/12/2026). La suite après cette date est à vérifier. Le Test Automation Tool, lui, sert au cloud public.
- Règle SAP : l'ABAP classique (**Classic Extensibility**) existe en cloud privé, pas en cloud public.

**Pour l'examen.** Les trois scénarios : Purely Technical, Leverage Innovations, Embed LoB Products. Testing est le workstream le plus lourd.

---

## 2. Liens inverses (US-106)

Depuis ces pages, un lien « Mise en situation » vers le cas :

| Page (clé) | Cas |
|---|---|
| `s0` ECC et S/4HANA en un coup d'œil | 1, puis 12 et 13 |
| `hyp` Tableau de bord d'hypercare | 7 |
| `basc` Cutover logistique et hypercare | 9, puis 2 |
| `mig8` Migration des données | 10 |
| `dov` Données ouvertes | 10 |
| `roles` Rôles d'un programme SAP | 8, puis 3 |
| `s2` L'entrepôt : quelle cible pour LE-WM | 3 |
| `brown` Frise brownfield | 1, 9 (Discover, choix du chemin ; fin d'Explore) |
| `tst` Tests (sous-lot 8b, quand publiée) | 2 |

---

## 3. Cas manquants (non écrits, à la demande de Walid)

Du plus utile au moins utile. Chacun recoupe une page du lot 8.

1. **Les données de base de l'entrepôt.** Le métier n'a pas nettoyé articles, emplacements, unités de manutention. La migration à blanc rejette 22 %. Qui signe ? Lien : `mig8`, `dbase`.
2. **WM vers EWM dans une conversion.** Le DSI croit que la conversion « emporte » l'entrepôt. C'est un projet à part, avec une échéance (droit d'usage de LE-WM). Lien : `s2`.
3. **Les interfaces avec un grand client.** Le client impose sa date de test d'EDI ; elle tombe pendant le gel. Qui arbitre ? Lien : `itf` (sous-lot 8b).
4. **Les autorisations au go-live.** Les magasiniers ne peuvent pas confirmer une tâche à J+1 ; les rôles n'ont pas été testés en UAT. Lien : `aut` (sous-lot 8b).
5. **La recette qui « passe » à 95 %**, sans les scénarios de bout en bout (achat, réception, stock, facture). Lien : `tst` (sous-lot 8b).

Hors lot aussi : les quatre schémas du document source (adoption × transition, leviers du Data Volume Management, qui forme qui, options d'extension). Le premier est le plus demandé par persona-pm (cas 9).

---

## 4. Glossaire

### 4.1 Termes à créer dans `glossaire.json`

Proposition de définition, à reprendre telle quelle ou à ajuster par la session principale (US-101). Catégories du portail.

| Terme FR | Terme EN | Catégorie | Définition | Pour le DP |
|---|---|---|---|---|
| Retrofit | Retrofit | tech | Reporter dans le paysage du projet les corrections faites dans le paysage de maintenance, pendant la double maintenance. | Un retrofit oublié, c'est une correction perdue au go-live. Exiger un rapprochement transport par transport. |
| Paysage de maintenance | Maintenance landscape | tech | Systèmes qui servent à corriger la production actuelle, pendant qu'un projet construit la cible sur d'autres systèmes. | Deux paysages, c'est deux fois chaque correction : limiter les évolutions par un gel. |
| Conversion à arrêt réduit | Downtime-optimized conversion | tech | Variantes de la conversion (DMO optimisé pour l'arrêt, service Near-Zero Downtime de SAP) qui font une partie du travail avant l'arrêt de la production. | À étudier dès que la conversion de test dépasse la fenêtre de coupure. Conditions et coût à vérifier. |
| Plan de release | Release plan | agile | Plan qui répartit le backlog en sprints jusqu'au go-live. Posé en fin d'Explore et validé à la quality gate. | Il fixe la date et le budget de référence ; ensuite, on priorise le contenu, la date ne flotte pas. |
| ERP à deux niveaux | Two-tier ERP | meth | Un ERP central au siège et un ERP plus léger dans les filiales, souvent en cloud public, reliés par des interfaces. | Deux modèles de déploiement, deux rythmes de mise à jour : prévoir la gouvernance commune. |
| Facturation électronique | E-invoicing (French mandate) | proc | Obligation française d'échanger les factures entre entreprises sous forme électronique, via une plateforme agréée. Réception par toutes les entreprises et émission par les grandes entreprises et les ETI depuis le 01/09/2026 ; émission des PME au 01/09/2027. | Une obligation légale passe pendant un gel : elle crée de la double maintenance. |
| Executive Board | Executive Board | meth | Niveau 1 de la gouvernance d'un programme SAP Activate : la direction qui finance et fixe le cap. | C'est là qu'on décide d'arrêter ou de poursuivre ; le comité de pilotage, lui, approuve les changements. |
| Guided Answers | Guided Answers | run | Arbres de diagnostic publiés par SAP, qui guident pas à pas vers la solution d'un problème courant. | Premier réflexe avant d'ouvrir un ticket. |
| FUE | Full Use Equivalent | meth | Métrique de licence de SAP : chaque type d'utilisateur compte pour une fraction d'un utilisateur complet. Base du prix de RISE. | Le nombre et le type d'utilisateurs font le prix, plus que la taille de la base. |
| New Implementation | New Implementation | meth | Nom SAP de la nouvelle implémentation (greenfield). Seul chemin d'ECC vers le cloud public. | Voir Greenfield. |
| System Conversion | System Conversion | meth | Nom SAP de la conversion du système existant (brownfield). Possible sur site et en cloud privé, pas en cloud public. | Voir Brownfield. Une conversion est un big bang. |

Ajout du 21/12/2026, après le test persona-pm (les onze termes ci-dessus sont créés) :

| Terme FR | Terme EN | Catégorie | Définition | Pour le DP |
|---|---|---|---|---|
| C_ACT | C_ACT | meth | Code de l'examen de certification « SAP Certified - Project Manager - SAP Activate » (nom lu sur learning.sap.com le 21/12/2026). Il porte sur la méthode SAP Activate, classique et agile. EN : « Exam code of the "SAP Certified - Project Manager - SAP Activate" certification. It covers the SAP Activate methodology, classic and agile. » | Une certification de méthode, pas de produit : utile pour parler le langage d'un intégrateur, pas pour paramétrer. EN : « A methodology certification, not a product one: it helps you speak an integrator's language, not configure the system. » |

`nomComplet` proposé : FR « Certification SAP Activate, chef de projet » ; EN « SAP Activate project manager certification ». Le code complet change avec chaque version de l'examen (suffixe d'année) : ne pas l'écrire dans la définition.

Termes signalés par persona-pm, expliqués dans le texte sans terme nouveau :

- **TN10** : expliqué au cas 3 (« son numéro d'entrepôt dans SAP »). Code de l'exemple, pas un terme.
- **Near-Zero Downtime** : le cas 10 renvoie à Conversion à arrêt réduit, dont la définition le cite déjà.
- **Custom Fields / Custom Logic** : expliqués au cas 12 ; déjà dans la définition de Key User Extensibility.
- **in-app** : expliqué au cas 12 (« dans le système lui-même, par opposition à side-by-side »). Pas de terme : la retouche des `nomComplet` (4.2) suffit.

Arbitrage des termes signalés absents par persona-pm (B-013) :

- **BPO** : pas de terme. Les cas écrivent « process owner » (terme existant). Proposition : ajouter « BPO, Business Process Owner » dans le `nomComplet` de Process owner.
- **Business Data Owner** : pas de terme. Les cas écrivent « data owner » (terme existant).
- **Executive Board** : terme créé (ci-dessus).
- **Guided Answers** : terme créé. **Knowledge Base** : pas de terme ; les cas écrivent « la base de connaissances de SAP ».
- **Ask an Expert Peer** : déjà couvert par Canaux d'expert SAP ; les cas renvoient à ce terme.
- **Custom Fields and Logic** : pas de terme ; nom retiré des cas. Retouche de Key User Extensibility (4.2).
- **CBC** : pas de terme ; les cas écrivent Central Business Configuration (terme existant). Proposition : ajouter « CBC » dans son `nomComplet`.
- **Purely Technical, Leverage Innovations, Embed LoB Products** : déjà dans le `nomComplet` de Scénarios de montée de version ; pas de terme à part.
- **System Conversion, New Implementation** : termes créés (renvoi). **Selective Data Transition** : déjà présent sous SDT.

Termes déjà au glossaire, mis en gras dans ce dossier : SAP Readiness Check, Greenfield, Brownfield, Cloud public / Cloud privé, Migration Cockpit, Maintenance étendue, Transition option, SDT, SIT, UAT, Quality gate, Comité de pilotage, Go / no-go, Critères d'entrée et de sortie, LE-WM, EWM embarqué, Fit-to-standard, Process owner, Écart, Clean Core, Solution Standardization Board, Design authority, 5 Golden Rules, SAP Signavio, SAP LeanIX, SAP Cloud ALM, Enterprise Support, Transport, Double maintenance, Gel, Régie, Forfait, Backlog, Contrats combinés, Hypercare, SAP for Me, Canaux d’expert SAP, Sortie d’hypercare, Support vs Consulting, Gouvernance à 4 niveaux, Operating Committee, Integrating Committee, Dette technique, Déploiement par vagues, Big bang, Passthrough, Exhaustive, Dress rehearsal, Retour arrière, Point de non-retour, Runbook, Phased, Phased vs Big Bang en conversion, DMO, Customer Team Enablement, Solution Adoption, HANA, Data owner, Data Volume Management, Archivage, Value Management, OCM, Change agent, Train the Trainer, Terminal RF, Fiori, BTP, ABAP Cloud, Central Business Configuration, SSCUI, SPRO, Key User Extensibility, Managed Extensibility, Extension side-by-side, GROW with SAP, CPEA, Test Automation Tool, SAP Signavio Process Navigator, Scénarios de montée de version, Montée de version, Test de non-régression, Tricentis, Classic Extensibility, RISE with SAP. Attention aux apostrophes typographiques de « Canaux d’expert SAP » et « Sortie d’hypercare » : le gras doit reprendre le nom exact.

### 4.2 Termes existants à corriger

- **Classic Extensibility** (erreur). Aujourd'hui : « ABAP classique, avec accès complet. Disponible uniquement en on-premise. » et « Pour le DP » : « N'existe pas en cloud. » Correction : définition « ABAP classique, avec accès complet. Disponible sur site (on-premise) et en cloud privé, pas en cloud public. » ; « Pour le DP » : « Chaque extension classique se reteste à chaque montée de version : à réduire, pas à interdire en cloud privé. » Même correction dans `glossaire.en.json` : « Classic ABAP, with full access. Available on-premise and in private cloud, not in public cloud. »
- **Key User Extensibility** (à compléter). Ajouter : « En cloud public, deux applications depuis la version 2105 : Custom Fields et Custom Logic. »
- **Tricentis** (à compléter). Ajouter : « En cloud privé et sur site : Tricentis Test Automation for SAP, relié à Cloud ALM, licence incluse dans l'Enterprise Support (à ce jour jusqu'au 31/07/2027, suite à vérifier). »
- **Double maintenance** : son `nomComplet` est « Rétrofit ». Le garder ; le nouveau terme Retrofit y renvoie.
- **`nomComplet` « In-app » de Classic Extensibility** (arbitrage du 21/12/2026, demande de persona-pm). Sur le fond, c'est juste : au sens d'ACT100, l'extension « in-app » (dans le système lui-même) recouvre trois options, key user, développeur (ABAP Cloud) et classique ; l'extension « side-by-side » se fait à côté, sur BTP. L'ABAP classique est donc bien une extension in-app. Mais « In-app » seul, posé sur trois termes, se lit comme un synonyme et semble contredire le cas 12 (en cloud public, l'in-app se limite à key user et développeur). Décision : garder l'idée, préciser la valeur. Même logique pour les deux autres termes, qui portent aujourd'hui le même `nomComplet` :
  - Classic Extensibility : FR « Extension in-app, en ABAP classique » ; EN « In-app extension, classic ABAP ».
  - Key User Extensibility : FR « Extension in-app, par l'utilisateur clé » ; EN « In-app extension, by key users ».
  - Managed Extensibility : FR « Extension in-app, par le développeur en ABAP Cloud » ; EN « In-app extension, by developers in ABAP Cloud ».

---

## 5. Sources (lues le 21/12/2026, sauf mention)

- Avis de l'expert SAP sur les jeux de rôle : `contenus/avis-expert-jeux-de-role.md` (21/12/2026), et ses sources :
  - SAP News, « SAP Cloud ERP Private package » (avril 2025) : https://news.sap.com/2025/04/sap-cloud-erp-private-package-accelerate-transformation
  - SAP Support, starter pack Signavio pour RISE : https://support.sap.com/ja/product/onboarding-resource-center/sap-signavio/rise.html
  - SAP LeanIX, synchronisation des projets avec Cloud ALM : https://docs-eam.leanix.net/docs/synchronizing-projects-between-sap-cloud-alm-and-leanix
  - SAP Learning, « Integrating SAP LeanIX and SAP Cloud ALM » : https://learning.sap.com/courses/sap-activate-project-manager/integrating-sap-leanix-and-sap-cloud-alm
  - SAP Support, droits d'usage (Tricentis Test Automation for SAP, Cloud ALM) : https://support.sap.com/usagerights et https://support.sap.com/en/alm/partners/test-automation.html
  - SAP KBA 3034002 (Custom Fields et Custom Logic séparées) : https://userapps.support.sap.com/sap/support/knowledge/en/3034002
  - SAP Community, developer extensibility en paysage à trois systèmes : https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/leverage-the-flexibility-of-sap-s-4hana-cloud-public-edition-on-a-3-system/ba-p/13549322
  - SAP, Roles and Responsibilities, SAP S/4HANA Cloud Private Edition (v3 2026, non relu en détail) : https://www.sap.com/belgie/docs/download/agreements/product-policy/hec/roles-responsibilities/sap-s4hana-cloud-private-edition-and-sap-erp-tailored-option-roles-and-responsibilities-english-v3-2026.pdf
  - impots.gouv.fr, facturation électronique : https://www.impots.gouv.fr/actualite/facturation-electronique ; economie.gouv.fr : https://economie.gouv.fr/actualites/facturation-electronique-entre-entreprises-coup-denvoi-de-la-reforme
- SAP Learning, page de la certification « SAP Certified - Project Manager - SAP Activate » (code C_ACT), lue le 21/12/2026 : https://learning.sap.com/certifications/sap-certified-associate-project-manager-sap-activate-1
- Portail : `frises/brownfield.json` (clés des étapes, lues le 21/12/2026) ; `contenus/ecc-vs-s4hana.md` (dates de maintenance d'ECC, Transition option, sept ans par version, LE-WM et note 2269324, lues le 26/11/2026) ; `glossaire.json` (définitions issues d'ACT100) ; `frises/brownfield.json` (Ternova) ; `frises/greenfield.json` (Calvane) ; `contenus/demarrer-cutover.md` et `demarrer-autorisations.md` (codes TN10, TN20).

### Restent « à vérifier » (affichés comme tels dans les cas)

- Cas 1 : couverture du standard pour le métier de Ternova (Process Navigator).
- Cas 4 : mise à jour des dates de cycle de vie des applications par la synchronisation LeanIX ; intégration standard de Cloud ALM avec un outil de tickets ; périmètre LeanIX et Signavio d'un contrat donné.
- Cas 7 : support après go-live comme critère de sortie nommé de Realize.
- Cas 10 : relecture des archives ECC objet par objet ; conditions et coût des conversions à arrêt réduit ; part de l'infrastructure dans le prix de RISE.
- Cas 12 : délai entre la mise à jour du système de test et celle de la production en cloud public.
- Cas 13 : répartition exacte des tâches en RISE (Roles and Responsibilities) ; licence Tricentis après le 31/07/2027.
- Cas 3 : classement exact de LE-WM dans la note SAP 2269324.
