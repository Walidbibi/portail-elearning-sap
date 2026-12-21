# Test · Lot 9 « Mises en situation » (US-101 à US-107, français)

- Date : 2026-12-21
- Testeur : persona-pm (chef de projet senior, débutant en SAP)
- Relu : `schemas/mises-en-situation.html` (13 cas, page et popup), section d'accueil (`index.html`, bloc `t-mes`), 11 nouveaux termes et « Classic Extensibility » dans `glossaire.json`, liens « Mise en situation » de six pages, critères de US-101 à US-107, mes attentes de B-013.
- Relu sur le code et les textes, pas dans un navigateur. Je ne juge pas l'exactitude SAP.

## Verdict

**Prêt avec réserves.** Ça répond à mon besoin principal : je lis, je réfléchis, j'ouvre la réponse, et je sais enfin qui décide et ce que je ne dois pas promettre. Deux réserves importantes : « À retenir » n'est plus court, et certaines réponses restent des blocs sur téléphone.

## Est-ce que ça répond à B-013 ?

| Attente de B-013 | Couvert ? |
|---|---|
| Réponse masquée, bouton « Voir la réponse » | Oui |
| Réponse en deux ou trois temps | Oui (reconnais, position, propose). Mais certains temps restent longs. |
| « À retenir » court, une ou deux lignes | Non. C'est une liste de 4 à 9 lignes. |
| Un seul classement par phase, interlocuteur en étiquette | Oui |
| Lien du cas vers la page du portail | Oui, mais on arrive en haut de page, pas sur l'étape |
| Lien inverse depuis les pages | En partie : six pages oui ; frises et schéma des rôles non |
| Qui décide, ce que je ne promets jamais en séance | Oui, et c'est le meilleur apport du lot |
| Séparer terrain et examen | Oui (« Pour l'examen C_ACT » à part, plus de « chapitre 7 ») |
| Garder visibles règle, usage, à vérifier | Oui, par une étiquette sur chaque ligne. Mais sans légende. |
| Plus de noms réels, entreprises du portail | Oui (Ternova, filiale de Calvane, « (fictif) ») |
| Termes manquants du glossaire | En grande partie (11 termes créés, arbitrages notés) |
| Savoir quels cas j'ai travaillés | Non, hors lot (B-004) : je le note sans le reprocher |

## Points par gravité

### Bloquant

Aucun.

### Important

1. **« À retenir » est trop long pour être relu avant d'entrer en salle.**
   Endroit : popup, encadré « À retenir », tous les cas. Cas 13 : 9 lignes. Cas 1 : 7 lignes. Cas 9, 11, 12 : 6 lignes. Plusieurs lignes font trois ou quatre lignes à l'écran (cas 1, fait daté sur la maintenance ; cas 12, Key User et Managed Extensibility).
   C'est contraire à B-013 et au critère de US-104 (« la règle SAP en une ou deux lignes »).
   Proposition : mettre en tête de l'encadré une seule phrase, « La phrase à garder », choisie par l'expert. Les autres lignes restent dessous, sous un titre « Le détail » (ou repliées).

2. **Certains « temps » de la réponse modèle restent des blocs sur téléphone.**
   Endroits : cas 1, « Ma position » (quatre options, environ 170 mots) ; cas 8, « Ma position » (gouvernance, +12 %, agile, dans un seul temps) ; cas 9, « Ma position » ; cas 12, « Ce que je propose ».
   Le découpage en trois temps aide. Mais en dix minutes le soir, je décroche sur ces passages.
   Proposition : pour le cas 1, une liste numérotée des quatre options, une ligne chacune. Pour le cas 8, couper « Ma position » en deux : « Qui décide » puis « Les +12 % et l'agile ». Faire valider la coupe par l'expert, sans réécrire le fond.

3. **Les quatre étiquettes de « À retenir » n'ont pas de légende.**
   Endroit : page, sous l'introduction ou sous la ligne d'aide. Je vois « Règle SAP », « Fait daté », « Usage », « Usage (probable) », « À vérifier ». Je devine. Mais la différence entre « Usage » et « Usage (probable) » ne s'explique pas d'elle-même. Et c'est justement ce qui me permet de dire en séance « c'est une règle » ou « c'est une pratique ».
   Proposition : une ligne de légende sur la page : « Règle SAP : écrit par SAP. Fait daté : vrai à la date indiquée. Usage : pratique de terrain, pas une règle. Probable : à confirmer. À vérifier : non tranché. »

4. **Les liens « Pour aller plus loin » arrivent en haut de page, pas sur le bon passage.**
   Endroits : cas 2, 5, 8, 9 vers la frise brownfield ; cas 7 vers l'hypercare ; cas 9 vers la bascule. Sur la frise brownfield, je dois chercher seul l'étape de Realize ou de Deploy qui correspond.
   Critère de US-105 « un lien vers une étape ouvre la bonne étape quand la page accepte `?etape=` » : non appliqué, aucun lien ne vise une étape.
   Proposition : viser l'étape de la frise (Realize pour les cas 2, 5, 8, 11 ; Explore pour 3, 9, 10). Si la page n'accepte pas `?etape=`, le dire dans le libellé : « Frise brownfield, phase Realize ».

5. **Le lien retour manque là où je lis le plus : les frises et le schéma des rôles.**
   Endroits : frise brownfield (cas 2, 4, 5, 6, 8, 9, 11), schéma des rôles (cas 6, 8), flux O2C (cas 5). Le journal de US-106 le dit : ces pages n'ont pas de bloc « Pour aller plus loin ».
   US-106 est rempli au minimum. B-013 l'est en partie.
   Proposition : une story à part, pour un lien « Mise en situation » dans la popup des étapes de la frise brownfield, à l'endroit de l'exemple fil rouge.

### Mineur

6. **Termes du glossaire qui ne se lient pas dans les cas.** Le terme existe, mais pas sous la forme écrite dans le texte. Je ne peux pas cliquer, et je ne pense pas à chercher.
   - « RISE » (cartes, cas 2 à 13) : le terme est « RISE with SAP ».
   - « Cloud ALM » (cas 4), « Signavio », « LeanIX » seuls : termes « SAP Cloud ALM », « SAP Signavio », « SAP LeanIX ».
   - « Steering Committee » (cas 8, À retenir) : seulement dans le nom complet de « Comité de pilotage ». La recherche « steering » ne le trouvera pas.
   - Pluriels et minuscules : « key users », « scope items », « simplification items », « epic », « sprint » (cas 3, 6, 8, 13).
   Proposition : écrire en gras la première mention dans le dossier (`**RISE with SAP**`), ou ajouter ces formes aux liens automatiques.

7. **Termes non expliqués et absents du glossaire.**
   - « C_ACT » : sur l'accueil, l'introduction de la page et chaque « Pour l'examen C_ACT ». Je ne sais pas que c'est le code de la certification. Proposition : « l'examen C_ACT (certification SAP Activate) » à la première mention, ou un terme.
   - « TN10 » (cas 3) : code d'entrepôt sans explication. Proposition : « l'entrepôt central (TN10, son numéro d'entrepôt dans SAP) ».
   - « Near-Zero Downtime » (cas 10, À retenir) : expliqué dans « Conversion à arrêt réduit », mais pas relié.
   - « Custom Fields », « Custom Logic », « in-app » (cas 12).
   - « Purely Technical, Leverage Innovations, Embed LoB Products » (cas 13, Pour l'examen) : en anglais, sans traduction sur place. Le terme « Scénarios de montée de version » est en gras juste au-dessus : ça suffit si sa définition donne les noms anglais.

8. **Une contradiction apparente que je ne sais pas trancher.** Le glossaire donne à « Classic Extensibility » le nom complet « In-app ». Le cas 12 dit que l'in-app, en cloud public, c'est Key User et Managed Extensibility. Je ne juge pas le fond. Mais en lecteur, je lis deux choses qui semblent se contredire. Proposition : faire relire le nom complet par l'expert.

9. **Numéros des cas dans le désordre à l'écran.** Les cartes vont 1, 4, 6, 3, 9, 10, 2… Je comprends que le numéro reste fixe pour les liens. Au premier regard, j'ai cru à un bug. Proposition : une demi-phrase dans la ligne d'aide : « Les numéros ne changent pas ; les cas sont rangés par phase. »

10. **Le lien avec l'exemple fil rouge n'est pas dit.** Ternova est bien l'entreprise de la frise brownfield, et Calvane celle du greenfield. La page ne le dit pas. Proposition : dans l'introduction, « Ternova est l'entreprise de l'exemple brownfield ; Calvane, celle du greenfield. »

11. **Précédent / Suivant ne disent que le numéro.** « ← Cas 4 », « Cas 6 → ». Le titre court m'aiderait à choisir. Proposition : « Cas 6 · Un prix ferme ».

12. **Quelques chiffres sans « (fictif) ».** Cas 7 : « nos 12 tickets ». Cas 11 : « deux key users sur cinq ». Cas 2 : « 3 semaines de retard ». C'est clair par le contexte, la page dit « chiffres fictifs ». Je le signale seulement.

13. **Accueil, ligne sur l'examen.** « Ils servent aussi pour l'examen C_ACT » : « Ils » n'a pas d'antécédent clair sous la carte. Proposition : « Les cas servent aussi… ».

14. **Cartes : contexte en jargon.** « Ternova · RISE · conversion » revient sur neuf cartes. Il ne m'aide pas à choisir entre elles. Proposition : garder seulement ce qui distingue le cas (« go-live à 5 semaines », « 5 sites », « agence du Maroc »).

## Critères d'acceptation non remplis ou douteux

- US-104 : « À retenir » en une ou deux lignes, non rempli (point 1).
- US-105 : lien vers la bonne étape quand la page accepte `?etape=`, non appliqué (point 4). Lien du cas 2 vers la recette : en attente du lot 8b, noté au journal.
- US-106 : rempli au minimum ; frises et schéma des rôles sans lien retour (point 5).
- US-101 : « tous les termes en gras existent au glossaire », rempli. Mais des termes non en gras restent sans lien (point 6).
- US-103, US-107 : remplis à la lecture. Non vérifiés à 375 px ni en thème sombre : je n'ai pas ouvert de navigateur.

## Ce qui marche bien

- « Qui décide » et « Ce que je ne promets jamais en séance » : exactement ce qui me manquait. Je les relirais avant chaque comité.
- Le geste : questions, « Prenez une minute », bouton, réponse. On s'entraîne vraiment.
- Les trois temps « Ce que je reconnais / Ma position / Ce que je propose » : une trame réutilisable hors SAP.
- « Pour l'examen C_ACT » à part : le terrain n'est plus pollué par l'examen.
- Les étiquettes Règle / Fait daté / Usage / À vérifier : je sais sur quoi je peux m'appuyer.
- Plus aucun nom réel ; Ternova partout, marqué « (fictif) ».
- Les trois accès directs de l'accueil (cas 2, 9, 8) : ce sont mes comités.
- Lien du cas 9 vers le cas 1 : utile pour comprendre le chemin de transition.
