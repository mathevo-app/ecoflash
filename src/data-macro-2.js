/* ============ MACRO 1 — Chapitres 3 et 4 ============ */

addTheme({
  id: "m3", subject: "macro", num: "Chap. 3", title: "Banque centrale et création monétaire",
  tag: "BCE et Eurosystème, taux directeurs, demande de monnaie, krach obligataire",
  ess: {
    une: "La banque centrale est la banque des banques. Elle fixe le prix de l’argent **à très court terme** ; pour le reste, tout dépend de la confiance qu’on lui fait.",
    pts: [
      "**BCE** : un objectif, la **stabilité des prix** (inflation de 2 % à moyen terme). C’est le **Conseil des gouverneurs** qui décide des taux.",
      "**Trois taux forment un couloir** : dépôt 2,50 %, refinancement 2,65 %, prêt marginal 2,90 % (depuis le 16 septembre 2026).",
      "**On garde de la monnaie** pour payer, par précaution ou pour spéculer. La demande monte avec le revenu et baisse avec le taux d’intérêt.",
      "**La BCE tient les taux courts, pas les taux longs.** Si les investisseurs vendent leurs obligations, leur prix baisse et les taux longs montent."
    ]
  },
  fiche: [
    H("À quoi sert une banque centrale ?", "Elle garantit que l’argent circule, qu’il garde sa valeur et que les banques tiennent debout."),
    DEF("Banque centrale", "Institution publique au **centre des systèmes de paiement** : elle garantit les règlements, contrôle l’expansion de la masse monétaire et préserve la **confiance** dans la monnaie.", "tu n’y as pas de compte. Ses clients sont les banques et l’État."),
    TB(["Mission", "Concrètement"], [
      ["**Contrôler le financement de l’économie**", "émettre les billets, prêter aux banques, régler la masse monétaire et les taux (pour la croissance, l’inflation, le chômage, le change, la balance des paiements)"],
      ["**Surveiller les systèmes de paiement**", "vérifier que les chèques et les virements entre banques se compensent bien"],
      ["**Surveiller la solidité des banques**", "supervision et réglementation"]
    ]),

    H("BCE, SEBC, Eurosystème", "Toute l’UE est dans le SEBC. Seuls les pays qui ont l’euro sont dans l’Eurosystème."),
    FIG("sebc"),
    TB(["Sigle", "Qui est dedans", "À retenir"], [
      ["**BCE**", "l’institution centrale, à Francfort", "conduit la politique monétaire unique"],
      ["**SEBC**", "BCE + banques centrales nationales des **27** pays de l’UE", "existe parce que 6 pays n’ont pas l’euro"],
      ["**Eurosystème**", "BCE + banques centrales de la **zone euro**", "met en œuvre la politique monétaire"]
    ]),
    TL([
      { d: "7 février 1992", h: "Traité de Maastricht", p: "Signé par les 12 membres de la CEE. C’est la base juridique de la BCE et du SEBC." },
      { d: "1er janvier 1999", h: "Naissance de la BCE", p: "Première institution fédérale européenne : pour la première fois, plusieurs pays confient leur politique monétaire à une même banque centrale." }
    ]),
    DEF("Objectif de la BCE", "**Maintenir la stabilité des prix.** Le traité fixe l’objectif, et c’est la BCE qui l’a chiffré : une inflation de **2 % à moyen terme**. Ses autres missions (soutenir les politiques économiques de l’Union) passent après.", "si l’inflation et l’emploi tirent dans des sens opposés, la BCE choisit l’inflation."),
    UL("**Missions de l’Eurosystème** : définir et appliquer la politique monétaire, gérer les réserves de change et les opérations de change, faire fonctionner les paiements, produire des statistiques, suivre les banques et la finance.",
       "**Les 6 pays de l’UE sans l’euro** : Suède, Danemark, Pologne, République tchèque, Hongrie, Roumanie."),
    SRC("**Combien de gouverneurs ?** La fiche de TD parle de 20 gouverneurs (26 membres) et de 7 pays hors euro. Les diapos disent **21 gouverneurs** (27 membres) et **6 pays** : c’est la situation de 2026, depuis l’entrée de la Bulgarie. Retiens les chiffres des diapos."),

    H("Qui décide ?", "Le Conseil des gouverneurs décide, le Directoire exécute, le Conseil général réunit toute l’UE."),
    TB(["Organe", "Composition", "Rôle"], [
      ["**Conseil des gouverneurs**", "les 6 membres du Directoire + les 21 gouverneurs de la zone euro", "**définit la politique monétaire et fixe les taux directeurs**. Se réunit tous les 15 jours"],
      ["**Directoire**", "6 membres : la présidente (Christine Lagarde), le vice-président (Boris Vujčić) et 4 autres, nommés par le Conseil européen", "**met en œuvre** ces décisions en donnant ses instructions aux banques centrales nationales. Se réunit chaque **mardi**, à huis clos"],
      ["**Conseil général**", "présidente, vice-président et gouverneurs des **27** pays de l’UE", "gouverne le SEBC. Les pays sans l’euro y participent, mais gardent leur propre politique monétaire"]
    ]),
    CO("trap", "Le **Directoire** a l’air du chef, mais il *exécute*. Celui qui *décide* des taux est le **Conseil des gouverneurs**. Et ne le confonds pas avec le **Conseil européen** (chefs d’État), qui nomme le Directoire."),
    CO("tip", "La mise en œuvre est **décentralisée** : chaque banque centrale nationale applique la politique dans son pays. Le président du Conseil de l’UE peut assister aux réunions, **sans droit de vote**."),

    H("Le marché interbancaire", "Chaque jour, des banques ont trop d’argent et d’autres pas assez : elles se prêtent entre elles, pour très peu de temps."),
    P("C’est un marché de **gré à gré** : les banques traitent directement entre elles, sans passer par une Bourse. La banque centrale y apporte ou y reprend des liquidités."),
    TB(["Taux", "Ce que c’est", "Exemple"], [
      ["**€STER**", "taux de référence **au jour le jour** (prêt d’un jour) de la zone euro", ""],
      ["**Euribor**", "taux moyens des prêts entre banques, pour chaque durée de **1 semaine à 12 mois**", "le 25 septembre 2026 : 2,39 % à 1 semaine, 3,38 % à 12 mois"]
    ]),

    H("Comment la BCE fournit la monnaie", "Elle prête aux banques chaque semaine, et coince le taux du marché entre un plancher et un plafond."),
    DEF("Monnaie centrale", "La monnaie émise par la banque centrale. Dans ce chapitre, c’est surtout l’argent que les banques ont sur leur compte chez elle.", "c’est l’argent que les banques utilisent entre elles. Sans lui, elles ne peuvent ni se payer ni fournir des billets."),
    P("La quantité de monnaie centrale dépend des **opérations** de la banque centrale et de **facteurs autonomes**, qu’elle ne contrôle pas :"),
    TB(["Facteur autonome", "S’il augmente, la monnaie centrale…"], [
      ["Billets en circulation", "**diminue** : quand les clients retirent des billets, les comptes des banques se vident"],
      ["Dépôts des administrations publiques", "**diminue** : l’argent quitte les banques pour le compte de l’État"],
      ["Réserves nettes de change", "**augmente**, comme les concours aux administrations publiques"]
    ]),
    CH("Ce que fait la BCE avant d’agir", [["Elle prévoit les facteurs autonomes", "", "c"], ["Elle choisit le taux au jour le jour qu’elle vise", "c’est le taux directeur"], ["Elle estime les réserves dont les banques ont besoin", "", "v"]]),
    TB(["Instrument", "Comment ça marche"], [
      ["**1. Open market** (le principal)", "**Refinancement** : prêts aux banques contre des titres. Opérations *principales* chaque **semaine**, opérations *à plus long terme* chaque **mois** (échéance 3 mois). **Réglage fin** : achats ou ventes ponctuels, petits montants, pour corriger les erreurs de prévision"],
      ["**2. Facilités permanentes**", "guichet ouvert à chaque banque, pour 24 h. **Prêt** : plus cher que le refinancement, contre des titres. **Dépôt** : rémunéré moins que le refinancement"],
      ["**3. Mesures non conventionnelles** (depuis 2008)", "taux très bas ou négatifs avec **forward guidance**, prêts longs ciblés (**TLTRO**), achats massifs d’actifs (**quantitative easing**)"]
    ]),
    EX("la prise en pension", "Une banque a besoin de 100 millions pour quelques jours. Elle cède pour 100 millions de titres à la BCE et s’engage à les racheter un peu plus cher à la fin. C’est un prêt, avec les titres en garantie."),
    FIG("couloir"),
    CO("trap", "**Prêt = plafond, dépôt = plancher.** Pour t’en souvenir, mets-toi à la place d’une banque : jamais elle n’empruntera à une autre plus cher que ce que la BCE lui propose, jamais elle ne prêtera pour moins que ce que la BCE lui verse."),
    SRC("**Durée des opérations principales.** Tes diapos disent « 2 semaines ». Depuis mars 2004, elle est en réalité d’**une semaine**. À l’examen, la périodicité **hebdomadaire** est sûre ; pour la durée, demande au prof."),

    H("La demande de monnaie", "On garde de l’argent liquide pour payer, par prudence, ou en attendant de meilleurs placements."),
    P("Le modèle ne connaît que deux façons de garder sa richesse : la **monnaie** (elle sert à payer mais ne rapporte rien) et les **obligations** (elles rapportent, mais on ne paie pas son pain avec)."),
    TB(["Motif", "Pourquoi garder de la monnaie", "Dépend de"], [
      ["**Transaction**", "payer ses achats", "du revenu (plus on gagne, plus on dépense)"],
      ["**Précaution**", "faire face à l’imprévu", "du revenu"],
      ["**Spéculation**", "attendre que les taux montent avant d’acheter des obligations", "du taux d’intérêt, en sens **inverse**"]
    ]),
    FM("Demande de monnaie réelle", "M^d/P = L(Y, i)", "Croissante en Y (+), décroissante en i (−).", [["M^d/P", "encaisses réelles : la monnaie voulue, corrigée des prix"], ["Y", "revenu"], ["i", "taux d’intérêt des obligations"]]),
    FIG("bascule"),
    CH("Pourquoi un taux bas pousse à garder sa monnaie", [
      ["Le taux est très bas", "", "c"],
      ["Il ne peut que remonter"],
      ["Le prix des obligations va donc baisser"],
      ["Mieux vaut attendre", "et garder sa monnaie", "v"]
    ]),
    DEF("Trappe à liquidités", "À un taux très bas, les agents ne veulent plus d’obligations. La banque centrale ne peut plus faire baisser le taux sous un **plancher** : la politique monétaire devient **inefficace** (Keynes).", "on a beau verser de l’eau, le verre est déjà plein. Toute monnaie en plus dort sur les comptes."),

    H("D’où vient le taux d’intérêt", "Le taux est le prix qui met d’accord la monnaie disponible et la monnaie voulue."),
    P("L’offre de monnaie `M^s` est **exogène** : la banque centrale la fixe. Le taux d’équilibre i* est celui pour lequel les gens veulent garder exactement cette quantité."),
    FIG("monnaie"),
    FIG("monnaie2"),
    TB(["Ce qui change", "Ce qui se passe", "Taux i*"], [
      ["La banque centrale ajoute de la monnaie", "il faut un taux plus bas pour que les gens acceptent de la garder", "**baisse**"],
      ["Le revenu augmente", "on a besoin de plus de monnaie pour payer, mais il n’y en a pas plus", "**monte**"]
    ]),
    CO("tip", "**Monnaie et titres sont les deux faces d’une même décision.** Offrir plus de monnaie, c’est demander des titres ; vouloir plus de titres, c’est donner de la monnaie. Quand le marché de la monnaie est équilibré, celui des titres l’est aussi."),

    H("Crédibilité et krach obligataire (octobre 2026)", "La BCE tient les taux courts. Les taux longs, eux, dépendent de ce que les marchés croient."),
    CMP(
      { title: "Taux courts", items: ["Marché **monétaire**", "**Contrôlés** par la BCE avec ses taux directeurs"] },
      { title: "Taux longs (10 ans)", items: ["Marché **obligataire** : OAT française, Bund allemand", "Fixés par l’**offre et la demande** : inflation attendue + prime de risque"] }
    ),
    DEF("Crédibilité", "Capacité de la banque centrale à faire croire qu’elle tiendra ses engagements (ramener l’inflation à 2 %).", "si on la croit, elle a déjà fait la moitié du travail. Si on ne la croit pas, les prêteurs exigent un taux plus élevé pour se protéger : la **prime de risque d’inflation**."),
    DEF("Incohérence temporelle", "Risque qu’une autorité annonce une politique aujourd’hui, puis ait intérêt à faire autre chose demain. (Ta fiche de TD cite la notion sans la définir : ceci est la définition habituelle.)", "« promis, je lutterai contre l’inflation »… mais une petite relance avant les élections serait si pratique. Les marchés le savent et se méfient."),
    CH("La chaîne d’un krach obligataire", [
      ["Les marchés doutent", "déficit français, instabilité politique, inflation", "c"],
      ["Ils vendent massivement leurs obligations"],
      ["Le prix des obligations baisse", "", "r"],
      ["Les taux longs montent", "pour les nouveaux emprunts aussi", "r"],
      ["Tout le monde emprunte plus cher", "État, entreprises, ménages", "r"]
    ]),
    TB(["Les chiffres de tes fiches (octobre 2026)", "Valeur"], [
      ["Inflation dans la zone euro", "environ **3 %**, à cause de l’énergie"],
      ["Taux de la BCE, après deux hausses", "dépôt **2,50 %**, refinancement **2,65 %**"],
      ["Taux français à 10 ans (OAT)", "plus de **5 %**"],
      ["Écart avec l’Allemagne (spread)", "près de **160 points de base**, soit 1,6 point, record depuis 2011"],
      ["Dettes d’État détenues par les banques européennes", "près de **4 300 milliards d’euros**"]
    ]),
    CO("trap", "**La boucle infernale.** Les banques possèdent beaucoup de dette d’État. Si ces titres perdent de la valeur, les banques sont fragilisées ; si elles doivent les vendre, les pertes deviennent réelles et les prix baissent encore. C’est un risque **systémique** : il peut entraîner tout le système."),
    P("**Le dilemme de Christine Lagarde.** Monter encore les taux risque de provoquer une récession. S’arrêter oblige à prouver que la BCE reste crédible contre l’inflation, alors que la hausse des taux longs freine déjà l’économie à sa place."),
    SRC("La fiche « krach obligataire » écrit qu’un krach « *ne* se traduit *pas* » par une envolée des taux. Tout le reste de la fiche dit le contraire : il y a sûrement un « ne… pas » en trop.")
  ],
  keys: [
    ["Traité de Maastricht", "7 février 1992"],
    ["Création de la BCE", "1er janvier 1999"],
    ["Objectif principal de la BCE", "stabilité des prix · 2 % à moyen terme"],
    ["SEBC", "BCE + banques centrales des 27 pays de l’UE"],
    ["Eurosystème", "BCE + banques centrales des 21 pays de l’euro"],
    ["Conseil des gouverneurs", "Directoire (6) + 21 gouverneurs · **fixe les taux**"],
    ["Directoire", "6 membres · chaque mardi · **exécute**"],
    ["Facilité de prêt", "plafond · 2,90 %"],
    ["Refinancement", "hebdomadaire · 2,65 %"],
    ["Facilité de dépôt", "plancher · 2,50 %"],
    ["Demande de monnaie", "`M^d/P = L(Y, i)` · + avec Y, − avec i"],
    ["Krach obligataire", "ventes → prix ↓ → taux longs ↑"],
    ["OAT 10 ans, octobre 2026", "plus de 5 % · spread France-Allemagne : 160 points de base"]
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
    "Expliquer pourquoi la BCE ne contrôle pas les taux longs et décrire la chaîne d’un krach obligataire",
    "Donner les trois taux directeurs et les placer dans le couloir",
    "Expliquer avec un exemple chiffré pourquoi le prix d’une obligation et son taux varient en sens inverse"
  ],
  cards: [
    K("**Banque centrale** : définition ?", "Institution publique au centre des systèmes de paiement : garantit les règlements, contrôle l’expansion de la masse monétaire, préserve la **confiance** dans la monnaie."),
    K("Les **3 missions** d’une banque centrale ?", "1) Contrôler le financement (billets, crédits aux banques, taux). 2) Surveiller les systèmes de paiement. 3) Surveiller la solidité du système bancaire (supervision, réglementation)."),
    K("**BCE** : date de création et objectif ?", "1er janvier 1999. Objectif principal : **stabilité des prix**, cible d’inflation de **2 % à moyen terme**."),
    K("Quel traité fonde la BCE et le SEBC ?", "Le traité de **Maastricht**, signé le **7 février 1992** par les 12 membres de la CEE."),
    K("**SEBC** ?", "Système européen de banques centrales : la BCE + les banques centrales des **27** pays de l’UE (avec ou sans l’euro)."),
    K("**Eurosystème** ?", "La BCE + les banques centrales des pays **qui ont l’euro** (21). Six pays de l’UE ne l’ont pas : Suède, Danemark, Pologne, République tchèque, Hongrie, Roumanie."),
    K("Missions de l’**Eurosystème** ?", "Politique monétaire · change et réserves officielles · bon fonctionnement des paiements · collecte statistique · suivi des secteurs bancaire et financier."),
    K("**Directoire** de la BCE ?", "6 membres (présidente, vice-président, 4 autres), nommés par le Conseil européen. Il **met en œuvre** la politique monétaire. Réunion chaque mardi, à huis clos."),
    K("**Conseil des gouverneurs** ?", "Directoire (6) + gouverneurs de la zone euro (21). Il **définit la politique monétaire et fixe les taux directeurs**, tous les 15 jours. La mise en œuvre est décentralisée dans les pays."),
    K("**Conseil général** ?", "Présidente, vice-président et gouverneurs des BCN des 27 pays de l’UE. Il gouverne le SEBC. Les pays hors euro gardent leur politique monétaire."),
    K("**Marché interbancaire** ?", "Marché de gré à gré où les banques s’échangent des liquidités à court terme. La BC y apporte ou reprend des liquidités."),
    K("**Euribor** ou **€STER** : quelle différence ?", "€STER : prêts **d’un jour** entre banques de la zone euro. Euribor : prêts de **1 semaine à 12 mois**.", "**Euribor** vs **€STER** ?"),
    K("**Facteurs autonomes** de la monnaie centrale ?", "Ce que la banque centrale ne contrôle pas : billets en circulation (s’ils ↑, la monnaie centrale ↓), dépôts des administrations publiques, réserves nettes de change (si elles ↑, la monnaie centrale ↑)."),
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
    K("**Taux courts** ou **taux longs** : qui les fixe ?", "Courts : la BCE, avec ses taux directeurs. Longs (OAT, Bund à 10 ans) : l’offre et la demande d’obligations, selon l’inflation attendue et la prime de risque.", "**Taux courts** vs **taux longs** ?"),
    K("**Crédibilité** d’une banque centrale ?", "Capacité à faire croire qu’elle tiendra ses engagements (inflation à 2 %). Sinon, prime de risque d’inflation ⇒ taux longs ↑."),
    K("**Chaîne d’un krach obligataire** ?", "Vente massive de titres ⇒ **prix des obligations ↓** ⇒ **taux d’intérêt long terme ↑** (rendements)."),
    K("**Spread franco-allemand** ?", "Écart entre les taux à 10 ans français et allemand : il mesure la **prime de risque**. Près de 160 points de base (1,6 point) en octobre 2026, record depuis 2011."),
    K("**Boucle infernale** États-banques ?", "Les banques européennes détiennent environ 4 300 Md€ de dette souveraine. Si les titres perdent de la valeur, leurs bilans se dégradent : risque systémique."),
    K("Les **trois taux directeurs** de la BCE (depuis le 16 septembre 2026) ?", "Dépôt **2,50 %** (plancher), refinancement **2,65 %**, prêt marginal **2,90 %** (plafond)."),
    K("Pourquoi le **prix** d’une obligation et son **taux** varient-ils en sens inverse ?", "Elle verse toujours la même somme. 3 € par an sur un titre payé 100 €, c’est 3 %. Si son prix tombe à 90 €, les mêmes 3 € font 3,33 %."),
    K("Lien entre le marché de la **monnaie** et celui des **titres** ?", "Ils sont indissociables : offrir plus de monnaie, c’est demander des titres. Si l’un est équilibré, l’autre aussi."),
    K("**Incohérence temporelle** ?", "Annoncer une politique, puis avoir intérêt à faire autre chose plus tard. Les marchés s’en méfient : la banque centrale perd en crédibilité.")
  ],
  quiz: [
    Q("L’objectif principal de la BCE est…", ["le plein-emploi", "la stabilité des prix", "la croissance du PIB", "l’équilibre budgétaire des États"], 1,
      "Le traité de Maastricht donne la priorité à la stabilité des prix ; la BCE l’a traduite par une inflation de 2 % à moyen terme.",
      "La BCE doit aussi soutenir l’économie, mais « sans préjudice » de la stabilité des prix : c’est un objectif secondaire. La banque centrale américaine, elle, vise les deux."),
    Q("L’Eurosystème regroupe…", ["la BCE et les BCN des 27 pays de l’UE", "la BCE et les BCN des pays de la zone euro", "uniquement la BCE", "la BCE et le FMI"], 1,
      "Eurosystème = BCE + banques centrales des pays qui ont l’euro.",
      "Avec les 27 pays de l’UE, c’est le **SEBC**. Repère : Eurosystème, euro."),
    Q("Quel organe fixe les taux directeurs ?", ["Le Directoire", "Le Conseil général", "Le Conseil des gouverneurs", "Le Conseil européen"], 2,
      "Le Conseil des gouverneurs définit la politique monétaire et fixe les taux directeurs.",
      "Le Directoire exécute, le Conseil général réunit aussi les pays sans l’euro. Et le Conseil *européen* (chefs d’État) nomme le Directoire mais ne touche pas aux taux."),
    Q("La facilité marginale de prêt fixe…", ["le plancher du taux au jour le jour", "le plafond du taux au jour le jour", "le taux des obligations à 10 ans", "le taux de change"], 1,
      "La BCE prête à ce taux à toute banque qui a des titres en garantie. Aucune banque n’acceptera donc de payer plus cher à une autre : c’est le plafond.",
      "Le plancher est la facilité de **dépôt**. Mets-toi à la place de l’emprunteur pour le plafond, du prêteur pour le plancher."),
    Q("Une hausse de l’offre de monnaie fait, toutes choses égales par ailleurs…", ["monter le taux d’intérêt d’équilibre", "baisser le taux d’intérêt d’équilibre", "monter le revenu uniquement", "ne rien changer"], 1,
      "Il y a plus de monnaie que ce que les gens veulent garder. Le taux baisse jusqu’à ce qu’ils acceptent de la conserver.",
      "« Monter » confond avec la hausse de la *demande* de monnaie. Plus d’offre d’un bien fait baisser son prix ; ici le prix, c’est le taux."),
    Q("Une hausse du revenu national…", ["baisse le taux d’équilibre", "fait monter le taux d’équilibre", "laisse le taux inchangé", "supprime la demande de monnaie"], 1,
      "Quand on gagne plus, on dépense plus, donc on a besoin de plus de monnaie pour payer. L’offre n’a pas bougé : le taux monte.",
      "Ne confonds pas avec la hausse de l’*offre* de monnaie, qui fait baisser le taux."),
    Q("Le motif de spéculation de demande de monnaie dépend…", ["positivement du revenu", "négativement du taux d’intérêt", "positivement du taux d’intérêt", "du niveau des prix uniquement"], 1,
      "Quand le taux est élevé, garder de la monnaie qui ne rapporte rien coûte cher : on préfère les obligations. Quand il est bas, on attend.",
      "Le lien *positif* avec le revenu concerne les motifs de transaction et de précaution, pas la spéculation."),
    Q("Dans la trappe à liquidités…", ["la politique monétaire par baisse des taux est inefficace", "la politique budgétaire est inefficace", "l’inflation s’envole", "la demande de monnaie est nulle"], 0,
      "Le taux est au plancher : la monnaie ajoutée est simplement gardée, le taux ne baisse plus, l’investissement ne repart pas.",
      "La politique budgétaire, au contraire, y est très efficace : elle relance sans faire monter le taux."),
    Q("Lors d’un krach obligataire…", ["le prix des obligations monte et les taux baissent", "le prix des obligations baisse et les taux montent", "les taux directeurs sont automatiquement baissés", "seuls les taux courts bougent"], 1,
      "Tout le monde vend, donc le prix chute. Les intérêts versés restent les mêmes : rapportés à un prix plus bas, ils font un taux plus élevé.",
      "Le prix et le taux d’une obligation vont **toujours** en sens inverse. S’ils montent ensemble dans une réponse, elle est fausse."),
    Q("Quel taux est un taux de référence quotidien (au jour le jour) ?", ["L’Euribor 12 mois", "L’€STER", "Le taux de l’OAT à 10 ans", "Le taux de change euro-dollar"], 1,
      "€STER (Euro Short-Term Rate) : le taux des prêts d’un jour entre banques de la zone euro.",
      "L’Euribor existe pour plusieurs durées, mais la plus courte est d’une semaine. L’OAT à 10 ans est un taux *long*."),
    Q("La BCE contrôle directement…", ["les taux d’intérêt à 10 ans", "les taux courts via ses taux directeurs", "la prime de risque souveraine", "les taux de crédit immobilier"], 1,
      "La BCE fixe ses taux directeurs, qui commandent les taux à très court terme.",
      "Les taux à 10 ans et la prime de risque se forment sur le marché obligataire. Les crédits immobiliers suivent surtout ces taux longs."),
    Q("Les opérations principales de refinancement de l’Eurosystème sont…", ["quotidiennes", "hebdomadaires", "annuelles", "mensuelles à 3 mois"], 1,
      "Les opérations principales ont lieu chaque semaine.",
      "« Mensuelles à 3 mois » décrit les opérations de refinancement *à plus long terme*. Le mot « principales » fait la différence."),
    Q("Dans quel ordre, du plus bas au plus haut, se rangent les taux directeurs de la BCE ?", ["Dépôt, refinancement, prêt marginal", "Prêt marginal, refinancement, dépôt", "Refinancement, dépôt, prêt marginal", "Dépôt, prêt marginal, refinancement"], 0,
      "2,50 %, puis 2,65 %, puis 2,90 % : la BCE rémunère peu ce qu’on lui confie et fait payer plus cher ce qu’elle prête.",
      "Raisonne comme une banque ordinaire : elle gagne de l’argent parce qu’elle prête plus cher qu’elle n’emprunte."),
    Q("Une obligation verse 3 € par an. Son prix passe de 100 € à 90 €. Son taux de rendement…", ["reste à 3 %", "baisse à 2,7 %", "monte à environ 3,3 %", "monte à 13 %"], 2,
      "`3/90 ≈ 3,33 %` : on touche les mêmes 3 € pour une mise plus petite.",
      "Le coupon est fixé à l’émission : il ne change jamais. C’est le *prix* qui bouge, et le taux avec lui, en sens inverse.")
  ],
  exos: []
});

