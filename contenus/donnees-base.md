# Les données de base logistiques : la fiche et ses vues

Dossier de contenu de l'expert SAP, 01/12/2026. Lot « Données », sujet 2 de `contenus/manques-portail.md`, décision de Walid du 01/12/2026. Page d'entrée du lot : `contenus/donnees-familles.md`. Les niveaux d'organisation cités (division, magasin, numéro d'entrepôt…) sont expliqués dans `contenus/donnees-organisation.md`.

Exemple fil rouge : **Ternova** (fictif), distributeur de pièces, converti d'ECC en S/4HANA (brownfield), puis passé à EWM embarqué. La vanne de carburant : 1 240 vannes à 500 € reçues sur 10 palettes de 124, 12 vendues à 900 €. Ternova assemble aussi un « kit vanne » dans sa division TN20. Mêmes codes fictifs que les deux autres dossiers : société TN01, divisions TN10 (Entrepôt central) et TN20 (Atelier kits), magasins 0001 (Pièces) et 0002 (Quarantaine), organisation d'achats TA01, organisation commerciale TV01, numéro d'entrepôt EWM TN10. Tous les chiffres sont fictifs.

---

## 0. Forme et champs pour le développeur

### Ce que montre le schéma

**La fiche de la vanne au centre**, dessinée comme une fiche à onglets. Autour d'elle, ses **huit vues**, chacune dans une case cliquable. Chaque case porte en petit le niveau d'organisation où la vue se remplit (« par division », « par numéro d'entrepôt »…) et la couleur du métier qui la remplit.

**Quatre objets autour de la fiche**, reliés à elle par un trait :

- à gauche, le **Business Partner** du fournisseur (et, plus bas, celui du client) ;
- entre le fournisseur et la vanne, la **fiche info-achat et les accords** (le trait qui les relie montre qu'elle appartient au couple fournisseur / article) ;
- au-dessus, la **nomenclature** du kit vanne ;
- en dessous, les **données d'entrepôt** (types de magasin, emplacements, données d'entrepôt du produit).

Un bouton **« Le test qui échoue »** déroule l'exemple de Ternova (section `scenario`) : il allume, une à une, les vues qui jouent pendant la réception des 1 240 vannes, et la vue fautive passe en rouge (couleur d'alerte de `theme.css`).

Version téléphone : la fiche en haut, puis une liste à déplier (les huit vues, puis les quatre objets).

### Éléments cliquables

| Élément | Au clic |
|---|---|
| Chaque vue de la fiche article (8) | Popup : `niveau`, `quiRemplit`, `champs`, `casseSi`, `dp`, bouton `lienFlux` vers l'étape du flux qui utilise la vue. |
| La fiche article (centre) | Popup de l'objet : `quoi`, `possede`, `niveau`, `erreurs`, bloc « ECC → S/4HANA » (`ecc`, `s4`, `impact`), `exemple`, `dp`. |
| Chaque autre objet (4) | Même popup que la fiche article, plus la liste de ses `parties` (rôles du Business Partner, en-tête et postes de la nomenclature…). |
| Bouton « Le test qui échoue » | Déroulé pas à pas (`scenario.etapes`), puis la conclusion. |

Précédent / Suivant : les huit vues dans l'ordre, puis les objets. Le niveau d'impact reprend les valeurs du schéma 1 (`faible`, `moyen`, `fort`, `de` facultatif).

### Champs JSON proposés

```
entete    : { titre, sousTitre, intro, exemple }
objets[]  : { id, nom, nomSap, quoi, possede, niveau,
              parties[]: { id, nom, niveau, contenu },        (facultatif)
              vues[]: { id, nom, niveau, quiRemplit, champs[], casseSi, dp,
                        lienFlux: { libelle, href } },          (fiche article seulement)
              erreurs[], ecc, s4, impact, de, precision, dp,
              exemple, lien: { libelle, href } }
scenario  : { titre, intro, etapes[]: { vue, texte, statut }, conclusion, dp }
```

`statut` vaut `ok` ou `ko`. Le gras `**terme**` n'est utilisé que pour des termes du glossaire ou listés en section 3.

---

## 1. Contenu en français

### En-tête

- `titre` : Les données de base logistiques
- `sousTitre` : La fiche de la vanne, et tout ce qui l'entoure
- `intro` : Les flux montrent la vanne qui bouge. Ici, on ouvre sa fiche. Une seule fiche, remplie par six ou sept métiers, chacun à son niveau d'organisation. Autour d'elle : le fournisseur, le prix négocié, la nomenclature du kit, la place dans l'entrepôt. La plupart des anomalies d'un démarrage logistique viennent d'une de ces données, fausse ou absente. Cliquez sur une vue ou un objet.
- `exemple` : Exemple fil rouge : la vanne de carburant chez Ternova (fictif). Codes et chiffres fictifs.

### Objet 1 · La fiche article (`id: article`)

- `nom` : Fiche article
- `nomSap` : Material master (« produit » dans les applications Fiori)
- `quoi` : La carte d'identité d'un article. Une seule fiche par article, découpée en vues. Chaque vue sert un métier et se remplit à un niveau d'organisation : la désignation vaut pour tout le groupe, le délai d'achat pour une division, la règle de rangement pour un entrepôt.
- `possede` : Un **Data owner** central pour les données de base, puis chaque métier pour sa vue : achats, ventes, planification, entrepôt, qualité, comptabilité. Souvent une équipe de gestion des données centralise la création.
- `niveau` : Du mandant (données de base) au numéro d'entrepôt (données d'entrepôt), selon la vue.
- `erreurs` :
  - Une vue manque dans une division : la commande, la livraison ou l'entrée de marchandises est refusée.
  - Unité de mesure fausse ou unité alternative absente (la palette de 124) : toutes les quantités sont fausses.
  - Poids et volume vides : l'entrepôt ne calcule pas les capacités, le transport ne calcule pas le chargement.
  - Classe de valorisation absente : l'entrée de marchandises ne trouve pas de compte de stock.
  - Gestion par lot décidée après la reprise du stock : traçabilité impossible sur le stock repris.
