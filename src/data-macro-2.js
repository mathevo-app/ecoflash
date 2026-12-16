/* ============ MACRO 1 — Chapitres 3 et 4 ============ */

addTheme({
  id: "m3", subject: "macro", num: "Chap. 3", title: "Banque centrale et création monétaire",
  tag: "BCE · Eurosystème · marché monétaire · demande de monnaie · krach obligataire",
  fiche: [
    H("La banque centrale"),
    DEF("Banque centrale", "Institution publique au **centre des systèmes de paiement** : elle garantit les règlements, contrôle l’expansion de la masse monétaire et préserve la **confiance** dans la monnaie."),
    UL("**Contrôler le financement de l’économie** : émission des billets, crédits aux banques commerciales. Elle régule masse monétaire et taux d’intérêt (inflation, croissance, chômage, change, balance des paiements).",
       "**Surveiller les systèmes de paiement** : compensation des chèques et virements interbancaires.",
       "**Surveiller la solidité du système bancaire** : supervision et réglementation."),
    H("BCE, SEBC, Eurosystème"),
    TL([
      { d: "7 fév. 1992", h: "Traité de Maastricht", p: "Signé par les 12 membres de la CEE. Fondement juridique de la BCE et du SEBC." },
      { d: "1er janv. 1999", h: "Naissance de la BCE", p: "Première institution fédérale européenne. Politique monétaire unique pour toute la zone euro." }
    ]),
    TB(["Entité", "Composition", "À retenir"], [
      ["**BCE**", "institution centrale, Francfort", "Objectif principal : **stabilité des prix**, cible **2 % à moyen terme**"],
      ["**SEBC**", "BCE + BCN des **27** États de l’UE", "Distinction nécessaire car 6 pays n’ont pas l’euro"],
      ["**Eurosystème**", "BCE + BCN des pays de la **zone euro**", "Met en œuvre la politique monétaire unique"]
    ]),
    P("Pays de l’UE hors zone euro (diapos) : Suède, Danemark, Pologne, République tchèque, Hongrie, Roumanie."),
    CO("warn", "**Chiffres à vérifier.** La fiche TD donne 26 membres au Conseil des gouverneurs, 20 gouverneurs et 7 pays hors euro. Les diapos du cours donnent **6 + 21 gouverneurs** et **6 pays hors euro**, ce qui correspond à la zone euro de 2026 (Bulgarie incluse). Retiens ceux des diapos et confirme avec le prof."),
    P("**Missions de l’Eurosystème** : politique monétaire de la zone euro · opérations de change et gestion des réserves officielles · bon fonctionnement des paiements · collecte statistique · suivi des secteurs bancaires et financiers."),
    H("Les organes de décision"),
    TB(["Organe", "Composition", "Rôle"], [
      ["**Directoire**", "6 membres : présidente (C. Lagarde), vice-président, 4 autres. Nommés par le Conseil européen", "Met en œuvre la politique monétaire selon les décisions du Conseil des gouverneurs. Se réunit chaque **mardi**, à huis clos, à Francfort"],
      ["**Conseil des gouverneurs**", "6 membres du Directoire + gouverneurs des BCN de la zone euro", "**Définit la politique monétaire et fixe les taux directeurs.** Réunion environ tous les 15 jours. Mise en œuvre **décentralisée** dans les BCN"],
      ["**Conseil général**", "Présidente et vice-président de la BCE + gouverneurs des BCN des 27 pays de l’UE", "Gouverne le SEBC. Les pays hors euro gardent leur politique monétaire nationale"]
    ]),
    H("Le marché monétaire (interbancaire)"),
    P("Marché de **gré à gré** où les banques échangent des liquidités à **court terme**. La banque centrale y apporte ou reprend des liquidités."),
    TB(["Taux", "Définition"], [
      ["**Euribor**", "Taux moyens pratiqués sur le marché interbancaire pour chaque durée, de 1 semaine à 12 mois"],
      ["**€STER**", "Taux de référence **quotidien** (au jour le jour) des dépôts interbancaires de la zone euro"]
    ]),
    H("L’offre de monnaie centrale"),
    P("Elle dépend des **opérations de politique monétaire** et des **facteurs autonomes** : billets en circulation, dépôts des administrations publiques, réserves nettes de change. Plus de billets en circulation **réduit** la monnaie centrale. Plus de réserves de change ou de concours aux administrations publiques l’**accroît**."),
    P("**Démarche de la BC** : prévoir les facteurs autonomes, choisir un taux au jour le jour (le taux directeur), prévoir les réserves excédentaires désirées."),
    TB(["Instrument", "Fonctionnement"], [
      ["**Open market** (principal)", "**Refinancement** : prêts aux banques par **prise en pension de titres** (la BCE achète des titres, puis les revend plus tard). Opérations principales : **hebdomadaires**. Opérations à plus long terme : **mensuelles**, échéance 3 mois.  **Réglage fin** : ponctuel, achat ou vente ferme, petits montants"],
      ["**Facilités permanentes**", "Relation bilatérale, pas d’opération de marché. **Facilité de prêt** : prêt 24 h, titres en garantie, taux > taux de refinancement, **plafond** du taux au jour le jour. **Facilité de dépôt** : dépôt 24 h, taux < taux de refinancement, **plancher** (3e taux directeur)"],
      ["**Non conventionnels** (depuis 2008)", "Taux très bas ou négatifs + **forward guidance** · **TLTRO** (refinancement ciblé à long terme) · **quantitative easing** (achats d’actifs publics et privés)"]
    ]),
    CO("tip", "**Couloir de taux** : facilité de prêt (haut) > taux de refinancement (milieu) > facilité de dépôt (bas). Le taux au jour le jour reste dans ce couloir."),
    H("La demande de monnaie"),
    P("Deux actifs : la **monnaie** (utile pour les transactions, sans rendement) et les **obligations** (rendement, mais inutilisables pour payer)."),
    TB(["Motif", "Logique", "Dépend de"], [
      ["**Transaction**", "payer les échanges", "revenu nominal (+)"],
      ["**Précaution**", "face à l’incertitude", "revenu nominal (+)"],
      ["**Spéculation**", "actif sans risque, attente d’une hausse des taux (baisse du prix des titres)", "taux d’intérêt (−)"]
    ]),
    FM("Demande de monnaie réelle", "M^d/P = L(Y, i)", "Croissante en Y (+), décroissante en i (−)"),
    CO("tip", "**Trappe à liquidités** (Keynes) : à un taux très bas, les agents ne veulent plus d’obligations. La banque centrale ne peut pas faire baisser i sous un plancher : la politique monétaire devient inefficace."),
    H("L’équilibre du marché monétaire"),
    P("L’offre de monnaie `M^s` est **exogène** (fixée par la BC). Le taux d’intérêt d’équilibre i* égalise offre et demande."),
    TB(["Choc", "Effet sur le taux d’équilibre i*"], [
      ["Hausse de l’offre de monnaie", "**baisse** de i*"],
      ["Hausse du revenu Y (demande de monnaie ↑)", "**hausse** de i*"]
    ]),
    H("Crédibilité, taux longs et krach obligataire (oct. 2026)"),
    CMP(
      { title: "Taux courts", items: ["Marché monétaire", "**Contrôlés directement** par la BCE via les taux directeurs (refinancement, dépôt, prêt marginal)"] },
      { title: "Taux longs", items: ["Marché obligataire : Bund allemand, OAT française à 10 ans", "Fixés par l’**offre et la demande** : anticipations d’inflation + prime de risque"] }
    ),
    UL("**Crédibilité** : capacité de la BC à faire croire qu’elle tiendra ses engagements (ramener l’inflation à 2 %). Sans elle, les investisseurs exigent une **prime de risque d’inflation** : les taux longs montent, indépendamment des décisions de court terme.",
       "**Chaîne du krach** : vente massive de titres ⇒ **baisse du prix** des obligations ⇒ **hausse** des taux longs (rendements)."),
    TB(["Chiffre de la fiche du 22 oct. 2026", "Valeur"], [
      ["Taux BCE (deux hausses)", "dépôt **2,50 %** · refinancement **2,65 %**"],
      ["Inflation zone euro (chocs énergétiques)", "autour de **3 %**"],
      ["OAT française à 10 ans", "plus de **5 %**"],
      ["Spread France-Allemagne", "près de **160 points de base**, record depuis 2011"],
      ["Dette souveraine détenue par les banques européennes", "environ **4 300 Md€**"]
    ]),
    CO("trap", "**Boucle infernale** : la chute de valeur des titres souverains dégrade le bilan des banques. Si elles les vendent pour obtenir des liquidités, les pertes latentes deviennent réelles : risque systémique."),
    P("**Dilemme de la BCE** : monter encore ses taux risque une surréaction des marchés et une récession. S’arrêter oblige à prouver que sa crédibilité anti-inflation reste intacte.")
  ],
  keys: [
    ["Traité de Maastricht", "7 février 1992"],
    ["Création de la BCE", "1er janvier 1999"],
    ["Objectif principal BCE", "stabilité des prix · cible 2 % à moyen terme"],
    ["SEBC", "BCE + BCN des 27 États de l’UE"],
    ["Eurosystème", "BCE + BCN de la zone euro"],
    ["Directoire", "6 membres · réunion chaque mardi"],
    ["Conseil des gouverneurs", "Directoire + gouverneurs de la zone euro · fixe les taux directeurs"],
    ["Facilité de prêt", "plafond du taux au jour le jour"],
    ["Facilité de dépôt", "plancher du taux au jour le jour"],
    ["Demande de monnaie", "M^d/P = L(Y, i) · (+, −)"],
    ["Taux BCE oct. 2026", "dépôt 2,50 % · refinancement 2,65 %"],
    ["OAT 10 ans oct. 2026", "plus de 5 % · spread FR-DE ≈ 160 pb"]
  ],
  todo: [
    "Définir une banque centrale et citer ses trois missions",
    "Distinguer BCE, SEBC et Eurosystème",
    "Citer l’objectif de la BCE, la cible d’inflation et le traité qui le fonde",
    "Distinguer Directoire, Conseil des gouverneurs et Conseil général",
    "Expliquer le marché interbancaire, l’Euribor et l’€STER",
    "Citer les trois familles d’instruments (open market, facilités permanentes, non conventionnels)",
    "Expliquer le couloir de taux : facilité de prêt (plafond), facilité de dépôt (plancher)",
    "Citer les trois motifs de demande de monnaie et leur lien avec Y et i",
    "Expliquer la trappe à liquidités",
    "Prédire l’effet d’une hausse de l’offre de monnaie ou du revenu sur i* (avec graphique)",
    "Expliquer pourquoi la BCE ne contrôle pas les taux longs et décrire la chaîne d’un krach obligataire"
  ],
  cards: [
    K("**Banque centrale** : définition ?", "Institution publique au centre des systèmes de paiement : garantit les règlements, contrôle l’expansion de la masse monétaire, préserve la **confiance** dans la monnaie."),
    K("Les **3 missions** d’une banque centrale ?", "1) Contrôler le financement (billets, crédits aux banques, taux). 2) Surveiller les systèmes de paiement. 3) Surveiller la solidité du système bancaire (supervision, réglementation)."),
    K("**BCE** : date de création et objectif ?", "1er janvier 1999. Objectif principal : **stabilité des prix**, cible d’inflation de **2 % à moyen terme**."),
    K("Quel traité fonde la BCE et le SEBC ?", "Le traité de **Maastricht**, signé le **7 février 1992** par les 12 membres de la CEE."),
    K("**SEBC** ?", "La BCE + les banques centrales nationales (BCN) des **27 États membres de l’UE**."),
    K("**Eurosystème** ?", "La BCE + les BCN des pays **de la zone euro** seulement. Six pays de l’UE n’ont pas l’euro (Suède, Danemark, Pologne, Tchéquie, Hongrie, Roumanie)."),
    K("Missions de l’**Eurosystème** ?", "Politique monétaire · change et réserves officielles · bon fonctionnement des paiements · collecte statistique · suivi des secteurs bancaire et financier."),
    K("**Directoire** de la BCE ?", "6 membres (présidente, vice-président, 4 autres), nommés par le Conseil européen. Il **met en œuvre** la politique monétaire. Réunion chaque mardi, à huis clos."),
    K("**Conseil des gouverneurs** ?", "Directoire + gouverneurs des BCN de la zone euro. Il **définit la politique monétaire et fixe les taux directeurs**. Mise en œuvre décentralisée dans les BCN."),
    K("**Conseil général** ?", "Présidente, vice-président et gouverneurs des BCN des 27 pays de l’UE. Il gouverne le SEBC. Les pays hors euro gardent leur politique monétaire."),
    K("**Marché interbancaire** ?", "Marché de gré à gré où les banques s’échangent des liquidités à court terme. La BC y apporte ou reprend des liquidités."),
    K("**Euribor** vs **€STER** ?", "Euribor : taux moyens de 1 semaine à 12 mois. €STER : taux de référence **au jour le jour** de la zone euro."),
    K("**Facteurs autonomes** de la monnaie centrale ?", "Billets en circulation (↑ ⇒ monnaie centrale ↓), dépôts des administrations publiques, réserves nettes de change (↑ ⇒ monnaie centrale ↑)."),
    K("Instruments de la BCE ?", "1) **Open market** (principal). 2) **Facilités permanentes**. 3) **Mesures non conventionnelles** (depuis 2008)."),
    K("**Open market** : types d’opérations ?", "**Refinancement** (principales : hebdomadaires ; plus long terme : mensuelles, 3 mois) et **réglage fin** (ponctuel, petits montants)."),
    K("**Prise en pension** de titres ?", "La BCE achète des titres aux banques puis les leur revend après un délai fixé : c’est un prêt garanti par des titres."),
    K("**Facilité marginale de prêt** ?", "Prêt de monnaie centrale 24 h, garanti par des titres, taux **supérieur** au taux de refinancement. Elle fixe le **plafond** du taux au jour le jour."),
    K("**Facilité marginale de dépôt** ?", "Dépôt de monnaie centrale 24 h, taux **inférieur** au taux de refinancement (3e taux directeur). Elle fixe le **plancher** du taux au jour le jour."),
    K("**Mesures non conventionnelles** ?", "Depuis 2008 : taux très bas ou négatifs + forward guidance, **TLTRO**, **quantitative easing** (achats d’actifs publics et privés)."),
    K("Les **3 motifs** de demande de monnaie ?", "**Transaction** et **précaution** : proportionnelles au revenu nominal. **Spéculation** : décroissante du taux d’intérêt."),
    K("**Fonction de demande de monnaie** ?", "`M^d/P = L(Y, i)` : croissante en Y (+), décroissante en i (−)."),
    K("**Trappe à liquidités** ?", "À taux très bas, les agents ne veulent plus d’obligations : la BC ne peut pas faire baisser i sous un plancher. La politique monétaire devient inefficace."),
    K("Hausse de l’**offre de monnaie** : effet sur i* ?", "**Baisse** du taux d’intérêt d’équilibre."),
    K("Hausse du **revenu** Y : effet sur i* ?", "Hausse de la demande de monnaie (transaction, précaution) ⇒ **hausse** de i*."),
    K("**Taux courts** vs **taux longs** ?", "Courts : contrôlés par la BCE (taux directeurs). Longs (Bund, OAT à 10 ans) : fixés par l’offre et la demande sur le marché obligataire (anticipations d’inflation + prime de risque)."),
    K("**Crédibilité** d’une banque centrale ?", "Capacité à faire croire qu’elle tiendra ses engagements (inflation à 2 %). Sinon, prime de risque d’inflation ⇒ taux longs ↑."),
    K("**Chaîne d’un krach obligataire** ?", "Vente massive de titres ⇒ **prix des obligations ↓** ⇒ **taux d’intérêt long terme ↑** (rendements)."),
    K("**Spread franco-allemand** ?", "Écart entre le taux à 10 ans français et allemand : il mesure la **prime de risque**. Près de 160 points de base en oct. 2026, record depuis 2011."),
    K("**Boucle infernale** États-banques ?", "Les banques européennes détiennent environ 4 300 Md€ de dette souveraine. Si les titres perdent de la valeur, leurs bilans se dégradent : risque systémique.")
  ],
  quiz: [
    Q("L’objectif principal de la BCE est…", ["le plein-emploi", "la stabilité des prix", "la croissance du PIB", "l’équilibre budgétaire des États"], 1, "Traité de Maastricht : stabilité des prix, cible de 2 % à moyen terme. Les autres missions lui sont subordonnées."),
    Q("L’Eurosystème regroupe…", ["la BCE et les BCN des 27 pays de l’UE", "la BCE et les BCN des pays de la zone euro", "uniquement la BCE", "la BCE et le FMI"], 1, "Le SEBC regroupe les 27 BCN ; l’Eurosystème seulement celles des pays ayant l’euro."),
    Q("Quel organe fixe les taux directeurs ?", ["Le Directoire", "Le Conseil général", "Le Conseil des gouverneurs", "Le Conseil européen"], 2, "Le Conseil des gouverneurs définit la politique monétaire. Le Directoire l’exécute."),
    Q("La facilité marginale de prêt fixe…", ["le plancher du taux au jour le jour", "le plafond du taux au jour le jour", "le taux des obligations à 10 ans", "le taux de change"], 1, "Taux supérieur au taux de refinancement : les banques n’emprunteront pas plus cher ailleurs. C’est le plafond."),
    Q("Une hausse de l’offre de monnaie fait, toutes choses égales par ailleurs…", ["monter le taux d’intérêt d’équilibre", "baisser le taux d’intérêt d’équilibre", "monter le revenu uniquement", "ne rien changer"], 1, "Offre ↑ : il faut un taux plus bas pour que les agents acceptent de détenir plus de monnaie."),
    Q("Une hausse du revenu national…", ["baisse le taux d’équilibre", "fait monter le taux d’équilibre", "laisse le taux inchangé", "supprime la demande de monnaie"], 1, "Y ↑ ⇒ demande de monnaie ↑ (transaction, précaution) ⇒ i* ↑."),
    Q("Le motif de spéculation de demande de monnaie dépend…", ["positivement du revenu", "négativement du taux d’intérêt", "positivement du taux d’intérêt", "du niveau des prix uniquement"], 1, "Plus le taux est élevé, moins les agents détiennent de monnaie improductive."),
    Q("Dans la trappe à liquidités…", ["la politique monétaire par baisse des taux est inefficace", "la politique budgétaire est inefficace", "l’inflation s’envole", "la demande de monnaie est nulle"], 0, "Le taux ne peut plus baisser : la monnaie supplémentaire est simplement thésaurisée."),
    Q("Lors d’un krach obligataire…", ["le prix des obligations monte et les taux baissent", "le prix des obligations baisse et les taux montent", "les taux directeurs sont automatiquement baissés", "seuls les taux courts bougent"], 1, "Vente massive ⇒ prix ↓ ⇒ rendement (taux long) ↑."),
    Q("Quel taux est un taux de référence quotidien (au jour le jour) ?", ["L’Euribor 12 mois", "L’€STER", "Le taux de l’OAT à 10 ans", "Le taux de change euro-dollar"], 1, "€STER = Euro Short-Term Rate. L’Euribor couvre des durées de 1 semaine à 12 mois."),
    Q("La BCE contrôle directement…", ["les taux d’intérêt à 10 ans", "les taux courts via ses taux directeurs", "la prime de risque souveraine", "les taux de crédit immobilier"], 1, "Les taux longs se forment sur le marché obligataire : anticipations d’inflation et prime de risque."),
    Q("Les opérations principales de refinancement de l’Eurosystème sont…", ["quotidiennes", "hebdomadaires", "annuelles", "mensuelles à 3 mois"], 1, "Principales : hebdomadaires. Opérations à plus long terme : mensuelles, échéance 3 mois.")
  ],
  exos: []
});

