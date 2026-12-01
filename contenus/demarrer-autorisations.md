# Les autorisations et les rôles : de l'utilisateur à l'écran

Dossier de contenu de l'expert SAP, 01/12/2026. Lot 8 « Démarrer sans casse », sujet 9 de `contenus/manques-portail.md`, lancé par Walid le 01/12/2026. Les autres dossiers du lot : `demarrer-migration.md`, `demarrer-cutover.md`, `demarrer-tests.md`, `demarrer-interfaces.md`.

Exemple fil rouge : **Ternova** (fictif), converti d'ECC en S/4HANA (frise brownfield), puis passé à EWM embarqué dans son entrepôt central. Mêmes codes fictifs que le lot « Données » : société TN01, divisions TN10 (Entrepôt central) et TN20 (Atelier kits), organisation d'achats TA01, numéro d'entrepôt EWM TN10. 900 utilisateurs (chiffre de la frise brownfield). Les personnes sont des fonctions, jamais des noms. Rôles et chiffres fictifs.

---

## 0. Forme et champs pour le développeur

### Ce que montre la page

**Un schéma en trois colonnes, de gauche à droite :**

1. **Les personnes** (5 fonctions de Ternova).
2. **Les rôles** (6 rôles métier).
3. **Les droits** (8 droits : une application ou une action, sur un périmètre de l'organisation).

Des traits relient chaque personne à ses rôles, et chaque rôle à ses droits. Survoler ou toucher une personne allume tout son chemin jusqu'aux droits. Deux **conflits de séparation des tâches** sont dessinés comme un arc rouge (couleur d'alerte de `theme.css`) entre deux droits incompatibles ; un petit triangle d'alerte sur l'arc est cliquable.

Un bouton **« Avant / après la revue des rôles »** montre la conception initiale de Ternova (la comptable fournisseurs a aussi les rôles « Gestion des partenaires » et « Lancement des paiements » : un arc rouge s'allume sur son chemin), puis la conception corrigée (les rôles sont répartis entre trois personnes, l'arc reste dessiné mais aucun chemin ne le traverse).

Sous le schéma, trois blocs :

1. **Comment ça marche** : une ligne de quatre cases (utilisateur, rôle, applications, autorisations), courte.
2. **Le calendrier du chantier** : six étapes en ligne, alignées sur les phases de SAP Activate.
3. **Le lundi matin** : un déroulé heure par heure, comme « Le test qui échoue » de `donnees-base` (étapes `ok` / `ko`).

En pied de page, un encadré **Les outils et leurs dates**.

Version téléphone : le schéma devient une liste par personne (personne, puis ses rôles, puis ses droits, en retrait) ; les conflits s'affichent sous la personne concernée.

### Éléments cliquables

| Élément | Au clic |
|---|---|
| Chaque personne (5) | Popup : `perimetre`, `travail`, `roles` (liste), `piege`, `ex`, `dp`. |
| Chaque rôle (6) | Popup : `contenu`, `perimetre`, `concoit`, `valide`, `droits` (liste), `dp`. |
| Chaque droit (8) | Petite popup : `quoi`, `perimetre`, `sensible`. |
| Chaque conflit (2) | Popup : `risque`, `regle`, `controle`, `ex`, `dp`. |
| Chaque étape du calendrier (6) | Popup : `phase`, `quoi`, `qui`, `livrable`, `r` (liste de `[risque, parade]`), `ex`, `dp`. |
| Bouton « Le lundi matin » | Déroulé pas à pas (`lundi.etapes`), puis la conclusion. |

Précédent / Suivant parcourt les personnes, puis les rôles, puis les conflits, puis le calendrier.

### Champs JSON proposés

```
entete      : { titre, sousTitre, intro, exemple }
personnes[] : { id, nom, perimetre, travail, roles[], rolesAvant[], piege, ex, dp }
roles[]     : { id, nom, contenu, perimetre, concoit, valide, droits[], dp }
droits[]    : { id, nom, quoi, perimetre, sensible }
conflits[]  : { id, entre: [droit, droit], titre, risque, regle, controle, ex, dp }
bascule     : { libelleAvant, libelleApres, texteAvant, texteApres }
chaine      : { titre, cases[]: { id, nom, texte } , dp }
calendrier  : { titre, intro, etapes[]: { id, n, t, phase, quoi, qui, livrable,
                r[]: [risque, parade], ex, dp } }
lundi       : { titre, intro, etapes[]: { heure, texte, statut }, conclusion, dp }
outils      : { titre, items[]: { id, nom, quoi, dates, statut } }
```

`roles[]` d'une personne : conception corrigée ; `rolesAvant[]` : conception initiale (bouton « Avant »). `sensible` vaut `true` ou `false`. `statut` vaut `ok` ou `ko`. Le gras `**terme**` n'est utilisé que pour des termes du glossaire ou listés en section 3 (SoD et GRC sont à créer avant la mise en page).

Page proposée : `schemas/demarrer-autorisations.html` et `schemas/demarrer-autorisations-en.html`.

---

## 1. Contenu en français

### En-tête

- `titre` : Les autorisations et les rôles
- `sousTitre` : De l'utilisateur à l'écran
- `intro` : Le lundi matin du démarrage, le magasinier n'a pas le droit de confirmer la réception. C'est un classique. Le chantier des autorisations est souvent chiffré trop bas et lancé trop tard, parce qu'il dépend des processus et de l'organisation. Suivez le chemin de chaque personne jusqu'à ses écrans, et repérez les conflits. Cliquez sur une personne, un rôle ou un conflit.
- `exemple` : Exemple fil rouge : Ternova (fictif), 900 utilisateurs. Fonctions, rôles et chiffres fictifs.

### Comment ça marche (`chaine`)

- `titre` : Comment ça marche
- `cases` :
  - `utilisateur` · Utilisateur · Une personne, un compte. Elle reçoit un ou plusieurs rôles, jamais des droits un par un.
  - `role` · Rôle · Un métier : « Réception entrepôt », « Achats ». Il regroupe ce dont ce métier a besoin, et rien de plus.
  - `applications` · Applications · Ce que la personne voit : ses applications **Fiori**, rangées dans son espace d'accueil, et les transactions **SAP GUI** qu'elle garde. SAP livre des modèles de rôles par métier, à copier et adapter (**Business Roles / Business Catalogs**).
  - `autorisations` · Autorisations · Ce que la personne peut faire, et où : créer ou seulement voir, dans quelle société, quelle division, quel entrepôt.
