# Besoins des utilisateurs

Ce que les utilisateurs du portail attendent, avec leurs mots. Le PO s'en sert pour écrire les stories dans `backlog.md`.

Deux sources, toujours indiquées :
- **Walid** : besoins réels, vécus sur un programme SAP. Ils priment.
- **persona-pm** : besoins simulés par l'agent qui joue un chef de projet senior débutant en SAP. Ce sont des hypothèses à confirmer.

## Format d'un besoin

```
### B-001 · Titre court
- Source : Walid | persona-pm
- Importance : vital | important | confort
- Couvert par : US-… (rempli par le PO)

Situation : quand, avec qui, sous quelle pression.
Ce qui bloque : …
Ce que je voudrais pouvoir faire : …

Suivi
- 2026-11-24 · persona-pm · besoin exprimé
```

## Besoins

### B-001 · Un portail lisible en anglais
- Source : Walid
- Importance : important
- Couvert par : US-001 à US-018

Situation : le portail peut devenir public et être montré à des recruteurs ou à des équipes internationales.
Ce qui bloque : tout le texte est en français et mêlé au code des pages. Traduire aujourd'hui, c'est dupliquer chaque page.
Ce que je voudrais pouvoir faire : basculer tout le portail en anglais d'un clic, après avoir séparé le texte de la mise en page.