- `ecc` : Fiche article en vues, numéro d'article de 18 caractères au plus. Le Material Ledger est optionnel. Avec LE-WM, deux vues « gestion des emplacements » dans la fiche.
- `s4` : Même fiche, mêmes grandes vues. Le numéro peut aller jusqu'à 40 caractères, mais la fonction est désactivée par défaut et touche les interfaces (note SAP 2267140, sources secondaires : à vérifier). Quelques champs de planification disparaissent (note SAP 2267246, à vérifier pour la version cible). La vue comptabilité s'appuie sur le **Material Ledger**, obligatoire. Les applications **Fiori** parlent de « produit ». Avec EWM, les données d'entrepôt du produit se gèrent côté EWM (voir l'objet « Données d'entrepôt »).
- `impact` : moyen
- `dp` : Suivre la complétude par vue, pas par fiche : une fiche « créée » sans sa vue entrepôt bloque le flux autant qu'une fiche absente. Demander tôt la décision sur le numéro long : elle touche les interfaces et les partenaires externes. Exiger un data owner nommé côté métier.
- `exemple` : La fiche VC-500 « Vanne de carburant » (fictive). Unité de base : la pièce. Unité de manutention : la palette de 124. Étendue à TN10 (stock), TN20 (kits) et au numéro d'entrepôt EWM TN10.

#### Les huit vues de la fiche article (`objets.article.vues[]`)

**Vue 1 · Données de base (`id: base`)**
- `niveau` : Mandant : la même pour tout le groupe.
- `quiRemplit` : L'équipe de gestion des données, avec le data owner.
- `champs` : désignation ; unité de base ; unités alternatives (carton, palette) ; groupe de marchandises ; poids et volume ; secteur d'activité.
- `casseSi` : Une unité fausse ici fausse toutes les quantités, dans tous les flux. Des poids vides bloquent les contrôles de capacité de l'entrepôt.
- `dp` : La vue la plus partagée, donc la plus surveillée. Une correction ici après le démarrage touche tous les sites.
- `lienFlux` : aucun

**Vue 2 · Achats (`id: achats`)**
- `niveau` : Division.
- `quiRemplit` : L'acheteur ou l'approvisionneur.
- `champs` : groupe d'acheteurs ; unité de commande ; délai de réception ; tolérances de livraison (plus ou moins) ; achat soumis à fiche info-achat.
- `casseSi` : Sans vue achats dans la division, la commande refuse l'article. Une tolérance trop serrée bloque l'entrée de marchandises au moindre écart.
- `dp` : Faire vérifier, avant chaque campagne de tests, que les articles du scénario ont leur vue achats dans la bonne division.
- `lienFlux` : « Voir l'étape Commande au fournisseur » → `schemas/flux-p2p.html?etape=2`

**Vue 3 · Ventes (`id: ventes`)**
- `niveau` : Organisation commerciale et canal, plus quelques données par division.
- `quiRemplit` : L'administration des ventes.
- `champs` : division de livraison ; groupe de chargement ; groupe de catégories de poste ; quantité minimale de commande ; données de taxe.
- `casseSi` : Sans division de livraison ou groupe de chargement, SAP ne trouve pas de point d'expédition : la livraison ne se crée pas.
- `dp` : Chaque canal de vente demande sa vue ventes. Compter les couples article / canal à migrer : c'est souvent plus que prévu.
- `lienFlux` : « Voir l'étape Livraison sortante » → `schemas/flux-o2c.html?etape=3`

**Vue 4 · Planification (`id: planification`)**
- `niveau` : Division, et zone MRP si un magasin est planifié à part.
- `quiRemplit` : Le planificateur ou l'approvisionneur.
- `champs` : type de planification ; type d'approvisionnement (achat ou fabrication) ; taille de lot ; délai ; stock de sécurité ; centre de profit.
- `casseSi` : Un mauvais type d'approvisionnement fait acheter ce qu'on fabrique, ou l'inverse. Un délai faux décale toutes les propositions de commande.
- `dp` : Les paramètres de planification se règlent mieux après quelques semaines de vie. Prévoir une revue en hypercare, avec le planificateur.
- `lienFlux` : « Voir l'étape Calcul des besoins » → `schemas/flux-ptp.html?etape=2`

**Vue 5 · Stockage (`id: stockage`)**
- `niveau` : Division et magasin.
- `quiRemplit` : La logistique du site.
- `champs` : magasin proposé ; conditions de stockage ; durée de conservation ; gestion par **Lot**.
- `casseSi` : Une gestion par lot activée après la reprise du stock rend la traçabilité impossible sur ce stock.
- `dp` : La décision « lot ou pas lot » se prend en Explore. En Realize, elle coûte une reprise des fiches, du stock et des tests.
- `lienFlux` : aucun

