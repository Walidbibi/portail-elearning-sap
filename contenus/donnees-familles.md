# Les trois familles de données : la page d'entrée du lot « Données »

Dossier de contenu de l'expert SAP, 01/12/2026. Décision de Walid du 01/12/2026 : lot « Données », sujets 10, 1 et 2 de `contenus/manques-portail.md`, en trois pages : une page d'entrée (ce dossier) et deux schémas interactifs (`contenus/donnees-organisation.md`, `contenus/donnees-base.md`).

Exemple fil rouge : la vanne de carburant (1 240 vannes à 500 € reçues, 12 vendues à 900 €), chez **Ternova**, distributeur de pièces fictif, en ECC depuis 2009 et converti en S/4HANA (scénario brownfield du portail). Ternova passe ensuite à EWM embarqué, comme le dit la dernière étape de sa frise. Tous les codes, noms de sites et chiffres sont fictifs. Les trois pages du lot utilisent la même entreprise et les mêmes codes.

---

## 0. Forme et champs pour le développeur

### Ce que montre la page

Un schéma court, en trois étages empilés, lu de bas en haut :

1. En bas, **organisationnelle** : la charpente.
2. Au milieu, **de base** : les fiches durables, posées sur la charpente.
3. En haut, **transactionnelle** : les documents du quotidien, qui combinent les deux étages du dessous.

À côté de la pile, un encadré à part, en pointillés : **le paramétrage**, qui n'est pas une donnée mais qu'on confond souvent avec elle.

Sous la pile, un second bloc interactif : **« Anatomie d'une commande d'achat »**. La commande de 1 240 vannes est dessinée comme un formulaire. Chaque champ porte la couleur de sa famille. Un clic sur un champ dit d'où il vient.

Version téléphone : les trois étages deviennent trois blocs à déplier, dans l'ordre bas vers haut ; l'anatomie devient une liste de champs.

### Éléments cliquables

| Élément | Au clic |
|---|---|
| Chaque étage (3) | Popup de la famille : rubriques `quoi`, `qui`, `frequence`, `reprise`, `risque`, `exemples`, `vanne`, `dp`, puis le bouton `lien` vers la page détaillée (organisation, base) ou vers la frise concernée (transactionnelle). |
| L'encadré « Paramétrage » | Popup, mêmes rubriques. |
| Chaque champ de la commande (10) | Petite popup : `famille`, `vientDe`, `siFaux`. |
| Bouton « Dans quel ordre ? » sous la pile | Popup `ordre` : les familles se créent et se reprennent de bas en haut. |

Précédent / Suivant parcourt les trois étages puis le paramétrage. Les couleurs des familles viennent de la palette `--c0` à `--c5` de `theme.css` (choix à faire par `ux-ui`) ; l'ambre `--jalon` reste réservé au repère de la vanne, s'il apparaît.

### Champs JSON proposés

```
entete      : { titre, sousTitre, intro, exemple }
familles[]  : { id, nom, nomCourt, image, quoi, qui, frequence, reprise,
                risque, exemples[], vanne, dp, lien: { libelle, href } }
parametrage : mêmes champs que familles[] (id "param")
ordre       : { titre, texte, etapes[] }
anatomie    : { titre, intro, document, champs[]: { id, libelle, valeur,
                famille, vientDe, siFaux } , conclusion }
```

`famille` vaut `org`, `base`, `trans` ou `param`. Le gras `**terme**` n'est utilisé que pour des termes présents au glossaire, ou listés en section 3 (à créer avant la mise en page, sinon `verifier.mjs` les refuse).

---

## 1. Contenu en français

### En-tête

- `titre` : Les trois familles de données
- `sousTitre` : Sur quoi tournent les flux
- `intro` : Les flux du portail montrent la vanne qui bouge. Ils tournent sur trois familles de données qui ne se ressemblent pas. La charpente de l'entreprise, les fiches durables, les documents du quotidien. Elles n'ont ni le même propriétaire, ni le même rythme, ni la même façon d'arriver dans S/4HANA. Les confondre, c'est mal chiffrer la migration et mal lire un test qui échoue.
- `exemple` : Exemple fil rouge : Ternova (fictif), distributeur de pièces, et la vanne de carburant. Codes et chiffres fictifs.

