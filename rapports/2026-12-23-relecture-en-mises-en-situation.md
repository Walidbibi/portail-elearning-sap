# Relecture de l'anglais · Mises en situation (US-108)

- Date : 2026-12-23
- Relecteur : expert SAP
- Relu : les 13 cas de `schemas/mises-en-situation-en.html`, textes FR et EN en regard ; `contenus/mises-en-situation.md` ; termes utiles de `glossaire.en.json` ; libellés `mes` de `shared/libelles/en.json`.
- Aucun fichier du site modifié. Page non ouverte dans un navigateur.

## Verdict

**Publiable après corrections.** La traduction est fidèle : chiffres, dates et montants sont identiques au français, et je n'ai relevé aucune omission qui change le sens. Un seul bloquant : la phrase à retenir du cas « Resistance to change » dit l'inverse du français. Trois erreurs viennent de la source française, déjà en ligne ; la première (DMO) est une règle SAP fausse aujourd'hui.

| Niveau | Constats |
|---|---|
| Bloquant | 1 |
| À corriger | 10 |
| Suggestion | 11 |
| Erreurs dans la source française | 3 |

Lecture : `cas[n]` est l'indice JSON, à partir de 0. « Actuel » cite le fragment exact ; ne remplacer que ce fragment.

## Bloquant

### B1. `cas[9].cle` : sens inversé
- Actuel : `and jobs are a message for management, not for the integrator.`
- Remplacement : `and any message about jobs comes from management, not from the integrator.`
- Raison : « message for management » veut dire « adressé à la direction ». Le français dit que la direction porte ce message. C'est la phrase à retenir, et elle contredit `cas[9].retenir[3][2]`, qui est juste.

## À corriger

### C1. `cas[7].rep[1][1]` : contresens possible sur « legal »
- Actuel : `The 3 e-invoicing requests are legal: they go into ECC`
- Remplacement : `The 3 e-invoicing requests are legal requirements: they go into ECC`
- Raison : « are legal » veut dire « sont licites ». Il s'agit d'obligations.

### C2. Cas du prix ferme : « firm estimate » se contredit
Un « estimate » n'engage pas. Un chiffrage ferme est un « firm quote ». Face à un directeur des achats, c'est le cœur du cas.

| Chemin | Actuel | Remplacement |
|---|---|---|
| `cas[2].q[1]` | `what protects me from an inflated estimate?` | `what protects me from an inflated quote?` |
| `cas[2].rep[2][1]` | `and a firm estimate for Realize, within 10 weeks.` | `and a firm quote for Realize, within 10 weeks.` |
| `cas[2].rep[2][1]` | `The Realize estimate will only apply this catalog:` | `The Realize quote will simply apply this catalog:` |
| `cas[2].cle` | `then a firm estimate for Realize.` | `then a firm quote for Realize.` |

Garder « estimate » dans les autres cas : là, il s'agit bien d'estimations.

### C3. `cas[4].rep[2][1]` : nuance perdue
- Actuel : `timed, with Morocco in the loop.`
- Remplacement : `timed, with Morocco taking part.`
- Raison : « in the loop » veut dire « tenu informé ». L'agence du Maroc doit participer aux répétitions.

### C4. `cas[4].cas` : terme différent du reste du site
- Actuel : `then the kitting workshop and the two French branches`
- Remplacement : `then the kit workshop and the two French branches`
- Raison : TN20 s'appelle « Kit workshop » sur les pages données de l'entreprise et données ouvertes.

### C5. `cas[5].retenir[1][2]` : phrase bancale
- Actuel : `Data in **Archiving** can still be viewed.`
- Remplacement : `Archived data can still be viewed (see **Archiving**).`
- Raison : « Data in Archiving » est un calque de « donnée en Archivage ».

### C6. « Signer » une recette : « sign off »
Le glossaire anglais écrit « sign off ». « Sign the UAT » ne se dit pas.

