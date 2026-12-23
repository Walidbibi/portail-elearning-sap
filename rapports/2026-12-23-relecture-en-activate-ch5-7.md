# SAP Activate en schémas · relecture de l'anglais, chapitres 5 à 7

Relecteur : expert SAP. Date : 23/12/2026. Les 81 cartes sont comparées au français, aux deux livres ACT100 et, quand la page est accessible, au cours officiel SAP Learning « Discovering SAP Activate - Implementation Tools and Methodology ».

## Verdict

**Publiable après corrections. Aucun bloquant.** Pas de contresens, pas de négation inversée, pas de piège d'examen faux en anglais. Les corrections portent sur des termes qui ne sont pas ceux du cours SAP, quelques calques et 11 renvois de pages.

| Niveau | Nombre |
|---|---|
| Bloquant | 0 |
| À corriger | 29 (18 textes, 11 renvois) |
| Suggestion | 5 |

Chemins : chapitre 5 = `chapitres[4]`, chapitre 6 = `chapitres[5]`, chapitre 7 = `chapitres[6]`. Les chemins ci-dessous partent du chapitre. Quand le texte cité est un fragment, remplacer ce fragment seulement.

## Bloquant

Aucun.

## À corriger : textes

### Chapitre 5

**T1 · c5t1** · `.blocks[3].items[0][4]`
- Actuel : `In the exam, it is the only test run by the integrator. In the field, the integrator often runs others.`
- Remplacer par : `In the exam, it is the only test run by the integrator (“Implementation Partner” in the SAP course). In the field, the integrator often runs others.`
- Raison : le tableau officiel des tests écrit « Implementation Partner ». C'est le mot à reconnaître à l'examen.

**T2 · c5e2** · `.blocks[4].groups[0][1][1][3]`
- Actuel : `<p>Development in ABAP Cloud, a restricted version that survives upgrades.</p>`
- Remplacer par : `<p>Development in ABAP Cloud, a restricted version of ABAP that is upgrade-stable.</p>`
- Raison : « upgrade-stable » est le terme SAP et celui du livre (p. 31). « A restricted version » restait sans objet.

**T3 · c5d2** · `.blocks[4].groups[1][1][1][2]` et `[3]`
- Actuel [2] : `avoid, summarize, delete, archive`
- Remplacer par : `avoidance, summarization, deletion, archiving`
- Actuel [3], fragment : `<ol><li>Avoid: do not create the data.</li><li>Summarize: a total rather than the detail.</li><li>Delete: what is no longer used, with no legal requirement.</li><li>Archive: move out of the active database, while still being able to view it.</li></ol>`
- Remplacer par : `<ol><li>Avoidance: do not create the data.</li><li>Summarization: keep a total rather than the detail.</li><li>Deletion: remove what is no longer used and has no legal retention requirement.</li><li>Archiving: move data out of the active database, while still being able to view it.</li></ol>`
- Raison : ce sont les noms des 4 leviers (livre p. 33, documentation SAP). « No legal requirement » ne dit pas de quelle obligation il s'agit.

**T4 · c5p3** · `.blocks[5].items[2][3]` et `[4]`
- Actuel [3], fragment : `<li>Removal of unused code (before, during, after the conversion).</li>`
- Remplacer par : `<li>Decommissioning of unused code (before, during, after the conversion).</li>`
- Actuel [4], fragment : `In the exam, keeping all the code as is is not an option.`
- Remplacer par : `In the exam, keeping all the code unchanged is not an option.`
- Raison : l'étape officielle s'appelle « Decommission unused custom code ». « As is is » se lit mal.

**T5 · c5p4** · `.blocks[5].items[3][3]`
- Actuel, fragment : `<p>Question: will what it monitors still exist after go-live?</p>`
- Remplacer par : `<p>For each activity, ask: will what it monitors still exist after go-live?</p>`
- Raison : « it » ne renvoie à rien.

### Chapitre 6

**T6 · c6c1 et c6c2** · `.blocks[1].items[0][3]` et `.blocks[1].items[1][3]`
- Actuel c6c1, fragment : `Upgrades on SAP’s calendar.`
- Remplacer par : `Upgrades on SAP’s schedule.`
- Actuel c6c2, fragment : `Upgrades on a calendar agreed with the customer.`
- Remplacer par : `Upgrades on a schedule agreed with the customer.`
- Raison : calque de « calendrier ». Le livre écrit « schedule » (p. 38).