### Famille 1 · Organisationnelle (`id: org`)

- `nom` : Données organisationnelles
- `nomCourt` : La charpente
- `image` : Le plan de l'immeuble : on le dessine avant d'emménager, et on ne déplace pas un mur porteur un lundi matin.
- `quoi` : La structure de l'entreprise dans SAP : sociétés, divisions, magasins, entrepôts, organisations d'achats et de ventes. Chaque fiche et chaque document s'y rattache. Une commande sans division n'existe pas.
- `qui` : Conçue en Explore par l'architecte de la solution, les process owners et la finance. Validée en **Design authority**. Créée par le paramétrage, puis transportée de développement en test, puis en production. Dans un roll-out, le **Core model** en fixe les règles ; le site ajoute ses propres niveaux.
- `frequence` : Rarement. Ajouter un site arrive quelques fois par an au plus. Fusionner ou découper deux niveaux est un projet à part entière.
- `reprise` : Ne se migre pas. Elle se paramètre et voyage par **Transport**, comme les règles du système.
- `risque` : Une structure décidée tard, ou remise en cause en Realize, bloque tout le reste : les fiches, les autorisations, les interfaces et le reporting s'appuient dessus. Après le démarrage, la changer coûte un projet.
- `exemples` :
  - Société : Ternova France (TN01)
  - Division : Entrepôt central (TN10)
  - Magasins : Pièces (0001) et Quarantaine (0002)
  - Numéro d'entrepôt EWM : TN10
  - Organisation d'achats centrale (TA01), point d'expédition du quai (TN1E)
- `vanne` : La vanne est stockée dans la division TN10, magasin Pièces. Sans cette division, impossible de créer la fiche de la vanne pour ce site.
- `dp` : Faire figer la structure par la design authority avant de lancer la migration et les autorisations. En faire un jalon du planning, signé par la finance et la logistique. Tout changement après ce jalon passe en **Change request**.
- `lien` : « Voir la structure organisationnelle » → `schemas/donnees-organisation.html`

### Famille 2 · De base (`id: base`)

- `nom` : Données de base
- `nomCourt` : Les fiches
- `image` : Le répertoire de l'immeuble : qui habite où, qui livre quoi. Il change de temps en temps, et une erreur dedans fait sonner chez le mauvais voisin.
- `quoi` : Les fiches durables qui décrivent ce que l'entreprise achète, stocke, fabrique et vend, et avec qui. Fiche article, **Business Partner** (fournisseur, client), **Nomenclature**, fiche info-achat, contrats, emplacements d'entrepôt.
- `qui` : Créées par le métier : achats, ventes, méthodes, entrepôt, comptabilité, chacun pour sa partie. Sous la responsabilité d'un **Data owner** par objet. Pendant le projet, elles arrivent par la migration ; après le démarrage, le métier les crée au fil de l'eau.
- `frequence` : De temps en temps. De nouvelles fiches chaque semaine, des modifications (prix, délais, emplacements) chaque mois.
- `reprise` : Se migre. Extraction, nettoyage, **Mapping**, chargement, **Réconciliation**, sur plusieurs cycles de **Migration à blanc**. En brownfield, elles sont converties avec le système, mais il faut les nettoyer avant.
- `risque` : Une fiche fausse ou incomplète bloque un flux alors que le paramétrage est bon. C'est la première cause d'anomalies d'un démarrage logistique : unité de mesure, poids, type d'approvisionnement, emplacement, prix.
- `exemples` :
  - Fiche article de la vanne, avec ses vues achats, stockage, entrepôt, comptabilité
  - Business Partner du fournisseur de vannes
  - Nomenclature du kit vanne (une vanne, deux joints, une notice)
  - Fiche info-achat : 500 € la vanne, délai de 15 jours
  - Emplacements de l'entrepôt central
- `vanne` : La fiche de la vanne existe une fois, puis s'étend à chaque division, magasin et entrepôt où la vanne vit.
- `dp` : Exiger un data owner nommé par objet, côté métier. Suivre un indicateur simple chaque semaine : la part de fiches complètes pour les flux à tester. Un test qui échoue « sans raison » vient souvent d'une fiche, pas du paramétrage.
- `lien` : « Voir les données de base logistiques » → `schemas/donnees-base.html`