| Chemin | Actuel | Remplacement |
|---|---|---|
| `cas[6].rep[1][1]` | `UAT is your acceptance, signed at the **Quality gate**.` | `UAT is your acceptance, signed off at the **Quality gate**.` |
| `cas[6].decide` | `The sponsor and the key users sign the UAT.` | `The sponsor and the key users sign off UAT.` |
| `cas[6].retenir[1][2]` | `UAT is run and signed by the business.` | `UAT is run and signed off by the business.` |
| `cas[10].q[0]` | `I'm not signing the end of hypercare on Friday:` | `I'm not signing off the end of hypercare on Friday:` |

### C7. « Au prochain comité » : il manque « meeting »
En anglais, « committee » désigne l'instance, pas la séance.

| Chemin | Actuel | Remplacement |
|---|---|---|
| `cas[6].rep[2][1]` | `for an extraordinary **Steering committee** this week.` | `for an extraordinary **Steering committee** meeting this week.` |
| `cas[7].rep[2][1]` | `We decide at the next committee.` | `We decide at the next committee meeting.` |
| `cas[8].rep[2][1]` | `at the next committee.` | `at the next committee meeting.` |
| `cas[12].rep[2][1]` | `at the next committee.` | `at the next committee meeting.` |

### C8. `cas[8].rep[1][1]` : trois calques dans la réponse au directeur général

| Actuel | Remplacement | Raison |
|---|---|---|
| `The process owners decide on their processes: it is a role, not a level.` | `The process owners decide on their processes: process owner is a role, not a level.` | « it » n'a pas d'antécédent |
| `The +12% is not a hidden drift.` | `The +12% is not a hidden overrun.` | « overrun » est le mot pour un budget |
| `Agile, here, is not vagueness.` | `Agile, here, does not mean vague.` | calque de « n'est pas du flou » |

### C9. Mise en tête à la française dans des répliques clés

| Chemin | Actuel | Remplacement |
|---|---|---|
| `cas[6].q[0]` | `Acceptance testing, we skip it, or we do it in a week: your consultants have tested.` | `We skip acceptance testing, or we do it in a week: your consultants have already tested.` |
| `cas[9].rep[1][1]` | `On the date, it is no for Morocco alone.` | `On the date, my answer is no: we cannot postpone Morocco alone.` |
| `cas[12].rep[1][1]` | `One month, I'm not committing to it.` | `I'm not committing to one month.` |

### C10. `shared/libelles/en.json`, clé `mesExamen` (accueil) : libellé cité inexact
- Actuel : `the “For the exam” lines point it out.`
- Remplacement : `look for the “For the C_ACT exam” lines.`
- Raison : la page affiche « For the C_ACT exam » (clé `mes.examen`).

## Suggestions

| N° | Chemin | Actuel | Remplacement | Raison |
|---|---|---|---|---|
| S1 | `intro` | `Thirteen constructed cases, not real ones.` | `Thirteen invented cases, not real ones.` | « constructed » est un calque |
| S2 | `cas[2].rep[1][1]` | `would be either padded out of caution, or wrong.` | `would be either padded, to be safe, or wrong.` | « padded out » se lit d'abord comme un verbe à particule |
| S3 | `cas[3].cas` | `They ask for 23 gaps (fictional)` | `They raise 23 gaps (fictional)` | on ne « demande » pas un gap en anglais |
| S4 | `cas[4].rep[1][1]` | `start on the date and fix afterwards, or start only when everything is fixed.` | `go live on the planned date and fix afterwards, or go live only when everything is fixed.` | « démarrer » veut dire go-live ; plus clair pour définir Passthrough et Exhaustive |
| S5 | `cas[5].decide` | `The steering committee arbitrates between cost and downtime.` | `The steering committee makes the trade-off between cost and downtime.` | « arbitrate » évoque un litige. Ailleurs, le mot suit le glossaire : le garder |
| S6 | `cas[6].jamais` | `money is confirmed after analysis, not in the meeting.` | `who pays is confirmed after analysis, not in the meeting.` | « money is confirmed » est peu naturel |
| S7 | `cas[7].retenir[0][2]` | `own it, secure what exists, then fix the process.` | `own it, check that nothing else was lost, then fix the process.` | « secure what exists » est un calque ; le remplacement dit ce que fait la réponse |
| S8 | `cas[10].cle` | `Exiting hypercare is not zero bugs: it is the operations team agreeing to take on what remains.` | `Exiting hypercare does not mean zero bugs: it means the operations team agrees to take on what remains.` | même formule que dans la réponse et le glossaire |
| S9 | `cas[10].qui` | `Operations` | `IT operations` | l'interlocuteur est « The head of IT operations » ; dans le cas « Big bang or waves », l'« operations director » est un métier |
| S10 | `cas[12].decide` | `The CIO agrees the window with SAP.` | `The CIO agrees on the window with SAP.` | tournure britannique ; la page est en anglais américain |
| S11 | `cas[12].retenir[3][2]` | `Exact split to be read again in SAP's` | `Exact split to be checked in SAP's` | calque de « à relire » |

