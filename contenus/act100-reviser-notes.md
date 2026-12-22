# ACT100, réviser en cliquant · note de relecture

Relecture de `contenus/act100-reviser.json` par l'expert SAP, le 22/12/2026. Le fichier est corrigé directement : 36 cartes et 6 introductions de bloc, 51 modifications. Structure, id et nombre de cartes (162) inchangés. Site non touché.

Principe : quand l'examen et la réalité diffèrent, la carte dit les deux (« À l'examen », « En pratique »).

## 1. Corrections

### Erreurs de fond et faits dépassés

| id | Avant | Après |
|---|---|---|
| c5e3 | Classic Extensibility : on-premise uniquement | On-premise et cloud privé, jamais en cloud public ; la réponse d'examen possible (« on-premise uniquement ») est signalée comme telle |
| c5p2 | Le Readiness Check compare le coût d'une conversion aux bénéfices d'une nouvelle implémentation | Il montre l'effort d'une conversion et éclaire le choix ; il ne chiffre pas |
| c5p3 | Garder le code tel quel n'est jamais une option | Vrai à l'examen ; en réalité, un programme utile et compatible peut rester inchangé, après analyse et test |
| Intro « Les 8 types de tests », c5t1 | L'intégrateur mène seulement le test unitaire | Réponse d'examen ; sur le terrain, il mène souvent aussi string test et intégration (aligné sur le glossaire) |
| c4c2 | WM remplacé par « une gestion de stock simplifiée » | Stock Room Management, nommé ; droit d'usage de WM jusqu'à fin 2030 sous contrat cloud |
| c4o5 | Signavio et WalkMe pas encore reliés | WalkMe appartient à SAP depuis le 12/09/2024 ; absence de lien donnée comme réponse d'examen, à vérifier |
| c4o3 | Tricentis et Syniti, « pas des produits SAP » | Éditeurs partenaires ; licence Tricentis incluse dans Enterprise Support, à ce jour jusqu'au 31/07/2027 |
| c4o4 | Syniti, partenaire, sans plus | Sigle ADMM expliqué ; Syniti appartient à Capgemini depuis décembre 2024 |
| c5s2, c6n2 | Solution Manager sans date | Maintenance standard de la 7.2 jusqu'à fin 2027. c5s2 : pas de droit d'usage dans un contrat RISE ; Cloud ALM aussi inclus dans les abonnements cloud |
| c6c3 | CPEA seul | BTPEA depuis avril 2024 ; le CPEA concerne surtout les contrats existants |
| c6c1 | « Custom Fields and Logic » ; « centré finance » ; « infrastructure SAP par défaut » ; TCO le plus bas | Custom Fields et Custom Logic séparés ; ABAP Cloud ajouté ; périmètre plus réduit qu'en cloud privé ; infrastructure choisie par SAP ; TCO « souvent » le plus bas |
| c6c2 | « Tout est possible, y compris modifier le code SAP » ; deux chemins | Techniquement possible, mais contraire à la Golden Rule 4 ; Selective Data Transition ajoutée |
| c6g4 | Éviter BAdI et user exits, sans nuance | Ajout des quatre niveaux d'extension A à D (août 2025) |
| c6n3 | Équipe SAP HEC ; 43 versions | HEC à l'examen, SAP Enterprise Cloud Services aujourd'hui ; 43 marqué « à vérifier » |
| c6t3 | DMO : la base source sert toujours de repli | Si l'ECC est déjà sur HANA, pas de DMO : le repli repose sur une sauvegarde |
| c5d1 | Reprise d'un minimum de transactionnel | Vrai en nouvelle implémentation ; une conversion garde tout l'historique |
| c2explore | Questionnaire rempli en Explore (contredit c7q1) | Rempli une première fois en Prepare, mis à jour en Explore |
| c2pn | Building block = document de paramétrage (contredit c1n3) | Réglages et leur document de paramétrage |
| c3c2 | « Installer » Cloud ALM | « Mettre en place » (service cloud) |
| c4o2 | SAP Cloud Integration, sans lien avec la suite | Fait partie d'Integration Suite |
| Intro « Clean Core dans une conversion » | « Sur un core model […] c'est le principal poste de coût » | « Sur un ECC […] souvent l'un des premiers postes de coût » |
| Intro « RISE with SAP » | Sans les noms actuels | Ajout : SAP Cloud ERP et SAP Cloud ERP Private |

