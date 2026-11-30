# L'entrepôt pas à pas : réception et rangement, préparation et expédition

Dossier de contenu de l'expert SAP, 30/11/2026. Besoin : B-007, partie restante (« voir l'enchaînement livraison entrante, entrée de marchandises, Handling Unit, EWM, sortie »), décision de Walid du 30/11/2026, après le rapport `rapports/2026-11-30-lot-5-ecc-s4hana.md` (section « B-007 : couvert ? »).

Il complète les flux P2P et O2C du portail et le dossier `contenus/ecc-vs-s4hana.md` sans les recopier. P2P et O2C montrent l'entrepôt en une ou deux cases. Ce dossier ouvre ces cases : ce qui se passe dans l'entrepôt, qui le fait, dans quel ordre, et ce qui change entre LE-WM (ECC) et EWM (S/4HANA).

Exemple fil rouge : la vanne de carburant des flux du portail (1 240 vannes à 500 € reçues, 12 vannes vendues). Chiffres fictifs. Les quantités ajoutées ici (10 palettes de 124 vannes, 2 vannes manquantes à l'inventaire, 37 autres livraisons dans la vague) sont fictives aussi.

---

## 0. Proposition de forme

### Recommandation : deux nouveaux flux dans le gabarit existant

| Flux | Étapes | Détaille |
|---|---|---|
| Réception et rangement (`flux-reception`) | 6 : annonce, déchargement et Handling Units, entrée de marchandises, contrôle qualité, rangement, inventaire | P2P étape 3 « Réception de la marchandise » et le côté entrepôt de P2P étape 4 « Contrôle qualité » |
| Préparation et expédition (`flux-expedition`) | 6 : demande de livraison à l'entrepôt, vague, prélèvement, emballage, chargement, sortie de marchandises | O2C étape 3 « Livraison sortante » et étape 4 « Préparation et sortie » |

Pourquoi le gabarit des flux :
- Le lecteur le connaît déjà (P2P, O2C, PTP, R2R) : mêmes boutons, même « Dérouler l'exemple », mêmes rubriques.
- La vue « ECC → S/4HANA » existe : chaque étape reçoit son bloc `s4`, avec LE-WM en ECC et Stock Room Management ou EWM en S/4HANA.
- Coût de développement bas : deux pages FR, deux pages EN, du JSON. Aucun nouvel écran.

Pourquoi deux flux et pas un :
- Un seul flux ferait 12 étapes. Le gabarit dessine une colonne par étape : au-delà de 7, le dessin devient illisible sur téléphone.
- Les deux moitiés n'ont pas les mêmes acteurs (réceptionnaires et qualité d'un côté, préparateurs et quai d'expédition de l'autre) ni le même flux d'origine (P2P d'un côté, O2C de l'autre).
- Chaque moitié tient en 6 étapes, comme P2P et O2C.

L'inventaire est rangé à la fin de « Réception et rangement ». C'est un choix éditorial : l'inventaire n'appartient à aucun des deux flux, mais il clôt naturellement « le stock est-il bien là où SAP le dit ? ». Alternative : 7e étape de l'expédition (question 4 pour Walid).

### Ce que montrent les flux

Le flux principal décrit la cible S/4HANA avec **EWM embarqué**, comme P2P et O2C (qui écrivent déjà « EWM crée les tâches de rangement »). La vue « ECC → S/4HANA » montre, étape par étape, l'écart avec LE-WM et la différence entre les deux voies : Stock Room Management (proche de LE-WM) et EWM.

### Raccordement à P2P et O2C, sans répétition

- Ces flux sont des zooms. Ils ne reprennent ni la commande, ni la facture, ni le paiement.
- Les deux écritures déjà montrées (entrée de marchandises 620 000 €, sortie 6 000 €) réapparaissent à leur place, avec la mention « même écriture que l'étape X du flux P2P / O2C ». Une seule écriture est nouvelle : l'écart d'inventaire.
- Le tableau du bas change de nature. P2P et O2C montrent ce que voit la comptabilité, en euros. Ces flux montrent ce que voit l'entrepôt, en nombre de vannes : où sont les vannes à chaque étape (annoncées, au quai, en contrôle, rangées ; à prélever, emballées, chargées, sorties). Le message clé se lit dans le tableau : la vanne bouge physiquement bien avant que le stock SAP ne change, et l'inverse.
- Contrôle qualité : P2P étape 4 traite la décision qualité. Ici, l'étape montre le côté entrepôt (zone de contrôle, mouvement déclenché par la décision) et renvoie à P2P pour le reste.
- Niveaux d'impact : un zoom peut descendre sous le niveau de l'étape qu'il détaille. P2P 3 et O2C 4 sont « moyen à fort, selon l'entrepôt » : le plancher « moyen » vient de MATDOC, présent dans l'entrée et la sortie de marchandises (ici « moyen »). Les étapes purement entrepôt vont de « faible » (Stock Room Management) à « fort » (EWM). Les niveaux restent cohérents avec P2P, O2C et la page « L'entrepôt » (point relevé par le rapport du lot 5).

### Évolutions du gabarit à prévoir (pour la session principale et `ux-ui`)

