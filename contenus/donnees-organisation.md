# La structure organisationnelle : la charpente du système

Dossier de contenu de l'expert SAP, 01/12/2026. Lot « Données », sujet 1 de `contenus/manques-portail.md`, décision de Walid du 01/12/2026. Page d'entrée du lot : `contenus/donnees-familles.md`.

Exemple fil rouge : **Ternova** (fictif), distributeur de pièces, en ECC depuis 2009, converti en S/4HANA (scénario brownfield), puis passé à EWM embarqué. La vanne de carburant : 1 240 vannes à 500 € reçues, 12 vendues à 900 €. Tous les codes, noms de sites et chiffres sont fictifs. Mêmes codes que les deux autres dossiers du lot.

---

## 0. Forme et champs pour le développeur

### Ce que montre le schéma

Un schéma emboîté (« poupées russes »). Le mandant entoure tout. Dedans, la société. Dedans, les divisions. Dans chaque division, ses magasins. Autour de la division, les niveaux qui ne s'emboîtent pas simplement : organisation d'achats, organisation commerciale (avec canal et secteur), point d'expédition, numéro d'entrepôt. Des traits relient ces niveaux aux divisions ; chaque trait porte sa cardinalité (« 1 », « n », « 0 ou 1 »).

Deux vues commutables, par un bouton en haut :

- **Logistique** : mandant, société, division, magasin, organisation d'achats, organisation commerciale, canal, secteur, point d'expédition, numéro d'entrepôt.
- **Finance** : mandant, société, domaine de valorisation, division, centre de profit, centre de coûts.

Les niveaux communs (mandant, société, division) restent à la même place dans les deux vues : le lecteur voit que logistique et finance regardent la même charpente.

Un bouton « Exemple Ternova » remplit chaque boîte avec le code et le nom fictifs de Ternova (champ `exemple.code`). Le repère de la vanne (ambre `--jalon`) se pose sur la division TN10 et le magasin 0001.

Sous le schéma, deux blocs : « Ce qui se change, ce qui ne se change pas » (`changer`) et « Dans un roll-out » (`rollout`).

Version téléphone : une liste à déplier, dans l'ordre du champ `ordre` de chaque niveau ; les liens deviennent une ligne « Relié à : … » dans chaque niveau.

### Éléments cliquables

| Élément | Au clic |
|---|---|
| Chaque niveau (14) | Popup : `definition`, `vraieVie`, `cardinalite`, `conditionne` (quatre lignes : autorisations, reporting, écritures, roll-out), `quiDecide`, bloc « ECC → S/4HANA » (`ecc`, `s4`, `impact`), `exemple`, puis « Pour le DP » (`dp`). |
| Chaque trait (liens) | Petite popup : `cardinalite` et `texte`. |
| Bouton « Exemple Ternova » | Affiche les codes fictifs dans les boîtes. |
| Bloc « Ce qui se change » | Quatre cartes dépliables. |

Précédent / Suivant suit l'ordre `ordre` de la vue active. Le niveau d'impact reprend les valeurs du schéma 1 (`faible`, `moyen`, `fort`, avec `de` facultatif pour une fourchette).

### Champs JSON proposés

```
entete    : { titre, sousTitre, intro, exemple, vues: { logistique, finance } }
niveaux[] : { id, ordre, nom, nomSap, vues[], parent, definition, vraieVie,
              cardinalite, conditionne: { autorisations, reporting, ecritures, rollout },
              quiDecide, ecc, s4, impact, de, precision, lien, dp,
              exemple: { code, texte } }
liens[]   : { de, vers, cardinalite, texte }
changer[] : { id, titre, difficulte, texte, dp }
s4Intro   : texte d'introduction du bloc « Ce qui change en S/4HANA »
rollout   : { titre, impose[], ajoute[], dp, exemple: { titre, texte } }
```

- `s4Intro` et `rollout.exemple` : ajoutés le 01/12/2026 à la demande de US-072 (maquette validée le 01/12/2026, cadres « Texte à fournir »).

- `vues` : `["logistique"]`, `["finance"]` ou les deux.
- `parent` : id du niveau qui l'entoure dans le dessin (vide pour le mandant).
- `nomSap` : nom anglais du niveau dans SAP. Utile en français : les ateliers mélangent souvent les deux langues.
- `lien` facultatif : `{ libelle, href }`.
- Le gras `**terme**` n'est utilisé que pour des termes du glossaire ou listés en section 3.

---

## 1. Contenu en français

### En-tête

- `titre` : La structure organisationnelle
- `sousTitre` : La charpente sur laquelle tout repose
- `intro` : Société, division, magasin, entrepôt : ces mots reviennent dans chaque atelier. Ils désignent la charpente de l'entreprise dans SAP. Chaque fiche et chaque document s'y rattache. Elle se décide en Explore et coûte très cher à changer après le démarrage. Elle conditionne les droits des utilisateurs, le reporting, les écritures et les roll-out. Cliquez sur un niveau pour voir ce qu'il représente et ce qu'il change pour le programme.
- `exemple` : Exemple fil rouge : Ternova (fictif), distributeur de pièces. Codes fictifs.
- `vues.logistique` : Vue logistique
- `vues.finance` : Vue finance

### Niveau 1 · Mandant (`id: mandant`, `ordre: 1`, `vues: logistique, finance`, `parent: —`)

- `nom` : Mandant
- `nomSap` : Client
- `definition` : Le niveau le plus haut. Un compartiment étanche d'un système SAP : ses données, et la plupart de son paramétrage, ne se voient pas depuis un autre mandant.
- `vraieVie` : Le groupe entier, ou une copie de travail (formation, test).
- `cardinalite` : Un système contient plusieurs mandants. Un mandant contient toutes les sociétés qui travaillent ensemble. En production, il y a en général un seul mandant productif.
- `conditionne` :
  - Autorisations : un utilisateur se connecte à un mandant, pas à un autre.
  - Reporting : pas de reporting d'un mandant à l'autre.
  - Écritures : aucune directement.
  - Roll-out : un nouveau site entre dans le mandant existant.
- `quiDecide` : L'architecte technique et l'équipe Basis, en cadrage.
- `ecc` : Même principe.
- `s4` : Même principe. En brownfield, la conversion porte sur le système entier, avec ses mandants.
- `impact` : faible
- `dp` : Rarement un sujet de comité. Une question à poser quand même : quel mandant sert à la recette, et qui le tient propre ? Un mandant de recette pollué par d'anciens tests fausse les résultats.
- `exemple.code` : 100
- `exemple.texte` : Ternova travaille dans un seul mandant de production, le 100. Les systèmes de test ont leurs propres mandants.

### Niveau 2 · Société (`id: societe`, `ordre: 2`, `vues: logistique, finance`, `parent: mandant`)

- `nom` : Société
- `nomSap` : Company code
- `definition` : Une entité juridique qui publie ses propres comptes : bilan, compte de résultat, déclarations fiscales. C'est le niveau de la comptabilité générale.
- `vraieVie` : Une filiale, avec son immatriculation.
- `cardinalite` : Une société appartient à un mandant. Elle a une ou plusieurs divisions ; une division n'appartient qu'à une société. Un plan comptable peut servir plusieurs sociétés.
- `conditionne` :
  - Autorisations : droits comptables par société.
  - Reporting : comptes légaux, consolidation du groupe.
  - Écritures : toute écriture porte une société.
  - Roll-out : une nouvelle entité juridique, c'est une nouvelle société, avec sa fiscalité locale.
- `quiDecide` : La direction financière, avec le juridique et la fiscalité.
- `ecc` : Les écritures de la comptabilité générale (FI) et du contrôle de gestion (CO) vivent dans des tables séparées, qu'il faut réconcilier.
- `s4` : La société ne change pas. Ses écritures FI et CO vont ensemble dans le **Universal Journal**. Le schéma « Disparaît, remplacé, obligatoire » détaille ce changement.
- `impact` : faible (le niveau) ; la comptabilité qui s'y rattache change davantage.
- `lien` : « Voir ce qui change en finance » → `schemas/ecc-changements.html`
- `dp` : Dès que deux sociétés s'échangent de la marchandise, il y a de l'intersociété : factures internes, prix de cession, écritures des deux côtés. Demander en cadrage combien de flux traversent deux sociétés. Chacun est un scénario de test à part.
- `exemple.code` : TN01
- `exemple.texte` : Ternova France (TN01). Une filiale fictive, Ternova Benelux (TN02), forme une seconde société dans le même mandant.