## Le titre « Role plays »

**Avis : le remplacer.** Un « role play » se joue à deux, en direct. Ici, on lit un cas, on réfléchit, on compare avec une réponse modèle. Le titre promet donc autre chose. Il prend aussi le nom dont aura besoin le projet de vrais jeux de rôle (`contenus/jeux-de-role-act.md`).

**Proposition : « Practice cases »** (singulier « Practice case »).
- Le mot « case » est déjà partout dans l'interface : « Open the case », « {n} cases ».
- Éviter « Scenarios » : le site l'emploie pour les « implementation scenarios » et les « upgrade scenarios ».
- Éviter « Case studies » : le terme annonce des cas réels, analysés après coup.
- Seule réserve : l'étiquette « Practice » (usage de terrain) reprend le même mot. La légende l'explique, le risque est faible.

Endroits à changer si Walid accepte :
- `schemas/mises-en-situation-en.html` : `eb`, `<title>`, `og:title` ;
- `documents.json` : `mesEN.en.titre` ;
- `shared/libelles/en.json` : `mesTitre`, le libellé d'ancre `mes` (ligne 172), `mes.eb` (`Practice case`), `mes.renvoi` (`Practice case: {titre}`) ;
- les liens « Role play » de `demarrer-bascule-en.html` (2), `demarrer-donnees-ouvertes-en.html`, `demarrer-hypercare-en.html`, `demarrer-migration-en.html`, `ecc-entrepot-en.html` et `ecc-s4hana-en.html` (3).

## Erreurs dans la source française

À corriger aussi dans `contenus/mises-en-situation.md` et `schemas/mises-en-situation.html`. L'anglais reproduit fidèlement ces erreurs.

### F1. `cas[4].retenir[3][2]` : « Si l'ECC est déjà sur HANA, il n'y a pas de DMO » est faux aujourd'hui
Depuis SUM 2.0 SP17, SAP propose un DMO de HANA vers HANA pour passer à S/4HANA, avec des restrictions (note SAP 3296427). SAP cite justement le cas d'un ECC sur HANA qui part vers le cloud privé. C'est la situation possible de Ternova. La ligne porte l'étiquette « Règle SAP ».
- FR : `Avec **DMO** (la base change, par exemple d'Oracle vers HANA), les données de la base source restent en l'état et permettent un retour arrière. Si l'ECC est déjà sur HANA et reste sur place, il n'y a en général pas de DMO : le repli repose sur une sauvegarde. Un DMO de HANA vers HANA existe pour déménager vers S/4HANA, sous conditions (note SAP 3296427).`
- EN : `With **DMO** (the database changes, for example from Oracle to HANA), the data in the source database stays unchanged and allows a rollback. If ECC is already on HANA and stays in place, there is usually no DMO: the fallback relies on a backup. A HANA-to-HANA DMO exists for moving to S/4HANA, under conditions (SAP Note 3296427).`

### F2. Qui approuve un écart : deux cas se contredisent
`cas[3]` dit que la gouvernance Clean Core valide l'écart et que le comité de pilotage le finance. `cas[8]` dit que le comité de pilotage approuve les écarts, sous l'étiquette « Règle SAP ». La version du `cas[3]` est la bonne : c'est aussi la définition du Solution Standardization Board au glossaire.

