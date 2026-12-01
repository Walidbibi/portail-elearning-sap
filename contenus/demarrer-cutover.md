# Le cutover logistique et l'hypercare : du gel au point de non-retour, puis les premières semaines

Dossier de contenu de l'expert SAP, 01/12/2026. Lot 8 « Démarrer sans casse », sujet 4 de `contenus/manques-portail.md`, lancé par Walid le 01/12/2026. Les autres dossiers du lot : `demarrer-migration.md`, `demarrer-tests.md`, `demarrer-interfaces.md`, `demarrer-autorisations.md`.

Exemple fil rouge : **Ternova** (fictif), distributeur de pièces. Après sa conversion en S/4HANA (frise brownfield), Ternova passe son entrepôt central de LE-WM à **EWM embarqué** : c'est l'étape « Après la conversion » de la frise. Ce dossier raconte la bascule de cet entrepôt. Mêmes codes fictifs que le lot « Données » : société TN01, division TN10 Entrepôt central, magasins 0001 Pièces et 0002 Quarantaine, numéro d'entrepôt EWM TN10, point d'expédition TN1E. L'entrepôt : 600 emplacements en rayonnage palettes, une zone petites pièces, une zone de quai ; 4 800 références en stock, dont la vanne de carburant (1 240 pièces à 500 €, soit 620 000 €). 35 **Terminal RF**s, 6 imprimantes d'étiquettes, 45 magasiniers permanents (plus des intérimaires aux pics, voir `demarrer-autorisations.md`). Tous les chiffres et horaires sont fictifs.

Pourquoi cette bascule : c'est une bascule purement logistique. Le reste de S/4HANA reste ouvert : la finance comptabilise, les ventes prennent des commandes. Seuls les mouvements de l'entrepôt TN10 s'arrêtent. C'est le cas le plus fréquent pour un DP logistique, et le plus mal décrit. Pour une bascule de site complète, la frise roll-out (Nordval, Porto) donne un second exemple.

---

## 0. Forme et champs pour le développeur

### Ce que montre la page

**Une ligne de temps en trois segments**, à des échelles différentes, séparés par une coupure visible (deux traits obliques) :

1. **Avant** : de J-28 à J-1, en jours.
2. **Le week-end de bascule** : du vendredi 12 h au lundi 8 h, en heures. C'est le segment le plus large (au moins la moitié de la largeur).
3. **L'hypercare** : de J+1 à J+28, en semaines.

Sur la ligne : les **étapes** (barres, comme dans les frises) et les **décisions** (losanges, comme les gates des frises). Les décisions sont : go / no-go (J-3), point de non-retour (dimanche 10 h), sortie d'hypercare (J+28). Une zone grisée marque le **gel** (du vendredi 14 h au dimanche 14 h) ; une seconde zone, hachurée, marque la période où le **retour arrière** reste possible (du vendredi 14 h au dimanche 10 h).

Le gabarit des frises (`shared/frise.js`) peut servir de base : les positions sont exprimées dans l'unité de chaque segment (`seg`, `debut`, `fin`). Si le gabarit ne sait pas faire trois échelles, `ux-ui` tranche : une frise à trois segments, ou une frise du week-end seul avec deux bandeaux cliquables « Avant » et « Hypercare ».

Sous la ligne de temps, deux blocs :

- **Le plan de retour arrière** : un encadré à deux colonnes, « Avant le point de non-retour » et « Après ».
- **Le tableau de bord d'hypercare** : six indicateurs en tuiles. Chaque tuile montre une valeur fictive de la semaine 1, une flèche de tendance et un statut (« Alerte » ou « Sous le seuil »). La flèche dit seulement si la valeur monte ou baisse ; c'est le statut qui dit si c'est grave. Semaine 1 chez Ternova : quatre indicateurs en alerte (livraisons bloquées, tâches en attente, interfaces, OTD), deux sous le seuil (écarts de stock, tickets).

Version téléphone : la ligne de temps devient une liste verticale, groupée par segment, avec l'heure en tête de chaque étape ; les losanges deviennent des lignes en gras.

### Éléments cliquables