### Vouvoiement

- c1s3 : « ta voiture, tu ouvres le capot […] tu règles » devient « votre voiture, vous ouvrez […] vous réglez ».
- Introductions « Une même notion, trois noms » et « Les 6 phases » : « Clique » devient « Cliquez ».

### Exemple généralisé

- c1t3 : exemple réécrit en cas général, « Avec un core model existant · le fit-to-standard reste utile ».

### Renvois au support ou à un quiz

- c1b, c1t3 : « selon le support » devient « selon la méthode SAP Activate » et « selon le cas type de la méthode ».
- c2explore : « 6 étapes sur une figure, 7 activités sur une autre » devient une explication de la 7e activité.
- c2deploy : « schéma officiel » devient « modèle de référence ».
- c2w10 : la phrase sur la figure 30 est retirée.
- c5t2 : « Le quiz officiel attribue […] » devient la différence entre string test et UAT.
- Introduction « Contrats » : « Le support écrit "Fixed Term" » devient une introduction au bloc.
- c7s2 : « c'est le distracteur du quiz » devient « mais de transition ».
- c2l1, c3a, c3d5, c3d6, c4m3, c5s2, c6r4, c7p4 : tournures de question d'examen (« Réponse attendue », « est faux », « : vrai ») remplacées par l'explication.

### Jeux de rôle

Tous les renvois sont comparés aux 13 cas. Une correction : c5g2 (Steering Committee) passe de 2 à 8, le cas sur la gouvernance. Les autres sont justes. Le plus lâche : c3d5 (qualité des données) vers le cas 10, qui parle de volume et d'historique ; gardé.

## 2. À vérifier