### Famille 3 · Transactionnelle (`id: trans`)

- `nom` : Données transactionnelles
- `nomCourt` : Les documents
- `image` : Le courrier de l'immeuble : des centaines de lettres par jour, chacune adressée à partir du répertoire.
- `quoi` : Les documents du quotidien, qui racontent ce qui s'est passé. **Commande d'achat**, **Livraison entrante**, **Document article**, tâche d'entrepôt, facture, écriture comptable. Chacun combine la charpente et les fiches, et y ajoute une quantité, une date, un prix.
- `qui` : Créées chaque jour par les utilisateurs, les interfaces et les traitements automatiques (calcul des besoins, par exemple).
- `frequence` : En continu. Des centaines à des milliers de documents par jour dans un domaine logistique.
- `reprise` : Dépend du scénario. En greenfield, seules les **Données ouvertes** se reprennent, au moment de la bascule : stock, commandes non soldées, livraisons en cours. En brownfield, tout l'historique est converti avec le système. En bluefield, on choisit ce qu'on garde.
- `risque` : Une donnée ouverte mal soldée ou mal reprise se voit dès le lundi : livraison en double, stock faux, facture bloquée. Le volume d'historique allonge aussi la durée de la bascule.
- `exemples` :
  - Commande d'achat de 1 240 vannes
  - Livraison entrante et entrée de marchandises
  - Tâches d'entrepôt de rangement
  - Commande client de 12 vannes, livraison sortante, facture
  - Écritures comptables : 620 000 € de stock à l'entrée
- `vanne` : Chaque mouvement de la vanne crée un document. Le flux P2P en montre six, de la demande d'achat au paiement.
- `dp` : Faire lister les données ouvertes dans le **Runbook**, avec un responsable par type. Faire signer leur réconciliation par le métier pendant la bascule. Arbitrer tôt la reprise d'historique : elle pèse sur la fenêtre de coupure et sur le coût.
- `lien` : « Voir la frise greenfield (migration de données) » → `frises/greenfield.html`

### À part · Le paramétrage (`id: param`)

- `nom` : Le paramétrage
- `nomCourt` : Les règles
- `image` : Le règlement de l'immeuble : il dit comment on vit dedans, mais ce n'est le nom de personne.
- `quoi` : Les règles du système, pas des données de l'entreprise. Types de commande, règles de détermination des comptes, stratégies de rangement, contrôles de disponibilité. La structure organisationnelle se crée elle aussi par le paramétrage.
- `qui` : Les consultants de l'intégrateur, à partir des décisions des ateliers **Fit-to-standard**.
- `frequence` : Figé au démarrage. Ensuite, chaque changement suit le circuit des transports et des tests.
- `reprise` : Ne se migre pas. Il voyage par **Transport**, de développement en test, puis en production. En brownfield, il est converti avec le système et ajusté.
- `risque` : La confusion entre donnée et règle. « Le paramétrage est faux » quand c'est la fiche, ou l'inverse : on corrige au mauvais endroit et le défaut revient. Exemple : la stratégie de rangement est une règle ; l'indicateur qui l'affecte à la vanne est une donnée de la fiche.
- `exemples` :
  - Le type de commande d'achat « standard »
  - La règle qui envoie l'entrée de marchandises au compte de stock
  - La stratégie de rangement « palette complète en rayonnage »
- `vanne` : Le paramétrage dit comment ranger une palette. La fiche de la vanne dit quelle règle s'applique à elle.
- `dp` : Dans chaque revue d'anomalies, demander : donnée, paramétrage ou programme ? Le correctif, son responsable et son délai en dépendent. Une donnée se corrige en production le jour même ; un paramétrage demande un transport et un test.
- `lien` : aucun

### Dans quel ordre ? (`ordre`)

