/* ============ INTRO À L'ANALYSE ÉCONOMIQUE — Séances 1 à 3 ============ */

addTheme({
  id: "i1", subject: "intro", num: "Séance 1", title: "Les cycles économiques",
  tag: "Croissance, cycle type, Kitchin, Juglar, Kuznets, Kondratiev",
  ess: {
    une: "Une économie ne grandit pas en ligne droite, elle avance par **vagues**. Certaines durent 3 ans, d’autres plus d’un demi-siècle, portées par de grandes innovations.",
    pts: [
      "**Croissance** : long terme. **Expansion** : court terme, le contraire de la récession. **Développement** : la qualité, pas seulement la quantité produite.",
      "**Un cycle** : pic, contraction, creux, expansion.",
      "**Quatre durées** : Kitchin (3 à 5 ans), Juglar (7 à 11), Kuznets (15 à 25), Kondratiev (45 à 70).",
      "**Schumpeter** : des grappes d’innovations lancent les cycles longs (vapeur, chemin de fer, électricité)."
    ]
  },
  fiche: [
    H("Micro ou macro : deux façons de regarder", "La micro part des individus. La macro regarde le pays d’un seul bloc."),
    CMP(
      { title: "Microéconomie", items: [
        "Part des **comportements individuels** : un ménage, une entreprise",
        "Modèles à beaucoup d’agents : concurrence parfaite, ou imparfaite (monopole, duopole, oligopole)",
        "Ou à deux agents qui « négocient » un prix" ] },
      { title: "Macroéconomie", items: [
        "Regarde l’économie d’un pays **en entier**",
        "Relie des **agrégats** : PIB, niveau général des prix (NGP), emploi, masse monétaire" ] }
    ),
    TB(["Passer de la micro à la macro", "La question posée"], [
      ["Problème **technique**", "comment additionner des millions de décisions individuelles pour obtenir une relation globale ?"],
      ["Problème **méthodologique**", "est-ce raisonnable de parler du pays en oubliant les individus ?"]
    ]),
    EX("ce qui est vrai pour un ne l’est pas pour tous", "Si un ménage épargne plus, il s’enrichit. Si tous épargnent plus en même temps, les entreprises vendent moins et tout le monde gagne moins. Voilà pourquoi additionner ne suffit pas."),

    H("Croissance, expansion, développement", "Trois mots proches, mais ni la même durée, ni la même nature."),
    TB(["Mot", "Sens", "À ne pas confondre"], [
      ["**Croissance**", "hausse du PIB à **long terme** : phénomène **quantitatif**", ""],
      ["**Expansion**", "hausse à **court terme**", "son contraire : la **récession**, ou la dépression si c’est plus grave"],
      ["**Développement**", "phénomène **qualitatif** : conditions de vie, santé, éducation", "un pays peut croître sans vraiment se développer"]
    ]),
    P("Le **PIB** mesure le niveau de production d’un pays, donc son activité. Ton cours l’additionne ainsi : dépenses des ménages + investissement des entreprises + dépenses publiques + exportations nettes."),
    FM("Taux de croissance", "g~t~ = (Y~t~ − Y~t−1~)/Y~t−1~", "", [["Y~t~", "PIB de l’année"], ["Y~t−1~", "PIB de l’année d’avant"]]),
    EX("calculer une croissance", "Le PIB passe de 2 500 à 2 550 milliards. La hausse est de 50, donc `g = 50/2 500 = 0,02`, soit **2 %**."),

    H("Les facteurs de croissance", "Un seul rend vraiment l’économie plus productive : le progrès technique."),
    TB(["Facteur", "Ce que dit le cours", "Pour comprendre"], [
      ["**Progrès technique**", "le seul capable de rendre une économie plus productive", "la même usine produit plus avec les mêmes ouvriers"],
      ["**PIB par tête au départ**", "plus un pays est riche, moins il croît vite : les pauvres **rattrapent** les riches", "copier une technique est plus rapide que l’inventer"],
      ["**Rôle de l’État**", "sa **taille** compte peu, la **qualité** de son intervention compte beaucoup", "des juges et des écoles efficaces pèsent plus qu’un gros budget"],
      ["**Libertés**", "d’entreprendre, de circuler, des idées, des biens", "Allemagne et Corée coupées en deux : l’économie de marché a fait bien mieux que l’économie planifiée"],
      ["**Autres**", "ressources naturelles, population, innovation, investissement, connaissance, cohérence du développement", ""]
    ]),

    H("Le cycle, étape par étape", "L’économie monte, s’emballe, se retourne, touche le fond, puis repart."),
    P("Le **cycle type** est une construction théorique : dans les faits, il n’existe jamais tel quel."),
    FIG("cycle"),
    TB(["Étape", "Ce qui se passe"], [
      ["**Pic**, ou maximum", "la production est au plus haut, souvent en surchauffe"],
      ["**Contraction**", "crise, puis repli et récession : l’activité recule"],
      ["**Creux**", "le fond de la vague"],
      ["**Expansion**", "rétablissement, puis essor"],
      ["**Prospérité**", "l’économie dépasse son pic précédent"]
    ]),
    TB(["Deux familles de théories", "Les cycles viennent…"], [
      ["**Monétaires et financières**", "de la monnaie, du crédit, des taux d’intérêt"],
      ["**Coordination des décisions**", "de décisions individuelles mal coordonnées, qui font varier la production"]
    ]),

    H("Quatre cycles à ne pas mélanger", "Du plus court au plus long : Kitchin, Juglar, Kuznets, Kondratiev."),
    FIG("cycles4"),
    TB(["Cycle", "Durée", "À retenir"], [
      ["**Kitchin**", "3 à 5 ans", "repéré en **1923** sur l’économie américaine : prix, taux d’intérêt, **stocks**. Ses causes restent peu claires"],
      ["**Juglar**", "7 à 11 ans (8 en moyenne)", "le **cycle d’affaires** : taux d’intérêt et prix. Clément Juglar (1819-1905), français. Il se superpose à Kitchin sans le perturber"],
      ["**Kuznets**", "15 à 25 ans", "il porte sur les **taux de croissance**, pas sur les niveaux. Simon Kuznets, **Nobel 1971**"],
      ["**Kondratiev**", "45 à 70 ans", "le plus long et le plus célèbre. **Schumpeter** en a identifié **trois** en deux siècles"]
    ]),

    H("Kondratiev et les grappes d’innovations", "Une grande invention en entraîne d’autres : cette grappe porte une vague de plusieurs décennies."),
    DEF("Grappe d’innovations", "Des innovations qui arrivent ensemble et s’appuient les unes sur les autres. Pour **Joseph Schumpeter** (1883-1950), elles sont à l’origine des cycles longs.", "le chemin de fer a tiré avec lui l’acier, les gares, le courrier rapide et le tourisme. Une invention en fait naître dix."),
    FIG("kondra"),
    TB(["Vague", "Dates", "Ce qui la porte"], [
      ["**1re**", "1780-1842", "textile, métallurgie, agriculture ; charbon et **vapeur**"],
      ["**2e**", "1842-1897", "la vapeur dans les transports : le **chemin de fer**"],
      ["**3e**", "1897-1942", "**électricité**, moteur à essence, chimie, automobile"],
      ["**4e ?**", "depuis 1942", "« révolution de l’information » : atome, informatique, télécoms, biotechnologies. Le cours laisse la question ouverte : 4e cycle, ou fin des cycles ?"]
    ]),
    UL("Exemple du cours : un cycle de Kondratiev avec **25 ans de baisse** puis **35 ans de hausse**, et un cycle de Kuznets qui se glisse dedans.",
       "**Population mondiale** : environ 1 milliard en 1800, 7 milliards en 2010. Le progrès technique n’est **continu et cumulatif** que depuis la révolution industrielle."),
    SRC("**« Seconde révolution industrielle ».** Une diapo donne ce nom au 2e cycle (chemin de fer), une autre au 3e (électricité, automobile). L’usage habituel est le 3e. Autre détail : le cours fait mourir Kondratiev en 1931 ; il est mort en 1938.")
  ],
  keys: [
    ["Croissance / expansion / développement", "long terme / court terme / qualitatif"],
    ["Kitchin", "3-5 ans · repéré en 1923 · stocks, prix, taux"],
    ["Juglar", "7-11 ans (moyenne 8) · cycle d’affaires"],
    ["Kuznets", "15-25 ans · taux de croissance · Nobel 1971"],
    ["Kondratiev", "45-70 ans · Schumpeter en identifie 3"],
    ["1re vague de Kondratiev", "1780-1842 · vapeur, charbon, textile"],
    ["2e vague", "1842-1897 · chemin de fer"],
    ["3e vague", "1897-1942 · électricité, moteur à essence, chimie, automobile"],
    ["Population mondiale", "1 milliard (1800) → 7 milliards (2010)"]
  ],
  todo: [
    "Opposer micro et macro, et citer les deux problèmes du passage de l’une à l’autre",
    "Définir PIB, croissance, expansion, récession et développement",
    "Citer les facteurs de croissance et expliquer le rattrapage",
    "Décrire un cycle type (maximum, contraction, creux, expansion)",
    "Citer les deux familles de théories du cycle",
    "Donner la durée et l’idée de chacun des 4 cycles (Kitchin, Juglar, Kuznets, Kondratiev)",
    "Dater les trois cycles de Kondratiev et citer leurs innovations",
    "Expliquer le rôle de Schumpeter (grappes d’innovations)",
    "Calculer un taux de croissance",
    "Replacer sur un dessin : récession, creux, reprise, essor, surchauffe, crise"
  ],
  cards: [
    K("**Micro** ou **macro** : quelle différence ?", "Micro : on part des **comportements individuels**. Macro : on regarde un pays en entier, avec des **agrégats** (PIB, niveau général des prix, emploi, masse monétaire).", "**Micro** vs **macro** ?"),
    K("Les **2 problèmes** du passage micro → macro ?", "**Technique** : additionner les fonctions individuelles. **Méthodologique** : est-il raisonnable de raisonner en agrégats indépendamment de la micro ?"),
    K("**PIB** ?", "Agrégat des comptes nationaux qui mesure le niveau de production (l’activité économique) d’un pays."),
    K("**Croissance** ou **expansion** : quelle différence ?", "Croissance : **long terme**. Expansion : **court terme**, le contraire de la récession ou de la dépression.", "**Croissance** vs **expansion** ?"),
    K("**Croissance** ou **développement** : quelle différence ?", "Croissance : phénomène **quantitatif** (hausse du PIB). Développement : phénomène **qualitatif**.", "**Croissance** vs **développement** ?"),
    K("Quel facteur rend vraiment une économie plus productive ?", "Le **progrès technique**."),
    K("Effet du **PIB par tête initial** sur la croissance ?", "Plus un pays est riche au départ, moins il croît vite. Les pays pauvres croissent plus vite et **rattrapent** les riches."),
    K("Rôle de l’**État** dans la croissance ?", "La **taille** du gouvernement a peu d’importance, la **qualité** de son intervention en a beaucoup."),
    K("Rôle des **libertés** (exemples) ?", "Liberté d’entreprendre, de circuler, des idées et des biens. Allemagne, Corée : l’économie de marché a surpassé l’économie planifiée."),
    K("Le **cycle type** ?", "Pic → contraction → creux → expansion → nouveau pic. L’économie est « prospère » quand elle dépasse le pic précédent. C’est une construction théorique, jamais observée telle quelle."),
    K("Les **2 familles** de théories du cycle ?", "Celles qui l’expliquent par la **monnaie et la finance**, et celles qui l’expliquent par la **mauvaise coordination** des décisions individuelles."),
    K("Cycle **Kitchin** ?", "**3 à 5 ans**. Cycle court décelé en **1923** sur les États-Unis : prix, taux d’intérêt, stocks. Explications peu claires."),
    K("Cycle **Juglar** ?", "**7 à 11 ans** (moyenne 8). « Cycle d’affaires » : variables financières, taux, prix. Clément Juglar (1819-1905)."),
    K("Cycle **Kuznets** ?", "**15 à 25 ans**. Porte sur les **taux de croissance** de la production. Simon Kuznets, Nobel 1971."),
    K("Cycle **Kondratiev** ?", "**45 à 70 ans**. Le plus long et le plus célèbre, étudié par **Schumpeter** qui en identifie trois."),
    K("Les **3 cycles de Kondratiev** (dates et innovations) ?", "1780-1842 : textile, métallurgie, vapeur, charbon. 1842-1897 : chemin de fer. 1897-1942 : électricité, moteur à essence, chimie, automobile."),
    K("**Schumpeter** et les cycles ?", "Des **grappes d’innovations** (inventions qui arrivent ensemble et s’entraînent) sont à l’origine des cycles longs."),
    K("Formule du **taux de croissance** ?", "`g_t = (Y~t~ − Y~t−1~)/Y~t−1~`. Exemple : le PIB passe de 2 500 à 2 550, `g = 50/2 500 = 2 %`."),
    K("Les étapes d’un cycle **au-dessus** de la tendance ?", "La **haute conjoncture** : essor, surchauffe, pic, puis crise. En dessous, la basse conjoncture : repli, récession, creux, rétablissement."),
    K("Et un **4e cycle** de Kondratiev ?", "Depuis 1942, la « révolution de l’information » : énergie atomique, informatique, télécoms, biotechnologies. Le cours laisse la question ouverte : 4e cycle ou fin des cycles ?")
  ],
  quiz: [
    Q("Le cycle Juglar dure en moyenne…", ["3 à 5 ans", "7 à 11 ans", "15 à 25 ans", "45 à 70 ans"], 1,
      "Juglar : 7 à 11 ans, 8 en moyenne. C’est le cycle d’affaires, lié aux taux d’intérêt et aux prix.",
      "3 à 5 ans, c’est Kitchin ; 15 à 25, Kuznets ; 45 à 70, Kondratiev. Retiens l’ordre Ki, Ju, Ku, Ko."),
    Q("Quel cycle est le plus long ?", ["Kitchin", "Juglar", "Kuznets", "Kondratiev"], 3,
      "Kondratiev : 45 à 70 ans. Une vague dure plus que la carrière d’une personne.",
      "Kuznets et Kondratiev se confondent facilement à cause du K. Kuznets s’arrête à 25 ans."),
    Q("Quel facteur de croissance est « seul capable » de rendre une économie plus productive ?", ["Les richesses naturelles", "Le progrès technique", "La taille de l’État", "La population"], 1,
      "Le cours est net : seul le progrès technique rend l’économie plus productive et lui permet de produire davantage.",
      "Les ressources et la population aident à croître, mais n’augmentent pas la *productivité*. Et la taille de l’État compte peu : c’est sa qualité qui compte."),
    Q("Le « rattrapage » signifie que…", ["les pays riches croissent plus vite", "les pays pauvres croissent plus vite que les riches", "tous les pays croissent au même rythme", "la croissance est impossible au départ"], 1,
      "Les pays pauvres croissent plus vite : ils peuvent copier des techniques qui existent déjà. L’écart se réduit.",
      "Attention au sens : rattraper, c’est croître *plus vite* que les riches, pas être déjà aussi riche."),
    Q("Le cycle de Kuznets concerne surtout…", ["les stocks des entreprises", "les taux de croissance de la production", "les taux d’intérêt à court terme", "les innovations de rupture"], 1,
      "Kuznets étudie les *taux de croissance* de la production, sur 15 à 25 ans.",
      "Les stocks, c’est Kitchin. Les taux d’intérêt, Juglar. Les innovations de rupture, Kondratiev vu par Schumpeter."),
    Q("Le troisième cycle de Kondratiev (1897-1942) est porté par…", ["le textile et la vapeur", "le chemin de fer", "l’électricité, le moteur à essence, la chimie et l’automobile", "l’informatique"], 2,
      "Électricité, moteur à essence, chimie, automobile : les innovations de la seconde révolution industrielle portent la 3e vague.",
      "Textile et vapeur : 1re vague. Chemin de fer : 2e. L’informatique viendrait après 1942."),
    Q("L’expansion s’oppose à…", ["la croissance", "la récession ou la dépression", "le développement", "l’inflation"], 1,
      "Expansion et récession sont les deux faces du court terme.",
      "La croissance n’est pas le contraire de l’expansion : c’est le même mouvement, vu sur le long terme."),
    Q("Le problème « technique » du passage micro → macro est…", ["de savoir si c’est raisonnable", "d’additionner les fonctions individuelles", "de mesurer le PIB", "de trouver des agents"], 1,
      "Technique, ou mathématique : il faut additionner des millions de fonctions individuelles.",
      "« Est-ce raisonnable ? » est le second problème, le problème *méthodologique*."),
    Q("Les cycles longs sont expliqués par Schumpeter par…", ["des chocs pétroliers", "des grappes d’innovations", "l’inflation", "les guerres"], 1,
      "Pour Schumpeter, une grande invention en entraîne d’autres : la grappe porte une longue vague.",
      "Chocs pétroliers, inflation ou guerres peuvent déclencher des crises, mais ils n’expliquent pas les cycles *longs* chez Schumpeter."),
    Q("Le développement économique est…", ["un phénomène quantitatif", "un phénomène qualitatif", "identique à la croissance", "la hausse des prix"], 1,
      "La croissance se mesure (hausse du PIB) : quantitatif. Le développement concerne la manière de vivre : qualitatif.",
      "« Identique à la croissance » est le piège classique : un pays peut produire plus sans que la population vive mieux."),
    Q("Le PIB passe de 400 à 412 milliards. Le taux de croissance est de…", ["12 %", "3 %", "0,3 %", "2,9 %"], 1,
      "`g = (412 − 400)/400 = 12/400 = 0,03`, soit 3 %.",
      "On divise par le PIB de **départ** (400), pas par celui d’arrivée (412), qui donnerait 2,9 %. Et 12 est la hausse en milliards, pas en %."),
    Q("Dans le schéma d’un cycle, la phase de « surchauffe » se situe…", ["juste avant le pic, au-dessus de la tendance", "au creux", "juste après le creux", "sous la tendance"], 0,
      "L’économie tourne trop vite : elle est au-dessus de sa tendance et approche de son maximum, juste avant la crise.",
      "Après le creux, c’est le *rétablissement* : l’activité repart, mais reste sous la tendance.")
  ],
  exos: []
});