**T7 · titre de bloc, introduction et c6t6** · `.blocks[2].h`, `.intro`, `.blocks[4].items[5][4]`
- Actuel `.blocks[2].h` : `The New Implementation in the 3 models`
- Remplacer par : `New Implementation in the 3 deployment models`
- Actuel `.intro` : `RISE, public or private cloud, the New Implementation in the 3 models, technical conversion and Selective Data Transition.`
- Remplacer par : `RISE, public or private cloud, New Implementation in the 3 deployment models, technical conversion and Selective Data Transition.`
- Actuel c6t6, fragment : `SDT is used with the New Implementation as well as with the conversion.`
- Remplacer par : `SDT is used with New Implementation as well as with conversion.`
- Raison : article calqué du français. « 3 models » seul est obscur. Titre du livre, p. 40.

**T8 · c6n3** · `.blocks[2].items[2][3]`
- Actuel, fragment : `or validated partner templates.`
- Remplacer par : `or partner templates validated by SAP (SAP Qualified Partner Packaged Solutions).`
- Raison : nom officiel de la troisième option, confirmé dans le cours SAP.

**T9 · c6g4** · `.blocks[3].items[3][3]`
- Actuel, fragment : `<p>Key User Extensibility in-app, BTP side-by-side.`
- Remplacer par : `<p>Key user and developer extensibility (ABAP Cloud) in-app, BTP side-by-side.`
- Raison : la règle 4 du livre anglais (p. 41) cite trois voies. La carte en oublie une. Même manque en français.

**T10 · c6g5** · `.blocks[3].items[4][1]`
- Actuel : `5. Visible deviations`
- Remplacer par : `5. Transparency on deviations`
- Raison : intitulé officiel « Ensure transparency on deviations ». C'est la règle que l'examen fait oublier : le mot « transparency » doit apparaître.

**T11 · c6t3** · `.blocks[4].items[2][3]`
- Actuel, fragment : `<p>DMO chains everything in one step;`
- Remplacer par : `<p>DMO combines database migration, update and data conversion in one step;`
- Raison : calque de « enchaîne ». Le cours cite les trois opérations.

**T12 · c6t5** · `.blocks[4].items[4][3]`
- Actuel, fragment : `(the ECC, where run delivers its fixes)`
- Remplacer par : `(the ECC, where the operations team delivers its fixes)`
- Raison : « run » employé seul comme équipe est un calque du français.

**T13 · c6t6** · `.blocks[4].items[5][3]`
- Actuel, fragment : `a new S/4 that takes over part of the configuration (most processes are redesigned)`
- Remplacer par : `a new S/4 that takes over part of the configuration and custom code (most processes are redesigned)`
- Raison : omission. Les deux livres (EN p. 43, FR p. 51) et le cours citent aussi les développements. Erreur venue du français, voir F1.

### Chapitre 7

**T14 · famille de stratégies** · `.blocks[1].h` et `.intro`
- Actuel `.blocks[1].h` : `The 3 families of ERP strategies`
- Remplacer par : `The 3 families of ERP implementation strategies`
- Actuel `.intro`, fragment : `the 3 families of ERP strategies`
- Remplacer par : `the 3 families of ERP implementation strategies`
- Raison : intitulé du cours. Le livre anglais a une section « ERP strategies » (p. 45) qui parle d'autre chose : instance unique, two-tier ERP. Le lecteur confondrait.

**T15 · c7k4** · `.blocks[0].groups[1][1][1][1]` et `[3]`
- Actuel [1] : `2. Fixed price + business KPI bonus`
- Remplacer par : `2. Fixed price + business KPI royalty`
- Actuel [3], fragment : `<p>The integrator aims for the business objectives.`
- Remplacer par : `<p>The royalty is a bonus: the integrator aims for the business objectives.`
- Raison : le cours SAP écrit « FPP with royalty for business KPI achievement ». Le mot est inattendu, donc à connaître.

**T16 · c7k5** · `.blocks[0].groups[1][1][2][1]`
- Actuel : `3. Fixed price + success criteria bonus`
- Remplacer par : `3. Fixed price + success criteria royalty`
- Raison : même terme officiel, « FPP with royalty for success criteria achievement ».

**T17 · c7q2** · `.blocks[2].items[1][3]`
- Actuel, fragment : `Q system templates sent to SAP`
- Remplacer par : `Q-System provisioning templates submitted to SAP`
- Raison : il s'agit des formulaires de demande du système Q, pas de modèles de système.

**T18 · introduction « SAP support »** · `.blocks[3].lead`
- Actuel : `Support accreditation: 5 units (self-service, live channels, AI-based support, Cloud ALM, product-specific support), with a Record of Achievement.`
- Remplacer par : `Support accreditation: 5 units (self-service, live channels, AI-guided support, Cloud ALM, scenario-specific support), with a Record of Achievement.`
- Raison : noms officiels des unités 3 et 5.