| Chemin | FR | EN |
|---|---|---|
| `cas[8].retenir[1][2]` | `Une quality gate valide la sortie d'une phase. Un écart est validé par la gouvernance Clean Core ; le comité de pilotage le finance et approuve son effet sur le budget, le planning ou le périmètre.` | `A quality gate approves the exit from a phase. A gap is approved by Clean Core governance; the steering committee funds it and approves its effect on budget, schedule or scope.` |
| `cas[8].decide` (2e phrase) | `Le comité de pilotage finance les écarts validés et approuve les changements.` | `The steering committee funds the approved gaps and approves changes.` |
| `cas[8].rep[1][1]` (fragment) | `Le comité de pilotage a financé 40 écarts au lieu de 25` | `The steering committee funded 40 gaps instead of 25` |

### F3. `cas[11].retenir[4][2]` : CPEA n'est plus le contrat des nouveaux clients
SAP propose BTPEA aux nouveaux clients BTP ; les clients CPEA existants peuvent garder leur contrat. Le glossaire dit déjà que BTPEA succède à CPEA depuis avril 2024. La filiale est en production depuis 8 mois : elle relève plutôt de BTPEA.
- FR : `au-delà, la consommation est facturée (contrat BTPEA, qui succède au **CPEA** pour les nouveaux clients).`
- EN : `beyond that, consumption is billed (BTPEA contract, the successor to **CPEA** for new customers).`

## Contrôles sans constat

- Entreprises : seules Ternova et Calvane apparaissent. Aucune entreprise réelle cliente ; SAP et Tricentis sont cités comme éditeurs.
- Numéros de cas : aucun dans les textes. `n` ne sert qu'à l'adresse `?cas=N` et aux boutons (`shared/ecc.js`).
- Termes : « mainstream maintenance », « open items », « summarize » (levier DVM), « downtime-optimized », « SSCUI », les noms des quatre niveaux de gouvernance et des trois scénarios d'upgrade sont conformes au glossaire.
- « Project fact sheets » (LeanIX) : à garder. La documentation LeanIX parle d'« initiative fact sheet » ; les cours SAP écrivent aussi « project fact sheets ».

## Non vérifié

- Note SAP 3296427 : accès réservé. La page SAP Community sur SUM 2.0 SP17 a refusé la lecture directe ; F1 s'appuie sur ses extraits dans les résultats de recherche. Les restrictions du SP en cours restent à vérifier.
- Page help.sap.com sur la synchronisation Cloud ALM et LeanIX : contenu vide à la lecture. Je m'appuie sur les extraits de recherche. Le produit exigé (« Architecture and Road Map Planning ») n'a pas été reconfirmé.
- Dates de maintenance, droit d'usage de LE-WM, facturation électronique, licence Tricentis, versions 2105 et 2208 : non relues aujourd'hui. L'anglais reprend exactement les valeurs du dossier (lectures des 26/11 et 21/12/2026).
- Que le SAP Readiness Check compte lui-même les objets inutilisés (`cas[2].cas`) : à vérifier. Le chiffre peut venir d'une analyse d'usage à part.
- Les points « To be checked » de la page restent ouverts.

## Sources (lues le 23/12/2026)

- SAP Support, Database Migration Option (page lue : données de la base source inchangées, retour possible par reset) : https://support.sap.com/en/tools/software-logistics-tools/software-update-manager/database-migration-option-dmo.html
- SAP Community, « Two major news with SUM 2.0 SP 17 » (extraits de recherche) : https://community.sap.com/t5/technology-blog-posts-by-sap/two-major-news-with-sum-2-0-sp-17/ba-p/13548361
- SAP, tarifs BTP (extraits de recherche) : https://www.sap.com/products/technology-platform/pricing.html ; ASUG, BTPEA (extraits de recherche) : https://www.asug.com/insights/sap-experts-detail-new-sap-business-technology-platform-enterprise-agreement
- SAP LeanIX, synchronisation avec Cloud ALM (extraits de recherche) : https://docs-eam.leanix.net/docs/synchronizing-projects-between-sap-cloud-alm-and-leanix
