# La migration des données : un cycle, répété jusqu'à la bascule

Dossier de contenu de l'expert SAP, 01/12/2026. Lot 8 « Démarrer sans casse », sujet 3 de `contenus/manques-portail.md`, lancé par Walid le 01/12/2026. Les autres dossiers du lot : `demarrer-cutover.md`, `demarrer-tests.md`, `demarrer-interfaces.md`, `demarrer-autorisations.md`.

Exemple fil rouge : **Nordval** (fictif), qui déploie son site de Porto en vague 2 sur le core model du site pilote de Lyon (frise roll-out). Mêmes codes fictifs que `donnees-organisation.md` : société NV02 Nordval Portugal, division NV20, magasins 0001 Pièces et 0002 Quarantaine, organisation d'achats centrale NA01, organisation commerciale NS02, numéro d'entrepôt EWM PT01 (2 400 emplacements). Les taux de rejet (22 %, 4 %, 0,5 %), la durée de chargement (5 h 40 pour 8 heures) et l'écart final (12 articles sur 12 000) sont ceux de la frise roll-out. Tous les chiffres sont fictifs.

Pourquoi Nordval et pas Ternova : la page explique une migration classique, d'un ancien logiciel vers S/4HANA. Ternova, en brownfield, convertit son système au lieu de migrer ses données ; il apparaît dans le bloc « Selon le scénario », avec Calvane et Alvéa.

---

## 0. Forme et champs pour le développeur

### Ce que montre la page

Quatre blocs, de haut en bas.

1. **Le cycle de migration.** Six étapes disposées en boucle (Extraction, Nettoyage, Mapping, Chargement, Réconciliation, Signature). Une flèche de retour, de Signature vers Extraction, porte l'étiquette `cycle.retour` (« cycle suivant »). Même principe visuel que les étapes des flux (cartes numérotées), mais en anneau.
2. **Les cycles successifs.** Une ligne horizontale de cinq jalons : Migration à blanc 1, 2, 3, Répétition générale, Reprise finale. Sous la ligne, deux petits graphiques alignés sur les jalons : le taux de rejet (barres) et la durée de chargement comparée à la fenêtre de 8 heures (barres + ligne horizontale de la fenêtre). Les valeurs sont dans `cycles.items[].resultat`.
3. **Les données ouvertes de la logistique.** Une liste à cocher, une ligne par type de donnée ouverte. Chaque ligne porte une étiquette `quand` (« avant le gel » ou « pendant la bascule »), qui pourra servir de filtre.
4. **Selon le scénario.** Quatre cartes côte à côte (greenfield, brownfield, bluefield, roll-out), chacune avec son entreprise fictive et un lien vers sa frise.

En pied de page : deux encadrés courts, **Les outils** (liste) et **Les signaux d'alerte** (liste de signaux, chacun avec la question à poser).

Version téléphone : l'anneau devient une liste numérotée ; la ligne des cycles devient une liste verticale avec les deux valeurs en clair ; les cartes de scénario s'empilent.

### Éléments cliquables

| Élément | Au clic |
|---|---|
| Chaque étape du cycle (6) | Popup : `quoi`, `qui`, `livrable`, `indicateur`, `r` (liste de `[risque, parade]`), `ex`, `dp`. |
| Chaque jalon des cycles (5) | Popup : `quand`, `objectif`, `perimetre`, `sortie` (critère de sortie), `resultat`, `ex`, `dp`. |
| Chaque ligne des données ouvertes (9) | Popup : `quoi`, `quand`, `comment`, `controle`, `ex`, `dp`. |
| Chaque carte de scénario (4) | Popup : `reprise`, `outil`, `piege`, `ex`, `dp`, bouton `lien`. |
| Chaque outil (5) | Petite popup : `quoi`, `quand`, `statut`. |

Précédent / Suivant parcourt les six étapes, puis les cinq jalons. Les risques s'affichent comme dans les frises (risque, puis « Parade »). L'ambre `--jalon` reste réservé au repère de la vanne, s'il apparaît dans l'exemple.

### Champs JSON proposés

```
entete     : { titre, sousTitre, intro, exemple }
cycle      : { titre, intro, retour,
               etapes[]: { id, n, t, s, quoi, qui, livrable, indicateur,
                           r[]: [risque, parade], ex, dp } }
cycles     : { titre, intro, fenetre, legendeRejets, legendeDuree,
               items[]: { id, t, court, quand, objectif, perimetre, sortie,
                          resultat: { rejets, duree, texte }, ex, dp },
               conclusion }
ouvertes   : { titre, intro,
               items[]: { id, t, quand, quoi, comment, controle, ex, dp } }
scenarios  : { titre, intro,
               items[]: { id, scenario, entreprise, reprise, outil, piege,
                          ex, dp, lien: { libelle, href } } }
outils     : { titre, items[]: { id, nom, quoi, quand, statut } }
alertes    : { titre, items[]: { signal, question } }
```

`quand` dans `ouvertes` vaut `avant` ou `bascule`. `resultat.rejets` est un pourcentage (nombre), `resultat.duree` un nombre d'heures (décimal) ou `null`. Le gras `**terme**` n'est utilisé que pour des termes présents au glossaire, ou listés en section 3 (à créer avant la mise en page, sinon `verifier.mjs` les refuse).

Page proposée : `schemas/demarrer-migration.html` et `schemas/demarrer-migration-en.html`.

---

## 1. Contenu en français

### En-tête

- `titre` : La migration des données
- `sousTitre` : Un cycle, répété jusqu'à la bascule
- `intro` : Migrer, ce n'est pas charger une fois. C'est un cycle en six étapes, répété trois ou quatre fois, jusqu'à ce que les rejets et la durée tiennent dans la fenêtre de bascule. Le métier y joue un rôle que l'intégrateur ne peut pas tenir : nettoyer et signer. Cliquez sur une étape, un cycle ou une donnée ouverte.
- `exemple` : Exemple fil rouge : le site de Porto de Nordval (fictif), déployé en vague 2 sur le core model. Codes et chiffres fictifs.

### Le cycle de migration (`cycle`)

- `titre` : Le cycle de migration
- `intro` : Chaque migration à blanc refait les six étapes. Seule la dernière, pendant la bascule, compte pour de vrai.
- `retour` : cycle suivant

**Étape 1 · Extraction (`id: extraction`)**
- `n` : 1
- `t` : Extraction
- `s` : Sortir les données de l'ancien système
- `quoi` : On extrait les données de l'ancien logiciel du site, dans des fichiers ou des tables intermédiaires. Le périmètre est fixé à l'avance : quelles fiches, quels documents en cours, à quelle date.
- `qui` : L'équipe informatique de l'ancien système, souvent avec un prestataire qui le connaît. L'intégrateur fournit le format attendu.
- `livrable` : Les fichiers d'extraction, avec un comptage par objet (nombre de fiches extraites).
- `indicateur` : Nombre de fiches extraites, par objet, comparé à l'ancien système.
- `r` :
  - [Personne ne sait plus extraire l'ancien système : le prestataire est parti, la documentation manque., Identifier la personne dès le cadrage. Lui faire faire une extraction d'essai en Prepare.]
  - [Le périmètre glisse : on extrait « tout, au cas où »., Faire valider des règles de sélection écrites (fiches actives depuis deux ans, par exemple) par le data owner.]
- `ex` : Porto extrait 12 000 articles, 640 fournisseurs et clients, 2 400 emplacements et les documents en cours. L'ancien logiciel est maintenu par un prestataire local : il signe un engagement de quatre extractions.
- `dp` : L'extraction dépend souvent d'un acteur hors contrat avec l'intégrateur. Le contractualiser tôt, avec un nombre d'extractions et des dates.