- `titre` : Dans quel ordre ?
- `texte` : De bas en haut, toujours. On ne crée pas une fiche pour une division qui n'existe pas. On ne passe pas une commande pour un article sans vue achats dans la division. Le même ordre vaut pour la migration et pour la bascule.
- `etapes` :
  1. La structure organisationnelle et le paramétrage arrivent par transport, avant toute migration.
  2. Les données de base se chargent ensuite : Business Partners, articles, puis ce qui en dépend (nomenclatures, fiches info-achat, contrats).
  3. Les données ouvertes se chargent en dernier, pendant la bascule : stock, commandes en cours, livraisons.

### Anatomie d'une commande d'achat (`anatomie`)

- `titre` : Anatomie d'une commande d'achat
- `intro` : La commande de 1 240 vannes de Ternova (fictive). Un acheteur ne saisit que trois ou quatre champs. Le reste vient des deux étages du dessous. Cliquez sur un champ pour voir d'où il vient.
- `document` : Commande d'achat · Ternova France · 1 240 vannes de carburant

| `id` | `libelle` | `valeur` | `famille` | `vientDe` | `siFaux` |
|---|---|---|---|---|---|
| `societe` | Société | TN01 · Ternova France | org | De l'organisation d'achats et de la division. L'acheteur ne la choisit pas. | La dette du fournisseur part dans les comptes d'une autre entité juridique. |
| `orgAchats` | Organisation d'achats | TA01 · Achats centraux | org | Du profil de l'acheteur. Elle dit qui négocie et sous quelles conditions. | Les prix et conditions négociés ne sont pas trouvés. |
| `division` | Division | TN10 · Entrepôt central | org | Saisie ou proposée par la demande d'achat. Elle dit où la vanne sera reçue. | La vanne arrive dans le mauvais site, ou la commande refuse l'article. |
| `magasin` | Magasin | 0001 · Pièces | org | Proposé par la fiche article ou saisi. | Le stock apparaît dans le mauvais magasin, ou l'entrepôt ne reçoit pas l'annonce. |
| `fournisseur` | Fournisseur | Business Partner du fournisseur de vannes (fictif) | base | De la fiche Business Partner, rôle fournisseur. Elle apporte adresse, conditions de paiement, devise. | Mauvaise adresse de commande, paiement à la mauvaise échéance. |
| `article` | Article | Vanne de carburant | base | De la fiche article. Elle apporte la désignation, l'unité, le groupe de marchandises. | Unité de commande fausse : on commande des cartons au lieu de pièces. |
| `prix` | Prix | 500 € la vanne | base | De la fiche info-achat ou du contrat, proposé automatiquement. | Prix faux ; l'écart se découvre à la facture du fournisseur. |
| `quantite` | Quantité | 1 240 vannes | trans | Saisie par l'acheteur ou reprise du calcul des besoins. Propre à cette commande. | Rupture ou surstock : c'est une décision, pas une donnée de base. |
| `date` | Date de livraison | Calculée : date du jour + 15 jours | trans | Propre à la commande, calculée à partir du délai de la fiche info-achat. | Le calcul des besoins et l'entrepôt attendent la marchandise au mauvais moment. |
| `typeCommande` | Type de commande | Commande standard | param | Du paramétrage. Il fixe les règles : numérotation, champs obligatoires, contrôles. | Hors du champ du métier : un défaut ici se corrige par transport. |

- `conclusion` : Trois champs saisis, sept hérités. Une commande juste demande une charpente juste et des fiches justes. Quand une commande « sort fausse », regardez d'abord d'où vient le champ en cause.

---

## 2. Content in English

### Header

- `titre`: The three kinds of data
- `sousTitre`: What the flows run on
- `intro`: The portal's flows show the valve moving. They run on three kinds of data that look nothing alike: the company's framework, the long-lived records, the day-to-day documents. They do not have the same owner, the same pace, or the same way into S/4HANA. Mixing them up means a badly sized migration and a failing test read the wrong way.
- `exemple`: Running example: Ternova (fictitious), a parts distributor, and the fuel valve. Codes and figures are fictitious.

### Kind 1 · Organizational (`id: org`)

