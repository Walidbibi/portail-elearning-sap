# Les tests : lire une recette logistique, et voir quand elle dérape

Dossier de contenu de l'expert SAP, 01/12/2026. Lot 8 « Démarrer sans casse », sujet 6 de `contenus/manques-portail.md`, lancé par Walid le 01/12/2026. Répond au besoin B-006 (« Comprendre une recette qui dérape »). Les autres dossiers du lot : `demarrer-migration.md`, `demarrer-cutover.md`, `demarrer-interfaces.md`, `demarrer-autorisations.md`.

Exemple fil rouge : **Ternova** (fictif), dans son projet de passage à **EWM embarqué** pour l'entrepôt central TN10 (le même projet que `demarrer-cutover.md`). Mêmes codes fictifs que le lot « Données » : société TN01, divisions TN10 (Entrepôt central) et TN20 (Atelier kits), organisation d'achats TA01, organisation commerciale TV01, numéro d'entrepôt EWM TN10. La recette dure huit semaines et compte 420 tests. Tous les chiffres et courbes sont fictifs.

---

## 0. Forme et champs pour le développeur

### Ce que montre la page

Quatre blocs.

1. **L'escalier des tests.** Sept marches qui montent de gauche à droite, du test le plus petit au plus large : test unitaire, string test, SIT, UAT, non-régression, performance, sécurité. Sous chaque marche : qui le mène, en une étiquette. Les trois dernières marches (non-régression, performance, sécurité) sont dessinées comme une rampe parallèle à l'UAT, car elles se font souvent en même temps.
2. **Le tableau de bord de recette.** Quatre graphiques fictifs en grille 2 × 2, sur les semaines 1 à 8 de la recette (la semaine 6 est « aujourd'hui », trait vertical). Les données sont dans `tableau.graphiques[].series`. Une bascule en haut, « Semaine 6 » / « Projection à la semaine 8 », prolonge les courbes en pointillés au rythme actuel.
3. **La recette qui dérape.** Une rangée de cinq signaux (pastilles), puis quatre options de réaction côte à côte (cartes), chacune avec un petit tableau « Ce qu'on gagne / Ce que ça coûte ».
4. **Les dix scénarios de bout en bout.** Une liste numérotée ; chaque ligne renvoie au flux du portail qui le décrit.

Version téléphone : l'escalier devient une liste ; les graphiques s'empilent, un par écran, avec leur valeur de la semaine 6 en clair au-dessus ; les options deviennent des blocs à déplier.

### Éléments cliquables

| Élément | Au clic |
|---|---|
| Chaque marche de l'escalier (7) | Popup : `quoi`, `qui`, `quand`, `preuve`, `entrepot` (ce qui est propre à l'entrepôt), `r` (liste de `[risque, parade]`), `ex`, `dp`. |
| Chaque graphique (4) | Popup : `montre`, `sain`, `inquietant`, `question`, `ex`, `dp`. |
| Chaque signal (5) | Petite popup : `texte`, `question`. |
| Chaque option (4) | Popup : `quoi`, `gain`, `cout`, `risque`, `quand`, `ex`, `dp`. |
| Chaque scénario (10) | Petite popup : `chemin`, `preuve`, `piege`, bouton `lien`. |

Précédent / Suivant parcourt l'escalier, puis les graphiques, puis les options. Les risques s'affichent comme dans les frises. Couleurs des sévérités : celles de `theme.css` (alerte pour « bloquant »), choix de `ux-ui`.

### Champs JSON proposés

```
entete     : { titre, sousTitre, intro, exemple }
escalier   : { titre, intro,
               marches[]: { id, n, t, court, qui, quoi, quand, preuve,
                            entrepot, r[]: [risque, parade], ex, dp } }
tableau    : { titre, intro, semaineCourante, semaines[], basculeLibelles[],
               graphiques[]: { id, t, type, unite, series[]: { id, libelle,
                               valeurs[] }, montre, sain, inquietant,
                               question, ex, dp } ,
               sortie: { titre, criteres[] } }
derive     : { titre, intro, signaux[]: { id, texte, question },
               options[]: { id, t, quoi, gain, cout, risque, quand, ex, dp },
               conclusion }
scenarios  : { titre, intro, items[]: { id, n, t, chemin, preuve, piege,
               lien: { libelle, href } } }
```

`type` vaut `courbes`, `barres` ou `barresEmpilees`. Dans `valeurs`, `null` = pas encore de donnée (semaines 7 et 8). La projection se calcule à partir des deux dernières valeurs, ou se lit dans la série `projection` quand elle est fournie. Le gras `**terme**` n'est utilisé que pour des termes du glossaire ou listés en section 3.

Page proposée : `schemas/demarrer-tests.html` et `schemas/demarrer-tests-en.html`.

---

## 1. Contenu en français

### En-tête

- `titre` : Les tests
- `sousTitre` : Lire une recette logistique, et voir quand elle dérape
- `intro` : En logistique, un test « vert » sur un écran ne prouve rien. Ce qui compte, c'est le flux de bout en bout, joué avec de vraies données, de vrais terminaux et les vrais rôles. Cette page montre les niveaux de test, un tableau de bord de recette, les signaux d'une recette qui dérape et vos options. Cliquez sur une marche, un graphique ou une option.
- `exemple` : Exemple fil rouge : la recette du passage à EWM de Ternova (fictif), huit semaines, 420 tests. Chiffres et courbes fictifs.

### L'escalier des tests (`escalier`)

- `titre` : Du plus petit test au plus large
- `intro` : Chaque marche suppose que la précédente est solide. Sauter une marche, c'est découvrir ses défauts à la suivante, où ils coûtent plus cher.