## À corriger : renvois de pages

Les cartes citées ont un contenu absent des pages indiquées. Le lien ouvre la première page citée.

| N° | Carte | Chemin | Actuel | Remplacer par | Raison |
|---|---|---|---|---|---|
| P1 | c6g1 | `.blocks[3].items[0][5]` | `p. 41` | `p. 41 · FR p. 47` | Processus standard et incréments courts : livre français seulement |
| P2 | c6g2 | `.blocks[3].items[1][5]` | `p. 41 · FR p. 47` | `p. 41 · FR p. 47-48` | Le piège (Cloud Appliance Library) est en FR p. 48 |
| P3 | c6g3 | `.blocks[3].items[2][5]` | `p. 41` | `p. 41 · FR p. 47` | BTP pour l'intégration : livre français seulement |
| P4 | c6g5 | `.blocks[3].items[4][5]` | `p. 41-42` | `p. 41-42 · FR p. 47` | Le remplacement futur par le standard : livre français seulement |
| P5 | c6n3 | `.blocks[2].items[2][5]` | `p. 41-42 · FR p. 46-47` | `p. 41-42 · FR p. 46-48` | Les deux pièges sont en FR p. 48 |
| P6 | c6t3 | `.blocks[4].items[2][5]` | `p. 42-43 · FR p. 49` | `p. 42-43 · FR p. 49-50` | Base source comme repli : FR p. 50 |
| P7 | c6t5 | `.blocks[4].items[4][5]` | `p. 43-44` | `p. 43-44 · FR p. 50-51` | Paysages de maintenance et projet, copie anonymisée : livre français seulement |
| P8 | c6t6 | `.blocks[4].items[5][5]` | `p. 43-44 · FR p. 51` | `p. 43-44 · FR p. 51-52` | Le piège est en FR p. 52 |
| P9 | c7q4 | `.blocks[2].items[3][5]` | `p. 45-46 · FR p. 56` | `p. 45-46 · FR p. 55-56` | Le premier critère de Deploy est en FR p. 55 |
| P10 | c7p3 | `.blocks[3].items[2][5]` | `FR p. 56-57` | `FR p. 57-58` | Rien sur les canaux p. 56 : le lien ouvre la mauvaise page |
| P11 | c7p5 | `.blocks[3].items[4][5]` | `FR p. 57` | `FR p. 57-58` | Les 4 étapes sont en FR p. 58 |

Tous les autres renvois des chapitres 5 à 7 sont justes.

### Les 15 cartes « Book in French » seulement : confirmées

Le livre anglais ne traite pas ces sujets : c6t4 ; c7k3 à c7k7 ; c7s3 à c7s7 ; c7p1, c7p3, c7p4, c7p5.

Nuance pour c7k3 à c7k7 : le livre anglais (p. 44) a une ligne « Mixed / outcome-based », sans aucune des cinq combinaisons. Le renvoi français seul reste le bon.

### Les 18 cartes à deux livres : confirmées

c6n1, c6n2, c6n3, c6g2, c6g4, c6t1, c6t2, c6t3, c6t6 ; c7k1, c7k2, c7s1, c7s2, c7q1 à c7q4, c7p2. Le livre anglais ne couvre chaque sujet qu'en partie. Cinq pages françaises sont à élargir (P2, P5, P6, P8, P9). Avec P1, P3, P4 et P7, le total passe à 22 cartes.

## Suggestions

**S1 · c5s2** · `.blocks[1].groups[1][1][1][1]` : `Management tools` → `Project management tools`. « Management tools » est vague.

**S2 · c7k7** · `.blocks[0].groups[1][1][4][3]`
- Actuel : `<p>Empty framework contract, then one fixed price per release, epic or sprint: suited to agile, payments tied to results. Limit: amendments to negotiate.</p>`
- Proposé : `<p>Empty framework contract (“Empty Frame” in the SAP course), then one fixed price per release, epic or sprint: suited to agile, payments tied to results. Limits: less predictable budget, amendments to negotiate.</p>`
- Raison : terme du cours, et une limite oubliée (voir F3).

**S3 · c7q2** · `.blocks[2].items[1][4]` : `On exit from Explore, the go-live date is set.` → `When you exit Explore, the go-live date is set.` Tournure calquée.

**S4 · c6n1** · `.blocks[2].items[0][3]` : fragment `copies production data into Quality, anonymized.` → `copies production data into Quality and depersonalizes it.` Le cours parle de « depersonalization ».