- `nom`: Organizational data
- `nomCourt`: The framework
- `image`: The building's floor plan: you draw it before moving in, and you do not move a load-bearing wall on a Monday morning.
- `quoi`: The company's structure in SAP: company codes, plants, storage locations, warehouses, purchasing and sales organizations. Every record and every document hangs on it. A purchase order without a plant does not exist.
- `qui`: Designed in Explore by the solution architect, the process owners and finance. Approved by the **Design authority**. Created through configuration, then transported from development to test, then to production. In a roll-out, the **Core model** sets the rules; the site adds its own units.
- `frequence`: Rarely. Adding a site happens a few times a year at most. Merging or splitting two units is a project in itself.
- `reprise`: Not migrated. It is configured and moves by **Transport**, like the system rules.
- `risque`: A structure decided late, or reopened in Realize, blocks everything else: records, authorizations, interfaces and reporting rest on it. After go-live, changing it costs a project.
- `exemples`:
  - Company code: Ternova France (TN01)
  - Plant: Central warehouse (TN10)
  - Storage locations: Parts (0001) and Quarantine (0002)
  - EWM warehouse number: TN10
  - Central purchasing organization (TA01), dock shipping point (TN1E)
- `vanne`: The valve is stored in plant TN10, Parts storage location. Without that plant, the valve record cannot be created for this site.
- `dp`: Have the design authority freeze the structure before migration and authorizations start. Make it a milestone in the plan, signed off by finance and logistics. Any change after that milestone goes through a **Change request**.
- `lien`: "See the organizational structure" → `schemas/donnees-organisation-en.html`

### Kind 2 · Master data (`id: base`)

- `nom`: Master data
- `nomCourt`: The records
- `image`: The building's directory: who lives where, who delivers what. It changes now and then, and a mistake in it rings the wrong neighbour's bell.
- `quoi`: The long-lived records that describe what the company buys, stores, makes and sells, and with whom. Material master, **Business Partner** (supplier, customer), **Bill of materials**, purchasing info record, contracts, warehouse storage bins.
- `qui`: Created by the business: purchasing, sales, engineering, warehouse, accounting, each for its own part. Under a named **Data owner** per object. During the project they arrive through migration; after go-live the business creates them as needed.
- `frequence`: Now and then. New records every week, changes (prices, lead times, bins) every month.
- `reprise`: Migrated. Extraction, cleansing, **Mapping**, load, **Reconciliation**, over several rounds of **Mock migration**. In a brownfield they are converted with the system, but they must be cleansed first.
- `risque`: A wrong or incomplete record blocks a flow even though the configuration is right. It is the first cause of defects at a logistics go-live: unit of measure, weight, procurement type, storage bin, price.
- `exemples`:
  - Valve material master, with its purchasing, storage, warehouse and accounting views
  - Business Partner of the valve supplier
  - Bill of materials of the valve kit (one valve, two seals, one leaflet)
  - Purchasing info record: €500 per valve, 15-day lead time
  - Storage bins of the central warehouse
- `vanne`: The valve record exists once, then is extended to each plant, storage location and warehouse where the valve lives.
- `dp`: Require a named data owner per object, on the business side. Track one simple indicator every week: the share of complete records for the flows under test. A test that fails "for no reason" often comes from a record, not from configuration.
- `lien`: "See logistics master data" → `schemas/donnees-base-en.html`

### Kind 3 · Transactional (`id: trans`)

- `nom`: Transactional data
- `nomCourt`: The documents
- `image`: The building's mail: hundreds of letters a day, each addressed from the directory.
- `quoi`: The day-to-day documents that record what happened. **Purchase order**, **Inbound delivery**, **Material document**, warehouse task, invoice, accounting entry. Each combines the framework and the records, and adds a quantity, a date, a price.
- `qui`: Created every day by users, interfaces and automatic runs (material requirements planning, for example).
- `frequence`: Continuously. Hundreds to thousands of documents a day in a logistics domain.
- `reprise`: Depends on the scenario. In a greenfield, only **Open items** are loaded, during cutover: stock, open orders, deliveries in progress. In a brownfield, the full history is converted with the system. In a bluefield, you choose what to keep.
- `risque`: An open item badly closed or badly loaded shows on Monday: duplicate delivery, wrong stock, blocked invoice. The volume of history also lengthens cutover.
- `exemples`:
  - Purchase order for 1,240 valves
  - Inbound delivery and goods receipt
  - Putaway warehouse tasks
  - Sales order for 12 valves, outbound delivery, invoice
  - Accounting entries: €620,000 of stock at goods receipt