addTheme({
  id: "m4", subject: "macro", num: "Chap. 4", title: "Le modèle IS/LM",
  tag: "IS descend, LM monte, leur croisement donne Y et i",
  ess: {
    une: "IS-LM met sur un seul graphique le marché des biens et celui de la monnaie. Leur **croisement** donne le revenu (Y) et le taux d’intérêt (i).",
    pts: [
      "**IS descend** : taux élevé, moins d’investissement, moins de revenu.",
      "**LM monte** : plus de revenu, plus de monnaie nécessaire pour payer, donc un taux plus haut.",
      "**Budget** (G ↑) : IS part à droite, Y ↑ et i ↑. **Monnaie** (M⁰ ↑) : LM part à droite, Y ↑ et i ↓.",
      "**TD 1** : `Y = 3 500 − 25 000i` et `Y = 800 + 20 000i`, donc i = 6 % et Y = 2 000."
    ]
  },
  fiche: [
    SRC("**Les diapos du chapitre 4 ne sont pas dans tes fichiers.** Cette fiche est construite sur tes **deux TD** et sur la version classique du modèle. Compare avec ton cours dès que tu l’as, surtout le vocabulaire des zones de LM."),
    H("L’idée en deux courbes", "Chaque courbe est l’ensemble des points où UN marché est équilibré. Au croisement, les deux le sont."),
    CMP(
      { title: "IS : le marché des biens", items: [
        "Tous les couples (Y, i) où **ce qui est produit = ce qui est demandé**",
        "Pente **négative** : i ↑ → I ↓ → demande ↓ → Y ↓" ] },
      { title: "LM : le marché de la monnaie", items: [
        "Tous les couples (Y, i) où **monnaie offerte = monnaie voulue**",
        "Pente **positive** : Y ↑ → il faut plus de monnaie pour payer → i ↑" ] }
    ),

    H("Construire IS, pas à pas", "On écrit « production = demande », puis on isole Y."),
    CH("Avec les chiffres du TD 1", [
      ["On écrit l’équilibre", "`Y = C + I`", "c"],
      ["On remplace C et I", "`Y = 0,8Y + 100 + 600 − 5 000i`"],
      ["On regroupe les Y", "`0,2Y = 700 − 5 000i`"],
      ["On divise par 0,2", "`Y = 3 500 − 25 000i`", "v"]
    ]),
    FM("Équation de IS", "Y = [1/(1 − c)] · (C~0~ + I~0~ − b·i)", "Avec `C = cY + C~0~` et `I = I~0~ − b·i`.", [["I~0~", "investissement que les entreprises font quel que soit le taux"], ["b", "sensibilité de l’investissement au taux d’intérêt"]]),
    FIG("is"),
    TB(["Ce qui change", "Ce que fait IS"], [
      ["Le **taux i**", "rien : on **glisse le long** de la courbe"],
      ["**C₀, I₀ ou G** augmente", "elle se **déplace à droite** de `k × ΔA`"],
      ["**b** augmente", "elle devient plus **plate** : elle pivote autour de son point à i = 0"],
      ["**c** change", "elle change de place **et** de pente (k change)"]
    ]),
    CO("trap", "**Glisser ou se déplacer ?** La variable qui est sur un axe (i ou Y) fait glisser. Tout le reste (G, C₀, I₀, M⁰…) déplace la courbe. C’est l’erreur la plus fréquente en IS-LM."),

    H("Construire LM, pas à pas", "On écrit « monnaie offerte = monnaie voulue », puis on isole Y."),
    CH("Avec les chiffres du TD 1", [
      ["On écrit l’équilibre", "`M⁰ = M^T + M^S`", "c"],
      ["On remplace", "`1 200 = 0,5Y + 800 − 10 000i`"],
      ["On regroupe", "`0,5Y = 400 + 10 000i`"],
      ["On divise par 0,5", "`Y = 800 + 20 000i`", "v"]
    ]),
    FM("Équation de LM", "Y = (M⁰ − L~0~ + h·i)/κ", "Avec `M^T = κY` et `M^S = L~0~ − h·i`.", [["M^T", "monnaie pour payer (transaction, précaution)"], ["M^S", "monnaie gardée pour spéculer"], ["κ", "part du revenu gardée en monnaie pour payer"], ["h", "sensibilité de la spéculation au taux"]]),
    FIG("lm"),
    TB(["Zone de LM (TD 1)", "Pourquoi", "Conséquence"], [
      ["**Horizontale**, i = 3 %, Y de 800 à 1 400", "au taux plancher, les gens acceptent de garder jusqu’à 800 de monnaie : c’est la **trappe à liquidités**", "la politique monétaire ne sert plus à rien"],
      ["**Croissante**, i de 3 % à 8 %", "plus de revenu demande plus de monnaie, il faut un taux plus haut pour en libérer", "les deux politiques marchent"],
      ["**Verticale**, i au-dessus de 8 %, Y = 2 400", "`M^S = 0` : toute la monnaie (1 200) sert déjà à payer", "le budget ne fait plus que monter le taux"]
    ]),
    SRC("**La partie basse de LM.** Ton TD écrit `M^S = 800` pour i ≤ 3 %, alors que la formule donnerait 500 à 3 %. La lecture habituelle est celle du tableau (palier horizontal à 3 %). Vérifie avec la correction du TD."),
    TB(["Ce qui change", "Ce que fait LM"], [
      ["Le **revenu Y**", "rien : on **glisse le long** de la courbe"],
      ["**M⁰** augmente", "elle se **déplace à droite** de `ΔM⁰/κ` (avec +100, Y gagne 200 à taux donné)"],
      ["**κ** augmente (`M^T = 0,6Y`)", "elle devient plus **raide**"],
      ["On **spécule plus** (`M^S = 1 000 − 10 000i`)", "elle se déplace **à gauche**"],
      ["**h** augmente", "elle devient plus **plate**"]
    ]),

    H("Trouver l’équilibre", "Deux équations, deux inconnues : on écrit IS = LM."),
    P("`800 + 20 000i = 3 500 − 25 000i`, donc `45 000i = 2 700` et **i = 6 %**. Puis `Y = 800 + 20 000 × 0,06 = 2 000`."),
    FIG("eqislm"),
    CO("tip", "**Vérifie toujours en 10 secondes.** Biens : `C = 1 700`, `I = 300`, total 2 000. Monnaie : `M^T = 1 000`, `M^S = 200`, total 1 200. Si les deux tombent juste, ta réponse est bonne."),

    H("Les politiques : quelle courbe bouge ?", "Le budget déplace IS, la monnaie déplace LM. Le revenu monte dans les deux cas, le taux non."),
    FIG("politiques"),
    TB(["Politique", "Courbe", "Y", "i"], [
      ["**Budget** (G ↑, T ↓)", "IS →", "↑", "↑"],
      ["**Monnaie** (M⁰ ↑)", "LM →", "↑", "↓"],
      ["**Les deux** (policy mix)", "IS → et LM →", "↑↑", "stable"]
    ]),
    P("Avec un **policy mix** bien dosé, le revenu monte sans que le taux bouge : essaie « Les deux ensemble » dans l’atelier IS-LM."),
    CH("L’effet d’éviction", [
      ["G augmente", "IS part à droite", "c"],
      ["Le revenu monte"],
      ["Il faut plus de monnaie pour payer", "l’offre n’a pas changé"],
      ["Le taux monte", "", "r"],
      ["L’investissement privé recule", "une partie de la relance est perdue", "r"]
    ]),
    FIG("eviction"),
    CO("tip", "**Dans la trappe à liquidités**, LM est horizontale : la relance budgétaire ne fait pas monter le taux, donc il n’y a **pas d’éviction** et elle marche à plein. La relance monétaire, elle, ne fait rien."),
    CO("trap", "« Éviction » ne veut pas dire que Y baisse. Y **augmente** quand même, mais moins que `k × ΔG`.")
  ],
  keys: [
    ["IS", "`Y = [1/(1 − c)]·(C₀ + I₀ − b·i)` · descend"],
    ["LM", "`Y = (M⁰ − L₀ + h·i)/κ` · monte"],
    ["Glisser ou déplacer", "i ou Y : on glisse · tout le reste : la courbe se déplace"],
    ["G ↑", "IS à droite · Y ↑ · i ↑ (éviction)"],
    ["M⁰ ↑", "LM à droite · Y ↑ · i ↓"],
    ["Trappe à liquidités", "LM horizontale · la monnaie ne marche plus, le budget marche à plein"],
    ["Équilibre TD 1", "Y = 2 000 · i = 6 %"],
    ["Équilibre TD 2", "Y = 1 970 · i = 5,15 %"],
    ["TD 2 après les trois chocs", "Y ≈ 2 509 · i ≈ 5,45 %"]
  ],
  todo: [
    "Écrire l’équation de IS à partir de C et de I(i), puis la tracer",
    { x: "Écrire l’équation de LM à partir de `M^T`, `M^S` et `M⁰`, puis la tracer", was: "Écrire l’équation de LM à partir de M^T, M^S et M⁰, puis la tracer" },
    "Dire ce qui déplace IS et ce qui fait seulement glisser le long de IS",
    "Dire ce qui déplace LM, et l’effet de κ et h sur sa pente",
    { x: "Trouver l’équilibre `(Y*, i*)` par le calcul, puis le vérifier", was: "Trouver (Y*, i*) arithmétiquement" },
    "Prédire l’effet d’une relance budgétaire ou monétaire sur Y, i et I",
    "Expliquer l’effet d’éviction et la trappe à liquidités",
    "Refaire de tête les TD 1 et 2",
    "Reconnaître les trois zones de LM et dire quelle politique marche dans chacune"
  ],
  cards: [
    K("Courbe **IS** ?", "Ensemble des couples (Y, i) pour lesquels le **marché des biens** est à l’équilibre."),
    K("Pourquoi IS est-elle **décroissante** ?", "i ↑ ⇒ investissement ↓ ⇒ demande globale ↓ ⇒ Y ↓ (via le multiplicateur)."),
    K("Courbe **LM** ?", "Ensemble des couples (Y, i) pour lesquels le **marché monétaire** est à l’équilibre (offre = demande de monnaie)."),
    K("Pourquoi LM est-elle **croissante** ?", "Y ↑ ⇒ demande de transaction ↑ ⇒ il faut un i plus élevé pour réduire la demande de spéculation et rééquilibrer."),
    K("**Équation de IS** (C = cY + C₀, I = I₀ − bi) ?", "`Y = [1/(1 − c)] · (C₀ + I₀ − b·i)`."),
    K("TD 1 : équation de **IS** ?", "`C = 0,8Y + 100` et `I = 600 − 5 000i`, donc `Y = 3 500 − 25 000i`."),
    K("**Équation de LM** (M^T = κY, M^S = L₀ − hi) ?", "`M⁰ = κY + L₀ − h·i`, donc `Y = (M⁰ − L₀ + h·i)/κ`."),
    K("TD 1 : équation de **LM** ?", "`M^T = 0,5Y`, `M^S = 800 − 10 000i`, `M⁰ = 1 200`, donc `Y = 800 + 20 000i` (pour i entre 3 % et 8 %)."),
    K("TD 1 : **équilibre global** ?", "`800 + 20 000i = 3 500 − 25 000i`, donc **i = 6 %** et **Y = 2 000** (avec I = 300 et C = 1 700)."),
    K("Variation de i seule : que devient IS ?", "On se **déplace le long** de IS. La courbe ne bouge pas."),
    K("Hausse de I₀ de 100 avec c = 0,8 ?", "IS se translate **vers la droite** de `k × 100 = 500`."),
    K("Hausse de la sensibilité b de I à i ?", "IS devient plus **plate** : elle pivote autour de son point à i = 0."),
    K("Hausse de M⁰ (offre de monnaie) ?", "LM se translate **vers la droite** de `ΔM⁰/κ` à i donné."),
    K("M^T passe de 0,5Y à 0,6Y : effet sur LM ?", "LM devient plus **raide** : `Y = 666,7 + 16 667i`."),
    K("M^S = 1 000 − 10 000i au lieu de 800 − 10 000i ?", "On veut garder 200 de monnaie en plus à chaque taux : LM se déplace **vers la gauche** (`Y = 400 + 20 000i`)."),
    K("Relance **budgétaire** : effets ?", "IS → droite : Y ↑ et i ↑."),
    K("Relance **monétaire** : effets ?", "LM → droite : Y ↑ et i ↓."),
    K("**Effet d’éviction** ?", "La relance budgétaire fait monter i, ce qui réduit l’investissement privé et limite la hausse de Y."),
    K("**Trappe à liquidités** dans IS/LM ?", "LM horizontale : la politique monétaire est inefficace, la politique budgétaire très efficace."),
    K("Les **trois zones** de LM ?", "**Horizontale** au taux plancher (trappe : la monnaie ne marche plus). **Croissante** au milieu. **Verticale** quand plus personne ne spécule (le budget ne fait que monter le taux)."),
    K("Comment savoir si on **glisse** ou si la courbe **se déplace** ?", "La variable est sur un axe (i ou Y) : on glisse le long de la courbe. Tout le reste (G, C₀, I₀, M⁰…) déplace la courbe."),
    K("TD 1, avec G + 100 : que deviennent Y et i ?", "Y passe de 2 000 à **2 222** et i de 6 % à **7,11 %**. Sans éviction, Y aurait gagné `5 × 100 = 500`.")
  ],
  quiz: [
    Q("Pourquoi la courbe IS est-elle décroissante ?", ["Un taux élevé réduit l’investissement et donc la demande", "Un taux élevé augmente la consommation", "Un taux élevé augmente l’offre de monnaie", "Parce que la monnaie est neutre"], 0,
      "Un taux élevé rend l’emprunt cher : les entreprises investissent moins, la demande baisse, le revenu aussi.",
      "La monnaie n’intervient pas dans IS : cette courbe ne parle que du marché des **biens**."),
    Q("Une hausse des dépenses publiques déplace…", ["IS vers la droite", "IS vers la gauche", "LM vers la droite", "LM vers la gauche"], 0,
      "G est une dépense autonome : à taux donné, la demande monte et le revenu aussi. IS part à droite de `k × ΔG`.",
      "LM ne bouge que si la monnaie (ou la façon d’en demander) change. Budget, donc IS ; monnaie, donc LM."),
    Q("Une hausse de l’offre de monnaie M⁰ conduit à…", ["Y ↑ et i ↓", "Y ↑ et i ↑", "Y ↓ et i ↓", "Y inchangé et i ↑"], 0,
      "LM part à droite. Au croisement avec IS, le taux est plus bas, l’investissement repart, le revenu monte.",
      "« Y ↑ et i ↑ », c’est l’effet d’une relance **budgétaire**. Le taux est ce qui distingue les deux."),
    Q("C = 0,8Y + 100 et I = 600 − 5 000i. À i = 5 %, le revenu sur IS vaut…", ["2 000", "2 250", "2 500", "1 750"], 1,
      "`Y = 5 × (700 − 5 000 × 0,05) = 5 × 450 = 2 250`. Ou directement `3 500 − 25 000 × 0,05`.",
      "2 000 est l’équilibre global à 6 %. Ici on te demande un point de IS, à 5 %."),
    Q("LM : Y = 800 + 20 000i. Pour Y = 2 400, le taux vaut…", ["6 %", "7 %", "8 %", "10 %"], 2,
      "`i = (2 400 − 800)/20 000 = 0,08`, soit 8 %.",
      "Pense à soustraire 800 avant de diviser. 2 400/20 000 donnerait 12 %."),
    Q("Avec IS : Y = 3 500 − 25 000i et LM : Y = 800 + 20 000i, l’équilibre est…", ["Y = 2 000 ; i = 6 %", "Y = 2 250 ; i = 5 %", "Y = 1 400 ; i = 3 %", "Y = 2 400 ; i = 8 %"], 0,
      "On écrit IS = LM : `3 500 − 25 000i = 800 + 20 000i`, donc `2 700 = 45 000i`, i = 6 %, puis Y = 2 000.",
      "Les autres couples sont sur *une* des deux courbes, pas sur les deux. Vérifie toujours dans les deux équations."),
    Q("Dans la trappe à liquidités…", ["la politique monétaire est inefficace", "la politique budgétaire est inefficace", "IS est verticale", "LM est verticale"], 0,
      "LM est horizontale : ajouter de la monnaie ne fait plus baisser le taux, donc rien ne se passe.",
      "C’est le contraire pour le budget : sans hausse du taux, il n’y a pas d’éviction et il marche à plein."),
    Q("L’effet d’éviction signifie que…", ["la hausse de i réduit l’investissement privé", "l’État évince les banques", "la monnaie chasse les titres", "la baisse de G réduit la consommation"], 0,
      "La relance budgétaire fait monter le taux, ce qui décourage une partie de l’investissement privé.",
      "« L’État évince les banques » joue sur les mots. Ce qui est évincé, c’est l’**investissement privé**."),
    Q("Si M^T passe de 0,5Y à 0,6Y, la courbe LM…", ["devient plus raide", "devient plus plate", "ne change pas", "devient horizontale"], 0,
      "Pour chaque euro de revenu, il faut plus de monnaie pour payer. Le taux doit donc monter plus vite : la pente `κ/h` augmente.",
      "Plus plate, ce serait un κ plus petit ou un h plus grand."),
    Q("I = 700 − 5 000i au lieu de 600 − 5 000i, avec c = 0,8. À i donné, Y varie de…", ["+100", "+250", "+500", "+1 000"], 2,
      "`ΔY = k × ΔI₀ = 5 × 100 = 500` : IS se déplace à droite de 500.",
      "+100 oublie le multiplicateur. Attention aussi à « à i donné » : à l’équilibre global, la hausse serait plus faible, car le taux monterait."),
    Q("Un policy mix avec relance budgétaire et monétaire permet…", ["Y ↑↑ sans forte hausse de i", "Y ↓ et i ↑", "i ↑↑ sans effet sur Y", "d’annuler tout effet"], 0,
      "Le budget pousse le taux vers le haut, la monnaie le pousse vers le bas : les deux se compensent et le revenu gagne deux fois.",
      "« Annuler tout effet » ne vaut que pour le *taux*. Sur le revenu, les deux effets s’ajoutent."),
    Q("Le taux d’intérêt passe de 5 % à 7,5 %. Sur le graphique…", ["IS se déplace vers la gauche", "on glisse le long de IS vers la gauche", "LM se déplace vers la droite", "IS devient plus raide"], 1,
      "Le taux est sur un axe du graphique : quand il change, on se déplace *sur* la courbe. Dans le TD 1, Y passe de 2 250 à 1 625.",
      "C’est le piège numéro un du chapitre. IS ne se déplace que si G, C₀ ou I₀ change."),
    Q("Dans la partie **verticale** de LM, une relance budgétaire…", ["fait surtout monter le revenu", "fait seulement monter le taux d’intérêt", "fait baisser le taux", "déplace LM vers la droite"], 1,
      "Toute la monnaie sert déjà à payer : le revenu ne peut pas dépasser `M⁰/κ`. IS monte, seul le taux augmente, et l’éviction est totale.",
      "C’est l’inverse de la trappe à liquidités, où le budget marche à plein. Dessine LM avant de répondre.")
  ],
  exos: [
    X("TD IS-LM n°1 : économie fermée", "`C = 0,8Y + 100` et `I = 600 − 5 000i`. `M^T = 0,5Y`. `M^S = 800 − 10 000i` si i > 3 %, `M^S = 800` si i ≤ 3 %. `M⁰ = 1 200`. Chaque variation est traitée **toutes choses égales par ailleurs** : on repart toujours de la situation initiale.", [
      ["I-1. Équations du marché des biens", "Équilibre : `Y = C + I`. Consommation : `C = cY + C₀`, ici `0,8Y + 100`. Investissement : `I = I₀ − b·i`, ici `600 − 5 000i`.", "On te demande la forme *générale* : écris les lettres avant les chiffres."],
      ["I-2. Construire IS", "`Y = 0,8Y + 100 + 600 − 5 000i`, donc `0,2Y = 700 − 5 000i` et **Y = 3 500 − 25 000i**.\n\nPour la tracer, deux points suffisent : Y = 3 500 quand i = 0, et i = 14 % quand Y = 0.", "Sur le graphique, i est en *ordonnée* et Y en *abscisse*, alors que l’équation donne Y en fonction de i."],
      ["I-3. i passe de 5 % à 7,5 %", "I passe de 350 à 225 (−125). Le multiplicateur vaut 5, donc `ΔY = 5 × (−125) = −625` : Y passe de 2 250 à 1 625.\n\nOn se déplace **le long** de IS.", "IS ne bouge pas : le taux est sur un axe du graphique."],
      ["I-4. I = 700 − 5 000i", "`Y = 5 × (800 − 5 000i) = 4 000 − 25 000i`. IS se **déplace à droite** de 500, soit `k × 100`. À i = 5 %, Y passe de 2 250 à 2 750.", "Le décalage est de 500, pas de 100 : la hausse de I₀ passe par le multiplicateur."],
      ["I-5. I = 600 − 6 000i, puis 600 − 4 000i", "Avec `b = 6 000` : `Y = 3 500 − 30 000i`, IS plus **plate**. À 5 %, Y = 2 000.\n\nAvec `b = 4 000` : `Y = 3 500 − 20 000i`, IS plus **raide**. À 5 %, Y = 2 500.\n\nC’est une **rotation** autour du point (Y = 3 500, i = 0). À i = 5 %, l’effet est symétrique (−250 et +250), et l’écart grandit avec le taux.", "Plus b est grand, plus IS est *plate*, pas plus raide : une petite hausse du taux fait beaucoup baisser Y."],
      ["I-6. c = 0,75", "`k = 1/0,25 = 4`, donc `Y = 4 × (700 − 5 000i) = 2 800 − 20 000i`. IS change de **place et de pente** : à 5 %, Y tombe à 1 800.", "Quand c change, il faut recalculer k avant tout le reste."],
      ["I-7. Variation de C₀", "IS se **déplace parallèlement** : `ΔY = 5 × ΔC₀` à taux donné. Avec `ΔC₀ = +20`, Y gagne 100.", "Même effet que I₀ ou G : seules les dépenses autonomes comptent, peu importe laquelle."],
      ["II-1. Demande de monnaie", "`M^d = M^T + M^S = 0,5Y + 800 − 10 000i` pour i > 3 %. Elle **augmente** avec Y (transactions) et **diminue** quand i monte (spéculation).", "N’oublie pas la condition i > 3 %."],
      ["II-2. Graphique à Y = 2 000", "`M^T = 1 000`, donc `M^d = 1 800 − 10 000i` : une droite qui descend. L’offre `M⁰ = 1 200` est une verticale. Elles se coupent à **i = 6 %**.", "L’offre est *verticale* parce qu’elle ne dépend pas du taux : la banque centrale la fixe."],
      ["II-3. M^T = 0,6Y", "À Y = 2 000, `M^T = 1 200` et `M^d = 2 000 − 10 000i`. À 6 %, la demande (1 400) dépasse l’offre (1 200) : le taux monte à **8 %**.", "À 8 %, `M^S = 0` : toute la monnaie sert aux paiements. On est à la limite de la zone verticale."],
      ["II-4. M^S = 1 000 − 10 000i", "À chaque taux, on veut garder 200 de monnaie en plus. À Y = 2 000, `M^d = 2 000 − 10 000i` : le taux passe de 6 % à **8 %**.", "Même taux final qu’à la question 3, mais pour une autre raison : ici la spéculation, là-bas les paiements."],
      ["II-5. Construire LM", "`1 200 = 0,5Y + 800 − 10 000i`, donc **Y = 800 + 20 000i** pour i entre 3 % et 8 %, soit Y entre 1 400 et 2 400.\n\nÀ i = 3 %, la spéculation absorbe jusqu’à 800 : LM est **horizontale** de Y = 800 à Y = 1 400 (trappe à liquidités). Au-dessus de 8 %, `M^S = 0` : LM est **verticale** à Y = 2 400.", "Beaucoup s’arrêtent à l’équation. Précise la zone où elle est valable : c’est ce qui montre que tu as compris. (Partie basse : à vérifier avec la correction.)"],
      ["II-6. Y = 2 400", "`i = (2 400 − 800)/20 000 = 8 %`. À ce taux, `M^S = 0` : les 1 200 de monnaie servent tous à payer (`0,5 × 2 400 = 1 200`).\n\nLe revenu ne peut pas aller plus loin sans que la banque centrale ajoute de la monnaie.", "Le calcul est facile ; ce qu’on attend, c’est la phrase : la demande de spéculation est nulle."],
      ["II-7. M^T = 0,4Y", "`1 200 = 0,4Y + 800 − 10 000i`, donc `Y = 1 000 + 25 000i`. LM devient plus **plate** et se décale à droite : on a besoin de moins de monnaie pour payer.", "κ plus petit donne LM plus plate, κ plus grand LM plus raide."],
      ["II-8. M⁰ = 1 300", "`1 300 = 0,5Y + 800 − 10 000i`, donc `Y = 1 000 + 20 000i` : LM se **déplace à droite** de 200, soit `100/0,5`.", "Le décalage est `ΔM⁰/κ = 200`, pas 100."],
      ["III. Équilibre global", "`800 + 20 000i = 3 500 − 25 000i`, donc **i = 6 %** et **Y = 2 000**.\n\n**Vérification, biens** : `I = 600 − 300 = 300`, `C = 1 700`, `C + I = 2 000`.\n\n**Vérification, monnaie** : `M^T = 1 000`, `M^S = 200`, total 1 200 = M⁰.", "Garde i en décimal (0,06) dans les calculs. 5 000 × 6 donnerait un investissement de −29 400."]
    ]),
    X("TD IS-LM n°2 : économie en autarcie", "`C = 0,8Y + 120` et `I = 480 − 4 000i`. `M^T = 0,5Y`. `M^S = 800 − 10 000i` pour 2 % ≤ i < 8 %. `M⁰ = 1 270`. En partie II, trois chocs : I₀ augmente de 25 %, M⁰ augmente de 130, et `M^S = 800 − 12 000i`.", [
      ["I-a. Équation de IS₁", "`k = 5`, donc `Y = 5 × (120 + 480 − 4 000i)`, soit **Y = 3 000 − 20 000i**.", "« Autarcie » veut dire économie fermée : ni X ni M dans la demande."],
      ["I-b. Équation de LM₁", "`1 270 = 0,5Y + 800 − 10 000i`, donc `0,5Y = 470 + 10 000i` et **Y = 940 + 20 000i**.", "Divise *tout* par 0,5, y compris le terme en i."],
      ["I-c. Équilibre global", "`3 000 − 20 000i = 940 + 20 000i`, donc `40 000i = 2 060` : **i = 5,15 %** et **Y = 1 970**.\n\nVérification : `I = 480 − 206 = 274`, `C = 1 696`, total 1 970.", "Vérifie que i est bien entre 2 % et 8 % : sinon la formule de LM n’est pas la bonne."],
      ["II-a. Effets des chocs, un par un", "**I₀ + 25 %** (480 devient 600) : `Y = 3 600 − 20 000i`. Avec LM₁ : **i = 6,65 %, Y = 2 270** (+300).\n\n**M⁰ + 130** (1 270 devient 1 400) : `Y = 1 200 + 20 000i`. Avec IS₁ : **i = 4,5 %, Y = 2 100** (+130).\n\n**Spéculation plus sensible** : `Y = 940 + 24 000i`. Avec IS₁ : **i ≈ 4,68 %, Y ≈ 2 064** (+94).", "« Un par un » : à chaque fois, on repart de la situation I. La hausse de 25 % porte sur I₀ seulement, pas sur tout l’investissement."],
      ["II-b. Effets combinés", "On réécrit **toutes** les équations : IS : `Y = 3 600 − 20 000i`. LM : `1 400 = 0,5Y + 800 − 12 000i`, donc `Y = 1 200 + 24 000i`.\n\n`3 600 − 20 000i = 1 200 + 24 000i`, donc `44 000i = 2 400` : **i ≈ 5,45 %** et **Y ≈ 2 509**.", "Il ne s’agit pas d’additionner les résultats de II-a : l’énoncé le dit lui-même."],
      ["II-c. Représentation graphique", "IS se déplace à droite (I₀ ↑). LM se déplace à droite (M⁰ ↑) et s’aplatit (h ↑). Le nouvel équilibre est loin à droite de l’ancien, et légèrement plus haut.", "Trace les quatre courbes et nomme-les : IS₁, LM₁, IS₂, LM₂."],
      ["II-d. Comparaison avec l’équilibre initial", "Y passe de **1 970 à 2 509** (+27 %) et i de **5,15 % à 5,45 %** (+0,3 point).\n\nL’investissement passe de 274 à environ 382 : `600 − 4 000 × 0,0545`. La hausse du taux en décourage une petite partie (**éviction**), mais la création de monnaie a presque tout compensé.\n\nLes effets ne s’additionnent pas : `300 + 130 + 94 = 524`, contre 539 en réalité. Les chocs se renforcent un peu.", "Ne te contente pas des chiffres : dis *pourquoi* le taux monte si peu alors que l’investissement bondit. Réponse : la monnaie a augmenté en même temps."]
    ])
  ]
});
