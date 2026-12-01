# Les interfaces et l'intégration : la carte des échanges

Dossier de contenu de l'expert SAP, 01/12/2026. Lot 8 « Démarrer sans casse », sujet 5 de `contenus/manques-portail.md`, lancé par Walid le 01/12/2026. Les autres dossiers du lot : `demarrer-migration.md`, `demarrer-cutover.md`, `demarrer-tests.md`, `demarrer-autorisations.md`.

Exemple fil rouge : **Ternova** (fictif), distributeur de pièces, converti d'ECC en S/4HANA (frise brownfield), puis passé à EWM embarqué dans son entrepôt central. Mêmes codes fictifs que le lot « Données » : société TN01, divisions TN10 (Entrepôt central) et TN20 (Atelier kits), numéro d'entrepôt EWM TN10. Les partenaires (fournisseur de vannes, clients, transporteur, banque, fabricant de l'automate) sont fictifs et ne sont pas nommés. Inventaire fictif : 46 interfaces. Tous les chiffres sont fictifs.

---

## 0. Forme et champs pour le développeur

### Ce que montre la page

**Une carte des échanges.** Au centre, un rond « S/4HANA de Ternova ». Autour de lui, un anneau fin : le **middleware** (cliquable). Autour de l'anneau, huit partenaires en étoile, chacun relié au centre par une flèche. Le sens de la flèche dit qui envoie (simple ou double sens). Sur chaque flèche, une étiquette courte (`etiquette`) : la technologie (« EDI », « API », « fichier »…). Le texte long de la technologie est dans `techno`, affiché dans la popup.

Au-dessus de la carte, un **filtre par famille** (boutons) : Tous, Partenaires externes, Entrepôt, Applications internes. Le filtre estompe les partenaires des autres familles.

Un bouton **« Avant / après la conversion »** colore les flèches selon ce qui change en S/4HANA : inchangée, à retester, à refaire, supprimée (champ `statut`). Une légende donne le compte de Ternova (`inventaire`).

Sous la carte, deux blocs :

1. **Les technologies, en un mot** : six pastilles cliquables.
2. **La vie d'une interface** : six étapes en ligne (inventaire, conception, construction, tests, bascule, supervision), comme une mini-frise.

Un encadré final, **Les dates à connaître**, donne la fin de maintenance de PI/PO et les outils de passage vers Integration Suite.

Version téléphone : la carte devient une liste de partenaires (le filtre reste au-dessus) ; chaque ligne montre la technologie et le statut.

### Éléments cliquables

| Élément | Au clic |
|---|---|
| Chaque partenaire ou sa flèche (8) | Popup : `passe` (ce qui passe, sens, fréquence), `techno`, `s4` (ce qui change en S/4HANA), `casse` (ce qui casse le plus souvent), `qui` (qui corrige), `ex`, `dp`, `lien` facultatif. |
| L'anneau du middleware | Popup : mêmes champs, plus `dates`. |
| Chaque technologie (6) | Petite popup : `quoi`, `quand`, `dp`. |
| Chaque étape de la vie d'une interface (6) | Popup : `quoi`, `qui`, `preuve`, `r` (liste de `[risque, parade]`), `ex`, `dp`. |

Précédent / Suivant parcourt les huit partenaires, puis le middleware, puis les six étapes.

### Champs JSON proposés

```
entete      : { titre, sousTitre, intro, exemple }
centre      : { libelle }
familles[]  : { id, libelle }
statuts[]   : { id, libelle }
inventaire  : { titre, total, parStatut: { inchangee, retester, refaire, supprimee }, texte }
partenaires[]: { id, nom, famille, sens, etiquette, statut, nombre,
                 passe, techno, s4, casse, qui, ex, dp, lien?: { libelle, href } }
middleware  : { id, nom, passe, techno, s4, casse, qui, ex, dp, dates[] }
technologies[]: { id, nom, quoi, quand, dp }
vie         : { titre, intro, etapes[]: { id, n, t, quoi, qui, preuve,
                r[]: [risque, parade], ex, dp } }
dates       : { titre, items[]: { fait, valeur, statut } }
```

`nombre` est le nombre d'interfaces de la famille d'échanges (total : 46, égal à `inventaire.total`). `statut` est le statut dominant de la famille ; `inventaire.parStatut` compte, lui, chaque interface. `famille` vaut `externe`, `entrepot` ou `interne`. `sens` vaut `entrant`, `sortant` ou `double` (vu de S/4HANA). `statut` vaut `inchangee`, `retester`, `refaire` ou `supprimee`. Le gras `**terme**` n'est utilisé que pour des termes du glossaire ou listés en section 3 (EDI est à créer avant la mise en page).

Page proposée : `schemas/demarrer-interfaces.html` et `schemas/demarrer-interfaces-en.html`.

---

## 1. Contenu en français

### En-tête

- `titre` : Les interfaces et l'intégration
- `sousTitre` : La carte des échanges
- `intro` : Un domaine logistique ne vit pas seul. Il échange chaque jour avec les fournisseurs, les clients, les transporteurs, les automates, la banque. Les interfaces sont la première cause d'anomalies en tests d'intégration et en hypercare. Pour un DP, une interface tient en cinq questions : qui envoie, qui reçoit, quoi, quand, et qui corrige quand ça casse. Cliquez sur un partenaire.
- `exemple` : Exemple fil rouge : les échanges de Ternova (fictif) après sa conversion en S/4HANA et son passage à EWM. Partenaires et chiffres fictifs.

### Centre et légendes

- `centre.libelle` : S/4HANA de Ternova
- `familles` : `tous` Tous · `externe` Partenaires externes · `entrepot` Entrepôt · `interne` Applications internes
- `statuts` : `inchangee` Inchangée · `retester` À retester · `refaire` À refaire · `supprimee` Supprimée

### Inventaire (`inventaire`)

- `titre` : L'inventaire de Ternova
- `total` : 46
- `parStatut` : inchangee 9 · retester 28 · refaire 7 · supprimee 2
- `texte` : 46 interfaces recensées avant la conversion. 9 ne changent pas. 28 sont à retester : elles lisent les clients, les fournisseurs ou les articles, qui changent de forme. 7 sont à refaire : elles lisaient des tables qui disparaissent ou parlaient à LE-WM. 2 ne servent plus et sont supprimées.

### Les partenaires (`partenaires`)

**Partenaire 1 · Fournisseurs (`id: fournisseurs`)**
- `nom` : Fournisseurs
- `famille` : externe · `sens` : double · `etiquette` : EDI · `statut` : retester · `nombre` : 10
- `passe` : Ternova envoie ses commandes. Le fournisseur renvoie une confirmation, puis un avis d'expédition (**ASN**) quand le camion part. L'avis crée la **Livraison entrante** dans S/4HANA. Plusieurs fois par jour.
- `techno` : **EDI** : un format d'échange normé entre entreprises. Côté SAP, les messages sortent et entrent sous forme d'**IDoc**, traduits par le middleware ou une plateforme EDI.
- `s4` : Le fournisseur devient un **Business Partner** : les interfaces qui lisent l'ancienne fiche fournisseur sont à retester. Le numéro d'article peut passer à 40 caractères, si l'entreprise active cette option : les formats des partenaires sont alors à adapter.
- `casse` : Un avis d'expédition rejeté : numéro d'article ou unité inconnus, commande introuvable. La marchandise arrive, mais SAP ne l'attend pas.
- `qui` : L'équipe d'intégration pour le message ; les achats pour le contenu (commande, article) ; le fournisseur pour son format.
- `ex` : L'avis d'expédition du fournisseur de vannes annonce 10 palettes de 124. Son format lit le numéro d'article sur 18 caractères. Ternova garde ce format : le numéro long n'est pas activé.
- `dp` : Le calendrier du fournisseur n'est pas celui du programme. Inscrire ses dates de test et de bascule dans son contrat, ou au moins dans un courrier signé, dès la conception.
- `lien` : « Voir l'étape Annonce de l'arrivée » → `schemas/flux-reception.html?etape=1`

**Partenaire 2 · Clients (`id: clients`)**
- `nom` : Clients
- `famille` : externe · `sens` : double · `etiquette` : EDI · `statut` : retester · `nombre` : 12
- `passe` : Les grands clients envoient leurs commandes. Ternova renvoie la confirmation, l'avis d'expédition et la facture. En continu.
- `techno` : EDI, avec des IDoc côté SAP.
- `s4` : Le client devient un Business Partner. Avec EWM, les numéros de Handling Unit et de colis changent de forme : l'avis d'expédition envoyé au client change aussi.
- `casse` : Une commande client rejetée en silence. Le client croit avoir commandé ; personne ne le voit avant sa réclamation.
- `qui` : L'équipe d'intégration ; l'administration des ventes pour le contenu.
- `ex` : Deux clients rejettent les avis d'expédition de Ternova la première semaine : le numéro de Handling Unit a changé de format. 22 messages en erreur.
- `dp` : Exiger une surveillance des commandes clients reçues par EDI, chaque jour. Une commande perdue se voit chez le client.
- `lien` : « Voir l'étape Commande client » → `schemas/flux-o2c.html?etape=1`

**Partenaire 3 · Transporteur (`id: transporteur`)**
- `nom` : Transporteur
- `famille` : externe · `sens` : double · `etiquette` : API · `statut` : refaire · `nombre` : 3
- `passe` : Ternova réserve un enlèvement et envoie la liste des colis. Le transporteur renvoie les étiquettes à coller et le numéro de suivi. Pour chaque expédition.
- `techno` : Un service web du transporteur, appelé par S/4HANA ou par le middleware.
- `s4` : Avec EWM, l'emballage et les colis se gèrent dans l'entrepôt : l'appel au transporteur part d'EWM, à un autre moment du flux. L'interface est à refaire.
- `casse` : L'étiquette ne revient pas : le colis ne part pas. Les cas limites (colis lourds, envois de plus de 99 colis) sont les premiers à casser.
- `qui` : L'équipe d'intégration, le transporteur, le key user expédition.
- `ex` : En test d'intégration, le transporteur rejette les colis de plus de 30 kg. Corrigé en deux semaines.
- `dp` : Faire tester les cas limites, pas seulement le colis standard. Demander qui appelle le transporteur la nuit de la bascule si ça casse.
- `lien` : « Voir l'étape Emballage » → `schemas/flux-expedition.html?etape=4`

**Partenaire 4 · Banque (`id: banque`)**
- `nom` : Banque
- `famille` : externe · `sens` : double · `etiquette` : fichier · `statut` : retester · `nombre` : 3
- `passe` : Ternova envoie ses fichiers de paiement aux fournisseurs. La banque renvoie les relevés, qui servent au rapprochement. Chaque jour.
- `techno` : Des fichiers au format bancaire, échangés par un canal sécurisé.
- `s4` : Les coordonnées bancaires des fournisseurs sont dans le Business Partner, après la conversion. Le format du fichier change peu, mais il faut le retester avec la banque.
- `casse` : Un paiement envoyé avec de mauvaises coordonnées bancaires, ou un relevé non lu : les factures restent ouvertes.
- `qui` : La trésorerie et l'équipe d'intégration.
- `ex` : Avant le premier paiement après la conversion, Ternova envoie un fichier de test à la banque, avec dix paiements de un euro.
- `dp` : La banque a ses propres délais de test, souvent plusieurs semaines. Les lancer tôt. Faire vérifier les coordonnées bancaires converties avant le premier paiement.
- `lien` : « Voir l'étape Paiement » → `schemas/flux-p2p.html?etape=6`

**Partenaire 5 · Automate de petites pièces (`id: automate`)**
- `nom` : Automate de petites pièces
- `famille` : entrepot · `sens` : double · `etiquette` : direct · `statut` : refaire · `nombre` : 2
- `passe` : EWM envoie les ordres de prélèvement et de rangement au stockeur automatique. L'automate confirme chaque mouvement. En temps réel, plusieurs centaines de fois par heure.
- `techno` : Un dialogue direct entre EWM et le logiciel de l'automate. EWM a une fonction de pilotage des automatismes ; sinon, un logiciel du fabricant de l'automate fait le lien.
- `s4` : Dans l'ECC de Ternova, l'automate parlait à LE-WM. Avec EWM, l'interface est à refaire entièrement, avec le fabricant de l'automate.
- `casse` : Un message de confirmation perdu : l'automate a sorti la pièce, EWM croit qu'elle est encore en stock.
- `qui` : Le fabricant de l'automate, l'équipe EWM de l'intégrateur, le responsable de l'entrepôt.
- `ex` : Le fabricant de l'automate a besoin de huit semaines pour adapter son logiciel. Ternova commande l'adaptation dès la fin de la conception.
- `dp` : L'automate est souvent l'interface la plus longue à refaire, et son fabricant est hors contrat avec l'intégrateur. Le contractualiser tôt, avec des dates de test sur place.

**Partenaire 6 · Terminaux et imprimantes (`id: terrain`)**
- `nom` : Terminaux RF et imprimantes
- `famille` : entrepot · `sens` : double · `etiquette` : réseau · `statut` : refaire · `nombre` : 2
- `passe` : Les magasiniers scannent et confirment sur les **Terminal RF**s. Les imprimantes du quai éditent les étiquettes de palettes et de colis. À chaque geste.
- `techno` : Le réseau sans fil de l'entrepôt et les écrans RF d'EWM ; des serveurs d'impression pour les étiquettes.
- `s4` : Avec EWM, les écrans RF et les formulaires d'étiquettes changent. Les terminaux eux-mêmes peuvent souvent rester.
- `casse` : Une zone sans réseau, une imprimante qui ne trouve pas sa file d'impression : la palette attend.
- `qui` : L'informatique locale (réseau, imprimantes), l'équipe EWM (écrans, formulaires).
- `ex` : À la répétition générale, deux imprimantes du quai ne trouvent pas leur file d'impression. Corrigé avant la bascule.
- `dp` : Ce n'est pas une interface au sens strict, mais c'est souvent ce qui casse le lundi. Faire tester chaque imprimante et chaque zone du réseau, une par une.
- `lien` : « Voir le cutover » → `schemas/demarrer-cutover.html`

**Partenaire 7 · Portail de commande des garages (`id: portail`)**
- `nom` : Portail de commande en ligne
- `famille` : interne · `sens` : double · `etiquette` : API · `statut` : retester · `nombre` : 6
- `passe` : Les garages clients consultent la disponibilité des pièces et passent commande en ligne. Le portail interroge S/4HANA et y crée les commandes. En temps réel.
- `techno` : Des services **OData**, de préférence des **API publiée**s par SAP, stables d'une version à l'autre.
- `s4` : Les services qui lisaient d'anciennes tables ou des programmes spécifiques sont à retester. Ceux qui utilisent des API publiées passent mieux les montées de version.
- `casse` : La disponibilité affichée est fausse : le garage commande une pièce qui n'est pas en stock.
- `qui` : L'équipe du portail, l'équipe d'intégration, les ventes.
- `ex` : Le portail affiche la disponibilité de la vanne. Après la conversion, le calcul de disponibilité change : Ternova vérifie que le portail montre bien 1 240 pièces disponibles, puis 1 228 après la vente de 12.
- `dp` : Pour chaque nouvelle interface, demander si elle utilise une API publiée. C'est ce qui évite de la refaire à chaque montée de version.

**Partenaire 8 · Entrepôt de données (`id: bi`)**
- `nom` : Entrepôt de données et reporting
- `famille` : interne · `sens` : sortant · `etiquette` : extraction · `statut` : refaire · `nombre` : 8
- `passe` : Chaque nuit, les ventes, les stocks et les achats sont extraits vers l'entrepôt de données (**BW**), qui alimente les tableaux de bord.
- `techno` : Des programmes d'extraction, côté SAP, lus par BW.
- `s4` : Certaines extractions d'ECC ne fonctionnent plus en S/4HANA, parce que les tables changent. D'autres sont remplacées par des extractions basées sur les nouvelles vues de données.
- `casse` : Les tableaux de bord du lundi sont vides ou faux. Le comité de direction le voit avant le programme.
- `qui` : L'équipe BW, avec les responsables des rapports.
- `ex` : Les 5 extractions de stock de Ternova lisaient les anciennes tables de stock. Elles sont refaites sur les nouvelles vues.
- `dp` : Le reporting est souvent oublié dans l'inventaire des interfaces. L'y mettre, avec un responsable, et le tester avant le go / no-go.

### Le middleware (`middleware`)

- `nom` : Le middleware
- `passe` : Presque tous les messages passent par lui : il les transporte, les traduit d'un format à l'autre, les rejoue en cas d'erreur.
- `techno` : Chez Ternova, **PI/PO**, le middleware historique de SAP, installé sur site.
- `s4` : La conversion en S/4HANA ne change pas le middleware. Mais PI/PO arrive en fin de maintenance : son remplaçant chez SAP est **Integration Suite**, dans le cloud. Ce passage est un projet à part, à ne pas mêler à la conversion.
- `casse` : S'il tombe, tous les échanges s'arrêtent : c'est un point de défaillance unique. Une file de messages en erreur que personne ne regarde.
- `qui` : L'équipe d'intégration ; en run, le support applicatif.
- `ex` : Ternova garde PI/PO pour la conversion et lance le passage à Integration Suite l'année suivante, interface par interface.
- `dp` : Ne pas faire la conversion et le changement de middleware en même temps : deux risques sur les mêmes interfaces, le même week-end. Planifier le passage à Integration Suite avant la fin de la maintenance de PI/PO.
- `dates` :
  - PI/PO 7.5 : maintenance standard jusqu'à fin 2027
  - Maintenance étendue optionnelle jusqu'à fin 2030

### Les technologies, en un mot (`technologies`)

- `edi` · **EDI** · `quoi` : Échange de documents normés entre entreprises (commande, avis d'expédition, facture), sans ressaisie. · `quand` : Avec les fournisseurs et les clients. · `dp` : Chaque partenaire EDI a son propre calendrier de test.
- `idoc` · **IDoc** · `quoi` : Le format de message de SAP pour échanger en différé. Un IDoc en erreur attend qu'on le corrige et qu'on le relance. · `quand` : Échanges entre systèmes SAP, ou vers le middleware. · `dp` : Demander qui surveille les IDoc en erreur, et à quelle fréquence.
- `rfc` · **RFC** · `quoi` : Un appel direct d'un système SAP à un autre, en temps réel. · `quand` : Échanges internes entre systèmes SAP. · `dp` : Si l'autre système est arrêté, l'appel échoue : à prévoir dans la bascule.
- `api` · **OData** et API publiées · `quoi` : Des services web standard, que SAP publie et garde stables d'une version à l'autre. · `quand` : Applications web, portails, applications mobiles, nouvelles interfaces. · `dp` : Préférer une API publiée à un développement spécifique : elle passe mieux les montées de version.
- `fichier` · Fichier · `quoi` : Un fichier déposé et lu à heure fixe. Simple, mais sans contrôle en temps réel. · `quand` : Banques, anciens partenaires, gros volumes la nuit. · `dp` : Demander qui voit qu'un fichier n'est pas arrivé.
- `middleware` · **Middleware** · `quoi` : Le logiciel du milieu, qui transporte et traduit les messages. · `quand` : Dès qu'il y a plus de quelques interfaces. · `dp` : Le surveiller comme un système critique : s'il tombe, tout s'arrête.

### La vie d'une interface (`vie`)

- `titre` : La vie d'une interface
- `intro` : Une interface suit six étapes, du cadrage au run. Chaque étape a son piège.

**Étape 1 · Inventaire (`id: inventaire`)**
- `n` : 1 · `t` : Inventaire
- `quoi` : On liste toutes les interfaces : partenaire, sens, contenu, fréquence, technologie, volume, responsable.
- `qui` : L'architecte d'intégration, avec les équipes informatiques et les métiers.
- `preuve` : Le registre des interfaces, validé par les métiers.
- `r` :
  - [On oublie les interfaces « invisibles » : fichiers déposés à la main, extractions de reporting., Interroger chaque métier : « que recevez-vous ou envoyez-vous chaque jour ? ».]
- `ex` : Ternova part d'une liste de 31 interfaces. L'enquête auprès des métiers en trouve 15 de plus, dont 5 extractions de reporting.
- `dp` : Le nombre d'interfaces est un des premiers chiffres du budget. Demander comment l'inventaire a été fait, et par qui il a été validé.

**Étape 2 · Conception (`id: conception`)**
- `n` : 2 · `t` : Conception
- `quoi` : Pour chaque interface, on écrit une spécification : ce qui passe, les règles de transformation, les cas d'erreur, qui corrige.
- `qui` : Les consultants de l'intégrateur, l'équipe du partenaire.
- `preuve` : Une spécification par interface, signée par les deux côtés.
- `r` :
  - [La spécification oublie les cas d'erreur : seul le cas nominal est décrit., Exiger une rubrique « que se passe-t-il si… » dans chaque spécification.]
- `ex` : La spécification de l'interface transporteur ne décrit pas les envois de plus de 99 colis. Le cas est ajouté après une question du key user expédition.
- `dp` : Une interface sans responsable de la correction nommé dans sa spécification n'est pas prête à être construite.

**Étape 3 · Construction (`id: construction`)**
- `n` : 3 · `t` : Construction
- `quoi` : On développe ou on adapte l'interface, des deux côtés. Chaque côté la teste seul.
- `qui` : Les développeurs de l'intégrateur, ceux du partenaire.
- `preuve` : Les tests unitaires des deux côtés.
- `r` :
  - [Le partenaire n'a pas commencé quand le programme a fini., Suivre l'avancement du partenaire dans le comité, comme un lot du programme.]
- `ex` : L'adaptation de l'automate prend huit semaines chez son fabricant. Ternova l'a commandée à temps.
- `dp` : Mettre les partenaires externes dans le planning du programme, avec leurs propres jalons.

**Étape 4 · Tests (`id: tests`)**
- `n` : 4 · `t` : Tests
- `quoi` : On teste l'interface de bout en bout, avec le vrai partenaire, dans le test d'intégration (**SIT**). Puis en recette, dans les flux réels.
- `qui` : L'intégrateur, le partenaire, les key users.
- `preuve` : Les scénarios de bout en bout joués avec le partenaire, cas d'erreur compris.
- `r` :
  - [On teste avec un simulateur : le vrai partenaire répond autrement., Rejouer au moins une fois avec le vrai partenaire avant la sortie de SIT.]
- `ex` : L'interface transporteur rejette les colis de plus de 30 kg. Défaut trouvé avec le vrai transporteur, corrigé en deux semaines.
- `dp` : Demander combien d'interfaces ont été testées avec le vrai partenaire. C'est ce chiffre qui compte, pas le nombre d'interfaces « testées ».
- `lien` : « Voir les tests » → `schemas/demarrer-tests.html`

**Étape 5 · Bascule (`id: bascule`)**
- `n` : 5 · `t` : Bascule
- `quoi` : On arrête les échanges au gel, on vide les files, on change les adresses, on redémarre dans l'ordre. Les partenaires basculent en même temps.
- `qui` : L'équipe d'intégration, les partenaires, la cellule de bascule.
- `preuve` : Le runbook des interfaces : arrêt, vidage, redémarrage, premier message réussi par flux.
- `r` :
  - [Des messages restent dans les files au moment du gel : ils arrivent après, dans le mauvais système., Vider les files avant le gel et le vérifier, flux par flux.]
- `ex` : Le week-end de la bascule, Ternova arrête les échanges avec l'automate et le transporteur à 14 h le vendredi, et les relance le dimanche après le point de non-retour.
- `dp` : Chaque interface a sa ligne dans le **Runbook**, avec un responsable joignable pendant le week-end.
- `lien` : « Voir le cutover » → `schemas/demarrer-cutover.html`

**Étape 6 · Supervision (`id: supervision`)**
- `n` : 6 · `t` : Supervision
- `quoi` : On surveille chaque jour les messages en erreur. On les corrige, on les relance. En hypercare, plusieurs fois par jour.
- `qui` : L'équipe d'intégration en hypercare ; ensuite, le support applicatif.
- `preuve` : Un tableau des messages en erreur, par flux, avec leur âge.
- `r` :
  - [Personne ne regarde les files d'erreurs : on le découvre par une réclamation client., Nommer un responsable par flux et un **Seuil d'alerte** par file.]
- `ex` : Pendant l'hypercare, les messages en erreur sont un des six indicateurs du tableau de bord : seuil d'alerte à 2 heures sur un flux client.
- `dp` : Une interface sans supervision est une panne qu'on découvre par le client. Faire figurer les files d'erreurs dans le tableau de bord d'hypercare.

### Les dates à connaître (`dates`)

- `titre` : Les dates à connaître
- items :
  - `fait` : Fin de la maintenance standard de PI/PO 7.5 · `valeur` : Fin 2027 · `statut` : Annonce SAP de 2020, reprise par SAP Community
  - `fait` : Maintenance étendue optionnelle de PI/PO 7.5 · `valeur` : Jusqu'à fin 2030 · `statut` : Annonce SAP de 2020 ; conditions et coût à vérifier sur le contrat
  - `fait` : Outils de passage vers Integration Suite · `valeur` : Un outil d'évaluation (estime l'effort par interface) et un outil de migration semi-automatique · `statut` : Inclus dans Integration Suite selon SAP ; à vérifier sur le contrat

---

## 2. Content in English

### Header

- `titre`: Interfaces and integration
- `sousTitre`: The map of exchanges
- `intro`: A logistics domain does not live alone. Every day it exchanges with suppliers, customers, carriers, automated systems, the bank. Interfaces are the first cause of defects in integration testing and hypercare. For a PD, an interface comes down to five questions: who sends, who receives, what, when, and who fixes it when it breaks. Click a partner.
- `exemple`: Running example: Ternova's exchanges (fictitious) after its conversion to S/4HANA and its move to EWM. Partners and figures are fictitious.

### Centre and legends

- `centre.libelle`: Ternova's S/4HANA
- `familles`: `tous` All · `externe` External partners · `entrepot` Warehouse · `interne` Internal applications
- `statuts`: `inchangee` Unchanged · `retester` To retest · `refaire` To rebuild · `supprimee` Removed

### Inventory (`inventaire`)

- `titre`: Ternova's inventory
- `total`: 46
- `parStatut`: inchangee 9 · retester 28 · refaire 7 · supprimee 2
- `texte`: 46 interfaces listed before the conversion. 9 do not change. 28 must be retested: they read customers, suppliers or materials, which change shape. 7 must be rebuilt: they read tables that disappear or talked to LE-WM. 2 are no longer used and are removed.

### Partners (`partenaires`)

**Partner 1 · Suppliers (`id: fournisseurs`)**
- `nom`: Suppliers
- `famille`: externe · `sens`: double · `etiquette`: EDI · `statut`: retester · `nombre`: 10
- `passe`: Ternova sends its orders. The supplier returns a confirmation, then a shipping notice (**ASN**) when the truck leaves. The notice creates the **Inbound delivery** in S/4HANA. Several times a day.
- `techno`: **EDI**: a standard exchange format between companies. On the SAP side, messages go out and come in as **IDoc**s, translated by the middleware or an EDI platform.
- `s4`: The supplier becomes a **Business Partner**: interfaces that read the old vendor record must be retested. The material number can go up to 40 characters, if the company switches that option on: partners' formats must then be adapted.
- `casse`: A rejected shipping notice: unknown material number or unit, order not found. The goods arrive, but SAP is not expecting them.
- `qui`: The integration team for the message; purchasing for the content (order, material); the supplier for its format.
- `ex`: The valve supplier's shipping notice announces 10 pallets of 124. Its format reads the material number on 18 characters. Ternova keeps that format: the long number is not switched on.
- `dp`: The supplier's calendar is not the programme's. Write its test and cutover dates into its contract, or at least into a signed letter, from design onwards.
- `lien`: "See the Arrival notice step" → `schemas/flux-reception-en.html?etape=1`

**Partner 2 · Customers (`id: clients`)**
- `nom`: Customers
- `famille`: externe · `sens`: double · `etiquette`: EDI · `statut`: retester · `nombre`: 12
- `passe`: Large customers send their orders. Ternova returns the confirmation, the shipping notice and the invoice. Continuously.
- `techno`: EDI, with IDocs on the SAP side.
- `s4`: The customer becomes a Business Partner. With EWM, Handling Unit and parcel numbers change shape: the shipping notice sent to the customer changes too.
- `casse`: A customer order rejected silently. The customer thinks they ordered; nobody notices until they complain.
- `qui`: The integration team; sales administration for the content.
- `ex`: Two customers reject Ternova's shipping notices in the first week: the Handling Unit number changed format. 22 messages in error.
- `dp`: Require daily monitoring of customer orders received by EDI. A lost order shows at the customer's.
- `lien`: "See the Sales order step" → `schemas/flux-o2c-en.html?etape=1`

**Partner 3 · Carrier (`id: transporteur`)**
- `nom`: Carrier
- `famille`: externe · `sens`: double · `etiquette`: API · `statut`: refaire · `nombre`: 3
- `passe`: Ternova books a pick-up and sends the parcel list. The carrier returns the labels to stick on and the tracking number. For every shipment.
- `techno`: A carrier web service, called by S/4HANA or by the middleware.
- `s4`: With EWM, packing and parcels are handled in the warehouse: the call to the carrier comes from EWM, at another point in the flow. The interface must be rebuilt.
- `casse`: The label does not come back: the parcel does not leave. Edge cases (heavy parcels, shipments of more than 99 parcels) are the first to break.
- `qui`: The integration team, the carrier, the shipping key user.
- `ex`: In integration testing, the carrier rejects parcels over 30 kg. Fixed in two weeks.
- `dp`: Have edge cases tested, not just the standard parcel. Ask who calls the carrier on cutover night if it breaks.
- `lien`: "See the Packing step" → `schemas/flux-expedition-en.html?etape=4`

**Partner 4 · Bank (`id: banque`)**
- `nom`: Bank
- `famille`: externe · `sens`: double · `etiquette`: file · `statut`: retester · `nombre`: 3
- `passe`: Ternova sends its supplier payment files. The bank returns statements, used for reconciliation. Every day.
- `techno`: Files in a banking format, exchanged over a secure channel.
- `s4`: Supplier bank details sit in the Business Partner after the conversion. The file format changes little, but it must be retested with the bank.
- `casse`: A payment sent with wrong bank details, or a statement not read: invoices stay open.
- `qui`: Treasury and the integration team.
- `ex`: Before the first payment run after the conversion, Ternova sends the bank a test file with ten one-euro payments.
- `dp`: The bank has its own test lead times, often several weeks. Start them early. Have the converted bank details checked before the first payment run.
- `lien`: "See the Payment step" → `schemas/flux-p2p-en.html?etape=6`

**Partner 5 · Small-parts automated storage (`id: automate`)**
- `nom`: Small-parts automated storage system
- `famille`: entrepot · `sens`: double · `etiquette`: direct · `statut`: refaire · `nombre`: 2
- `passe`: EWM sends picking and putaway orders to the automated storage system. The system confirms each movement. In real time, several hundred times an hour.
- `techno`: A direct dialogue between EWM and the automated system's software. EWM has a function to control automation; otherwise, software from the system's manufacturer makes the link.
- `s4`: In Ternova's ECC, the automated system talked to LE-WM. With EWM, the interface must be rebuilt entirely, with the system's manufacturer.
- `casse`: A lost confirmation message: the system has taken the part out, EWM thinks it is still in stock.
- `qui`: The system's manufacturer, the integrator's EWM team, the warehouse manager.
- `ex`: The manufacturer needs eight weeks to adapt its software. Ternova orders the change as soon as design is finished.
- `dp`: The automated system is often the longest interface to rebuild, and its manufacturer has no contract with the integrator. Contract it early, with on-site test dates.

**Partner 6 · Devices and printers (`id: terrain`)**
- `nom`: RF devices and printers
- `famille`: entrepot · `sens`: double · `etiquette`: network · `statut`: refaire · `nombre`: 2
- `passe`: Operators scan and confirm on **RF device**s. Dock printers produce pallet and parcel labels. At every move.
- `techno`: The warehouse wireless network and EWM's RF screens; print servers for labels.
- `s4`: With EWM, RF screens and label forms change. The devices themselves can often stay.
- `casse`: A zone with no network, a printer that cannot find its print queue: the pallet waits.
- `qui`: Local IT (network, printers), the EWM team (screens, forms).
- `ex`: At the dress rehearsal, two dock printers cannot find their print queue. Fixed before cutover.
- `dp`: Not an interface in the strict sense, but often what breaks on Monday. Have every printer and every network zone tested, one by one.
- `lien`: "See cutover" → `schemas/demarrer-cutover-en.html`

**Partner 7 · Garages' ordering portal (`id: portail`)**
- `nom`: Online ordering portal
- `famille`: interne · `sens`: double · `etiquette`: API · `statut`: retester · `nombre`: 6
- `passe`: Garage customers check part availability and order online. The portal queries S/4HANA and creates orders in it. In real time.
- `techno`: **OData** services, preferably SAP **Released API**s, stable from one release to the next.
- `s4`: Services that read old tables or custom programs must be retested. Those using released APIs survive upgrades better.
- `casse`: The availability shown is wrong: the garage orders a part that is not in stock.
- `qui`: The portal team, the integration team, sales.
- `ex`: The portal shows valve availability. After the conversion, the availability calculation changes: Ternova checks that the portal shows 1,240 pieces available, then 1,228 after the sale of 12.
- `dp`: For every new interface, ask whether it uses a released API. That is what avoids rebuilding it at every upgrade.

**Partner 8 · Data warehouse (`id: bi`)**
- `nom`: Data warehouse and reporting
- `famille`: interne · `sens`: sortant · `etiquette`: extraction · `statut`: refaire · `nombre`: 8
- `passe`: Every night, sales, stock and purchasing data are extracted to the data warehouse (**BW**), which feeds the dashboards.
- `techno`: Extraction programs on the SAP side, read by BW.
- `s4`: Some ECC extractions no longer work in S/4HANA, because the tables change. Others are replaced by extractions based on the new data views.
- `casse`: Monday's dashboards are empty or wrong. The executive committee sees it before the programme does.
- `qui`: The BW team, with the report owners.
- `ex`: Ternova's 5 stock extractions read the old stock tables. They are rebuilt on the new views.
- `dp`: Reporting is often left out of the interface inventory. Put it in, with an owner, and test it before the go / no-go.

### The middleware (`middleware`)

- `nom`: The middleware
- `passe`: Almost every message goes through it: it carries them, translates them from one format to another, and replays them on error.
- `techno`: At Ternova, **PI/PO**, SAP's historical on-premise middleware.
- `s4`: The S/4HANA conversion does not change the middleware. But PI/PO is reaching end of maintenance: SAP's replacement is **Integration Suite**, in the cloud. That move is a separate project, not to be mixed with the conversion.
- `casse`: If it goes down, all exchanges stop: it is a single point of failure. A queue of messages in error that nobody watches.
- `qui`: The integration team; in run, application support.
- `ex`: Ternova keeps PI/PO for the conversion and starts the move to Integration Suite the following year, interface by interface.
- `dp`: Do not run the conversion and the middleware change at the same time: two risks on the same interfaces, on the same weekend. Plan the move to Integration Suite before PI/PO maintenance ends.
- `dates`:
  - PI/PO 7.5: mainstream maintenance until end of 2027
  - Optional extended maintenance until end of 2030

### Technologies, in a word (`technologies`)

- `edi` · **EDI** · `quoi`: Exchange of standard documents between companies (order, shipping notice, invoice), with no re-keying. · `quand`: With suppliers and customers. · `dp`: Each EDI partner has its own test calendar.
- `idoc` · **IDoc** · `quoi`: SAP's message format for deferred exchange. An IDoc in error waits until someone fixes and resends it. · `quand`: Between SAP systems, or to the middleware. · `dp`: Ask who watches IDocs in error, and how often.
- `rfc` · **RFC** · `quoi`: A direct real-time call from one SAP system to another. · `quand`: Internal exchanges between SAP systems. · `dp`: If the other system is down, the call fails: plan for it in cutover.
- `api` · **OData** and released APIs · `quoi`: Standard web services that SAP publishes and keeps stable from one release to the next. · `quand`: Web applications, portals, mobile apps, new interfaces. · `dp`: Prefer a released API to custom development: it survives upgrades better.
- `fichier` · File · `quoi`: A file dropped and read at a fixed time. Simple, but with no real-time check. · `quand`: Banks, older partners, large night-time volumes. · `dp`: Ask who notices when a file has not arrived.
- `middleware` · **Middleware** · `quoi`: The software in the middle, which carries and translates messages. · `quand`: As soon as there are more than a few interfaces. · `dp`: Monitor it like a critical system: if it goes down, everything stops.

### The life of an interface (`vie`)

- `titre`: The life of an interface
- `intro`: An interface goes through six steps, from scoping to run. Each step has its trap.

**Step 1 · Inventory (`id: inventaire`)**
- `n`: 1 · `t`: Inventory
- `quoi`: Every interface is listed: partner, direction, content, frequency, technology, volume, owner.
- `qui`: The integration architect, with IT teams and the business.
- `preuve`: The interface register, approved by the business.
- `r`:
  - ["Invisible" interfaces are forgotten: files dropped by hand, reporting extractions., Ask each business team: "what do you receive or send every day?".]
- `ex`: Ternova starts from a list of 31 interfaces. Asking the business teams finds 15 more, including 5 reporting extractions.
- `dp`: The number of interfaces is one of the first figures in the budget. Ask how the inventory was done, and who approved it.

**Step 2 · Design (`id: conception`)**
- `n`: 2 · `t`: Design
- `quoi`: For each interface, a specification is written: what passes, the transformation rules, the error cases, who fixes.
- `qui`: The integrator's consultants, the partner's team.
- `preuve`: One specification per interface, signed by both sides.
- `r`:
  - [The specification forgets error cases: only the standard case is described., Require a "what happens if…" section in every specification.]
- `ex`: The carrier interface specification does not cover shipments of more than 99 parcels. The case is added after a question from the shipping key user.
- `dp`: An interface whose specification names no owner for fixes is not ready to be built.

**Step 3 · Build (`id: construction`)**
- `n`: 3 · `t`: Build
- `quoi`: The interface is developed or adapted, on both sides. Each side tests it alone.
- `qui`: The integrator's developers, the partner's developers.
- `preuve`: Unit tests on both sides.
- `r`:
  - [The partner has not started when the programme has finished., Track the partner's progress in committee, like a programme work package.]
- `ex`: Adapting the automated system takes eight weeks at its manufacturer. Ternova ordered it in time.
- `dp`: Put external partners in the programme plan, with their own milestones.

**Step 4 · Testing (`id: tests`)**
- `n`: 4 · `t`: Testing
- `quoi`: The interface is tested end to end, with the real partner, in integration testing (**SIT**). Then in acceptance testing, in real flows.
- `qui`: The integrator, the partner, the key users.
- `preuve`: End-to-end scenarios played with the partner, error cases included.
- `r`:
  - [Testing is done with a simulator: the real partner answers differently., Replay at least once with the real partner before SIT exit.]
- `ex`: The carrier interface rejects parcels over 30 kg. Defect found with the real carrier, fixed in two weeks.
- `dp`: Ask how many interfaces were tested with the real partner. That is the figure that counts, not the number of interfaces "tested".
- `lien`: "See testing" → `schemas/demarrer-tests-en.html`

**Step 5 · Cutover (`id: bascule`)**
- `n`: 5 · `t`: Cutover
- `quoi`: Exchanges are stopped at the freeze, queues are emptied, addresses are switched, and everything restarts in order. Partners switch at the same time.
- `qui`: The integration team, the partners, the cutover room.
- `preuve`: The interface runbook: stop, empty, restart, first successful message per flow.
- `r`:
  - [Messages are still in the queues at the freeze: they arrive later, in the wrong system., Empty the queues before the freeze and check it, flow by flow.]
- `ex`: On cutover weekend, Ternova stops exchanges with the automated system and the carrier at 2 pm on Friday, and restarts them on Sunday after the point of no return.
- `dp`: Every interface has its line in the **Runbook**, with an owner who can be reached during the weekend.
- `lien`: "See cutover" → `schemas/demarrer-cutover-en.html`

**Step 6 · Monitoring (`id: supervision`)**
- `n`: 6 · `t`: Monitoring
- `quoi`: Messages in error are monitored every day. They are fixed and resent. In hypercare, several times a day.
- `qui`: The integration team in hypercare; then application support.
- `preuve`: A table of messages in error, per flow, with their age.
- `r`:
  - [Nobody watches the error queues: it is discovered through a customer complaint., Name an owner per flow and an **Alert threshold** per queue.]
- `ex`: During hypercare, messages in error are one of the six dashboard indicators: alert threshold at 2 hours on a customer flow.
- `dp`: An interface without monitoring is an outage you discover through the customer. Put the error queues on the hypercare dashboard.

### Dates to know (`dates`)

- `titre`: Dates to know
- items:
  - `fait`: End of PI/PO 7.5 mainstream maintenance · `valeur`: End of 2027 · `statut`: SAP announcement of 2020, repeated by SAP Community
  - `fait`: Optional extended maintenance of PI/PO 7.5 · `valeur`: Until end of 2030 · `statut`: SAP announcement of 2020; terms and cost to be checked in the contract
  - `fait`: Tools to move to Integration Suite · `valeur`: An assessment tool (estimates effort per interface) and a semi-automated migration tool · `statut`: Included in Integration Suite according to SAP; to be checked in the contract

---

## 3. Termes du glossaire

Vérifiés le 01/12/2026 dans `glossaire.json` et `glossaire.en.json`.

**Déjà présents, utilisés en gras (FR / EN) :** ASN, Livraison entrante (Inbound delivery), IDoc, Business Partner, Terminal RF (RF device), OData, API publiée (Released API), BW, PI/PO, Integration Suite, RFC, Middleware, SIT, Runbook, Seuil d'alerte (Alert threshold).

Pour le développeur : « **API publiée**s » et « **Terminal RF**s » prennent un « s » hors du gras, comme dans `donnees-base.md`. Si le gabarit ne l'accepte pas, écrire « des **API publiée** » ou retirer le pluriel.

**À créer :**

| Français | Anglais | Cat. | Définition FR | Définition EN | Pour le DP (FR) | Pour le DP (EN) |
|---|---|---|---|---|---|---|
| EDI | EDI (Electronic Data Interchange) | tech | Échange de documents normés entre entreprises (commande, avis d'expédition, facture), sans ressaisie. | Exchange of standard documents between companies (order, shipping notice, invoice), with no re-keying. | Chaque partenaire EDI a son propre calendrier : l'inscrire dans le planning du programme. | Each EDI partner has its own calendar: put it in the programme plan. |
| Interface | Interface | tech | Échange automatique de données entre deux systèmes : qui envoie, qui reçoit, quoi, quand. | Automatic data exchange between two systems: who sends, who receives, what, when. | Pour chacune, un responsable nommé de la correction quand elle casse. | For each one, a named owner who fixes it when it breaks. |
| Registre des interfaces | Interface register | tech | La liste de toutes les interfaces, avec partenaire, sens, contenu, technologie, volume et responsable. | The list of all interfaces, with partner, direction, content, technology, volume and owner. | Un des premiers chiffres du budget : demander qui l'a validé côté métier. | One of the first figures in the budget: ask who approved it on the business side. |
| Supervision des interfaces | Interface monitoring | run | Surveillance quotidienne des messages en erreur, avec leur correction et leur relance. | Daily watch over messages in error, with their fixing and resending. | Une file d'erreurs sans responsable devient une réclamation client. | An error queue without an owner becomes a customer complaint. |

Terme existant à revoir (proposition, pour Walid) : la définition actuelle de **PI/PO** dit « Maintenance standard jusqu'à fin 2027 ». Elle peut ajouter « maintenance étendue optionnelle jusqu'à fin 2030 », vérifiée dans ce dossier.

---

## 4. Points à vérifier

| Point | Statut |
|---|---|
| PI/PO 7.5 : maintenance standard jusqu'à fin 2027, étendue optionnelle jusqu'à fin 2030 | Annonce SAP News d'août 2020 et blog SAP sur NetWeaver 7.5, cohérents entre eux (résumés lus le 01/12/2026 ; la page SAP News ne s'ouvre plus à l'adresse connue). Coût de la maintenance étendue pour PI/PO : non confirmé. Au-delà de 2030 : rien d'annoncé selon une source tierce, à vérifier |
| Outils de passage de PI/PO vers Integration Suite (évaluation, migration semi-automatique), sans surcoût à l'activation du tenant | Tutoriels SAP Developers, SAP Learning et page sap.com lus le 01/12/2026 ; conditions exactes à vérifier sur le contrat |
| Numéro d'article long (40 caractères) désactivé par défaut, impact sur les interfaces | Même statut que dans `donnees-base.md` : note 2267140 non publique, sources secondaires |
| Fonction de pilotage des automatismes d'EWM (Material Flow System) et sa licence en EWM embarqué | Non cité par son nom dans les textes. Licence (EWM de base ou avancé) à vérifier pour la version et le contrat |
| Extractions BW d'ECC non disponibles en S/4HANA | Principe connu (note SAP 2500202 citée par des sources secondaires) ; liste à vérifier pour la version cible |
| Nombre d'interfaces, statuts, délais des partenaires | Exemples fictifs |

---

## 5. Sources

Lues le 01/12/2026.

- SAP News, « Aligned extended maintenance commitments » (août 2020) : https://news.sap.com/2020/08/aligned-extended-maintenance-commitments/ (résumé ; page introuvable à cette adresse le 01/12/2026)
- Blog SAP Community, « Maintenance strategy for SAP NetWeaver 7.5 fully aligned with SAP Business Suite » : https://blogs.sap.com/t5/technology-blogs-by-sap/maintenance-strategy-for-sap-netweaver-7-5-fully-aligned-with-sap-business/ba-p/13456253
- SAP Developers, tutoriel « Migration assessment » : https://developers.sap.com/tutorials/migration-assessment.html
- SAP Developers, tutoriel « Use the Migration Tooling » : https://developers.sap.com/tutorials/migration-tool/
- SAP Learning, « Using Migration Assessment Tools » : https://learning.sap.com/courses/sap-process-orchestration-to-sap-integration-suite-migration/using-migration-assessment-tools
- sap.com, « Accelerate your move from SAP Process Orchestration to the cloud » : https://www.sap.com/uk/products/technology-platform/integration-suite/migration.html
- Portail : `glossaire.json` (termes d'intégration), `frises/rollout.json` (interface transporteur de Nordval), `frises/brownfield.json` (Ternova), `contenus/donnees-base.md` (numéro d'article long), `contenus/manques-portail.md` (sujet 5, section 5).