- `vanne`: Every movement of the valve creates a document. The P2P flow shows six, from purchase requisition to payment.
- `dp`: Have the open items listed in the **Runbook**, with an owner per type. Have the business sign off their reconciliation during cutover. Decide early on loading history: it weighs on the downtime window and on cost.
- `lien`: "See the greenfield scenario (data migration)" → `frises/greenfield.html?lang=en`

### Apart · Configuration (`id: param`)

- `nom`: Configuration
- `nomCourt`: The rules
- `image`: The building's house rules: they say how people live there, but they name no one.
- `quoi`: The system's rules, not company data. Order types, account determination rules, putaway strategies, availability checks. The organizational structure is itself created through configuration.
- `qui`: The integrator's consultants, based on the decisions of the **Fit-to-standard** workshops.
- `frequence`: Frozen at go-live. After that, every change follows the transport and test path.
- `reprise`: Not migrated. It moves by **Transport**, from development to test, then to production. In a brownfield, it is converted with the system and adjusted.
- `risque`: Confusing data with rules. "The configuration is wrong" when the record is, or the reverse: the fix lands in the wrong place and the defect comes back. Example: the putaway strategy is a rule; the indicator that assigns it to the valve is data on the record.
- `exemples`:
  - The "standard" purchase order type
  - The rule that posts the goods receipt to the stock account
  - The putaway strategy "full pallet to racking"
- `vanne`: Configuration says how to put away a pallet. The valve record says which rule applies to it.
- `dp`: In every defect review, ask: data, configuration or code? The fix, its owner and its lead time depend on it. Data is fixed in production the same day; configuration needs a transport and a test.
- `lien`: none

### In what order? (`ordre`)

- `titre`: In what order?
- `texte`: Bottom up, always. You cannot create a record for a plant that does not exist. You cannot order a material that has no purchasing view in the plant. The same order applies to migration and to cutover.
- `etapes`:
  1. The organizational structure and configuration arrive by transport, before any migration.
  2. Master data is loaded next: Business Partners, materials, then what depends on them (bills of materials, purchasing info records, contracts).
  3. Open items are loaded last, during cutover: stock, open orders, deliveries.

### Anatomy of a purchase order (`anatomie`)

- `titre`: Anatomy of a purchase order
- `intro`: Ternova's order for 1,240 valves (fictitious). A buyer enters only three or four fields. The rest comes from the two levels below. Click a field to see where it comes from.
- `document`: Purchase order · Ternova France · 1,240 fuel valves

| `id` | `libelle` | `valeur` | `famille` | `vientDe` | `siFaux` |
|---|---|---|---|---|---|
| `societe` | Company code | TN01 · Ternova France | org | From the purchasing organization and the plant. The buyer does not choose it. | The supplier liability lands in another legal entity's books. |
| `orgAchats` | Purchasing organization | TA01 · Central purchasing | org | From the buyer's profile. It says who negotiates and on what terms. | Negotiated prices and terms are not found. |
| `division` | Plant | TN10 · Central warehouse | org | Entered or proposed by the purchase requisition. It says where the valve will be received. | The valve arrives at the wrong site, or the order rejects the material. |
| `magasin` | Storage location | 0001 · Parts | org | Proposed by the material master or entered. | Stock appears in the wrong storage location, or the warehouse gets no advance notice. |
| `fournisseur` | Supplier | Business Partner of the valve supplier (fictitious) | base | From the Business Partner record, supplier role. It brings address, payment terms, currency. | Wrong ordering address, payment on the wrong due date. |
| `article` | Material | Fuel valve | base | From the material master. It brings the description, the unit, the material group. | Wrong order unit: you order boxes instead of pieces. |
| `prix` | Price | €500 per valve | base | From the purchasing info record or the contract, proposed automatically. | Wrong price; the gap shows up at the supplier invoice. |
| `quantite` | Quantity | 1,240 valves | trans | Entered by the buyer or taken from planning. Specific to this order. | Shortage or overstock: this is a decision, not master data. |
| `date` | Delivery date | Calculated: today + 15 days | trans | Specific to the order, calculated from the info record lead time. | Planning and the warehouse expect the goods at the wrong time. |
| `typeCommande` | Order type | Standard purchase order | param | From configuration. It sets the rules: numbering, mandatory fields, checks. | Outside the business's reach: a fault here is fixed by transport. |