- `dp` : Un rôle se conçoit à partir des tâches du métier, pas à partir des transactions de l'ancien système. Sinon, on recopie les droits accumulés en quinze ans.

### Les personnes (`personnes`)

**Personne 1 · Magasinier réception (`id: magasinier`)**
- `nom` : Magasinier réception
- `perimetre` : Entrepôt central, numéro d'entrepôt TN10
- `travail` : Décharge les camions, scanne les palettes, confirme le rangement sur son terminal.
- `roles` : rReception · `rolesAvant` : rReception
- `piege` : Il travaille sur un **Terminal RF**, pas sur un poste : son rôle doit couvrir les écrans RF, et seulement eux.
- `ex` : 45 magasiniers à Ternova, dont 12 intérimaires au moment des pics.
- `dp` : Faire lister les intérimaires et les remplaçants avec les permanents. Ce sont eux qui n'ont pas de compte le lundi.

**Personne 2 · Chef d'équipe entrepôt (`id: chef`)**
- `nom` : Chef d'équipe entrepôt
- `perimetre` : Numéro d'entrepôt TN10
- `travail` : Organise les vagues, réaffecte les tâches, lance et valide les inventaires.
- `roles` : rReception, rSupervision · `rolesAvant` : rReception, rSupervision
- `piege` : Il valide les écarts d'inventaire : ce droit change la valeur du stock. Il doit avoir un plafond.
- `ex` : Ternova fixe un plafond fictif de 1 000 € par écart. Au-delà, le contrôle de gestion valide.
- `dp` : Demander quels droits touchent la valeur du stock ou les paiements, et qui les a. Ce sont les droits que l'audit regardera.

**Personne 3 · Acheteur (`id: acheteur`)**
- `nom` : Acheteur
- `perimetre` : Organisation d'achats TA01, divisions TN10 et TN20
- `travail` : Passe les commandes aux fournisseurs, suit les délais, négocie les prix.
- `roles` : rAchats · `rolesAvant` : rAchats
- `piege` : Dans l'ancien système, il saisissait aussi les entrées de marchandises « pour dépanner ». Commander et réceptionner, c'est pouvoir déclarer reçu ce qu'on a commandé soi-même.
- `ex` : Ternova retire la réception aux acheteurs. Les dépannages passent par le chef d'équipe entrepôt.
- `dp` : Chaque « dépannage » de l'ancien système est un droit à justifier. Les faire lister pendant la conception.

**Personne 4 · Comptable fournisseurs (`id: comptable`)**
- `nom` : Comptable fournisseurs
- `perimetre` : Société TN01
- `travail` : Saisit et rapproche les factures des fournisseurs.
- `roles` : rCompta · `rolesAvant` : rCompta, rDonnees, rPaiement
- `piege` : Dans la conception initiale, elle pouvait aussi modifier les coordonnées bancaires d'un fournisseur et lancer les paiements. C'est le conflit le plus grave du schéma.
- `ex` : Dans l'ECC de Ternova, trois comptables avaient ces trois droits, par habitude. La revue des rôles les sépare.
- `dp` : Exiger la revue des conflits avant la construction des rôles, pas après. Corriger un rôle déjà testé coûte un second test.

**Personne 5 · Gestionnaire des données de base (`id: donnees`)**
- `nom` : Gestionnaire des données de base
- `perimetre` : Tout le groupe (mandant)
- `travail` : Crée et modifie les fiches article et les **Business Partner**s, à la demande des métiers.
- `roles` : rDonnees · `rolesAvant` : rDonnees
- `piege` : Elle a un droit très large (tout le groupe), mais aucun droit de commande ni de paiement. C'est voulu.
- `ex` : Deux gestionnaires à Ternova. Toute modification de coordonnées bancaires demande la validation d'une seconde personne.
- `dp` : Un droit large sur les données de base n'est pas un problème s'il est séparé des achats et des paiements. Vérifier cette séparation.

### Les rôles (`roles`)

**Rôle 1 · Réception entrepôt (`id: rReception`)**
- `nom` : Réception entrepôt TN10
- `contenu` : Les écrans RF de réception, de rangement et de déplacement. L'entrée de marchandises liée à une livraison.
- `perimetre` : Numéro d'entrepôt TN10, toutes zones.
- `concoit` : Le consultant EWM, avec le key user entrepôt.
- `valide` : Le responsable de l'entrepôt.
- `droits` : dTaches, dEM
- `dp` : Le rôle le plus utilisé, par les personnes les moins familières du système. Le tester sur le terrain, avec de vrais magasiniers.

**Rôle 2 · Supervision entrepôt (`id: rSupervision`)**
- `nom` : Supervision entrepôt TN10
- `contenu` : Le suivi des vagues et des tâches, la réaffectation, l'inventaire et la validation des écarts sous plafond.
- `perimetre` : Numéro d'entrepôt TN10.
- `concoit` : Le consultant EWM, avec le key user entrepôt.
- `valide` : Le responsable de l'entrepôt et le contrôle de gestion (pour le plafond).
- `droits` : dTaches, dInventaire
- `dp` : Faire valider le plafond des écarts par la finance, pas seulement par la logistique.

**Rôle 3 · Achats (`id: rAchats`)**
- `nom` : Achats TA01
- `contenu` : Les applications de commande, de suivi des commandes et des fiches info-achat.
- `perimetre` : Organisation d'achats TA01, divisions TN10 et TN20.
- `concoit` : Le consultant achats, avec le key user achats.
- `valide` : Le directeur des achats.
- `droits` : dCommande
- `dp` : Vérifier que le rôle ne contient ni la réception, ni la facture.

**Rôle 4 · Comptabilité fournisseurs (`id: rCompta`)**
- `nom` : Comptabilité fournisseurs TN01
- `contenu` : La saisie et le rapprochement des factures, la consultation des fournisseurs.
- `perimetre` : Société TN01.
- `concoit` : Le consultant finance, avec le key user comptabilité.
- `valide` : Le directeur financier.
- `droits` : dFacture
- `dp` : Consulter un fournisseur, oui ; modifier ses coordonnées bancaires, non.

**Rôle 5 · Lancement des paiements (`id: rPaiement`)**
- `nom` : Lancement des paiements TN01
- `contenu` : La proposition et le lancement des paiements, l'envoi du fichier à la banque.
- `perimetre` : Société TN01.
- `concoit` : Le consultant finance, avec la trésorerie.
- `valide` : Le directeur financier.
- `droits` : dPaiement
- `dp` : Un rôle sensible : peu de titulaires, nommés, et revus chaque année.