**Étape 2 · Nettoyage (`id: nettoyage`)**
- `n` : 2
- `t` : Nettoyage
- `s` : Corriger à la source, pas pendant le chargement
- `quoi` : On corrige les données fausses, incomplètes ou en double. On supprime ce qui ne sert plus. On complète ce que S/4HANA exige et que l'ancien système n'avait pas.
- `qui` : Le métier, sous la responsabilité du **Data owner** de chaque objet. L'intégrateur fournit les rapports d'erreurs ; il ne décide pas à la place du métier.
- `livrable` : Des listes d'erreurs traitées, objet par objet, et des règles de nettoyage écrites.
- `indicateur` : Nombre d'erreurs ouvertes par objet, chaque semaine. Il doit baisser d'un cycle à l'autre.
- `r` :
  - [Le métier n'a pas de temps : le nettoyage arrive après ses tâches courantes., Chiffrer la charge en jours, la planifier, nommer les personnes. Suivre le reste à faire en comité.]
  - [On « nettoie » dans les règles de chargement : la donnée reste fausse dans l'ancien système et revient au cycle suivant., Corriger à la source. Les règles de transformation ne servent qu'aux conversions de format.]
- `ex` : L'évaluation du site a trouvé 18 % d'articles sans unité d'emballage. Le data owner de Porto fait compléter les fiches dans l'ancien logiciel, par lots de 500, en six semaines.
- `dp` : C'est l'étape la plus sous-estimée, et la seule que l'intégrateur ne peut pas faire. Exiger un data owner nommé, un plan de nettoyage chiffré et un indicateur hebdomadaire.

**Étape 3 · Mapping (`id: mapping`)**
- `n` : 3
- `t` : Mapping
- `s` : Faire correspondre l'ancien et le nouveau
- `quoi` : On écrit les règles qui transforment chaque donnée de l'ancien système en donnée S/4HANA : quel champ va où, quelle valeur devient quelle valeur. Les codes du site (unités, groupes d'articles, conditions de paiement) deviennent ceux du core model.
- `qui` : Les consultants de l'intégrateur, avec les key users du site. Le data owner valide les tables de correspondance.
- `livrable` : Le document de **Mapping** par objet et les tables de correspondance des valeurs, versionnés.
- `indicateur` : Nombre de valeurs sans correspondance. Il doit être nul avant le chargement.
- `r` :
  - [Une valeur de l'ancien système n'a pas d'équivalent dans le core model., La remonter à la design authority du core model. Ne pas créer de valeur locale sans décision.]
  - [Les règles changent entre deux cycles sans trace., Versionner les règles. Chaque changement de règle passe dans le journal du cycle suivant.]
- `ex` : Dans l'ancien logiciel, la vanne se compte en boîtes de 10. Le core model la compte à la pièce. La règle de **Mapping** convertit : 36 boîtes deviennent 360 pièces.
- `dp` : Le mapping est un livrable, pas un détail technique. Demander qui le valide côté métier et où est sa dernière version.

**Étape 4 · Chargement (`id: chargement`)**
- `n` : 4
- `t` : Chargement
- `s` : Dans l'ordre, et en mesurant la durée
- `quoi` : On charge les données dans S/4HANA, dans un ordre fixe : d'abord les données de base (Business Partners, articles, emplacements), puis ce qui en dépend, puis les **Données ouvertes**. Chaque fiche refusée part dans un rapport de rejets.
- `qui` : L'équipe de migration de l'intégrateur, avec l'outil retenu (souvent le **Migration Cockpit**).
- `livrable` : Le journal de chargement : fiches chargées, fiches rejetées et motif, durée par objet.
- `indicateur` : Taux de rejet par objet. Durée totale, comparée à la fenêtre de bascule.
- `r` :
  - [Le chargement ne tient pas dans la fenêtre de bascule., Mesurer la durée dès le deuxième cycle, avec les volumes réels. Paralléliser, ou charger les données de base avant le gel.]
  - [Un objet est chargé avant celui dont il dépend : rejets en cascade., Écrire l'ordre de chargement dans le runbook et le respecter à chaque cycle.]
- `ex` : Au troisième cycle, tout le chargement prend 5 h 40, pour une fenêtre de 8 heures. Le taux de rejet tombe à 0,5 %.
- `dp` : Deux chiffres à demander après chaque cycle : le taux de rejet et la durée. Le premier dit si les données sont prêtes, le second si la bascule tient.

**Étape 5 · Réconciliation (`id: reconciliation`)**
- `n` : 5
- `t` : Réconciliation
- `s` : Prouver que rien ne s'est perdu
- `quoi` : On compare l'ancien système et S/4HANA : nombre de fiches, quantités en stock, valeurs, montants ouverts. Chaque écart est expliqué : rejet connu, règle de mapping, ou erreur.
- `qui` : Le métier et la finance, avec des rapports préparés par l'équipe de migration. Pas l'intégrateur seul.
- `livrable` : Le dossier de **Réconciliation** : comptages et montants, avant et après, écarts expliqués.
- `indicateur` : Écarts non expliqués, en nombre et en valeur. Objectif : zéro.
- `r` :
  - [L'intégrateur réconcilie lui-même et déclare « conforme »., Faire réconcilier par le métier et la finance, avec leurs propres rapports de l'ancien système.]
  - [On compare des totaux qui se compensent : 50 pièces en trop ici, 50 en moins là., Réconcilier par article et par emplacement, pas seulement en total.]
- `ex` : Le stock de Porto vaut la même chose dans les deux systèmes, au centime près. La quantité de vannes aussi : 360 pièces. Mais 12 articles sur 12 000 ont un écart de quantité, qui se compense en valeur : sans contrôle article par article, il passait inaperçu.
- `dp` : Ne jamais accepter une réconciliation faite par celui qui a chargé. Demander qui l'a faite, à quel niveau de détail, et combien d'écarts restent non expliqués.

**Étape 6 · Signature (`id: signature`)**
- `n` : 6
- `t` : Signature
- `s` : Le métier accepte ses données
- `quoi` : Le data owner de chaque objet signe : les données chargées sont justes, ou les écarts restants sont acceptés. Pour la bascule, cette signature conditionne l'ouverture du système.
- `qui` : Les data owners, puis le directeur du site pour l'ensemble.
- `livrable` : Un procès-verbal de signature par objet, avec les réserves.
- `indicateur` : Objets signés sur objets chargés.
- `r` :
  - [La signature devient une formalité : on signe sans regarder., Faire signer sur un échantillon contrôlé par le signataire lui-même (vingt fiches tirées au hasard, par exemple).]
  - [Personne n'a le pouvoir de signer., Nommer les signataires dans la gouvernance du programme, dès Prepare.]
- `ex` : Pour la reprise finale, le directeur du site de Porto signe le dimanche à 14 h, avant l'ouverture. La réserve sur les 12 articles est levée après correction.
- `dp` : La signature transfère la responsabilité des données au métier. Sans elle, le moindre écart après le démarrage devient un litige avec l'intégrateur.

### Les cycles successifs (`cycles`)

- `titre` : Les cycles successifs
- `intro` : Chaque cycle a un objectif différent. Le premier sert à découvrir les problèmes, le dernier à prouver que la bascule tient. Il n'existe pas de nombre officiel de cycles : trois migrations à blanc et une répétition générale sont un repère courant, qui dépend du volume et de la qualité de départ.
- `fenetre` : 8
- `legendeRejets` : Taux de rejet (%)
- `legendeDuree` : Durée de chargement (heures), comparée à la fenêtre de 8 heures

**Cycle 1 · Migration à blanc 1 (`id: mb1`)**
- `t` : Migration à blanc 1
- `court` : MB1
- `quand` : Début de la phase d'adaptation, environ cinq mois avant le démarrage.
- `objectif` : Découvrir. Tester les extractions, les règles de mapping et l'outil. Mesurer la qualité réelle des données.
- `perimetre` : Les données de base seulement : Business Partners, articles, emplacements.
- `sortie` : Chaque objet passe de bout en bout. La liste des erreurs est connue et attribuée.
- `resultat` : `rejets: 22`, `duree: null`, `texte` : 22 % de rejets. Durée non mesurée : chargement par morceaux.
- `ex` : Les rejets viennent surtout des unités d'emballage manquantes et d'emplacements en double. Le data owner lance le nettoyage.
- `dp` : Un taux élevé au premier cycle est normal. Ce qui inquiète, c'est un premier cycle tardif : il laisse trop peu de temps pour nettoyer.

**Cycle 2 · Migration à blanc 2 (`id: mb2`)**
- `t` : Migration à blanc 2
- `court` : MB2
- `quand` : Environ trois mois avant le démarrage.
- `objectif` : Corriger. Vérifier que le nettoyage a porté. Ajouter les données ouvertes, sur un extrait.
- `perimetre` : Toutes les données de base, plus un extrait des données ouvertes (stock, commandes en cours).
- `sortie` : Rejets sous 5 %. Première réconciliation faite par le métier.
- `resultat` : `rejets: 4`, `duree: 9.5`, `texte` : 4 % de rejets. Chargement en 9 h 30 : au-dessus de la fenêtre.
- `ex` : Les données de base passent bien. Le chargement dépasse la fenêtre : l'équipe décide de charger les données de base la semaine d'avant, et de ne garder dans la fenêtre que les données ouvertes et les contrôles.
- `dp` : Demander la durée dès ce cycle. Si elle dépasse la fenêtre, c'est maintenant qu'on change la stratégie de chargement, pas pendant la répétition.

**Cycle 3 · Migration à blanc 3 (`id: mb3`)**
- `t` : Migration à blanc 3
- `court` : MB3
- `quand` : Environ six semaines avant le démarrage.
- `objectif` : Prouver. Volumes réels, ordre réel, durée réelle, réconciliation complète.
- `perimetre` : Tout, avec une extraction fraîche, dans un système de test proche de la production.
- `sortie` : Rejets sous 1 %. Durée dans la fenêtre. Réconciliation signée.
- `resultat` : `rejets: 0.5`, `duree: 5.67`, `texte` : 0,5 % de rejets. Chargement en 5 h 40, pour une fenêtre de 8 heures.
- `ex` : Les 0,5 % restants sont connus : des articles bloqués à supprimer, que le data owner accepte de ne pas reprendre.
- `dp` : C'est le cycle qui alimente le go / no-go. Exiger les trois preuves : rejets, durée, réconciliation signée.

**Cycle 4 · Répétition générale (`id: repetition`)**
- `t` : Répétition générale
- `court` : Répétition
- `quand` : Trois semaines avant le démarrage.
- `objectif` : Répéter la bascule entière, chronométrée, avec les vraies équipes. La migration n'en est qu'une partie.
- `perimetre` : Le **Runbook** complet : arrêt, inventaire, extraction, chargement, réconciliation, contrôles.
- `sortie` : La bascule entière tient dans la fenêtre, avec une marge.
- `resultat` : `rejets: 0.3`, `duree: 9.17`, `texte` : Bascule complète en 9 h 10, pour 8 heures prévues. Chargement seul dans les temps.
- `ex` : Le chargement tient. Ce sont les contrôles et la réconciliation qui débordent. Deux tâches sont mises en parallèle ; la marge revient à 40 minutes.
- `dp` : Une **Dress rehearsal** qui déborde est utile : elle déborde trois semaines avant, pas le jour J. Demander quelles tâches ont été modifiées après la répétition, et si elles ont été rejouées.

**Cycle 5 · Reprise finale (`id: finale`)**
- `t` : Reprise finale
- `court` : Bascule
- `quand` : Le week-end du démarrage.
- `objectif` : Charger pour de vrai, réconcilier, signer, ouvrir.
- `perimetre` : Les données ouvertes, extraites après le dernier mouvement dans l'ancien système. Les données de base sont déjà chargées.
- `sortie` : Réconciliation signée par le métier et la finance. Décision d'ouverture.
- `resultat` : `rejets: 0.1`, `duree: 5.1`, `texte` : Écart de 12 articles sur 12 000, corrigé avant l'ouverture.
- `ex` : L'ancien logiciel s'arrête le vendredi à 18 h, après l'inventaire. Chargement, réconciliation, signature le dimanche à 14 h. Ouverture à 16 h.
- `dp` : Le jour J ne doit rien apprendre de nouveau. S'il découvre un problème que les cycles n'ont jamais vu, c'est que le dernier cycle n'était pas représentatif.
- `conclusion` : De 22 % à 0,5 % en trois cycles : c'est le nettoyage du métier qui fait baisser la courbe, pas l'outil. Un taux qui stagne d'un cycle à l'autre est le premier signal d'alerte.

### Les données ouvertes de la logistique (`ouvertes`)

- `titre` : Les données ouvertes de la logistique
- `intro` : Les **Données ouvertes** sont ce qui est en cours au moment de la bascule. Elles changent chaque jour : on ne peut les reprendre qu'après le dernier mouvement dans l'ancien système. D'où la règle : réduire avant le gel, reprendre pendant la bascule, réconcilier tout de suite.

**Donnée 1 · Stock (`id: stock`)**
- `t` : Stock par article, emplacement et lot
- `quand` : bascule
- `quoi` : Les quantités en stock, par article, par magasin, par emplacement et, si l'article est géré par **Lot**, par lot. Avec leur statut : libre, en contrôle, bloqué.
- `comment` : Inventaire physique juste avant la reprise, puis chargement des quantités comptées, avec leur valeur.
- `controle` : Quantité et valeur par article et par emplacement, avant et après. Signée par la logistique et la finance.
- `ex` : Porto compte tout son stock le vendredi soir. La vanne : 360 pièces, rangées dans 3 emplacements de PT01.
- `dp` : La valeur du stock repris devient le stock d'ouverture de la comptabilité. Faire signer les prix par le contrôle de gestion avant le dernier cycle.

**Donnée 2 · Commandes d'achat ouvertes (`id: commandesAchat`)**
- `t` : Commandes d'achat ouvertes
- `quand` : bascule
- `quoi` : Les commandes passées aux fournisseurs et pas encore livrées, en tout ou en partie.
- `comment` : Reprise de la seule quantité restant à livrer. Les commandes très anciennes sont soldées avant, pas reprises.
- `controle` : Nombre de commandes et quantités restantes, par fournisseur.
- `ex` : 310 commandes ouvertes à Porto. 40 ont plus de six mois : les acheteurs les soldent avant le gel.
- `dp` : Chaque commande reprise sans raison est une livraison qu'on attendra pour rien. Demander combien de commandes anciennes ont été soldées.

**Donnée 3 · Réceptions non facturées (`id: grir`)**
- `t` : Réceptions non facturées
- `quand` : bascule
- `quoi` : La marchandise reçue dont la facture du fournisseur n'est pas encore arrivée. Dans SAP, elle se suit sur le **Compte GR/IR**.
- `comment` : Pas de règle unique. Soit les factures restantes arrivent dans l'ancien système jusqu'à son extinction, soit le solde est repris dans S/4HANA. Décision de la finance.
- `controle` : Solde des réceptions non facturées, avant et après, par fournisseur.
- `ex` : Nordval choisit de terminer ces factures dans l'ancien logiciel pendant deux mois. Les fournisseurs sont prévenus de l'adresse de facturation.
- `dp` : Faire trancher la règle par la finance en conception, pas pendant la répétition. Sinon, les premières factures du lundi sont bloquées.

**Donnée 4 · Livraisons entrantes en cours (`id: livraisonsEntrantes`)**
- `t` : Livraisons entrantes en cours
- `quand` : avant
- `quoi` : Les avis d'arrivée des fournisseurs (**ASN**) et les camions annoncés, pas encore reçus.
- `comment` : De préférence, les recevoir toutes avant le gel. Les fournisseurs sont prévenus de ne pas livrer pendant la bascule.
- `controle` : Zéro livraison entrante ouverte au moment du gel.
- `ex` : Porto demande aux fournisseurs de ne rien livrer du vendredi midi au lundi matin.
- `dp` : Le calendrier des fournisseurs n'est pas celui du programme. Faire envoyer le courrier aux fournisseurs un mois avant.

**Donnée 5 · Commandes clients ouvertes (`id: commandesClients`)**
- `t` : Commandes clients ouvertes
- `quand` : bascule
- `quoi` : Les commandes des clients pas encore livrées.
- `comment` : Reprise de la quantité restant à livrer, avec la date promise et le prix.
- `controle` : Nombre de commandes, quantités et montants, par client.
- `ex` : 540 commandes ouvertes, reprises avec leur date promise. Un contrôle par échantillon vérifie les prix.
- `dp` : Une commande perdue se voit chez le client, pas chez vous. Faire contrôler les 20 plus gros clients un par un.

**Donnée 6 · Livraisons sortantes en cours (`id: livraisonsSortantes`)**
- `t` : Livraisons sortantes en cours
- `quand` : avant
- `quoi` : Les livraisons en préparation dans l'entrepôt, pas encore expédiées.
- `comment` : Les expédier avant le gel, ou les annuler et les recréer dans S/4HANA à partir de la commande.
- `controle` : Zéro livraison à moitié préparée au moment du gel.
- `ex` : Le dernier camion part le vendredi à 14 h. Les livraisons non parties sont annulées et seront recréées le dimanche.
- `dp` : Une livraison à moitié préparée est la reprise la plus risquée : la marchandise n'est ni en stock, ni partie. L'interdire au gel.

**Donnée 7 · Ordres de fabrication en cours (`id: ordresFab`)**
- `t` : Ordres de fabrication en cours
- `quand` : avant
- `quoi` : Les ordres lancés en atelier, pas encore terminés.
- `comment` : Les terminer avant le gel. Sinon, reprendre l'ordre avec ce qui reste à faire et les composants déjà consommés : complexe, à éviter.
- `controle` : Liste des ordres ouverts au gel, avec un responsable par ordre.
- `ex` : Porto ne fabrique pas. Chez Ternova, l'atelier kits TN20 termine ses ordres d'assemblage avant tout changement de système.
- `dp` : Pour un site qui fabrique, demander combien d'ordres seront encore ouverts au gel, et pourquoi.

**Donnée 8 · Contrats et programmes de livraison en vigueur (`id: contrats`)**
- `t` : Contrats et programmes de livraison en vigueur
- `quand` : avant
- `quoi` : Les accords d'achat en cours avec leurs prix et quantités restantes.
- `comment` : Reprise des accords en vigueur à la date de bascule, avec ce qui reste à commander. Les accords qui expirent dans les trois mois sont renégociés ou prolongés avant.
- `controle` : Quantité ou valeur restante par accord.
- `ex` : Le contrat de vannes du site court jusqu'en juin : il est repris avec ses 2 000 pièces restantes.
- `dp` : Demander la liste des accords qui expirent autour de la bascule. Un contrat expiré le lundi bloque les commandes du lundi.

**Donnée 9 · Stocks spéciaux (`id: stocksSpeciaux`)**
- `t` : Stock chez des tiers ou appartenant à des tiers
- `quand` : bascule
- `quoi` : Le stock du site chez un sous-traitant, le stock en consignation d'un fournisseur, le stock d'un client gardé sur place.
- `comment` : Inventaire contradictoire avec le tiers, puis reprise dans le bon statut.
- `controle` : Quantités confirmées par écrit par le tiers.
- `ex` : Un fournisseur garde 200 joints en consignation à Porto. Ils sont repris comme stock du fournisseur, pas de Nordval.
- `dp` : Ces stocks sont souvent oubliés parce qu'ils ne sont pas « à nous ». Les faire lister au cadrage.

### Selon le scénario (`scenarios`)

- `titre` : Selon le scénario
- `intro` : Ce qu'on reprend dépend du scénario de mise en œuvre.

**Greenfield (`id: greenfield`)**
- `scenario` : Greenfield
- `entreprise` : Calvane
- `reprise` : Données de base et données ouvertes. Pas d'historique : il reste consultable dans l'ancien système ou dans une archive.
- `outil` : Le Migration Cockpit, ou un outil tiers de nettoyage et de chargement.
- `piege` : Croire qu'on « repart propre » sans nettoyer : les erreurs de l'ancien système passent dans le nouveau.
- `ex` : Calvane reprend 3 200 fiches article. Premier cycle : 18 % de rejets. Troisième cycle : 2 %.
- `dp` : Faire trancher tôt l'accès à l'historique : rapports, audit, garanties clients.
- `lien` : « Voir la frise greenfield » → `frises/greenfield.html`

**Brownfield (`id: brownfield`)**
- `scenario` : Brownfield
- `entreprise` : Ternova
- `reprise` : Rien n'est chargé : tout le système est converti, historique compris. Le travail de données se fait avant, dans l'ancien système : nettoyage, conversion des clients et fournisseurs en Business Partners, archivage.
- `outil` : Les outils de conversion de SAP. Le Migration Cockpit ne sert pas ici.
- `piege` : Croire qu'il n'y a « pas de migration de données » : la préparation des données est souvent le chemin critique.
- `ex` : Ternova a 45 000 clients et fournisseurs à convertir. 3 200 sont en erreur à la première synchronisation.
- `dp` : Suivre les fiches en erreur de conversion chaque semaine, et la durée de chaque conversion à blanc.
- `lien` : « Voir la frise brownfield » → `frises/brownfield.html`

**Bluefield (`id: bluefield`)**
- `scenario` : Bluefield
- `entreprise` : Alvéa
- `reprise` : Une sélection : certaines sociétés, certaines années, certains processus. Le reste est laissé ou reconçu.
- `outil` : Des outils de transformation sélective (SAP ou partenaires).
- `piege` : Une sélection mal définie : les documents qui relient deux périmètres sont coupés en deux.
- `ex` : Alvéa reprend trois années d'historique pour deux sociétés, et aucune pour la troisième.
- `dp` : Exiger des règles de sélection écrites et testées sur un cycle complet.
- `lien` : « Voir la frise bluefield » → `frises/bluefield.html`

**Roll-out (`id: rollout`)**
- `scenario` : Roll-out
- `entreprise` : Nordval
- `reprise` : Les données du site, dans un système qui tourne déjà pour d'autres sites. Les fiches communes existent : on les étend au site. Les fiches propres au site sont créées.
- `outil` : Le Migration Cockpit, avec les règles du core model.
- `piege` : Écraser une fiche commune avec une donnée locale : l'erreur touche tous les sites.
- `ex` : 9 000 des 12 000 articles de Porto existent dans le core model : on les étend à NV20. Les 3 000 autres sont créés.
- `dp` : Demander qui contrôle les modifications de fiches communes pendant la migration du site.
- `lien` : « Voir la frise roll-out » → `frises/rollout.html`

### Les outils (`outils`)

- `titre` : Les outils, en un mot
- items :
  - `cockpit` · **Migration Cockpit** · `quoi` : L'outil de chargement de SAP, livré avec S/4HANA. Application Fiori « Migrate Your Data ». Deux approches : tables intermédiaires (remplies par fichiers modèles ou par un outil d'extraction) et transfert direct depuis un système SAP. Des objets de migration standard existent pour les données ouvertes (stock, commandes d'achat ouvertes…). · `quand` : Greenfield, roll-out. · `statut` : L'ancienne transaction (LTMC) est remplacée par l'application Fiori. La version exacte de l'arrêt diffère selon les sources : à vérifier pour la version cible.
  - `tiers` · Outils tiers de nettoyage et de chargement · `quoi` : Logiciels de partenaires qui extraient, nettoient, transforment et chargent, avec des rapports de qualité. Exemple au glossaire : **Syniti ADMM**. · `quand` : Gros volumes, plusieurs sources, qualité faible au départ. · `statut` : Licence en plus ; à arbitrer au cadrage.
  - `selectif` · **SAP LT** · `quoi` : Outil de transfert d'un périmètre choisi d'un système SAP vers un autre. · `quand` : Bluefield, séparation ou fusion de sociétés. · `statut` : Souvent avec un partenaire spécialisé.
  - `conversion` · Outils de conversion · `quoi` : Les outils qui convertissent un ECC en S/4HANA (préparation, contrôles, conversion technique). · `quand` : Brownfield. · `statut` : Voir la frise brownfield.
  - `entrepot` · Outils de reprise de l'entrepôt · `quoi` : Programmes SAP qui reprennent emplacements, données d'entrepôt des articles et stock de LE-WM vers EWM. · `quand` : Passage de LE-WM à EWM. · `statut` : Existent ; périmètre et version à vérifier pour EWM embarqué.

### Les signaux d'alerte (`alertes`)

- `titre` : Les signaux d'alerte
- items :
  - `signal` : Le taux de rejet ne baisse pas d'un cycle à l'autre. · `question` : Qui nettoie, combien de jours par semaine, et où en est le reste à faire ?
  - `signal` : La première migration à blanc arrive moins de quatre mois avant le démarrage. · `question` : Combien de cycles reste-t-il, et lequel mesurera la durée ?
  - `signal` : La réconciliation est faite par l'intégrateur seul. · `question` : Qui, côté métier et finance, a refait les comptages ?
  - `signal` : On « corrige dans les règles de chargement ». · `question` : La donnée est-elle corrigée dans l'ancien système, ou reviendra-t-elle au cycle suivant ?
  - `signal` : Personne ne connaît la durée de chargement. · `question` : Quelle durée au dernier cycle, pour quelle fenêtre ?
  - `signal` : Les données ouvertes ne sont pas listées dans le runbook. · `question` : Pour chaque type, qui le réduit avant le gel, qui le reprend, qui le contrôle ?

---

## 2. Content in English

### Header

- `titre`: Data migration
- `sousTitre`: One cycle, repeated until cutover
- `intro`: Migrating is not loading once. It is a six-step cycle, repeated three or four times, until rejects and load time fit in the cutover window. The business plays a part the integrator cannot play: cleansing and signing off. Click a step, a cycle or an open item.
- `exemple`: Running example: Nordval's Porto site (fictitious), deployed in wave 2 on the core model. Codes and figures are fictitious.

### The migration cycle (`cycle`)

- `titre`: The migration cycle
- `intro`: Each mock migration runs the six steps again. Only the last one, during cutover, is for real.
- `retour`: next cycle

**Step 1 · Extraction (`id: extraction`)**
- `n`: 1
- `t`: Extraction
- `s`: Getting the data out of the old system
- `quoi`: Data is extracted from the site's old software into files or intermediate tables. The scope is set in advance: which records, which open documents, at what date.
- `qui`: The old system's IT team, often with a provider who knows it. The integrator supplies the expected format.
- `livrable`: The extraction files, with a count per object (number of records extracted).
- `indicateur`: Number of records extracted per object, compared with the old system.
- `r`:
  - [Nobody knows how to extract from the old system any more: the provider has left, the documentation is missing., Identify the person during scoping. Have them run a trial extraction in Prepare.]
  - [Scope creeps: "extract everything, just in case"., Have written selection rules (records active in the last two years, for example) approved by the data owner.]
- `ex`: Porto extracts 12,000 materials, 640 suppliers and customers, 2,400 storage bins and the open documents. The old software is maintained by a local provider, who signs up for four extractions.
- `dp`: Extraction often depends on a party with no contract with the integrator. Contract it early, with a number of extractions and dates.

**Step 2 · Cleansing (`id: nettoyage`)**
- `n`: 2
- `t`: Cleansing
- `s`: Fix at the source, not during the load
- `quoi`: Wrong, incomplete or duplicate data is fixed. What is no longer used is removed. What S/4HANA requires and the old system did not have is added.
- `qui`: The business, under the **Data owner** of each object. The integrator supplies the error reports; it does not decide for the business.
- `livrable`: Error lists worked off, object by object, and written cleansing rules.
- `indicateur`: Number of open errors per object, every week. It must fall from one cycle to the next.
- `r`:
  - [The business has no time: cleansing comes after day-to-day work., Estimate the effort in days, plan it, name the people. Track the remaining work in committee.]
  - [Data is "cleansed" in the load rules: it stays wrong in the old system and comes back in the next cycle., Fix at the source. Transformation rules are only for format conversions.]
- `ex`: The site assessment found 18% of materials with no packaging unit. Porto's data owner has the records completed in the old software, in batches of 500, over six weeks.
- `dp`: The most underestimated step, and the only one the integrator cannot do. Require a named data owner, a costed cleansing plan and a weekly indicator.

**Step 3 · Mapping (`id: mapping`)**
- `n`: 3
- `t`: Mapping
- `s`: Matching old and new
- `quoi`: The rules that turn each piece of old-system data into S/4HANA data are written: which field goes where, which value becomes which value. The site's codes (units, material groups, payment terms) become the core model's.
- `qui`: The integrator's consultants, with the site's key users. The data owner approves the value mapping tables.
- `livrable`: The **Mapping** document per object and the value mapping tables, under version control.
- `indicateur`: Number of values with no match. It must be zero before the load.
- `r`:
  - [An old-system value has no equivalent in the core model., Escalate it to the core model's design authority. Do not create a local value without a decision.]
  - [Rules change between two cycles without a trace., Version the rules. Every rule change goes into the next cycle's log.]
- `ex`: In the old software, the valve is counted in boxes of 10. The core model counts it in pieces. The **Mapping** rule converts: 36 boxes become 360 pieces.
- `dp`: Mapping is a deliverable, not a technical detail. Ask who approves it on the business side and where its latest version is.

**Step 4 · Load (`id: chargement`)**
- `n`: 4
- `t`: Load
- `s`: In order, and timed
- `quoi`: Data is loaded into S/4HANA in a fixed order: master data first (Business Partners, materials, storage bins), then what depends on it, then **Open items**. Each rejected record goes into a reject report.
- `qui`: The integrator's migration team, with the chosen tool (often the **Migration Cockpit**).
- `livrable`: The load log: records loaded, records rejected and why, time per object.
- `indicateur`: Reject rate per object. Total time, compared with the cutover window.
- `r`:
  - [The load does not fit in the cutover window., Measure the time from the second cycle, with real volumes. Run in parallel, or load master data before the freeze.]
  - [An object is loaded before the one it depends on: cascading rejects., Write the load order into the runbook and follow it in every cycle.]
- `ex`: In the third cycle, the whole load takes 5 h 40 for an 8-hour window. The reject rate falls to 0.5%.
- `dp`: Two figures to ask for after each cycle: reject rate and time. The first says whether the data is ready, the second whether cutover will hold.

**Step 5 · Reconciliation (`id: reconciliation`)**
- `n`: 5
- `t`: Reconciliation
- `s`: Proving nothing was lost
- `quoi`: The old system and S/4HANA are compared: record counts, stock quantities, values, open amounts. Each gap is explained: known reject, mapping rule, or error.
- `qui`: The business and finance, with reports prepared by the migration team. Not the integrator alone.
- `livrable`: The **Reconciliation** file: counts and amounts, before and after, gaps explained.
- `indicateur`: Unexplained gaps, in number and value. Target: zero.
- `r`:
  - [The integrator reconciles its own load and declares it "compliant"., Have the business and finance reconcile, with their own old-system reports.]
  - [Totals that offset each other are compared: 50 pieces too many here, 50 too few there., Reconcile per material and per storage bin, not just in total.]
- `ex`: Porto's stock is worth the same in both systems, to the cent. The valve quantity matches too: 360 pieces. But 12 materials out of 12,000 have a quantity gap that cancels out in value: without a material-by-material check, it would have gone unnoticed.
- `dp`: Never accept a reconciliation done by whoever ran the load. Ask who did it, at what level of detail, and how many gaps remain unexplained.

**Step 6 · Sign-off (`id: signature`)**
- `n`: 6
- `t`: Sign-off
- `s`: The business accepts its data
- `quoi`: Each object's data owner signs: the loaded data is right, or the remaining gaps are accepted. At cutover, this sign-off is the condition for opening the system.
- `qui`: The data owners, then the site director for the whole.
- `livrable`: A sign-off record per object, with reservations.
- `indicateur`: Objects signed off out of objects loaded.
- `r`:
  - [Sign-off becomes a formality: people sign without looking., Have the signatory check a sample personally (twenty records drawn at random, for example).]
  - [Nobody has the authority to sign., Name the signatories in the programme governance, from Prepare.]
- `ex`: For the final load, the Porto site director signs on Sunday at 2 pm, before opening. The reservation on the 12 materials is lifted after correction.
- `dp`: Sign-off hands responsibility for the data to the business. Without it, the smallest gap after go-live becomes a dispute with the integrator.

### Successive cycles (`cycles`)

- `titre`: Successive cycles
- `intro`: Each cycle has a different goal. The first finds the problems, the last proves cutover will hold. There is no official number of cycles: three mock migrations and a dress rehearsal is a common benchmark, which depends on volume and starting quality.
- `fenetre`: 8
- `legendeRejets`: Reject rate (%)
- `legendeDuree`: Load time (hours), compared with the 8-hour window

**Cycle 1 · Mock migration 1 (`id: mb1`)**
- `t`: Mock migration 1
- `court`: MM1
- `quand`: Start of the adjust phase, about five months before go-live.
- `objectif`: Discover. Test extractions, mapping rules and the tool. Measure real data quality.
- `perimetre`: Master data only: Business Partners, materials, storage bins.
- `sortie`: Every object runs end to end. The error list is known and assigned.
- `resultat`: `rejets: 22`, `duree: null`, `texte`: 22% rejects. Time not measured: loaded in pieces.
- `ex`: Rejects come mainly from missing packaging units and duplicate storage bins. The data owner starts cleansing.
- `dp`: A high rate in the first cycle is normal. What should worry you is a late first cycle: it leaves too little time to cleanse.

**Cycle 2 · Mock migration 2 (`id: mb2`)**
- `t`: Mock migration 2
- `court`: MM2
- `quand`: About three months before go-live.
- `objectif`: Correct. Check that cleansing worked. Add open items, on an extract.
- `perimetre`: All master data, plus an extract of open items (stock, open orders).
- `sortie`: Rejects below 5%. First reconciliation done by the business.
- `resultat`: `rejets: 4`, `duree: 9.5`, `texte`: 4% rejects. Load in 9 h 30: over the window.
- `ex`: Master data goes through well. The load exceeds the window: the team decides to load master data the week before, and keep only open items and checks inside the window.
- `dp`: Ask for the load time from this cycle. If it exceeds the window, now is the time to change the load strategy, not during the rehearsal.

**Cycle 3 · Mock migration 3 (`id: mb3`)**
- `t`: Mock migration 3
- `court`: MM3
- `quand`: About six weeks before go-live.
- `objectif`: Prove. Real volumes, real order, real time, full reconciliation.
- `perimetre`: Everything, with a fresh extraction, in a test system close to production.
- `sortie`: Rejects below 1%. Time inside the window. Reconciliation signed off.
- `resultat`: `rejets: 0.5`, `duree: 5.67`, `texte`: 0.5% rejects. Load in 5 h 40, for an 8-hour window.
- `ex`: The remaining 0.5% are known: blocked materials to be deleted, which the data owner agrees not to load.
- `dp`: This is the cycle that feeds the go / no-go. Require all three proofs: rejects, time, signed reconciliation.

**Cycle 4 · Dress rehearsal (`id: repetition`)**
- `t`: Dress rehearsal
- `court`: Rehearsal
- `quand`: Three weeks before go-live.
- `objectif`: Rehearse the whole cutover, timed, with the real teams. Migration is only part of it.
- `perimetre`: The full **Runbook**: shutdown, count, extraction, load, reconciliation, checks.
- `sortie`: The whole cutover fits in the window, with a margin.
- `resultat`: `rejets: 0.3`, `duree: 9.17`, `texte`: Full cutover in 9 h 10, against 8 hours planned. The load alone is on time.
- `ex`: The load holds. Checks and reconciliation overrun. Two tasks are run in parallel; the margin goes back to 40 minutes.
- `dp`: A **Dress rehearsal** that overruns is useful: it overruns three weeks early, not on the day. Ask which tasks changed after the rehearsal, and whether they were run again.

**Cycle 5 · Final load (`id: finale`)**
- `t`: Final load
- `court`: Cutover
- `quand`: Go-live weekend.
- `objectif`: Load for real, reconcile, sign off, open.
- `perimetre`: Open items, extracted after the last movement in the old system. Master data is already loaded.
- `sortie`: Reconciliation signed off by the business and finance. Decision to open.
- `resultat`: `rejets: 0.1`, `duree: 5.1`, `texte`: Gap on 12 materials out of 12,000, fixed before opening.
- `ex`: The old software stops on Friday at 6 pm, after the stock count. Load, reconciliation, sign-off on Sunday at 2 pm. Opening at 4 pm.
- `dp`: Go-live day should teach you nothing new. If it uncovers a problem no cycle ever saw, the last cycle was not representative.
- `conclusion`: From 22% to 0.5% in three cycles: it is the business's cleansing that bends the curve, not the tool. A rate that stalls from one cycle to the next is the first warning sign.

### Logistics open items (`ouvertes`)

- `titre`: Logistics open items
- `intro`: **Open items** are whatever is in progress at cutover. They change every day: they can only be loaded after the last movement in the old system. Hence the rule: reduce them before the freeze, load them during cutover, reconcile them at once.

**Item 1 · Stock (`id: stock`)**
- `t`: Stock by material, storage bin and batch
- `quand`: bascule
- `quoi`: Stock quantities by material, storage location, storage bin and, if the material is managed in **Batch**es, by batch. With their status: unrestricted, in quality inspection, blocked.
- `comment`: Physical count just before the load, then load of the counted quantities, with their value.
- `controle`: Quantity and value per material and per storage bin, before and after. Signed off by logistics and finance.
- `ex`: Porto counts all its stock on Friday evening. The valve: 360 pieces, in 3 storage bins of PT01.
- `dp`: The value of the loaded stock becomes the opening stock in the books. Have controlling sign off the prices before the last cycle.

**Item 2 · Open purchase orders (`id: commandesAchat`)**
- `t`: Open purchase orders
- `quand`: bascule
- `quoi`: Orders placed with suppliers and not yet delivered, in full or in part.
- `comment`: Only the quantity still to be delivered is loaded. Very old orders are closed beforehand, not loaded.
- `controle`: Number of orders and remaining quantities, per supplier.
- `ex`: 310 open orders in Porto. 40 are over six months old: the buyers close them before the freeze.
- `dp`: Every order loaded for no reason is a delivery you will wait for in vain. Ask how many old orders were closed.

**Item 3 · Goods received not invoiced (`id: grir`)**
- `t`: Goods received not invoiced
- `quand`: bascule
- `quoi`: Goods received whose supplier invoice has not arrived yet. In SAP, they are tracked on the **GR/IR account**.
- `comment`: No single rule. Either the remaining invoices are posted in the old system until it is switched off, or the balance is loaded into S/4HANA. Finance decides.
- `controle`: Balance of goods received not invoiced, before and after, per supplier.
- `ex`: Nordval chooses to finish these invoices in the old software for two months. Suppliers are told the invoicing address.
- `dp`: Have finance decide the rule during design, not during the rehearsal. Otherwise Monday's first invoices are blocked.

**Item 4 · Inbound deliveries in progress (`id: livraisonsEntrantes`)**
- `t`: Inbound deliveries in progress
- `quand`: avant
- `quoi`: Supplier shipping notices (**ASN**) and announced trucks not yet received.
- `comment`: Preferably, receive them all before the freeze. Suppliers are told not to deliver during cutover.
- `controle`: Zero open inbound deliveries at the freeze.
- `ex`: Porto asks suppliers to deliver nothing from Friday noon to Monday morning.
- `dp`: Suppliers' calendars are not the programme's. Have the letter to suppliers sent one month ahead.

**Item 5 · Open sales orders (`id: commandesClients`)**
- `t`: Open sales orders
- `quand`: bascule
- `quoi`: Customer orders not yet delivered.
- `comment`: The quantity still to be delivered is loaded, with the promised date and the price.
- `controle`: Number of orders, quantities and amounts, per customer.
- `ex`: 540 open orders, loaded with their promised date. A sample check verifies prices.
- `dp`: A lost order shows at the customer's, not at yours. Have the 20 largest customers checked one by one.

**Item 6 · Outbound deliveries in progress (`id: livraisonsSortantes`)**
- `t`: Outbound deliveries in progress
- `quand`: avant
- `quoi`: Deliveries being prepared in the warehouse, not yet shipped.
- `comment`: Ship them before the freeze, or cancel them and recreate them in S/4HANA from the order.
- `controle`: Zero half-picked deliveries at the freeze.
- `ex`: The last truck leaves on Friday at 2 pm. Deliveries not shipped are cancelled and will be recreated on Sunday.
- `dp`: A half-picked delivery is the riskiest item to carry over: the goods are neither in stock nor gone. Forbid it at the freeze.

**Item 7 · Production orders in progress (`id: ordresFab`)**
- `t`: Production orders in progress
- `quand`: avant
- `quoi`: Orders released on the shop floor and not yet finished.
- `comment`: Finish them before the freeze. Otherwise, load the order with what remains to be done and the components already consumed: complex, to be avoided.
- `controle`: List of orders open at the freeze, with an owner per order.
- `ex`: Porto does not manufacture. At Ternova, kit workshop TN20 finishes its assembly orders before any system change.
- `dp`: For a site that manufactures, ask how many orders will still be open at the freeze, and why.

**Item 8 · Contracts and scheduling agreements in force (`id: contrats`)**
- `t`: Contracts and scheduling agreements in force
- `quand`: avant
- `quoi`: Current purchasing agreements, with their prices and remaining quantities.
- `comment`: Agreements valid at cutover date are loaded with what remains to be ordered. Agreements expiring within three months are renegotiated or extended beforehand.
- `controle`: Remaining quantity or value per agreement.
- `ex`: The site's valve contract runs until June: it is loaded with its remaining 2,000 pieces.
- `dp`: Ask for the list of agreements expiring around cutover. A contract that expires on Monday blocks Monday's orders.

**Item 9 · Special stocks (`id: stocksSpeciaux`)**
- `t`: Stock held by or belonging to third parties
- `quand`: bascule
- `quoi`: The site's stock at a subcontractor, a supplier's consignment stock, a customer's stock kept on site.
- `comment`: Joint count with the third party, then load in the right status.
- `controle`: Quantities confirmed in writing by the third party.
- `ex`: A supplier keeps 200 seals on consignment in Porto. They are loaded as the supplier's stock, not Nordval's.
- `dp`: These stocks are often forgotten because they are "not ours". Have them listed during scoping.

### By scenario (`scenarios`)

- `titre`: By scenario
- `intro`: What you load depends on the implementation scenario.

**Greenfield (`id: greenfield`)**
- `scenario`: Greenfield
- `entreprise`: Calvane
- `reprise`: Master data and open items. No history: it stays available in the old system or in an archive.
- `outil`: The Migration Cockpit, or a third-party cleansing and load tool.
- `piege`: Believing you "start clean" without cleansing: the old system's errors move into the new one.
- `ex`: Calvane loads 3,200 material records. First cycle: 18% rejects. Third cycle: 2%.
- `dp`: Have access to history decided early: reports, audit, customer warranties.
- `lien`: "See the greenfield scenario" → `frises/greenfield.html?lang=en`

**Brownfield (`id: brownfield`)**
- `scenario`: Brownfield
- `entreprise`: Ternova
- `reprise`: Nothing is loaded: the whole system is converted, history included. The data work happens beforehand, in the old system: cleansing, converting customers and suppliers into Business Partners, archiving.
- `outil`: SAP's conversion tools. The Migration Cockpit is not used here.
- `piege`: Believing there is "no data migration": data preparation is often the critical path.
- `ex`: Ternova has 45,000 customers and suppliers to convert. 3,200 fail the first synchronization.
- `dp`: Track records failing conversion every week, and the duration of each mock conversion.
- `lien`: "See the brownfield scenario" → `frises/brownfield.html?lang=en`

**Bluefield (`id: bluefield`)**
- `scenario`: Bluefield
- `entreprise`: Alvéa
- `reprise`: A selection: some company codes, some years, some processes. The rest is left behind or redesigned.
- `outil`: Selective transformation tools (SAP or partners).
- `piege`: A badly defined selection: documents linking two scopes are cut in half.
- `ex`: Alvéa carries over three years of history for two company codes, and none for the third.
- `dp`: Require written selection rules, tested over a full cycle.
- `lien`: "See the bluefield scenario" → `frises/bluefield.html?lang=en`

**Roll-out (`id: rollout`)**
- `scenario`: Roll-out
- `entreprise`: Nordval
- `reprise`: The site's data, into a system already running for other sites. Shared records exist: they are extended to the site. Site-specific records are created.
- `outil`: The Migration Cockpit, with the core model's rules.
- `piege`: Overwriting a shared record with local data: the error hits every site.
- `ex`: 9,000 of Porto's 12,000 materials exist in the core model: they are extended to NV20. The other 3,000 are created.
- `dp`: Ask who controls changes to shared records during the site's migration.
- `lien`: "See the roll-out scenario" → `frises/rollout.html?lang=en`

### Tools (`outils`)

- `titre`: Tools, in a word
- items:
  - `cockpit` · **Migration Cockpit** · `quoi`: SAP's load tool, delivered with S/4HANA. Fiori app "Migrate Your Data". Two approaches: staging tables (filled from template files or by an extraction tool) and direct transfer from an SAP system. Standard migration objects exist for open items (stock, open purchase orders…). · `quand`: Greenfield, roll-out. · `statut`: The old transaction (LTMC) is replaced by the Fiori app. The exact release of its removal differs between sources: to be checked for the target release.
  - `tiers` · Third-party cleansing and load tools · `quoi`: Partner software that extracts, cleanses, transforms and loads, with quality reports. Example in the glossary: **Syniti ADMM**. · `quand`: Large volumes, several sources, poor starting quality. · `statut`: Extra licence; to be decided during scoping.
  - `selectif` · **SAP LT** · `quoi`: Tool that transfers a chosen scope from one SAP system to another. · `quand`: Bluefield, company code split or merger. · `statut`: Often with a specialist partner.
  - `conversion` · Conversion tools · `quoi`: The tools that convert an ECC into S/4HANA (preparation, checks, technical conversion). · `quand`: Brownfield. · `statut`: See the brownfield scenario.
  - `entrepot` · Warehouse migration tools · `quoi`: SAP programs that carry over storage bins, warehouse product data and stock from LE-WM to EWM. · `quand`: Move from LE-WM to EWM. · `statut`: They exist; scope and release to be checked for embedded EWM.

### Warning signs (`alertes`)

- `titre`: Warning signs
- items:
  - `signal`: The reject rate does not fall from one cycle to the next. · `question`: Who is cleansing, how many days a week, and how much is left?
  - `signal`: The first mock migration comes less than four months before go-live. · `question`: How many cycles are left, and which one will measure load time?
  - `signal`: Reconciliation is done by the integrator alone. · `question`: Who, on the business and finance side, redid the counts?
  - `signal`: Errors are "fixed in the load rules". · `question`: Is the data fixed in the old system, or will it come back in the next cycle?
  - `signal`: Nobody knows the load time. · `question`: What time in the last cycle, for what window?
  - `signal`: Open items are not listed in the runbook. · `question`: For each type, who reduces it before the freeze, who loads it, who checks it?

---

## 3. Termes du glossaire

Vérifiés le 01/12/2026 dans `glossaire.json` et `glossaire.en.json`.

**Déjà présents, utilisés en gras (FR / EN) :** Data owner, Mapping, Migration Cockpit, Données ouvertes (Open items), Réconciliation (Reconciliation), Runbook, Dress rehearsal, Lot (Batch), Compte GR/IR (GR/IR account), ASN, Syniti ADMM, SAP LT.

**À créer :**

| Français | Anglais | Cat. | Définition FR | Définition EN | Pour le DP (FR) | Pour le DP (EN) |
|---|---|---|---|---|---|---|
| Nettoyage des données | Data cleansing | data | Correction des données fausses, incomplètes ou en double, dans l'ancien système, avant leur chargement. Fait par le métier. | Fixing wrong, incomplete or duplicate data in the old system, before it is loaded. Done by the business. | La seule étape que l'intégrateur ne peut pas faire : la chiffrer en jours et nommer les personnes. | The one step the integrator cannot do: cost it in days and name the people. |
| Objet de migration | Migration object | data | Un type de donnée chargé d'un bloc, avec son modèle et ses règles : article, fournisseur, stock, commande d'achat ouverte… | One type of data loaded as a unit, with its template and rules: material, supplier, stock, open purchase order… | Suivre rejets et signature objet par objet, pas en total. | Track rejects and sign-off object by object, not in total. |
| Taux de rejet | Reject rate | data | Part des fiches refusées au chargement, par objet et par cycle. | Share of records rejected at load, per object and per cycle. | Il doit baisser à chaque cycle. S'il stagne, le nettoyage ne suit pas. | It must fall with each cycle. If it stalls, cleansing is not keeping up. |
| Système hérité | Legacy system | tech | L'ancien système qu'on remplace, et d'où viennent les données à migrer. | The old system being replaced, from which the data to migrate comes. | Son équipe et son prestataire sont souvent hors contrat avec l'intégrateur : les engager tôt. | Its team and provider are often outside the integrator's contract: commit them early. |

Point pour le développeur : le pluriel « **Batch**es » en anglais suit la même règle que « **Storage bin**s » dans `donnees-base.md` ; si le gabarit ne l'accepte pas, écrire « managed by **Batch** ».

---

## 4. Points à vérifier

| Point | Statut |
|---|---|
| Migration Cockpit : application Fiori « Migrate Your Data », tables intermédiaires et transfert direct depuis un système SAP | Vérifié en principe (KBA SAP 2988692, aperçu public ; blogs SAP Community) |
| Arrêt de la transaction LTMC | Sources contradictoires : dépréciée à partir de S/4HANA 2020, plus disponible à partir de 2021 selon un blog SAP Community ; à vérifier dans la note de la version cible. Le texte dit « remplacée », sans date |
| Objets de migration standard pour les données ouvertes (stock, commandes d'achat ouvertes) | Vérifié pour S/4HANA 1909 (liste des objets de migration, help.sap.com) ; noms et périmètre à vérifier pour la version cible |
| Outils SAP de reprise LE-WM vers EWM (emplacements, données d'entrepôt du produit, stock) | Programmes cités par SAP Press et la documentation SAP ; applicabilité à EWM embarqué et version : à vérifier |
| Nombre de migrations à blanc | Aucune règle SAP publiée trouvée. Présenté comme un repère courant, « dépend du projet » (B-005) |
| Seuils de sortie des cycles (5 %, 1 %) | Exemples fictifs, pas des normes |

Aucune date de fin de maintenance dans ce dossier.

---

## 5. Sources

Lues le 01/12/2026.

- SAP KBA 2988692, Migration Cockpit, ancienne et nouvelle application (aperçu public) : https://userapps.support.sap.com/sap/support/knowledge/en/2988692
- Blog SAP Community, « LTMC Decommissioned? or Replaced? » : https://blogs.sap.com/2021/08/15/ltmc-migration-cockpit-decommissioned-or-replaced/
- Blog SAP Community, « SAP S/4HANA migration cockpit web dynpro based version (LTMC) » : https://blogs.sap.com/2021/03/01/sap-s-4hana-migration-cockpit-web-dynpro-based-version-ltmc/
- help.sap.com, liste des objets de migration S/4HANA 1909 (PDF) : https://help.sap.com/doc/69dd0f1ef0034261ab6e617e0b2beb21/1909.000/en-US/MigrationObjects_OP_EN.pdf
- Blog SAP Community, chargement du stock avec le Migration Cockpit : https://blogs.sap.com/2020/10/08/how-to-load-material-inventory-balance-with-sap-s-4hana-data-migration-cockpit/
- SAP Press, « Migrating from SAP WM to embedded EWM in SAP S/4HANA » : https://blog.sap-press.com/migrating-from-sap-wm-to-embedded-ewm-in-sap-s/4hana
- Portail : `frises/rollout.json` (Nordval, Porto, cycles et bascule), `frises/brownfield.json` (Ternova), `frises/greenfield.json`, `contenus/donnees-organisation.md` (codes Nordval), `contenus/manques-portail.md` (sujet 3).
