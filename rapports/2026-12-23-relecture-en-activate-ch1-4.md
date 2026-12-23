# Relecture de l'anglais, « SAP Activate in diagrams », chapitres 1 à 4

Expert SAP, 23/12/2026. Page relue : `schemas/activate-en-schemas-en.html`. Les textes anglais sont comparés au français, au livre anglais (46 pages) et au livre français (58 pages). Aucun fichier du site n'est modifié.

## Verdict

**Bon pour publication après les 6 corrections ci-dessous.** Aucun bloquant. Les traductions sont fidèles : pas de négation inversée, pas de chiffre faux, pas de liste tronquée. Les noms officiels (phases, 11 workstreams, 6 dimensions, outils, QG0 à QG5) sont conformes au livre anglais.

| Niveau | Constats |
|---|---|
| Bloquant | 0 |
| À corriger | 6 |
| Suggestion | 9 |
| Erreurs dans la source française | 3 (F1 et F2 touchent aussi l'anglais) |

Renvois de pages : toutes les cartes des chapitres 1 à 4 et la carte Q-Gate sont contrôlées. Chaque page anglaise citée contient bien le sujet. Quelques renvois peuvent être complétés (S9). Aucune carte de ces chapitres ne renvoie au livre français.

Les chemins JSON partent du chapitre (`chapitres[0]` pour le chapitre 1, etc.). Les remplacements sont des extraits : ne remplacer que le texte cité.

## Bloquant

Aucun.

## À corriger

### A1. Chapitre 1, `c1d`, `blocks[0].items[3][3]`

- Actuel : `reduce the <b>TCI</b> (cost of implementation) thanks to accelerators, then the <b>TCO</b> (cost over the whole life) thanks to life cycle tools.`
- Remplacement : `reduce the <b>TCI</b> (total cost of implementation) thanks to accelerators, then the <b>TCO</b> (total cost of ownership) thanks to lifecycle management tools.`
- Raison : ce sont les noms officiels, livre p. 2, et ceux du glossaire du site. Le « T » n'était pas expliqué. Le sens de TCO reste donné par le piège de la carte.

### A2. Chapitre 1, `c1t3`, `blocks[4].items[2][3]`

- Actuel : `In a wave deployment, phases overlap: the first wave can be in Deploy while the next one is in Realize.`
- Remplacement : `In the field, phases overlap in a phased rollout: the first site can be in Deploy while the next one is in Realize.`
- Raison : dans SAP Activate, une « wave » est un groupe de sprints de 1 à 3 mois (carte `c2realize`, livre p. 10). Le déploiement par vagues se dit « phased rollout » (livre p. 25). « In the field » évite aussi la contradiction avec `c2deploy` (voir F2).

### A3. Chapitre 4, `c4p1`, `blocks[0].items[0][3]` et `[4]`

Corps :
- Actuel : `Go-live can be done in waves.`
- Remplacement : `Go-live can be phased (a pilot first, then other regions).`

Piège :
- Actuel : `Wave deployment belongs to the New Implementation.`
- Remplacement : `Phased rollout belongs to New Implementation.`
- Raison : même confusion que A2, dans un piège d'examen. Formule du livre, p. 21 et 25. Le chapitre 7 du site dit déjà « Phased ».

### A4. Chapitre 2, `c2explore`, `blocks[0].items[2][3]`

- Actuel : `already filled in a first time in Prepare;`
- Remplacement : `first completed in Prepare and updated here;`
- Raison : calque de « déjà rempli une première fois ». Même verbe que la carte `c7q1` et le glossaire (« completed »).

### A5. Chapitre 3, bloc « The 6 dimensions », `blocks[1].lead`

- Actuel : `faster innovation,`
- Remplacement : `faster access to SAP innovations,`
- Raison : glissement de sens. Le bénéfice est de recevoir plus vite les nouveautés de SAP, pas d'innover plus vite (livre p. 15).

### A6. Chapitre 3, sous-titres identiques aux titres, `blocks[1].items[1][2]`, `[4][2]`, `[5][2]`

En français, le sous-titre traduit le nom anglais. En anglais, la carte affiche deux fois le même mot.

| Carte | Actuel | Remplacement |
|---|---|---|
| `c3d2` Processes | `processes` | `standard first, few variants` |
| `c3d5` Data | `data` | `complete, correct, compliant` |
| `c3d6` Operations | `operations` | `documentation, testing, security` |

## Suggestions

### S1. Chapitre 1, `c1s3`, `blocks[2].items[2][3]`

- Actuel : `<b>SSCUIs</b> (simplified settings screens)`
- Remplacement : `<b>SSCUIs</b> (Self-Service Configuration UIs, simplified configuration screens)`
- Raison : nom complet officiel, livre p. 3.

### S2. Chapitre 1, `c1p1`, `blocks[1].items[0][3]`

- Actuel : `Two forms, like IKEA furniture:`
- Remplacement : `Two forms, like flat-pack furniture:`
- Raison : formule du livre anglais, p. 2, sans marque tierce.

### S3. Chapitre 2, `c2run`, `blocks[0].items[5][3]`

- Actuel : `an internal team of SAP experts in charge of evolving the system.`
- Remplacement : `an internal team of SAP experts who keep improving the system.`
- Raison : calque de « faire évoluer ».

### S4. Chapitre 2, `c2explore`, `blocks[0].items[2][3]`

- Actuel : `signed decisions.`
- Remplacement : `signed-off decisions.`
- Raison : terme du livre, p. 10. Il s'agit d'un accord formel, pas d'une signature.

### S5. Chapitre 3, `c3r1`, `blocks[2].items[0][4]`

- Actuel : `It is not limited to Run, nor to Prepare and Deploy.`
- Remplacement : `Clean Core is not limited to Run, nor to Prepare and Deploy.`
- Raison : « It » peut désigner la méthode.

### S6. Chapitre 4, `c4c2`, `blocks[4].items[1][3]`

- Actuel : `Under a cloud contract, WM keeps a right of use until the end of 2030.`
- Remplacement : `Under a cloud contract, customers may still use WM until the end of 2030.`
- Raison : calque de « garde un droit d'usage ».

### S7. Chapitre 4, `c4c1`, `blocks[4].items[0][3]`

- Actuel : `Prepare the ECC: clean up the code, reduce the volume.`
- Remplacement : `Prepare the ECC: clean up custom code, reduce data volume.`
- Raison : « the volume » seul est vague. Formule du livre, p. 24.

### S8. Chapitre 4, `c4o5`, `blocks[2].items[4][3]`

- Actuel : `WalkMe has belonged to SAP since 09/12/2024:`
- Remplacement : `WalkMe has belonged to SAP since September 2024:`
- Raison : un lecteur européen lit « 9 décembre ». Le glossaire anglais dit déjà « September 2024 ».

### S9. Renvois de pages à compléter

Les pages citées sont justes. Le piège de la carte, ou un détail, se trouve sur une autre page du livre anglais.

| Carte | Chemin | Actuel | Remplacement | Ce qui s'y trouve |
|---|---|---|---|---|
| `c1a` | ch. 1, `blocks[0].items[0][5]` | `p. 1-2` | `p. 1-2, 6` | piège Blueprint |
| `c1d` | ch. 1, `blocks[0].items[3][5]` | `p. 2` | `p. 2, 6` | TCI / TCO |
| `c1p1` | ch. 1, `blocks[1].items[0][5]` | `p. 2-3` | `p. 2-3, 6` | distracteur « Analytics » |
| `c2explore` | ch. 2, `blocks[0].items[2][5]` | `p. 9-11` | `p. 4, 9-11` | questionnaire en Prepare |
| `c2deploy` | ch. 2, `blocks[0].items[4][5]` | `p. 11-12` | `p. 8, 11-12` | piège hypercare |
| `c2w3` | ch. 2, `blocks[2].groups[1][1][1][5]` | `p. 8` | `p. 8, 17` | extensions et Clean Core |
| `c2w4` | ch. 2, `blocks[2].groups[1][1][2][5]` | `p. 8` | `p. 8, 17` | interface « clean » |
| `c2w6` | ch. 2, `blocks[2].groups[1][1][4][5]` | `p. 8` | `p. 8, 36` | poids de Testing dans un upgrade |
| `c2w7` | ch. 2, `blocks[2].groups[2][1][0][5]` | `p. 8` | `p. 8, 32-33` | 3 sous-flux |
| `c2w10` | ch. 2, `blocks[2].groups[3][1][1][5]` | `p. 8-9` | `p. 8-9, 28-29` | sous-flux End User Training |
| `c2w11` | ch. 2, `blocks[2].groups[4][1][0][5]` | `p. 8` | `p. 6, 8` | hypercare dans Deploy |

## Erreurs dans la source française

### F1. Carte Q-Gate, `gate[4]` : qui approuve les écarts ? (prioritaire, touche les deux langues)

La carte dit que les écarts sont approuvés par le Steering Committee. La carte `c3r3` dit que le SSB valide chaque écart au standard. Le livre donne raison à `c3r3` : le SSB approuve les écarts (EN p. 16, FR p. 17), le Steering Committee approuve les **changements** (EN p. 29). Un candidat apprend donc deux réponses opposées. SAP recommande bien une escalade du SSB vers le steering, ce qui explique peut-être la confusion.

- FR actuel : `Un Q-Gate valide la sortie d’une phase. Les écarts, eux, sont approuvés par la gouvernance (Steering Committee).`
- FR remplacement : `Un Q-Gate valide la sortie d’une phase. Il n’approuve ni les écarts au standard (rôle du SSB) ni les changements (rôle du Steering Committee).`
- EN actuel : `A Q-Gate approves the exit from a phase. Gaps, on the other hand, are approved by governance (Steering Committee).`
- EN remplacement : `A Q-Gate approves the exit from a phase. It does not approve deviations from the standard (the SSB does) or changes (the Steering Committee does).`

Si ce texte est retenu, compléter les pages, `gate[5]` : EN `p. 7, 16, 29, 45` ; FR `p. 8, 17, 32, 54`.

### F2. `c1t3`, chevauchement des phases : contradiction avec `c2deploy`

`c1t3` présente le chevauchement comme une règle. `c2deploy` dit que la release 2 commence après l'hypercare de la release 1. Le livre tranche (FR p. 12, EN p. 11) : le chevauchement existe sur le terrain, l'examen attend le modèle officiel.

- FR actuel : `Dans un déploiement par vagues, les phases se chevauchent : la première vague peut être en Deploy pendant que la suivante est en Realize.`
- FR remplacement : `Sur le terrain, un déploiement par vagues fait se chevaucher les phases : le premier site peut être en Deploy pendant que le suivant est en Realize.`
- EN : voir A2.

### F3. Renvois de pages faux ou incomplets dans la version française (24 cartes)

L'anglais est juste. Le français cite souvent la mauvaise page de son propre livre.

| Carte | Actuel | Remplacement |
|---|---|---|
| Q-Gate (`gate[5]`) | p. 7, 54 | p. 8, 54 (sauf si F1 est retenu) |
| `c1b` | p. 1, 5 | p. 2, 5 |
| `c1c` | p. 1, 3 | p. 2-3 |
| `c1d` | p. 1-2 | p. 2 |
| `c1p1` | p. 2 | p. 2-3 |
| `c1p3` | p. 2, 4 | p. 3-4 |
| `c1s2` | p. 3 | p. 3-4 |
| `c1t1` | p. 4-5 | p. 5, 7 |
| `c2l1`, `c2l2` | p. 7 | p. 8-9 |
| `c2l3` | p. 7, 13 | p. 8, 14 |
| `c2l4` | p. 7, 13 | p. 8, 13-14 |
| `c2l5` | p. 7, 13 | p. 8, 14-15 |
| `c2w5` à `c2w11` (7 cartes) | p. 8 | p. 9 |
| `c4p1`, `c4p2`, `c4p3` | p. 19, 22 | p. 19, 22-23 |
| `c4m2` | p. 20, 24 | p. 20, 24-25, 27 |

## Points contrôlés, à ne pas changer

- **Cartes « One concept, three names »** (`c1n1` à `c1n3`) : tableaux conformes au livre anglais p. 4. Contenu voulu par Walid, non rediscuté.
- **`c3d3`, « SAP Application Extensibility Methodology »** : SAP Learning emploie surtout « Extension Methodology », mais le cours SAP Activate, donc la source la plus proche de l'examen, dit « Extensibility Methodology (AEM) ». À garder.
- **`c2pn`, building block** : le livre dit seulement « configuration document ». La carte dit « settings and their configuration document ». Choix fait le 22/12/2026, traduction fidèle.
- **Pièges** : toutes les négations vérifiées une à une, y compris Discover / Prepare, SSB, L4 dans Signavio, sens Cloud ALM vers LeanIX, conversion en big bang.

## Non vérifié

- Le manuel officiel ACT100 (version 2604) : je n'ai que les deux livres de révision de Walid.
- La page SAP Learning « Discovering the Clean Core Concept » n'a pas pu être ouverte (erreur 404) : lue par résumé de recherche seulement. QG0 reste non confirmé par une source SAP publique (déjà noté le 22/12/2026).
- Les 16 standards d'exploitation, la date du 31/07/2027 pour Tricentis et le droit d'usage de WM jusqu'à fin 2030 : repris des décisions et dossiers précédents, non relus en ligne ce jour.
- L'affichage de la page dans un navigateur.

## Hors périmètre, vu en passant

`schemas/ecc-entrepot-en.html` mélange deux formats de date : `31/05/2026` (deux fois) et `05/31/2026`.

## Sources (lues le 23/12/2026)

- Chaîne d'outils par phase, SAP Learning (stratégies « big bang, phased or staggered », WalkMe et Signavio) : https://learning.sap.com/courses/discovering-sap-activate-implementation-tools-and-methodology/using-sap-integrated-toolchain-across-sap-activate-phases-for-process-driven-erp-transformation_fd9fe0a1-a92f-48c9-bbdb-98511b384dab
- SAP Application Extension Methodology, SAP Learning : https://learning.sap.com/courses/introducing-the-architectural-methodologies/exploring-sap-application-extension-methodology_b94f436e-40e7-4061-b337-89fabe59605f
- Vues par résumé de recherche seulement, la page exacte de chaque extrait n'étant pas toujours identifiable : cours SAP Activate sur le Clean Core (AEM), https://learning.sap.com/courses/discovering-sap-activate-implementation-tools-and-methodology/discovering-the-clean-core-concept ; blogs SAP sur le SSB et les 5 Golden Rules, dont https://blogs.sap.com/2023/01/12/updated-5-golden-rules-for-implementing-sap-s-4hana-cloud/