### Niveau 3 · Domaine de valorisation (`id: valorisation`, `ordre: 3`, `vues: finance`, `parent: societe`)

- `nom` : Domaine de valorisation
- `nomSap` : Valuation area
- `definition` : Le niveau où SAP donne une valeur au stock : un prix par article et par domaine. Le domaine est soit la division (choix le plus courant), soit la société entière.
- `vraieVie` : Le périmètre où une vanne a un seul prix de stock.
- `cardinalite` : Valorisation par division : un domaine par division. Valorisation par société : un domaine pour toutes les divisions de la société. Le choix vaut pour tout le mandant et se fait avant de créer les articles.
- `conditionne` :
  - Autorisations : peu concernées.
  - Reporting : valeur du stock par domaine.
  - Écritures : le compte de stock et le prix se déterminent par domaine.
  - Roll-out : une nouvelle division crée un nouveau domaine, à activer avant tout mouvement.
- `quiDecide` : Le contrôle de gestion.
- `ecc` : Le **Material Ledger** est optionnel.
- `s4` : Le Material Ledger est obligatoire. Chaque nouveau domaine doit l'avoir actif avant le premier mouvement. Certaines applications Fiori de la fiche produit ne gèrent pas la valorisation au niveau de la société (article SAP 3405799, aperçu public) : à vérifier pour la version cible.
- `impact` : moyen
- `dp` : Ce choix est presque irréversible. Si l'ECC valorise au niveau de la société, le sujet doit sortir en cadrage, pas en Realize. Ne pas oublier, à chaque nouvelle division, l'activation du Material Ledger : c'est une ligne de la check-list de bascule.
- `exemple.code` : TN10
- `exemple.texte` : Ternova valorise par division. La vanne vaut 500 € dans TN10. Elle peut avoir un autre prix dans TN20.

### Niveau 4 · Division (`id: division`, `ordre: 4`, `vues: logistique, finance`, `parent: societe`)

- `nom` : Division
- `nomSap` : Plant
- `definition` : Un site physique ou une unité logistique : usine, entrepôt, agence. C'est le niveau central de la logistique : stock, planification, achats, production.
- `vraieVie` : Un site, avec une adresse.
- `cardinalite` : Une division appartient à une seule société. Elle a un ou plusieurs magasins. Elle peut être servie par plusieurs organisations d'achats et avoir plusieurs points d'expédition. Elle peut livrer pour plusieurs organisations commerciales.
- `conditionne` :
  - Autorisations : le niveau le plus utilisé. Un magasinier n'a de droits que sur sa division.
  - Reporting : stock, rotation et taux de service par site.
  - Écritures : la division donne la société, et souvent le domaine de valorisation.
  - Roll-out : un nouveau site, c'est d'abord une nouvelle division.
- `quiDecide` : La direction logistique et la finance, en **Design authority**.
- `ecc` : Même niveau.
- `s4` : Même niveau. Le Material Ledger s'active pour chaque nouvelle division. Avec EWM, chaque division est aussi représentée par un **Business Partner** : à vérifier dans la documentation EWM de la version cible.
- `impact` : faible
- `dp` : Une division par site réel, sauf raison forte. Deux sites dans une division : stock mélangé, droits impossibles à séparer. Un site coupé en deux divisions : transferts internes et écritures en plus, chaque jour. Faire trancher par la design authority, et noter la raison.
- `exemple.code` : TN10, TN20
- `exemple.texte` : TN10 Entrepôt central, où la vanne est stockée. TN20 Atelier kits, qui assemble les kits vanne. Les deux appartiennent à TN01.

### Niveau 5 · Magasin (`id: magasin`, `ordre: 5`, `vues: logistique`, `parent: division`)

- `nom` : Magasin
- `nomSap` : Storage location
- `definition` : Un lieu de stockage dans une division. Il sépare le stock pour la gestion des stocks : pièces, quarantaine, retours, stock chez un prestataire.
- `vraieVie` : Une zone, un bâtiment, ou un usage (la quarantaine).
- `cardinalite` : Un magasin appartient à une division ; son code n'est unique que dans sa division. Une division a un ou plusieurs magasins. Un couple division / magasin est géré au plus par un numéro d'entrepôt.
- `conditionne` :
  - Autorisations : possibles par magasin, rarement utilisées.
  - Reporting : stock par magasin.
  - Écritures : aucune propre. Un transfert entre deux magasins d'une même division ne change pas la valeur du stock (valorisation par division).
  - Roll-out : le core model donne la liste type des magasins ; le site la reprend.
- `quiDecide` : La logistique du site, dans le cadre du core model.
- `ecc` : La fiche article peut demander une planification séparée pour un magasin.
- `s4` : Même niveau. La planification séparée d'un magasin passe par les zones MRP (MRP areas) ; l'ancien réglage de la fiche article disparaît (simplification item « Storage location MRP »). Avec EWM, chaque magasin géré par l'entrepôt est relié à un statut de stock EWM, par des groupes de disponibilité.
- `impact` : moyen, de faible, `precision` : selon l'entrepôt et la planification
- `dp` : Un magasin de trop, c'est un transfert de trop chaque jour. Faire justifier chaque magasin par un usage métier. Avec EWM, faire valider la correspondance magasin / statut de stock par la qualité et l'entrepôt : c'est elle qui dit si une vanne est vendable.
- `exemple.code` : 0001, 0002
- `exemple.texte` : Dans TN10 : 0001 Pièces et 0002 Quarantaine. Avec EWM, la quarantaine correspond au stock bloqué de l'entrepôt.

### Niveau 6 · Organisation d'achats (`id: orgAchats`, `ordre: 6`, `vues: logistique`, `parent: societe`)

- `nom` : Organisation d'achats
- `nomSap` : Purchasing organization
- `definition` : L'unité qui négocie avec les fournisseurs : prix, conditions, contrats. Elle est responsable des achats vis-à-vis du fournisseur.
- `vraieVie` : Une direction des achats, centrale ou locale.
- `cardinalite` : Rattachée à une société, ou à aucune : elle peut alors acheter pour plusieurs sociétés. Elle achète pour une ou plusieurs divisions ; une division peut avoir plusieurs organisations d'achats.
- `conditionne` :
  - Autorisations : droits de commande et de signature.
  - Reporting : volume d'achat par fournisseur.
  - Écritures : indirectement, par la division de la commande.
  - Roll-out : le nouveau site réutilise souvent l'organisation centrale.
- `quiDecide` : La direction des achats.
- `ecc` : Les données d'achat du fournisseur sont dans la fiche fournisseur.
- `s4` : Même niveau. Le fournisseur est un Business Partner, avec ses données par organisation d'achats.
- `impact` : faible
- `dp` : Achats centralisés ou locaux : c'est une décision d'organisation, pas de paramétrage. La faire trancher par la direction des achats avant les ateliers. Chaque organisation en plus multiplie les données fournisseurs et les prix à migrer.
- `exemple.code` : TA01
- `exemple.texte` : TA01 Achats centraux achète pour TN10 et TN20. C'est elle qui a négocié les 500 € de la vanne.

### Niveau 7 · Organisation commerciale (`id: orgCommerciale`, `ordre: 7`, `vues: logistique`, `parent: societe`)

- `nom` : Organisation commerciale
- `nomSap` : Sales organization
- `definition` : L'unité qui vend. Elle porte les prix de vente, les conditions et la responsabilité envers le client.
- `vraieVie` : Une direction commerciale, souvent une par pays.
- `cardinalite` : Rattachée à une seule société ; une société peut en avoir plusieurs. Avec un canal et un secteur, elle forme le domaine commercial. Elle vend à partir d'une ou plusieurs divisions.
- `conditionne` :
  - Autorisations : droits par domaine commercial.
  - Reporting : chiffre d'affaires par organisation, canal et secteur.
  - Écritures : la facture part dans la société de l'organisation commerciale.
  - Roll-out : un nouveau pays, c'est souvent une nouvelle organisation commerciale.