| Élément | Au clic |
|---|---|
| Chaque étape (12) | Popup : `quand`, `quoi`, `qui`, `pre` (prérequis), `preuve` (ce qui prouve que c'est fait), `r` (liste de `[risque, parade]`), `ex`, `dp`, `lien` facultatif. |
| Chaque décision (3) | Popup : `quand`, `question`, `criteres[]`, `decideur`, `ex`, `dp`. |
| La zone « Gel » | Popup courte : `gel.texte`, `gel.dp`. |
| La zone « Retour arrière possible » | Ouvre le bloc `retour`. |
| Chaque tuile d'hypercare (6) | Popup : `statutTexte` (en tête), `mesure`, `seuil`, `qui`, `ex`, `dp`. |
| Bandeau « En continu » | Popup `enContinu` : la cellule de bascule et la communication. |

Précédent / Suivant parcourt les étapes et les décisions dans l'ordre du temps. Bouton « Suivre l'exemple pas à pas » : ouvre la première étape. Les risques s'affichent comme dans les frises (risque, puis « Parade »).

### Champs JSON proposés

```
entete     : { titre, sousTitre, intro, exemple }
segments[] : { id, libelle, unite, debut, fin, graduations[] }
etapes[]   : { id, seg, debut, fin, court, t, quand, quoi, qui, pre, preuve,
               r[]: [risque, parade], ex, dp, lien?: { libelle, href } }
decisions[]: { id, seg, position, court, t, quand, question, criteres[],
               decideur, ex, dp }
gel        : { seg, debut, fin, libelle, texte, dp }
retour     : { titre, libelle, seg, debut, fin, avant[], apres[], conditions[],
               decideur, dp }
tableau    : { titre, intro, indicateurs[]: { id, nom, valeur, tendance,
               statut, statutTexte, mesure, seuil, qui, ex, dp } }
enContinu  : { libelle, texte, dp }
```

Unités de position : segment `avant` en jours (−28 à −1) ; segment `weekend` en heures depuis le vendredi 0 h (vendredi 12 h = 12, samedi 0 h = 24, dimanche 0 h = 48, lundi 8 h = 80) ; segment `hypercare` en jours (1 à 28). `tendance` vaut `hausse`, `baisse` ou `stable` : le sens de la valeur sur la semaine, sans jugement. `statut` vaut `alerte` (la valeur affichée franchit le seuil) ou `normal` (elle reste en deçà) ; `statutTexte` le dit en une phrase, avec la comparaison chiffrée. Le gras `**terme**` n'est utilisé que pour des termes du glossaire ou listés en section 3.

Page proposée : `schemas/demarrer-cutover.html` et `schemas/demarrer-cutover-en.html`.

---

## 1. Contenu en français

### En-tête

- `titre` : Le cutover logistique et l'hypercare
- `sousTitre` : Du gel au point de non-retour, puis les premières semaines
- `intro` : Une bascule logistique se joue en un week-end, mais se prépare en un mois et se termine en quatre semaines. Si l'entrepôt ne peut pas expédier le lundi, le client le voit le lundi. Suivez la bascule de l'entrepôt central de Ternova, heure par heure. Cliquez sur une étape ou sur une décision.
- `exemple` : Exemple fil rouge : Ternova (fictif) passe son entrepôt central TN10 de LE-WM à EWM embarqué. Horaires et chiffres fictifs.

### Les segments (`segments`)

| `id` | `libelle` | `unite` | `debut` | `fin` | `graduations` |
|---|---|---|---|---|---|
| `avant` | Avant · J-28 à J-1 | jours | -28 | -1 | J-28, J-21, J-14, J-7, J-1 |
| `weekend` | Le week-end de bascule | heures | 12 | 80 | ven. 12 h, ven. 18 h, sam. 0 h, sam. 12 h, dim. 0 h, dim. 12 h, lun. 0 h, lun. 8 h |
| `hypercare` | Hypercare · J+1 à J+28 | jours | 1 | 28 | S1, S2, S3, S4 |

### Les étapes (`etapes`)

**Étape 1 · Répétition générale (`id: repetition`)**
- `seg` : avant · `debut` : -28 · `fin` : -26 · `court` : Répétition
- `t` : Répétition générale
- `quand` : J-28, un week-end complet
- `quoi` : On joue toute la bascule, chronométrée, avec les vraies équipes : arrêt, inventaire sur une partie de l'entrepôt, reprise du stock dans un système de test, contrôles, tests de démarrage. On mesure chaque tâche du **Runbook**.
- `qui` : Le responsable de la bascule, l'équipe EWM de l'intégrateur, le responsable de l'entrepôt et ses chefs d'équipe, la finance pour la réconciliation.
- `pre` : Le runbook complet, avec un responsable et une durée par tâche. Un système de test chargé comme la production.
- `preuve` : Le runbook annoté avec les durées réelles. La liste des écarts et des corrections.
- `r` :
  - [La répétition se fait « sur le papier », sans l'entrepôt réel., La faire dans l'entrepôt, avec les terminaux et les imprimantes de production, un samedi.]
  - [Les corrections ne sont pas rejouées., Rejouer les tâches modifiées lors d'une mini-répétition à J-10.]
- `ex` : L'inventaire prend 14 heures au lieu de 10. Ternova ajoute deux équipes de comptage et découpe l'entrepôt en six zones. Les 35 terminaux se connectent ; deux imprimantes ne trouvent pas leur file d'impression.
- `dp` : Une **Dress rehearsal** qui déborde est une bonne nouvelle : elle déborde un mois avant. Demander quelles tâches ont changé ensuite, et si elles ont été rejouées.
- `lien` : « Voir les cycles de migration » → `schemas/demarrer-migration.html`

**Étape 2 · Stock tampon et prévenir les partenaires (`id: tampon`)**
- `seg` : avant · `debut` : -21 · `fin` : -2 · `court` : Tampon
- `t` : Stock tampon et prévenir les partenaires
- `quand` : De J-21 à J-2
- `quoi` : On avance des expéditions pour que les clients aient du stock pendant l'arrêt. On prévient les fournisseurs (pas de livraison du vendredi midi au lundi matin) et les transporteurs (pas d'enlèvement le samedi). On prévient les clients de la date d'arrêt.
- `qui` : L'administration des ventes et les achats, avec le responsable de l'entrepôt. Le DP valide le niveau de stock tampon avec le directeur commercial.
- `pre` : La date de bascule confirmée. La liste des clients et fournisseurs les plus exposés.
- `preuve` : Les courriers envoyés. Les expéditions avancées réalisées.
- `r` :
  - [Un gros client n'est pas prévenu et commande en urgence le samedi., Lister les vingt plus gros clients et les appeler un par un.]
  - [Un fournisseur livre quand même le samedi : le camion reste à la porte., Confirmation écrite de chaque fournisseur. Un gardien prévenu, une zone d'attente prévue.]
- `ex` : Ternova expédie deux jours de commandes en avance la semaine précédente. 42 fournisseurs prévenus, 40 confirmations écrites, deux relances par téléphone.
- `dp` : Le stock tampon a un coût (stock, transport) et une limite (place chez le client). C'est une décision commerciale, pas technique : la faire prendre par le directeur commercial.

**Étape 3 · Ce qui se charge avant le gel (`id: avance`)**
- `seg` : avant · `debut` : -10 · `fin` : -2 · `court` : Préchargement
- `t` : Ce qui se charge avant le gel
- `quand` : De J-10 à J-2
- `quoi` : On charge dans EWM tout ce qui ne bouge pas pendant la semaine : les emplacements, les données d'entrepôt des articles, les utilisateurs et leurs rôles. On installe les terminaux et les imprimantes. On imprime à l'avance les étiquettes qui ne dépendent pas du stock.
- `qui` : L'équipe EWM de l'intégrateur, le key user entrepôt, l'équipe des habilitations, l'informatique locale.
- `pre` : Le paramétrage d'EWM transporté en production. Les données de base contrôlées au dernier cycle de migration.
- `preuve` : Comptage des emplacements et des articles chargés. Chaque magasinier a ouvert une session sur un terminal avec son rôle réel.
- `r` :
  - [Un emplacement est modifié dans l'ancien système après son chargement dans EWM., Geler la création et la modification d'emplacements à J-10.]
  - [Les rôles sont attribués le vendredi soir : personne ne les a essayés., Attribuer les rôles à J-10 et faire ouvrir une session à chaque utilisateur.]
- `ex` : Ternova garde les codes d'emplacement de LE-WM : pas de réétiquetage des racks. Les 600 emplacements et les données d'entrepôt des 4 800 articles sont chargés à J-7. Les 45 magasiniers permanents ont testé leur connexion à J-3.
- `dp` : Tout ce qui sort de la fenêtre de coupure réduit le risque du week-end. Demander la liste de ce qui est chargé avant le gel, et ce qui le protège des modifications.
- `lien` : « Voir les autorisations » → `schemas/demarrer-autorisations.html`

**Étape 4 · Réduire les données ouvertes (`id: soldes`)**
- `seg` : avant · `debut` : -5 · `fin` : -1 · `court` : Soldes
- `t` : Réduire les données ouvertes
- `quand` : De J-5 à J-1
- `quoi` : On termine ou on annule tout ce qui est en cours dans l'entrepôt : ordres de transfert de LE-WM, livraisons entrantes, livraisons sortantes en préparation. Objectif : arriver au gel avec un entrepôt « au repos ».
- `qui` : Les chefs d'équipe de l'entrepôt, suivis chaque jour par le responsable de la bascule.
- `pre` : La liste des **Données ouvertes** du runbook, avec un responsable par type.
- `preuve` : Un rapport quotidien : nombre d'ordres de transfert ouverts, de livraisons entrantes et sortantes ouvertes.
- `r` :
  - [Il reste des ordres de transfert ouverts au gel : marchandise « en route » entre deux emplacements., Interdire les nouveaux ordres non urgents à J-2. Faire solder le reste par une équipe dédiée.]
- `ex` : À J-5 : 380 ordres de transfert ouverts. À J-1 : 12. Le vendredi à 14 h : zéro.
- `dp` : C'est la tâche la plus banale et la plus souvent négligée. Demander le compteur chaque matin, à partir de J-5.
- `lien` : « Voir les données ouvertes » → `schemas/demarrer-migration.html`

**Étape 5 · Le gel (`id: gel`)**
- `seg` : weekend · `debut` : 12 · `fin` : 14 · `court` : Gel
- `t` : Le gel
- `quand` : Vendredi, de 12 h à 14 h
- `quoi` : 12 h : dernière réception fournisseur. 14 h : départ du dernier camion. Ensuite, plus aucun mouvement de stock dans TN10. Les ventes continuent de prendre des commandes ; les livraisons sont créées mais bloquées jusqu'au redémarrage.
- `qui` : Le responsable de l'entrepôt annonce le gel. Le responsable de la bascule le confirme à la cellule de bascule.
- `pre` : Zéro ordre de transfert ouvert. Les livraisons en préparation sont parties ou annulées.
- `preuve` : Le contrôle qu'aucun mouvement n'est passé après 14 h dans TN10.
- `r` :
  - [Un mouvement passe après le gel (une sortie urgente) : le stock compté n'est plus le stock réel., Bloquer techniquement les mouvements dans TN10. Prévoir une procédure d'urgence écrite, avec un seul décideur.]
- `ex` : Dernier camion parti à 13 h 50. Une demande urgente d'un client arrive à 15 h : refusée, la pièce part d'un autre site.
- `dp` : Le gel est un engagement envers les clients. Fixer qui peut accorder une exception, et le dire avant.

**Étape 6 · Inventaire complet (`id: inventaire`)**
- `seg` : weekend · `debut` : 15 · `fin` : 25 · `court` : Inventaire
- `t` : Inventaire complet
- `quand` : Vendredi 15 h à samedi 1 h
- `quoi` : On compte tout le stock, emplacement par emplacement. Les écarts sont recomptés, puis comptabilisés dans l'ancien mode de gestion, avant la reprise. On reprend ainsi un stock juste, pas les erreurs du passé.
- `qui` : Six équipes de comptage, les chefs d'équipe, le contrôle de gestion pour valider les écarts.
- `pre` : Les zones de comptage découpées. Les listes de comptage imprimées ou sur terminal.
- `preuve` : Le compte rendu d'**Inventaire physique** : écarts en nombre et en valeur, validés par le contrôle de gestion.
- `r` :
  - [L'inventaire déborde et retarde toute la suite., Prévoir des équipes en réserve. Avoir mesuré la durée à la répétition.]
  - [On reprend le stock théorique « pour gagner du temps »., Ne jamais sauter l'inventaire. Un stock faux au démarrage se paie pendant des mois.]
- `ex` : 4 800 références comptées en 10 heures. 31 écarts, 2 400 € au total. La vanne : 1 240 comptées, aucun écart.
- `dp` : Le résultat de l'inventaire est la base de toute la réconciliation. Demander qui valide les écarts et jusqu'à quel montant.

**Étape 7 · Reprise du stock dans EWM (`id: reprise`)**
- `seg` : weekend · `debut` : 30 · `fin` : 36 · `court` : Reprise
- `t` : Reprise du stock dans EWM
- `quand` : Samedi, de 6 h à 12 h
- `quoi` : On rattache les magasins 0001 et 0002 au numéro d'entrepôt EWM TN10. On reprend le stock compté, emplacement par emplacement, palette par palette. On imprime les étiquettes des **Handling Unit**s.
- `qui` : L'équipe EWM de l'intégrateur, avec des outils de reprise de SAP. Le key user entrepôt suit en direct.
- `pre` : Inventaire validé. Emplacements et données d'entrepôt des articles déjà chargés.
- `preuve` : Le journal de reprise : emplacements et quantités chargés, rejets.
- `r` :
  - [La reprise rejette des emplacements : un article sans données d'entrepôt., Contrôle de complétude des articles en stock à J-2. Une personne de l'équipe données présente le samedi.]
- `ex` : 1 850 palettes reprises en 5 h 30. Les 10 palettes de 124 vannes ont chacune leur Handling Unit et leur étiquette.
- `dp` : Demander la durée mesurée à la répétition et la marge restante avant la décision du dimanche.
- `lien` : « Voir l'étape Rangement » → `schemas/flux-reception.html?etape=5`

**Étape 8 · Réconciliation et signature (`id: reconciliation`)**
- `seg` : weekend · `debut` : 36 · `fin` : 40 · `court` : Réconciliation
- `t` : Réconciliation et signature
- `quand` : Samedi, de 12 h à 16 h
- `quoi` : On compare le stock compté et le stock repris dans EWM, par article et par emplacement. La finance vérifie que la valeur du stock de TN10 n'a pas bougé. Le responsable de l'entrepôt et la finance signent.
- `qui` : Le responsable de l'entrepôt, le contrôle de gestion, avec les rapports préparés par l'équipe EWM.
- `pre` : Reprise terminée. Rapports de comparaison testés à la répétition.
- `preuve` : Le procès-verbal de **Réconciliation** signé.
- `r` :
  - [On compare des totaux qui se compensent., Réconcilier par article et par emplacement.]
- `ex` : Quantités identiques sur les 4 800 références. Valeur du stock inchangée. Pour la vanne : 1 240 pièces, 620 000 €, avant et après.
- `dp` : La signature conditionne la suite. Pas de signature, pas de tests de démarrage.

**Étape 9 · Tests de démarrage (`id: smoke`)**
- `seg` : weekend · `debut` : 40 · `fin` : 56 · `court` : Tests
- `t` : Tests de démarrage
- `quand` : Samedi 16 h à dimanche 8 h
- `quoi` : On joue en production un cas réel de chaque flux, avec de vrais articles : une réception, un rangement, un prélèvement, une expédition (annulée ensuite), une impression d'étiquette, un inventaire d'emplacement. On vérifie les interfaces avec le transporteur et l'automate.
- `qui` : Les key users de l'entrepôt, avec leurs rôles réels. L'équipe EWM en appui.
- `pre` : Réconciliation signée. Liste des tests de démarrage écrite et répétée.
- `preuve` : La liste des tests, chacun « passé » ou « en anomalie », avec sa **Sévérité**.
- `r` :
  - [Les tests se font avec un compte à droits complets : ils passent, puis échouent le lundi., Tester avec les rôles réels des magasiniers.]
  - [Une anomalie est trouvée tard le samedi, sans personne pour la corriger., Prévoir une équipe de correction de garde jusqu'au point de non-retour.]
- `ex` : 24 tests, 22 passés. Deux anomalies : une imprimante du quai mal paramétrée (corrigée en 1 heure), une étiquette de transporteur mal formatée (contournement manuel accepté).
- `dp` : Les tests de démarrage nourrissent la décision du dimanche. Demander la liste des anomalies ouvertes et leur sévérité avant de décider.
- `lien` : « Voir les tests » → `schemas/demarrer-tests.html`

**Étape 10 · Redémarrage progressif (`id: redemarrage`)**
- `seg` : weekend · `debut` : 62 · `fin` : 80 · `court` : Redémarrage
- `t` : Redémarrage progressif
- `quand` : Dimanche 14 h à lundi 8 h
- `quoi` : Dimanche 14 h : on débloque les livraisons créées pendant le gel ; EWM crée les vagues de préparation. Dimanche après-midi : une équipe réduite prépare les commandes du lundi. Lundi 6 h : premier camion. Lundi 8 h : première réception fournisseur.
- `qui` : Le responsable de l'entrepôt et ses chefs d'équipe ; l'équipe EWM sur place.
- `pre` : Point de non-retour franchi. Communication aux équipes faite.
- `preuve` : Premier camion parti, première réception rangée.
- `r` :
  - [Toutes les commandes en attente arrivent d'un coup : l'entrepôt est saturé le lundi., Libérer les livraisons par priorité, en plusieurs vagues, à partir du dimanche.]
- `ex` : 260 livraisons en attente. Les 60 plus urgentes sont préparées le dimanche. Premier camion parti lundi à 6 h 10.
- `dp` : Ne pas mesurer le succès au premier camion, mais au taux de livraison à l'heure de la première semaine.
- `lien` : « Voir le flux Préparation et expédition » → `schemas/flux-expedition.html`

**Étape 11 · Hypercare, semaine 1 (`id: hypercare1`)**
- `seg` : hypercare · `debut` : 1 · `fin` : 7 · `court` : Semaine 1
- `t` : Hypercare, semaine 1
- `quand` : De J+1 à J+7
- `quoi` : Les experts restent sur place. Point deux fois par jour, à 8 h et à 17 h, sur le tableau de bord. Chaque ticket est trié : donnée, paramétrage, programme, autorisation, formation.
- `qui` : La cellule d'**Hypercare** : responsable de l'entrepôt, key users, équipe EWM de l'intégrateur, équipe des habilitations.
- `pre` : Le tableau de bord défini, avec ses seuils. Les rôles de chacun écrits.
- `preuve` : Le compte rendu de chaque point, avec les tickets ouverts et leur responsable.
- `r` :
  - [Les experts de l'intégrateur partent à la fin de la semaine 1., Écrire au contrat leur présence jusqu'à la sortie d'hypercare, avec les critères.]
- `ex` : Semaine 1 : 85 tickets, dont 40 % de questions d'utilisation et 15 % d'autorisations. OTD à 91 % (objectif 97 %).
- `dp` : La première semaine montre où sont les vrais problèmes. Demander la répartition des tickets par cause, pas seulement leur nombre.

**Étape 12 · Hypercare, semaines 2 à 4 (`id: hypercare2`)**
- `seg` : hypercare · `debut` : 8 · `fin` : 27 · `court` : Semaines 2 à 4
- `t` : Hypercare, semaines 2 à 4
- `quand` : De J+8 à J+27
- `quoi` : Un point par jour, puis trois par semaine. Les inventaires tournants vérifient le stock. Les tickets de fond sont traités. Les équipes du support (TMA / AMS) suivent l'équipe projet pour prendre la main.
- `qui` : La cellule d'hypercare, avec l'équipe de support qui reprendra.
- `pre` : Les tickets de la semaine 1 triés.
- `preuve` : La courbe des tickets ouverts, semaine après semaine.
- `r` :
  - [Le support découvre le système le jour où il le reprend., Organiser un **Shadowing** de deux semaines avant la sortie.]
- `ex` : Semaine 4 : 9 tickets, aucun bloquant. OTD à 97 %. Un écart de 2 vannes apparaît à l'inventaire tournant : expliqué, une erreur de saisie au prélèvement.
- `dp` : Ne pas laisser la date de sortie décider à la place des critères.

### Les décisions (`decisions`)

**Décision 1 · Go / no-go (`id: gonogo`)**
- `seg` : avant · `position` : -3 · `court` : Go / no-go
- `t` : Go / no-go
- `quand` : J-3, mercredi
- `question` : Est-on prêt à arrêter l'entrepôt vendredi ?
- `criteres` :
  - Répétition générale dans la fenêtre, corrections rejouées
  - Zéro anomalie bloquante ouverte en recette
  - Données de base chargées et contrôlées
  - Rôles attribués et connexions testées par les utilisateurs
  - Partenaires prévenus, stock tampon en place
  - Équipes de la bascule et de l'hypercare confirmées, nommément
- `decideur` : Le comité de pilotage, sur proposition du DP.
- `ex` : 15 critères verts, 1 orange : deux key users en congé la première semaine. Go avec réserve : un consultant d'un autre site vient en renfort.
- `dp` : Un **Go / no-go** sans critère écrit à l'avance est une discussion, pas une décision. Faire valider les critères un mois avant.

**Décision 2 · Point de non-retour (`id: pnr`)**
- `seg` : weekend · `position` : 58 · `court` : Non-retour
- `t` : Point de non-retour
- `quand` : Dimanche, 10 h
- `question` : Ouvre-t-on l'entrepôt dans EWM, ou revient-on à LE-WM ?
- `criteres` :
  - Réconciliation signée
  - Tests de démarrage passés, aucune anomalie bloquante
  - Terminaux, imprimantes et interfaces en état de marche
  - Équipe du lundi présente et formée
- `decideur` : Le DP, avec le responsable de l'entrepôt et le directeur logistique, en appel à 10 h.
- `ex` : Tous les critères sont verts, une anomalie mineure a un contournement. Décision : on continue. Après 10 h, on corrige en avançant ; on ne revient plus en arrière.
- `dp` : Le **Point de non-retour** se décide sur des critères écrits, à l'heure prévue. Le repousser « pour voir » mange la marge du redémarrage.

**Décision 3 · Sortie d'hypercare (`id: sortie`)**
- `seg` : hypercare · `position` : 28 · `court` : Sortie
- `t` : Sortie d'hypercare
- `quand` : J+28
- `question` : Le support peut-il reprendre seul ?
- `criteres` :
  - Moins de 10 tickets par semaine, deux semaines de suite
  - Aucun ticket bloquant ouvert
  - OTD revenu au niveau d'avant la bascule
  - Écarts d'inventaire tournant dans la norme habituelle
  - Support formé, documentation remise, tickets restants transférés
- `decideur` : Le comité de pilotage, avec l'accord écrit du responsable du support.
- `ex` : Tous les critères sont tenus en semaine 4. Trois tickets mineurs passent au support. Sortie prononcée à J+28.
- `dp` : La **Sortie d’hypercare** ne veut pas dire « zéro problème ». Elle veut dire que le support accepte les problèmes restants. Faire signer ce transfert.

### Le gel (`gel`)

- `seg` : weekend · `debut` : 14 · `fin` : 62
- `libelle` : Gel des mouvements de stock dans TN10
- `texte` : Du vendredi 14 h au dimanche 14 h, aucun mouvement de stock dans l'entrepôt. Le reste de S/4HANA reste ouvert : les ventes prennent des commandes, la finance comptabilise.
- `dp` : La durée du gel est la **Fenêtre de coupure** vue du métier. Chaque heure gagnée à la répétition se rend aux clients.

### Le plan de retour arrière (`retour`)

- `titre` : Le plan de retour arrière
- `libelle` : Retour arrière possible
- `seg` : weekend · `debut` : 14 · `fin` : 58
- `avant` :
  - Jusqu'au dimanche 10 h, on peut revenir à LE-WM : le stock n'a pas bougé depuis le gel, et l'inventaire est fait.
  - On défait le rattachement des magasins à EWM, on rouvre LE-WM avec le stock compté.
  - Durée du retour, mesurée à la répétition : 6 heures. L'entrepôt rouvre le lundi à l'heure prévue, dans l'ancien mode.
- `apres` :
  - Après 10 h, les premières livraisons sont libérées dans EWM : revenir coûterait plus cher que corriger.
  - Toute anomalie se corrige en avançant, avec l'équipe de correction de garde.
- `conditions` :
  - Une anomalie bloquante sans contournement sur la réception ou l'expédition
  - Une réconciliation impossible à signer
  - Les terminaux ou le réseau sans fil hors service
- `decideur` : Le DP, au point de non-retour. Personne d'autre ne déclenche le retour arrière.
- `dp` : Un **Retour arrière** jamais répété ne fonctionne pas. Le faire jouer pendant la répétition générale, et en connaître la durée.

### Le tableau de bord d'hypercare (`tableau`)

- `titre` : Le tableau de bord d'hypercare
- `intro` : Six indicateurs, regardés chaque matin. Valeurs fictives de la semaine 1 chez Ternova. Un indicateur sans seuil ne déclenche rien : chacun a son **Seuil d'alerte**. En semaine 1, quatre indicateurs sur six sont en alerte : c'est normal juste après une bascule, à condition que chacun ait un responsable et une action.

**Indicateur 1 · Livraisons bloquées (`id: bloquees`)**
- `nom` : Livraisons non transmises à l'entrepôt
- `valeur` : 14 · `tendance` : baisse · `statut` : alerte
- `statutTexte` : Alerte : 14 livraisons bloquées lundi, au-delà du seuil de 10.
- `mesure` : Les livraisons créées par les ventes qui ne sont pas arrivées dans EWM, ou qui y sont bloquées.
- `seuil` : Plus de 10 livraisons, ou une seule de plus de 4 heures.
- `qui` : Le key user ventes et le key user entrepôt, ensemble.
- `ex` : Lundi : 14 livraisons bloquées par un contrôle de crédit mal réglé sur trois clients.
- `dp` : C'est le premier indicateur qui voit un client en retard. Le regarder avant le point de 8 h.

**Indicateur 2 · Tâches d'entrepôt en attente (`id: taches`)**
- `nom` : Tâches d'entrepôt en attente depuis plus de 4 heures
- `valeur` : 38 · `tendance` : baisse · `statut` : alerte
- `statutTexte` : Alerte : 38 tâches de plus de 4 heures lundi soir, au-delà du seuil de 20.
- `mesure` : Les tâches de rangement ou de prélèvement créées et pas confirmées.
- `seuil` : Plus de 20 tâches de plus de 4 heures.
- `qui` : Le chef d'équipe de l'entrepôt.
- `ex` : 38 tâches lundi soir : des magasiniers qui confirment sur papier, faute d'habitude du terminal.
- `dp` : Une file qui grossit signale un problème de formation ou de terminal, rarement de système. Envoyer un key user sur le terrain.

**Indicateur 3 · Interfaces en erreur (`id: interfaces`)**
- `nom` : Messages d'interface en erreur
- `valeur` : 22 · `tendance` : stable · `statut` : alerte
- `statutTexte` : Alerte : 22 messages en erreur depuis plus de 2 heures sur un flux client ; le seuil est franchi dès le premier.
- `mesure` : Les messages non traités avec le transporteur, l'automate, les fournisseurs et les clients.
- `seuil` : Un seul message en erreur de plus de 2 heures sur un flux client ou transporteur.
- `qui` : L'équipe d'intégration, avec le responsable fonctionnel du flux.
- `ex` : 22 messages, en erreur depuis lundi matin : les avis d'expédition vers deux clients EDI, rejetés parce que le numéro de Handling Unit a changé de format avec EWM. Le nombre reste stable : rien n'est corrigé tant que le format n'est pas repris.
- `dp` : Un message en erreur est une livraison qui n'existe pas pour le partenaire. Exiger un responsable par flux, nommé.
- `lien` : « Voir les interfaces » → `schemas/demarrer-interfaces.html`

**Indicateur 4 · Écarts de stock (`id: ecarts`)**
- `nom` : Écarts aux inventaires tournants
- `valeur` : 0,4 % · `tendance` : stable · `statut` : normal
- `statutTexte` : Sous le seuil : 0,4 % des emplacements comptés, pour un seuil de 1 %, et aucun écart sur un article critique.
- `mesure` : La part des emplacements comptés où le stock réel diffère du stock EWM.
- `seuil` : Plus de 1 % des emplacements comptés, ou tout écart sur un article critique.
- `qui` : Le responsable de l'entrepôt et le contrôle de gestion.
- `ex` : 0,4 % en semaine 1, au niveau d'avant la bascule.
- `dp` : Des écarts qui montent révèlent des gestes mal appris. Les faire analyser par cause, pas seulement corriger.

**Indicateur 5 · Livraison à l'heure (`id: otd`)**
- `nom` : Taux de livraison à l'heure (OTD)
- `valeur` : 91 % · `tendance` : hausse · `statut` : alerte
- `statutTexte` : Alerte : 91 % sur la semaine, et sous 95 % chaque jour, du lundi au vendredi. Il remonte, mais reste sous le seuil.
- `mesure` : La part des commandes livrées à la date promise (**OTD**).
- `seuil` : Sous 95 %, deux jours de suite.
- `qui` : Le directeur logistique.
- `ex` : 91 % en semaine 1 (88 % lundi, 94 % vendredi), 97 % en semaine 4, contre 97 % avant la bascule. Le seuil d'alerte (95 %) n'est pas l'objectif (97 %) : il dit quand réagir.
- `dp` : C'est l'indicateur que voit le client et que regarde le sponsor. Le présenter chaque semaine, avec sa cause principale.

**Indicateur 6 · Tickets ouverts (`id: tickets`)**
- `nom` : Tickets ouverts, par sévérité
- `valeur` : 31 · `tendance` : baisse · `statut` : normal
- `statutTexte` : Sous le seuil : 31 tickets ouverts, mais aucun bloquant. Le seuil porte sur les bloquants, pas sur le nombre.
- `mesure` : Le nombre de tickets ouverts, par sévérité et par cause (donnée, paramétrage, programme, autorisation, formation).
- `seuil` : Un ticket bloquant ouvert plus de 4 heures.
- `qui` : Le responsable de la cellule d'hypercare.
- `ex` : 31 tickets ouverts vendredi soir de la semaine 1, aucun bloquant.
- `dp` : Regarder la courbe des ouvertures et des clôtures, pas le nombre seul. Si elles ne se croisent pas en semaine 2, l'hypercare sera longue.

### En continu (`enContinu`)

- `libelle` : En continu : la cellule de bascule
- `texte` : Du vendredi midi au lundi soir, une **War room** réunit le responsable de la bascule, le responsable de l'entrepôt, l'équipe EWM et un représentant de la finance. Elle suit le runbook tâche par tâche, avec un point toutes les quatre heures et un compte rendu au DP. Une seule personne parle aux équipes de l'entrepôt : le responsable de l'entrepôt.
- `dp` : Fixer à l'avance qui décide quoi, et comment on joint chacun la nuit. Une bascule se perd plus souvent par un appel sans réponse que par un problème technique.

---

## 2. Content in English

### Header

- `titre`: Logistics cutover and hypercare
- `sousTitre`: From the freeze to the point of no return, then the first weeks
- `intro`: A logistics cutover is played out in one weekend, but prepared over a month and finished over four weeks. If the warehouse cannot ship on Monday, the customer sees it on Monday. Follow the cutover of Ternova's central warehouse, hour by hour. Click a step or a decision.
- `exemple`: Running example: Ternova (fictitious) moves its central warehouse TN10 from LE-WM to embedded EWM. Times and figures are fictitious.

### Segments (`segments`)

| `id` | `libelle` | `unite` | `debut` | `fin` | `graduations` |
|---|---|---|---|---|---|
| `avant` | Before · D-28 to D-1 | days | -28 | -1 | D-28, D-21, D-14, D-7, D-1 |
| `weekend` | The cutover weekend | hours | 12 | 80 | Fri 12 pm, Fri 6 pm, Sat 12 am, Sat 12 pm, Sun 12 am, Sun 12 pm, Mon 12 am, Mon 8 am |
| `hypercare` | Hypercare · D+1 to D+28 | days | 1 | 28 | W1, W2, W3, W4 |

### Steps (`etapes`)

**Step 1 · Dress rehearsal (`id: repetition`)**
- `seg`: avant · `debut`: -28 · `fin`: -26 · `court`: Rehearsal
- `t`: Dress rehearsal
- `quand`: D-28, a full weekend
- `quoi`: The whole cutover is played, timed, with the real teams: shutdown, count of part of the warehouse, stock load into a test system, checks, smoke tests. Every task in the **Runbook** is timed.
- `qui`: The cutover manager, the integrator's EWM team, the warehouse manager and team leaders, finance for reconciliation.
- `pre`: The complete runbook, with an owner and a duration per task. A test system loaded like production.
- `preuve`: The runbook annotated with actual durations. The list of gaps and fixes.
- `r`:
  - [The rehearsal is done "on paper", without the real warehouse., Run it in the warehouse, with production RF devices and printers, on a Saturday.]
  - [Fixes are not replayed., Replay the changed tasks in a mini-rehearsal at D-10.]
- `ex`: The count takes 14 hours instead of 10. Ternova adds two counting teams and splits the warehouse into six zones. All 35 RF devices connect; two printers cannot find their print queue.
- `dp`: A **Dress rehearsal** that overruns is good news: it overruns a month early. Ask which tasks changed afterwards, and whether they were replayed.
- `lien`: "See the migration cycles" → `schemas/demarrer-migration-en.html`

**Step 2 · Buffer stock and warning partners (`id: tampon`)**
- `seg`: avant · `debut`: -21 · `fin`: -2 · `court`: Buffer
- `t`: Buffer stock and warning partners
- `quand`: From D-21 to D-2
- `quoi`: Shipments are brought forward so customers have stock during the shutdown. Suppliers are warned (no deliveries from Friday noon to Monday morning), and so are carriers (no Saturday pick-up). Customers are told the shutdown date.
- `qui`: Sales administration and purchasing, with the warehouse manager. The PD agrees the buffer stock level with the sales director.
- `pre`: Cutover date confirmed. The list of the most exposed customers and suppliers.
- `preuve`: Letters sent. Brought-forward shipments done.
- `r`:
  - [A large customer is not warned and places an urgent order on Saturday., List the twenty largest customers and call them one by one.]
  - [A supplier delivers on Saturday anyway: the truck waits at the gate., Written confirmation from each supplier. A guard briefed, a waiting area set aside.]
- `ex`: Ternova ships two days of orders early the week before. 42 suppliers warned, 40 written confirmations, two follow-up calls.
- `dp`: Buffer stock has a cost (stock, transport) and a limit (space at the customer's). It is a commercial decision, not a technical one: have the sales director make it.

**Step 3 · What is loaded before the freeze (`id: avance`)**
- `seg`: avant · `debut`: -10 · `fin`: -2 · `court`: Pre-load
- `t`: What is loaded before the freeze
- `quand`: From D-10 to D-2
- `quoi`: Everything that does not move during the week is loaded into EWM: storage bins, warehouse product data, users and their roles. RF devices and printers are installed. Labels that do not depend on stock are printed in advance.
- `qui`: The integrator's EWM team, the warehouse key user, the authorizations team, local IT.
- `pre`: EWM configuration transported to production. Master data checked in the last migration cycle.
- `preuve`: Count of bins and materials loaded. Every warehouse operator has logged on to a device with their real role.
- `r`:
  - [A bin is changed in the old system after being loaded into EWM., Freeze bin creation and changes at D-10.]
  - [Roles are assigned on Friday evening: nobody has tried them., Assign roles at D-10 and have every user log on.]
- `ex`: Ternova keeps its LE-WM bin codes: no relabelling of racks. The 600 bins and the warehouse data of 4,800 materials are loaded at D-7. All 45 permanent operators tested their logon at D-3.
- `dp`: Everything taken out of the downtime window reduces weekend risk. Ask for the list of what is loaded before the freeze, and what protects it from changes.
- `lien`: "See authorizations" → `schemas/demarrer-autorisations-en.html`

**Step 4 · Reducing open items (`id: soldes`)**
- `seg`: avant · `debut`: -5 · `fin`: -1 · `court`: Clear-down
- `t`: Reducing open items
- `quand`: From D-5 to D-1
- `quoi`: Everything in progress in the warehouse is finished or cancelled: LE-WM transfer orders, inbound deliveries, outbound deliveries being picked. Goal: reach the freeze with a warehouse "at rest".
- `qui`: Warehouse team leaders, followed daily by the cutover manager.
- `pre`: The runbook's list of **Open items**, with an owner per type.
- `preuve`: A daily report: number of open transfer orders, open inbound and outbound deliveries.
- `r`:
  - [Transfer orders are still open at the freeze: goods "in transit" between two bins., Forbid new non-urgent orders at D-2. Have a dedicated team clear the rest.]
- `ex`: At D-5: 380 open transfer orders. At D-1: 12. Friday at 2 pm: zero.
- `dp`: The most mundane task and the one most often neglected. Ask for the counter every morning from D-5.
- `lien`: "See open items" → `schemas/demarrer-migration-en.html`

**Step 5 · The freeze (`id: gel`)**
- `seg`: weekend · `debut`: 12 · `fin`: 14 · `court`: Freeze
- `t`: The freeze
- `quand`: Friday, 12 pm to 2 pm
- `quoi`: 12 pm: last supplier receipt. 2 pm: last truck leaves. After that, no stock movement in TN10. Sales keep taking orders; deliveries are created but held until restart.
- `qui`: The warehouse manager announces the freeze. The cutover manager confirms it to the cutover room.
- `pre`: Zero open transfer orders. Deliveries being picked have left or been cancelled.
- `preuve`: A check that no movement was posted in TN10 after 2 pm.
- `r`:
  - [A movement is posted after the freeze (an urgent issue): the counted stock is no longer the real stock., Block movements in TN10 technically. Have a written emergency procedure, with a single decision-maker.]
- `ex`: Last truck left at 1:50 pm. An urgent customer request comes in at 3 pm: refused, the part ships from another site.
- `dp`: The freeze is a commitment to customers. Decide who can grant an exception, and say so beforehand.

**Step 6 · Full stock count (`id: inventaire`)**
- `seg`: weekend · `debut`: 15 · `fin`: 25 · `court`: Count
- `t`: Full stock count
- `quand`: Friday 3 pm to Saturday 1 am
- `quoi`: All stock is counted, bin by bin. Gaps are recounted, then posted in the old mode, before the load. That way you load correct stock, not past errors.
- `qui`: Six counting teams, the team leaders, controlling to approve the gaps.
- `pre`: Counting zones split. Count lists printed or on devices.
- `preuve`: The **Physical inventory** report: gaps in number and value, approved by controlling.
- `r`:
  - [The count overruns and delays everything after it., Have teams in reserve. Have measured the time at the rehearsal.]
  - [Book stock is loaded "to save time"., Never skip the count. Wrong stock at go-live costs months.]
- `ex`: 4,800 materials counted in 10 hours. 31 gaps, €2,400 in total. The valve: 1,240 counted, no gap.
- `dp`: The count result is the basis of all reconciliation. Ask who approves gaps and up to what amount.

**Step 7 · Loading stock into EWM (`id: reprise`)**
- `seg`: weekend · `debut`: 30 · `fin`: 36 · `court`: Load
- `t`: Loading stock into EWM
- `quand`: Saturday, 6 am to 12 pm
- `quoi`: Storage locations 0001 and 0002 are assigned to EWM warehouse number TN10. The counted stock is loaded, bin by bin, pallet by pallet. **Handling Unit** labels are printed.
- `qui`: The integrator's EWM team, with SAP migration tools. The warehouse key user follows live.
- `pre`: Count approved. Bins and warehouse product data already loaded.
- `preuve`: The load log: bins and quantities loaded, rejects.
- `r`:
  - [The load rejects bins: a material with no warehouse data., Completeness check of materials in stock at D-2. Someone from the data team on site on Saturday.]
- `ex`: 1,850 pallets loaded in 5 h 30. Each of the 10 pallets of 124 valves has its Handling Unit and its label.
- `dp`: Ask for the time measured at the rehearsal and the margin left before Sunday's decision.
- `lien`: "See the Putaway step" → `schemas/flux-reception-en.html?etape=5`

**Step 8 · Reconciliation and sign-off (`id: reconciliation`)**
- `seg`: weekend · `debut`: 36 · `fin`: 40 · `court`: Reconciliation
- `t`: Reconciliation and sign-off
- `quand`: Saturday, 12 pm to 4 pm
- `quoi`: Counted stock and stock loaded into EWM are compared, per material and per bin. Finance checks that the value of TN10's stock has not moved. The warehouse manager and finance sign off.
- `qui`: The warehouse manager, controlling, with reports prepared by the EWM team.
- `pre`: Load finished. Comparison reports tested at the rehearsal.
- `preuve`: The signed **Reconciliation** record.
- `r`:
  - [Totals that offset each other are compared., Reconcile per material and per bin.]
- `ex`: Identical quantities on all 4,800 materials. Stock value unchanged. For the valve: 1,240 pieces, €620,000, before and after.
- `dp`: Sign-off gates what follows. No sign-off, no smoke tests.

**Step 9 · Smoke tests (`id: smoke`)**
- `seg`: weekend · `debut`: 40 · `fin`: 56 · `court`: Tests
- `t`: Smoke tests
- `quand`: Saturday 4 pm to Sunday 8 am
- `quoi`: One real case of each flow is played in production, with real materials: a receipt, a putaway, a pick, a shipment (cancelled afterwards), a label print, a bin count. Interfaces with the carrier and the automated storage system are checked.
- `qui`: The warehouse key users, with their real roles. The EWM team in support.
- `pre`: Reconciliation signed off. List of smoke tests written and rehearsed.
- `preuve`: The test list, each "passed" or "defect", with its **Severity**.
- `r`:
  - [Tests are run with an all-powerful account: they pass, then fail on Monday., Test with the operators' real roles.]
  - [A defect is found late on Saturday, with nobody to fix it., Keep a fix team on call until the point of no return.]
- `ex`: 24 tests, 22 passed. Two defects: a dock printer set up wrongly (fixed in 1 hour), a carrier label badly formatted (manual workaround accepted).
- `dp`: Smoke tests feed Sunday's decision. Ask for the list of open defects and their severity before deciding.
- `lien`: "See testing" → `schemas/demarrer-tests-en.html`

**Step 10 · Gradual restart (`id: redemarrage`)**
- `seg`: weekend · `debut`: 62 · `fin`: 80 · `court`: Restart
- `t`: Gradual restart
- `quand`: Sunday 2 pm to Monday 8 am
- `quoi`: Sunday 2 pm: deliveries created during the freeze are released; EWM builds the picking waves. Sunday afternoon: a reduced team picks Monday's orders. Monday 6 am: first truck. Monday 8 am: first supplier receipt.
- `qui`: The warehouse manager and team leaders; the EWM team on site.
- `pre`: Point of no return passed. Teams briefed.
- `preuve`: First truck gone, first receipt put away.
- `r`:
  - [All held orders arrive at once: the warehouse is swamped on Monday., Release deliveries by priority, in several waves, from Sunday.]
- `ex`: 260 held deliveries. The 60 most urgent are picked on Sunday. First truck left Monday at 6:10 am.
- `dp`: Do not measure success by the first truck, but by the on-time delivery rate of the first week.
- `lien`: "See the Picking and shipping flow" → `schemas/flux-expedition-en.html`

**Step 11 · Hypercare, week 1 (`id: hypercare1`)**
- `seg`: hypercare · `debut`: 1 · `fin`: 7 · `court`: Week 1
- `t`: Hypercare, week 1
- `quand`: From D+1 to D+7
- `quoi`: Experts stay on site. Review twice a day, at 8 am and 5 pm, on the dashboard. Each ticket is sorted: data, configuration, code, authorization, training.
- `qui`: The **Hypercare** team: warehouse manager, key users, the integrator's EWM team, the authorizations team.
- `pre`: The dashboard defined, with its thresholds. Everyone's role written down.
- `preuve`: The minutes of each review, with open tickets and their owner.
- `r`:
  - [The integrator's experts leave at the end of week 1., Write their presence into the contract until hypercare exit, with the criteria.]
- `ex`: Week 1: 85 tickets, 40% usage questions and 15% authorizations. OTD at 91% (target 97%).
- `dp`: The first week shows where the real problems are. Ask for the breakdown of tickets by cause, not just their number.

**Step 12 · Hypercare, weeks 2 to 4 (`id: hypercare2`)**
- `seg`: hypercare · `debut`: 8 · `fin`: 27 · `court`: Weeks 2 to 4
- `t`: Hypercare, weeks 2 to 4
- `quand`: From D+8 to D+27
- `quoi`: One review a day, then three a week. Cycle counts check the stock. Root-cause tickets are worked off. The support teams (AMS) shadow the project team to take over.
- `qui`: The hypercare team, with the support team that will take over.
- `pre`: Week 1 tickets sorted.
- `preuve`: The curve of open tickets, week after week.
- `r`:
  - [Support discovers the system on the day it takes over., Organize two weeks of **Shadowing** before exit.]
- `ex`: Week 4: 9 tickets, none blocking. OTD at 97%. A 2-valve gap appears in a cycle count: explained, a keying error at picking.
- `dp`: Do not let the exit date decide instead of the criteria.

### Decisions (`decisions`)

**Decision 1 · Go / no-go (`id: gonogo`)**
- `seg`: avant · `position`: -3 · `court`: Go / no-go
- `t`: Go / no-go
- `quand`: D-3, Wednesday
- `question`: Are we ready to stop the warehouse on Friday?
- `criteres`:
  - Dress rehearsal inside the window, fixes replayed
  - Zero blocking defects open in acceptance testing
  - Master data loaded and checked
  - Roles assigned and logons tested by users
  - Partners warned, buffer stock in place
  - Cutover and hypercare teams confirmed, by name
- `decideur`: The steering committee, on the PD's proposal.
- `ex`: 15 criteria green, 1 amber: two key users on leave in the first week. Go with a reservation: a consultant from another site comes to help.
- `dp`: A **Go / no-go** without criteria written in advance is a discussion, not a decision. Have the criteria approved one month ahead.

**Decision 2 · Point of no return (`id: pnr`)**
- `seg`: weekend · `position`: 58 · `court`: No return
- `t`: Point of no return
- `quand`: Sunday, 10 am
- `question`: Do we open the warehouse in EWM, or go back to LE-WM?
- `criteres`:
  - Reconciliation signed off
  - Smoke tests passed, no blocking defect
  - RF devices, printers and interfaces working
  - Monday's team present and trained
- `decideur`: The PD, with the warehouse manager and the logistics director, on a call at 10 am.
- `ex`: All criteria are green; one minor defect has a workaround. Decision: go on. After 10 am, issues are fixed going forward; there is no going back.
- `dp`: The **Point of no return** is decided on written criteria, at the planned time. Pushing it back "to see" eats the restart margin.

**Decision 3 · Hypercare exit (`id: sortie`)**
- `seg`: hypercare · `position`: 28 · `court`: Exit
- `t`: Hypercare exit
- `quand`: D+28
- `question`: Can support take over alone?
- `criteres`:
  - Fewer than 10 tickets a week, two weeks in a row
  - No blocking ticket open
  - OTD back to its pre-cutover level
  - Cycle count gaps within the usual range
  - Support trained, documentation handed over, remaining tickets transferred
- `decideur`: The steering committee, with the written agreement of the support manager.
- `ex`: All criteria are met in week 4. Three minor tickets go to support. Exit declared at D+28.
- `dp`: **Hypercare exit** does not mean "zero problems". It means support accepts the remaining problems. Have that handover signed.

### The freeze (`gel`)

- `seg`: weekend · `debut`: 14 · `fin`: 62
- `libelle`: Stock movements frozen in TN10
- `texte`: From Friday 2 pm to Sunday 2 pm, no stock movement in the warehouse. The rest of S/4HANA stays open: sales take orders, finance posts.
- `dp`: The length of the freeze is the **Downtime window** as the business sees it. Every hour saved at the rehearsal goes back to customers.

### The rollback plan (`retour`)

- `titre`: The rollback plan
- `libelle`: Rollback possible
- `seg`: weekend · `debut`: 14 · `fin`: 58
- `avant`:
  - Until Sunday 10 am, you can go back to LE-WM: stock has not moved since the freeze, and the count is done.
  - The assignment of storage locations to EWM is undone, LE-WM reopens with the counted stock.
  - Rollback time, measured at the rehearsal: 6 hours. The warehouse reopens on Monday at the planned time, in the old mode.
- `apres`:
  - After 10 am, the first deliveries are released in EWM: going back would cost more than fixing.
  - Any defect is fixed going forward, with the fix team on call.
- `conditions`:
  - A blocking defect with no workaround on receiving or shipping
  - A reconciliation that cannot be signed off
  - RF devices or the wireless network out of service
- `decideur`: The PD, at the point of no return. Nobody else triggers a rollback.
- `dp`: A **Rollback** never rehearsed does not work. Play it during the dress rehearsal, and know how long it takes.

### The hypercare dashboard (`tableau`)

- `titre`: The hypercare dashboard
- `intro`: Six indicators, read every morning. Fictitious week-1 values at Ternova. An indicator without a threshold triggers nothing: each has its **Alert threshold**. In week 1, four indicators out of six are on alert: normal right after a cutover, provided each has an owner and an action.

**Indicator 1 · Blocked deliveries (`id: bloquees`)**
- `nom`: Deliveries not passed to the warehouse
- `valeur`: 14 · `tendance`: baisse · `statut`: alerte
- `statutTexte`: Alert: 14 blocked deliveries on Monday, above the threshold of 10.
- `mesure`: Deliveries created by sales that have not reached EWM, or are blocked there.
- `seuil`: More than 10 deliveries, or a single one older than 4 hours.
- `qui`: The sales key user and the warehouse key user, together.
- `ex`: Monday: 14 deliveries blocked by a credit check set up wrongly for three customers.
- `dp`: The first indicator to spot a late customer. Read it before the 8 am review.

**Indicator 2 · Pending warehouse tasks (`id: taches`)**
- `nom`: Warehouse tasks pending for more than 4 hours
- `valeur`: 38 · `tendance`: baisse · `statut`: alerte
- `statutTexte`: Alert: 38 tasks older than 4 hours on Monday evening, above the threshold of 20.
- `mesure`: Putaway or picking tasks created and not confirmed.
- `seuil`: More than 20 tasks older than 4 hours.
- `qui`: The warehouse team leader.
- `ex`: 38 tasks on Monday evening: operators confirming on paper, not yet used to the device.
- `dp`: A growing queue points to a training or device problem, rarely a system one. Send a key user to the floor.

**Indicator 3 · Interfaces in error (`id: interfaces`)**
- `nom`: Interface messages in error
- `valeur`: 22 · `tendance`: stable · `statut`: alerte
- `statutTexte`: Alert: 22 messages in error for more than 2 hours on a customer flow; the threshold is crossed from the first one.
- `mesure`: Unprocessed messages with the carrier, the automated storage system, suppliers and customers.
- `seuil`: A single message in error for more than 2 hours on a customer or carrier flow.
- `qui`: The integration team, with the flow's functional owner.
- `ex`: 22 messages, in error since Monday morning: shipping notices to two EDI customers, rejected because the Handling Unit number changed format with EWM. The number stays flat: nothing is fixed until the format is corrected.
- `dp`: A message in error is a delivery that does not exist for the partner. Require a named owner per flow.
- `lien`: "See interfaces" → `schemas/demarrer-interfaces-en.html`

**Indicator 4 · Stock gaps (`id: ecarts`)**
- `nom`: Cycle count gaps
- `valeur`: 0.4% · `tendance`: stable · `statut`: normal
- `statutTexte`: Below threshold: 0.4% of counted bins, against a threshold of 1%, and no gap on a critical material.
- `mesure`: The share of counted bins where real stock differs from EWM stock.
- `seuil`: More than 1% of counted bins, or any gap on a critical material.
- `qui`: The warehouse manager and controlling.
- `ex`: 0.4% in week 1, at the pre-cutover level.
- `dp`: Rising gaps reveal badly learned habits. Have them analysed by cause, not just corrected.

**Indicator 5 · On-time delivery (`id: otd`)**
- `nom`: On-time delivery rate (OTD)
- `valeur`: 91% · `tendance`: hausse · `statut`: alerte
- `statutTexte`: Alert: 91% over the week, and below 95% every day, Monday to Friday. It is rising, but still below the threshold.
- `mesure`: The share of orders delivered on the promised date (**OTD**).
- `seuil`: Below 95%, two days in a row.
- `qui`: The logistics director.
- `ex`: 91% in week 1 (88% on Monday, 94% on Friday), 97% in week 4, against 97% before cutover. The alert threshold (95%) is not the target (97%): it says when to react.
- `dp`: The indicator the customer sees and the sponsor watches. Present it every week, with its main cause.

**Indicator 6 · Open tickets (`id: tickets`)**
- `nom`: Open tickets, by severity
- `valeur`: 31 · `tendance`: baisse · `statut`: normal
- `statutTexte`: Below threshold: 31 open tickets, but none blocking. The threshold is about blocking tickets, not the count.
- `mesure`: The number of open tickets, by severity and by cause (data, configuration, code, authorization, training).
- `seuil`: A blocking ticket open for more than 4 hours.
- `qui`: The head of the hypercare team.
- `ex`: 31 tickets open on Friday evening of week 1, none blocking.
- `dp`: Look at the opening and closing curves, not just the number. If they do not cross in week 2, hypercare will be long.

### Throughout (`enContinu`)

- `libelle`: Throughout: the cutover room
- `texte`: From Friday noon to Monday evening, a **War room** brings together the cutover manager, the warehouse manager, the EWM team and a finance representative. It follows the runbook task by task, with a review every four hours and a report to the PD. Only one person speaks to the warehouse teams: the warehouse manager.
- `dp`: Decide in advance who decides what, and how to reach everyone at night. Cutovers are lost more often by an unanswered call than by a technical problem.

---

## 3. Termes du glossaire

Vérifiés le 01/12/2026 dans `glossaire.json` et `glossaire.en.json`.

**Déjà présents, utilisés en gras (FR / EN) :** EWM embarqué (Embedded EWM), Terminal RF (RF device), Runbook, Dress rehearsal, Données ouvertes (Open items), Inventaire physique (Physical inventory), Handling Unit, Réconciliation (Reconciliation), Sévérité (Severity), Hypercare, Shadowing, Go / no-go, Point de non-retour (Point of no return), Sortie d’hypercare (Hypercare exit), Fenêtre de coupure (Downtime window), Retour arrière (Rollback), Seuil d'alerte (Alert threshold), OTD.

Attention : « Sortie d’hypercare » s'écrit avec l'apostrophe typographique (’) dans `glossaire.json`. Le gras doit reprendre exactement ce caractère.

**À créer :**

| Français | Anglais | Cat. | Définition FR | Définition EN | Pour le DP (FR) | Pour le DP (EN) |
|---|---|---|---|---|---|---|
| Gel | Freeze | test | Arrêt décidé des mouvements (de stock, de paramétrage ou de données) pour que l'état compté ou chargé ne bouge plus. | A decided stop of movements (stock, configuration or data) so that what was counted or loaded no longer changes. | Fixer à l'avance qui peut accorder une exception pendant le gel. | Decide in advance who may grant an exception during the freeze. |
| Stock tampon | Buffer stock | proc | Stock envoyé en avance aux clients, ou gardé en plus, pour couvrir l'arrêt de la bascule. | Stock shipped early to customers, or held in addition, to cover the cutover shutdown. | Une décision commerciale, avec un coût : la faire prendre par le directeur commercial. | A commercial decision, with a cost: have the sales director make it. |
| Test de démarrage | Smoke test | test | Test court, en production, d'un cas réel de chaque flux, juste avant l'ouverture. | Short test, in production, of one real case of each flow, just before opening. | Il nourrit la décision du point de non-retour : le faire avec les rôles réels. | It feeds the point-of-no-return decision: run it with real roles. |
| War room | War room (cutover room) | test | Cellule qui réunit les décideurs et experts pendant la bascule et les premiers jours, avec des points à heures fixes. | Team bringing together decision-makers and experts during cutover and the first days, with reviews at fixed times. | Écrire qui décide quoi, et comment joindre chacun la nuit. | Write down who decides what, and how to reach everyone at night. |

---

## 4. Points à vérifier

| Point | Statut |
|---|---|
| Passage de LE-WM à EWM embarqué par rattachement des magasins au numéro d'entrepôt EWM, avec reprise des emplacements, des données d'entrepôt des articles et du stock par des outils SAP | Principe cohérent avec `donnees-organisation.md` et les sources SAP Press et SAP Help lues le 01/12/2026 ; déroulé exact et outils à vérifier pour la version cible, avec l'intégrateur |
| Retour arrière vers LE-WM avant le point de non-retour | Faisabilité et durée propres à chaque projet : présentés comme exemple fictif, à répéter |
| Place du cutover et de l'hypercare dans SAP Activate (Deploy) | Vérifié en principe (blogs SAP Community sur le cutover et la mise à jour d'Activate) ; liste exacte des livrables dans le Roadmap Viewer (accès SAP for Me) non lue |
| Durées (gel de 48 h, inventaire de 10 h, hypercare de 4 semaines) et seuils des indicateurs | Exemples fictifs ; « dépend du projet » (B-005) |

Aucune date de fin de maintenance dans ce dossier.

---

## 5. Sources

Lues le 01/12/2026.

- Blog SAP Community, « SAP Project Manager's guide to SAP project cutover » : https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/sap-project-manager-s-guide-to-sap-project-cutover/ba-p/13510809
- Blog SAP Community, « SAP Project Cutover Readiness Assessment » : https://blogs.sap.com/2021/11/01/sap-project-cutover-readiness-assessment/
- Blog SAP Community, mises à jour d'Activate pour RISE with SAP (livrable Dress Rehearsal en Deploy) : https://blogs.sap.com/t5/enterprise-resource-planning-blogs-by-sap/content-updates-sap-activate-methodology-for-rise-with-sap-s-4hana-cloud/ba-p/13493049
- SAP Press, « Migrating from SAP WM to embedded EWM in SAP S/4HANA » : https://blog.sap-press.com/migrating-from-sap-wm-to-embedded-ewm-in-sap-s/4hana
- Portail : `frises/brownfield.json` (Ternova, passage à EWM après la conversion), `frises/rollout.json` (bascule de Nordval, hypercare et critères de sortie), `contenus/donnees-organisation.md` et `contenus/donnees-base.md` (codes, entrepôt TN10), `contenus/entrepot-ewm.md` (palettes de 124, rangement), `glossaire.json` (termes de bascule).