**Vue 6 · Entrepôt (`id: entrepot`)**
- `niveau` : Numéro d'entrepôt.
- `quiRemplit` : Le responsable de l'entrepôt, avec le key user EWM.
- `champs` : indicateur de rangement (quelle règle choisit l'emplacement) ; indicateur de prélèvement ; unité de manutention (palette de 124) ; poids et volume utilisés pour les capacités.
- `casseSi` : Sans indicateur de rangement, EWM reçoit la marchandise mais ne propose aucun emplacement : la palette reste au quai.
- `dp` : C'est la vue la plus souvent oubliée, parce qu'elle se remplit à part (dans EWM). La mettre dans l'indicateur de complétude des fiches.
- `lienFlux` : « Voir l'étape Rangement » → `schemas/flux-reception.html?etape=5`

**Vue 7 · Qualité (`id: qualite`)**
- `niveau` : Division.
- `quiRemplit` : La qualité.
- `champs` : types de contrôle actifs (à la réception, par exemple) ; certificat exigé.
- `casseSi` : Contrôle non activé : le stock passe en libre sans contrôle. Contrôle activé sans paramétrage complet : le stock reste bloqué.
- `dp` : Faire tester au moins un cas de refus. Un article réglementé mal réglé ici, c'est un risque d'audit, pas seulement un stock bloqué.
- `lienFlux` : « Voir l'étape Contrôle qualité » → `schemas/flux-p2p.html?etape=4`

**Vue 8 · Comptabilité (`id: comptabilite`)**
- `niveau` : Domaine de valorisation (en général la division).
- `quiRemplit` : Le contrôle de gestion et la comptabilité.
- `champs` : classe de valorisation (elle donne le compte de stock) ; prix standard ou prix moyen ; prix ; données de calcul du coût.
- `casseSi` : Sans classe de valorisation, l'entrée de marchandises est refusée. Un prix faux fausse la valeur du stock et la marge.
- `dp` : Faire signer les prix de reprise par le contrôle de gestion : ils font la valeur du stock d'ouverture.
- `lienFlux` : « Voir l'étape Réception de la marchandise » → `schemas/flux-p2p.html?etape=3`

### Objet 2 · Le Business Partner (`id: bp`)

- `nom` : Business Partner
- `nomSap` : Business Partner (BP)
- `quoi` : La fiche unique d'un partenaire : fournisseur, client, ou les deux. Une partie générale (nom, adresse, banque), puis des rôles, chacun avec ses données.
- `possede` : La comptabilité fournisseurs et l'administration des ventes, souvent avec une équipe de gestion des données. Les achats pour les données d'achat.
- `niveau` : Mandant pour les données générales ; société pour les données comptables ; organisation d'achats ou domaine commercial pour les données d'achat et de vente.
- `parties` :
  - `general` · Données générales · Mandant · Nom, adresse, numéro de TVA, coordonnées bancaires.
  - `fournisseur` · Rôle fournisseur · Société et organisation d'achats · Compte collectif, conditions de paiement, devise, Incoterms, vérification de facture sur l'entrée de marchandises.
  - `client` · Rôle client · Société et domaine commercial · Compte collectif, conditions de paiement, conditions d'expédition, schéma de prix.
- `erreurs` :
  - Doublons : le même fournisseur deux fois, payé deux fois ou suivi à moitié.
  - Coordonnées bancaires fausses : le paiement part au mauvais endroit.
  - Compte collectif absent : la facture ne se comptabilise pas.
  - Rôle manquant dans une société ou une organisation d'achats : la commande ou la facture est refusée.
  - Partenaire à la fois client et fournisseur, mais créé deux fois sans lien.
- `ecc` : Deux fiches séparées : fournisseur et client, chacune avec ses écrans.
- `s4` : Le **Business Partner** est obligatoire : il remplace les fiches fournisseur et client. En brownfield, la conversion des fiches (**CVI**) est un préalable à la conversion du système (note SAP 2265093). Garder les mêmes numéros est recommandé, pas obligatoire. En greenfield, les Business Partners se chargent directement.
- `impact` : fort, de moyen, `precision` : fort en brownfield
- `dp` : En brownfield, c'est souvent le chemin critique : lancer le nettoyage des fournisseurs et des clients des mois avant la conversion. Indicateur : nombre de fiches en erreur de conversion, chaque semaine. Faire retester les coordonnées bancaires converties avant le premier paiement.
- `exemple` : Le fournisseur de vannes (fictif) est un Business Partner avec le rôle fournisseur dans TN01 et TA01. Dans l'ECC de Ternova, il existait deux fois : une fiche fournisseur et une fiche client (pour les retours facturés). La conversion les réunit en un seul partenaire, avec deux rôles.
- `lien` : « Voir la carte Business Partner » → `schemas/ecc-changements.html`

### Objet 3 · La nomenclature (`id: nomenclature`)

- `nom` : Nomenclature
- `nomSap` : Bill of materials (BOM)
- `quoi` : La liste des composants d'un produit, avec leurs quantités. Elle dit au calcul des besoins quoi acheter ou fabriquer, et à la production quoi consommer.
- `possede` : Le bureau des méthodes ou l'ingénierie.
- `niveau` : Article et division, pour un usage donné (production, vente…).
- `parties` :
  - `entete` · En-tête · Article et division · Article fabriqué, usage, quantité de base, dates de validité.
  - `postes` · Postes · — · Composant, quantité, unité, type de poste.
  - `version` · Version de fabrication · Division · Relie une nomenclature et une gamme (la suite des opérations) pour fabriquer l'article.
- `erreurs` :
  - Composant sans vue planification dans la division : le calcul des besoins ne le commande pas.
  - Quantité de base fausse (pour 1 ou pour 100) : consommations multipliées par cent.
  - Dates de validité mal reprises : l'ancienne version reste active.
  - Version de fabrication absente : l'ordre de fabrication ne trouve pas sa nomenclature.
- `ecc` : La nomenclature se choisit par une méthode de sélection (quantité, date, version de fabrication).
- `s4` : La nomenclature se choisit toujours par la version de fabrication, qui devient obligatoire. SAP fournit un programme pour créer les versions manquantes pendant la migration. Source : blog SAP citant la note 2268088, à vérifier.
- `impact` : moyen, de faible, `precision` : selon la part de fabrication
- `dp` : Pour un site qui fabrique ou assemble, faire compter en cadrage les articles sans version de fabrication : c'est une tâche de données à part, avant la première migration à blanc.
- `exemple` : Le kit vanne KV-500 (fictif), assemblé dans TN20 : 1 vanne VC-500, 2 joints, 1 notice. En S/4HANA, Ternova crée une version de fabrication par kit. Sans elle, l'ordre d'assemblage ne trouve pas les composants.
- `lien` : « Voir le flux Plan-to-Produce » → `schemas/flux-ptp.html`

### Objet 4 · Les données d'entrepôt (`id: entrepot`)

- `nom` : Données d'entrepôt
- `nomSap` : Warehouse master data (storage types, storage bins, warehouse product)
- `quoi` : La description de l'entrepôt et de la façon d'y traiter chaque article. Le plan des lieux (types de magasin, sections, **Emplacement**s, zones d'activité, portes), plus les données d'entrepôt de chaque produit.
- `possede` : Le responsable de l'entrepôt, avec le key user EWM. Le relevé des emplacements est une tâche de terrain.
- `niveau` : Numéro d'entrepôt.
- `parties` :
  - `type` · Type de magasin · Numéro d'entrepôt · Une partie de l'entrepôt avec ses règles : rayonnage palettes, petites pièces, zone de quai.
  - `section` · Section · Type de magasin · Un sous-ensemble du type (pièces à forte rotation, par exemple).
  - `emplacement` · Emplacement · Type de magasin · L'adresse précise (allée, colonne, niveau), avec sa capacité.
  - `zone` · Zone d'activité · Numéro d'entrepôt · Un groupe d'emplacements pour organiser le travail (prélèvement, inventaire).
  - `produit` · Données d'entrepôt du produit · Article et numéro d'entrepôt · Indicateurs de rangement et de prélèvement, unité de manutention (correspond à la vue 6 de la fiche article).
- `erreurs` :
  - Les emplacements de SAP ne correspondent pas aux étiquettes posées sur les racks.
  - Produit non étendu à l'entrepôt : réception impossible dans EWM.
  - Capacités et poids vides : EWM propose un emplacement trop petit, ou aucun.
  - Unité palette absente : la palette est traitée pièce par pièce.
- `ecc` : Avec **LE-WM**, types de magasin et emplacements existent déjà, dans le modèle de LE-WM, et deux vues de la fiche article portent les règles de rangement.
- `s4` : Avec **Stock Room Management**, le modèle reste celui de LE-WM. Avec **EWM**, les données d'entrepôt suivent le modèle d'EWM : plus riche (zones d'activité, portes, Handling Units), et à reprendre. Des outils SAP de reprise depuis LE-WM existent (emplacements, produits, stock), selon une source SAP Press : périmètre et version à vérifier.
- `impact` : fort, de faible, `precision` : selon l'entrepôt
- `lien` : « Voir le choix de l'entrepôt » → `schemas/ecc-entrepot.html`
- `dp` : Le relevé des emplacements prend des semaines sur le terrain. Lui donner un responsable et une date, comme un livrable. Exiger un contrôle physique (étiquette contre SAP) sur un échantillon avant la bascule.
- `exemple` : L'entrepôt EWM TN10 de Ternova (fictif) : un type « rayonnage palettes » de 600 emplacements, un type « petites pièces », une zone de quai. Les 10 palettes de 124 vannes vont en rayonnage palettes.

### Objet 5 · La fiche info-achat et les accords (`id: infoAchat`)

- `nom` : Fiche info-achat et accords
- `nomSap` : Purchasing info record, contracts, scheduling agreements
- `quoi` : Ce qui a été négocié avec un fournisseur pour un article. La fiche info-achat porte le prix, le délai et les tolérances du couple fournisseur / article. Les accords engagent sur la durée : le contrat-cadre (une quantité ou une valeur sur une période) et le programme de livraison (des livraisons planifiées).
- `possede` : Les acheteurs.
- `niveau` : Couple fournisseur / article, par organisation d'achats, et parfois par division.
- `parties` :
  - `info` · Fiche info-achat · Organisation d'achats (et division) · Prix, délai, unité de commande, tolérances.
  - `contrat` · Contrat-cadre · Organisation d'achats · Quantité ou valeur engagée, période, prix.
  - `programme` · Programme de livraison · Organisation d'achats et division · Livraisons planifiées sur une période.
- `erreurs` :
  - Prix périmé : la date de validité est dépassée, la commande sort sans prix ou au mauvais prix.
  - Fiche créée dans une autre organisation d'achats : elle n'est pas trouvée.
  - Contrat expiré le jour de la bascule : il faut le recréer en urgence.
  - Unité de commande différente de celle de la fiche article, sans conversion.
- `ecc` : Fiche info-achat, contrats et programmes de livraison. Remises de fin d'année fournisseurs par accords de ristourne (règlement ultérieur).
- `s4` : La fiche info-achat et les accords ne changent pas de principe. Les prix calculés dans les documents sont stockés dans une nouvelle table (PRCD_ELEMENTS remplace KONV, note SAP 2267308) : les rapports et le code spécifique qui lisent les prix sont à reprendre. Les accords de ristourne sont remplacés par les contrats de conditions et le **Settlement Management** (article SAP 2815535 ; application aux achats à vérifier pour la version cible).
- `impact` : moyen
- `dp` : Faire reprendre les prix et contrats en vigueur à la date de bascule, pas l'historique. Demander la liste des contrats qui expirent dans les trois mois autour de la bascule. Si l'entreprise négocie des remises de fin d'année avec ses fournisseurs, en faire un sujet de conception à part.
- `exemple` : Fiche info-achat : fournisseur de vannes et VC-500, organisation TA01, 500 € la pièce, délai de 15 jours, tolérance de 2 %. Contrat-cadre : 5 000 vannes sur douze mois (fictif). Les 1 240 vannes sont une commande sur ce contrat.
- `lien` : « Voir l'étape Commande au fournisseur » → `schemas/flux-p2p.html?etape=2`

### Le test qui échoue (`scenario`)

- `titre` : Le test qui échoue
- `intro` : Recette de Ternova (fictive), réception des 1 240 vannes avec EWM. Le paramétrage est bon. Le test échoue quand même. Suivez la vanne.
- `etapes` :
  1. `vue: achats` · `statut: ok` · La commande de 1 240 vannes se crée : vue achats remplie dans TN10, prix trouvé dans la fiche info-achat.
  2. `vue: base` · `statut: ok` · La livraison entrante arrive : 10 palettes de 124, l'unité palette existe.
  3. `vue: comptabilite` · `statut: ok` · L'entrée de marchandises passe : la classe de valorisation donne le compte de stock, 620 000 €.
  4. `vue: qualite` · `statut: ok` · Le contrôle libère le stock.
  5. `vue: entrepot` · `statut: ko` · Le rangement bloque : la vue entrepôt n'a pas d'indicateur de rangement. EWM ne propose aucun emplacement. Les 10 palettes restent au quai.
- `conclusion` : L'anomalie est ouverte contre l'équipe EWM, qui cherche dans le paramétrage pendant deux jours. La cause est une donnée : un champ vide dans la fiche de la vanne. Corrigée en une minute.
- `dp` : Dans chaque revue d'anomalies, poser la question : donnée, paramétrage ou programme ? Et faire passer un contrôle de complétude des fiches avant chaque campagne de tests. Deux jours perdus par anomalie, multipliés par cinquante anomalies, c'est le planning de la recette.

---

## 2. Content in English

### Header

- `titre`: Logistics master data
- `sousTitre`: The valve record, and everything around it
- `intro`: The flows show the valve moving. Here, we open its record. One record, filled in by six or seven business teams, each at its own organizational level. Around it: the supplier, the negotiated price, the kit's bill of materials, the place in the warehouse. Most defects at a logistics go-live come from one of these data, wrong or missing. Click a view or an object.
- `exemple`: Running example: the fuel valve at Ternova (fictitious). Codes and figures are fictitious.

### Object 1 · The material master (`id: article`)

- `nom`: Material master
- `nomSap`: Material master ("product" in the Fiori apps)
- `quoi`: A material's identity card. One record per material, split into views. Each view serves a business team and is filled in at an organizational level: the description applies to the whole group, the purchasing lead time to a plant, the putaway rule to a warehouse.
- `possede`: A central **Data owner** for basic data, then each business team for its view: purchasing, sales, planning, warehouse, quality, accounting. A master data team often centralizes creation.
- `niveau`: From the client (basic data) to the warehouse number (warehouse data), depending on the view.
- `erreurs`:
  - A view is missing in a plant: the order, delivery or goods receipt is rejected.
  - Wrong unit of measure or missing alternative unit (the pallet of 124): every quantity is wrong.
  - Empty weight and volume: the warehouse cannot compute capacities, transport cannot plan loads.
  - Missing valuation class: goods receipt finds no stock account.
  - Batch management decided after stock was loaded: no traceability on the loaded stock.
- `ecc`: Material master in views, material number of up to 18 characters. The Material Ledger is optional. With LE-WM, two "warehouse management" views in the record.
- `s4`: Same record, same main views. The number can go up to 40 characters, but the feature is off by default and affects interfaces (SAP Note 2267140, secondary sources: to be checked). A few planning fields are removed (SAP Note 2267246, to be checked for the target release). The accounting view relies on the **Material Ledger**, which is mandatory. The **Fiori** apps speak of "product". With EWM, the warehouse data of the product is managed on the EWM side (see the "Warehouse data" object).
- `impact`: medium
- `dp`: Track completeness per view, not per record: a record "created" without its warehouse view blocks the flow as much as a missing record. Ask early for the decision on the long number: it affects interfaces and external partners. Require a named data owner on the business side.
- `exemple`: Record VC-500 "Fuel valve" (fictitious). Base unit: piece. Handling unit: pallet of 124. Extended to TN10 (stock), TN20 (kits) and EWM warehouse number TN10.

#### The eight views of the material master (`objets.article.vues[]`)

**View 1 · Basic data (`id: base`)**
- `niveau`: Client: the same for the whole group.
- `quiRemplit`: The master data team, with the data owner.
- `champs`: description; base unit; alternative units (box, pallet); material group; weight and volume; division (product line).
- `casseSi`: A wrong unit here makes every quantity wrong, in every flow. Empty weights block the warehouse's capacity checks.
- `dp`: The most shared view, so the most watched. A fix here after go-live affects every site.
- `lienFlux`: none

**View 2 · Purchasing (`id: achats`)**
- `niveau`: Plant.
- `quiRemplit`: The buyer or the MRP controller.
- `champs`: purchasing group; order unit; goods receipt processing time; delivery tolerances (over and under); info record required.
- `casseSi`: Without a purchasing view in the plant, the order rejects the material. A tolerance that is too tight blocks goods receipt at the smallest gap.
- `dp`: Before each test campaign, have someone check that the scenario's materials have their purchasing view in the right plant.
- `lienFlux`: "See the Purchase order step" → `schemas/flux-p2p-en.html?etape=2`

**View 3 · Sales (`id: ventes`)**
- `niveau`: Sales organization and channel, plus some data per plant.
- `quiRemplit`: Sales administration.
- `champs`: delivering plant; loading group; item category group; minimum order quantity; tax data.
- `casseSi`: Without a delivering plant or loading group, SAP finds no shipping point: the delivery is not created.
- `dp`: Each sales channel needs its sales view. Count the material / channel pairs to migrate: it is often more than expected.
- `lienFlux`: "See the Outbound delivery step" → `schemas/flux-o2c-en.html?etape=3`

**View 4 · Planning (`id: planification`)**
- `niveau`: Plant, and MRP area if a storage location is planned separately.
- `quiRemplit`: The planner or the MRP controller.
- `champs`: MRP type; procurement type (buy or make); lot size; lead time; safety stock; profit center.
- `casseSi`: A wrong procurement type buys what you make, or the reverse. A wrong lead time shifts every order proposal.
- `dp`: Planning parameters are best tuned after a few weeks of live use. Plan a review during hypercare, with the planner.
- `lienFlux`: "See the MRP step" → `schemas/flux-ptp-en.html?etape=2`

**View 5 · Storage (`id: stockage`)**
- `niveau`: Plant and storage location.
- `quiRemplit`: Site logistics.
- `champs`: proposed storage location; storage conditions; shelf life; **Batch** management.
- `casseSi`: Batch management switched on after stock is loaded makes traceability impossible on that stock.
- `dp`: The "batch or no batch" decision is made in Explore. In Realize, it costs rework of records, stock and tests.
- `lienFlux`: none

**View 6 · Warehouse (`id: entrepot`)**
- `niveau`: Warehouse number.
- `quiRemplit`: The warehouse manager, with the EWM key user.
- `champs`: putaway indicator (which rule picks the bin); stock removal indicator; handling unit (pallet of 124); weight and volume used for capacities.
- `casseSi`: Without a putaway indicator, EWM receives the goods but proposes no bin: the pallet stays on the dock.
- `dp`: The view most often forgotten, because it is filled in separately (in EWM). Include it in the record completeness indicator.
- `lienFlux`: "See the Putaway step" → `schemas/flux-reception-en.html?etape=5`

**View 7 · Quality (`id: qualite`)**
- `niveau`: Plant.
- `quiRemplit`: Quality.
- `champs`: active inspection types (at goods receipt, for example); certificate required.
- `casseSi`: Inspection not active: stock goes to unrestricted use unchecked. Inspection active without complete configuration: stock stays blocked.
- `dp`: Have at least one rejection case tested. A regulated material set up wrongly here is an audit risk, not just blocked stock.
- `lienFlux`: "See the Quality inspection step" → `schemas/flux-p2p-en.html?etape=4`

**View 8 · Accounting (`id: comptabilite`)**
- `niveau`: Valuation area (usually the plant).
- `quiRemplit`: Controlling and accounting.
- `champs`: valuation class (it gives the stock account); standard or moving average price; price; costing data.
- `casseSi`: Without a valuation class, goods receipt is rejected. A wrong price distorts stock value and margin.
- `dp`: Have controlling sign off the migration prices: they make the opening stock value.
- `lienFlux`: "See the Goods receipt step" → `schemas/flux-p2p-en.html?etape=3`

### Object 2 · The Business Partner (`id: bp`)

- `nom`: Business Partner
- `nomSap`: Business Partner (BP)
- `quoi`: The single record of a partner: supplier, customer, or both. A general part (name, address, bank), then roles, each with its own data.
- `possede`: Accounts payable and sales administration, often with a master data team. Purchasing for purchasing data.
- `niveau`: Client for general data; company code for accounting data; purchasing organization or sales area for purchasing and sales data.
- `parties`:
  - `general` · General data · Client · Name, address, VAT number, bank details.
  - `fournisseur` · Supplier role · Company code and purchasing organization · Reconciliation account, payment terms, currency, Incoterms, goods-receipt-based invoice verification.
  - `client` · Customer role · Company code and sales area · Reconciliation account, payment terms, shipping conditions, pricing procedure.
- `erreurs`:
  - Duplicates: the same supplier twice, paid twice or half followed.
  - Wrong bank details: the payment goes to the wrong place.
  - Missing reconciliation account: the invoice cannot be posted.
  - Role missing in a company code or purchasing organization: the order or invoice is rejected.
  - A partner that is both customer and supplier, but created twice with no link.
- `ecc`: Two separate records: vendor and customer, each with its own screens.
- `s4`: The **Business Partner** is mandatory: it replaces the vendor and customer records. In a brownfield, converting the records (**CVI**) is a prerequisite to converting the system (SAP Note 2265093). Keeping the same numbers is recommended, not mandatory. In a greenfield, Business Partners are loaded directly.
- `impact`: high, from medium, `precision`: high in a brownfield
- `dp`: In a brownfield, it is often the critical path: start supplier and customer clean-up months before the conversion. Indicator: number of records failing conversion, every week. Have converted bank details retested before the first payment run.
- `exemple`: The valve supplier (fictitious) is a Business Partner with the supplier role in TN01 and TA01. In Ternova's ECC, it existed twice: a vendor record and a customer record (for invoiced returns). The conversion merges them into one partner with two roles.
- `lien`: "See the Business Partner card" → `schemas/ecc-changements-en.html`

### Object 3 · The bill of materials (`id: nomenclature`)

- `nom`: Bill of materials
- `nomSap`: Bill of materials (BOM)
- `quoi`: The list of a product's components, with their quantities. It tells planning what to buy or make, and production what to consume.
- `possede`: Manufacturing engineering.
- `niveau`: Material and plant, for a given usage (production, sales…).
- `parties`:
  - `entete` · Header · Material and plant · Product made, usage, base quantity, validity dates.
  - `postes` · Items · — · Component, quantity, unit, item category.
  - `version` · Production version · Plant · Links a bill of materials and a routing (the sequence of operations) to make the material.
- `erreurs`:
  - Component without a planning view in the plant: planning does not order it.
  - Wrong base quantity (per 1 or per 100): consumption multiplied by a hundred.
  - Validity dates loaded wrongly: the old version stays active.
  - Missing production version: the production order cannot find its bill of materials.
- `ecc`: The bill of materials is chosen by a selection method (quantity, date, production version).
- `s4`: The bill of materials is always chosen through the production version, which becomes mandatory. SAP provides a program to create missing versions during migration. Source: SAP blog citing Note 2268088, to be checked.
- `impact`: medium, from low, `precision`: depending on how much is manufactured
- `dp`: For a site that manufactures or assembles, have the materials without a production version counted during scoping: it is a data task of its own, before the first mock migration.
- `exemple`: Valve kit KV-500 (fictitious), assembled in TN20: 1 valve VC-500, 2 seals, 1 leaflet. In S/4HANA, Ternova creates one production version per kit. Without it, the assembly order cannot find the components.
- `lien`: "See the Plan-to-Produce flow" → `schemas/flux-ptp-en.html`

### Object 4 · Warehouse data (`id: entrepot`)

- `nom`: Warehouse data
- `nomSap`: Warehouse master data (storage types, storage bins, warehouse product)
- `quoi`: The description of the warehouse and of how each material is handled in it. The site plan (storage types, sections, **Storage bin**s, activity areas, doors), plus the warehouse data of each product.
- `possede`: The warehouse manager, with the EWM key user. The bin survey is field work.
- `niveau`: Warehouse number.
- `parties`:
  - `type` · Storage type · Warehouse number · A part of the warehouse with its rules: pallet racking, small parts, dock area.
  - `section` · Storage section · Storage type · A subset of the type (fast movers, for example).
  - `emplacement` · Storage bin · Storage type · The exact address (aisle, column, level), with its capacity.
  - `zone` · Activity area · Warehouse number · A group of bins used to organize work (picking, counting).
  - `produit` · Warehouse product data · Material and warehouse number · Putaway and stock removal indicators, handling unit (matches view 6 of the material master).
- `erreurs`:
  - SAP bins do not match the labels on the racks.
  - Product not extended to the warehouse: receipt impossible in EWM.
  - Empty capacities and weights: EWM proposes a bin that is too small, or none.
  - Missing pallet unit: the pallet is handled piece by piece.
- `ecc`: With **LE-WM**, storage types and bins already exist, in the LE-WM model, and two material master views carry the putaway rules.
- `s4`: With **Stock Room Management**, the model stays that of LE-WM. With **EWM**, warehouse data follows the EWM model: richer (activity areas, doors, Handling Units), and to be rebuilt. SAP tools to migrate from LE-WM exist (bins, products, stock), according to an SAP Press source: scope and release to be checked.
- `impact`: high, from low, `precision`: depending on the warehouse
- `lien`: "See the warehouse choice" → `schemas/ecc-entrepot-en.html`
- `dp`: The bin survey takes weeks on the floor. Give it an owner and a date, like a deliverable. Require a physical check (label against SAP) on a sample before cutover.
- `exemple`: Ternova's EWM warehouse TN10 (fictitious): a "pallet racking" type with 600 bins, a "small parts" type, a dock area. The 10 pallets of 124 valves go to pallet racking.

### Object 5 · Purchasing info record and agreements (`id: infoAchat`)

- `nom`: Purchasing info record and agreements
- `nomSap`: Purchasing info record, contracts, scheduling agreements
- `quoi`: What was negotiated with a supplier for a material. The info record holds the price, lead time and tolerances of the supplier / material pair. Agreements commit over time: the contract (a quantity or value over a period) and the scheduling agreement (planned deliveries).
- `possede`: Buyers.
- `niveau`: Supplier / material pair, per purchasing organization, sometimes per plant.
- `parties`:
  - `info` · Purchasing info record · Purchasing organization (and plant) · Price, lead time, order unit, tolerances.
  - `contrat` · Contract · Purchasing organization · Committed quantity or value, period, price.
  - `programme` · Scheduling agreement · Purchasing organization and plant · Planned deliveries over a period.
- `erreurs`:
  - Outdated price: the validity date has passed, the order comes out with no price or the wrong one.
  - Record created in another purchasing organization: it is not found.
  - Contract expiring on cutover day: it must be recreated in a hurry.
  - Order unit different from the material master's, with no conversion.
- `ecc`: Info records, contracts and scheduling agreements. Supplier year-end rebates through rebate arrangements (subsequent settlement).
- `s4`: Info records and agreements keep the same principle. Prices calculated in documents are stored in a new table (PRCD_ELEMENTS replaces KONV, SAP Note 2267308): reports and custom code that read prices must be reworked. Rebate arrangements are replaced by condition contracts and **Settlement Management** (SAP article 2815535; application to purchasing to be checked for the target release).
- `impact`: medium
- `dp`: Have prices and contracts valid at cutover date loaded, not history. Ask for the list of contracts expiring within three months around cutover. If the company negotiates year-end rebates with suppliers, make it a design topic of its own.
- `exemple`: Info record: valve supplier and VC-500, organization TA01, €500 per piece, 15-day lead time, 2% tolerance. Contract: 5,000 valves over twelve months (fictitious). The 1,240 valves are a release order against this contract.
- `lien`: "See the Purchase order step" → `schemas/flux-p2p-en.html?etape=2`

### The failing test (`scenario`)

- `titre`: The failing test
- `intro`: Ternova's acceptance test (fictitious), receipt of 1,240 valves with EWM. Configuration is right. The test fails anyway. Follow the valve.
- `etapes`:
  1. `vue: achats` · `statut: ok` · The order for 1,240 valves is created: purchasing view filled in TN10, price found in the info record.
  2. `vue: base` · `statut: ok` · The inbound delivery arrives: 10 pallets of 124, the pallet unit exists.
  3. `vue: comptabilite` · `statut: ok` · Goods receipt posts: the valuation class gives the stock account, €620,000.
  4. `vue: qualite` · `statut: ok` · Inspection releases the stock.
  5. `vue: entrepot` · `statut: ko` · Putaway blocks: the warehouse view has no putaway indicator. EWM proposes no bin. The 10 pallets stay on the dock.
- `conclusion`: The defect is raised against the EWM team, who search the configuration for two days. The cause is data: an empty field in the valve record. Fixed in one minute.
- `dp`: In every defect review, ask: data, configuration or code? And run a record completeness check before each test campaign. Two days lost per defect, times fifty defects, is the acceptance test plan.

---

## 3. Termes du glossaire

Vérifiés le 01/12/2026 dans `glossaire.json` et `glossaire.en.json`.

**Déjà présents, utilisés en gras (FR / EN) :** Data owner, Material Ledger, Fiori, Lot (EN : Batch), Business Partner, CVI, Emplacement (EN : Storage bin), LE-WM, Stock Room Management, EWM, Settlement Management.

Pour le développeur : « **Emplacement**s » et « **Storage bin**s » sont écrits avec un « s » hors du gras ; si le gabarit ne l'accepte pas, écrire « les emplacements (**Emplacement**) » ou retirer le pluriel.

**À créer :**

| Français | Anglais | Cat. | Définition FR | Définition EN | Pour le DP (FR) |
|---|---|---|---|---|---|
| Fiche article | Material master | data | Fiche unique d'un article, remplie par vues (achats, ventes, stockage, comptabilité…), chacune à un niveau de l'organisation. | Single record of a material, filled in views (purchasing, sales, storage, accounting…), each at an organizational level. | Suivre la complétude par vue, pas par fiche. |
| Vue (de la fiche article) | View (material master) | data | Partie de la fiche article remplie par un métier, à un niveau d'organisation. | Part of the material master filled in by one business team, at one organizational level. | Une vue oubliée bloque un flux entier. |
| Fiche info-achat | Purchasing info record | data | Fiche qui relie un fournisseur et un article : prix, délai, tolérances. | Record linking a supplier and a material: price, lead time, tolerances. | Reprendre les prix en vigueur à la bascule, pas l'historique. |
| Contrat-cadre | Contract (outline agreement) | proc | Accord d'achat sur une quantité ou une valeur, pour une période. | Purchasing agreement on a quantity or value, for a period. | Lister les contrats qui expirent autour de la bascule. |
| Programme de livraison | Scheduling agreement | proc | Accord d'achat avec des livraisons planifiées sur une période. | Purchasing agreement with deliveries planned over a period. | — |
| Version de fabrication | Production version | data | Lien entre une nomenclature et une gamme pour fabriquer un article. Obligatoire en S/4HANA. | Link between a bill of materials and a routing to make a material. Mandatory in S/4HANA. | Compter les articles sans version dès le cadrage. |
| Gamme | Routing | data | Suite des opérations pour fabriquer un article. | Sequence of operations to make a material. | — |
| Type de magasin | Storage type | data | Partie d'un entrepôt avec ses propres règles (rayonnage palettes, petites pièces…). | Part of a warehouse with its own rules (pallet racking, small parts…). | — |
| Classe de valorisation | Valuation class | data | Champ de la vue comptabilité qui donne le compte de stock. | Field in the accounting view that gives the stock account. | Sans elle, l'entrée de marchandises est refusée. |
| Unité de mesure | Unit of measure | data | Unité de base de l'article (pièce) et unités alternatives (carton, palette). | Base unit of the material (piece) and alternative units (box, pallet). | Une unité fausse fausse toutes les quantités. |

Les termes de structure (Division, Magasin, Numéro d'entrepôt…) sont proposés dans `donnees-organisation.md`.

---

## 4. Points à vérifier

| Point | Statut |
|---|---|
| Numéro d'article jusqu'à 40 caractères, désactivé par défaut, contraintes sur les interfaces | Sources secondaires (blog SAP Community, IBM, KBA) citant la note 2267140 (non publique) : à vérifier dans la note |
| Champs de planification retirés de la fiche article | Note 2267246 citée par SAP Press : à vérifier pour la version cible |
| Planification par magasin remplacée par les zones MRP | Blog SAP 2016 : à confirmer dans les simplification items |
| Business Partner obligatoire ; CVI préalable à la conversion ; même numéro recommandé, pas obligatoire | Note 2265093 citée par plusieurs sources (catalogue des simplification items, blogs SAP) ; note non lue directement : à vérifier |
| Version de fabrication obligatoire pour la sélection de la nomenclature ; programme de création | Blog SAP citant la note 2268088 : à vérifier |
| PRCD_ELEMENTS remplace KONV pour les prix des documents | Note 2267308 citée par SAP Learning et SAP Community : principe vérifié, note non lue |
| Accords de ristourne remplacés par les contrats de conditions et Settlement Management | Vérifié pour les ventes (portail, schéma 3) ; pour les achats (règlement ultérieur) : sources secondaires et KBA 2815535, à vérifier |
| Données d'entrepôt du produit gérées côté EWM dans EWM embarqué, et leur intégration aux écrans de la fiche article | Sources SAP Learning et SAP Community (transaction EWM dédiée) ; intégration à la fiche article selon la version : à vérifier |
| Outils de reprise LE-WM vers EWM (emplacements, produits, stock) | SAP Press (blog) : périmètre, version et applicabilité à EWM embarqué à vérifier |
| Emplacement EWM de 18 caractères | SAP Learning, lu le 01/12/2026 (non utilisé dans les textes) |
| Application Fiori de la fiche produit (« produit ») | Vérifié en principe (KBA 3405799 cite les applications produit) ; noms exacts à vérifier |

Aucun fait de date (fin de maintenance) dans ce dossier.

---

## 5. Sources

Lues le 01/12/2026.

- Blog SAP Community, « The long material number in SAP S/4HANA… » : https://community.sap.com/t5/enterprise-resource-planning-blogs-by-sap/the-long-material-number-in-sap-s-4hana-and-the-industry-specific-dimp-lama/ba-p/13308296
- IBM Support, numéro d'article long : https://www.ibm.com/support/pages/node/1098081
- SAP KBA 3694495 (aperçu public) : https://userapps.support.sap.com/sap/support/knowledge/en/3694495
- SAP Press, « Logistics master data simplifications in SAP S/4HANA » : https://blog.sap-press.com/logistics-master-data-simplifications-in-sap-s4hana
- Blog SAP, « Simplification item: Storage location MRP » : https://blogs.sap.com/2016/05/18/simplification-item-storage-location-mrp/
- Blog SAP, « Business partner approach in SAP S/4HANA » : https://blogs.sap.com/2018/01/18/business-partner-approach-in-sap-s4hana/
- SAP Learning, « Working with Business Partners in SAP S/4HANA » : https://learning.sap.com/learning-journeys/exploring-functions-and-innovation-in-sap-s-4hana-sourcing-and-procurement/working-with-business-partners-in-sap-s-4hana_fbf39423-74f9-4851-bf8b-6a79ebd8cb73
- Blog SAP, « How to create production versions for our journey to SAP S/4HANA » : https://blogs.sap.com/2020/04/14/how-to-create-production-versions-for-our-journey-to-sap-s-4hana/
- SAP Learning, « Simplifications to the Data Model for SAP S/4HANA Sales » (PRCD_ELEMENTS) : https://learning.sap.com/learning-journeys/exploring-functions-and-innovations-in-sap-s-4hana-sales/identifying-data-model-simplifications-in-sap-s-4hana_fd1c3867-7016-40f1-9e98-3d44a5e81f25
- SAP KBA 2815535, FAQ Condition Contract Management (aperçu) : https://userapps.support.sap.com/sap/support/knowledge/en/2815535
- SAP Learning, « Maintaining Master Data for SAP EWM » : https://learning.sap.com/courses/processes-in-sap-s-4hana-ewm/maintaining-master-data-for-sap-ewm
- SAP Learning, « Outlining Warehouse Structures » : https://learning.sap.com/courses/processes-in-sap-s-4hana-ewm/outlining-warehouse-structures
- SAP Press, « Migrating from SAP WM to embedded EWM in SAP S/4HANA » : https://blog.sap-press.com/migrating-from-sap-wm-to-embedded-ewm-in-sap-s/4hana
- SAP KBA 3405799 (applications produit, aperçu) : https://userapps.support.sap.com/sap/support/knowledge/en/3405799
- Portail : `contenus/ecc-vs-s4hana.md` (Business Partner, CVI, Settlement Management), `contenus/entrepot-ewm.md` (palettes de 124, rangement), `contenus/manques-portail.md` (exemple du test qui échoue).