1. **c1n1 à c1n3** : Solution Editor, Implementation Assistant et Building Block Builder sont, à ma connaissance, des écrans du Solution Builder plutôt que des synonymes de package, scope item et building block. Non confirmé en ligne ; tableau laissé tel quel. **Tranché par Walid le 22/12/2026 : à garder, le tableau vient du livre SAP Activate.**
2. **c3r1, c3c2** : QG0 n'apparaît pas dans les sources SAP publiques lues. Quality Gate 1 en Prepare est confirmé. Laissé tel quel, comme dans le glossaire.
3. **c4o5** : lien technique entre Signavio et WalkMe. Le cours SAP les dit complémentaires, sans lien décrit ; aucune date de disponibilité trouvée.
4. **c4o3** : licence Tricentis après le 31/07/2027 (date reprise du dossier des mises en situation, non relue ce jour).
5. **c4o4** : poursuite de la vente de Syniti ADMM par SAP depuis le rachat.
6. **c6n3** : 43 pays pour l'EML. Trouvé dans une seule présentation SAP ancienne (« jusqu'à 43 »). Pas de source SAP qui dise « HEC renommé ECS » mot pour mot : les rapports d'audit de SAP emploient le nom SAP Enterprise Cloud Services.
7. **c6c1** : hébergement du cloud public. Les sources SAP se contredisent (centre SAP ou hyperscaler), d'où « infrastructure choisie par SAP ».
8. **c6c2** : 25 secteurs, non vérifié.
9. **c5p1** : roadmap Intelligent Enterprise et ses 4 scénarios, présence actuelle dans le Roadmap Viewer non vérifiée.
10. **c7q3** : organisation du support comme critère de sortie nommé de Realize (déjà « à vérifier » au cas 7).
11. **c2l5** : le plan de bascule rattaché au workstream Data Management. Confirmé par une source secondaire seulement.
12. **c2run (16 standards), c7p3 à c7p5 (canaux, outils d'IA, 2 à 5 contacts Concur)** : repris du livre, non relus en ligne. Ces noms changent souvent.
13. **c5e3** : je n'ai pas pu lire la réponse d'examen officielle ; la carte dit « peut être ».

### Décisions de Walid, 22/12/2026

Points 2 à 13, traités avec le skill SAP Activate. Ces décisions disent quoi écrire sur les cartes ; elles ne confirment pas les faits, qui restent à vérifier.

| Point | Cartes | Décision appliquée |
|---|---|---|
| 2, QG0 | c3r1, c3c2 | Gardé pour l'examen ; en projet, gates à vérifier dans le contrat |
| 3, Signavio et WalkMe | c4o5 | Gardé ; ne pas promettre d'intégration |
| 4, Tricentis | c4o3 | Gardé ; confirmation écrite de SAP si les tests dépassent le 31/07/2027 |
| 5, Syniti | c4o4 | Gardé ; vendeur et prix à confirmer avant chiffrage |
| 6, EML | c6n3 | Gardé ; contrôler chaque pays du périmètre |
| 7, hébergement du cloud public | c6c1 | « SAP par défaut » à l'examen ; lieu à écrire au contrat |
| 8, 25 secteurs | c6c2 | « selon le cours » ; vérifier le secteur du client |
| 9, Intelligent Enterprise | c5p1 | « selon le cours » ; à vérifier avant de la citer |
| 10, sortie de Realize | c7q3 | Gardé ; frontière hypercare / run à écrire au contrat |
| 11, plan de bascule | c2l5 | Gardé ; nommer un responsable de la bascule |
| 12, Run et support | c2run, c7p3 à c7p5 | « selon le cours » ; se fier au contrat de support |
| 13, Classic Extensibility | c5e3 | À l'examen : « on-premise uniquement » ; en projet : aussi en cloud privé, à limiter |

## 3. Glossaire

### Termes proposés (9)

| Terme FR / EN | nomComplet FR / EN | Catégorie | Définition FR / EN | Pour le DP FR / EN |
|---|---|---|---|---|
| BTPEA / BTPEA | SAP BTP Enterprise Agreement (FR et EN) | tech | Contrat de crédits prépayés pour les services BTP, lancé en avril 2024. Il prend la suite du CPEA. / Prepaid credit contract for BTP services, launched in April 2024. It succeeds the CPEA. | Un dépassement se paie au prix catalogue : suivre la consommation chaque mois. / Overage is billed at list price: track consumption every month. |
| Niveaux de Clean Core / Clean core levels | Niveaux A à D / Levels A to D | tech | Classement des extensions par SAP depuis août 2025 : A, API publiées ; B, interfaces classiques documentées ; C, objets internes de SAP ; D, techniques déconseillées, dont les modifications. / SAP's ranking of extensions since August 2025: A, released APIs; B, documented classic interfaces; C, SAP internal objects; D, non-recommended techniques, including modifications. | Demander la part d'extensions par niveau : C et D annoncent le coût des montées de version. / Ask for the share of extensions per level: C and D predict upgrade cost. |
| SAP Enterprise Cloud Services / SAP Enterprise Cloud Services | ECS (FR et EN) | run | Organisation de SAP qui héberge et exploite les systèmes en cloud privé. Le cours dit encore HEC. / SAP organisation that hosts and operates private cloud systems. The course still says HEC. | Lire le document Roles and Responsibilities : ce qui n'y figure pas reste chez vous. / Read the Roles and Responsibilities document: what is not listed stays with you. |
| Process Adherence / Process Adherence | Respect du processus cible / Conformance to the target process | tech | Mesure, dans SAP Signavio, de l'écart entre le processus réel en production et le processus cible. / Measurement, in SAP Signavio, of the gap between the real process in production and the target process. | Montre quels sites contournent le core model après le go-live. / Shows which sites bypass the core model after go-live. |
| Solution Documentation / Solution Documentation | Documentation de la solution / (vide) | meth | Description de la solution telle qu'elle doit fonctionner : processus, réglages, développements. Référence du string test. / Description of how the solution should work: processes, settings, developments. Reference for the string test. | Sans elle à jour, ni les tests ni le passage à l'exploitation ne tiennent. / If it is out of date, neither testing nor handover to operations holds. |
| Expert Configuration / Expert Configuration | Configuration faite par SAP / Configuration done by SAP | tech | En cloud public, réglage que les écrans SSCUI ne proposent pas et que SAP fait sur demande. Périmètre à vérifier. / In public cloud, a setting not offered in the SSCUI screens and made by SAP on request. Scope to be checked. | Lister ces demandes en Explore : leur délai dépend de SAP. / List these requests in Explore: their lead time depends on SAP. |
| Learning Needs Analysis / Learning Needs Analysis | Analyse des besoins de formation / Training needs analysis | meth | Analyse qui compare les compétences de l'équipe projet à celles qu'il faut, pour bâtir le plan de formation. / Analysis comparing the project team's skills with those required, to build the training plan. | À faire en Prepare : des key users non formés ralentissent les ateliers. / Do it in Prepare: untrained key users slow the workshops down. |
| Software Provisioning Manager / Software Provisioning Manager | SWPM (FR et EN) | tech | Outil SAP qui installe, copie ou déplace un système sans changer sa version. / SAP tool that installs, copies or moves a system without changing its release. | À ne pas confondre avec SUM, qui change la version. / Not to be confused with SUM, which changes the release. |
| Scrum / Scrum | (vide) | agile | Cadre de travail agile en petites équipes et en sprints, avec un Product Owner qui fixe les priorités. / Agile framework with small teams and sprints, where a Product Owner sets priorities. | Le Product Owner vient du métier : vérifier sa disponibilité réelle. / The Product Owner comes from the business: check real availability. |

### Termes existants à retoucher

- **Run** : la définition place l'hypercare en Run. L'hypercare fait partie de Deploy (c1t1, c2deploy, cas 7). Proposition : « Exploitation après l'hypercare : maintenance et amélioration continue. »
- **Integrated toolchain** : WalkMe y est cité avec les partenaires. Il appartient à SAP depuis le 12/09/2024.
- **WalkMe** : même ajout ; « pas encore relié à Signavio » à marquer « à vérifier ».
- **CPEA** : ajouter que le BTPEA lui succède depuis avril 2024.
- **SAP Solution Manager** : ajouter la fin de maintenance standard, fin 2027, et l'absence de droit d'usage en RISE.
- **Syniti ADMM** : ajouter l'appartenance à Capgemini depuis décembre 2024.

Reprendre les mêmes retouches dans `glossaire.en.json`.

## 4. Sources (22/12/2026)

Pages lues :

- SAP Support, FAQ ALM (Solution Manager fin 2027, droits d'usage en RISE, Cloud ALM) : https://support.sap.com/en/alm/faq.html
- SAP Learning, chaîne d'outils par phase (jalons, liens au niveau L4, Tricentis, WalkMe) : https://learning.sap.com/courses/discovering-sap-activate-implementation-tools-and-methodology/using-sap-integrated-toolchain-across-sap-activate-phases-for-process-driven-erp-transformation_fd9fe0a1-a92f-48c9-bbdb-98511b384dab
- SAP News, août 2025, niveaux d'extension A à D : https://news.sap.com/2025/08/extend-sap-s4hana-cloud-right-way-clean-clear/
- SAP News, novembre 2025, LeanIX, Signavio et WalkMe : https://news.sap.com/2025/11/leanix-signavio-walkme-sap-transformation-excellence-summit/

Vues par résumé de recherche seulement :

- BTPEA et CPEA : https://developers.sap.com/tutorials/btp-ea-onboard-01-intro.html
- Rachat de WalkMe : https://www.globenewswire.com/news-release/2024/09/12/2945279/0/en/sap-completes-acquisition-of-walkme.html
- Rachat de Syniti : https://www.capgemini.com/news/capgemini-announces-the-closing-of-the-acquisition-of-syniti/
- Transition sélective vers le cloud privé : https://learning.sap.com/courses/implementing-sap-s-4hana-cloud-private-edition/describing-the-customer-transition-paths-to-sap-s-4hana-cloud-private-edition_b8aa0951-21d6-44d0-b9f5-81cd24b2b8bb
- Quality gates Clean Core : https://www.sap.com/blogs/advanced-quality-gates-for-clean-core-erp-success
- EML, successeur de SAP Model Company : https://blogs.sap.com/2021/05/18/enterprise-management-layer-for-sap-s-4hana-information-hub
- SAP Enterprise Cloud Services : https://www.sap.com/about/trust-center/certification-compliance/sap-enterprise-cloud-services-soc-2-2026.html
- Cloud public : https://learning.sap.com/courses/exploring-sap-cloud-erp/defining-the-cloud-erp-solutions

Portail : `glossaire.json` (termes liés à ACT100), `contenus/mises-en-situation.md` (en entier), `contenus/ecc-vs-s4hana.md` (extraits : entrepôt, conversion, dates).