**S5 · c5t5** · `.blocks[3].items[4][4]` : `Pointless on a new build; central in a conversion and an upgrade.` → `Pointless on a new build; central to a conversion or an upgrade.`

## Erreurs dans la source française

Non corrigées. Elles touchent aussi l'anglais quand c'est indiqué.

**F1 · c6t6** · corps : « S/4 neuf où l'on reprend une partie du paramétrage » oublie les développements. Écrire « une partie du paramétrage et des développements ». Livre français p. 51.

**F2 · c5p2** · la carte écarte la réponse d'examen sans le dire. Le livre et le cours disent que le Readiness Check aide à comparer le coût d'une conversion aux bénéfices d'une nouvelle implémentation. Le piège « Les 6 points du Readiness Check. » n'apprend rien. Proposition pour `.blocks[5].items[1][4]` :
- FR : `À l’examen, le Readiness Check aide à comparer le coût d’une conversion aux bénéfices d’une nouvelle implémentation. En réalité, il ne chiffre pas : il montre l’effort.`
- EN : `In the exam, the Readiness Check helps compare the cost of a conversion with the benefits of a new implementation. In reality, it gives no figures: it shows the effort.`

**F3 · c7k7** · la limite « budget moins prévisible » manque. Livre français p. 53.

**F4 · c6n3** · « chiffre à vérifier » n'a plus lieu d'être : le cours SAP officiel écrit « includes 43 country versions ». Le conseil de contrôler chaque pays reste bon. Fragment proposé :
- FR : `43 versions pays selon le cours : en projet, contrôlez chaque pays du périmètre`
- EN, à la place de `43 country versions according to the course, a figure to be checked: on a project, check each country in scope` : `43 country versions according to the course: on a project, check each country in scope`

**F5 · c5r3** · piège « C'est lui qui décide de ce qu'on supprime » : absent des deux livres, et le cours ne décrit pas ses tâches. Règle de bon sens, mais pas une réponse d'examen établie. À vérifier.

**F6 · c6g4** · l'extensibilité développeur (ABAP Cloud) manque dans la règle 4, voir T9.

**F7 · renvois du français** · plusieurs pages sont décalées dans la version française :

| Carte | Actuel | Juste |
|---|---|---|
| c5g2 à c5g5 | p. 29 | p. 30 |
| c5s1 | p. 28 | p. 28-29 |
| c5a1 | p. 30 | p. 30-31 |
| c5a4 | p. 31 | p. 31-32 |
| c5t6 | p. 32, 35 | p. 33, 36 |
| c5t7 | p. 32, 37 | p. 33, 36-37 |
| c5d2 | p. 35 | p. 35-36 |
| c5p2 | p. 37 | p. 37-38 |
| c5p5 | p. 39 | p. 39-40 |
| c6r1 à c6r4 | p. 40 | p. 41 |
| c6c1, c6c2 | p. 41 | p. 41-43 |
| c6c3 | p. 42 | p. 42-43 |
| c6n3 | p. 46-47 | p. 46-48 |
| c6g2 | p. 47 | p. 47-48 |
| c6t3 | p. 49 | p. 49-50 |
| c6t6 | p. 51 | p. 51-52 |
| c7q4 | p. 56 | p. 55-56 |
| c7p3 | p. 56-57 | p. 57-58 |
| c7p5 | p. 57 | p. 57-58 |

## Le livre anglais s'écarte du cours SAP

Constat hors traduction, mais important pour qui révise en anglais. À partir du chapitre 6, partie 2, le livre anglais n'est pas une traduction du livre français. Sur ces points, **les cartes suivent le cours officiel, le livre anglais non** :

| Sujet | Livre anglais | Cours SAP et cartes |
|---|---|---|
| Stratégies ERP (p. 45) | Instance unique, two-tier ERP, instances régionales | Adoption, personnalisation, transition |
| Accréditation support (p. 46) | Un partenaire accrédité assure le support de niveau 1 | Une formation en 5 unités |
| Combinaisons de contrats (p. 44) | Une ligne « Mixed » | Cinq combinaisons |
| Cloud public (p. 40) | Système de développement dans une séquence fixe | Développement en option |
| Maintenance Planner (p. 42) | Contrôle les add-ons, produit le stack file | Calcule le chemin de montée de version |

Le dernier point n'est pas une contradiction : l'outil fait les deux. La réponse du cours est « calculating the upgrade path ».

## Décisions à prendre par Walid