addTheme({
  id: "m4", subject: "macro", num: "Chap. 4", title: "Le modèle IS/LM",
  tag: "Équilibre de court terme · IS décroissante · LM croissante · politiques",
  fiche: [
    CO("warn", "Les diapos du chapitre 4 ne sont pas dans tes fichiers : cette fiche s’appuie sur les **deux TD IS/LM** et la théorie standard du modèle. Envoie-moi les diapos pour la compléter."),
    H("L’idée"),
    CMP(
      { title: "IS : marché des biens", items: [
        "Toutes les combinaisons (Y, i) où **offre = demande de biens**",
        "**Décroissante** : i ↑ ⇒ I ↓ ⇒ demande ↓ ⇒ Y ↓" ] },
      { title: "LM : marché monétaire", items: [
        "Toutes les combinaisons (Y, i) où **offre = demande de monnaie**",
        "**Croissante** : Y ↑ ⇒ demande de transaction ↑ ⇒ il faut i ↑ pour réduire la demande de spéculation" ] }
    ),
    P("L’**équilibre global** est à l’intersection des deux courbes : `(Y*, i*)`."),
    H("Construire IS"),
    FM("Données", "C = cY + C~0~    I = I~0~ − b·i", "b : sensibilité de l’investissement au taux d’intérêt"),
    FM("Équation de IS", "Y = [1/(1 − c)] · (C~0~ + I~0~ − b·i)", "Dans le TD 1 : Y = 3 500 − 25 000·i"),
    TB(["Ce qui change", "Effet sur IS"], [
      ["i varie", "**déplacement le long** de IS"],
      ["C₀, I₀ ou G augmente", "IS se translate **vers la droite** : ΔY = k·ΔA à i donné"],
      ["b augmente (I plus sensible à i)", "IS plus **plate**, pivote autour de son point à i = 0"],
      ["c varie", "k change : position et pente de IS changent"]
    ]),
    H("Construire LM"),
    FM("Demande de monnaie", "M^d = M^T + M^S = κ·Y + (L~0~ − h·i)", "M^T : transaction-précaution · M^S : spéculation · offre M⁰ exogène"),
    FM("Équation de LM", "Y = (M⁰ − L~0~ + h·i) / κ", "Dans le TD 1 : M⁰ = 1 200 ⇒ Y = 800 + 20 000·i"),
    TB(["Ce qui change", "Effet sur LM"], [
      ["M⁰ augmente", "LM se translate **vers la droite** : ΔY = ΔM⁰/κ à i donné (ex. +100 ⇒ +200)"],
      ["κ augmente (M^T = 0,6Y)", "LM plus **raide**"],
      ["Spéculation plus forte (M^S = 1 000 − 10 000i)", "LM se déplace **vers la gauche**"],
      ["h augmente", "LM plus **plate** (cas extrême : trappe à liquidités, LM horizontale)"]
    ]),
    CO("warn", "L’énoncé du TD 1 impose M^S = 800 pour i ≤ 3 %, avec un saut à i = 3 % (500 juste au-dessus). La formule de LM vaut pour i > 3 %. Pour la partie basse, vérifie avec ta correction."),
    H("Équilibre et politiques économiques"),
    P("TD 1 : `800 + 20 000i = 3 500 − 25 000i`, donc **i = 6 %** et **Y = 2 000**."),
    TB(["Politique", "Courbe", "Y", "i"], [
      ["Budgétaire expansionniste (G ↑ ou T ↓)", "IS → droite", "↑", "↑"],
      ["Monétaire expansionniste (M⁰ ↑)", "LM → droite", "↑", "↓"],
      ["Policy mix (les deux)", "IS et LM → droite", "↑↑", "stable"]
    ]),
    CO("tip", "**Effet d’éviction.** La relance budgétaire fait monter i, ce qui freine l’investissement privé : le gain de Y est inférieur à k·ΔG."),
    CO("tip", "**Trappe à liquidités.** LM horizontale : la politique monétaire est inefficace et la politique budgétaire est très efficace (pas d’éviction).")
  ],
  keys: [
    ["IS", "Y = [1/(1 − c)]·(C₀ + I₀ − b·i) · pente négative"],
    ["LM", "Y = (M⁰ − L₀ + h·i)/κ · pente positive"],
    ["G ↑", "IS → droite · Y ↑ · i ↑ (éviction)"],
    ["M⁰ ↑", "LM → droite · Y ↑ · i ↓"],
    ["Équilibre TD 1", "Y = 2 000 · i = 6 %"],
    ["Équilibre TD 2", "Y = 1 970 · i ≈ 5,15 %"],
    ["Équilibre TD 2 après chocs", "Y ≈ 2 509 · i ≈ 5,45 %"]
  ],
  todo: [
    "Écrire l’équation de IS à partir de C et de I(i), puis la tracer",
    "Écrire l’équation de LM à partir de M^T, M^S et M⁰, puis la tracer",
    "Dire ce qui déplace IS et ce qui fait seulement glisser le long de IS",
    "Dire ce qui déplace LM, et l’effet de κ et h sur sa pente",
    "Trouver (Y*, i*) arithmétiquement",
    "Prédire l’effet d’une relance budgétaire ou monétaire sur Y, i et I",
    "Expliquer l’effet d’éviction et la trappe à liquidités",
    "Refaire de tête les TD 1 et 2"
  ],
  cards: [
    K("Courbe **IS** ?", "Ensemble des couples (Y, i) pour lesquels le **marché des biens** est à l’équilibre."),
    K("Pourquoi IS est-elle **décroissante** ?", "i ↑ ⇒ investissement ↓ ⇒ demande globale ↓ ⇒ Y ↓ (via le multiplicateur)."),
    K("Courbe **LM** ?", "Ensemble des couples (Y, i) pour lesquels le **marché monétaire** est à l’équilibre (offre = demande de monnaie)."),
    K("Pourquoi LM est-elle **croissante** ?", "Y ↑ ⇒ demande de transaction ↑ ⇒ il faut un i plus élevé pour réduire la demande de spéculation et rééquilibrer."),
    K("**Équation de IS** (C = cY + C₀, I = I₀ − bi) ?", "`Y = [1/(1 − c)] · (C₀ + I₀ − b·i)`."),
    K("TD 1 : équation de **IS** ?", "`C = 0,8Y + 100` et `I = 600 − 5 000i` ⇒ `Y = 3 500 − 25 000·i`."),
    K("**Équation de LM** (M^T = κY, M^S = L₀ − hi) ?", "`M⁰ = κY + L₀ − h·i` ⇒ `Y = (M⁰ − L₀ + h·i)/κ`."),
    K("TD 1 : équation de **LM** ?", "`M^T = 0,5Y`, `M^S = 800 − 10 000i`, `M⁰ = 1 200` ⇒ `Y = 800 + 20 000·i` (pour i > 3 %)."),
    K("TD 1 : **équilibre global** ?", "`800 + 20 000i = 3 500 − 25 000i` ⇒ **i = 6 %**, **Y = 2 000** (I = 300, C = 1 700)."),
    K("Variation de i seule : que devient IS ?", "On se **déplace le long** de IS. La courbe ne bouge pas."),
    K("Hausse de I₀ de 100 avec c = 0,8 ?", "IS se translate **vers la droite** de `k × 100 = 500`."),
    K("Hausse de la sensibilité b de I à i ?", "IS devient plus **plate** : elle pivote autour de son point d’abscisse à i = 0."),
    K("Hausse de M⁰ (offre de monnaie) ?", "LM se translate **vers la droite** de `ΔM⁰/κ` à i donné."),
    K("M^T passe de 0,5Y à 0,6Y : effet sur LM ?", "LM devient plus **raide** (`Y = 666,7 + 16 667·i`)."),
    K("M^S = 1 000 − 10 000i au lieu de 800 − 10 000i ?", "La demande de monnaie augmente de 200 : LM se déplace **vers la gauche** (`Y = 400 + 20 000·i`)."),
    K("Relance **budgétaire** : effets ?", "IS → droite : Y ↑ et i ↑."),
    K("Relance **monétaire** : effets ?", "LM → droite : Y ↑ et i ↓."),
    K("**Effet d’éviction** ?", "La relance budgétaire fait monter i, ce qui réduit l’investissement privé et limite la hausse de Y."),
    K("**Trappe à liquidités** dans IS/LM ?", "LM horizontale : la politique monétaire est inefficace, la politique budgétaire très efficace.")
  ],
  quiz: [
    Q("Pourquoi la courbe IS est-elle décroissante ?", ["Un taux élevé réduit l’investissement et donc la demande", "Un taux élevé augmente la consommation", "Un taux élevé augmente l’offre de monnaie", "Parce que la monnaie est neutre"], 0, "i ↑ ⇒ I ↓ ⇒ Z ↓ ⇒ Y ↓."),
    Q("Une hausse des dépenses publiques déplace…", ["IS vers la droite", "IS vers la gauche", "LM vers la droite", "LM vers la gauche"], 0, "G fait partie des dépenses autonomes : IS se translate vers la droite."),
    Q("Une hausse de l’offre de monnaie M⁰ conduit à…", ["Y ↑ et i ↓", "Y ↑ et i ↑", "Y ↓ et i ↓", "Y inchangé et i ↑"], 0, "LM se déplace vers la droite : le taux baisse et le revenu augmente."),
    Q("C = 0,8Y + 100 et I = 600 − 5 000i. À i = 5 %, le revenu sur IS vaut…", ["2 000", "2 250", "2 500", "1 750"], 1, "Y = 3 500 − 25 000 × 0,05 = 2 250."),
    Q("LM : Y = 800 + 20 000i. Pour Y = 2 400, le taux vaut…", ["6 %", "7 %", "8 %", "10 %"], 2, "i = (2 400 − 800)/20 000 = 0,08."),
    Q("Avec IS : Y = 3 500 − 25 000i et LM : Y = 800 + 20 000i, l’équilibre est…", ["Y = 2 000 ; i = 6 %", "Y = 2 250 ; i = 5 %", "Y = 1 400 ; i = 3 %", "Y = 2 400 ; i = 8 %"], 0, "2 700 = 45 000i ⇒ i = 6 % ⇒ Y = 2 000."),
    Q("Dans la trappe à liquidités…", ["la politique monétaire est inefficace", "la politique budgétaire est inefficace", "IS est verticale", "LM est verticale"], 0, "LM est horizontale : augmenter la monnaie ne fait plus baisser le taux."),
    Q("L’effet d’éviction signifie que…", ["la hausse de i réduit l’investissement privé", "l’État évince les banques", "la monnaie chasse les titres", "la baisse de G réduit la consommation"], 0, "Relance budgétaire ⇒ i ↑ ⇒ I privé ↓ : le gain de Y est plus faible que k·ΔG."),
    Q("Si M^T passe de 0,5Y à 0,6Y, la courbe LM…", ["devient plus raide", "devient plus plate", "ne change pas", "devient horizontale"], 0, "Pente κ/h en (Y, i) : κ plus grand ⇒ LM plus raide."),
    Q("I = 700 − 5 000i au lieu de 600 − 5 000i, avec c = 0,8. À i donné, Y varie de…", ["+100", "+250", "+500", "+1 000"], 2, "ΔY = k × ΔI₀ = 5 × 100 = 500 : translation vers la droite."),
    Q("Un policy mix avec relance budgétaire et monétaire permet…", ["Y ↑↑ sans forte hausse de i", "Y ↓ et i ↑", "i ↑↑ sans effet sur Y", "d’annuler tout effet"], 0, "L’expansion monétaire compense la hausse de i causée par la relance budgétaire.")
  ],
  exos: [
    X("TD IS/LM n°1 : économie fermée", "`C = 0,8Y + 100` · `I = 600 − 5 000i` · `M^T = 0,5Y` · `M^S = 800 − 10 000i` (pour i > 3 %) · `M⁰ = 1 200`. Hypothèse « toutes choses égales par ailleurs » : chaque variation est traitée à partir de la situation initiale.", [
      ["I-1. Équations du marché des biens", "`Y = C + I`, avec `C = 0,8Y + 100` et `I = 600 − 5 000i`."],
      ["I-2. Construire IS", "`Y = 0,8Y + 100 + 600 − 5 000i ⇒ 0,2Y = 700 − 5 000i ⇒` **Y = 3 500 − 25 000·i**.\n\nCourbe décroissante : Y = 3 500 quand i = 0, et i = 14 % quand Y = 0."],
      ["I-3. i passe de 5 % à 7,5 %", "`I` passe de 350 à 225 et `Y` de 2 250 à 1 625 (`ΔY = 5 × (−125) = −625`). On se déplace **le long** de IS."],
      ["I-4. I = 700 − 5 000i", "`Y = 5 × (800 − 5 000i) = 4 000 − 25 000i`. IS se **translate vers la droite** de 500 (`k × 100`). À i = 5 % : Y passe de 2 250 à 2 750."],
      ["I-5. I = 600 − 6 000i, puis 600 − 4 000i", "`b = 6 000` : `Y = 3 500 − 30 000i`, IS plus **plate** (à 5 % : 2 000). `b = 4 000` : `Y = 3 500 − 20 000i`, IS plus **raide** (à 5 % : 2 500).\n\nC’est une **rotation** autour du point (Y = 3 500, i = 0). Effets opposés et de même ampleur à i = 5 % (−250 / +250), mais l’écart croît avec i."],
      ["I-6. c = 0,75", "`k = 4` : `Y = 4 × (700 − 5 000i) = 2 800 − 20 000i`. IS est **modifiée** (position et pente) : à 5 %, Y = 1 800."],
      ["I-7. Variation de C₀", "IS se **translate** parallèlement : `ΔY = 5 × ΔC₀` à i donné (ex. ΔC₀ = +20 ⇒ ΔY = +100)."],
      ["II-1. Demande de monnaie", "`M^d = M^T + M^S = 0,5Y + 800 − 10 000i` (pour i > 3 %). Croissante en Y, décroissante en i."],
      ["II-2. Graphique à Y = 2 000", "`M^T = 1 000`, donc `M^d = 1 800 − 10 000i` : droite décroissante en i. L’offre `M⁰ = 1 200` est verticale. Intersection : **i = 6 %**."],
      ["II-3. M^T = 0,6Y", "À Y = 2 000, `M^T = 1 200` et `M^d = 2 000 − 10 000i`. La courbe se décale vers la droite : à 6 %, la demande (1 400) dépasse l’offre (1 200). L’équilibre passe à **i = 8 %**."],
      ["II-4. M^S = 1 000 − 10 000i", "La demande de monnaie augmente de 200 à chaque taux : à Y = 2 000, `M^d = 2 000 − 10 000i` et l’équilibre passe à **i = 8 %** (+2 points)."],
      ["II-5. Construire LM", "`1 200 = 0,5Y + 800 − 10 000i ⇒` **Y = 800 + 20 000·i** (pour i > 3 %, donc Y > 1 400). Courbe croissante.\n\nL’énoncé change de régime à i ≤ 3 % (M^S = 800) : vérifie la partie basse avec ta correction."],
      ["II-6. Y = 2 400", "`i = (2 400 − 800)/20 000 =` **8 %**. À ce taux, la demande de spéculation est nulle : toute la monnaie sert aux transactions."],
      ["II-7. M^T = 0,4Y", "`1 200 = 0,4Y + 800 − 10 000i ⇒ Y = 1 000 + 25 000i`. LM devient plus **plate**, déplacée vers la droite."],
      ["II-8. M⁰ = 1 300", "`1 300 = 0,5Y + 800 − 10 000i ⇒ Y = 1 000 + 20 000i`. **Translation vers la droite** de 200 (`ΔM⁰/0,5`)."],
      ["III. Équilibre global", "`800 + 20 000i = 3 500 − 25 000i ⇒` **i = 6 %** et **Y = 2 000**.\n\nVérifications : `I = 600 − 300 = 300`, `C = 1 700`, `C + I = 2 000`. Monnaie : `M^T = 1 000`, `M^S = 200`, total 1 200 = M⁰."]
    ]),
    X("TD IS/LM n°2 : IS/LM en autarcie", "`C = 0,8Y + 120` · `I = 480 − 4 000i` · `M^T = 0,5Y` · `M^S = 800 − 10 000i` (pour 2 % ≤ i < 8 %) · `M⁰ = 1 270`.", [
      ["I-a. Équation de IS₁", "`k = 5` et `Y = 5 × (120 + 480 − 4 000i) =` **3 000 − 20 000·i**."],
      ["I-b. Équation de LM₁", "`1 270 = 0,5Y + 800 − 10 000i ⇒ 0,5Y = 470 + 10 000i ⇒` **Y = 940 + 20 000·i**."],
      ["I-c. Équilibre global", "`3 000 − 20 000i = 940 + 20 000i ⇒ 40 000i = 2 060 ⇒` **i = 5,15 %** et **Y = 1 970**.\n\nVérification : `I = 480 − 206 = 274`, `C = 1 696`, `C + I = 1 970`. i est bien dans [2 % ; 8 %[."],
      ["II-a. Effets des chocs, un par un", "**I₀ +25 %** (480 → 600) : `IS₂ : Y = 3 600 − 20 000i`. Avec LM₁ : **i = 6,65 %, Y = 2 270** (ΔY = +300).\n\n**M⁰ +130** (→ 1 400) : `LM : Y = 1 200 + 20 000i`. Avec IS₁ : **i = 4,5 %, Y = 2 100** (ΔY = +130).\n\n**M^S = 800 − 12 000i** (spéculation plus sensible, LM plus plate) : `LM : Y = 940 + 24 000i`. Avec IS₁ : **i ≈ 4,68 %, Y ≈ 2 064** (ΔY ≈ +94)."],
      ["II-b. Effets combinés", "On réécrit **toutes** les équations : `IS₂ : Y = 3 600 − 20 000i` et `LM₃ : 1 400 = 0,5Y + 800 − 12 000i ⇒ Y = 1 200 + 24 000i`.\n\n`3 600 − 20 000i = 1 200 + 24 000i ⇒ 44 000i = 2 400 ⇒` **i ≈ 5,45 %** et **Y ≈ 2 509**."],
      ["II-c. Représentation graphique", "IS se déplace vers la droite (I₀ ↑), LM aussi (M⁰ ↑) et elle s’aplatit (h ↑). Le nouvel équilibre est en haut à droite de l’ancien : Y beaucoup plus haut, i légèrement plus haut."],
      ["II-d. Comparaison avec l’équilibre initial", "Y passe de **1 970 à 2 509** (+27 %) et i de **5,15 % à 5,45 %** (+0,3 point).\n\nInvestissement : `I = 600 − 4 000 × 0,0545 ≈ 382` contre 274. La hausse de i exerce un **effet d’éviction** partiel, mais elle est compensée par la relance monétaire : le taux monte peu.\n\nLes effets ne s’additionnent pas : 300 + 130 + 94 = 524 contre +539 au total (interactions entre les chocs)."]
    ])
  ]
});