addTheme({
  id: "i2", subject: "intro", num: "Séance 2", title: "La croissance économique",
  tag: "Hyperinflation, extensive ou intensive, Taylor, Ford, Toyota, Trente Glorieuses",
  ess: {
    une: "On peut produire plus de deux façons : **ajouter** des travailleurs et des machines, ou rendre chacun **plus efficace**. La première finit par buter sur le manque de bras, pas la seconde.",
    pts: [
      "**1914-1918** : l’État prend les commandes. **1922-1924** : hyperinflation en Allemagne, les prix doublent toutes les 48 heures.",
      "**Extensive** : plus de L, plus de K. **Intensive** : plus de A (productivité). Dans les années 20, les USA sont intensifs, l’Europe et le Japon extensifs.",
      "**Taylor** découpe le travail en gestes, **Ford** ajoute la chaîne et de hauts salaires, **Toyota** rend les ouvriers polyvalents.",
      "**Trente Glorieuses (1945-1973)** : 5 causes, 3 limites à connaître par cœur."
    ]
  },
  fiche: [
    H("Le choc de la Première Guerre mondiale (1914-1918)", "Pour gagner la guerre, l’État décide quoi produire. Les ménages se contentent du reste."),
    CH("", [
      ["L’État coordonne la production militaire", "", "c"],
      ["La consommation devient résiduelle", "les ménages ont ce qui reste"],
      ["Rationnement", "une quantité limitée par personne", "r"]
    ]),

    H("L’hyperinflation allemande (1922-1924)", "Trop de billets pour trop peu de marchandises : la monnaie ne vaut plus rien."),
    FIG("hyper"),
    CMP(
      { title: "Trois causes", items: ["**Pénuries** : la demande dépasse l’offre (D > O)", "**Création monétaire**", "Fin de la **convertibilité du mark en or**"] },
      { title: "Trois conséquences", items: ["Forte **récession** et climat de défiance", "**Ruine des classes moyennes**", "Route vers le **dirigisme** économique"] }
    ),
    EX("vivre avec des prix qui doublent tous les deux jours", "Un pain coûte 1 mark lundi, 2 mercredi, 4 vendredi, 8 dimanche. Au bout d’un mois, son prix est multiplié par plus de **30 000**. Celui qui avait des économies à la banque a tout perdu ; celui qui avait une maison ou de l’or a gardé sa richesse."),
    SRC("Ton cours écrit « DM » pour la monnaie allemande de 1922-1924. Le Deutsche Mark n’existe que depuis 1948. Écris simplement « le **mark** »."),

    H("Les années 20 : une croissance fragile", "On reconstruit, on achète à crédit, et tout s’arrête avec le krach de 1929."),
    P("Les besoins de la reconstruction dopent la demande, et le **crédit bon marché** la facilite. Le **krach de 1929** met fin à cette croissance : profonde dépression, puis second conflit mondial."),
    CMP(
      { title: "États-Unis : croissance intensive", items: [
        "L’Europe à reconstruire leur achète beaucoup",
        "Innovations de la seconde révolution industrielle : électricité, automobile",
        "**Organisation scientifique du travail** (OST)" ] },
      { title: "Europe et Japon : croissance extensive", items: [
        "Taylorisme et fordisme peu répandus",
        "On produit plus en ajoutant des facteurs",
        "Croissance **bornée** : les facteurs finissent par manquer" ] }
    ),

    H("Croissance extensive ou intensive", "Extensive : on ajoute des facteurs. Intensive : on les rend plus efficaces."),
    FM("Fonction de production (Cobb-Douglas)", "Y = A·K^α·L^β", "α et β disent à quel point chaque facteur compte dans la production.", [["Y", "production"], ["K", "capital : machines, bâtiments"], ["L", "travail"], ["A", "productivité totale des facteurs (la technologie)"]]),
    FIG("intens"),
    TB(["Pour produire plus, l’entreprise peut…", "Ce qui bouge", "Croissance"], [
      ["embaucher, ou faire faire des heures supplémentaires", "L ↑", "**extensive**"],
      ["acheter des machines **identiques** aux siennes", "K ↑", "**extensive**"],
      ["changer de technique, ou prendre un équipement **plus performant**", "A ↑", "**intensive**"]
    ]),
    FM("Productivité du travail", "Productivité = quantité produite / travail utilisé", "Même calcul pour le capital : quantité produite divisée par capital utilisé."),
    EX("un atelier de chaises", "10 ouvriers font 100 chaises par jour, soit 10 chacun. Avec 5 ouvriers de plus : 150 chaises, toujours 10 chacun, c’est **extensif**. Avec une meilleure scie : 150 chaises à 10 ouvriers, 15 chacun, c’est **intensif**."),
    CO("trap", "Acheter une machine n’est pas toujours intensif. **Identique** aux autres : extensif (K ↑). **Plus performante** : intensif (A ↑)."),

    H("Taylorisme, fordisme, toyotisme", "Trois façons d’organiser l’usine, et trois idées de l’ouvrier."),
    FIG("taylor"),
    TB(["Modèle", "Principe", "L’ouvrier"], [
      ["**Taylorisme** (OST)", "**double division du travail** : *horizontale* (une suite de tâches simples, une par ouvrier) et *verticale* (les ingénieurs conçoivent, les ouvriers exécutent)", "spécialisé, sans initiative"],
      ["**Fordisme** (Henry Ford, 1908)", "les deux divisions de Taylor + le **travail à la chaîne** + un salaire élevé (5 $ au lieu de 2 ou 3 $)", "spécialisé, mais bien payé"],
      ["**Toyotisme** (Taiichi Ōno, années 1950)", "décloisonnement des fonctions, salariés consultés et impliqués", "**polyvalent** et autonome"]
    ]),
    CH("Pourquoi Ford paie plus que les autres", [
      ["Un salaire presque doublé", "", "c"],
      ["Moins d’ouvriers qui partent", "le travail à la chaîne est pénible"],
      ["Des ouvriers qui consomment plus"],
      ["Des débouchés pour ses voitures", "", "v"]
    ]),
    SRC("**5 $ de l’heure, ou par jour ?** Ton cours écrit « 5 $/heure ». Historiquement, Ford a annoncé **5 $ par jour** en 1914, au lieu d’environ 2,30 $. À l’examen, écris « un salaire de 5 $, environ le double de l’habitude » : tu ne prends aucun risque."),

    H("Les Trente Glorieuses (1945-1973)", "Presque trente ans de forte croissance et de faible chômage, avec leurs défauts."),
    P("Un âge d’or : **forte croissance**, **faible chômage**, naissance de la **société de consommation**."),
    CMP(
      { title: "5 causes", items: ["Hausse de la **productivité**", "**Baby boom** : plus de bras, plus de consommateurs", "**Locomotive américaine**", "**Commerce international** (GATT)", "**Stabilité monétaire** (Bretton Woods)"] },
      { title: "3 limites", items: ["**Inflation** : spirale salaire-prix-salaire, politiques expansionnistes, transferts de revenus, masse monétaire en hausse, dévaluations", "Hausse des **inégalités**", "Dégradation de l’**environnement**"] }
    ),
    DEF("Plan Marshall", "Programme américain de reconstruction de l’Europe, annoncé le **5 juin 1947** à Harvard par le secrétaire d’État George Marshall : des **crédits**, à condition d’acheter de l’**équipement américain**.", "au lieu de réclamer à l’Allemagne des réparations qu’elle ne pourrait pas payer, les États-Unis financent la reconstruction, et leurs usines tournent. Tout le monde y gagne."),
    CH("La spirale salaire-prix-salaire", [
      ["Les salaires augmentent", "", "c"],
      ["Produire coûte plus cher"],
      ["Les prix montent", "", "r"],
      ["Les salariés demandent une nouvelle hausse", "et on recommence"]
    ]),
    CO("trap", "Ton cours écrit « GATT puis OMC » dans les causes. L’**OMC** date de 1995 : pendant les Trente Glorieuses, seul le **GATT** (1947) existe.")
  ],
  keys: [
    ["Hyperinflation allemande", "1922-1924 · prix × 2 toutes les 48 h"],
    ["Ses 3 causes", "pénuries (D > O) · création monétaire · fin du mark convertible en or"],
    ["Fonction de production", "`Y = A·K^α·L^β` · extensive : L ou K ↑ · intensive : A ↑"],
    ["Fordisme", "1908 · chaîne · 5 $ au lieu de 2-3 $"],
    ["Toyotisme", "années 1950 · Taiichi Ōno · polyvalence, autonomie"],
    ["Plan Marshall", "discours du 5 juin 1947 à Harvard"],
    ["Trente Glorieuses", "1945-1973"],
    ["Leurs 5 causes", "productivité · baby boom · locomotive US · commerce international · stabilité monétaire"],
    ["Leurs 3 limites", "inflation · inégalités · environnement"]
  ],
  todo: [
    "Décrire les effets de la guerre sur l’économie (État, rationnement)",
    "Expliquer l’hyperinflation allemande : causes et conséquences",
    { x: "Distinguer croissance intensive et extensive avec `Y = A·K^α·L^β`", was: "Distinguer croissance intensive et extensive avec Y = A·F(K, L)" },
    "Expliquer pourquoi les USA sont intensifs et l’Europe extensive dans les années 20",
    "Définir taylorisme, fordisme, toyotisme",
    { x: "Expliquer pourquoi Ford payait 5 $, le double de l’habitude", was: "Expliquer pourquoi Ford payait 5 $/h" },
    "Expliquer le plan Marshall (date, condition, intérêt)",
    "Citer les 5 causes et les limites des Trente Glorieuses",
    "Calculer une productivité du travail"
  ],
  cards: [
    K("Effets de la **1ʳᵉ Guerre mondiale** sur l’économie ?", "L’**État** coordonne la production militaire ; la consommation devient une variable **résiduelle** ⇒ **rationnement**."),
    K("**Hyperinflation allemande** : dates et causes ?", "1922-1924. Causes : pénuries (D > O), **création monétaire**, suspension de la convertibilité du mark en or."),
    K("Vitesse de l’hyperinflation allemande ?", "Les prix **doublent toutes les 48 h**."),
    K("**Conséquences** de l’hyperinflation allemande ?", "Forte récession et défiance, **ruine des classes moyennes**, route vers le **dirigisme** économique."),
    K("Pourquoi la croissance des années 20 est-elle **fragile** ?", "Reconstruction portée par le crédit bon marché, elle s’arrête avec le **krach de 1929** (3e phase du cycle de Kondratiev)."),
    K("**Croissance extensive** ?", "On ajoute des facteurs : plus de travail (L) ou plus de machines identiques (K). Elle s’arrête quand les facteurs manquent."),
    K("**Croissance intensive** ?", "On rend les facteurs plus efficaces (A ↑) : nouvelle technique, équipement plus performant."),
    K("**Fonction de production** ?", "`Y = A·K^α·L^β` (Cobb-Douglas) : K le capital, L le travail, **A la productivité totale des facteurs** (la technologie)."),
    K("Pourquoi la croissance US des années 20 est **intensive** ?", "Demande de reconstruction de l’Europe, innovations de la 2e révolution industrielle (électricité, auto) et **OST**."),
    K("Pourquoi l’Europe est **extensive** dans les années 20 ?", "Taylorisme et fordisme peu diffusés : le PIB augmente par le volume des facteurs, bornée par leur disponibilité."),
    K("**Taylorisme** ?", "OST reposant sur la **double division** du travail : **horizontale** (parcellisation des tâches) et **verticale** (conception / exécution)."),
    K("**Fordisme** ?", "Henry Ford, 1908 : les deux divisions du travail de Taylor + **travail à la chaîne** + salaire élevé (5 $), pour garder les ouvriers et créer des débouchés."),
    K("Pourquoi Ford payait-il **5 $**, environ le double de l’habitude ?", "Pour éviter les départs (la chaîne est pénible) et pour que ses ouvriers **consomment** : ce sont des débouchés.", "Pourquoi Ford payait **5 $/h** ?"),
    K("**Toyotisme** ?", "Méthode japonaise des années 50 (Taiichi Ōno, Toyota) : travailleurs **polyvalents**, autonomes, plus d’initiative ; décloisonnement des fonctions."),
    K("**Trente Glorieuses** ?", "1945-1973 : forte croissance, faible chômage, naissance de la **société de consommation**."),
    K("**Plan Marshall** ?", "Discours du **5 juin 1947** à Harvard. Des crédits américains pour reconstruire l’Europe, à condition d’acheter de l’**équipement américain**. Utile aux deux côtés."),
    K("Les **5 causes** des Trente Glorieuses ?", "Productivité · baby boom · locomotive américaine · commerce international (GATT) · stabilité monétaire."),
    K("Les **limites** des Trente Glorieuses ?", "**Inflation** (spirale salaire-prix, expansion, transferts, masse monétaire, dévaluations), **inégalités**, **environnement**."),
    K("**Productivité du travail** ?", "Quantité produite divisée par quantité de travail utilisée. 100 chaises pour 10 ouvriers : 10 chaises chacun."),
    K("Acheter des machines : croissance **extensive ou intensive** ?", "Cela dépend. Machines **identiques** : extensive (K ↑). Machines **plus performantes** : intensive (A ↑)."),
    K("La **spirale salaire-prix-salaire** ?", "Les salaires montent → produire coûte plus cher → les prix montent → les salariés réclament une hausse, et ça recommence.")
  ],
  quiz: [
    Q("L’hyperinflation allemande de 1922-1924 est déclenchée notamment par…", ["un excès d’épargne", "des pénuries (D > O) et la création monétaire", "un excédent commercial", "la nationalisation des banques"], 1,
      "Trop peu de marchandises et trop de monnaie : les prix s’envolent. La fin de la convertibilité du mark en or a retiré la dernière limite à la création de billets.",
      "L’excès d’épargne ferait plutôt *baisser* les prix. L’hyperinflation vient toujours d’un excès de monnaie face à la production."),
    Q("Une croissance **intensive** repose surtout sur…", ["l’augmentation du travail", "l’augmentation du capital en volume", "l’augmentation de la productivité (A)", "l’augmentation de la population"], 2,
      "Intensive : les mêmes facteurs produisent plus, parce que A augmente.",
      "Le capital *en volume* (plus de machines identiques), c’est de l’extensif. Ce qui compte est l’efficacité, pas la quantité."),
    Q("Pendant les années 20, la croissance européenne était plutôt…", ["intensive", "extensive", "nulle", "fondée sur l’OST"], 1,
      "Taylor et Ford sont peu copiés en Europe : on produit plus en ajoutant des bras et des machines.",
      "« Fondée sur l’OST » décrit les États-Unis de la même époque."),
    Q("La division **verticale** du travail (Taylor) sépare…", ["les tâches simples entre ouvriers", "la conception et l’exécution", "les entreprises du marché", "les salaires et les profits"], 1,
      "Verticale : en haut on conçoit (ingénieurs), en bas on exécute (ouvriers).",
      "Séparer les tâches *entre ouvriers*, c’est la division **horizontale**. Pense à une hiérarchie (verticale) et à une chaîne (horizontale)."),
    Q("Quelle méthode est d’origine japonaise ?", ["Le taylorisme", "Le fordisme", "Le toyotisme", "Le mercantilisme"], 2,
      "Le toyotisme est né dans les usines Toyota avec Taiichi Ōno, dès les années 1950 : ouvriers polyvalents et consultés.",
      "Le mercantilisme n’est pas une méthode de travail : c’est une doctrine économique (séance 5)."),
    Q("Le plan Marshall prévoyait que les crédits servent à…", ["payer des réparations", "acheter l’équipement importé des USA", "rembourser le FMI", "financer l’armée"], 1,
      "Les crédits devaient payer de l’équipement importé des États-Unis : l’aide revient en commandes aux usines américaines.",
      "Les réparations sont justement ce que le plan Marshall évite d’imposer à l’Allemagne."),
    Q("Laquelle n’est PAS une cause des Trente Glorieuses ?", ["Le baby boom", "La stabilité monétaire", "La locomotive américaine", "L’hyperinflation"], 3,
      "L’hyperinflation est un épisode allemand de 1922-1924, bien avant.",
      "L’*inflation* est une **limite** des Trente Glorieuses, pas une cause. Relis le « n’est PAS »."),
    Q("Pourquoi Henry Ford paie-t-il ses ouvriers 5 $, environ le double de l’habitude ?", ["Pour imiter Taylor", "Pour limiter les départs et soutenir la consommation", "Parce que la loi l’impose", "Pour réduire la productivité"], 1,
      "Le travail à la chaîne est pénible : un bon salaire retient les ouvriers, et leur permet d’acheter ce qu’ils fabriquent.",
      "Aucune loi ne l’obligeait. C’est un calcul : payer plus pour produire et vendre plus.",
      "Pourquoi Henry Ford paie-t-il 5 $/h ?"),
    Q("Les Trente Glorieuses correspondent à la période…", ["1914-1945", "1945-1973", "1973-1990", "1929-1939"], 1,
      "De la fin de la guerre au premier choc pétrolier : 1945-1973.",
      "Elles ne durent que 28 ans : « trente » est un arrondi. 1973 est la date de rupture à retenir."),
    Q("10 ouvriers fabriquent 100 chaises par jour. Avec un nouvel outil, ils en font 150. Il s’agit d’une croissance…", ["extensive, car la production augmente", "intensive, car la productivité passe de 10 à 15 par ouvrier", "extensive, car on a acheté du capital", "nulle, car le nombre d’ouvriers est le même"], 1,
      "Même nombre d’ouvriers, plus de chaises chacun : la productivité monte de 10 à 15.",
      "Un nouvel outil *plus performant* fait monter A. Il aurait fallu acheter des outils identiques pour parler d’extensif."),
    Q("Laquelle est une **limite** des Trente Glorieuses ?", ["Le baby boom", "L’inflation", "La stabilité monétaire", "Le commerce international"], 1,
      "Trois limites : inflation (spirale salaire-prix), inégalités, dégradation de l’environnement.",
      "Les trois autres réponses sont des **causes**. Avec la question voisine « laquelle n’est pas une cause », c’est l’inverse : lis bien.")
  ],
  exos: []
});