1. **Livre anglais** : le réaligner sur le livre français pour les chapitres 6 (parties 2 et 3) et 7. Recommandé. Sinon, un lecteur anglais lit dans le livre autre chose que sur les cartes.
2. **F2** : ajouter la réponse d'examen sur la carte Readiness Check, dans les deux langues. Recommandé.
3. **F4** : retirer « chiffre à vérifier » pour les 43 pays, qu'il avait fait garder le 22/12/2026. Recommandé, source trouvée.
4. **T15 et T16** : garder « royalty », terme du cours, avec « bonus » en explication. Recommandé.
5. **F7** : corriger les pages de la version française déjà en ligne.

## Vérifié et laissé tel quel

- **Time and material** (c7k2) : le livre anglais écrit « Time and materials », plus courant. Le cours SAP et le glossaire du site écrivent « Time and material ».
- **Business Transformation as a Service**, **Expert Configuration**, **SSCUI**, **firm-up sprint**, noms des canaux et des outils de support, y compris « Automated Search for Notes » : conformes au livre ou au cours.
- **Classic Extensibility** (c5e3) : cloud privé et on-premise, pas cloud public. Confirmé par SAP Learning.
- **Système de développement en option** (c6n1) : le cours officiel écrit « available as an option ».

## Non vérifié

- **Managed Extensibility** (c5e2) : le terme figure dans les deux livres, mais je ne l'ai trouvé sur aucune page SAP publique. SAP écrit d'ordinaire « developer extensibility ». Il se trouve sans doute dans une figure du cours.
- **Paysage à 3 systèmes** (c6n1) : le cours dit « option ». D'autres pages SAP suggèrent qu'il est devenu la norme pour les nouveaux clients, sans l'écrire clairement. À vérifier avant d'en parler en projet.
- **Culture adaptée à Exhaustive** (c7s7) : le cours semble écrire « risk-free » et non « risk-averse ». Lu par extraction automatique, à contrôler sur la page.
- **Quiz officiel** : non accessible. Les distracteurs cités ne sont confirmés que par les livres.
- **Dates commerciales** (BTPEA, Solution Manager, RISE, niveaux A à D) : non relues ce jour, reprises de la note du 22/12/2026.
- Les pages SAP ont été lues par un outil d'extraction, pas à l'œil. L'affichage du site n'a pas été testé.

## Sources (lues le 23/12/2026)

Cours « Discovering SAP Activate - Implementation Tools and Methodology », préfixe `https://learning.sap.com/courses/discovering-sap-activate-implementation-tools-and-methodology/` :

- `discovering-the-workstreams_e34f1cd2-362f-4008-a6bd-8085da9caabe` (gouvernance, tests, DVM)
- `describing-workstreams-in-on-premise-implementations_c2de722c-e903-4397-8268-3dcf51f059a0` (code spécifique, Readiness Check, exploitation)
- `describing-workstreams-in-upgrades_a4a19405-186a-48e3-ac1c-c6e11822c40d`
- `describing-rise-with-sap_aec0c29e-6375-4d99-9149-04fd3d0d6bec`
- `analyzing-options-for-greenfield-new-implementation-on-sap-s-4hana-cloud-sap-s-4hana-on-premise-and-sap-s-4hana-cloud-private-edition_acf7a737-a3bf-42f6-a47e-b7ae828c55fc` (Golden Rules, EML, option 3 systèmes)
- `analyzing-system-conversion_e1dd4c82-3bcf-4cd0-a4f8-6a2ce6ce8a64`
- `illustrating-selective-data-transition_dab03cad-3061-40ed-b690-a0d7a2dccc98`
- `mentioning-supplementary-content-12_b1e35811-f3f3-4816-aa1c-46e210cb87a0` (contrats, stratégies, critères de sortie)
- `explaining-the-sap-support-accreditation-scope_b57ea67f-69a9-42c1-8211-2ebb11cfc0e8`

Autres pages :

- Paysages du cloud public : https://learning.sap.com/courses/administrating-sap-s-4hana-cloud-public-edition/choosing-the-system-landscape-type_b60e440b-5e23-400e-9b73-0840ae21a977
- Paysage à 3 systèmes : https://pages.community.sap.com/topics/s4hana-cloud/three-system-landscape
- Classic extensibility (résumé de recherche seulement) : https://learning.sap.com/courses/security-administrator/exploring-the-sap-s-4hana-cloud-extensibility-model
- DVM (résumé de recherche seulement) : https://help.sap.com/doc/195dd7408c7447388c1bb9e54a5f6a31/1.0/en-US/DMV_CONV.pdf