**Rôle 6 · Gestion des partenaires et des articles (`id: rDonnees`)**
- `nom` : Gestion des données de base
- `contenu` : La création et la modification des Business Partners (dont les coordonnées bancaires) et des fiches article.
- `perimetre` : Tout le groupe.
- `concoit` : L'équipe des données de base, avec les consultants.
- `valide` : Les data owners.
- `droits` : dBP
- `dp` : Le rôle qui touche tout le monde. Exiger une double validation pour les champs sensibles, comme les coordonnées bancaires.

### Les droits (`droits`)

| `id` | `nom` | `quoi` | `perimetre` | `sensible` |
|---|---|---|---|---|
| `dTaches` | Confirmer les tâches d'entrepôt | Confirmer un rangement, un prélèvement, un déplacement sur le terminal. | Numéro d'entrepôt TN10 | false |
| `dEM` | Saisir une entrée de marchandises | Déclarer la marchandise reçue : le stock et la dette fournisseur augmentent. | Division TN10 | true |
| `dInventaire` | Valider un écart d'inventaire | Corriger le stock après comptage : la valeur du stock change. | Numéro d'entrepôt TN10, sous plafond | true |
| `dCommande` | Créer une commande d'achat | Engager l'entreprise auprès d'un fournisseur. | Organisation d'achats TA01 | true |
| `dFacture` | Saisir une facture fournisseur | Enregistrer ce que l'entreprise doit payer. | Société TN01 | true |
| `dPaiement` | Lancer les paiements | Envoyer l'argent à la banque. | Société TN01 | true |
| `dBP` | Modifier un Business Partner | Créer un fournisseur ou un client, changer ses coordonnées bancaires. | Tout le groupe | true |
| `dPrix` | Voir les prix et la valeur du stock | Consulter les prix d'achat et la valeur du stock. | Société TN01 | false |

Note : `dPrix` n'est relié à aucun rôle dans la conception corrigée. Dans la conception initiale, il était dans les rôles de l'entrepôt ; le test de sécurité l'en a retiré (voir `demarrer-tests.md`, marche 7). Le développeur peut l'afficher estompé.

### Les conflits (`conflits`)

**Conflit 1 · Modifier un fournisseur et le payer (`id: bpPaiement`)**
- `entre` : dBP, dPaiement
- `titre` : Modifier un fournisseur et le payer
- `risque` : Une même personne change les coordonnées bancaires d'un fournisseur, puis lance le paiement. L'argent part sur son compte. C'est le schéma de fraude le plus connu.
- `regle` : Personne ne cumule « modifier un Business Partner » et « lancer les paiements ».
- `controle` : Si un cumul est inévitable (petite équipe), un **Contrôle compensatoire** : une seconde personne valide chaque changement de coordonnées bancaires, et un rapport des changements est revu avant chaque paiement.
- `ex` : Dans la conception initiale, la comptable fournisseurs avait les deux droits. Après la revue, les coordonnées bancaires passent à la gestion des données, avec double validation ; les paiements à la trésorerie.
- `dp` : Ce conflit est le premier que l'auditeur cherchera. Exiger qu'il soit à zéro, ou couvert par un contrôle compensatoire écrit, avant le go / no-go.

**Conflit 2 · Commander et saisir la facture (`id: commandeFacture`)**
- `entre` : dCommande, dFacture
- `titre` : Commander et saisir la facture
- `risque` : Une même personne commande à un fournisseur et enregistre sa facture. Elle peut faire payer une commande fictive, ou un prix gonflé.
- `regle` : Personne ne cumule « créer une commande d'achat » et « saisir une facture fournisseur » dans la même société.
- `controle` : Le rapprochement à trois (commande, réception, facture) bloque déjà une partie du risque. Il ne remplace pas la séparation des rôles.
- `ex` : À Ternova, aucun acheteur n'a la saisie des factures. Le conflit reste dessiné sur le schéma : aucun chemin ne le traverse.
- `dp` : Demander le rapport des conflits de séparation des tâches, par utilisateur, à la fin de l'attribution des rôles. Zéro conflit non couvert.

### Avant / après la revue (`bascule`)

- `libelleAvant` : Conception initiale
- `libelleApres` : Après la revue des rôles
- `texteAvant` : La comptable fournisseurs a gardé les droits qu'elle avait dans l'ancien système : saisir les factures, modifier les fournisseurs, lancer les paiements. Un conflit grave.
- `texteApres` : Les trois droits sont répartis entre trois personnes. Le conflit existe toujours comme règle, mais plus personne ne le porte.

### Le calendrier du chantier (`calendrier`)

- `titre` : Le calendrier du chantier
- `intro` : Les autorisations ne sont pas une tâche de fin de projet. Elles commencent dès que les processus sont dessinés, et finissent après l'hypercare.