addTheme({
  id: "i3", subject: "intro", num: "Séance 3", title: "Les crises économiques",
  tag: "Quatre types de crises, 1873, 1929, 1973, les subprimes",
  ess: {
    une: "Une crise suit toujours le même chemin, mais pas avec les mêmes symptômes : en 1929 on n’arrive plus à **vendre** et les prix baissent, en 1973 produire coûte trop **cher** et les prix montent.",
    pts: [
      "**Quatre phases** : déclenchement, propagation, généralisation, mondialisation.",
      "**Crise classique** (1873, 1929) : surproduction, donc récession et **déflation**.",
      "**Crise de productivité** (1973) : récession et **inflation**, la stagflation.",
      "**2008** : des prêts risqués, une bulle immobilière, puis tout le système bancaire."
    ]
  },
  fiche: [
    H("D’où vient le choc ?", "De l’extérieur, comme une guerre ou un virus, ou du système lui-même."),
    TB(["Choc", "Origine", "Exemples"], [
      ["**Exogène**", "vient du dehors", "guerre, crise agricole, COVID-19"],
      ["**Endogène**", "vient du fonctionnement du système", "trop de production, trop de dettes, spéculation"]
    ]),

    H("Quatre types de crises", "Regarde ce que font les prix : c’est le moyen le plus rapide de reconnaître une crise."),
    TB(["Type", "Cause", "Symptômes", "Exemple"], [
      ["**Frumentaire**", "de mauvaises récoltes : le grain manque", "le pain est rare et cher", "1789"],
      ["**Mixte**", "à la fois agricole et industrielle, au début du capitalisme", "", ""],
      ["**Classique**", "**surproduction** : l’offre dépasse la demande (O > D)", "récession + **déflation**", "1873-1896, 1929"],
      ["**De productivité et de rentabilité**", "les marges de profit et la productivité baissent", "récession + **inflation**", "1973"]
    ]),
    CH("Les 4 phases d’une crise", [
      ["1. Déclenchement", "un krach, une pénurie", "c"],
      ["2. Propagation", "aux autres secteurs"],
      ["3. Généralisation", "toute l’économie recule : récession", "r"],
      ["4. Mondialisation", "les autres pays suivent", "r"]
    ]),
    TB(["", "1929", "1973"], [
      ["Le problème", "on n’arrive plus à **vendre**", "produire coûte trop **cher**"],
      ["Les prix", "baissent : **déflation**", "montent : **inflation**"],
      ["C’est une crise…", "de la **demande**, crise classique", "de l’**offre**, crise de productivité"]
    ]),
    CO("trap", "Dans une copie, « la crise fait baisser les prix » est vrai pour 1873 et 1929, **faux pour 1973**. Précise toujours de quelle crise tu parles."),

    H("Quatre mots pour parler des prix", "Désinflation et déflation se ressemblent, mais dans la première les prix montent encore."),
    TB(["Mot", "Sens", "Exemple"], [
      ["**Inflation**", "hausse du niveau général des prix", "+ 5 % par an (la France avant 1929)"],
      ["**Désinflation**", "les prix montent encore, mais **moins vite**", "de + 5 % à + 2 % (le Royaume-Uni avant 1929)"],
      ["**Déflation**", "les prix **baissent**", "− 3 % (crises classiques)"],
      ["**Hyperinflation**", "hausse extrêmement rapide, la monnaie perd toute valeur", "× 2 toutes les 48 h (l’Allemagne)"]
    ]),

    H("La Grande Dépression (1873-1896)", "La première crise classique : l’industrie lourde produit plus que ce que les gens peuvent acheter."),
    CH("", [
      ["Surproduction dans l’industrie lourde", "et revenus mal répartis", "c"],
      ["Les gros profits nourrissent la spéculation"],
      ["Krach boursier aux USA, 1873", "déclenchement", "r"],
      ["Les USA achètent moins à l’Europe", "propagation"],
      ["Guerre économique entre pays", "mondialisation", "r"]
    ]),
    UL("**Déflation** : la demande est faible, donc les prix baissent.",
       "**Récession** : faillites et explosion du chômage.",
       "Elle marque la fin du 2e cycle de Kondratiev."),

    H("La crise de 1929", "Une bulle éclate à New York, et la crise gagne le monde entier."),
    P("**Avant le krach.** L’Europe a des monnaies instables. Les États-Unis vivent leurs « années folles » : ils prêtent au monde entier, salaires et profits augmentent, et cette épargne part en **spéculation boursière**."),
    DEF("Bulle spéculative", "Les actions sont **surcotées** par rapport à la valeur réelle des entreprises. Les profits montent moins vite que les cours : l’action finit par rapporter **moins que le taux d’intérêt** des banques.", "on n’achète plus parce que l’entreprise gagne de l’argent, mais parce qu’on pense revendre plus cher demain."),
    FIG("bulle"),
    CH("De Wall Street à la rue", [
      ["La Banque d’Angleterre relève son taux d’escompte", "un placement en banque rapporte plus qu’une action", "c"],
      ["Jeudi noir, 24 octobre 1929", "vente massive, les cours s’effondrent", "r"],
      ["Crise monétaire, puis bancaire", "1 352 banques en faillite en 1930", "r"],
      ["Faillites d’entreprises, chômage"],
      ["Crise de confiance", "chacun court retirer son argent"],
      ["Plus de la moitié de la richesse américaine disparaît", "", "r"]
    ]),
    TB(["Comment la crise passe les frontières", "Mécanisme"], [
      ["**Les banques**", "les banques européennes sont endettées auprès des banques américaines"],
      ["**Le protectionnisme**", "chaque pays ferme ses frontières pour protéger ses entreprises : tout le monde vend moins, c’est un **cercle vicieux**"],
      ["**La confiance**", "la méfiance envers le capitalisme s’installe"]
    ]),

    H("Les subprimes (2008)", "Des prêts à des ménages fragiles, sur des maisons censées toujours prendre de la valeur."),
    DEF("Subprime", "Prêt immobilier **à risque** : un taux fixe promotionnel pendant 1, 3 ou 5 ans, puis un taux **variable** (taux directeur de la FED + forte prime de risque).", "on attire l’emprunteur avec un petit taux, et la vraie facture arrive après."),
    FIG("subprimes"),
    P("En principe, lors d’une crise de confiance, les banques centrales **injectent des liquidités** et l’accès aux marchés est réglementé. Quand ces règles se relâchent, le risque devient **systémique** : une panique boursière finit par toucher l’économie réelle."),

    H("La crise de 1973-1974", "Le pétrole devient cinq fois plus cher : les prix montent et l’économie ralentit en même temps."),
    P("**Avant le choc**, la croissance est déjà inflationniste et les profits des entreprises diminuent."),
    FIG("c1973"),
    TB(["Phase", "Ce qui se passe"], [
      ["**Déclenchement**", "pénurie : le baril passe de **3 $ (1973) à 15 $ (1974)**"],
      ["**Contagion**", "les coûts montent, la consommation baisse. Pas de dépression, mais une croissance plus faible, car le pétrole avale une grande part des dépenses"],
      ["**Généralisation**", "tous les pays sont touchés de la même façon : **choc symétrique**"]
    ]),
    DEF("Stagflation", "Accélération **simultanée** de l’inflation et du chômage (années 1970).", "d’habitude, quand le chômage monte, les prix se calment. Là, les deux montent ensemble."),
    DEF("Crise de l’offre", "Les débouchés ne manquent pas. Ce qui manque, ce sont les **disponibilités financières des entreprises** pour investir.", "les clients sont là, mais les entreprises n’ont plus l’argent pour produire plus."),
    SRC("**Le prix du baril.** Ton cours donne 15 $ en 1974. La plupart des sources parlent d’environ 12 $. Pour l’examen, garde les chiffres du cours.")
  ],
  keys: [
    ["Les 4 phases", "déclenchement · propagation · généralisation · mondialisation"],
    ["Crise frumentaire", "1789"],
    ["Crise classique", "O > D · récession + déflation"],
    ["Crise de productivité", "récession + inflation · 1973"],
    ["Grande Dépression", "1873-1896 · 1re crise classique · krach aux USA en 1873"],
    ["Jeudi noir", "24 octobre 1929 · krach de Wall Street"],
    ["Faillites bancaires de 1930", "1 352 banques"],
    ["Richesse américaine disparue", "plus de la moitié (crise de 1929)"],
    ["Choc pétrolier", "baril : 3 $ (1973) → 15 $ (1974)"],
    ["Stagflation", "inflation + chômage · années 70"]
  ],
  todo: [
    "Distinguer chocs exogènes et endogènes",
    "Citer et illustrer les 4 types de crises",
    "Décrire les 4 phases d’une crise",
    "Expliquer la Grande Dépression (causes, phases, symptômes)",
    "Raconter 1929 : contexte, bulle, jeudi noir, propagation, internationalisation",
    "Expliquer les subprimes de 2008 étape par étape",
    "Expliquer la crise de 1973 : choc pétrolier, stagflation, crise de l’offre",
    "Opposer déflation (1873, 1929) et inflation (1973)",
    "Comparer 1929 et 1973 : problème, prix, type de crise",
    "Distinguer inflation, désinflation, déflation et hyperinflation avec un exemple chiffré"
  ],
  cards: [
    K("Choc **exogène** ou **endogène** : quelle différence ?", "Exogène : venu du dehors (guerre, crise agricole, COVID-19). Endogène : produit par le système lui-même (surproduction, spéculation).", "Chocs **exogènes** vs **endogènes** ?"),
    K("Les **4 types** de crises ?", "Frumentaires (1789) · mixtes (capitalisme naissant) · classiques (surproduction) · de productivité et de rentabilité (1973)."),
    K("**Crise classique** ?", "Crise de **surproduction** (O > D) : **récession et déflation**. 1873-1896 et 1929."),
    K("**Crise de productivité et de rentabilité** ?", "Les marges de profit et la productivité baissent : **récession et inflation** (stagflation). Exemple : 1973."),
    K("Les **4 phases** d’une crise ?", "Déclenchement ⇒ propagation aux autres secteurs ⇒ généralisation à l’économie (récession) ⇒ mondialisation."),
    K("**Grande Dépression** : dates et causes ?", "1873-1896, première crise classique. Surproduction dans l’industrie lourde, mauvaise répartition des revenus, profits nourrissant la spéculation."),
    K("Grande Dépression : **déclenchement et propagation** ?", "Krach boursier aux **USA (1873)**, puis baisse des importations en provenance d’Europe, puis guerre économique."),
    K("Grande Dépression : **symptômes** ?", "**Déflation** (la faible demande fait baisser les prix) et **récession** (faillites, chômage)."),
    K("Situation monétaire de l’Europe avant **1929** ?", "Royaume-Uni : désinflation (les prix montent moins vite). France : inflation. Allemagne : hyperinflation."),
    K("**Bulle spéculative** des années 20 aux USA ?", "Les actions sont surcotées : les cours montent plus vite que les profits, au point de rapporter moins que le taux d’intérêt des banques. On achète pour revendre plus cher."),
    K("**Jeudi noir** ?", "24 octobre 1929 : krach de Wall Street, vente massive d’actions, effondrement des cours."),
    K("**Propagation** de la crise de 1929 ?", "Crise boursière ⇒ monétaire ⇒ bancaire (1 352 faillites en 1930) ⇒ faillites d’entreprises, chômage ⇒ crise de confiance (ruée) ⇒ plus de la moitié de la richesse US détruite."),
    K("**Internationalisation** de la crise de 1929 ?", "Interdépendance des banques (dettes européennes envers les USA), **protectionnisme** américain, méfiance envers le capitalisme."),
    K("**Subprime** ?", "Prêt immobilier **à risque** : taux fixe promotionnel pendant 1 à 5 ans, puis **variable** (taux de la FED + forte prime de risque)."),
    K("**Mécanisme** de la crise des subprimes ?", "Prêts à des personnes peu solvables ⇒ bulle immobilière et de crédit ⇒ hausse des mensualités et baisse de la valeur des biens ⇒ défauts en masse ⇒ crise des banques ⇒ chute des prix."),
    K("**Choc pétrolier de 1973** : chiffres ?", "Le baril passe de **3 $ (1973) à 15 $ (1974)**."),
    K("**Stagflation** ?", "Accélération simultanée de l’**inflation** et du **chômage** (années 70)."),
    K("Pourquoi la crise de 1973 est une **crise de l’offre** ?", "Les débouchés ne manquent pas : l’insuffisance de l’investissement vient du manque de disponibilités financières des entreprises (profits en baisse), pas de la demande."),
    K("**1929 ou 1973** : que font les prix, et pourquoi ?", "1929 : ils **baissent**, car on n’arrive plus à vendre (crise de la demande). 1973 : ils **montent**, car produire coûte plus cher (crise de l’offre)."),
    K("**Désinflation** et **déflation** : donne un exemple chiffré.", "Désinflation : les prix passent de + 5 % à + 2 % par an, ils montent encore. Déflation : − 3 %, ils baissent."),
    K("Que font les **banques centrales** lors d’une crise de confiance ?", "Elles **injectent des liquidités** pour que l’on puisse continuer à emprunter. L’accès aux marchés est aussi plus réglementé.")
  ],
  quiz: [
    Q("Une crise de surproduction avec déflation est une crise…", ["frumentaire", "classique", "de productivité", "mixte"], 1,
      "Crise classique : on a trop produit (O > D), les prix baissent (déflation) et l’activité recule.",
      "Une crise de productivité donne l’inverse pour les prix : ils montent. Déflation, donc classique."),
    Q("La Grande Dépression a commencé en…", ["1789", "1873", "1929", "1973"], 1,
      "Le krach américain de 1873 déclenche la Grande Dépression, qui dure jusqu’en 1896.",
      "Ne confonds pas la « Grande **Dépression** » du cours (1873-1896) et la « Grande **Crise** » de 1929."),
    Q("Le jeudi noir correspond au…", ["24 octobre 1929", "5 juin 1947", "15 août 1971", "1er janvier 1999"], 0,
      "Jeudi 24 octobre 1929 : krach de Wall Street.",
      "5 juin 1947 : discours de Marshall. 1971 : fin de la convertibilité du dollar. 1er janvier 1999 : naissance de la BCE."),
    Q("En 1930, combien de banques américaines ont fait faillite selon le cours ?", ["352", "1 352", "13 520", "135"], 1,
      "1 352 banques, chiffre du cours pour 1930.",
      "Un chiffre précis se retient ou s’évite. Si tu hésites à l’examen, écris « plus d’un millier de banques »."),
    Q("La stagflation est…", ["inflation et chômage simultanés", "déflation et croissance", "inflation et plein-emploi", "récession et baisse des prix"], 0,
      "L’économie cale, le chômage monte, et pourtant les prix augmentent aussi.",
      "« Récession et baisse des prix », c’est la crise classique. Ce qui surprend dans les années 1970, c’est que les prix *montent*."),
    Q("Le choc pétrolier de 1973-1974 fait passer le baril de…", ["1 $ à 5 $", "3 $ à 15 $", "10 $ à 30 $", "15 $ à 60 $"], 1,
      "3 $ en 1973, 15 $ en 1974 selon ton cours : multiplié par cinq.",
      "D’autres sources disent environ 12 $. À l’examen, garde les chiffres du cours."),
    Q("Un subprime est un prêt immobilier…", ["à taux fixe garanti par l’État", "à risque, à taux révisable majoré d’une prime de risque", "réservé aux entreprises", "sans intérêt"], 1,
      "Un taux d’appel fixe et bas, puis un taux variable augmenté d’une prime de risque : la mensualité s’envole.",
      "« Subprime » ne veut pas dire garanti ni avantageux : c’est un prêt à un emprunteur *moins* sûr que les autres."),
    Q("La crise de 1973 est surtout une crise…", ["de la demande", "de l’offre", "de surproduction", "agricole"], 1,
      "Les clients sont là. Ce sont les entreprises qui n’ont plus les moyens de produire et d’investir : crise de l’offre.",
      "Surproduction et manque de demande décrivent 1929, pas 1973."),
    Q("Dans la crise de 1929, la propagation internationale passe notamment par…", ["l’interdépendance des banques et le protectionnisme", "la hausse des salaires", "la nationalisation du pétrole", "la création de l’euro"], 0,
      "Les banques européennes devaient de l’argent aux banques américaines, et chaque pays s’est protégé par des barrières : la crise a voyagé par ces deux canaux.",
      "Pense « banques et frontières ». Le pétrole appartient à 1973, l’euro à 1999."),
    Q("Le symptôme d’une crise classique est…", ["la déflation", "l’inflation", "la stagflation", "l’hyperinflation"], 0,
      "Trop d’offre pour trop peu de demande : pour vendre, on baisse les prix. C’est la déflation.",
      "Inflation et stagflation appartiennent à 1973. L’hyperinflation, à l’Allemagne des années 1920."),
    Q("Le taux d’inflation passe de 6 % à 3 % par an. Les prix…", ["baissent : c’est une déflation", "montent moins vite : c’est une désinflation", "ne bougent plus", "montent plus vite : c’est une inflation"], 1,
      "Les prix montent encore de 3 % par an, mais plus lentement qu’avant.",
      "Un taux qui baisse n’est pas un prix qui baisse. Pour une déflation, il faudrait un taux *négatif*."),
    Q("Pourquoi les remèdes habituels échouent-ils après 1973 ?", ["Parce que les prix baissent", "Parce qu’inflation et chômage montent ensemble : relancer aggrave l’un, freiner aggrave l’autre", "Parce que l’État n’intervient plus", "Parce que le dollar est convertible en or"], 1,
      "Relancer la demande nourrit l’inflation, la freiner augmente le chômage : chaque outil soigne un mal et aggrave l’autre.",
      "Le dollar n’est justement *plus* convertible depuis 1971. Et l’État n’a pas arrêté d’intervenir : ses outils ne marchent plus.")
  ],
  exos: []
});