- `quiDecide` : La direction commerciale, avec la finance.
- `ecc` : Le contrôle de crédit est fait dans SD, par domaine de contrôle de crédit.
- `s4` : L'organisation ne change pas. Le client est un Business Partner. Le contrôle de crédit passe à **SAP Credit Management** ; le segment de crédit y remplace le domaine de contrôle de crédit (à vérifier pour la version cible).
- `impact` : moyen, de faible, `precision` : faible pour le niveau, moyen pour le crédit
- `dp` : Chaque domaine commercial multiplie les fiches client et les prix à créer, migrer et tester. En limiter le nombre. Une organisation commerciale et une division de deux sociétés différentes, c'est de l'intersociété : le signaler.
- `exemple.code` : TV01
- `exemple.texte` : TV01 Ventes France vend les 12 vannes à 900 €, livrées depuis TN10.

### Niveau 8 · Canal de distribution (`id: canal`, `ordre: 8`, `vues: logistique`, `parent: orgCommerciale`)

- `nom` : Canal de distribution
- `nomSap` : Distribution channel
- `definition` : Le chemin par lequel le produit atteint le client : distributeurs, vente directe, en ligne.
- `vraieVie` : Une façon de vendre, avec ses prix et ses règles.
- `cardinalite` : Une organisation commerciale a un ou plusieurs canaux ; un canal peut servir plusieurs organisations.
- `conditionne` :
  - Autorisations : possibles par canal.
  - Reporting : ventes par canal.
  - Écritures : aucune propre.
  - Roll-out : le core model fixe la liste des canaux.
- `quiDecide` : La direction commerciale.
- `ecc` : Même niveau.
- `s4` : Même niveau.
- `impact` : faible
- `dp` : Un canal, c'est un jeu de données client et de prix de plus. Ne pas créer un canal pour un simple besoin de reporting : un champ d'analyse suffit souvent.
- `exemple.code` : 10, 20
- `exemple.texte` : 10 Distributeurs et 20 Vente en ligne. Les 12 vannes partent par le canal 10.

### Niveau 9 · Secteur d'activité (`id: secteur`, `ordre: 9`, `vues: logistique`, `parent: orgCommerciale`)

- `nom` : Secteur d'activité
- `nomSap` : Division
- `definition` : Une gamme de produits. Chaque article appartient à un secteur. Avec l'organisation commerciale et le canal, il forme le domaine commercial.
- `vraieVie` : Une ligne de produits suivie par une équipe commerciale.
- `cardinalite` : Une organisation commerciale a un ou plusieurs secteurs ; un secteur peut servir plusieurs organisations. Un article a un seul secteur.
- `conditionne` :
  - Autorisations : possibles par secteur.
  - Reporting : ventes par gamme.
  - Écritures : aucune propre.
  - Roll-out : le core model fixe la liste.
- `quiDecide` : La direction commerciale.
- `ecc` : Même niveau.
- `s4` : Aucun changement de structure connu de l'expert ; à confirmer dans la liste des simplification items de la version cible.
- `impact` : faible
- `dp` : Attention au piège de vocabulaire. En anglais, SAP appelle « Division » le secteur, et « Plant » la division. Dans un atelier bilingue, « division » ne veut pas dire la même chose pour tout le monde. Fixer les mots dans le glossaire du projet.
- `exemple.code` : 01
- `exemple.texte` : 01 Pièces carburant. La vanne appartient à ce secteur.

### Niveau 10 · Point d'expédition (`id: pointExpedition`, `ordre: 10`, `vues: logistique`, `parent: division`)

- `nom` : Point d'expédition
- `nomSap` : Shipping point
- `definition` : Le lieu d'où partent les livraisons : un quai, un groupe de portes. Toute livraison sortante en a un.
- `vraieVie` : Le quai de chargement.
- `cardinalite` : Une division peut avoir plusieurs points d'expédition ; un point d'expédition peut servir plusieurs divisions.
- `conditionne` :
  - Autorisations : possibles par point d'expédition.
  - Reporting : livraisons par quai.
  - Écritures : aucune.
  - Roll-out : un nouveau site a au moins un point d'expédition.
- `quiDecide` : La logistique du site.
- `ecc` : Même niveau.
- `s4` : Même niveau. Avec EWM, la livraison garde son point d'expédition dans l'ERP ; l'entrepôt organise le quai (portes, zones de préparation).
- `impact` : faible
- `dp` : Le point d'expédition porte des délais (préparation, chargement) qui calculent la date promise au client. Les faire valider par l'entrepôt réel, pas recopier d'ECC.
- `exemple.code` : TN1E
- `exemple.texte` : TN1E Quai expédition de l'entrepôt central. Les 12 vannes en partent.

### Niveau 11 · Numéro d'entrepôt (`id: entrepot`, `ordre: 11`, `vues: logistique`, `parent: division`)

- `nom` : Numéro d'entrepôt
- `nomSap` : Warehouse number
- `definition` : Un entrepôt géré emplacement par emplacement. Il se découpe en types de magasin, sections et emplacements (voir la page « Données de base »).
- `vraieVie` : Un bâtiment d'entrepôt, avec ses allées et ses quais.
- `cardinalite` : Un numéro d'entrepôt gère un ou plusieurs couples division / magasin, y compris de plusieurs divisions. Un couple division / magasin dépend au plus d'un numéro. Avec EWM, le numéro de l'ERP (3 caractères) est relié à un numéro EWM (4 caractères).
- `conditionne` :
  - Autorisations : tous les droits de l'entrepôt se donnent par numéro d'entrepôt.
  - Reporting : activité et productivité de l'entrepôt.
  - Écritures : aucune propre ; les écritures restent celles de l'entrée et de la sortie de marchandises.
  - Roll-out : un nouveau site avec entrepôt, c'est un nouveau numéro. Automates, terminaux et transporteurs parlent à ce numéro.