1. Unité du tableau : le gabarit utilise `ui.unit` à la fois pour le tableau et pour le montant des écritures. Ici, il faut « vannes » pour le tableau et « € » pour les écritures. Proposition : un champ facultatif `ui.unitBoard` (par défaut `ui.unit`). Sans cette évolution, le tableau doit rester en euros, et il perd son intérêt (la valeur du stock ne bouge presque pas dans l'entrepôt).
2. Lien depuis P2P et O2C vers les zooms, dans la vue principale (aujourd'hui, `s4.lien` n'apparaît que dans la vue « ECC → S/4HANA »). Proposition : une ligne « Voir le détail dans l'entrepôt → » sous P2P étape 3 et O2C étapes 3 et 4. À trancher par Walid (question 3).
3. Couleur du flux (`k`) : réutiliser la couleur de P2P pour la réception et celle d'O2C pour l'expédition marque la parenté. À l'appréciation de `ux-ui`.
4. Trois termes en gras dans les blocs `s4` (Tâche d'entrepôt, Ordre d'entrepôt, Ordre de transfert) sont nouveaux : les ajouter au glossaire (section 5) avant de poser les pages, sinon `verifier.mjs` les refuse.

### Champs JSON

Mêmes champs que `flux-p2p` : `lanes`, `board` (`k`, `l`, `base`), `steps` (`lane`, `delta`, `acct` ou `noAcct`, `t`, `who`, `mod`, `doc`, `what`, `sap` (3), `ex`, `watch`, `terms` (2), `s4` : `impact`, `de`, `precision`, `ecc`, `s4`, `qui`, `dp`, `lien`). Le gras `**terme**` n'est utilisé que dans les champs `s4`, seuls convertis en boutons de glossaire par `shared/flux.js`.

---

## 1. Flux « Réception et rangement » · français

### En-tête

- `title` : Réception et rangement
- `sub` : De l'annonce du fournisseur à la vanne sur son étagère
- `intro` : Ce qui se passe dans l'entrepôt entre l'annonce du fournisseur et la pièce rangée à sa place. Ce flux détaille l'étape « Réception de la marchandise » du flux P2P. Pensez à un hôtel : on annonce l'arrivée, on accueille au comptoir, on enregistre, on attribue une chambre, et l'on vérifie de temps en temps que chaque chambre est occupée par la personne inscrite au registre. Le flux décrit la cible S/4HANA avec EWM embarqué ; la vue « ECC → S/4HANA » montre ce qui change par rapport à LE-WM.
- `eb` : Principaux flux logistiques
- `lanes` : [« Achats », « MM-PUR »], [« Quai de réception », « EWM »], [« Qualité », « QM »], [« Magasin », « EWM · MM-IM »]
- `board` (toutes les bases à 0) : `annoncees` « Annoncées (livraison entrante) » ; `quai` « Au quai, pas encore en stock SAP » ; `stock` « En stock SAP » ; `bloque` « Dont bloquées en contrôle » ; `range` « Rangées en emplacement »
- `ui` (différences avec P2P) : `board` « Ce que voit l'entrepôt » ; `bnote` « Exemple chiffré fictif, en nombre de vannes. Les quantités montrent la variation depuis le début du flux. » ; `unitBoard` « vannes » ; `unit` « € » (écritures)

### Étape 1 · Annonce de l'arrivée

- Équipe : Achats (lane 0) · Qui : fournisseur (avis d'expédition), approvisionneur · Module : MM-PUR → EWM · Document créé : livraison entrante
- Ce qui se passe : le fournisseur annonce ce qu'il envoie, combien et quand. SAP crée une livraison entrante à partir de la commande d'achat et la transmet à l'entrepôt. L'entrepôt sait ce qui arrive avant que le camion soit là.
- Dans SAP :
  - L'avis d'expédition (ASN) arrive souvent par échange électronique (EDI) ; sinon, l'approvisionneur saisit la livraison entrante
  - La livraison entrante reprend la commande : article, quantité, date prévue
  - EWM crée sa propre livraison entrante, reliée à celle de l'ERP : c'est elle que pilote l'entrepôt
- Exemple : le fournisseur annonce 1 240 vannes de carburant, sur 10 palettes de 124, livraison jeudi (chiffres fictifs).
- Ce que surveille le DP : la part des réceptions annoncées à l'avance. Une marchandise qui arrive sans annonce bloque le quai et se reçoit à la main.
- Mots à connaître : Avis d'expédition (ASN) : message du fournisseur, ce qu'il envoie et quand. Livraison entrante : document qui annonce à l'entrepôt une réception attendue.
- Écriture comptable : aucune écriture comptable : une annonce n'est pas encore une entrée en stock.
- Tableau : `annoncees` +1 240.
- ECC → S/4HANA · impact : faible à moyen (selon l'entrepôt) · `impact: "moyen", de: "faible", precision: "selon l'entrepôt"`
  - En ECC : la **Livraison entrante** est créée dans l'ERP. Avec **LE-WM**, l'entrepôt la lit dans le même système. Avec un **SCM EWM** séparé, elle part par interface.
  - En S/4HANA : la livraison entrante ne change pas dans l'ERP. Avec **EWM embarqué**, elle passe à l'entrepôt dans le même système. Avec **EWM décentralisé**, l'interface demeure. Le fournisseur est un **Business Partner**.
  - Qui est touché : approvisionneurs, équipe interfaces (échanges électroniques avec les fournisseurs), équipe EWM.
  - Pour le DP : faire la liste des fournisseurs qui envoient un avis électronique, et de leurs formats : chaque échange est à retester. Pendant les tests et l'**Hypercare**, suivre chaque jour les livraisons entrantes non transmises à l'entrepôt.

### Étape 2 · Déchargement et Handling Units

- Équipe : Quai de réception (lane 1) · Qui : réceptionnaire · Module : EWM · Document créé : Handling Units, tâche de déchargement
- Ce qui se passe : le camion se présente à une porte du quai. Le réceptionnaire décharge, compte les palettes et vérifie leur état. Chaque palette devient une unité de manutention (Handling Unit) avec une étiquette : SAP suit ensuite la palette entière, pas chaque pièce.
- Dans SAP :
  - Les Handling Units viennent de l'avis du fournisseur, ou sont créées au quai, à la main ou selon une règle d'emballage
  - Le réceptionnaire scanne les étiquettes avec un terminal radiofréquence (RF)
  - Un écart (palette manquante, carton abîmé) se saisit ici, avant toute écriture
- Exemple : 10 palettes déchargées, 10 Handling Units étiquetées. Un carton est abîmé : le réceptionnaire le signale avant l'entrée de marchandises (chiffres fictifs).
- Ce que surveille le DP : le temps entre l'arrivée du camion et la fin du déchargement. Un quai saturé retarde tout l'entrepôt.
- Mots à connaître : Handling Unit (HU) : palette ou carton identifié par une étiquette, avec son contenu. Terminal RF : lecteur portable qui scanne les étiquettes et dialogue avec SAP en direct.
- Écriture comptable : aucune écriture comptable : la marchandise est au quai, pas encore dans le stock de l'entreprise.
- Tableau : `annoncees` −1 240 ; `quai` +1 240.
- ECC → S/4HANA · impact : faible à fort (selon l'entrepôt) · `impact: "fort", de: "faible", precision: "selon l'entrepôt"`
  - En ECC : **LE-WM** ne suit pas, en général, le déchargement. Les **Handling Unit** existent dans ECC (gestion des unités de manutention, optionnelle), mais beaucoup d'entrepôts LE-WM ne s'en servent pas et gèrent des quantités en vrac.
  - En S/4HANA : avec **Stock Room Management**, on reste proche de LE-WM. Avec **EWM**, la Handling Unit devient l'objet central : déchargement, étiquettes et suivi palette par palette, avec des tâches dès le quai.
  - Qui est touché : réceptionnaires (scan systématique, nouveaux gestes), équipe matériel (terminaux RF, imprimantes d'étiquettes), fournisseurs (étiquetage des palettes).
  - Pour le DP : passer à EWM sans avoir utilisé les Handling Units en ECC, c'est changer le métier du quai, pas seulement le paramétrage. Faire décider tôt : HU sur tout l'entrepôt, ou sur certaines zones seulement. Chiffrer le matériel (terminaux, imprimantes) et l'inscrire au plan d'achat : son délai de livraison peut passer sur le chemin critique.

### Étape 3 · Entrée de marchandises

- Équipe : Quai de réception (lane 1) · Qui : réceptionnaire, ou automatique · Module : EWM → MM-IM · Document créé : document article, pièce comptable
- Ce qui se passe : SAP comptabilise la réception. Le stock de l'entreprise augmente et l'écriture comptable part. À partir de là, les vannes appartiennent à l'entreprise dans SAP, même si elles sont encore au quai.
- Dans SAP :
  - Le moment se choisit au paramétrage : dès le déchargement, ou seulement quand le rangement est fini
  - Un document article enregistre le mouvement ; la livraison entrante passe au statut « reçue »
  - Si l'article est soumis au contrôle qualité, le stock entre « en contrôle », pas en stock libre
- Exemple : entrée de 1 240 vannes à 500 € : 620 000 € en stock, encore bloqués en contrôle (chiffres fictifs).
- Ce que surveille le DP : le moment de l'entrée de marchandises est un choix métier. Trop tôt, le stock SAP compte des pièces encore au quai ; trop tard, la facture du fournisseur attend.
- Mots à connaître : Entrée de marchandises : comptabilisation de la réception, le stock augmente. Stock en contrôle : stock reçu, pas encore utilisable.
- Écriture comptable : débit « Stock », crédit « GR/IR (reçu non facturé) », 620 000 €. Même écriture que l'étape 3 du flux P2P.
- Tableau : `quai` −1 240 ; `stock` +1 240 ; `bloque` +1 240.
- ECC → S/4HANA · impact : moyen · `impact: "moyen"`
  - En ECC : l'**Entrée de marchandises** écrit un document article en deux tables (en-tête et postes) et met à jour des tables de stock agrégé. Avec LE-WM, le rangement peut se faire avant ou après l'entrée de marchandises.
  - En S/4HANA : le document article s'écrit dans **MATDOC**, la valeur dans le **Universal Journal**. Avec **EWM embarqué**, l'entrée se comptabilise depuis l'entrepôt et met à jour la livraison de l'ERP. Le moment de l'entrée (déchargement ou fin du rangement) se décide au paramétrage.
  - Qui est touché : réceptionnaires, comptabilité fournisseurs (rapprochement avec la facture), équipe développement (code qui écrit dans les anciennes tables de stock).
  - Pour le DP : c'est l'écriture de l'étape 3 du flux P2P. Ne pas la tester deux fois, mais la tester avec l'entrepôt réel, en vérifiant le montant. Faire trancher en atelier, avec la finance, le moment de l'entrée de marchandises : il change le stock visible et le rapprochement des factures. Le code spécifique qui écrit dans les anciennes tables est à corriger dans tous les cas (analyse **ATC**).
  - Lien : « Voir le flux P2P » → `schemas/flux-p2p.html?vue=s4`

### Étape 4 · Contrôle qualité

- Équipe : Qualité (lane 2) · Qui : contrôleur qualité, magasinier de la zone de contrôle · Module : QM + EWM · Document créé : lot de contrôle, décision d'emploi
- Ce qui se passe : les vannes attendent dans une zone de contrôle, séparées du reste. Le contrôleur vérifie un échantillon et les certificats. Sa décision libère ou bloque le stock ; l'entrepôt reçoit alors l'ordre de ranger ou de mettre de côté.
- Dans SAP :
  - Le lot de contrôle est créé à l'entrée de marchandises (le flux P2P détaille la décision)
  - Avec EWM embarqué, QM et EWM échangent directement : la décision d'emploi déclenche le mouvement dans l'entrepôt
  - Stock refusé : déplacé en zone de retour, puis renvoyé au fournisseur
- Exemple : échantillon de 20 vannes conforme, certificats valides : les 1 240 vannes passent en stock libre (chiffres fictifs).
- Ce que surveille le DP : le temps passé en zone de contrôle, et la place qui y reste. Une zone pleine bloque le quai de réception.
- Mots à connaître : Zone de contrôle : emplacement réservé au stock qui attend la décision qualité. Décision d'emploi : verdict de la qualité sur un lot (accepté, refusé, réserve).
- Écriture comptable : aucune écriture comptable : le stock change de statut (de « en contrôle » à « libre »), pas de valeur.
- Tableau : `bloque` −1 240.
- ECC → S/4HANA · impact : faible · `impact: "faible"` (même niveau que P2P étape 4)
  - En ECC : **QM** crée le lot de contrôle à l'entrée de marchandises. Avec LE-WM, un ordre de transfert déplace le stock après la décision d'emploi.
  - En S/4HANA : même logique QM. Avec **EWM embarqué**, QM et EWM échangent directement, sans le moteur de contrôle propre à l'EWM séparé. Certains cas de contrôle restent limités : la liste est dans une note SAP (à vérifier pour la version cible).
  - Qui est touché : contrôleurs qualité, magasiniers de la zone de contrôle, équipe EWM.
  - Pour le DP : peu à construire, beaucoup à tester. Exiger un test de bout en bout réception, contrôle, libération, rangement, avec au moins un cas de refus. Faire confirmer par l'équipe EWM que les types de contrôle utilisés aujourd'hui sont couverts par la version cible.

### Étape 5 · Rangement

- Équipe : Magasin (lane 3) · Qui : cariste, magasinier · Module : EWM · Document créé : tâches d'entrepôt, ordre d'entrepôt
- Ce qui se passe : SAP choisit l'emplacement de chaque palette selon des règles : type d'article, place libre, rotation. Il crée une tâche d'entrepôt par palette. Le cariste prend la tâche sur son terminal, déplace la palette et confirme en scannant l'emplacement.
- Dans SAP :
  - Les tâches sont regroupées en ordres d'entrepôt : le travail d'un cariste pour une tournée
  - Les règles de rangement (zone, emplacement fixe ou libre) sont du paramétrage, à concevoir avec le métier
  - La confirmation met à jour le stock par emplacement : SAP sait où est chaque palette
- Exemple : 10 tâches d'entrepôt, une par palette, vers la zone des pièces critiques. Deux caristes les confirment en 40 minutes (chiffres fictifs).
- Ce que surveille le DP : le nombre de tâches ouvertes en fin de journée. Une tâche non confirmée laisse une palette « nulle part » dans SAP.
- Mots à connaître : Tâche d'entrepôt : ordre de déplacer une quantité d'un endroit à un autre, confirmé par l'opérateur. Emplacement : adresse précise dans l'entrepôt (allée, colonne, niveau).
- Écriture comptable : aucune écriture comptable : le stock change de place, pas de valeur.
- Tableau : `range` +1 240.
- ECC → S/4HANA · impact : faible à fort (selon l'entrepôt) · `impact: "fort", de: "faible", precision: "selon l'entrepôt"`
  - En ECC : **LE-WM** crée un **Ordre de transfert** par mouvement, avec des stratégies de rangement par type de magasin. La confirmation se fait sur papier ou sur terminal.
  - En S/4HANA : avec **Stock Room Management**, les ordres de transfert restent, sans la gestion des tâches et des ressources. Avec **EWM**, chaque mouvement devient une **Tâche d'entrepôt**, regroupée en **Ordre d'entrepôt**. Les règles de rangement sont plus riches, donc plus longues à concevoir.
  - Qui est touché : caristes et magasiniers (nouveaux écrans RF), chefs d'équipe (pilotage par moniteur), équipe EWM (conception des règles).
  - Pour le DP : avec EWM, les règles de rangement se conçoivent en ateliers avec le métier, sur le plan réel de l'entrepôt. Prévoir le relevé des emplacements comme une tâche de données à part, avec un responsable. Avec Stock Room Management, vérifier tôt que l'entrepôt n'utilisait pas la gestion des tâches et des ressources de LE-WM, qui n'y existe plus.
  - Lien : « Voir la page L'entrepôt » → `schemas/ecc-entrepot.html`

### Étape 6 · Inventaire

- Équipe : Magasin (lane 3) · Qui : magasinier, chef d'entrepôt, contrôle de gestion · Module : EWM → MM-IM · FI · Document créé : document d'inventaire, écart d'inventaire
- Ce qui se passe : régulièrement, l'entrepôt compte ce qui est sur les étagères et le compare au stock SAP. Un écart s'analyse, puis se comptabilise : le stock SAP est corrigé et l'écart passe en charge.
- Dans SAP :
  - Inventaire annuel, ou tournant : chaque emplacement est compté au moins une fois par an, par petits lots
  - Le comptage se fait par emplacement, au terminal RF
  - Les écarts sont analysés avant d'être comptabilisés ; au-delà d'un seuil, un responsable valide
- Exemple : un mois plus tard, l'inventaire tournant compte 1 238 vannes au lieu de 1 240. Deux vannes manquent : 1 000 € passent en écart d'inventaire (chiffres fictifs ; aucune vente entre-temps dans cet exemple simplifié).
- Ce que surveille le DP : la valeur des écarts d'inventaire, mois par mois. Un écart qui monte signale des gestes non saisis : rangement sans scan, prélèvement non confirmé.
- Mots à connaître : Inventaire tournant : comptage par petits lots tout au long de l'année, au lieu d'un grand comptage annuel. Écart d'inventaire : différence entre le stock compté et le stock SAP.
- Écriture comptable : débit « Écart d'inventaire (charge) », crédit « Stock », 1 000 €.
- Tableau : `stock` −2 ; `range` −2.
- ECC → S/4HANA · impact : faible à moyen (selon l'entrepôt) · `impact: "moyen", de: "faible", precision: "selon l'entrepôt"`
  - En ECC : **LE-WM** gère l'inventaire par emplacement (annuel, permanent, tournant). L'écart se comptabilise dans la gestion des stocks (**MM-IM**).
  - En S/4HANA : avec Stock Room Management, même logique. Avec **EWM**, l'inventaire a ses propres documents ; un outil d'analyse des écarts les comptabilise vers la gestion des stocks et la finance, dans **MATDOC** et le **Universal Journal**.
  - Qui est touché : magasiniers, chefs d'entrepôt, contrôle de gestion (validation des écarts), commissaires aux comptes (inventaire de fin d'année).
  - Pour le DP : l'inventaire est aussi un sujet de bascule. Prévoir un comptage complet avant la migration du stock, puis une **Réconciliation** signée des quantités et des valeurs après le chargement. Caler la date de bascule de l'entrepôt sur le calendrier d'inventaire de fin d'année, avec le contrôle de gestion.

État final du tableau : annoncées 0, au quai 0, en stock SAP 1 238, dont en contrôle 0, rangées 1 238.

---

## 2. Flux « Préparation et expédition » · français

### En-tête

- `title` : Préparation et expédition
- `sub` : De la livraison demandée au camion qui part
- `intro` : Ce qui se passe dans l'entrepôt entre la livraison demandée par les ventes et le départ du camion. Ce flux détaille les étapes « Livraison sortante » et « Préparation et sortie » du flux O2C. Pensez au retrait en magasin d'un supermarché : les commandes arrivent, on regroupe celles à préparer ensemble, on prélève en rayon, on emballe, on charge, et la commande part. Le flux décrit la cible S/4HANA avec EWM embarqué ; la vue « ECC → S/4HANA » montre ce qui change par rapport à LE-WM.
- `lanes` : [« Expéditions », « SD »], [« Pilotage de l'entrepôt », « EWM »], [« Préparation », « EWM »], [« Quai d'expédition », « EWM · MM-IM »]
- `board` : `stock` « Stock SAP total » (base 1 238) ; `rayon` « Dont en emplacement de stockage » (base 1 238) ; `aprelever` « À prélever » (base 0) ; `emballer` « Prélevées, à emballer » (0) ; `emballees` « Emballées, prêtes au départ » (0) ; `charge` « Chargées dans le camion » (0)
- `ui` : comme la réception ; `bnoteBase` « Exemple chiffré fictif, en nombre de vannes. Le stock de départ est celui laissé par le flux Réception et rangement. »

### Étape 1 · Demande de livraison à l'entrepôt

- Équipe : Expéditions (lane 0) · Qui : service expéditions, le plus souvent de façon automatique · Module : SD → EWM · Document créé : livraison sortante, ordre de livraison sortante (EWM)
- Ce qui se passe : les ventes ont créé la livraison sortante (flux O2C, étape 3). L'entrepôt la reçoit sous forme d'un ordre de livraison sortante : la liste de ce qu'il faut préparer, pour quand et pour quel transporteur.
- Dans SAP :
  - Avec EWM embarqué, la livraison passe à l'entrepôt dans le même système
  - L'ordre de livraison sortante reprend l'article, la quantité, la date de chargement et la priorité
  - Une modification côté ventes (quantité, date) doit arriver à l'entrepôt avant la préparation
- Exemple : la livraison des 12 vannes vendues à un client industriel arrive à l'entrepôt ; chargement prévu demain à 14 h (chiffres fictifs).
- Ce que surveille le DP : les livraisons créées mais jamais reçues par l'entrepôt. Elles ne seront pas préparées, et personne ne le voit avant la réclamation du client.
- Mots à connaître : Ordre de livraison sortante : version entrepôt de la livraison sortante, ce que l'entrepôt doit préparer. Date de chargement : heure à laquelle la marchandise doit être prête au quai.
- Écriture comptable : aucune écriture comptable : une demande de préparation ne bouge pas le stock.
- Tableau : `aprelever` +12.
- ECC → S/4HANA · impact : faible à fort (selon l'entrepôt) · `impact: "fort", de: "faible", precision: "selon l'entrepôt"` (même niveau que O2C étape 3)
  - En ECC : la **Livraison sortante** déclenche un ordre de transfert dans **LE-WM**, ou part par interface vers un **SCM EWM** séparé.
  - En S/4HANA : avec **EWM embarqué**, la livraison passe à l'entrepôt dans le même système, sans interface externe ; EWM en fait un ordre de livraison sortante. Avec **EWM décentralisé**, l'interface demeure. Avec **Stock Room Management**, on reste sur l'ordre de transfert.
  - Qui est touché : service expéditions, équipe EWM, équipe interfaces.
  - Pour le DP : c'est l'étape 3 du flux O2C, vue de l'entrepôt. Pendant les tests et l'**Hypercare**, suivre chaque jour les livraisons non transmises, et celles modifiées après le début de la préparation.
  - Lien : « Voir le flux O2C » → `schemas/flux-o2c.html?vue=s4`

### Étape 2 · Vague et ordres d'entrepôt

- Équipe : Pilotage de l'entrepôt (lane 1) · Qui : chef d'équipe préparation · Module : EWM · Document créé : vague, tâches et ordres d'entrepôt
- Ce qui se passe : le chef d'équipe ne lance pas les livraisons une par une. Il les regroupe en vagues : toutes celles d'un même transporteur, ou d'une même heure de départ. Au lancement de la vague, SAP crée les tâches de prélèvement et les répartit en ordres d'entrepôt, un par préparateur et par tournée.
- Dans SAP :
  - Les vagues se forment selon des modèles : heure de départ, transporteur, zone
  - Le lancement est automatique, immédiat ou manuel
  - Le moniteur de l'entrepôt montre l'avancement de chaque vague et ses retards
- Exemple : la vague de 10 h regroupe la livraison des 12 vannes et 37 autres livraisons du même transporteur (chiffres fictifs).
- Ce que surveille le DP : les vagues lancées trop tard par rapport au départ des camions. C'est le premier signe d'un entrepôt débordé.
- Mots à connaître : Vague : groupe de livraisons préparées ensemble, pour un même départ. Ordre d'entrepôt : lot de tâches confié à un opérateur pour une tournée.
- Écriture comptable : aucune écriture comptable : on organise le travail, le stock ne bouge pas.
- Tableau : aucun changement.
- ECC → S/4HANA · impact : faible à fort (selon l'entrepôt) · `impact: "fort", de: "faible", precision: "selon l'entrepôt"`
  - En ECC : **LE-WM** crée un ordre de transfert par livraison, ou par groupe de livraisons (prélèvement par vague, en option). Le pilotage se fait par listes et par le savoir des chefs d'équipe.
  - En S/4HANA : **Stock Room Management** ne reprend pas la gestion des vagues de LE-WM (à vérifier dans la note SAP de Stock Room Management). **EWM** gère les vagues par modèles et le travail par **Ordre d'entrepôt**, suivi dans un moniteur.
  - Qui est touché : chefs d'équipe préparation, responsable d'entrepôt, équipe EWM.
  - Pour le DP : les règles de vague traduisent l'organisation du travail : les faire décider par le responsable d'entrepôt, pas par le consultant. Si l'entrepôt LE-WM utilise les vagues, Stock Room Management n'est pas une voie sans perte : le dire tôt en comité.

### Étape 3 · Prélèvement

- Équipe : Préparation (lane 2) · Qui : préparateur · Module : EWM · Document créé : tâche de prélèvement confirmée
- Ce qui se passe : le préparateur suit son ordre d'entrepôt sur son terminal : quel emplacement, quel article, combien. Il prélève, scanne l'emplacement et l'article, et dépose dans un bac ou sur une palette de prélèvement.
- Dans SAP :
  - Le parcours est trié pour limiter les déplacements
  - Un emplacement vide ou une quantité manquante se signale au terminal : SAP propose un autre emplacement ou note la rupture
  - Pour les articles suivis par lot ou par date limite, SAP impose l'ordre de sortie, par exemple le plus ancien d'abord
- Exemple : le préparateur prélève 12 vannes dans la zone des pièces critiques, en scannant chaque carton (chiffres fictifs).
- Ce que surveille le DP : le taux d'erreur de prélèvement et les prélèvements non confirmés. Une erreur ici devient une réclamation client, puis un écart d'inventaire.
- Mots à connaître : Prélèvement : retrait d'un article de son emplacement pour une livraison. FIFO : premier entré, premier sorti, on sert d'abord le stock le plus ancien.
- Écriture comptable : aucune écriture comptable : les vannes ont quitté l'étagère, mais elles sont toujours dans l'entrepôt et dans le stock de l'entreprise.
- Tableau : `rayon` −12 ; `aprelever` −12 ; `emballer` +12.
- ECC → S/4HANA · impact : faible à fort (selon l'entrepôt) · `impact: "fort", de: "faible", precision: "selon l'entrepôt"`
  - En ECC : prélèvement par **Ordre de transfert** de **LE-WM**, confirmé sur papier ou sur terminal RF.
  - En S/4HANA : avec **Stock Room Management**, toujours par ordre de transfert. Avec **EWM**, par **Tâche d'entrepôt** sur terminal RF. Depuis S/4HANA 2021, les écrans RF d'EWM peuvent s'afficher dans un navigateur (SAP GUI pour HTML).
  - Qui est touché : préparateurs (nouveaux écrans, nouveaux gestes), équipe matériel (terminaux, réseau sans fil), formateurs.
  - Pour le DP : avec EWM, la formation des préparateurs et le matériel passent sur le chemin critique de la bascule de l'entrepôt. Prévoir des répétitions dans l'entrepôt réel, avec les vrais terminaux et le vrai réseau sans fil : une zone sans couverture arrête la préparation.

### Étape 4 · Emballage

- Équipe : Préparation (lane 2) · Qui : emballeur, au poste d'emballage · Module : EWM · Document créé : Handling Unit d'expédition, étiquettes
- Ce qui se passe : au poste d'emballage, on contrôle ce qui a été prélevé, on le met en carton ou sur palette, on pèse et on étiquette. Chaque colis devient une Handling Unit d'expédition, avec son étiquette et ses documents.
- Dans SAP :
  - Le contenu de chaque colis est enregistré : SAP sait quelle vanne est dans quel carton
  - Étiquettes et documents (liste de colisage, certificats) sortent à ce moment
  - Le colis fermé part vers la zone de départ par une tâche d'entrepôt
- Exemple : les 12 vannes sont emballées dans un carton avec leurs 12 certificats : une Handling Unit d'expédition de 18 kg (chiffres fictifs).
- Ce que surveille le DP : le nombre de modèles d'étiquettes et de documents à reprendre (colisage, étiquettes transporteur, certificats). Chaque modèle est un objet à retester.
- Mots à connaître : Poste d'emballage : table de travail où l'on contrôle, emballe et étiquette. Liste de colisage : document qui dit ce que contient chaque colis.
- Écriture comptable : aucune écriture comptable : le stock change de contenant, pas de valeur.
- Tableau : `emballer` −12 ; `emballees` +12.
- ECC → S/4HANA · impact : faible à fort (selon l'entrepôt) · `impact: "fort", de: "faible", precision: "selon l'entrepôt"`
  - En ECC : l'emballage se fait dans la livraison, avec des **Handling Unit** si l'entreprise les utilise. Étiquettes et documents passent par le système de messages (**NAST**) ou par des programmes spécifiques.
  - En S/4HANA : avec **EWM**, l'emballage se fait à des postes d'emballage, avec des Handling Units de prélèvement et d'expédition. Étiquettes et documents passent par le mécanisme d'édition d'EWM : chaque modèle est à refaire ou à adapter (à confirmer par l'équipe EWM pour la version cible). Avec Stock Room Management, l'emballage reste dans la livraison (à vérifier pour la version cible).
  - Qui est touché : emballeurs, équipe éditions et formulaires, équipe matériel (balances, imprimantes), transporteurs (format des étiquettes).
  - Pour le DP : compter dès le cadrage les modèles d'étiquettes et de documents d'expédition, y compris ceux imposés par les transporteurs et les clients. C'est un poste souvent oublié ; un démarrage avec des étiquettes illisibles bloque les camions.

### Étape 5 · Chargement

- Équipe : Quai d'expédition (lane 3) · Qui : chargeur, chef de quai · Module : EWM · Document créé : unité de transport, tâches de chargement
- Ce qui se passe : les colis attendent dans la zone de départ, devant la porte du quai. Le camion arrive. Le chargeur scanne chaque colis en le chargeant : SAP sait quel colis est dans quel camion.
- Dans SAP :
  - Le camion (ou la remorque) est suivi comme une unité de transport, affectée à une porte
  - Le chargement colis par colis évite d'oublier ou d'intervertir une livraison
  - Le transport peut être planifié dans un outil de transport (SAP TM), relié à EWM
- Exemple : le carton des 12 vannes est chargé à la porte 3, dans le camion de 14 h, avec les 37 autres livraisons de la vague (chiffres fictifs).
- Ce que surveille le DP : les camions partis en retard, et les colis restés au quai après le départ. Les deux se voient chez le client avant d'apparaître dans un rapport.
- Mots à connaître : Unité de transport : camion, remorque ou conteneur suivi par SAP pendant le chargement. Zone de départ : espace devant le quai où les colis attendent leur camion.
- Écriture comptable : aucune écriture comptable : les vannes sont dans le camion, mais restent à l'entreprise tant que la sortie n'est pas comptabilisée.
- Tableau : `emballees` −12 ; `charge` +12.
- ECC → S/4HANA · impact : faible à fort (selon l'entrepôt et le transport) · `impact: "fort", de: "faible", precision: "selon l'entrepôt et le transport"`
  - En ECC : **LE-WM** ne suit pas le chargement. Quand il est suivi, c'est par le document de transport d'ECC (LE-TRA) ou hors système.
  - En S/4HANA : avec **EWM**, le chargement est suivi par porte et par unité de transport. Le transport d'ECC (LE-TRA) fait partie des **Compatibility pack** : son droit d'usage court jusqu'à fin 2030. Son successeur est SAP Transportation Management (TM).
  - Qui est touché : chefs de quai, chargeurs, service transport, transporteurs.
  - Pour le DP : si l'entreprise utilise les transports d'ECC, c'est une deuxième décision de cible, distincte de l'entrepôt, avec sa propre échéance (fin 2030). L'inscrire au plan dès le cadrage. Avec EWM, faire tester le chargement scanné dès les premiers tests : c'est lui qui garantit le bon colis dans le bon camion.

### Étape 6 · Sortie de marchandises

- Équipe : Quai d'expédition (lane 3) · Qui : chef de quai, ou automatique au départ du camion · Module : EWM → MM-IM · FI · Document créé : document article, pièce comptable
- Ce qui se passe : quand le camion part, la sortie de marchandises est comptabilisée. Le stock diminue, le coût des pièces vendues est enregistré et la livraison est soldée. C'est ce qui permet ensuite de facturer le client.
- Dans SAP :
  - La sortie se comptabilise par livraison, par unité de transport ou au départ du camion
  - EWM met à jour la livraison de l'ERP : les ventes la voient « expédiée »
  - La facture du client (flux O2C, étape 5) peut partir
- Exemple : sortie de 12 vannes à 500 € : le stock baisse de 6 000 €, le coût des ventes augmente d'autant (chiffres fictifs).
- Ce que surveille le DP : les camions partis sans sortie comptabilisée. Le stock SAP est alors faux et la facture ne part pas. À suivre chaque jour pendant l'Hypercare.
- Mots à connaître : Sortie de marchandises : comptabilisation de l'expédition, le stock diminue. Coût des ventes : valeur des pièces vendues, en charge.
- Écriture comptable : débit « Coût des ventes », crédit « Stock », 6 000 €. Même écriture que l'étape 4 du flux O2C.
- Tableau : `charge` −12 ; `stock` −12.
- ECC → S/4HANA · impact : moyen · `impact: "moyen"`
  - En ECC : la **Sortie de marchandises** s'écrit dans les tables d'en-tête et de postes du document article ; le coût des ventes en comptabilité générale (**FI**) et en contrôle de gestion (**CO**).
  - En S/4HANA : quel que soit l'entrepôt, la sortie s'écrit dans **MATDOC** et le coût des ventes dans le **Universal Journal**. Avec **EWM**, la sortie se comptabilise depuis l'entrepôt, par exemple au départ de l'unité de transport.
  - Qui est touché : chefs de quai, service expéditions, facturation, contrôle de gestion.
  - Pour le DP : c'est l'écriture de l'étape 4 du flux O2C. La tester une fois, avec l'entrepôt réel, en vérifiant le montant. Faire décider en atelier ce qui déclenche la sortie (fin du chargement ou départ du camion) : il fixe le moment où la facture peut partir.
  - Lien : « Voir le flux O2C » → `schemas/flux-o2c.html?vue=s4`

État final du tableau : stock SAP 1 226, en emplacement 1 226, les autres lignes à 0.

---

## 3. English version (American English)

Dates in EN: 11/30/2026. The bold terms follow `glossaire.en.json`.

### 3.1 Flow "Receiving and putaway"

Header
- `title`: Receiving and putaway
- `sub`: From the supplier's notice to the valve on its shelf
- `intro`: What happens in the warehouse between the supplier's notice and the part stored in its place. This flow zooms into the "Goods receipt" step of the P2P flow. Think of a hotel: the arrival is announced, guests are welcomed at the desk, checked in and given a room, and from time to time someone checks that each room holds the person in the register. The flow shows the S/4HANA target with embedded EWM; the "ECC → S/4HANA" view shows what changes compared with LE-WM.
- `eb`: Main logistics flows
- `lanes`: ["Purchasing", "MM-PUR"], ["Receiving dock", "EWM"], ["Quality", "QM"], ["Storage", "EWM · MM-IM"]
- `board`: `annoncees` "Announced (inbound delivery)"; `quai` "At the dock, not yet in SAP stock"; `stock` "In SAP stock"; `bloque` "Of which blocked for inspection"; `range` "Put away in a bin"
- `ui`: `board` "What the warehouse sees"; `bnote` "Illustrative figures, in number of valves. Quantities show the change since the start of the flow."; `unitBoard` "valves"; `unit` "€"

**Step 1 · Arrival notice** · Lane: Purchasing · Who: supplier (shipping notice), procurement clerk · Module: MM-PUR → EWM · Document created: inbound delivery
- What happens: the supplier announces what it is sending, how much and when. SAP creates an inbound delivery from the purchase order and passes it to the warehouse. The warehouse knows what is coming before the truck arrives.
- In SAP:
  - The shipping notice (ASN) often arrives by electronic data interchange (EDI); otherwise, the procurement clerk enters the inbound delivery
  - The inbound delivery copies the order: item, quantity, expected date
  - EWM creates its own inbound delivery, linked to the ERP one: this is the document the warehouse works from
- Example: the supplier announces 1,240 fuel valves on 10 pallets of 124, delivery on Thursday (illustrative figures).
- What the PD watches: the share of receipts announced in advance. Goods that arrive unannounced block the dock and are received by hand.
- Words to know: Shipping notice (ASN): the supplier's message saying what it sends and when. Inbound delivery: document announcing an expected receipt to the warehouse.
- Accounting entry: no accounting entry: a notice is not yet a stock receipt.
- ECC → S/4HANA · Impact: low to medium (depending on the warehouse) · `precision: "depending on the warehouse"`
  - In ECC: the **Inbound delivery** is created in the ERP. With **LE-WM**, the warehouse reads it in the same system. With a separate **SCM EWM**, it goes through an interface.
  - In S/4HANA: the inbound delivery does not change in the ERP. With **Embedded EWM**, it reaches the warehouse in the same system. With **Decentralized EWM**, the interface remains. The supplier is a **Business Partner**.
  - Who is affected: procurement clerks, interface team (electronic exchanges with suppliers), EWM team.
  - For the PD: list the suppliers that send an electronic notice, and their formats: each exchange must be retested. During testing and **Hypercare**, track inbound deliveries not passed to the warehouse every day.

**Step 2 · Unloading and Handling Units** · Lane: Receiving dock · Who: receiving clerk · Module: EWM · Document created: Handling Units, unloading task
- What happens: the truck pulls up at a dock door. The receiving clerk unloads, counts the pallets and checks their condition. Each pallet becomes a Handling Unit with a label: SAP then tracks the whole pallet, not each part.
- In SAP:
  - Handling Units come from the supplier's notice, or are created at the dock, by hand or from a packing rule
  - The clerk scans the labels with a radio frequency (RF) device
  - A discrepancy (missing pallet, damaged carton) is entered here, before any posting
- Example: 10 pallets unloaded, 10 Handling Units labeled. One carton is damaged: the clerk reports it before the goods receipt (illustrative figures).
- What the PD watches: the time between the truck's arrival and the end of unloading. A congested dock delays the whole warehouse.
- Words to know: Handling Unit (HU): a pallet or carton identified by a label, with its contents. RF device: handheld scanner that reads labels and talks to SAP in real time.
- Accounting entry: no accounting entry: the goods are at the dock, not yet in the company's stock.
- ECC → S/4HANA · Impact: low to high (depending on the warehouse)
  - In ECC: **LE-WM** usually does not track unloading. **Handling Unit** management exists in ECC as an option, but many LE-WM warehouses do not use it and manage loose quantities.
  - In S/4HANA: with **Stock Room Management**, things stay close to LE-WM. With **EWM**, the Handling Unit becomes the central object: unloading, labels and pallet-by-pallet tracking, with tasks starting at the dock.
  - Who is affected: receiving clerks (systematic scanning, new routines), hardware team (RF devices, label printers), suppliers (pallet labeling).
  - For the PD: moving to EWM without having used Handling Units in ECC changes the dock's work, not just the configuration. Get an early decision: HUs across the whole warehouse, or only in some areas. Cost the hardware (devices, printers) and put it in the purchasing plan: its lead time can reach the critical path.

**Step 3 · Goods receipt** · Lane: Receiving dock · Who: receiving clerk, or automatic · Module: EWM → MM-IM · Document created: material document, accounting document
- What happens: SAP posts the receipt. The company's stock goes up and the accounting entry is posted. From now on, the valves belong to the company in SAP, even if they are still at the dock.
- In SAP:
  - The timing is set in configuration: at unloading, or only once putaway is complete
  - A material document records the movement; the inbound delivery moves to "received"
  - If the item is subject to inspection, stock enters "in inspection", not unrestricted stock
- Example: receipt of 1,240 valves at €500: €620,000 in stock, still blocked for inspection (illustrative figures).
- What the PD watches: the timing of the goods receipt is a business choice. Too early, SAP stock counts parts still at the dock; too late, the supplier's invoice waits.
- Words to know: Goods receipt: posting of the receipt, stock goes up. Stock in inspection: stock received but not yet usable.
- Accounting entry: debit "Stock", credit "GR/IR (received not invoiced)", €620,000. Same entry as step 3 of the P2P flow.
- ECC → S/4HANA · Impact: medium
  - In ECC: the **Goods receipt** writes a material document in two tables (header and items) and updates aggregated stock tables. With LE-WM, putaway can happen before or after the goods receipt.
  - In S/4HANA: the material document goes into **MATDOC**, the value into the **Universal Journal**. With **Embedded EWM**, the receipt is posted from the warehouse and updates the ERP delivery. The timing (unloading or end of putaway) is set in configuration.
  - Who is affected: receiving clerks, accounts payable (matching with the invoice), development team (code that writes to the old stock tables).
  - For the PD: this is the entry of step 3 of the P2P flow. Do not test it twice, but test it with the real warehouse, checking the amount. Have the timing of the goods receipt decided in a workshop with finance: it changes visible stock and invoice matching. Custom code that writes to the old tables must be fixed in every case (**ATC** analysis).
  - Link: "See the P2P flow" → `schemas/flux-p2p-en.html?vue=s4`

**Step 4 · Quality inspection** · Lane: Quality · Who: quality inspector, inspection area clerk · Module: QM + EWM · Document created: inspection lot, usage decision
- What happens: the valves wait in an inspection area, apart from other stock. The inspector checks a sample and the certificates. The decision releases or blocks the stock; the warehouse is then told to put it away or set it aside.
- In SAP:
  - The inspection lot is created at goods receipt (the P2P flow covers the decision)
  - With embedded EWM, QM and EWM talk directly: the usage decision triggers the movement in the warehouse
  - Rejected stock: moved to a returns area, then sent back to the supplier
- Example: a sample of 20 valves passes and the certificates are valid: all 1,240 valves become unrestricted stock (illustrative figures).
- What the PD watches: time spent in the inspection area, and the space left there. A full area blocks the receiving dock.
- Words to know: Inspection area: bins reserved for stock awaiting the quality decision. Usage decision: the quality verdict on a lot (accepted, rejected, conditional).
- Accounting entry: no accounting entry: the stock changes status (from "in inspection" to "unrestricted"), not value.
- ECC → S/4HANA · Impact: low (same level as P2P step 4)
  - In ECC: **QM** creates the inspection lot at goods receipt. With LE-WM, a transfer order moves the stock after the usage decision.
  - In S/4HANA: same QM logic. With **Embedded EWM**, QM and EWM talk directly, without the inspection engine of a separate EWM. Some inspection cases remain restricted: the list is in an SAP Note (to be checked for the target release).
  - Who is affected: quality inspectors, inspection area clerks, EWM team.
  - For the PD: little to build, a lot to test. Require an end-to-end test of receipt, inspection, release and putaway, with at least one rejection. Have the EWM team confirm that today's inspection types are covered by the target release.

**Step 5 · Putaway** · Lane: Storage · Who: forklift driver, warehouse clerk · Module: EWM · Document created: warehouse tasks, warehouse order
- What happens: SAP picks a bin for each pallet according to rules: item type, free space, turnover. It creates one warehouse task per pallet. The driver takes the task on the device, moves the pallet and confirms by scanning the bin.
- In SAP:
  - Tasks are grouped into warehouse orders: one driver's work for one round
  - Putaway rules (zone, fixed or free bin) are configuration, to be designed with the business
  - Confirmation updates stock by bin: SAP knows where each pallet is
- Example: 10 warehouse tasks, one per pallet, to the critical parts area. Two drivers confirm them in 40 minutes (illustrative figures).
- What the PD watches: the number of open tasks at the end of the day. An unconfirmed task leaves a pallet "nowhere" in SAP.
- Words to know: Warehouse task: instruction to move a quantity from one place to another, confirmed by the operator. Storage bin: exact address in the warehouse (aisle, stack, level).
- Accounting entry: no accounting entry: the stock changes place, not value.
- ECC → S/4HANA · Impact: low to high (depending on the warehouse)
  - In ECC: **LE-WM** creates a **Transfer order** for each movement, with putaway strategies by storage type. Confirmation is on paper or on a device.
  - In S/4HANA: with **Stock Room Management**, transfer orders remain, without task and resource management. With **EWM**, each movement becomes a **Warehouse task**, grouped into a **Warehouse order**. Putaway rules are richer, so they take longer to design.
  - Who is affected: forklift drivers and clerks (new RF screens), team leads (monitor-based steering), EWM team (rule design).
  - For the PD: with EWM, putaway rules are designed in workshops with the business, on the real warehouse layout. Plan the bin survey as a separate data task, with an owner. With Stock Room Management, check early that the warehouse did not use LE-WM task and resource management, which is gone.
  - Link: "See the Warehouse page" → `schemas/ecc-entrepot-en.html`

**Step 6 · Physical inventory** · Lane: Storage · Who: warehouse clerk, warehouse manager, controlling · Module: EWM → MM-IM · FI · Document created: physical inventory document, inventory difference
- What happens: on a regular basis, the warehouse counts what is on the shelves and compares it with SAP stock. A difference is analyzed, then posted: SAP stock is corrected and the difference is expensed.
- In SAP:
  - Annual inventory, or cycle counting: each bin is counted at least once a year, in small batches
  - Counting is done bin by bin, on the RF device
  - Differences are analyzed before posting; above a threshold, a manager approves
- Example: a month later, cycle counting finds 1,238 valves instead of 1,240. Two valves are missing: €1,000 goes to inventory difference (illustrative figures; no sales in between in this simplified example).
- What the PD watches: the value of inventory differences, month by month. A rising difference signals unrecorded actions: putaway without a scan, unconfirmed picks.
- Words to know: Cycle counting: counting in small batches throughout the year, instead of one big annual count. Inventory difference: the gap between counted stock and SAP stock.
- Accounting entry: debit "Inventory difference (expense)", credit "Stock", €1,000.
- ECC → S/4HANA · Impact: low to medium (depending on the warehouse)
  - In ECC: **LE-WM** manages inventory by bin (annual, continuous, cycle counting). The difference is posted in inventory management (**MM-IM**).
  - In S/4HANA: with Stock Room Management, same logic. With **EWM**, inventory has its own documents; a difference analysis tool posts them to inventory management and finance, in **MATDOC** and the **Universal Journal**.
  - Who is affected: warehouse clerks, warehouse managers, controlling (approving differences), external auditors (year-end inventory).
  - For the PD: inventory is also a cutover topic. Plan a full count before the stock migration, then a signed **Reconciliation** of quantities and values after the load. Align the warehouse cutover date with the year-end inventory calendar, together with controlling.

### 3.2 Flow "Picking and shipping"

Header
- `title`: Picking and shipping
- `sub`: From the requested delivery to the truck leaving
- `intro`: What happens in the warehouse between the delivery requested by sales and the truck's departure. This flow zooms into the "Outbound delivery" and "Picking and issue" steps of the O2C flow. Think of a supermarket's click-and-collect: orders come in, the ones to prepare together are grouped, items are picked from the shelves, packed, loaded, and the order leaves. The flow shows the S/4HANA target with embedded EWM; the "ECC → S/4HANA" view shows what changes compared with LE-WM.
- `lanes`: ["Shipping", "SD"], ["Warehouse control", "EWM"], ["Picking", "EWM"], ["Shipping dock", "EWM · MM-IM"]
- `board`: `stock` "Total SAP stock" (base 1,238); `rayon` "Of which in storage bins" (base 1,238); `aprelever` "To be picked"; `emballer` "Picked, to be packed"; `emballees` "Packed, ready to ship"; `charge` "Loaded on the truck"
- `ui`: `bnoteBase` "Illustrative figures, in number of valves. Starting stock is what the Receiving and putaway flow left."

**Step 1 · Delivery request to the warehouse** · Lane: Shipping · Who: shipping department, usually automatic · Module: SD → EWM · Document created: outbound delivery, outbound delivery order (EWM)
- What happens: sales has created the outbound delivery (O2C flow, step 3). The warehouse receives it as an outbound delivery order: the list of what to prepare, by when and for which carrier.
- In SAP:
  - With embedded EWM, the delivery reaches the warehouse in the same system
  - The outbound delivery order copies the item, quantity, loading date and priority
  - A change on the sales side (quantity, date) must reach the warehouse before picking starts
- Example: the delivery of the 12 valves sold to an industrial customer reaches the warehouse; loading is planned for tomorrow at 2 p.m. (illustrative figures).
- What the PD watches: deliveries created but never received by the warehouse. They will not be picked, and nobody notices until the customer complains.
- Words to know: Outbound delivery order: the warehouse version of the outbound delivery, what the warehouse must prepare. Loading date: the time by which goods must be ready at the dock.
- Accounting entry: no accounting entry: a picking request does not move stock.
- ECC → S/4HANA · Impact: low to high (depending on the warehouse) (same level as O2C step 3)
  - In ECC: the **Outbound delivery** triggers a transfer order in **LE-WM**, or goes through an interface to a separate **SCM EWM**.
  - In S/4HANA: with **Embedded EWM**, the delivery reaches the warehouse in the same system, with no external interface; EWM turns it into an outbound delivery order. With **Decentralized EWM**, the interface remains. With **Stock Room Management**, the transfer order stays.
  - Who is affected: shipping department, EWM team, interface team.
  - For the PD: this is step 3 of the O2C flow, seen from the warehouse. During testing and **Hypercare**, track every day the deliveries not passed on, and those changed after picking started.
  - Link: "See the O2C flow" → `schemas/flux-o2c-en.html?vue=s4`

**Step 2 · Wave and warehouse orders** · Lane: Warehouse control · Who: picking team lead · Module: EWM · Document created: wave, warehouse tasks and orders
- What happens: the team lead does not release deliveries one by one. They are grouped into waves: all deliveries for one carrier, or one departure time. When the wave is released, SAP creates the picking tasks and splits them into warehouse orders, one per picker and round.
- In SAP:
  - Waves are built from templates: departure time, carrier, zone
  - Release is automatic, immediate or manual
  - The warehouse monitor shows each wave's progress and delays
- Example: the 10 a.m. wave groups the delivery of the 12 valves with 37 other deliveries for the same carrier (illustrative figures).
- What the PD watches: waves released too late for the trucks' departure. It is the first sign of an overloaded warehouse.
- Words to know: Wave: a group of deliveries prepared together, for one departure. Warehouse order: a batch of tasks given to one operator for one round.
- Accounting entry: no accounting entry: work is organized, stock does not move.
- ECC → S/4HANA · Impact: low to high (depending on the warehouse)
  - In ECC: **LE-WM** creates one transfer order per delivery, or per group of deliveries (wave picking, optional). Steering relies on lists and on the team leads' know-how.
  - In S/4HANA: **Stock Room Management** does not carry over LE-WM wave management (to be checked in the SAP Note on Stock Room Management). **EWM** manages waves through templates and work through the **Warehouse order**, tracked in a monitor.
  - Who is affected: picking team leads, warehouse manager, EWM team.
  - For the PD: wave rules express how work is organized: have the warehouse manager decide them, not the consultant. If the LE-WM warehouse uses waves, Stock Room Management is not a lossless route: say so early in the steering committee.

**Step 3 · Picking** · Lane: Picking · Who: picker · Module: EWM · Document created: confirmed picking task
- What happens: the picker follows the warehouse order on the device: which bin, which item, how many. The picker takes the goods, scans the bin and the item, and drops them into a tote or onto a pick pallet.
- In SAP:
  - The route is sorted to reduce travel
  - An empty bin or a short quantity is reported on the device: SAP offers another bin or records the shortage
  - For items managed by batch or expiry date, SAP enforces the issue order, for example oldest first
- Example: the picker takes 12 valves from the critical parts area, scanning each carton (illustrative figures).
- What the PD watches: the picking error rate and unconfirmed picks. An error here becomes a customer complaint, then an inventory difference.
- Words to know: Picking: taking an item from its bin for a delivery. FIFO: first in, first out, the oldest stock is served first.
- Accounting entry: no accounting entry: the valves have left the shelf, but they are still in the warehouse and in the company's stock.
- ECC → S/4HANA · Impact: low to high (depending on the warehouse)
  - In ECC: picking by **LE-WM** **Transfer order**, confirmed on paper or on an RF device.
  - In S/4HANA: with **Stock Room Management**, still by transfer order. With **EWM**, by **Warehouse task** on an RF device. Since S/4HANA 2021, EWM RF screens can be displayed in a browser (SAP GUI for HTML).
  - Who is affected: pickers (new screens, new routines), hardware team (devices, wireless network), trainers.
  - For the PD: with EWM, picker training and hardware sit on the critical path of the warehouse cutover. Plan rehearsals in the real warehouse, with the real devices and the real wireless network: an area with no coverage stops picking.

**Step 4 · Packing** · Lane: Picking · Who: packer, at the packing station · Module: EWM · Document created: shipping Handling Unit, labels
- What happens: at the packing station, the picked goods are checked, put in a carton or on a pallet, weighed and labeled. Each parcel becomes a shipping Handling Unit, with its label and documents.
- In SAP:
  - The contents of each parcel are recorded: SAP knows which valve is in which carton
  - Labels and documents (packing list, certificates) are printed at this point
  - The closed parcel goes to the staging area through a warehouse task
- Example: the 12 valves are packed in one carton with their 12 certificates: one 18 kg shipping Handling Unit (illustrative figures).
- What the PD watches: the number of label and document templates to carry over (packing list, carrier labels, certificates). Each template is an object to retest.
- Words to know: Packing station: work table where goods are checked, packed and labeled. Packing list: document stating what each parcel contains.
- Accounting entry: no accounting entry: the stock changes container, not value.
- ECC → S/4HANA · Impact: low to high (depending on the warehouse)
  - In ECC: packing happens in the delivery, with **Handling Unit** management if the company uses it. Labels and documents go through the message system (**NAST**) or custom programs.
  - In S/4HANA: with **EWM**, packing happens at packing stations, with pick and shipping Handling Units. Labels and documents go through EWM's own output mechanism: each template must be rebuilt or adapted (to be confirmed by the EWM team for the target release). With Stock Room Management, packing stays in the delivery (to be checked for the target release).
  - Who is affected: packers, forms and output team, hardware team (scales, printers), carriers (label format).
  - For the PD: count the label and shipping document templates at scoping, including those required by carriers and customers. It is an item often forgotten; a go-live with unreadable labels stops the trucks.

**Step 5 · Loading** · Lane: Shipping dock · Who: loader, dock supervisor · Module: EWM · Document created: transportation unit, loading tasks
- What happens: parcels wait in the staging area, in front of the dock door. The truck arrives. The loader scans each parcel while loading it: SAP knows which parcel is on which truck.
- In SAP:
  - The truck (or trailer) is tracked as a transportation unit, assigned to a door
  - Loading parcel by parcel prevents a delivery from being forgotten or swapped
  - Transportation can be planned in a transportation tool (SAP TM), linked to EWM
- Example: the carton with the 12 valves is loaded at door 3, on the 2 p.m. truck, with the wave's 37 other deliveries (illustrative figures).
- What the PD watches: trucks leaving late, and parcels left at the dock after departure. Both show up at the customer before they show up in a report.
- Words to know: Transportation unit: truck, trailer or container tracked by SAP during loading. Staging area: space in front of the dock where parcels wait for their truck.
- Accounting entry: no accounting entry: the valves are on the truck, but they still belong to the company until the goods issue is posted.
- ECC → S/4HANA · Impact: low to high (depending on the warehouse and transportation) · `precision: "depending on the warehouse and transportation"`
  - In ECC: **LE-WM** does not track loading. When it is tracked, it is through the ECC shipment document (LE-TRA) or outside the system.
  - In S/4HANA: with **EWM**, loading is tracked by door and by transportation unit. ECC transportation (LE-TRA) is part of the **Compatibility pack** scope: its right of use runs until the end of 2030. Its successor is SAP Transportation Management (TM).
  - Who is affected: dock supervisors, loaders, transportation department, carriers.
  - For the PD: if the company uses ECC shipments, this is a second target decision, separate from the warehouse, with its own deadline (end of 2030). Put it in the plan at scoping. With EWM, test scanned loading from the first tests on: it is what ensures the right parcel goes on the right truck.

**Step 6 · Goods issue** · Lane: Shipping dock · Who: dock supervisor, or automatic at truck departure · Module: EWM → MM-IM · FI · Document created: material document, accounting document
- What happens: when the truck leaves, the goods issue is posted. Stock goes down, the cost of the parts sold is recorded and the delivery is closed. This is what allows the customer to be invoiced.
- In SAP:
  - The goods issue is posted per delivery, per transportation unit or at truck departure
  - EWM updates the ERP delivery: sales sees it as "shipped"
  - The customer invoice (O2C flow, step 5) can go out
- Example: issue of 12 valves at €500: stock goes down by €6,000, cost of sales goes up by the same amount (illustrative figures).
- What the PD watches: trucks that left with no goods issue posted. SAP stock is then wrong and the invoice does not go out. Track it daily during Hypercare.
- Words to know: Goods issue: posting of the shipment, stock goes down. Cost of sales: value of the parts sold, as an expense.
- Accounting entry: debit "Cost of sales", credit "Stock", €6,000. Same entry as step 4 of the O2C flow.
- ECC → S/4HANA · Impact: medium
  - In ECC: the **Goods issue** is written to the material document header and item tables; cost of sales goes to financial accounting (**FI**) and controlling (**CO**).
  - In S/4HANA: whatever the warehouse, the goods issue goes into **MATDOC** and cost of sales into the **Universal Journal**. With **EWM**, the goods issue is posted from the warehouse, for example when the transportation unit leaves.
  - Who is affected: dock supervisors, shipping department, billing, controlling.
  - For the PD: this is the entry of step 4 of the O2C flow. Test it once, with the real warehouse, checking the amount. Have a workshop decide what triggers the goods issue (end of loading or truck departure): it sets the moment the invoice can go out.
  - Link: "See the O2C flow" → `schemas/flux-o2c-en.html?vue=s4`

---

## 4. Faits vérifiés

Lus le 30/11/2026. Comme pour le dossier ECC / S/4HANA : résumés de recherche, pages SAP non ouvertes en entier (accès réseau limité aux résultats de recherche). Les notes SAP demandent un compte S-user.

| Fait | Valeur | Source | Statut |
|---|---|---|---|
| EWM embarqué : première version | S/4HANA 1610, disponible depuis le 31/10/2016 | Blogs SAP Community, « SAP S/4HANA release 1610 innovations: Extended Warehouse Management and Quality Management » (07/11/2016) : https://blogs.sap.com/2016/11/07/sap-s4hana-release-1610-innovations-extended-warehouse-management-and-quality-management/ ; « Introducing SAP S/4HANA 1610 » : https://blogs.sap.com/2016/10/31/introducing-sap-s4hana-1610/ | Vérifié (sources SAP Community) |
| EWM embarqué lit les données de base de S/4HANA (Business Partner, article, lot) sans réplication ; les documents (livraisons) passent par une file interne (qRFC) | — | SAP Learning, « Maintaining Master Data for SAP EWM » : https://learning.sap.com/courses/processes-in-sap-s-4hana-ewm/maintaining-master-data-for-sap-ewm ; SAP Press, « SAP S/4HANA integration in embedded EWM » | Vérifié dans le principe. Le dossier écrit « EWM crée sa propre livraison entrante, reliée à celle de l'ERP » : juste pour les versions lues ; à revérifier pour la version cible |
| Entrée de marchandises dans EWM : moment paramétrable (au déchargement, à la première tâche, ou après le rangement) ; mise à jour de la livraison de l'ERP | — | SAP Learning, « Processing Goods Receipt » : https://learning.sap.com/courses/processes-in-sap-s-4hana-ewm/processing-goods-receipt ; « Outlining Goods Receipt Processes in SAP EWM » : https://learning.sap.com/courses/basic-customizing-in-sap-s-4hana-ewm/outlining-goods-receipt-processes-in-sap-ewm | Vérifié |
| Handling Units créées automatiquement à la réception à partir d'une spécification d'emballage | — | SAP Learning (mêmes pages) | Vérifié |
| Ordre d'entrepôt : lot de travail exécutable par un opérateur, composé de tâches d'entrepôt ou de postes d'inventaire | — | help.sap.com, documentation EWM (« Warehouse Order ») : https://help.sap.com/saphelp_ewm93/helpdata/en/39/cecb53ad377114e10000000a174cb4/content.htm | Vérifié (documentation d'une version ancienne ; définition stable) |
| Vagues : modèles de vague, lancement automatique, immédiat ou manuel ; les tâches sont créées au lancement de la vague | — | SAP Learning, « Applying Wave Management » : https://learning.sap.com/courses/processes-in-sap-s-4hana-ewm/applying-wave-management ; help.sap.com EWM | Vérifié |
| Expédition EWM : prélèvement, emballage (poste d'emballage, HU de prélèvement et d'expédition), mise en zone de départ, chargement sur unité de transport, sortie par livraison, par unité de transport ou par véhicule | — | SAP Learning, « Processing Goods for Shipping » : https://learning.sap.com/courses/processes-in-sap-s-4hana-ewm/processing-goods-for-shipping ; « Introducing Warehouse Outbound Processing » : https://learning.sap.com/courses/implementing-sap-s-4hana-cloud-public-edition-warehouse-management/introducing-warehouse-outbound-processing_f1b8e6af-b3b1-4191-8ab4-b0827316b76a | Vérifié |
| Inventaire EWM : l'analyse des écarts (Difference Analyzer) comptabilise les écarts vers la gestion des stocks de l'ERP, pour réconcilier le stock et la finance | — | help.sap.com, documentation EWM (« Difference Analysis ») : https://help.sap.com/saphelp_ewm2007/helpdata/en/16/1fa04171afa009e10000000a155106/content.htm | Vérifié (documentation d'une version ancienne ; principe stable) |
| QM avec EWM embarqué : échange direct, sans le moteur de contrôle QIE ; restrictions listées dans une note SAP | Note 2545012 citée pour les restrictions | SAP Learning, « Mapping Quality Inspection Processes » : https://learning.sap.com/courses/processes-in-sap-s-4hana-ewm/mapping-quality-inspection-processes ; blog SAP Community « EWM-QM integration in SAP S/4HANA 1909 » (2019) | Vérifié dans le principe. Liste des restrictions : à vérifier dans la note pour la version cible |
| LE-WM : ordre de transfert de rangement possible avant ou après l'entrée de marchandises | — | help.sap.com, documentation LE-WM (« Goods Receipt », « Creating a TO in WM Without Previous Posting in IM ») : https://help.sap.com/doc/9f3cbf53d25ab64ce10000000a174cb4/3.6/en-US/ad8fc95360267214e10000000a174cb4.html | Vérifié |
| Stock Room Management : pas de gestion des tâches et des ressources | — | SAP Learning, « Positioning Warehouse Management » : https://learning.sap.com/learning-journeys/applying-supply-chain-execution-in-sap-s-4hana-cloud-private-edition/positioning-warehouse-management | Vérifié |
| Stock Room Management : pas de gestion des vagues, ni services à valeur ajoutée, gestion de cour, cross-docking, WM décentralisé, interface d'automatisme | — | Blog SAP Community (2022), « What options to consider if legacy LE-WM is not compliant for Stock Room Management » : https://blogs.sap.com/2022/10/18/what-options-to-consider-if-legacy-le-wm-is-not-compliant-for-stock-room-management-during-s-4hana-migration/ (cite les notes 2881166 et 2882809) ; Delaware (2025) | Sources secondaires concordantes : à vérifier dans la note 2881166 |
| Stock Room Management : gestion des Handling Units et emballage dans la livraison | Une source tierce (e3mag) les cite parmi les zones limitées | e3mag, « S/4 Stock Room Management » | À vérifier (non confirmé par une source SAP) |
| Radiofréquence EWM dans S/4HANA : affichage par SAP GUI pour HTML depuis S/4HANA 2021 ; standard en cloud public | — | SAP Learning, « Using Mobile Devices » : https://learning.sap.com/courses/resource-management-in-sap-ewm/using-mobile-devices ; KBA 3671646 (aperçu public) | Vérifié (résumés) |
| EWM embarqué basique inclus dans la licence S/4HANA, fonctions avancées sous licence en plus ; partage décrit dans la Feature Scope Description | — | SAP Press ; blog SAP Community « S/4HANA embedded EWM overview » (2020) | À vérifier sur le contrat et la Feature Scope Description de la version cible. Le dossier n'affirme pas quelle fonction est basique ou avancée |
| Transport d'ECC (LE-TRA) : dans les compatibility packs, droit d'usage jusqu'à fin 2030 ; successeur SAP TM | Note de simplification 2270199 ; note 2269324 | SAP Learning, « Positioning Transportation Management » : https://learning.sap.com/learning-journeys/applying-supply-chain-execution-in-sap-s-4hana-cloud-private-edition/positioning-transportation-management ; blog SAP « Basic version of Transportation Management vs LE-TRA » (19/04/2022) | Vérifié pour fin 2030 et le successeur. Cas particuliers (itinéraires LE-TRA sortis du périmètre de compatibilité) et inclusion de TM basique dans la licence : sources secondaires, à vérifier |
| LE-WM ne suit pas le chargement ; inventaire LE-WM par emplacement (annuel, permanent, tournant) ; HU optionnelles dans ECC | — | Vérifié le 30/11/2026 par la session principale (recherche web, résumés). Inventaire WM par emplacement, annuel, permanent et tournant : documentation SAP (help.sap.com, « Continuous Inventory », « Annual Inventory ») et blog SAP « Compare physical inventory IM / WM / EWM » (2022). HU optionnelles : documentation SAP ERP 6.0, emplacements de stockage gérés en HU (« HU requirement for storage locations »). Chargement : SAP Learning liste le chargement et le déchargement d'unités de transport parmi les fonctions d'EWM, non de WM ; en ECC, le chargement relève de la livraison et du transport (LE-SHP, LE-TRA). | Vérifié (sources secondaires et documentation SAP) ; la formulation « en général » reste |
| MATDOC, Universal Journal, compatibility packs, SCM EWM | — | Dossier `contenus/ecc-vs-s4hana.md`, section 4 | Repris, mêmes statuts |

---

## 5. Termes de glossaire

### Déjà présents et réutilisés

Vérifiés dans `glossaire.json` (319 termes) le 30/11/2026 : ASN, Livraison entrante, Livraison sortante, Entrée de marchandises, Sortie de marchandises, Handling Unit, Lot, SLED, FIFO, EWM, EWM embarqué, EWM décentralisé, LE-WM, SCM EWM, Stock Room Management, Compatibility pack, MATDOC, Universal Journal, Business Partner, QM, MM-IM, MM-PUR, SD, FI, CO, ATC, NAST, Hypercare, Réconciliation, Compte GR/IR. En anglais, les blocs `s4` utilisent les noms de `glossaire.en.json` (Inbound delivery, Outbound delivery, Goods receipt, Goods issue, Embedded EWM, Decentralized EWM, Reconciliation).

Attention : « Wave » existe déjà, au sens agile (catégorie `agile`). Le terme d'entrepôt s'appelle donc « Vague d'entrepôt » / « Warehouse wave ».

### Termes à ajouter

Obligatoires avant de poser les pages (utilisés en gras dans les blocs `s4`) : Tâche d'entrepôt, Ordre d'entrepôt, Ordre de transfert. Les autres sont recommandés. `documents` : clés proposées `inb` (réception et rangement) et `outb` (préparation et expédition), à confirmer par la session principale au moment de déclarer les pages dans `documents.json`.

Lignes prêtes à coller, `glossaire.json` :

```
{"terme":"Tâche d'entrepôt","nomComplet":"Warehouse task (WT)","categorie":"proc","definition":"Dans EWM, ordre de déplacer une quantité ou une Handling Unit d'un endroit à un autre : rangement, prélèvement, déplacement interne. L'opérateur la confirme, souvent en scannant au terminal RF.","pourLeDP":"Suivre les tâches ouvertes en fin de journée : une tâche non confirmée laisse un stock « nulle part » dans SAP.","documents":["inb","outb"]},
{"terme":"Ordre d'entrepôt","nomComplet":"Warehouse order (WO)","categorie":"proc","definition":"Dans EWM, lot de tâches d'entrepôt confié à un opérateur pour une tournée. EWM le forme selon des règles (zone, nombre de tâches, poids).","pourLeDP":"C'est l'unité de travail de l'entrepôt : les règles de regroupement se décident avec le responsable d'entrepôt.","documents":["outb","inb"]},
{"terme":"Ordre de transfert","nomComplet":"Transfer order (TO)","categorie":"proc","definition":"Dans LE-WM et Stock Room Management, document qui demande de déplacer du stock d'un emplacement à un autre (rangement, prélèvement). Équivalent, en plus simple, de la tâche d'entrepôt d'EWM.","pourLeDP":"Avec Stock Room Management, les ordres de transfert restent : peu de changement pour les magasiniers. Avec EWM, ils disparaissent au profit des tâches d'entrepôt.","documents":["inb","outb","s2"]},
{"terme":"Vague d'entrepôt","nomComplet":"Wave","categorie":"proc","definition":"Dans EWM, groupe de livraisons préparées ensemble, par exemple pour un même transporteur ou une même heure de départ. Le lancement de la vague crée les tâches de prélèvement.","pourLeDP":"Les règles de vague traduisent l'organisation du travail : à faire décider par le métier. Stock Room Management ne gère pas les vagues (à vérifier dans la note SAP).","documents":["outb"]},
{"terme":"Emplacement","nomComplet":"Storage bin","categorie":"proc","definition":"Adresse précise dans un entrepôt (allée, colonne, niveau) où se range le stock. SAP connaît le stock de chaque emplacement.","pourLeDP":"Le relevé des emplacements est une tâche de données à part entière avant un passage à EWM : lui donner un responsable.","documents":["inb","outb"]},
{"terme":"Inventaire physique","nomComplet":"Physical inventory","categorie":"proc","definition":"Comptage du stock réel, comparé au stock SAP. Annuel, ou tournant (par petits lots toute l'année). L'écart comptabilisé corrige le stock et passe en charge.","pourLeDP":"Sujet de bascule : comptage complet avant la migration du stock, réconciliation signée après. Caler la bascule sur le calendrier d'inventaire de fin d'année.","documents":["inb"]},
{"terme":"Terminal RF","nomComplet":"Terminal radiofréquence","categorie":"tech","definition":"Lecteur portable ou monté sur chariot qui scanne les étiquettes et dialogue avec SAP en direct par réseau sans fil.","pourLeDP":"Matériel, réseau sans fil et formation passent sur le chemin critique d'une bascule EWM : répéter dans l'entrepôt réel.","documents":["inb","outb"]},
{"terme":"Unité de transport","nomComplet":"Transportation unit (TU)","categorie":"proc","definition":"Dans EWM, camion, remorque ou conteneur suivi pendant le chargement ou le déchargement, affecté à une porte du quai.","pourLeDP":"Le chargement scanné par unité de transport garantit le bon colis dans le bon camion : à tester tôt.","documents":["outb"]},
{"terme":"SAP TM","nomComplet":"SAP Transportation Management","categorie":"proc","definition":"Gestion des transports de SAP : planification, choix du transporteur, frais de transport. Dans S/4HANA, successeur du transport d'ECC (LE-TRA), dont le droit d'usage court jusqu'à fin 2030.","pourLeDP":"Si l'entreprise utilise les transports d'ECC, c'est une décision de cible distincte de l'entrepôt, avec son échéance propre.","documents":["outb"]}
```

Lignes prêtes à coller, `glossaire.en.json` (anglais américain) :

```
{"terme": "Warehouse task", "nomComplet": "WT", "categorie": "proc", "definition": "In EWM, an instruction to move a quantity or a Handling Unit from one place to another: putaway, picking, internal move. The operator confirms it, often by scanning on an RF device.", "pourLeDP": "Track open tasks at the end of each day: an unconfirmed task leaves stock “nowhere” in SAP.", "documents": ["inb", "outb"], "termeFr": "Tâche d'entrepôt", "nomFr": "Tâche d'entrepôt"},
{"terme": "Warehouse order", "nomComplet": "WO", "categorie": "proc", "definition": "In EWM, a batch of warehouse tasks given to one operator for one round. EWM builds it from rules (zone, number of tasks, weight).", "pourLeDP": "It is the warehouse's unit of work: grouping rules are decided with the warehouse manager.", "documents": ["outb", "inb"], "termeFr": "Ordre d'entrepôt", "nomFr": "Ordre d'entrepôt"},
{"terme": "Transfer order", "nomComplet": "TO", "categorie": "proc", "definition": "In LE-WM and Stock Room Management, a document requesting a stock move from one bin to another (putaway, picking). A simpler equivalent of the EWM warehouse task.", "pourLeDP": "With Stock Room Management, transfer orders remain: little change for warehouse clerks. With EWM, they give way to warehouse tasks.", "documents": ["inb", "outb", "s2"], "termeFr": "Ordre de transfert", "nomFr": "Ordre de transfert"},
{"terme": "Warehouse wave", "nomComplet": "Wave", "categorie": "proc", "definition": "In EWM, a group of deliveries prepared together, for example for one carrier or one departure time. Releasing the wave creates the picking tasks.", "pourLeDP": "Wave rules express how work is organized: the business decides them. Stock Room Management does not handle waves (to be checked in the SAP Note).", "documents": ["outb"], "termeFr": "Vague d'entrepôt", "nomFr": "Vague d'entrepôt"},
{"terme": "Storage bin", "nomComplet": "", "categorie": "proc", "definition": "Exact address in a warehouse (aisle, stack, level) where stock is stored. SAP knows the stock in each bin.", "pourLeDP": "The bin survey is a data task in its own right before moving to EWM: give it an owner.", "documents": ["inb", "outb"], "termeFr": "Emplacement", "nomFr": "Emplacement"},
{"terme": "Physical inventory", "nomComplet": "", "categorie": "proc", "definition": "Count of actual stock, compared with SAP stock. Annual, or cycle counting (small batches all year). The posted difference corrects stock and is expensed.", "pourLeDP": "A cutover topic: full count before the stock migration, signed reconciliation after. Align the cutover with the year-end inventory calendar.", "documents": ["inb"], "termeFr": "Inventaire physique", "nomFr": "Inventaire physique"},
{"terme": "RF device", "nomComplet": "Radio frequency device", "categorie": "tech", "definition": "Handheld or truck-mounted scanner that reads labels and talks to SAP in real time over a wireless network.", "pourLeDP": "Hardware, wireless network and training sit on the critical path of an EWM cutover: rehearse in the real warehouse.", "documents": ["inb", "outb"], "termeFr": "Terminal RF", "nomFr": "Terminal RF"},
{"terme": "Transportation unit", "nomComplet": "TU", "categorie": "proc", "definition": "In EWM, a truck, trailer or container tracked during loading or unloading, assigned to a dock door.", "pourLeDP": "Scanned loading by transportation unit ensures the right parcel goes on the right truck: test it early.", "documents": ["outb"], "termeFr": "Unité de transport", "nomFr": "Unité de transport"},
{"terme": "SAP TM", "nomComplet": "SAP Transportation Management", "categorie": "proc", "definition": "SAP's transportation management: planning, carrier selection, freight costs. In S/4HANA, the successor to ECC transportation (LE-TRA), whose right of use runs until the end of 2030.", "pourLeDP": "If the company uses ECC shipments, this is a target decision separate from the warehouse, with its own deadline.", "documents": ["outb"], "termeFr": "SAP TM"}
```

### Terme existant à corriger

`Handling Unit` : la définition dit « Contenant suivi dans EWM ». Les Handling Units existent aussi dans ECC (option). Proposition :
- FR : définition « Contenant identifié par une étiquette (palette, carton), avec son contenu. Optionnelle dans ECC, centrale dans EWM. » ; pourLeDP « Passer à EWM sans avoir utilisé les Handling Units, c'est changer les gestes du quai : décider tôt où les utiliser. » ; documents `["inb","outb"]`.
- EN : definition "Container identified by a label (pallet, carton), with its contents. Optional in ECC, central in EWM." ; pourLeDP "Moving to EWM without having used Handling Units changes the dock's routines: decide early where to use them."

---

## 6. Questions ouvertes pour Walid

1. Forme : deux nouveaux flux dans le gabarit existant (recommandé), ou un seul flux de 12 étapes ? Recommandation : deux, pour la lisibilité et parce que chacun prolonge un flux connu (P2P, O2C).
2. Tableau du bas en nombre de vannes (recommandé), ce qui demande une petite évolution du gabarit (unité séparée pour le tableau, `ui.unitBoard`) ? Sinon, tableau en euros, peu parlant pour l'entrepôt.
3. Place sur l'accueil : dans « Principaux flux logistiques », juste après O2C, avec une étiquette « Zoom entrepôt » ? Ou intercalés (P2P, Réception et rangement, O2C, Préparation et expédition) ? Et faut-il un lien « Voir le détail dans l'entrepôt » sur P2P étape 3 et O2C étapes 3 et 4, dans la vue principale (évolution du gabarit) ?
4. Inventaire : en 6e étape de la réception (proposé), ou en 7e étape de l'expédition ?
5. Exemple : l'écart de 2 vannes à l'inventaire fait passer le stock restant à 1 226 après la vente. Aucune autre page n'affiche ce stock restant ; garder cet écart, qui illustre bien le risque, ou un inventaire sans écart ?
6. Les points « à vérifier » (fonctions de Stock Room Management, restrictions QM avec EWM, partage basique / avancé d'EWM) demandent l'accès aux notes SAP (compte S-user). Les garder affichés comme tels, comme pour le lot 5 ?
7. Suite du circuit : `po` pour les stories, `ux-ui` pour une maquette limitée au tableau en quantités et au lien depuis P2P / O2C (le reste reprend le gabarit), puis versions EN en même temps que le FR ?

---

## 7. Corrections du 30/11/2026 (rapport du lot 6, points 1, 10 et 12)

Source : `rapports/2026-11-30-lot-6-entrepot.md`, décision de Walid du 30/11/2026 (« corriger »). Textes prêts à reporter dans le JSON `flux-data` des pages indiquées. Apostrophes : les champs `what`, `sap` et `ex` de P2P utilisent l'apostrophe typographique (’), les champs `s4` l'apostrophe droite, comme aujourd'hui.

### 7.1 Ordre contrôle / rangement (point 1)

**Ce qui est juste côté SAP.** Avec QM, un article soumis au contrôle entre en stock « en contrôle » à l'entrée de marchandises, et un lot de contrôle est créé. Physiquement, deux conceptions existent, toutes deux standard :

- Contrôle avant rangement : le stock passe par une zone ou un poste de contrôle. La décision d'emploi déclenche ensuite le rangement à l'emplacement définitif (stock accepté) ou vers une zone de litige ou de retour (stock refusé). Dans EWM, cet enchaînement se paramètre dans le pilotage du stockage par processus (étape de contrôle avant le rangement final). C'est ce que montre le zoom.
- Rangement avant décision : le stock est rangé à son emplacement définitif, toujours « en contrôle » ; seul l'échantillon reste en zone de contrôle. La décision d'emploi change alors le statut du stock sans le déplacer (sauf stock refusé). Possible en LE-WM comme en EWM.

Le choix dépend de la place disponible, de la taille de l'échantillon et du risque sur la pièce. Pour une pièce critique comme la vanne, la première conception est la plus courante, et c'est celle du zoom. Le texte actuel de P2P étape 3 ne décrit aucune des deux de façon claire (« contrôle à la porte », puis « rangement vers la zone des pièces sous contrôle », puis contrôle qualité). La correction aligne P2P sur le zoom, sans dire que l'autre conception est fausse.

Champs qui changent, `schemas/flux-p2p.html`, étape 3 « Réception de la marchandise » (les autres champs, dont `s4`, `watch` et `terms`, ne changent pas, sauf l'ajout de 7.2 dans `s4.dp`) :

- `what` : Le fournisseur annonce son envoi, puis la marchandise arrive. L’entrepôt la vérifie au quai (nombre de palettes, état) et la comptabilise : le stock augmente dans SAP. Une pièce sans contrôle qualité part à son emplacement ; une pièce soumise au contrôle attend d’abord en zone de contrôle (étape suivante).
- `sap` :
  1. L’avis d’expédition (ASN) crée une livraison entrante qui prévient l’entrepôt
  2. L’entrée de marchandises augmente le stock et crée l’écriture comptable
  3. EWM crée les tâches de rangement, d’abord vers la zone de contrôle si la pièce est contrôlée : MM-IM sait combien, EWM sait où
- `ex` : Les 1 240 vannes arrivent : réception comptabilisée en stock « en contrôle », vannes déposées en zone de contrôle. Elles seront rangées après la décision qualité (étape 4).

`schemas/flux-p2p-en.html`, step 3 "Goods receipt" (American English):

- `what`: The supplier announces the shipment, then the goods arrive. The warehouse checks them at the dock (pallet count, condition) and posts the receipt: stock goes up in SAP. A part with no quality inspection goes to its bin; a part subject to inspection first waits in an inspection area (next step).
- `sap`:
  1. The advance shipping notice (ASN) creates an inbound delivery that warns the warehouse
  2. The goods receipt raises stock and creates the accounting entry
  3. EWM creates putaway tasks, first to the inspection area if the part is inspected: MM-IM knows how many, EWM knows where
- `ex`: The 1,240 valves arrive: receipt posted as stock in inspection, valves moved to the inspection area. They will be put away after the quality decision (step 4).

Le zoom `flux-reception` (étapes 4 et 5) ne change pas : il est déjà juste.

### 7.2 Niveau du parent et niveaux du zoom (point 10)

Phrase à ajouter à la fin de `s4.dp`, après le texte actuel.

P2P étape 3 (`flux-p2p.html`) :
> Le niveau ne descend pas sous « moyen » parce que le code spécifique qui écrit dans les anciennes tables de stock est à corriger quel que soit l'entrepôt. Dans le zoom « Réception et rangement », chaque étape purement entrepôt, prise seule, peut rester faible (avec Stock Room Management) : le plancher vient de l'entrée de marchandises (étape 3 du zoom), pas de l'entrepôt.

O2C étape 4 (`flux-o2c.html`) :
> Le niveau ne descend pas sous « moyen » parce que le code spécifique qui écrit dans les anciennes tables de stock est à corriger quel que soit l'entrepôt. Dans le zoom « Préparation et expédition », le prélèvement, l'emballage et le chargement, pris seuls, peuvent rester faibles (avec Stock Room Management) ; seule la sortie de marchandises (étape 6 du zoom) reste « moyen » dans tous les cas.

P2P step 3 (`flux-p2p-en.html`):
> The level never drops below medium because custom code that writes to the old stock tables must be fixed whatever the warehouse. In the “Receiving and putaway” zoom, each purely warehouse step, taken alone, can stay low (with Stock Room Management): the floor comes from the goods receipt (step 3 of the zoom), not from the warehouse.

O2C step 4 (`flux-o2c-en.html`):
> The level never drops below medium because custom code that writes to the old stock tables must be fixed whatever the warehouse. In the “Picking and shipping” zoom, picking, packing and loading, taken alone, can stay low (with Stock Room Management); only the goods issue (step 6 of the zoom) stays medium in every case.

Les guillemets anglais sont typographiques (“ ”) pour éviter l'échappement dans le JSON.

### 7.3 Trois termes de glossaire (point 12)

Vérifié le 30/11/2026 : aucun des trois n'existe dans `glossaire.json` ni dans `glossaire.en.json` (ni comme terme, ni comme nom complet). Catégorie `proc`. Ils ne sont pas utilisés en gras dans les blocs `s4` : leur ajout n'est pas bloquant pour `verifier.mjs`, mais il comble le manque relevé par le persona.

`glossaire.json` :

```
{"terme":"Lot de contrôle","nomComplet":"Inspection lot","categorie":"proc","definition":"Dans QM, demande de contrôle créée automatiquement, par exemple à l'entrée de marchandises d'un article soumis au contrôle qualité. Il porte la quantité à contrôler, ce qu'il faut vérifier et les résultats. Tant que la décision d'emploi n'est pas prise, le stock reste « en contrôle ».","pourLeDP":"Suivre le nombre de lots de contrôle ouverts et leur âge : un lot qui traîne, c'est du stock reçu mais inutilisable, et une zone de contrôle qui se remplit.","documents":["inb","p2p"]},
{"terme":"Décision d'emploi","nomComplet":"Usage decision (UD)","categorie":"proc","definition":"Dans QM, verdict qui clôt un lot de contrôle : accepté, refusé ou accepté avec réserve. Elle fait passer le stock « en contrôle » en stock libre ou bloqué, et peut déclencher un mouvement dans l'entrepôt (rangement, mise en zone de retour).","pourLeDP":"Sur une pièce critique, la décision d'emploi ne se force pas pour tenir une date. Exiger un test de bout en bout réception, contrôle, décision, rangement, avec au moins un refus.","documents":["inb","p2p"]},
{"terme":"Document article","nomComplet":"Material document","categorie":"proc","definition":"Pièce créée par SAP à chaque mouvement de stock : entrée, sortie, transfert, écart d'inventaire. Elle dit quel article, combien, où et quand. Un mouvement valorisé crée aussi une pièce comptable. Dans S/4HANA, les documents article s'écrivent dans la table MATDOC.","pourLeDP":"C'est la preuve de chaque mouvement de stock. Dans les tests, vérifier le document article et la pièce comptable qui l'accompagne, pas seulement que la transaction passe.","documents":["inb","outb","p2p","o2c"]}
```

`glossaire.en.json` :

```
{"terme": "Inspection lot", "nomComplet": "", "categorie": "proc", "definition": "In QM, an inspection request created automatically, for example at the goods receipt of an item subject to quality inspection. It holds the quantity to inspect, what to check and the results. Until the usage decision is made, the stock stays “in inspection”.", "pourLeDP": "Track open inspection lots and their age: a lingering lot is stock received but unusable, and an inspection area filling up.", "documents": ["inb", "p2p"], "termeFr": "Lot de contrôle", "nomFr": "Lot de contrôle"},
{"terme": "Usage decision", "nomComplet": "UD", "categorie": "proc", "definition": "In QM, the verdict that closes an inspection lot: accepted, rejected or accepted with reservations. It moves the stock from “in inspection” to unrestricted or blocked stock, and can trigger a move in the warehouse (putaway, transfer to a returns area).", "pourLeDP": "On a critical part, never force the usage decision to hold a date. Require an end-to-end test of receipt, inspection, decision and putaway, with at least one rejection.", "documents": ["inb", "p2p"], "termeFr": "Décision d'emploi", "nomFr": "Décision d'emploi"},
{"terme": "Material document", "nomComplet": "", "categorie": "proc", "definition": "Document SAP creates for every stock movement: receipt, issue, transfer, inventory difference. It records which item, how many, where and when. A valuated movement also creates an accounting document. In S/4HANA, material documents are written to the MATDOC table.", "pourLeDP": "It is the proof of every stock movement. In testing, check the material document and its accounting document, not just that the transaction goes through.", "documents": ["inb", "outb", "p2p", "o2c"], "termeFr": "Document article", "nomFr": "Document article"}
```

Glossaire après ajout : 331 termes (compteur et `CLAUDE.md` à mettre à jour par la session principale).

### 7.4 Faits vérifiés pour cette section

Lus le 30/11/2026, résumés de recherche seulement : help.sap.com et learning.sap.com ne sont pas joignables depuis cette session.

| Fait | Source | Statut |
|---|---|---|
| EWM avec QM : la décision d'emploi déclenche le rangement à l'emplacement définitif (accepté) ou vers une zone de litige (refusé) | SAP Learning, « Carrying out Quality Management Processes in Warehousing (3M0, 5OK) » : https://learning.sap.com/courses/implementing-sap-s-4hana-cloud-public-edition-warehouse-management/introducing-quality-management-in-warehousing_ead9d6f0-625c-4f6c-86bf-814be08a7715 | Vérifié (résumé, cloud public ; principe identique en EWM embarqué, déjà noté section 4) |
| EWM : contrôle qualité avant le rangement final, par une étape de contrôle du pilotage du stockage par processus | Blog SAP Community « EWM & QM integration: quality inspection after GR from production » : https://community.sap.com/t5/supply-chain-management-blog-posts-by-members/ewm-amp-qm-integration-quality-inspection-after-gr-from-production/ba-p/14114995 ; help.sap.com, EWM 9.4 (pilotage par processus) : https://help.sap.com/doc/saphelp_ewm94/9.4/en-US/48/d220690128581de10000000a42189c/content.htm | Vérifié (source secondaire et documentation d'une version ancienne) |
| Rangement du stock en contrôle avant la décision d'emploi, l'échantillon restant en zone de réception | help.sap.com, documentation QM / WM R/3 4.70 : https://help.sap.com/saphelp_470/helpdata/en/c6/f843154afa11d182b90000e829fbfe/content.htm | Vérifié (résumé de recherche, version ancienne ; principe toujours valable, à confirmer pour la version cible) |