**Étape 1 · Concevoir (`id: concevoir`)**
- `n` : 1 · `t` : Concevoir les rôles · `phase` : Explore
- `quoi` : À partir des processus conçus en atelier, on liste les tâches de chaque métier, puis on les regroupe en rôles. On écrit les règles de séparation des tâches.
- `qui` : L'équipe des autorisations, les process owners, l'audit interne pour les règles.
- `livrable` : La matrice tâches-rôles et la liste des règles de **SoD**.
- `r` :
  - [On recopie les rôles de l'ancien système., Partir des tâches des nouveaux processus. Les anciens rôles servent seulement à vérifier qu'on n'oublie rien.]
- `ex` : Dans l'ECC de Ternova, 1 400 rôles accumulés en quinze ans. La conception en garde 180, construits à partir des tâches.
- `dp` : Faire chiffrer le chantier à part, avec son responsable. Le schéma 0 le dit : il est souvent sous-estimé.
- `lien` : « Voir l'interface utilisateur » → `schemas/ecc-s4hana.html`

**Étape 2 · Construire (`id: construire`)**
- `n` : 2 · `t` : Construire les rôles · `phase` : Realize
- `quoi` : On construit chaque rôle dans le système : ses applications, ses autorisations, son périmètre. Le périmètre suit la structure organisationnelle (société, division, entrepôt).
- `qui` : L'équipe des autorisations de l'intégrateur.
- `livrable` : Les rôles construits et transportés en test.
- `r` :
  - [La structure organisationnelle change pendant la construction : tous les périmètres sont à refaire., Figer la structure avant de construire les rôles.]
- `ex` : Le rôle « Réception entrepôt » est construit pour TN10. Quand Ternova ouvrira un second entrepôt, une copie sera faite pour son numéro d'entrepôt.
- `dp` : Les rôles dépendent de la structure : un changement de division ou d'entrepôt tardif se paie ici aussi.
- `lien` : « Voir la structure organisationnelle » → `schemas/donnees-organisation.html`

**Étape 3 · Tester avec les vrais rôles (`id: tester`)**
- `n` : 3 · `t` : Tester avec les vrais rôles · `phase` : Realize
- `quoi` : Les testeurs de la recette métier utilisent les rôles définitifs, pas un compte à droits complets. Le **Test de sécurité** vérifie chaque rôle et chaque conflit.
- `qui` : Les key users et les testeurs, l'équipe des autorisations.
- `livrable` : Le rapport du test de sécurité et le rapport des conflits.
- `r` :
  - [La recette se fait avec des comptes à droits complets : les défauts d'autorisation arrivent en production., Interdire les comptes à droits complets en **UAT**, sauf exception écrite.]
- `ex` : En UAT, un magasinier ne peut pas confirmer une tâche en zone petites pièces. Défaut trouvé en test, pas le lundi.
- `dp` : Demander avec quels comptes la recette est jouée. Si la réponse est « des comptes de test avec tout », les défauts d'autorisation sont devant vous.
- `lien` : « Voir les tests » → `schemas/demarrer-tests.html`

**Étape 4 · Attribuer (`id: attribuer`)**
- `n` : 4 · `t` : Attribuer les rôles · `phase` : Deploy
- `quoi` : On relie chaque utilisateur à ses rôles. Chaque manager valide la liste de son équipe. On contrôle les conflits par utilisateur.
- `qui` : Les managers, l'équipe des autorisations, les ressources humaines pour la liste des personnes.
- `livrable` : La liste utilisateurs-rôles validée, et le rapport des conflits par utilisateur.
- `r` :
  - [La liste des personnes est incomplète : intérimaires, remplaçants, nouveaux arrivants., Demander la liste aux managers, pas seulement aux ressources humaines. La figer à J-10 et la mettre à jour jusqu'à J-1.]
- `ex` : 900 utilisateurs attribués à J-10. Chaque utilisateur se connecte une fois avant la bascule pour vérifier son accès.
- `dp` : Faire de « chaque utilisateur s'est connecté » un critère du go / no-go.

**Étape 5 · Basculer (`id: basculer`)**
- `n` : 5 · `t` : Basculer · `phase` : Deploy
- `quoi` : Les comptes sont actifs dans le nouveau système. Les anciens accès sont retirés. Un **Accès d'urgence** est prêt, avec ses règles.
- `qui` : L'équipe des autorisations, la cellule de bascule.
- `livrable` : Les comptes actifs, les accès d'urgence prêts et tracés.
- `r` :
  - [On donne des droits complets « pour le week-end » et on oublie de les retirer., Utiliser l'accès d'urgence, tracé et limité dans le temps. Revue de toutes les utilisations à J+7.]
- `ex` : Ternova prépare deux accès d'urgence pour l'équipe EWM. Chaque utilisation est tracée et revue par l'audit interne.
- `dp` : Demander qui peut ouvrir un accès d'urgence, pour combien de temps, et qui relit les traces.
- `lien` : « Voir le cutover » → `schemas/demarrer-cutover.html`

**Étape 6 · Stabiliser (`id: stabiliser`)**
- `n` : 6 · `t` : Stabiliser · `phase` : Run
- `quoi` : En hypercare, on traite vite les tickets d'autorisation. Ensuite, on revoit les accès chaque année, et à chaque départ ou changement de poste.
- `qui` : L'équipe des autorisations, puis le support ; les managers pour les revues.
- `livrable` : Les tickets traités, la première revue des accès.
- `r` :
  - [Pour aller vite, on ajoute des droits au cas par cas : les conflits reviennent., Chaque ajout passe par le contrôle des conflits, même en hypercare.]
- `ex` : Semaine 1 d'hypercare : 15 % des tickets portent sur des autorisations, surtout des applications Fiori manquantes dans un rôle.
- `dp` : Suivre les tickets d'autorisation à part dans le tableau de bord d'hypercare. Une hausse signale un rôle mal conçu, pas un utilisateur maladroit.

### Le lundi matin (`lundi`)

- `titre` : Le lundi matin
- `intro` : Premier lundi après la bascule de l'entrepôt de Ternova (fictif). Les rôles ont été testés. Le pic du lundi arrive quand même.
- `etapes` :
  1. `heure: 6 h 00` · `statut: ok` · Les 45 magasiniers permanents se connectent sur leurs terminaux. Tous ont fait leur essai de connexion avant la bascule.
  2. `heure: 6 h 05` · `statut: ko` · Les 12 intérimaires du pic du lundi n'ont pas de compte. Ils n'étaient pas dans la liste des ressources humaines, arrêtée un mois plus tôt.
  3. `heure: 6 h 10` · `statut: ko` · Un chef d'équipe propose de leur prêter son code. Le responsable de l'entrepôt refuse : chaque geste doit être tracé au nom de celui qui le fait.
  4. `heure: 6 h 50` · `statut: ok` · La procédure d'urgence crée les 12 comptes, avec le rôle standard « Réception entrepôt TN10 ». Les intérimaires commencent à 7 h.
  5. `heure: 9 h 30` · `statut: ok` · Le chef d'équipe valide un écart d'inventaire de 400 € : sous son plafond. Un écart de 1 500 € part au contrôle de gestion, comme prévu.
- `conclusion` : Une heure perdue sur la réception, sans conséquence client grâce au stock tampon. La cause n'est pas technique : la liste des utilisateurs ne contenait pas les intérimaires.
- `dp` : La liste des utilisateurs vient des managers, pas seulement des ressources humaines. Et une procédure de création de compte en urgence, testée, fait partie du runbook.

### Les outils et leurs dates (`outils`)

- `titre` : Les outils et leurs dates
- items :
  - `grc` · **GRC** Access Control · `quoi` : L'outil de SAP qui contrôle les conflits de séparation des tâches, gère les demandes d'accès et les accès d'urgence. · `dates` : Version 12.0 : maintenance standard jusqu'à fin 2027, étendue jusqu'à fin 2030. Successeur annoncé par SAP : SAP GRC for SAP HANA. · `statut` : Dates d'après un blog SAP citant la note 3326989 (non publique) : à vérifier dans la note. Disponibilité du successeur : sources contradictoires, à vérifier.
  - `iag` · Gouvernance des accès dans le cloud · `quoi` : Le service cloud de SAP pour la gestion et le contrôle des accès (SAP Cloud Identity Access Governance). · `dates` : — · `statut` : Cité par des sources secondaires comme l'équivalent cloud d'Access Control : périmètre à vérifier.
  - `idm` · Gestion des identités · `quoi` : L'outil qui crée les comptes et attribue les rôles à partir des données des ressources humaines. SAP Identity Management en est la version historique. · `dates` : SAP Identity Management : maintenance standard jusqu'à fin 2027, étendue jusqu'à fin 2030. SAP oriente ses clients vers Microsoft Entra ID et ses services cloud d'identité. · `statut` : Dates concordantes dans plusieurs sources (blog SAP de février 2024 cité par Microsoft et par des cabinets) ; à vérifier sur support.sap.com.
  - `fiori` · Espaces et pages Fiori · `quoi` : La façon de ranger les applications d'un rôle dans la page d'accueil Fiori. · `dates` : Disponibles depuis S/4HANA 2020 sur site ; les anciens « groupes » sont dépréciés depuis S/4HANA 2021. · `statut` : Blogs SAP Community ; à vérifier pour la version cible.

---

## 2. Content in English

### Header

- `titre`: Authorizations and roles
- `sousTitre`: From the user to the screen
- `intro`: On go-live Monday morning, the warehouse operator is not authorized to confirm the receipt. It is a classic. Authorizations are often under-costed and started too late, because they depend on processes and organization. Follow each person's path to their screens, and spot the conflicts. Click a person, a role or a conflict.
- `exemple`: Running example: Ternova (fictitious), 900 users. Functions, roles and figures are fictitious.

### How it works (`chaine`)

- `titre`: How it works
- `cases`:
  - `utilisateur` · User · One person, one account. They receive one or more roles, never rights one by one.
  - `role` · Role · A job: "Warehouse receiving", "Purchasing". It bundles what that job needs, and nothing more.
  - `applications` · Apps · What the person sees: their **Fiori** apps, arranged on their home page, and the **SAP GUI** transactions they keep. SAP delivers role templates per job, to copy and adapt (**Business Roles / Business Catalogs**).
  - `autorisations` · Authorizations · What the person can do, and where: create or only display, in which company code, which plant, which warehouse.
- `dp`: A role is designed from the business's tasks, not from the old system's transactions. Otherwise you copy rights piled up over fifteen years.

### People (`personnes`)

**Person 1 · Receiving operator (`id: magasinier`)**
- `nom`: Receiving operator
- `perimetre`: Central warehouse, warehouse number TN10
- `travail`: Unloads trucks, scans pallets, confirms putaway on the device.
- `roles`: rReception · `rolesAvant`: rReception
- `piege`: They work on an **RF device**, not a PC: the role must cover the RF screens, and only those.
- `ex`: 45 operators at Ternova, plus 12 temporary staff at peak times.
- `dp`: Have temporary staff and stand-ins listed with permanent staff. They are the ones without an account on Monday.

**Person 2 · Warehouse team leader (`id: chef`)**
- `nom`: Warehouse team leader
- `perimetre`: Warehouse number TN10
- `travail`: Organizes waves, reassigns tasks, starts and approves stock counts.
- `roles`: rReception, rSupervision · `rolesAvant`: rReception, rSupervision
- `piege`: They approve count differences: that right changes stock value. It needs a ceiling.
- `ex`: Ternova sets a fictitious ceiling of €1,000 per difference. Above it, controlling approves.
- `dp`: Ask which rights touch stock value or payments, and who holds them. Those are the rights the audit will look at.

**Person 3 · Buyer (`id: acheteur`)**
- `nom`: Buyer
- `perimetre`: Purchasing organization TA01, plants TN10 and TN20
- `travail`: Places orders with suppliers, follows lead times, negotiates prices.
- `roles`: rAchats · `rolesAvant`: rAchats
- `piege`: In the old system, they also posted goods receipts "to help out". Ordering and receiving means being able to declare received what you ordered yourself.
- `ex`: Ternova removes receiving from buyers. Help-outs go through the warehouse team leader.
- `dp`: Every "help-out" in the old system is a right to justify. Have them listed during design.

**Person 4 · Accounts payable clerk (`id: comptable`)**
- `nom`: Accounts payable clerk
- `perimetre`: Company code TN01
- `travail`: Enters and matches supplier invoices.
- `roles`: rCompta · `rolesAvant`: rCompta, rDonnees, rPaiement
- `piege`: In the initial design, they could also change a supplier's bank details and run payments. It is the most serious conflict in the diagram.
- `ex`: In Ternova's ECC, three clerks had all three rights, out of habit. The role review separates them.
- `dp`: Require the conflict review before roles are built, not after. Fixing a role already tested costs a second test.

**Person 5 · Master data administrator (`id: donnees`)**
- `nom`: Master data administrator
- `perimetre`: The whole group (client)
- `travail`: Creates and changes material masters and **Business Partner**s, at the business's request.
- `roles`: rDonnees · `rolesAvant`: rDonnees
- `piege`: They have a very wide right (the whole group), but no ordering or payment right. That is intended.
- `ex`: Two administrators at Ternova. Any bank detail change needs approval from a second person.
- `dp`: A wide right on master data is not a problem if it is separated from purchasing and payments. Check that separation.

### Roles (`roles`)

**Role 1 · Warehouse receiving (`id: rReception`)**
- `nom`: Warehouse receiving TN10
- `contenu`: RF screens for receiving, putaway and moves. Goods receipt against a delivery.
- `perimetre`: Warehouse number TN10, all zones.
- `concoit`: The EWM consultant, with the warehouse key user.
- `valide`: The warehouse manager.
- `droits`: dTaches, dEM
- `dp`: The most used role, by the people least familiar with the system. Test it on the floor, with real operators.

**Role 2 · Warehouse supervision (`id: rSupervision`)**
- `nom`: Warehouse supervision TN10
- `contenu`: Monitoring of waves and tasks, reassignment, stock counts and approval of differences under a ceiling.
- `perimetre`: Warehouse number TN10.
- `concoit`: The EWM consultant, with the warehouse key user.
- `valide`: The warehouse manager and controlling (for the ceiling).
- `droits`: dTaches, dInventaire
- `dp`: Have finance approve the ceiling for differences, not just logistics.

**Role 3 · Purchasing (`id: rAchats`)**
- `nom`: Purchasing TA01
- `contenu`: Apps for ordering, order follow-up and purchasing info records.
- `perimetre`: Purchasing organization TA01, plants TN10 and TN20.
- `concoit`: The purchasing consultant, with the purchasing key user.
- `valide`: The purchasing director.
- `droits`: dCommande
- `dp`: Check that the role contains neither receiving nor invoicing.

**Role 4 · Accounts payable (`id: rCompta`)**
- `nom`: Accounts payable TN01
- `contenu`: Entering and matching invoices, displaying suppliers.
- `perimetre`: Company code TN01.
- `concoit`: The finance consultant, with the accounting key user.
- `valide`: The CFO.
- `droits`: dFacture
- `dp`: Display a supplier, yes; change their bank details, no.

**Role 5 · Payment run (`id: rPaiement`)**
- `nom`: Payment run TN01
- `contenu`: Proposing and running payments, sending the file to the bank.
- `perimetre`: Company code TN01.
- `concoit`: The finance consultant, with treasury.
- `valide`: The CFO.
- `droits`: dPaiement
- `dp`: A sensitive role: few holders, named, reviewed every year.

**Role 6 · Partner and material maintenance (`id: rDonnees`)**
- `nom`: Master data maintenance
- `contenu`: Creating and changing Business Partners (bank details included) and material masters.
- `perimetre`: The whole group.
- `concoit`: The master data team, with the consultants.
- `valide`: The data owners.
- `droits`: dBP
- `dp`: The role that affects everyone. Require dual approval for sensitive fields, such as bank details.

### Rights (`droits`)

| `id` | `nom` | `quoi` | `perimetre` | `sensible` |
|---|---|---|---|---|
| `dTaches` | Confirm warehouse tasks | Confirm a putaway, a pick, a move on the device. | Warehouse number TN10 | false |
| `dEM` | Post a goods receipt | Declare goods received: stock and supplier liability go up. | Plant TN10 | true |
| `dInventaire` | Approve a count difference | Correct stock after a count: stock value changes. | Warehouse number TN10, under a ceiling | true |
| `dCommande` | Create a purchase order | Commit the company to a supplier. | Purchasing organization TA01 | true |
| `dFacture` | Enter a supplier invoice | Record what the company must pay. | Company code TN01 | true |
| `dPaiement` | Run payments | Send the money to the bank. | Company code TN01 | true |
| `dBP` | Change a Business Partner | Create a supplier or customer, change their bank details. | The whole group | true |
| `dPrix` | Display prices and stock value | Display purchase prices and stock value. | Company code TN01 | false |

Note: `dPrix` is linked to no role in the corrected design. In the initial design it sat in the warehouse roles; the security test removed it (see `demarrer-tests.md`, step 7). The developer may show it dimmed.

### Conflicts (`conflits`)

**Conflict 1 · Change a supplier and pay it (`id: bpPaiement`)**
- `entre`: dBP, dPaiement
- `titre`: Change a supplier and pay it
- `risque`: One person changes a supplier's bank details, then runs the payment. The money goes to their account. It is the best-known fraud pattern.
- `regle`: Nobody holds both "change a Business Partner" and "run payments".
- `controle`: If combining them cannot be avoided (small team), a **Mitigating control**: a second person approves every bank detail change, and a report of changes is reviewed before each payment run.
- `ex`: In the initial design, the accounts payable clerk had both rights. After the review, bank details move to master data maintenance, with dual approval; payments to treasury.
- `dp`: This is the first conflict an auditor will look for. Require it to be at zero, or covered by a written mitigating control, before the go / no-go.

**Conflict 2 · Order and enter the invoice (`id: commandeFacture`)**
- `entre`: dCommande, dFacture
- `titre`: Order and enter the invoice
- `risque`: One person orders from a supplier and records its invoice. They can get a fictitious order paid, or an inflated price.
- `regle`: Nobody holds both "create a purchase order" and "enter a supplier invoice" in the same company code.
- `controle`: Three-way matching (order, receipt, invoice) already blocks part of the risk. It does not replace separating the roles.
- `ex`: At Ternova, no buyer can enter invoices. The conflict stays drawn on the diagram: no path crosses it.
- `dp`: Ask for the segregation-of-duties conflict report, per user, at the end of role assignment. Zero uncovered conflicts.

### Before / after the review (`bascule`)

- `libelleAvant`: Initial design
- `libelleApres`: After the role review
- `texteAvant`: The accounts payable clerk kept the rights she had in the old system: enter invoices, change suppliers, run payments. A serious conflict.
- `texteApres`: The three rights are split between three people. The conflict still exists as a rule, but nobody carries it any more.

### The workstream calendar (`calendrier`)

- `titre`: The workstream calendar
- `intro`: Authorizations are not an end-of-project task. They start as soon as processes are drawn, and finish after hypercare.

**Step 1 · Design (`id: concevoir`)**
- `n`: 1 · `t`: Design the roles · `phase`: Explore
- `quoi`: From the processes designed in workshops, each job's tasks are listed, then grouped into roles. Segregation-of-duties rules are written.
- `qui`: The authorizations team, the process owners, internal audit for the rules.
- `livrable`: The task-role matrix and the list of **SoD** rules.
- `r`:
  - [The old system's roles are copied., Start from the tasks of the new processes. Old roles are only used to check nothing is forgotten.]
- `ex`: In Ternova's ECC, 1,400 roles piled up over fifteen years. The design keeps 180, built from tasks.
- `dp`: Have the workstream costed separately, with its own owner. Diagram 0 says it: it is often underestimated.
- `lien`: "See the user interface" → `schemas/ecc-s4hana-en.html`

**Step 2 · Build (`id: construire`)**
- `n`: 2 · `t`: Build the roles · `phase`: Realize
- `quoi`: Each role is built in the system: its apps, its authorizations, its scope. The scope follows the organizational structure (company code, plant, warehouse).
- `qui`: The integrator's authorizations team.
- `livrable`: Roles built and transported to test.
- `r`:
  - [The organizational structure changes during build: every scope must be redone., Freeze the structure before building roles.]
- `ex`: The "Warehouse receiving" role is built for TN10. When Ternova opens a second warehouse, a copy will be made for its warehouse number.
- `dp`: Roles depend on the structure: a late change of plant or warehouse is paid for here too.
- `lien`: "See the organizational structure" → `schemas/donnees-organisation-en.html`

**Step 3 · Test with the real roles (`id: tester`)**
- `n`: 3 · `t`: Test with the real roles · `phase`: Realize
- `quoi`: Acceptance testers use the final roles, not an all-powerful account. The **Security test** checks each role and each conflict.
- `qui`: Key users and testers, the authorizations team.
- `livrable`: The security test report and the conflict report.
- `r`:
  - [Acceptance testing uses all-powerful accounts: authorization defects reach production., Forbid all-powerful accounts in **UAT**, except by written exception.]
- `ex`: In UAT, an operator cannot confirm a task in the small-parts zone. Defect found in testing, not on Monday.
- `dp`: Ask which accounts acceptance testing uses. If the answer is "test accounts with everything", authorization defects lie ahead.
- `lien`: "See testing" → `schemas/demarrer-tests-en.html`

**Step 4 · Assign (`id: attribuer`)**
- `n`: 4 · `t`: Assign the roles · `phase`: Deploy
- `quoi`: Each user is linked to their roles. Each manager approves their team's list. Conflicts are checked per user.
- `qui`: Managers, the authorizations team, HR for the list of people.
- `livrable`: The approved user-role list, and the conflict report per user.
- `r`:
  - [The list of people is incomplete: temporary staff, stand-ins, new joiners., Ask managers for the list, not just HR. Freeze it at D-10 and update it until D-1.]
- `ex`: 900 users assigned at D-10. Each user logs on once before cutover to check their access.
- `dp`: Make "every user has logged on" a go / no-go criterion.

**Step 5 · Cut over (`id: basculer`)**
- `n`: 5 · `t`: Cut over · `phase`: Deploy
- `quoi`: Accounts are active in the new system. Old access is removed. An **Emergency access** is ready, with its rules.
- `qui`: The authorizations team, the cutover room.
- `livrable`: Active accounts, emergency access ready and logged.
- `r`:
  - [Full rights are granted "for the weekend" and never removed., Use emergency access, logged and time-limited. Review every use at D+7.]
- `ex`: Ternova prepares two emergency accesses for the EWM team. Each use is logged and reviewed by internal audit.
- `dp`: Ask who can open an emergency access, for how long, and who reads the logs.
- `lien`: "See cutover" → `schemas/demarrer-cutover-en.html`

**Step 6 · Stabilize (`id: stabiliser`)**
- `n`: 6 · `t`: Stabilize · `phase`: Run
- `quoi`: In hypercare, authorization tickets are handled fast. Afterwards, access is reviewed every year, and at every leaver or job change.
- `qui`: The authorizations team, then support; managers for the reviews.
- `livrable`: Tickets handled, the first access review.
- `r`:
  - [To go fast, rights are added case by case: conflicts come back., Every addition goes through the conflict check, even in hypercare.]
- `ex`: Hypercare week 1: 15% of tickets concern authorizations, mostly Fiori apps missing from a role.
- `dp`: Track authorization tickets separately on the hypercare dashboard. A rise points to a badly designed role, not a clumsy user.

### Monday morning (`lundi`)

- `titre`: Monday morning
- `intro`: First Monday after the cutover of Ternova's warehouse (fictitious). The roles were tested. The Monday peak comes anyway.
- `etapes`:
  1. `heure: 6:00 am` · `statut: ok` · The 45 permanent operators log on to their devices. All did their logon trial before cutover.
  2. `heure: 6:05 am` · `statut: ko` · The 12 temporary staff for the Monday peak have no account. They were not on HR's list, closed a month earlier.
  3. `heure: 6:10 am` · `statut: ko` · A team leader offers to lend them his logon. The warehouse manager refuses: every move must be logged under the name of whoever makes it.
  4. `heure: 6:50 am` · `statut: ok` · The emergency procedure creates the 12 accounts, with the standard "Warehouse receiving TN10" role. The temporary staff start at 7 am.
  5. `heure: 9:30 am` · `statut: ok` · The team leader approves a €400 count difference: under his ceiling. A €1,500 difference goes to controlling, as planned.
- `conclusion`: One hour lost on receiving, with no customer impact thanks to the buffer stock. The cause is not technical: the user list did not include temporary staff.
- `dp`: The user list comes from managers, not just HR. And a tested emergency account-creation procedure is part of the runbook.

### Tools and their dates (`outils`)

- `titre`: Tools and their dates
- items:
  - `grc` · **GRC** Access Control · `quoi`: SAP's tool that checks segregation-of-duties conflicts, handles access requests and emergency access. · `dates`: Release 12.0: mainstream maintenance until end of 2027, extended until end of 2030. Successor announced by SAP: SAP GRC for SAP HANA. · `statut`: Dates from an SAP blog citing Note 3326989 (not public): to be checked in the note. Successor availability: conflicting sources, to be checked.
  - `iag` · Cloud access governance · `quoi`: SAP's cloud service for access management and control (SAP Cloud Identity Access Governance). · `dates`: — · `statut`: Cited by secondary sources as the cloud counterpart of Access Control: scope to be checked.
  - `idm` · Identity management · `quoi`: The tool that creates accounts and assigns roles from HR data. SAP Identity Management is the historical version. · `dates`: SAP Identity Management: mainstream maintenance until end of 2027, extended until end of 2030. SAP points customers to Microsoft Entra ID and its cloud identity services. · `statut`: Dates consistent across several sources (SAP blog of February 2024 cited by Microsoft and consultancies); to be checked on support.sap.com.
  - `fiori` · Fiori spaces and pages · `quoi`: How a role's apps are arranged on the Fiori home page. · `dates`: Available on premise since S/4HANA 2020; the old "groups" are deprecated since S/4HANA 2021. · `statut`: SAP Community blogs; to be checked for the target release.

---

## 3. Termes du glossaire

Vérifiés le 01/12/2026 dans `glossaire.json` et `glossaire.en.json`.

**Déjà présents, utilisés en gras (FR / EN) :** Fiori, SAP GUI, Business Roles / Business Catalogs, Terminal RF (RF device), Business Partner, Test de sécurité (Security test), UAT.

Remarque pour Walid : la définition actuelle de « Business Roles / Business Catalogs » parle du cloud public. Sur site et en cloud privé, SAP livre aussi des modèles de rôles métier et des catalogues Fiori (plus de 600 modèles selon un blog SAP). Une phrase de raccord est proposée : « Sur site et en cloud privé, SAP livre des modèles de rôles métier à copier et adapter ; en cloud public, les rôles se composent de catalogues livrés par SAP. »

**À créer :**

| Français | Anglais | Cat. | Définition FR | Définition EN | Pour le DP (FR) | Pour le DP (EN) |
|---|---|---|---|---|---|---|
| Habilitation | Authorization | tech | Ce qu'un utilisateur a le droit de faire dans le système, et sur quel périmètre (société, division, entrepôt). Elle passe par des rôles. | What a user is allowed to do in the system, and on what scope (company code, plant, warehouse). It is granted through roles. | Un chantier à chiffrer à part, lancé dès Explore. | A workstream to cost separately, started in Explore. |
| Rôle | Role | tech | Ensemble des applications et des habilitations dont un métier a besoin. Un utilisateur reçoit un ou plusieurs rôles. | The set of apps and authorizations a job needs. A user receives one or more roles. | Concevoir les rôles à partir des tâches, pas à partir des anciennes transactions. | Design roles from tasks, not from old transactions. |
| SoD | SoD (Segregation of duties) | tech | Séparation des tâches : une même personne ne doit pas pouvoir faire seule deux actions qui, ensemble, permettent une fraude ou une erreur grave (modifier un fournisseur et le payer). | Segregation of duties: one person must not be able to perform alone two actions that together allow fraud or a serious error (change a supplier and pay it). | Exiger zéro conflit non couvert avant le go / no-go. | Require zero uncovered conflicts before the go / no-go. |
| GRC | GRC (Governance, Risk and Compliance) | tech | Gouvernance, risques et conformité. Chez SAP, la famille d'outils qui contrôle notamment les accès et les conflits de séparation des tâches (Access Control). | Governance, risk and compliance. At SAP, the family of tools that checks, among other things, access and segregation-of-duties conflicts (Access Control). | Vérifier la date de fin de maintenance de la version en place. | Check the end-of-maintenance date of the release in use. |
| Contrôle compensatoire | Mitigating control | tech | Contrôle mis en place quand un conflit de séparation des tâches ne peut pas être évité : double validation, rapport revu. | A control put in place when a segregation-of-duties conflict cannot be avoided: dual approval, reviewed report. | Il doit être écrit, avec un responsable et une fréquence. | It must be written down, with an owner and a frequency. |
| Accès d'urgence | Emergency access | tech | Accès temporaire à des droits élevés, pour un incident, tracé et revu après coup. | Temporary access to elevated rights, for an incident, logged and reviewed afterwards. | Fixer qui l'ouvre, pour combien de temps, et qui relit les traces. | Decide who opens it, for how long, and who reads the logs. |

---

## 4. Points à vérifier

| Point | Statut |
|---|---|
| SAP Access Control 12.0 : maintenance standard jusqu'à fin 2027, étendue jusqu'à fin 2030 | Blog SAP « GRC Tuesdays » citant la note 3326989 (résumé ; page en accès refusé à la lecture directe le 01/12/2026) et IBsolution. À vérifier dans la note |
| Successeur « SAP GRC for SAP HANA » et sa disponibilité | Nom concordant (blog SAP, SAPinsider, erp.today). Disponibilité : sources contradictoires (T1 à T4 2026). Ne pas citer de date |
| SAP Cloud Identity Access Governance comme équivalent cloud d'Access Control | Source secondaire (IBsolution) : à vérifier sur sap.com |
| SAP Identity Management : fin 2027, étendue fin 2030, orientation vers Microsoft Entra ID | Plusieurs sources concordantes, dont un article Microsoft renvoyant au blog SAP de février 2024 (blog SAP non lisible directement le 01/12/2026). À vérifier sur support.sap.com |
| Modèles de rôles métier livrés par SAP sur site et en cloud privé (plus de 600) | Blog SAP Community « Understanding SAP Business Roles », non daté précisément dans le résumé ; nombre non cité dans les textes |
| Espaces et pages Fiori depuis S/4HANA 2020 ; groupes dépréciés depuis 2021 | Blogs SAP Community ; à vérifier pour la version cible |
| Nombre de rôles, plafond d'écart, chiffres d'utilisateurs et de tickets | Exemples fictifs |

---

## 5. Sources

Lues le 01/12/2026.

- Blog SAP Community, « GRC Tuesdays: Announcing SAP's plans for a next generation governance, risk and compliance… » : https://community.sap.com/t5/financial-management-blog-posts-by-sap/grc-tuesdays-announcing-sap-s-plans-for-a-next-generation-governance-risk/ba-p/13570506 (résumé de recherche)
- IBsolution, « Maintenance for SAP Access Control expires in 2027 » : https://www.ibsolution.com/academy/blog_en/cyber-security/sap-identity-and-access-management/maintenance-for-sap-access-control-expires-in-2027-what-comes-next
- Blog SAP Community, « Preparing for SAP Identity Management's end of maintenance in 2027 » : https://blogs.sap.com/t5/technology-blogs-by-sap/preparing-for-sap-identity-management-s-end-of-maintenance-in-2027/ba-p/13596101 (résumé de recherche)
- Microsoft Tech Community, « Microsoft and SAP collaborate to modernize identity for SAP customers » : https://techcommunity.microsoft.com/blog/microsoft-security-blog/microsoft-and-sap-collaborate-to-modernize-identity-for-sap-customers/4056600
- KPMG Suisse, « The end of SAP Identity Management, what now? » : https://kpmg.com/ch/en/blogs/home/posts/2024/03/the-end-of-sap-identity-management-what-now.html
- Blog SAP Community, « SAP Fiori for SAP S/4HANA – Understanding SAP Business Roles » : https://blogs.sap.com/2020/07/08/sap-fiori-for-sap-s-4hana-understanding-sap-business-roles/
- Blog SAP Community, « How to migrate from groups to spaces and pages » : https://blogs.sap.com/2022/04/28/sap-fiori-for-sap-s-4hana-how-to-migrate-from-groups-to-spaces-and-pages/
- SAP Learning, « Exploring the authorization concept for SAP Fiori on SAP S/4HANA » : https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-fiori-on-sap-s-4hana/creating-business-roles-for-sap-fiori-content
- Portail : `contenus/ecc-vs-s4hana.md` (rangée 3, chantier des rôles), `frises/brownfield.json` (Ternova, 900 utilisateurs, incidents d'habilitations Fiori en hypercare), `contenus/manques-portail.md` (sujet 9, section 5), `contenus/donnees-organisation.md` (codes).