- `conclusion`: Three fields entered, seven inherited. A correct order needs a correct framework and correct records. When an order "comes out wrong", first check where the faulty field comes from.

---

## 3. Termes du glossaire

Vérifiés le 01/12/2026 dans `glossaire.json` (331 termes) et `glossaire.en.json`.

**Déjà présents, utilisés en gras :** Design authority, Core model, Transport, Change request, Business Partner, Nomenclature (EN : Bill of materials), Data owner, Mapping, Réconciliation (EN : Reconciliation), Migration à blanc (EN : Mock migration), Commande d'achat (EN : Purchase order), Livraison entrante (EN : Inbound delivery), Document article (EN : Material document), Données ouvertes (EN : Open items), Runbook, Fit-to-standard. Tous présents dans les deux glossaires.

**À créer (catégorie `data` sauf mention) :**

| Français | Anglais | Définition FR | Définition EN | Pour le DP (FR) |
|---|---|---|---|---|
| Données organisationnelles | Organizational data | La structure de l'entreprise dans SAP (sociétés, divisions, magasins, entrepôts, organisations d'achats et de ventes). Se paramètre, ne se migre pas. | The company's structure in SAP (company codes, plants, storage locations, warehouses, purchasing and sales organizations). Configured, not migrated. | La figer tôt, par un jalon signé : tout le reste s'appuie dessus. |
| Données transactionnelles | Transactional data | Les documents du quotidien : commandes, livraisons, documents article, factures, écritures. Ils combinent structure et données de base. | Day-to-day documents: orders, deliveries, material documents, invoices, entries. They combine structure and master data. | Seules les données ouvertes se reprennent en greenfield : à lister dans le runbook. |
| Paramétrage (`tech`) | Configuration (Customizing) | Les règles du système (types de document, détermination des comptes, stratégies). Fait par les consultants, déplacé par transport. | The system's rules (document types, account determination, strategies). Done by consultants, moved by transport. | Dans chaque anomalie, demander : donnée, paramétrage ou programme ? |
| Fiche article | Material master | Fiche unique d'un article, remplie par vues (achats, ventes, stockage, comptabilité…), chacune à un niveau de l'organisation. | Single record of a material, filled in views (purchasing, sales, storage, accounting…), each at an organizational level. | Une vue manquante bloque un flux entier : suivre la complétude par vue. |
| Fiche info-achat | Purchasing info record | Fiche qui relie un fournisseur et un article : prix, délai, tolérances. | Record linking a supplier and a material: price, lead time, tolerances. | Sans elle, l'acheteur ressaisit le prix : erreurs et écarts de facture. |

Les termes « Société », « Division », « Magasin », « Organisation d'achats », « Numéro d'entrepôt » sont proposés dans `donnees-organisation.md`.

---

## 4. Points à vérifier

Aucun fait daté dans ce dossier. Les principes (familles, ordre de chargement, reprise selon le scénario) sont des pratiques de projet reconnues, cohérentes avec les frises du portail. Les codes (TN01, TN10, TA01, TN1E, 0001, 0002) et les délais sont fictifs.

Point de forme pour `ux-ui` : le lien de l'étage transactionnel renvoie à la frise greenfield, faute de page « Migration des données » (sujet 3, à venir). À remplacer quand elle existera.

---

## 5. Sources

Lues le 01/12/2026.

- Dossier `contenus/manques-portail.md`, sujet 10 (même auteur).
- Frises du portail : `frises/brownfield.json` (Ternova), `frises/greenfield.json` (reprise des données ouvertes).
- Les faits SAP cités dans les deux autres dossiers du lot et leurs sources : voir `contenus/donnees-organisation.md` et `contenus/donnees-base.md`, section « Sources ».