- `quiDecide` : La direction logistique et l'équipe entrepôt.
- `ecc` : **LE-WM** : un numéro d'entrepôt de 3 caractères, relié aux couples division / magasin.
- `s4` : Trois voies (schéma « L'entrepôt »). LE-WM en **Compatibility pack**, pour une durée limitée. **Stock Room Management** : même modèle que LE-WM. **EWM** : un numéro EWM relié au numéro de l'ERP ; les magasins sont reliés aux statuts de stock EWM.
- `impact` : fort, de faible, `precision` : selon l'entrepôt
- `lien` : « Voir le choix de l'entrepôt » → `schemas/ecc-entrepot.html`
- `dp` : En règle générale, un numéro par entrepôt physique. Le décider avec l'entrepôt avant le relevé des emplacements. Pièges : les écrans SAP en français peuvent afficher « numéro de magasin » pour ce niveau (à vérifier selon la version) ; et un magasin rattaché par erreur à l'entrepôt fait apparaître des étapes d'entrepôt inattendues dans la réception.
- `exemple.code` : TN10 (EWM)
- `exemple.texte` : Après la conversion, Ternova passe à EWM embarqué. Le numéro EWM TN10 gère les magasins 0001 et 0002 de la division TN10. Les 1 240 vannes y sont rangées.

### Niveau 12 · Centre de profit (`id: centreProfit`, `ordre: 12`, `vues: finance`, `parent: societe`)

- `nom` : Centre de profit
- `nomSap` : Profit center
- `definition` : Une partie de l'entreprise dont on mesure le résultat : une activité, une gamme, un site.
- `vraieVie` : Une ligne de métier qui a son propre compte de résultat interne.
- `cardinalite` : Rattaché à un périmètre analytique, qui peut couvrir plusieurs sociétés. La fiche article porte un centre de profit par division ; chaque mouvement de stock en hérite.
- `conditionne` :
  - Autorisations : possibles par centre de profit.
  - Reporting : résultat par activité.
  - Écritures : chaque ligne d'écriture porte un centre de profit.
  - Roll-out : le core model fixe la hiérarchie ; le site s'y range.
- `quiDecide` : Le contrôle de gestion.
- `ecc` : La comptabilité par centre de profit était souvent un livre à part, alimenté en parallèle.
- `s4` : Le centre de profit est un champ de chaque ligne du Universal Journal.
- `impact` : moyen
- `dp` : Une fiche article sans centre de profit, c'est un mouvement de stock mal attribué dans le reporting. Le contrôle de gestion doit valider ce champ dans la migration des articles, pas après.
- `exemple.code` : TP-CARB
- `exemple.texte` : TP-CARB Pièces carburant. La fiche de la vanne le porte dans TN10.

### Niveau 13 · Centre de coûts (`id: centreCouts`, `ordre: 13`, `vues: finance`, `parent: societe`)

- `nom` : Centre de coûts
- `nomSap` : Cost center
- `definition` : Un lieu où l'on dépense : un service, une équipe, un atelier. Il porte les charges qui ne vont pas dans un produit.
- `vraieVie` : Le budget d'un responsable : l'équipe de l'entrepôt, par exemple.
- `cardinalite` : Rattaché à une société et à un périmètre analytique. Relié à un centre de profit.
- `conditionne` :
  - Autorisations : le responsable voit ses charges.
  - Reporting : budget contre réel.
  - Écritures : charges de l'entrepôt (énergie, intérim), mises au rebut, écarts d'inventaire selon le paramétrage.
  - Roll-out : le site a ses propres centres de coûts.
- `quiDecide` : Le contrôle de gestion.
- `ecc` : Les natures comptables sont des objets à part du contrôle de gestion.
- `s4` : Les natures comptables deviennent des comptes généraux. Les écritures de coûts vont dans le Universal Journal.
- `impact` : moyen, de faible, `precision` : faible pour la logistique, moyen pour la finance
- `dp` : Pour le DP logistique, un cas compte : mises au rebut, écarts d'inventaire et consommations internes tombent sur un centre de coûts. Faire fixer lequel en atelier, avec la finance. Sinon, l'écart d'inventaire de la bascule atterrit n'importe où.
- `exemple.code` : TC-ENTR
- `exemple.texte` : TC-ENTR Entrepôt central. Les 2 vannes manquantes de l'inventaire y sont imputées (1 000 €, fictif).

### Niveau 14 · Périmètre analytique (`id: perimetre`, `ordre: 14`, `vues: finance`, `parent: mandant`)

- `nom` : Périmètre analytique
- `nomSap` : Controlling area
- `definition` : Le cadre du contrôle de gestion : il regroupe les centres de coûts et de profit d'une ou plusieurs sociétés.
- `vraieVie` : Le périmètre sur lequel le contrôle de gestion pilote.
- `cardinalite` : Un périmètre couvre une ou plusieurs sociétés ; une société n'appartient qu'à un périmètre.
- `conditionne` :
  - Autorisations : peu concernées.
  - Reporting : analyse des coûts et des résultats entre sociétés.
  - Écritures : les écritures de CO se font dans un périmètre.
  - Roll-out : une nouvelle société rejoint un périmètre existant ou en ouvre un.
- `quiDecide` : Le contrôle de gestion, avec la direction financière.
- `ecc` : Même niveau.
- `s4` : Même niveau. Les règles de devise et de rattachement à vérifier pour la version cible.
- `impact` : faible
- `dp` : Sujet de la finance. Le DP logistique doit juste savoir qu'il existe : il explique pourquoi deux sociétés peuvent partager les mêmes centres de profit.
- `exemple.code` : TNCO
- `exemple.texte` : TNCO couvre TN01 et TN02.

### Liens (`liens[]`)

| `de` | `vers` | `cardinalite` | `texte` |
|---|---|---|---|
| mandant | societe | 1 → n | Un mandant contient plusieurs sociétés. |
| societe | division | 1 → n | Une division appartient à une seule société. Une société a plusieurs divisions. |
| division | valorisation | 1 → 1 | Valorisation par division : un domaine par division. (Valorisation par société : un domaine pour toute la société.) |
| division | magasin | 1 → n | Un magasin appartient à une division. Son code n'est unique que dans sa division. |
| orgAchats | societe | 0 ou 1 | Sans société, l'organisation d'achats peut acheter pour plusieurs sociétés. |
| orgAchats | division | n ↔ n | Une organisation achète pour plusieurs divisions ; une division peut avoir plusieurs organisations. |
| orgCommerciale | societe | 1 exactement | Une organisation commerciale a une seule société. |
| orgCommerciale | canal, secteur | n ↔ n | Organisation + canal + secteur = domaine commercial. |
| orgCommerciale | division | n ↔ n | Une division peut livrer pour plusieurs couples organisation commerciale / canal. |
| pointExpedition | division | n ↔ n | Une division a plusieurs quais ; un quai peut servir plusieurs divisions. |
| entrepot | magasin | 1 → n | Un numéro d'entrepôt gère plusieurs couples division / magasin ; un couple dépend au plus d'un numéro. |
| centreCouts | societe | n → 1 | Un centre de coûts appartient à une société. |
| perimetre | societe | 1 → n | Un périmètre analytique couvre une ou plusieurs sociétés. |
| centreProfit | division | par article | La fiche article porte un centre de profit pour chaque division. |

### Ce qui se change, ce qui ne se change pas (`changer[]`)

1. `id: ajouter` · `titre` : Ajouter un niveau · `difficulte` : facile
   - `texte` : Nouvelle division, nouveau magasin, nouveau canal : du paramétrage, puis les fiches à étendre et les droits à donner. Quelques semaines.
   - `dp` : Le paramétrage est rapide. Le vrai travail est d'étendre les fiches article et partenaires, et de tester. Le chiffrer.
2. `id: renommer` · `titre` : Renommer · `difficulte` : facile pour le libellé, impossible pour le code
   - `texte` : Le libellé se change en quelques minutes. Le code reste : il est dans tous les documents.
   - `dp` : Choisir les codes avec soin dès le départ. Un code qui porte un nom de ville ou d'activité vieillit mal.
3. `id: fusionner` · `titre` : Fusionner ou découper · `difficulte` : projet
   - `texte` : Fusionner deux divisions, découper une société : il faut déplacer le stock, solder ou recréer les documents ouverts, traiter l'historique, refaire le reporting et les interfaces. Des outils et services spécialisés existent pour ces transformations.
   - `dp` : C'est un projet à part, avec budget, tests et bascule. Ne jamais le glisser « en plus » dans un lot de conversion.
4. `id: valorisation` · `titre` : Changer le niveau de valorisation · `difficulte` : très difficile
   - `texte` : Passer de la société à la division (ou l'inverse) touche le prix de tous les articles et toutes les écritures de stock.
   - `dp` : Le traiter comme une décision de cadrage, avec la direction financière. Pas en cours de route.

### Ce qui change en S/4HANA (`s4Intro`)

- `s4Intro` : La charpente reste la même dans ses grandes lignes : mêmes niveaux et, en brownfield, mêmes codes. Ce qui change, c'est ce qui s'y rattache : les écritures dans le **Universal Journal**, fournisseurs et clients en **Business Partner**, l'entrepôt avec **EWM**. Le seul niveau à fort impact est le numéro d'entrepôt ; son rattachement dans EWM reste « à vérifier » sur la version cible.

### Dans un roll-out (`rollout`)

- `titre` : Dans un roll-out
- `impose` :
  - Les règles de codage et de nommage des niveaux
  - La liste type des magasins et leurs usages
  - Les organisations communes (achats centraux, canaux, secteurs)
  - La hiérarchie des centres de profit
- `ajoute` :
  - Sa division, ses magasins, son point d'expédition
  - Son numéro d'entrepôt, s'il a un entrepôt géré
  - Sa société, si c'est une nouvelle entité juridique
  - Ses centres de coûts
- `dp` : Le site n'invente pas sa structure : il remplit le modèle. Toute demande de niveau hors modèle passe par la design authority du core model. Elle coûte au site, mais aussi aux sites suivants.
- `exemple.titre` : Exemple fil rouge · Nordval (fictif)
- `exemple.texte` : Nordval déploie son site de Porto en vague 2, sur le core model du site pilote de Lyon. Le site ajoute sa division NV20, deux magasins de la liste type (0001 Pièces, 0002 Quarantaine), son point d'expédition NV2E et le numéro d'entrepôt EWM PT01, qui gère ces deux magasins. Il réutilise la société Nordval Portugal (NV02), déjà ouverte pour la comptabilité, l'organisation d'achats centrale NA01 et l'organisation commerciale NS02 Ventes Portugal, pour laquelle NV20 livre. La vanne de carburant et les autres fiches article sont étendues à NV20, et le Material Ledger est activé pour cette division avant le premier mouvement. Tous les codes sont fictifs.

---

## 2. Content in English

### Header

- `titre`: The organizational structure
- `sousTitre`: The framework everything rests on
- `intro`: Company code, plant, storage location, warehouse: these words come up in every workshop. They name the company's framework in SAP. Every record and every document hangs on it. It is decided in Explore and is very costly to change after go-live. It drives user authorizations, reporting, postings and roll-outs. Click a unit to see what it stands for and what it changes for the programme.
- `exemple`: Running example: Ternova (fictitious), a parts distributor. Fictitious codes.
- `vues.logistique`: Logistics view
- `vues.finance`: Finance view

### Unit 1 · Client (`id: mandant`)

- `nom`: Client
- `nomSap`: Client (« mandant » in French)
- `definition`: The highest level. A sealed compartment of an SAP system: its data, and most of its configuration, cannot be seen from another client.
- `vraieVie`: The whole group, or a working copy (training, test).
- `cardinalite`: A system holds several clients. A client holds all the company codes that work together. In production there is usually a single productive client.
- `conditionne`:
  - Authorizations: a user logs on to one client, not another.
  - Reporting: no reporting across clients.
  - Postings: none directly.
  - Roll-out: a new site joins the existing client.
- `quiDecide`: The technical architect and the Basis team, during scoping.
- `ecc`: Same principle.
- `s4`: Same principle. In a brownfield, the conversion covers the whole system, with its clients.
- `impact`: low
- `dp`: Rarely a steering topic. One question is still worth asking: which client is used for acceptance testing, and who keeps it clean? An acceptance client polluted by old tests skews results.
- `exemple.code`: 100
- `exemple.texte`: Ternova works in a single production client, 100. Test systems have their own clients.

### Unit 2 · Company code (`id: societe`)

- `nom`: Company code
- `nomSap`: Company code (« société » in French)
- `definition`: A legal entity that publishes its own accounts: balance sheet, income statement, tax returns. It is the general ledger level.
- `vraieVie`: A subsidiary, with its registration number.
- `cardinalite`: A company code belongs to one client. It has one or more plants; a plant belongs to only one company code. A chart of accounts can serve several company codes.
- `conditionne`:
  - Authorizations: accounting rights per company code.
  - Reporting: statutory accounts, group consolidation.
  - Postings: every posting carries a company code.
  - Roll-out: a new legal entity means a new company code, with its local tax rules.
- `quiDecide`: Finance management, with legal and tax.
- `ecc`: Financial accounting (FI) and controlling (CO) postings live in separate tables that must be reconciled.
- `s4`: The company code does not change. Its FI and CO postings go together into the **Universal Journal**. The "Removed, replaced, mandatory" diagram details this change.
- `impact`: low (the unit); the accounting attached to it changes more.
- `lien`: "See what changes in finance" → `schemas/ecc-changements-en.html`
- `dp`: As soon as two company codes exchange goods, there is intercompany: internal invoices, transfer prices, postings on both sides. Ask during scoping how many flows cross two company codes. Each one is a separate test scenario.
- `exemple.code`: TN01
- `exemple.texte`: Ternova France (TN01). A fictitious subsidiary, Ternova Benelux (TN02), is a second company code in the same client.

### Unit 3 · Valuation area (`id: valorisation`)

- `nom`: Valuation area
- `nomSap`: Valuation area (« domaine de valorisation » in French)
- `definition`: The level where SAP values stock: one price per material and per area. The area is either the plant (the most common choice) or the whole company code.
- `vraieVie`: The scope within which a valve has a single stock price.
- `cardinalite`: Plant-level valuation: one area per plant. Company-code-level valuation: one area for all plants of the company code. The choice applies to the whole client and is made before materials are created.
- `conditionne`:
  - Authorizations: hardly affected.
  - Reporting: stock value per area.
  - Postings: the stock account and the price are determined per area.
  - Roll-out: a new plant creates a new area, to be activated before any movement.
- `quiDecide`: Controlling.
- `ecc`: The **Material Ledger** is optional.
- `s4`: The Material Ledger is mandatory. Each new area must have it active before the first movement. Some Fiori product master apps do not support company-code-level valuation (SAP article 3405799, public preview): to be checked for the target release.
- `impact`: medium
- `dp`: This choice is almost irreversible. If ECC values at company code level, the topic must come up during scoping, not in Realize. For each new plant, do not forget to activate the Material Ledger: it is a line in the cutover checklist.
- `exemple.code`: TN10
- `exemple.texte`: Ternova values per plant. The valve is worth €500 in TN10. It may have another price in TN20.

### Unit 4 · Plant (`id: division`)

- `nom`: Plant
- `nomSap`: Plant (« division » in French)
- `definition`: A physical site or a logistics unit: factory, warehouse, branch. It is the central logistics level: stock, planning, purchasing, production.
- `vraieVie`: A site, with an address.
- `cardinalite`: A plant belongs to only one company code. It has one or more storage locations. It can be served by several purchasing organizations and have several shipping points. It can deliver for several sales organizations.
- `conditionne`:
  - Authorizations: the most used level. A warehouse operator only has rights on their plant.
  - Reporting: stock, turnover and service level per site.
  - Postings: the plant gives the company code, and often the valuation area.
  - Roll-out: a new site is first of all a new plant.
- `quiDecide`: Logistics management and finance, in the **Design authority**.
- `ecc`: Same unit.
- `s4`: Same unit. The Material Ledger is activated for each new plant. With EWM, each plant is also represented by a **Business Partner**: to be checked in the EWM documentation for the target release.
- `impact`: low
- `dp`: One plant per real site, unless there is a strong reason. Two sites in one plant: mixed stock, rights that cannot be separated. One site split into two plants: extra internal transfers and postings every day. Have the design authority decide, and record why.
- `exemple.code`: TN10, TN20
- `exemple.texte`: TN10 Central warehouse, where the valve is stored. TN20 Kit workshop, which assembles valve kits. Both belong to TN01.

### Unit 5 · Storage location (`id: magasin`)

- `nom`: Storage location
- `nomSap`: Storage location (« magasin » in French)
- `definition`: A storage place within a plant. It separates stock for inventory management: parts, quarantine, returns, stock at a service provider.
- `vraieVie`: An area, a building, or a use (quarantine).
- `cardinalite`: A storage location belongs to one plant; its code is only unique within its plant. A plant has one or more storage locations. A plant / storage location pair is managed by at most one warehouse number.
- `conditionne`:
  - Authorizations: possible per storage location, rarely used.
  - Reporting: stock per storage location.
  - Postings: none of its own. A transfer between two storage locations of the same plant does not change stock value (plant-level valuation).
  - Roll-out: the core model gives the standard list of storage locations; the site uses it.
- `quiDecide`: Site logistics, within the core model.
- `ecc`: The material master can request separate planning for a storage location.
- `s4`: Same unit. Separate planning of a storage location goes through MRP areas; the old material master setting is gone (simplification item "Storage location MRP"). With EWM, each storage location managed by the warehouse is linked to an EWM stock status, through availability groups.
- `impact`: medium, from low, `precision`: depending on the warehouse and planning
- `dp`: One storage location too many means one transfer too many every day. Have each storage location justified by a business use. With EWM, have quality and the warehouse sign off the storage location / stock status mapping: it decides whether a valve can be sold.
- `exemple.code`: 0001, 0002
- `exemple.texte`: In TN10: 0001 Parts and 0002 Quarantine. With EWM, quarantine maps to the warehouse's blocked stock.

### Unit 6 · Purchasing organization (`id: orgAchats`)

- `nom`: Purchasing organization
- `nomSap`: Purchasing organization (« organisation d'achats » in French)
- `definition`: The unit that negotiates with suppliers: prices, terms, contracts. It is accountable for purchasing towards the supplier.
- `vraieVie`: A purchasing department, central or local.
- `cardinalite`: Assigned to one company code, or to none: it can then buy for several company codes. It buys for one or more plants; a plant can have several purchasing organizations.
- `conditionne`:
  - Authorizations: ordering and approval rights.
  - Reporting: purchase volume per supplier.
  - Postings: indirectly, through the order's plant.
  - Roll-out: the new site often reuses the central organization.
- `quiDecide`: Purchasing management.
- `ecc`: The supplier's purchasing data sits in the vendor master.
- `s4`: Same unit. The supplier is a Business Partner, with its data per purchasing organization.
- `impact`: low
- `dp`: Central or local purchasing is an organizational decision, not a configuration one. Have purchasing management decide before the workshops. Each extra organization multiplies supplier data and prices to migrate.
- `exemple.code`: TA01
- `exemple.texte`: TA01 Central purchasing buys for TN10 and TN20. It negotiated the €500 valve price.

### Unit 7 · Sales organization (`id: orgCommerciale`)

- `nom`: Sales organization
- `nomSap`: Sales organization (« organisation commerciale » in French)
- `definition`: The unit that sells. It carries sales prices, terms and accountability towards the customer.
- `vraieVie`: A sales department, often one per country.
- `cardinalite`: Assigned to exactly one company code; a company code can have several. With a distribution channel and a division, it forms the sales area. It sells from one or more plants.
- `conditionne`:
  - Authorizations: rights per sales area.
  - Reporting: revenue per organization, channel and division.
  - Postings: the invoice goes to the sales organization's company code.
  - Roll-out: a new country is often a new sales organization.
- `quiDecide`: Sales management, with finance.
- `ecc`: Credit checks run in SD, per credit control area.
- `s4`: The organization does not change. The customer is a Business Partner. Credit checks move to **SAP Credit Management**; the credit segment replaces the credit control area there (to be checked for the target release).
- `impact`: medium, from low, `precision`: low for the unit, medium for credit
- `dp`: Each sales area multiplies customer records and prices to create, migrate and test. Keep their number down. A sales organization and a plant in two different company codes means intercompany: flag it.
- `exemple.code`: TV01
- `exemple.texte`: TV01 Sales France sells the 12 valves at €900, delivered from TN10.

### Unit 8 · Distribution channel (`id: canal`)

- `nom`: Distribution channel
- `nomSap`: Distribution channel (« canal de distribution » in French)
- `definition`: The route by which the product reaches the customer: distributors, direct sales, online.
- `vraieVie`: A way of selling, with its own prices and rules.
- `cardinalite`: A sales organization has one or more channels; a channel can serve several organizations.
- `conditionne`:
  - Authorizations: possible per channel.
  - Reporting: sales per channel.
  - Postings: none of its own.
  - Roll-out: the core model sets the list of channels.
- `quiDecide`: Sales management.
- `ecc`: Same unit.
- `s4`: Same unit.
- `impact`: low
- `dp`: One channel means one more set of customer data and prices. Do not create a channel for a mere reporting need: an analysis field is often enough.
- `exemple.code`: 10, 20
- `exemple.texte`: 10 Distributors and 20 Online sales. The 12 valves go through channel 10.

### Unit 9 · Division (`id: secteur`)

- `nom`: Division
- `nomSap`: Division (« secteur d'activité » in French)
- `definition`: A product line. Each material belongs to one division. With the sales organization and the channel, it forms the sales area.
- `vraieVie`: A product line followed by a sales team.
- `cardinalite`: A sales organization has one or more divisions; a division can serve several organizations. A material has a single division.
- `conditionne`:
  - Authorizations: possible per division.
  - Reporting: sales per product line.
  - Postings: none of its own.
  - Roll-out: the core model sets the list.
- `quiDecide`: Sales management.
- `ecc`: Same unit.
- `s4`: No structural change known to the expert; to be confirmed in the simplification item list for the target release.
- `impact`: low
- `dp`: Watch the vocabulary trap. In English, SAP calls this unit "Division" and the site a "Plant". In French, « division » means the plant. In a bilingual workshop, "division" does not mean the same thing to everyone. Fix the words in the project glossary.
- `exemple.code`: 01
- `exemple.texte`: 01 Fuel parts. The valve belongs to this division.

### Unit 10 · Shipping point (`id: pointExpedition`)

- `nom`: Shipping point
- `nomSap`: Shipping point (« point d'expédition » in French)
- `definition`: The place deliveries leave from: a dock, a group of doors. Every outbound delivery has one.
- `vraieVie`: The loading dock.
- `cardinalite`: A plant can have several shipping points; a shipping point can serve several plants.
- `conditionne`:
  - Authorizations: possible per shipping point.
  - Reporting: deliveries per dock.
  - Postings: none.
  - Roll-out: a new site has at least one shipping point.
- `quiDecide`: Site logistics.
- `ecc`: Same unit.
- `s4`: Same unit. With EWM, the delivery keeps its shipping point in the ERP; the warehouse organizes the dock (doors, staging areas).
- `impact`: low
- `dp`: The shipping point carries lead times (picking, loading) that compute the date promised to the customer. Have them checked by the real warehouse, not copied from ECC.
- `exemple.code`: TN1E
- `exemple.texte`: TN1E Shipping dock of the central warehouse. The 12 valves leave from it.

### Unit 11 · Warehouse number (`id: entrepot`)

- `nom`: Warehouse number
- `nomSap`: Warehouse number (« numéro d'entrepôt » in this portal)
- `definition`: A warehouse managed bin by bin. It is split into storage types, sections and storage bins (see the "Master data" page).
- `vraieVie`: A warehouse building, with its aisles and docks.
- `cardinalite`: A warehouse number manages one or more plant / storage location pairs, including from several plants. A plant / storage location pair depends on at most one number. With EWM, the ERP number (3 characters) is linked to an EWM number (4 characters).
- `conditionne`:
  - Authorizations: all warehouse rights are granted per warehouse number.
  - Reporting: warehouse activity and productivity.
  - Postings: none of its own; postings remain those of goods receipt and goods issue.
  - Roll-out: a new site with a warehouse means a new number. Automation, handhelds and carriers talk to that number.
- `quiDecide`: Logistics management and the warehouse team.
- `ecc`: **LE-WM**: a 3-character warehouse number, linked to plant / storage location pairs.
- `s4`: Three paths (diagram "The warehouse"). LE-WM as a **Compatibility pack**, for a limited time. **Stock Room Management**: same model as LE-WM. **EWM**: an EWM number linked to the ERP number; storage locations are linked to EWM stock statuses.
- `impact`: high, from low, `precision`: depending on the warehouse
- `lien`: "See the warehouse choice" → `schemas/ecc-entrepot-en.html`
- `dp`: As a rule, one number per physical warehouse. Decide it with the warehouse before the bin survey. Traps: French SAP screens may show « numéro de magasin » for this unit (to be checked by release); and a storage location wrongly linked to the warehouse makes unexpected warehouse steps appear at goods receipt.
- `exemple.code`: TN10 (EWM)
- `exemple.texte`: After the conversion, Ternova moves to embedded EWM. EWM number TN10 manages storage locations 0001 and 0002 of plant TN10. The 1,240 valves are put away there.

### Unit 12 · Profit center (`id: centreProfit`)

- `nom`: Profit center
- `nomSap`: Profit center (« centre de profit » in French)
- `definition`: A part of the company whose result is measured: a business line, a product line, a site.
- `vraieVie`: A business line with its own internal income statement.
- `cardinalite`: Assigned to a controlling area, which can span several company codes. The material master carries one profit center per plant; every stock movement inherits it.
- `conditionne`:
  - Authorizations: possible per profit center.
  - Reporting: result per business line.
  - Postings: every posting line carries a profit center.
  - Roll-out: the core model sets the hierarchy; the site fits into it.
- `quiDecide`: Controlling.
- `ecc`: Profit center accounting was often a separate ledger, fed in parallel.
- `s4`: The profit center is a field on every line of the Universal Journal.
- `impact`: medium
- `dp`: A material without a profit center means a stock movement misallocated in reporting. Controlling must validate this field in the material migration, not afterwards.
- `exemple.code`: TP-CARB
- `exemple.texte`: TP-CARB Fuel parts. The valve record carries it in TN10.

### Unit 13 · Cost center (`id: centreCouts`)

- `nom`: Cost center
- `nomSap`: Cost center (« centre de coûts » in French)
- `definition`: A place where money is spent: a department, a team, a workshop. It carries costs that do not go into a product.
- `vraieVie`: A manager's budget: the warehouse team, for example.
- `cardinalite`: Assigned to one company code and one controlling area. Linked to a profit center.
- `conditionne`:
  - Authorizations: the manager sees their costs.
  - Reporting: budget versus actual.
  - Postings: warehouse costs (energy, temporary staff), scrapping, inventory differences depending on configuration.
  - Roll-out: the site has its own cost centers.
- `quiDecide`: Controlling.
- `ecc`: Cost elements are separate controlling objects.
- `s4`: Cost elements become general ledger accounts. Cost postings go into the Universal Journal.
- `impact`: medium, from low, `precision`: low for logistics, medium for finance
- `dp`: For the logistics PD, one case matters: scrapping, inventory differences and internal consumption land on a cost center. Have the workshop decide which one, with finance. Otherwise the cutover inventory difference lands anywhere.
- `exemple.code`: TC-ENTR
- `exemple.texte`: TC-ENTR Central warehouse. The 2 valves missing at inventory are charged to it (€1,000, fictitious).

### Unit 14 · Controlling area (`id: perimetre`)

- `nom`: Controlling area
- `nomSap`: Controlling area (« périmètre analytique » in French)
- `definition`: The frame of management accounting: it groups the cost and profit centers of one or more company codes.
- `vraieVie`: The scope that controlling steers.
- `cardinalite`: A controlling area covers one or more company codes; a company code belongs to only one area.
- `conditionne`:
  - Authorizations: hardly affected.
  - Reporting: cost and result analysis across company codes.
  - Postings: CO postings happen within an area.
  - Roll-out: a new company code joins an existing area or opens one.
- `quiDecide`: Controlling, with finance management.
- `ecc`: Same unit.
- `s4`: Same unit. Currency and assignment rules to be checked for the target release.
- `impact`: low
- `dp`: A finance topic. The logistics PD just needs to know it exists: it explains why two company codes can share the same profit centers.
- `exemple.code`: TNCO
- `exemple.texte`: TNCO covers TN01 and TN02.

### Links (`liens[]`)

| `de` | `vers` | `cardinalite` | `texte` |
|---|---|---|---|
| mandant | societe | 1 → n | A client holds several company codes. |
| societe | division | 1 → n | A plant belongs to only one company code. A company code has several plants. |
| division | valorisation | 1 → 1 | Plant-level valuation: one area per plant. (Company-code-level valuation: one area for the whole company code.) |
| division | magasin | 1 → n | A storage location belongs to one plant. Its code is only unique within its plant. |
| orgAchats | societe | 0 or 1 | Without a company code, the purchasing organization can buy for several company codes. |
| orgAchats | division | n ↔ n | An organization buys for several plants; a plant can have several organizations. |
| orgCommerciale | societe | exactly 1 | A sales organization has a single company code. |
| orgCommerciale | canal, secteur | n ↔ n | Organization + channel + division = sales area. |
| orgCommerciale | division | n ↔ n | A plant can deliver for several sales organization / channel pairs. |
| pointExpedition | division | n ↔ n | A plant has several docks; a dock can serve several plants. |
| entrepot | magasin | 1 → n | A warehouse number manages several plant / storage location pairs; a pair depends on at most one number. |
| centreCouts | societe | n → 1 | A cost center belongs to one company code. |
| perimetre | societe | 1 → n | A controlling area covers one or more company codes. |
| centreProfit | division | per material | The material master carries a profit center for each plant. |

### What can change, what cannot (`changer[]`)

1. `id: ajouter` · `titre`: Adding a unit · `difficulte`: easy
   - `texte`: New plant, new storage location, new channel: configuration, then records to extend and rights to grant. A few weeks.
   - `dp`: Configuration is quick. The real work is extending material and partner records, and testing. Size it.
2. `id: renommer` · `titre`: Renaming · `difficulte`: easy for the description, impossible for the code
   - `texte`: The description changes in minutes. The code stays: it is in every document.
   - `dp`: Choose codes carefully from the start. A code that carries a city or business name ages badly.
3. `id: fusionner` · `titre`: Merging or splitting · `difficulte`: project
   - `texte`: Merging two plants or splitting a company code means moving stock, closing or recreating open documents, handling history, rebuilding reporting and interfaces. Specialized tools and services exist for these transformations.
   - `dp`: It is a project of its own, with budget, tests and cutover. Never slip it "on top" into a conversion release.
4. `id: valorisation` · `titre`: Changing the valuation level · `difficulte`: very hard
   - `texte`: Moving from company code to plant (or the reverse) affects the price of every material and every stock posting.
   - `dp`: Treat it as a scoping decision, with finance management. Not midway.

### What changes in S/4HANA (`s4Intro`)

- `s4Intro`: The framework stays the same in its broad lines: same units and, in a brownfield, same codes. What changes is what hangs on it: postings in the **Universal Journal**, suppliers and customers as **Business Partner**, the warehouse with **EWM**. The only high-impact unit is the warehouse number; how EWM links it remains "to be checked" for the target release.

### In a roll-out (`rollout`)

- `titre`: In a roll-out
- `impose`:
  - Coding and naming rules for units
  - The standard list of storage locations and their uses
  - Shared organizations (central purchasing, channels, divisions)
  - The profit center hierarchy
- `ajoute`:
  - Its plant, storage locations and shipping point
  - Its warehouse number, if it has a managed warehouse
  - Its company code, if it is a new legal entity
  - Its cost centers
- `dp`: The site does not invent its structure: it fills in the model. Any request for a unit outside the model goes to the core model's design authority. It costs the site, but also the sites that follow.
- `exemple.titre`: Running example · Nordval (fictitious)
- `exemple.texte`: Nordval rolls out its Porto site in wave 2, on the core model of the Lyon pilot site. The site adds its plant NV20, two storage locations from the standard list (0001 Parts, 0002 Quarantine), its shipping point NV2E and the EWM warehouse number PT01, which manages these two storage locations. It reuses the company code Nordval Portugal (NV02), already open for accounting, the central purchasing organization NA01 and the sales organization NS02 Sales Portugal, for which NV20 delivers. The fuel valve and the other material records are extended to NV20, and the Material Ledger is activated for this plant before the first movement. All codes are fictitious.

---

## 3. Termes du glossaire

Vérifiés le 01/12/2026 dans `glossaire.json` et `glossaire.en.json`.

**Déjà présents, utilisés en gras (FR et EN) :** Universal Journal, Material Ledger, Design authority, Business Partner, SAP Credit Management, LE-WM, Compatibility pack, Stock Room Management, EWM.

**À créer (catégorie `data`) :**

| Français | Anglais | Définition FR | Définition EN | Pour le DP (FR) |
|---|---|---|---|---|
| Structure organisationnelle | Organizational structure | L'ensemble des niveaux de l'entreprise dans SAP (société, division, magasin, entrepôt, organisations d'achats et de ventes) et leurs liens. | All the company's units in SAP (company code, plant, storage location, warehouse, purchasing and sales organizations) and their links. | À figer par un jalon signé avant migration et autorisations. |
| Mandant | Client | Compartiment étanche d'un système SAP, avec ses propres données. | Sealed compartment of an SAP system, with its own data. | Savoir quel mandant sert à la recette. |
| Société | Company code | Entité juridique qui publie ses comptes. | Legal entity that publishes its own accounts. | Chaque flux entre deux sociétés est un scénario intersociété à tester. |
| Domaine de valorisation | Valuation area | Niveau où le stock reçoit un prix : la division ou la société. | Level at which stock is priced: the plant or the company code. | Choix presque irréversible, à faire en cadrage. |
| Division | Plant | Site physique ou unité logistique (usine, entrepôt). Niveau central de la logistique. En anglais SAP : Plant. | Physical site or logistics unit (factory, warehouse). Central logistics level. « Division » in French SAP. | Un nouveau site, c'est d'abord une nouvelle division. |
| Magasin | Storage location | Lieu de stockage dans une division (pièces, quarantaine…). | Storage place within a plant (parts, quarantine…). | Chaque magasin en trop crée des transferts quotidiens. |
| Numéro d'entrepôt | Warehouse number | Entrepôt géré emplacement par emplacement (LE-WM, EWM), relié à des couples division / magasin. | Warehouse managed bin by bin (LE-WM, EWM), linked to plant / storage location pairs. | Tous les droits et toutes les interfaces de l'entrepôt passent par lui. |
| Organisation d'achats | Purchasing organization | Unité qui négocie avec les fournisseurs. | Unit that negotiates with suppliers. | Achats centraux ou locaux : décision de la direction des achats. |
| Organisation commerciale | Sales organization | Unité qui vend, rattachée à une société. | Unit that sells, assigned to one company code. | Chaque domaine commercial multiplie les données à migrer. |
| Canal de distribution | Distribution channel | Chemin par lequel le produit atteint le client. | Route by which the product reaches the customer. | Pas de canal pour un simple besoin de reporting. |
| Secteur d'activité | Division (sales) | Gamme de produits ; avec l'organisation commerciale et le canal, forme le domaine commercial. En anglais SAP : Division. | Product line; with sales organization and channel, forms the sales area. « Secteur d'activité » in French SAP. | Piège de vocabulaire FR / EN à fixer dans le glossaire projet. |
| Point d'expédition | Shipping point | Lieu d'où partent les livraisons (quai). | Place deliveries leave from (dock). | Ses délais calculent la date promise au client. |
| Centre de profit | Profit center | Partie de l'entreprise dont on mesure le résultat. | Part of the company whose result is measured. | Champ à valider dans la migration des articles. |
| Centre de coûts | Cost center | Lieu de dépense (service, équipe). | Place where money is spent (department, team). | Fixer où tombent rebuts et écarts d'inventaire. |

**Alerte pour le développeur (liens automatiques du glossaire).** « Division » désigne deux niveaux différents selon la langue : en français, la division (EN : Plant) ; en anglais, le secteur d'activité (FR : Secteur d'activité). Dans `glossaire.en.json`, l'entrée « Division » doit avoir `termeFr: "Secteur d'activité"`, et l'entrée « Plant » `termeFr: "Division"`. Vérifier que `SAP_GL_LIER` et la recherche (nom français affiché avec le repère FR) ne mélangent pas les deux. Même vigilance pour « Client » en anglais (mandant, mais aussi client au sens commercial) : le sigle n'étant pas en casse exacte, le lien automatique risque de se poser sur « client » au sens de customer. Proposition : nommer l'entrée anglaise « Client (SAP) » ou exclure ce mot des liens automatiques (`EXCLUS`).

---

## 4. Points à vérifier

| Point | Statut |
|---|---|
| Une division appartient à une seule société ; une organisation commerciale à exactement une société ; une organisation d'achats à une société ou aucune, n ↔ n avec les divisions | Vérifié (SAP Learning, lu le 01/12/2026) |
| Une division peut être rattachée à plusieurs couples organisation commerciale / canal ; point d'expédition n ↔ n avec les divisions | Vérifié (SAP Learning, lu le 01/12/2026) |
| Material Ledger obligatoire en S/4HANA ; à activer pour chaque nouvelle division | Vérifié (SAP Learning, lu le 01/12/2026) |
| Valorisation par division ou par société ; choix à faire avant de créer les articles | Vérifié (SAP Learning, lu le 01/12/2026) |
| Le niveau de valorisation vaut pour tout le mandant | Connaissance de l'expert, non relu sur une source le 01/12/2026 : à vérifier |
| Applications Fiori de la fiche produit et valorisation au niveau société | KBA 3405799, aperçu seulement : à vérifier |
| Numéro d'entrepôt ERP de 3 caractères, EWM de 4 caractères ; numéro ERP relié à un numéro EWM | Vérifié (SAP Learning, lu le 01/12/2026) |
| Magasins reliés aux statuts de stock EWM par des groupes de disponibilité | Vérifié en principe (SAP Learning, KBA 3489666 et 3334225, lus le 01/12/2026) ; libellés exacts selon la version |
| Correspondance 1 ↔ 1 entre numéro ERP et numéro EWM ; un numéro EWM pour plusieurs divisions, voire plusieurs sociétés | À vérifier dans la documentation EWM de la version cible |
| Chaque division représentée par un Business Partner dans EWM | À vérifier (documentation EWM de la version cible) |
| Planification par magasin remplacée par les zones MRP | Blog SAP « Simplification item: Storage location MRP » (2016), lu en résumé le 01/12/2026 ; à confirmer dans la liste des simplification items de la version cible |
| Segment de crédit à la place du domaine de contrôle de crédit (SAP Credit Management) | À vérifier |
| Natures comptables devenues comptes généraux ; centre de profit dans le Universal Journal | Connaissance de l'expert, cohérente avec le schéma 3 du portail ; à relire dans la liste des simplification items |
| Secteur d'activité : aucun changement S/4HANA | À confirmer (simplification items) |
| Libellé SAP français du numéro d'entrepôt (« numéro de magasin ») | À vérifier sur un système français de la version cible |
| Date de fin d'usage de LE-WM en compatibility pack | Non répétée ici : le portail la porte dans `contenus/ecc-vs-s4hana.md` (schéma 2), à laquelle ce dossier renvoie |

---

## 5. Sources

Lues le 01/12/2026.

- SAP Learning, « Defining and Assigning Plants » (S/4HANA, cours Cross-functional customizing MM) : https://learning.sap.com/courses/cross-functional-customizing-in-sap-s-4hana-materials-management/defining-and-assigning-plants
- SAP Learning, « Determining the Relevance of Company Codes and Valuation Areas » : https://learning.sap.com/courses/cross-functional-customizing-in-sap-s-4hana-materials-management/determining-the-relevance-of-company-codes-and-valuation-areas
- SAP Learning, « Identifying the Organizational Units in Procurement » : https://learning.sap.com/courses/business-processes-in-sap-s-4hana-sourcing-procurement/identifying-the-organizational-units-in-procurement
- SAP Learning, « Identifying Organizational Units in SAP S/4HANA Sales » : https://learning.sap.com/courses/exploring-sap-s-4hana-sales-essentials/identifying-organizational-units-in-sap-s-4hana-sales_ddb48d1e-1f57-46bd-8d13-d8e4ef6d0560
- SAP Learning, « Outlining Warehouse Structures » (EWM) : https://learning.sap.com/courses/processes-in-sap-s-4hana-ewm/outlining-warehouse-structures
- SAP KBA 3489666 et 3334225 (correspondance magasins / entrepôt EWM, aperçus publics) : https://userapps.support.sap.com/sap/support/knowledge/en/3489666 ; https://userapps.support.sap.com/sap/support/knowledge/en/3334225
- SAP KBA 3405799 (valorisation au niveau société et applications Fiori, aperçu) : https://userapps.support.sap.com/sap/support/knowledge/en/3405799
- Blog SAP, « Simplification item: Storage location MRP » (2016) : https://blogs.sap.com/2016/05/18/simplification-item-storage-location-mrp/
- Portail : `contenus/ecc-vs-s4hana.md` (Universal Journal, SAP Credit Management, options d'entrepôt et leurs dates), `frises/brownfield.json` (Ternova).