Suivi
- 2026-11-24 · Walid · besoin exprimé (« Version anglaise du portail. D'abord séparer le texte et la mise en page, ensuite traduire. »)
- 2026-11-24 · po · stories US-001 à US-018 dans `backlog.md`

### B-002 · Un portail qui inspire confiance et se lit partout
- Source : Walid
- Importance : important (à confirmer par Walid)
- Couvert par : US-019 à US-039

Situation : le portail est public. Walid peut l'envoyer à un recruteur ou à une équipe, qui l'ouvre souvent sur téléphone.
Ce qui bloque : pas de nom ni de logo, un nom qui ressemble à un produit SAP, des textes illisibles en thème sombre, des boutons trop petits, un accueil très long sur téléphone.
Ce que je voudrais pouvoir faire : montrer un portail qui a une identité claire, lisible par tous, agréable sur bureau comme sur téléphone.

Suivi
- 2026-11-24 · Walid · besoin exprimé (« rendre l'appli plus agréable à visiter, donner une identité au portail, un nom »)
- 2026-11-24 · po · stories US-019 à US-037 dans `backlog.md`

### B-003 · Mes questions de comité, prêtes en trente secondes
- Source : persona-pm
- Importance : vital
- Couvert par : US-040 à US-048 ; US-080, US-084, US-085 (bascule et hypercare, lot 8)

Situation : comité de pilotage demain matin. L'intégrateur présente l'avancement d'Explore et dit « fit-to-standard terminé à 90 % ». Je révise le soir, sur téléphone.
Ce qui bloque : les risques et parades existent, mais dispersés dans les popups des frises, étape par étape, et dans la simulation d'entretien en PDF. Je ne sais pas les retrouver vite. Je ne sais pas quelles questions poser pour vérifier que ce « 90 % » est réel.
Ce que je voudrais pouvoir faire : pour la phase où en est mon projet, voir d'un coup d'œil les questions à poser à l'intégrateur, les preuves à demander et les signaux d'alerte. Le relire en cinq minutes avant d'entrer en salle.

Suivi
- 2026-11-24 · persona-pm · besoin exprimé

### B-004 · Me tester pour savoir ce que j'ai retenu
- Source : persona-pm
- Importance : vital
- Couvert par :

Situation : je révise par tranches de dix minutes, entre deux réunions. J'ai un entretien pour un poste de directeur de programme SAP dans trois semaines.
Ce qui bloque : je lis, mais je ne sais pas ce que j'ai retenu. Le glossaire et les supports se lisent ; rien ne m'interroge. Le quiz est annoncé « à terme », il n'existe pas encore.
Ce que je voudrais pouvoir faire : répondre à quelques questions courtes par sujet (phases, rôles, bascule, tests, vocabulaire), voir la bonne réponse et le lien vers le support, et revenir sur ce que j'ai raté. Savoir où j'en suis sans créer de compte.

Suivi
- 2026-11-24 · persona-pm · besoin exprimé

### B-005 · Des ordres de grandeur pour challenger un planning et un budget
- Source : persona-pm
- Importance : important
- Couvert par : US-079 à US-086, US-088 (migration, bascule, hypercare, lot 8) ; US-090, US-091 (recette, lot 8)

Situation : l'intégrateur me présente un planning de bascule et un chiffrage. Je dois les défendre ou les contester devant le sponsor.
Ce qui bloque : les exemples fil rouge donnent des chiffres, mais ils sont fictifs, et c'est normal. Je n'ai aucun repère pour dire « c'est court » ou « c'est cher » : combien de migrations à blanc, combien de répétitions de bascule, quelle part de l'effort sur les tests, quelle durée d'hypercare. Je ne sais pas non plus ce qui est une règle reconnue et ce qui dépend du projet.
Ce que je voudrais pouvoir faire : disposer de repères, avec leur source ou la mention « dépend du projet », et une liste de questions pour challenger un planning et un chiffrage. Je préfère « on ne sait pas » à un chiffre inventé.

Suivi
- 2026-11-24 · persona-pm · besoin exprimé

### B-006 · Comprendre une recette qui dérape
- Source : persona-pm
- Importance : important
- Couvert par : US-089 à US-092, US-097, US-098 (recette, lot 8)

Situation : en Realize, le responsable de tests me montre un tableau d'anomalies. Le nombre d'anomalies ouvertes monte, la date de fin de recette ne bouge pas.
Ce qui bloque : le glossaire définit SIT, UAT, sévérité, critères d'entrée et de sortie. Mais je ne sais pas lire un tableau de bord de recette : quels indicateurs regarder, quelle tendance doit m'inquiéter, quand dire stop.
Ce que je voudrais pouvoir faire : savoir quoi regarder dans un suivi de tests, reconnaître une recette en dérive, et connaître les options pour réagir (décaler, réduire le périmètre, renforcer), avec leurs conséquences.

Suivi
- 2026-11-24 · persona-pm · besoin exprimé

### B-007 · Voir un flux logistique de bout en bout
- Source : persona-pm
- Importance : important
- Couvert par : US-049 à US-058 (ce qui change entre ECC et S/4HANA) ; US-059 à US-067 (flux interne de l'entrepôt) ; US-068 (détail d'une étape en popup) ; US-069 (section d'accueil « Zoom sur l'entrepôt »)

Situation : je pilote le domaine logistique. En atelier, les consultants enchaînent livraison entrante, entrée de marchandises, Handling Unit, EWM, sortie de marchandises.
Ce qui bloque : chaque terme est dans le glossaire, isolé. Je ne vois pas l'enchaînement : qui fait quoi, dans quel ordre, quel module intervient, et ce qui change entre l'ancien système et S/4HANA. Je n'ai pas pu lire les PDF ; c'est peut-être dans le deck de synthèse ou de migration. Si oui, je ne l'ai pas trouvé depuis le site.
Ce que je voudrais pouvoir faire : suivre un flux simple (de la commande d'achat à la mise en stock, de la commande client à l'expédition) étape par étape, avec les termes du glossaire au bon endroit. Comprendre où se situent les risques de mon domaine.

Suivi
- 2026-11-24 · persona-pm · besoin exprimé
- 2026-11-24 · Walid · en cours de son côté : il prépare des schémas explicatifs des flux logistiques. Pas de story à créer avant leur livraison ; à intégrer comme le schéma des rôles (contrôle des informations client, version FR et EN).
- 2026-11-30 · expert SAP · partie restante (flux interne de l'entrepôt, décision de Walid du 30/11/2026) : dossier `contenus/entrepot-ewm.md`, deux flux proposés (« Réception et rangement », « Préparation et expédition »), FR et EN. En attente des réponses de Walid (section 6 du dossier).

### B-008 · Comparer les quatre scénarios côte à côte
- Source : persona-pm
- Importance : important
- Couvert par :

Situation : le sponsor me demande pourquoi le programme a choisi un brownfield et pas un greenfield. Ou bien un recruteur me pose la question en entretien.
Ce qui bloque : il y a quatre frises très riches, mais chacune se lit seule. Pour comparer, je dois ouvrir quatre pages et naviguer de popup en popup.
Ce que je voudrais pouvoir faire : voir les quatre scénarios sur une même vue : quand on les choisit, ce qui coûte le plus, les risques principaux, la durée relative, ce que vit le métier. Pouvoir expliquer le choix en deux minutes.

Suivi
- 2026-11-24 · persona-pm · besoin exprimé

### B-009 · Trouver une réponse vite, et savoir quoi lire selon mon temps
- Source : persona-pm
- Importance : important
- Couvert par :

Situation : en réunion, un consultant dit un mot que je ne connais pas. Ou j'ai vingt minutes dans le train.
Ce qui bloque : le glossaire cherche dans 136 termes, mais pas dans les PDF ni dans les frises. Si le mot n'y est pas, je ne sais pas si c'est un oubli du site ou un mot sans importance. Et je ne sais pas par quoi commencer quand j'ai peu de temps : le parcours conseillé ne dit pas combien de temps prend chaque support.
Ce que je voudrais pouvoir faire : chercher un mot dans tout le portail et tomber sur le bon passage. Signaler un mot absent du glossaire. Choisir quoi lire selon le temps dont je dispose.

Suivi
- 2026-11-24 · persona-pm · besoin exprimé

### B-010 · Recruter et évaluer les profils SAP de mon équipe
- Source : persona-pm
- Importance : confort
- Couvert par :

Situation : je dois recruter un consultant logistique et valider le key user proposé par le métier. Je fais passer l'entretien seul.
Ce qui bloque : la simulation d'entretien me prépare comme candidat, pas comme recruteur. Le schéma des rôles dit qui fait quoi, mais pas comment reconnaître un bon profil.
Ce que je voudrais pouvoir faire : pour chaque rôle clé, savoir ce que j'attends, les questions à poser, et les réponses qui doivent m'alerter, sans avoir à juger moi-même le fond technique.

Suivi
- 2026-11-24 · persona-pm · besoin exprimé

### B-011 · Comprendre les données sur lesquelles tournent les flux
- Source : Walid (choix du lot « Données » le 01/12/2026, sur l'inventaire de l'expert SAP)
- Importance : vital (Walid, 01/12/2026)
- Couvert par : US-070 à US-078 ; US-079, US-081 à US-083, US-086, US-087 (migration des données, lot 8)

Situation : atelier de conception, comité d'architecture, cadrage de la migration, préparation d'un roll-out. Les consultants parlent de société, de division, de magasin, de fiche article, de données de base et de paramétrage.
Ce qui bloque : le portail montre la vanne qui bouge dans les flux, pas sa fiche ni la charpente de l'entreprise. Aucun de ces mots n'est défini dans le glossaire. Je ne sais pas ce qui se migre, ce qui se paramètre, ce qui coûte cher à changer, ni pourquoi un test échoue « alors que le paramétrage est bon ».
Ce que je voudrais pouvoir faire : distinguer les familles de données, voir comment s'emboîte la structure organisationnelle, comprendre la fiche article et ses vues, et savoir ce que chacune change pour mon pilotage. En français et en anglais.

Suivi
- 2026-12-01 · po · besoin proposé dans `backlog.md` (lot 7)
- 2026-12-01 · session principale · inscrit avec l'accord de Walid, importance « vital »

### B-012 · Voir venir ce qui fait échouer un démarrage
- Source : Walid (lancement du lot « Démarrer sans casse » le 01/12/2026, sur l'inventaire de l'expert SAP)
- Importance : vital (Walid, 01/12/2026)
- Couvert par : US-089, US-093 à US-097, US-099, US-100 (interfaces et autorisations, sous-lot 8b)

Situation : Realize, préparation de la bascule, comité go / no-go. L'intégrateur dit « les interfaces sont prêtes » et « les rôles seront attribués la semaine du démarrage ».
Ce qui bloque : je ne sais pas combien d'interfaces compte mon domaine, qui les surveille, ni pourquoi un partenaire externe peut bloquer ma date. Je ne sais pas pourquoi un magasinier peut ne pas pouvoir confirmer une réception le lundi matin, ni ce qu'est un conflit de séparation des tâches.
Ce que je voudrais pouvoir faire : voir les échanges de mon domaine et ce qui casse le plus souvent ; comprendre la chaîne utilisateur, rôle, droits ; savoir quand ces chantiers doivent être finis et quoi vérifier. En français et en anglais.

Suivi
- 2026-12-01 · po · besoin proposé dans `backlog.md` (lot 8)
- 2026-12-01 · po · inscrit à la demande de la session principale, sur la décision de Walid (Q1 du lot 8), importance « vital »

### B-013 · M'entraîner à tenir face à un interlocuteur difficile
- Source : persona-pm (réaction aux 13 jeux de rôle de `contenus/jeux-de-role-act.md`, que Walid envisage d'ajouter)
- Importance : vital
- Couvert par : US-101 à US-108 (lot 9, « Mises en situation »)

Situation : comité de pilotage exceptionnel demain. La sponsor veut sauter la recette, la DAF demande des évolutions dans l'ancien système, les achats veulent un prix ferme. Je révise le soir, sur téléphone, dix minutes à la fois. Ou bien un entretien de directeur de programme dans trois semaines, avec une mise en situation.
Ce qui bloque : le portail m'explique les phases, les flux, la bascule. Il ne me dit pas quoi répondre quand on me met la pression en séance. Je connais la posture d'un chef de projet. Je ne sais pas quelles règles SAP me permettent de dire non sans perdre la salle : « une conversion, c'est un Big Bang », « l'UAT, c'est le métier », « en cloud public on ne touche pas au code ». Ce sont ces phrases qui me manquent.
Ce que je voudrais pouvoir faire :
- Lire la situation et les questions, réfléchir, puis seulement ouvrir la réponse modèle et comparer. La réponse ne doit pas être visible d'emblée. Sur téléphone, un bouton « Voir la réponse » suffit.
- Lire après la réponse un « À retenir » court : la règle SAP à garder en tête, en une ou deux lignes. C'est ce que je relis avant d'entrer en salle.
- Retrouver un cas par phase (Discover, Prepare, Explore, Realize, Deploy, Run) d'abord, car c'est comme ça que je sais où en est mon projet. Puis voir l'interlocuteur en étiquette (DSI, sponsor, DAF, achats, métier, site, exploitation, DG). Je ne veux pas deux classements, un seul avec des étiquettes.
- Depuis chaque cas, ouvrir la page du portail qui explique le sujet : la bascule et l'hypercare (cas 7 et 9), les données ouvertes et la migration (cas 10), la recette (cas 2), les frises pour les phases, l'écran ECC vers S/4HANA (cas 1, 12). Et inversement, depuis ces pages, un lien « Mise en situation » vers le cas.
- Voir, pour chaque cas, une phrase qui dit ce que je dois défendre en comité : la décision qui revient au comité, celle qui revient au métier, celle que je ne dois jamais prendre en séance (l'argent, l'emploi, un chiffre non prouvé). C'est le vrai apprentissage de pilotage.
- Savoir quels cas j'ai déjà travaillés, sans compte (rejoint B-004).

Ce qui me gêne dans le contenu tel quel :
- Trop orienté examen par endroits : « chapitre 7 », « livre, p. 50-51 », « pas un terme ACT100 », « Golden Rule 4 ». Hors examen, je ne sais pas à quoi ça renvoie. Je voudrais séparer ce qui sert au terrain de ce qui sert à l'examen (une ligne « Pour l'examen » à part, par exemple).
- Des noms de clients réels (Airbus, Safran) dans les cas. Contraire à la règle du portail. Et deux entreprises fictives (Méca-Sud, Distrimed) qui ne sont pas celles du portail : je ne fais pas le lien avec les exemples fil rouge.
- Les réponses modèles sont longues (12 à 15 lignes). Sur téléphone, c'est un bloc. Je voudrais la réponse découpée en deux ou trois temps : ce que je reconnais, ma position, ce que je propose.
- Les mentions « exemple de terrain, pas un chiffre SAP » sont précieuses : je veux les garder visibles. Je veux savoir ce qui est une règle et ce qui est un usage (rejoint B-005).
- Termes que je n'ai pas trouvés dans le glossaire : Retrofit, Executive Board, BPO (le glossaire a « Process owner », pas le sigle), Business Data Owner (le glossaire a « Data owner »), Guided Answers, Knowledge Base, Ask an Expert Peer, Custom Fields and Logic, CBC (le glossaire a « Central Business Configuration »), les trois scénarios d'upgrade (Purely Technical, Leverage Innovations, Embed LoB Products). Je n'ai pas trouvé non plus System Conversion, New Implementation ni Selective Data Transition sous ces noms (seulement « SDT »). Peut-être sous greenfield / brownfield : je ne sais pas.
- Les quatre schémas intégrés (adoption × transition, leviers DVM, qui forme qui, options d'extension) ne sont pas repris. Le premier m'intéresse beaucoup : Big Bang contre vagues, je ne le comprends pas seul.

Les cas qui me parlent le plus : 2 (sponsor et UAT), 9 (Big Bang ou vagues), 8 (nouveau DG, qui décide quoi), 3 (refus du fit-to-standard, en logistique), 5 (correctif perdu, retrofit), 7 (sortie d'hypercare), 6 (prix ferme), 10 (données et historique). Ce sont mes comités. Moins : 4 (outils SAP, trop interne à l'équipe), 12 (cloud public, mon programme est en conversion), 13 (upgrade deux ans après, hors de ma mission). 1 et 11 au milieu : utiles, mais je ne suis pas en Discover, et la conduite du changement n'est pas mon cœur.

Nom de section : « Mises en situation ». « Entraînement » fait scolaire et sonne quiz. « Cas de la vie réelle » promet du vécu, alors que les cas sont construits. Sous-titre possible : « Ce que vous répondez quand on vous met la pression ».

Suivi
- 2026-12-21 · persona-pm · besoin exprimé
- 2026-12-21 · persona-pm · lot 9 testé : couvert en grande partie. Pas encore couverts : « À retenir » court (une phrase à garder), le lien retour depuis les frises, le suivi des cas travaillés (B-004). Rapport : `rapports/2026-12-21-lot-9-mises-en-situation.md`