**Marche 1 · Test unitaire (`id: unitaire`)**
- `n` : 1 · `court` : Unitaire · `qui` : Intégrateur
- `t` : Test unitaire
- `quoi` : Chaque consultant ou développeur vérifie son morceau seul : une règle de rangement, un programme, un formulaire d'étiquette.
- `quand` : Pendant la construction, au fil des sprints.
- `preuve` : Une fiche de test par objet, avec le résultat et la capture.
- `entrepot` : Les étiquettes s'impriment sur une imprimante de test, pas encore sur celles du quai.
- `r` :
  - [Le test unitaire est déclaré « fait » sans preuve., Exiger une fiche par objet avant de l'admettre en string test.]
- `ex` : La règle de rangement « palette complète en rayonnage » est testée seule : elle propose bien un emplacement libre pour une palette de 124 vannes.
- `dp` : Un **Test unitaire** ne prouve que le morceau. Ne pas le compter dans l'avancement de la recette.

**Marche 2 · String test (`id: string`)**
- `n` : 2 · `court` : String · `qui` : Intégrateur et key users
- `t` : String test
- `quoi` : On enchaîne quelques étapes d'un même module : réception, contrôle, rangement, sans encore les autres modules ni les interfaces.
- `quand` : Fin de la construction, avant l'intégration.
- `preuve` : Les enchaînements joués, avec les documents créés à chaque étape.
- `entrepot` : Premier passage sur de vrais **Terminal RF**s, dans une zone de l'entrepôt.
- `r` :
  - [On saute le string test pour gagner du temps : les défauts d'un module arrivent en SIT, mêlés à ceux des interfaces., Garder au moins un string test par flux d'entrepôt.]
- `ex` : Réception, contrôle et rangement des vannes s'enchaînent dans EWM. La facture et l'interface transporteur ne sont pas encore dans le test.
- `dp` : Le **String test** sépare les défauts d'un module de ceux de l'intégration. Demander s'il a été fait, flux par flux.

**Marche 3 · Test d'intégration (`id: sit`)**
- `n` : 3 · `court` : SIT · `qui` : Intégrateur, avec les key users
- `t` : Test d'intégration (SIT)
- `quoi` : On joue les flux de bout en bout, entre modules et avec les interfaces : de la commande au paiement, de la commande client à la facture, avec les écritures comptables.
- `quand` : Réalisation, sur un système d'assurance qualité chargé avec des données migrées.
- `preuve` : Les scénarios de bout en bout joués, avec leurs documents et leurs écritures. Les anomalies ouvertes, par sévérité.
- `entrepot` : Avec les imprimantes du quai, le transporteur (en test chez lui) et l'automate de petites pièces.
- `r` :
  - [Les partenaires externes ne sont pas prêts : on teste les interfaces avec des simulateurs., Fixer au contrat des partenaires leurs dates de test. Rejouer avec eux avant la sortie de SIT.]
  - [Les données de test sont « fabriquées » à la main., Tester avec des données issues de la dernière migration à blanc.]
- `ex` : 64 scénarios joués. L'interface transporteur rejette les colis de plus de 30 kg : défaut majeur, corrigé en deux semaines.
- `dp` : Le **SIT** est le test qui révèle les vrais risques. Demander avec quelles données il est joué, et si les partenaires y participent.
- `lien` : « Voir les interfaces » → `schemas/demarrer-interfaces.html`

**Marche 4 · Recette métier (`id: uat`)**
- `n` : 4 · `court` : UAT · `qui` : Métier
- `t` : Recette métier (UAT)
- `quoi` : Les utilisateurs jouent leur travail réel, avec leurs rôles réels, et disent si le système leur permet de le faire. Le métier la mène ; on l'appelle aussi BAT (Business Acceptance Test).
- `quand` : Après la sortie de SIT, avant la décision de go / no-go.
- `preuve` : Le procès-verbal de recette signé par le process owner, avec les réserves.
- `entrepot` : Des magasiniers, pas seulement des key users, sur les terminaux, avec des volumes proches d'une vraie journée.
- `r` :
  - [Les testeurs utilisent un compte à droits complets., Tester avec les rôles réels ; un défaut d'autorisation trouvé ici ne sera pas trouvé le lundi.]
  - [La recette devient une formation déguisée : les utilisateurs découvrent le système., Former avant l'UAT. L'UAT vérifie ; elle n'apprend pas.]
- `ex` : Six key users et huit magasiniers testent pendant trois semaines. Un magasinier ne peut pas confirmer une tâche : son rôle ne couvre pas la zone petites pièces.
- `dp` : L'**UAT** est la signature du métier. Si l'intégrateur la mène seul, ce n'est pas une UAT.
- `lien` : « Voir les autorisations » → `schemas/demarrer-autorisations.html`

**Marche 5 · Non-régression (`id: regression`)**
- `n` : 5 · `court` : Non-régression · `qui` : Équipe de test du client
- `t` : Test de non-régression
- `quoi` : On vérifie que ce qui marchait marche encore : les autres flux, les autres sites, après chaque correction ou chaque transport.
- `quand` : Pendant toute la recette, et à chaque correction importante.
- `preuve` : La campagne de non-régression rejouée, avec son taux de réussite.
- `entrepot` : Les flux qui ne passent pas par EWM (atelier kits TN20, par exemple) doivent rester intacts.
- `r` :
  - [On ne rejoue rien après une correction : la correction en casse une autre., Automatiser les scénarios clés et les rejouer après chaque lot de corrections.]
- `ex` : 180 tests automatisés rejoués chaque semaine. En semaine 5, une correction du rangement casse l'assemblage des kits dans TN20 : vue grâce à la non-régression.
- `dp` : Le **Test de non-régression** est la seule assurance contre l'effet domino des corrections. Demander ce qui est automatisé et à quelle fréquence on le rejoue.

**Marche 6 · Performance (`id: performance`)**
- `n` : 6 · `court` : Performance · `qui` : Équipe technique
- `t` : Test de performance
- `quoi` : On mesure les temps de réponse et de traitement avec des volumes réels : la vague du matin, la création de 300 livraisons, la clôture.
- `quand` : Fin de la réalisation, sur un système dimensionné comme la production.
- `preuve` : Les temps mesurés, comparés à des objectifs écrits.
- `entrepot` : Le temps de réponse sur le terminal, en bout d'allée, avec le réseau sans fil réel.
- `r` :
  - [Personne n'a écrit d'objectif : « c'est lent » ne se corrige pas., Fixer avec le métier des objectifs chiffrés (par exemple, moins de deux secondes par scan).]
- `ex` : La vague du matin (300 livraisons) se crée en 4 minutes. Le scan en bout d'allée prend 3 secondes : deux bornes sans fil ajoutées.
- `dp` : Un **Test de performance** sans objectif écrit ne conclut rien. Demander les objectifs avant le test.

**Marche 7 · Sécurité (`id: securite`)**
- `n` : 7 · `court` : Sécurité · `qui` : Équipe des habilitations
- `t` : Test de sécurité
- `quoi` : On vérifie que chaque rôle permet de faire son travail, et seulement son travail. On contrôle les conflits de séparation des tâches.
- `quand` : Avec l'UAT, sur les rôles définitifs.
- `preuve` : La matrice des rôles testée, et le rapport des conflits.
- `entrepot` : Chaque rôle d'entrepôt est limité à son numéro d'entrepôt et à ses zones.
- `r` :
  - [On teste les rôles la dernière semaine : les défauts arrivent en hypercare., Tester les rôles dès l'UAT, avec les vrais utilisateurs.]
- `ex` : 22 rôles testés. 3 défauts : un rôle de chef d'équipe sans l'inventaire, deux rôles avec un accès inutile aux prix.
- `dp` : Le **Test de sécurité** évite le classique du lundi matin : « je n'ai pas le droit ». Le faire avant le go / no-go.

### Le tableau de bord de recette (`tableau`)

- `titre` : Le tableau de bord de recette
- `intro` : Quatre graphiques suffisent pour savoir si une recette tient sa date. Regardez les tendances, pas les chiffres du jour. Données fictives : recette de Ternova, semaine 6 sur 8.
- `semaineCourante` : 6
- `semaines` : S1, S2, S3, S4, S5, S6, S7, S8
- `basculeLibelles` : Semaine 6 · Projection à la semaine 8

**Graphique 1 · Avancement (`id: avancement`)**
- `t` : Avancement : tests joués contre tests prévus
- `type` : courbes · `unite` : tests (cumul)
- `series` :
  - `prevu` · Prévu · 50, 105, 160, 215, 270, 320, 370, 420
  - `joue` · Joué · 30, 80, 140, 190, 230, 265, null, null
  - `projection` · Projection au rythme actuel · null, null, null, null, null, 265, 300, 335
- `montre` : Combien de tests ont été joués, contre le plan. L'écart entre les deux courbes, c'est le retard.
- `sain` : Les deux courbes restent proches, ou l'écart se resserre.
- `inquietant` : L'écart s'ouvre chaque semaine. Ici, 55 tests de retard en semaine 6, et la projection finit à 335 sur 420.
- `question` : Qu'est-ce qui empêche de jouer les tests : des anomalies bloquantes, des testeurs absents, un environnement indisponible ?
- `ex` : Ternova joue 35 tests par semaine au lieu de 55. Cause : les testeurs du magasin sont pris par l'activité courante deux jours sur cinq.
- `dp` : Un avancement en retard a une cause précise. La demander avant d'ajouter des testeurs.

**Graphique 2 · Taux de réussite (`id: reussite`)**
- `t` : Taux de réussite au premier passage
- `type` : courbes · `unite` : %
- `series` :
  - `reussite` · Réussis au premier passage · 55, 60, 62, 64, 66, 68, null, null
  - `cible` · Cible de sortie · 95, 95, 95, 95, 95, 95, 95, 95
- `montre` : La part des tests qui passent du premier coup. Elle mesure la qualité de ce qui a été livré à la recette.
- `sain` : Le taux monte vite, puis se stabilise près de la cible. Les tests rejoués après correction passent.
- `inquietant` : Le taux reste bas et plat. Ici, 68 % en semaine 6 : un test sur trois échoue encore au premier passage.
- `question` : Les échecs viennent-ils des données, du paramétrage, des programmes, des autorisations ? La réponse change le remède.
- `ex` : Sur les tests échoués, 40 % viennent de fiches article incomplètes (vue entrepôt), 30 % du paramétrage, 20 % des interfaces, 10 % des rôles.
- `dp` : Un taux bas et plat dit que la construction n'était pas finie. La recette ne rattrapera pas ce retard seule.
- `lien` : « Voir le test qui échoue » → `schemas/donnees-base.html`

**Graphique 3 · Anomalies ouvertes par sévérité (`id: severite`)**
- `t` : Anomalies ouvertes, par sévérité
- `type` : barresEmpilees · `unite` : anomalies
- `series` :
  - `bloquant` · Bloquantes · 2, 4, 5, 6, 7, 6, null, null
  - `majeur` · Majeures · 5, 12, 22, 31, 40, 44, null, null
  - `mineur` · Mineures · 8, 24, 43, 63, 83, 90, null, null
- `montre` : Le stock d'anomalies non corrigées, réparti par **Sévérité**. C'est la dette de la recette.
- `sain` : Le stock monte au début, puis baisse à partir du milieu de la recette. Les bloquantes tombent vite à zéro.
- `inquietant` : Le stock monte encore aux deux tiers de la recette. Les bloquantes ne baissent pas. Ici, 140 anomalies ouvertes, dont 6 bloquantes, en semaine 6.
- `question` : Qui fixe la sévérité ? Combien d'anomalies ouvertes depuis plus de 15 jours ?
- `ex` : 35 anomalies ont plus de 15 jours. 12 attendent une décision du métier, pas une correction.
- `dp` : La sévérité se décide avec le métier, pas par l'équipe qui corrige. Surveiller aussi l'âge : une anomalie vieille attend souvent une décision, pas un développeur.

**Graphique 4 · Arrivées et clôtures (`id: flux`)**
- `t` : Anomalies nouvelles et clôturées, par semaine
- `type` : barres · `unite` : anomalies par semaine
- `series` :
  - `nouvelles` · Nouvelles · 15, 30, 40, 45, 40, 30, null, null
  - `cloturees` · Clôturées · 0, 5, 10, 15, 10, 20, null, null
- `montre` : Combien d'anomalies arrivent et combien partent, chaque semaine. Tant que les arrivées dépassent les clôtures, le stock monte.
- `sain` : Les arrivées baissent, les clôtures montent, et les deux courbes se croisent avant le dernier tiers.
- `inquietant` : Pas de croisement. Ici, 30 arrivées pour 20 clôtures en semaine 6 : le stock monte encore de 10 par semaine.
- `question` : À quel rythme faut-il clôturer pour finir à temps, et l'équipe de correction peut-elle le tenir ?
- `ex` : Pour finir la semaine 8 avec moins de 10 anomalies, Ternova devrait clôturer environ 90 anomalies par semaine. Elle en clôture 20.
- `dp` : C'est le graphique qui dit la vérité sur la date. Si les courbes ne se croisent pas, la date de fin ne tient pas, quoi qu'en dise le planning.

**Critères de sortie (`tableau.sortie`)**
- `titre` : Les critères de sortie de Ternova (fictifs)
- `criteres` :
  - 95 % des tests réussis
  - Zéro anomalie bloquante
  - Au plus 10 anomalies majeures, chacune avec un contournement accepté par le métier
  - Les dix scénarios de bout en bout réussis avec les rôles réels
  - Procès-verbal signé par les process owners

### La recette qui dérape (`derive`)

- `titre` : La recette qui dérape
- `intro` : En semaine 6, la recette de Ternova montre tous les signaux. La date de fin ne bouge pas sur le planning. C'est le moment de décider, pas d'attendre la semaine 8. Les **Critères d'entrée et de sortie** servent ici de référence.

**Les signaux (`signaux`)**
- `avancement` · L'écart entre tests prévus et joués s'ouvre chaque semaine. · Question : pourquoi les tests ne sont-ils pas joués ?
- `plat` · Le taux de réussite au premier passage reste plat. · Question : la construction était-elle finie à l'entrée en recette ?
- `croisement` · Les anomalies nouvelles dépassent les clôtures aux deux tiers de la recette. · Question : quel rythme de clôture faut-il, et qui le tiendra ?
- `age` · Le nombre d'anomalies de plus de 15 jours monte. · Question : lesquelles attendent une décision, et de qui ?
- `vert` · Le statut affiché reste vert. · Question : qui a fixé ce statut, et sur quel critère chiffré ? (**Effet pastèque**)

**Les options (`options`)**

**Option 1 · Décaler (`id: decaler`)**
- `t` : Décaler la date
- `quoi` : On repousse la fin de recette, et donc la bascule, à la prochaine fenêtre possible.
- `gain` : Le périmètre et la qualité sont tenus.
- `cout` : Le coût des équipes pendant le décalage. La fenêtre suivante peut être loin (clôture, saison haute, congés).
- `risque` : Décaler sans traiter la cause : le même retard revient.
- `quand` : Quand les anomalies bloquantes touchent le cœur des flux et qu'aucun contournement ne tient.
- `ex` : Pour Ternova, la fenêtre suivante sans saison haute est six semaines plus tard. Coût estimé : 6 semaines d'équipe projet et d'experts EWM.
- `dp` : Décider tôt coûte moins cher que décider tard : à la semaine 6, on décale de six semaines ; à la veille de la bascule, on perd aussi la confiance des clients prévenus.

**Option 2 · Réduire le périmètre (`id: reduire`)**
- `t` : Réduire le périmètre
- `quoi` : On sort du démarrage une partie qui n'est pas prête, pour la livrer plus tard.
- `gain` : La date est tenue pour l'essentiel.
- `cout` : Une seconde bascule pour la partie sortie. Un contournement en attendant.
- `risque` : Sortir une partie liée au reste : le contournement devient plus lourd que le défaut.
- `quand` : Quand une partie isolable concentre les anomalies.
- `ex` : La zone petites pièces et son automate concentrent 40 % des anomalies. Ternova pourrait démarrer EWM sur les palettes seulement, et garder les petites pièces dans l'ancien mode six semaines.
- `dp` : Faire chiffrer le contournement et la seconde bascule avant de choisir. Un périmètre réduit n'est pas un périmètre gratuit.

**Option 3 · Renforcer (`id: renforcer`)**
- `t` : Renforcer les équipes
- `quoi` : On ajoute des correcteurs, des testeurs, ou des décideurs disponibles.
- `gain` : La date et le périmètre peuvent tenir, si la cause est un manque de bras.
- `cout` : Le coût des renforts. Le temps de les mettre au courant.
- `risque` : Ajouter des personnes à une équipe en retard la ralentit d'abord.
- `quand` : Quand la cause est claire et que le travail se découpe : testeurs absents, une équipe de correction saturée.
- `ex` : Ternova libère trois magasiniers à plein temps pour la recette, et l'intégrateur ajoute un consultant EWM. Effet attendu : 55 tests par semaine et 40 clôtures. Insuffisant seul pour la semaine 8.
- `dp` : Renforcer marche pour un manque de bras, pas pour une construction inachevée. Vérifier la cause avant de payer.

**Option 4 · Démarrer avec réserves (`id: reserves`)**
- `t` : Démarrer avec des réserves
- `quoi` : On démarre à la date prévue avec des anomalies majeures ouvertes, chacune avec un contournement écrit et accepté.
- `gain` : La date est tenue.
- `cout` : Des contournements manuels pendant l'hypercare. Une charge plus lourde pour les équipes du site.
- `risque` : Accepter trop de réserves : l'hypercare devient une recette en production.
- `quand` : Quand il ne reste aucune bloquante et peu de majeures, toutes contournables.
- `ex` : Pas applicable à Ternova en semaine 6 : il reste 6 bloquantes. Applicable si elles tombent à zéro en semaine 8, avec au plus 10 majeures.
- `dp` : Fixer à l'avance le nombre maximal de réserves acceptables. Au-delà, ce n'est plus un démarrage avec réserves, c'est un démarrage raté.

- `conclusion` : Ternova choisit une combinaison : renforcer tout de suite, et préparer une réduction de périmètre (palettes d'abord, petites pièces six semaines plus tard), décidée en semaine 7 si les courbes ne se croisent pas. Le comité de pilotage reçoit les quatre options chiffrées en semaine 6.

### Les dix scénarios de bout en bout (`scenarios`)

- `titre` : Les dix scénarios de bout en bout d'un domaine logistique
- `intro` : Un scénario de bout en bout suit un flux complet, avec ses documents et ses écritures. Ces dix scénarios couvrent l'essentiel d'un domaine logistique. Chacun renvoie au flux du portail qui le décrit.

| `n` | `id` | `t` | `chemin` | `preuve` | `piege` | `lien` |
|---|---|---|---|---|---|---|
| 1 | `achat` | Achat stocké avec contrôle qualité | Commande, réception, contrôle, rangement, facture, paiement | Stock juste, écriture de réception, facture rapprochée | Tester le contrôle seulement en cas d'acceptation | `schemas/flux-p2p.html` |
| 2 | `reception` | Réception annoncée par le fournisseur | Avis d'expédition, livraison entrante, déchargement, Handling Units, rangement | Livraison créée depuis l'avis, palettes rangées | Simuler l'avis au lieu de le recevoir du fournisseur | `schemas/flux-reception.html` |
| 3 | `vente` | Vente et expédition standard | Commande client, livraison, vague, prélèvement, emballage, chargement, sortie, facture | Sortie et coût des ventes justes, facture partie | S'arrêter à la sortie sans tester la facture | `schemas/flux-o2c.html` |
| 4 | `urgence` | Commande urgente et livraison partielle | Commande, rupture partielle, expédition partielle, reliquat | Reliquat suivi, client informé | Ne tester que des commandes complètes | `schemas/flux-expedition.html` |
| 5 | `retour` | Retour client | Retour, réception, contrôle, remise en stock ou rebut, avoir | Stock et avoir justes | Oublier la décision qualité du retour | `schemas/flux-o2c.html` |
| 6 | `transfert` | Transfert entre divisions | Envoi de TN10 vers TN20, transit, réception | Stock en transit puis reçu, valeur juste | Ne tester qu'un côté du transfert | `schemas/flux-reception.html` |
| 7 | `kit` | Assemblage du kit vanne | Calcul des besoins, ordre d'assemblage, consommation, entrée du kit | Composants consommés, kit en stock | Composants sans version de fabrication | `schemas/flux-ptp.html` |
| 8 | `inventaire` | Inventaire et écart | Comptage, écart, recomptage, comptabilisation | Écart en stock et en valeur | Tester sans écart | `schemas/flux-reception.html?etape=6` |
| 9 | `rupture` | Rupture et réapprovisionnement | Calcul des besoins, proposition, commande, réception | Proposition au bon moment et en bonne quantité | Paramètres de planification non repris | `schemas/flux-ptp.html?etape=2` |
| 10 | `cloture` | Clôture mensuelle du stock | Contrôles, écritures de fin de mois, rapprochements | Stock logistique égal au stock comptable | La jouer après le démarrage seulement | `schemas/flux-r2r.html` |

Libellé du bouton `lien` : « Voir le flux ».

---

## 2. Content in English

### Header

- `titre`: Testing
- `sousTitre`: Reading a logistics acceptance test, and seeing when it goes off track
- `intro`: In logistics, a "green" test on one screen proves nothing. What counts is the end-to-end flow, played with real data, real RF devices and real roles. This page shows the test levels, an acceptance test dashboard, the signs of a test phase going off track and your options. Click a step, a chart or an option.
- `exemple`: Running example: the acceptance test of Ternova's move to EWM (fictitious), eight weeks, 420 tests. Figures and curves are fictitious.

### The test staircase (`escalier`)

- `titre`: From the smallest test to the widest
- `intro`: Each step assumes the one before is solid. Skipping a step means finding its defects at the next one, where they cost more.

**Step 1 · Unit test (`id: unitaire`)**
- `n`: 1 · `court`: Unit · `qui`: Integrator
- `t`: Unit test
- `quoi`: Each consultant or developer checks their own piece alone: a putaway rule, a program, a label form.
- `quand`: During build, sprint by sprint.
- `preuve`: A test sheet per object, with the result and a screenshot.
- `entrepot`: Labels print on a test printer, not yet on the dock printers.
- `r`:
  - [The unit test is declared "done" without proof., Require a sheet per object before it is admitted to string testing.]
- `ex`: The "full pallet to racking" putaway rule is tested alone: it does propose a free bin for a pallet of 124 valves.
- `dp`: A **Unit test** only proves the piece. Do not count it in acceptance test progress.

**Step 2 · String test (`id: string`)**
- `n`: 2 · `court`: String · `qui`: Integrator and key users
- `t`: String test
- `quoi`: A few steps of the same module are chained: receipt, inspection, putaway, without the other modules or interfaces yet.
- `quand`: End of build, before integration.
- `preuve`: The chains played, with the documents created at each step.
- `entrepot`: First run on real **RF device**s, in one zone of the warehouse.
- `r`:
  - [String testing is skipped to save time: a module's defects arrive in SIT, mixed with interface defects., Keep at least one string test per warehouse flow.]
- `ex`: Receipt, inspection and putaway of the valves chain together in EWM. The invoice and the carrier interface are not in the test yet.
- `dp`: The **String test** separates a module's defects from integration defects. Ask whether it was done, flow by flow.

**Step 3 · Integration test (`id: sit`)**
- `n`: 3 · `court`: SIT · `qui`: Integrator, with key users
- `t`: Integration test (SIT)
- `quoi`: Flows are played end to end, across modules and with interfaces: from order to payment, from sales order to invoice, with the accounting entries.
- `quand`: Realize, on a quality assurance system loaded with migrated data.
- `preuve`: The end-to-end scenarios played, with their documents and entries. Open defects, by severity.
- `entrepot`: With the dock printers, the carrier (in test on its side) and the small-parts automated storage system.
- `r`:
  - [External partners are not ready: interfaces are tested with simulators., Write partners' test dates into their contracts. Replay with them before SIT exit.]
  - [Test data is "made up" by hand., Test with data from the last mock migration.]
- `ex`: 64 scenarios played. The carrier interface rejects parcels over 30 kg: major defect, fixed in two weeks.
- `dp`: **SIT** is the test that reveals the real risks. Ask what data it runs on, and whether partners take part.
- `lien`: "See interfaces" → `schemas/demarrer-interfaces-en.html`

**Step 4 · User acceptance test (`id: uat`)**
- `n`: 4 · `court`: UAT · `qui`: Business
- `t`: User acceptance test (UAT)
- `quoi`: Users play their real work, with their real roles, and say whether the system lets them do it. The business runs it; it is also called BAT (Business Acceptance Test).
- `quand`: After SIT exit, before the go / no-go decision.
- `preuve`: The acceptance record signed by the process owner, with reservations.
- `entrepot`: Warehouse operators, not just key users, on the RF devices, with volumes close to a real day.
- `r`:
  - [Testers use an all-powerful account., Test with real roles; an authorization defect found here will not be found on Monday.]
  - [Acceptance turns into disguised training: users discover the system., Train before UAT. UAT checks; it does not teach.]
- `ex`: Six key users and eight operators test for three weeks. One operator cannot confirm a task: their role does not cover the small-parts zone.
- `dp`: **UAT** is the business's sign-off. If the integrator runs it alone, it is not UAT.
- `lien`: "See authorizations" → `schemas/demarrer-autorisations-en.html`

**Step 5 · Regression (`id: regression`)**
- `n`: 5 · `court`: Regression · `qui`: Customer test team
- `t`: Regression test
- `quoi`: You check that what worked still works: other flows, other sites, after each fix or transport.
- `quand`: Throughout acceptance testing, and after each significant fix.
- `preuve`: The regression campaign replayed, with its pass rate.
- `entrepot`: Flows that do not go through EWM (kit workshop TN20, for example) must stay intact.
- `r`:
  - [Nothing is replayed after a fix: the fix breaks something else., Automate key scenarios and replay them after each batch of fixes.]
- `ex`: 180 automated tests replayed every week. In week 5, a putaway fix breaks kit assembly in TN20: caught by regression testing.
- `dp`: The **Regression test** is the only insurance against fixes knocking each other over. Ask what is automated and how often it is replayed.

**Step 6 · Performance (`id: performance`)**
- `n`: 6 · `court`: Performance · `qui`: Technical team
- `t`: Performance test
- `quoi`: Response and processing times are measured with real volumes: the morning wave, creating 300 deliveries, period-end closing.
- `quand`: End of Realize, on a system sized like production.
- `preuve`: The measured times, compared with written targets.
- `entrepot`: Response time on the RF device, at the end of an aisle, on the real wireless network.
- `r`:
  - [Nobody wrote a target: "it's slow" cannot be fixed., Agree numeric targets with the business (for example, under two seconds per scan).]
- `ex`: The morning wave (300 deliveries) is created in 4 minutes. A scan at the end of an aisle takes 3 seconds: two wireless access points added.
- `dp`: A **Performance test** without a written target concludes nothing. Ask for the targets before the test.

**Step 7 · Security (`id: securite`)**
- `n`: 7 · `court`: Security · `qui`: Authorizations team
- `t`: Security test
- `quoi`: You check that each role lets people do their job, and only their job. Segregation-of-duties conflicts are checked.
- `quand`: With UAT, on the final roles.
- `preuve`: The tested role matrix, and the conflict report.
- `entrepot`: Each warehouse role is limited to its warehouse number and its zones.
- `r`:
  - [Roles are tested in the last week: defects arrive in hypercare., Test roles from UAT, with real users.]
- `ex`: 22 roles tested. 3 defects: a team leader role without stock counting, two roles with needless access to prices.
- `dp`: The **Security test** avoids the Monday-morning classic: "I'm not authorized". Run it before the go / no-go.

### The acceptance test dashboard (`tableau`)

- `titre`: The acceptance test dashboard
- `intro`: Four charts are enough to know whether an acceptance test will meet its date. Look at trends, not today's figures. Fictitious data: Ternova's acceptance test, week 6 of 8.
- `semaineCourante`: 6
- `semaines`: W1, W2, W3, W4, W5, W6, W7, W8
- `basculeLibelles`: Week 6 · Projection to week 8

**Chart 1 · Progress (`id: avancement`)**
- `t`: Progress: tests run against tests planned
- `type`: courbes · `unite`: tests (cumulative)
- `series`:
  - `prevu` · Planned · 50, 105, 160, 215, 270, 320, 370, 420
  - `joue` · Run · 30, 80, 140, 190, 230, 265, null, null
  - `projection` · Projection at current pace · null, null, null, null, null, 265, 300, 335
- `montre`: How many tests have been run, against the plan. The gap between the two curves is the delay.
- `sain`: The two curves stay close, or the gap narrows.
- `inquietant`: The gap widens every week. Here, 55 tests behind in week 6, and the projection ends at 335 out of 420.
- `question`: What is stopping tests from being run: blocking defects, absent testers, an unavailable environment?
- `ex`: Ternova runs 35 tests a week instead of 55. Cause: warehouse testers are taken by day-to-day work two days out of five.
- `dp`: Late progress has a precise cause. Ask for it before adding testers.

**Chart 2 · Pass rate (`id: reussite`)**
- `t`: First-time pass rate
- `type`: courbes · `unite`: %
- `series`:
  - `reussite` · Passed first time · 55, 60, 62, 64, 66, 68, null, null
  - `cible` · Exit target · 95, 95, 95, 95, 95, 95, 95, 95
- `montre`: The share of tests that pass the first time. It measures the quality of what was delivered to acceptance testing.
- `sain`: The rate rises fast, then levels off near the target. Tests rerun after a fix pass.
- `inquietant`: The rate stays low and flat. Here, 68% in week 6: one test in three still fails the first time.
- `question`: Do failures come from data, configuration, code or authorizations? The answer changes the remedy.
- `ex`: Of the failed tests, 40% come from incomplete material masters (warehouse view), 30% from configuration, 20% from interfaces, 10% from roles.
- `dp`: A low, flat rate says the build was not finished. Acceptance testing will not make up for it alone.
- `lien`: "See the failing test" → `schemas/donnees-base-en.html`

**Chart 3 · Open defects by severity (`id: severite`)**
- `t`: Open defects, by severity
- `type`: barresEmpilees · `unite`: defects
- `series`:
  - `bloquant` · Blocking · 2, 4, 5, 6, 7, 6, null, null
  - `majeur` · Major · 5, 12, 22, 31, 40, 44, null, null
  - `mineur` · Minor · 8, 24, 43, 63, 83, 90, null, null
- `montre`: The backlog of unfixed defects, split by **Severity**. It is the acceptance test's debt.
- `sain`: The backlog rises at first, then falls from the middle of the test phase. Blocking defects drop to zero fast.
- `inquietant`: The backlog is still rising two-thirds of the way through. Blocking defects are not falling. Here, 140 open defects, 6 of them blocking, in week 6.
- `question`: Who sets severity? How many defects have been open for more than 15 days?
- `ex`: 35 defects are older than 15 days. 12 are waiting for a business decision, not a fix.
- `dp`: Severity is decided with the business, not by the team doing the fixing. Watch age too: an old defect is often waiting for a decision, not a developer.

**Chart 4 · Arrivals and closures (`id: flux`)**
- `t`: New and closed defects, per week
- `type`: barres · `unite`: defects per week
- `series`:
  - `nouvelles` · New · 15, 30, 40, 45, 40, 30, null, null
  - `cloturees` · Closed · 0, 5, 10, 15, 10, 20, null, null
- `montre`: How many defects arrive and how many leave, each week. As long as arrivals exceed closures, the backlog grows.
- `sain`: Arrivals fall, closures rise, and the two cross before the last third.
- `inquietant`: No crossing. Here, 30 arrivals for 20 closures in week 6: the backlog still grows by 10 a week.
- `question`: What closure rate is needed to finish on time, and can the fix team sustain it?
- `ex`: To end week 8 with fewer than 10 defects, Ternova would need to close about 90 defects a week. It closes 20.
- `dp`: This is the chart that tells the truth about the date. If the curves do not cross, the end date will not hold, whatever the plan says.

**Exit criteria (`tableau.sortie`)**
- `titre`: Ternova's exit criteria (fictitious)
- `criteres`:
  - 95% of tests passed
  - Zero blocking defects
  - At most 10 major defects, each with a workaround accepted by the business
  - The ten end-to-end scenarios passed with real roles
  - Record signed by the process owners

### A test phase going off track (`derive`)

- `titre`: A test phase going off track
- `intro`: In week 6, Ternova's acceptance test shows every sign. The end date does not move on the plan. This is the time to decide, not to wait for week 8. The **Entry and exit criteria** are the reference here.

**Signs (`signaux`)**
- `avancement` · The gap between planned and run tests widens every week. · Question: why are tests not being run?
- `plat` · The first-time pass rate stays flat. · Question: was the build finished when acceptance testing started?
- `croisement` · New defects outnumber closures two-thirds of the way through. · Question: what closure rate is needed, and who will sustain it?
- `age` · The number of defects older than 15 days is rising. · Question: which ones are waiting for a decision, and from whom?
- `vert` · The reported status stays green. · Question: who set that status, and on what numeric criterion? (**Watermelon effect**)

**Options (`options`)**

**Option 1 · Postpone (`id: decaler`)**
- `t`: Postpone the date
- `quoi`: The end of acceptance testing, and so cutover, is pushed to the next possible window.
- `gain`: Scope and quality are kept.
- `cout`: The cost of the teams during the delay. The next window may be far off (closing, peak season, holidays).
- `risque`: Postponing without treating the cause: the same delay comes back.
- `quand`: When blocking defects hit the core of the flows and no workaround holds.
- `ex`: For Ternova, the next window outside peak season is six weeks later. Estimated cost: 6 weeks of project team and EWM experts.
- `dp`: Deciding early costs less than deciding late: in week 6 you postpone by six weeks; on the eve of cutover you also lose the trust of customers who were warned.

**Option 2 · Reduce scope (`id: reduire`)**
- `t`: Reduce scope
- `quoi`: A part that is not ready is taken out of go-live, to be delivered later.
- `gain`: The date holds for the essentials.
- `cout`: A second cutover for the part taken out. A workaround in the meantime.
- `risque`: Taking out a part tied to the rest: the workaround becomes heavier than the defect.
- `quand`: When a separable part concentrates the defects.
- `ex`: The small-parts zone and its automated storage system account for 40% of defects. Ternova could start EWM on pallets only, and keep small parts in the old mode for six weeks.
- `dp`: Have the workaround and the second cutover costed before choosing. A reduced scope is not a free scope.

**Option 3 · Reinforce (`id: renforcer`)**
- `t`: Reinforce the teams
- `quoi`: Fixers, testers, or available decision-makers are added.
- `gain`: Date and scope can hold, if the cause is a lack of hands.
- `cout`: The cost of reinforcements. The time to bring them up to speed.
- `risque`: Adding people to a late team slows it down at first.
- `quand`: When the cause is clear and the work can be split: absent testers, an overloaded fix team.
- `ex`: Ternova frees three warehouse operators full time for testing, and the integrator adds an EWM consultant. Expected effect: 55 tests a week and 40 closures. Not enough on its own for week 8.
- `dp`: Reinforcing works for a lack of hands, not for an unfinished build. Check the cause before paying.

**Option 4 · Go live with reservations (`id: reserves`)**
- `t`: Go live with reservations
- `quoi`: Go-live happens on the planned date with major defects open, each with a written, accepted workaround.
- `gain`: The date holds.
- `cout`: Manual workarounds during hypercare. A heavier load for site teams.
- `risque`: Accepting too many reservations: hypercare becomes acceptance testing in production.
- `quand`: When no blocking defect remains and few major ones, all with workarounds.
- `ex`: Not applicable to Ternova in week 6: 6 blocking defects remain. Applicable if they drop to zero by week 8, with at most 10 major ones.
- `dp`: Set the maximum number of acceptable reservations in advance. Beyond it, this is not a go-live with reservations, it is a failed go-live.

- `conclusion`: Ternova chooses a combination: reinforce at once, and prepare a scope reduction (pallets first, small parts six weeks later), decided in week 7 if the curves do not cross. The steering committee receives the four options, costed, in week 6.

### The ten end-to-end scenarios (`scenarios`)

- `titre`: The ten end-to-end scenarios of a logistics domain
- `intro`: An end-to-end scenario follows a complete flow, with its documents and entries. These ten cover most of a logistics domain. Each links to the portal flow that describes it.

| `n` | `id` | `t` | `chemin` | `preuve` | `piege` | `lien` |
|---|---|---|---|---|---|---|
| 1 | `achat` | Stocked purchase with quality inspection | Order, receipt, inspection, putaway, invoice, payment | Correct stock, receipt entry, invoice matched | Testing inspection only when goods are accepted | `schemas/flux-p2p-en.html` |
| 2 | `reception` | Receipt notified by the supplier | Shipping notice, inbound delivery, unloading, Handling Units, putaway | Delivery created from the notice, pallets put away | Simulating the notice instead of receiving it from the supplier | `schemas/flux-reception-en.html` |
| 3 | `vente` | Standard sale and shipment | Sales order, delivery, wave, picking, packing, loading, goods issue, invoice | Correct goods issue and cost of sales, invoice sent | Stopping at goods issue without testing the invoice | `schemas/flux-o2c-en.html` |
| 4 | `urgence` | Urgent order and partial delivery | Order, partial shortage, partial shipment, backorder | Backorder tracked, customer informed | Testing only complete orders | `schemas/flux-expedition-en.html` |
| 5 | `retour` | Customer return | Return, receipt, inspection, restock or scrap, credit note | Correct stock and credit note | Forgetting the quality decision on the return | `schemas/flux-o2c-en.html` |
| 6 | `transfert` | Transfer between plants | Shipment from TN10 to TN20, transit, receipt | Stock in transit then received, correct value | Testing only one side of the transfer | `schemas/flux-reception-en.html` |
| 7 | `kit` | Valve kit assembly | Planning, assembly order, consumption, kit receipt | Components consumed, kit in stock | Components without a production version | `schemas/flux-ptp-en.html` |
| 8 | `inventaire` | Stock count and gap | Count, gap, recount, posting | Gap in stock and in value | Testing without a gap | `schemas/flux-reception-en.html?etape=6` |
| 9 | `rupture` | Shortage and replenishment | Planning, proposal, order, receipt | Proposal at the right time and quantity | Planning parameters not carried over | `schemas/flux-ptp-en.html?etape=2` |
| 10 | `cloture` | Month-end stock closing | Checks, month-end entries, reconciliations | Logistics stock equals accounting stock | Playing it only after go-live | `schemas/flux-r2r-en.html` |

`lien` button label: "See the flow".

---

## 3. Termes du glossaire

Vérifiés le 01/12/2026 dans `glossaire.json` et `glossaire.en.json`.

**Déjà présents, utilisés en gras (FR / EN) :** EWM embarqué (Embedded EWM), Test unitaire (Unit test), String test, Terminal RF (RF device), SIT, UAT, Test de non-régression (Regression test), Test de performance (Performance test), Test de sécurité (Security test), Sévérité (Severity), Critères d'entrée et de sortie (Entry and exit criteria), Effet pastèque (Watermelon effect).

Le titre de la marche 3 dit « Test d'intégration » en clair, sans gras : le terme du glossaire s'écrit « Test d’intégration » avec l'apostrophe typographique. Si `ux-ui` veut le mettre en gras, reprendre ce caractère exact.

**À créer :**

| Français | Anglais | Cat. | Définition FR | Définition EN | Pour le DP (FR) | Pour le DP (EN) |
|---|---|---|---|---|---|---|
| Anomalie | Defect | test | Écart entre ce que fait le système et ce qui est attendu, trouvé pendant un test. Elle a une sévérité, un responsable et un âge. | A gap between what the system does and what is expected, found during a test. It has a severity, an owner and an age. | Demander pour chacune : donnée, paramétrage, programme ou autorisation ? | Ask for each one: data, configuration, code or authorization? |
| Scénario de bout en bout | End-to-end scenario | test | Test qui suit un flux complet, entre modules et interfaces, avec ses documents et ses écritures. | A test following a complete flow, across modules and interfaces, with its documents and entries. | L'unité qui compte pour décider d'un démarrage, plus que le nombre de tests. | The unit that counts for a go-live decision, more than the number of tests. |
| Taux de réussite | Pass rate | test | Part des tests réussis, souvent mesurée au premier passage. | Share of tests passed, often measured on the first run. | Un taux bas et plat dit que la construction n'était pas finie. | A low, flat rate says the build was not finished. |
| Courbe d'arrivée et de clôture | Defect arrival and closure curve | test | Nombre d'anomalies nouvelles et clôturées par semaine. Le stock baisse quand les clôtures dépassent les arrivées. | Number of new and closed defects per week. The backlog falls when closures exceed arrivals. | Si les deux courbes ne se croisent pas, la date de fin ne tient pas. | If the two curves do not cross, the end date will not hold. |
| Âge des anomalies | Defect ageing | test | Depuis combien de temps une anomalie est ouverte. | How long a defect has been open. | Une anomalie vieille attend souvent une décision, pas une correction. | An old defect is often waiting for a decision, not a fix. |

---

## 4. Points à vérifier

| Point | Statut |
|---|---|
| Outils de test (Cloud ALM, automatisation par Tricentis) | Non cités dans les textes. Pour mémoire : la gestion des tests de SAP Cloud ALM et l'automatisation Tricentis intégrée à Cloud ALM, ouverte aux clients SAP Enterprise Support (support.sap.com, lu le 01/12/2026) |
| Seuils de sortie, taux, courbes, rythmes de clôture | Exemples fictifs ; « dépend du projet » (B-005) |

Qui mène quel test : tranché par Walid le 01/12/2026. Le SIT est mené par l'intégrateur, avec les key users ; l'UAT, aussi appelée BAT, est menée par le métier. Le glossaire (« UAT », « Qui mène quel test ») est aligné.

Aucune date de fin de maintenance dans ce dossier.

---

## 5. Sources

Lues le 01/12/2026.

- SAP Support, Tricentis Test Automation for SAP intégré à SAP Cloud ALM : https://support.sap.com/en/alm/partners/test-automation.html
- SAP Support, gestion des tests dans SAP Cloud ALM : https://support.sap.com/ja/alm/sap-cloud-alm/implementation/sap-cloud-alm-implementation-expert-portal/testmanagement.html
- Portail : `glossaire.json` (termes de test), `frises/rollout.json` (SIT de Nordval : 64 scénarios, interface transporteur), `frises/brownfield.json` (Ternova, 2 000 tests de régression), `contenus/donnees-base.md` (le test qui échoue), `contenus/manques-portail.md` (sujet 6), `besoins.md` (B-006).
