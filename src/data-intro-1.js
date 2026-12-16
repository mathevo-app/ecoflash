/* ============ INTRO À L'ANALYSE ÉCONOMIQUE — Séances 1 à 3 ============ */

addTheme({
  id: "i1", subject: "intro", num: "Séance 1", title: "Les cycles économiques",
  tag: "Micro / macro · croissance · cycle type · Kitchin, Juglar, Kuznets, Kondratiev",
  fiche: [
    H("Deux approches"),
    CMP(
      { title: "Microéconomie", items: [
        "Explique les phénomènes à partir des **comportements individuels**",
        "Modèles à nombreux agents (concurrence parfaite ou imparfaite : monopole, duopole, oligopole)",
        "Ou à 2 agents qui « négocient » le prix" ] },
      { title: "Macroéconomie", items: [
        "Analyse l’économie d’un pays **de façon globale**",
        "Relations entre **agrégats** : PIB, PNB, emploi, masse monétaire…" ] }
    ),
    P("**Deux problèmes du passage micro → macro** : (1) **technique** : additionner les fonctions individuelles pour obtenir des relations globales ; (2) **méthodologique** : est-il possible et raisonnable de raisonner en agrégats indépendamment de la micro ?"),
    H("Croissance, expansion, développement"),
    UL("**PIB** : agrégat des comptes nationaux qui mesure le niveau de production (l’activité économique). Ses observations dans le temps donnent la croissance.",
       "**Croissance** : à long terme. **Expansion** : à court terme, par opposition à la **récession** ou la dépression.",
       "**Développement** : phénomène **qualitatif**. La croissance est un phénomène **quantitatif** (hausse du revenu national)."),
    H("Les facteurs de croissance"),
    TB(["Facteur", "Idée du cours"], [
      ["**Progrès technique**", "Seul capable de rendre l’économie plus productive"],
      ["**PIB par tête initial**", "Plus un pays est riche au départ, moins il croît vite. Les pays pauvres croissent plus vite : **rattrapage**"],
      ["**Rôle de l’État**", "La **taille** du gouvernement compte peu, la **qualité** de son intervention compte beaucoup"],
      ["**Libertés**", "D’entreprendre, de circuler, des idées, des biens. Allemagne ou Corée divisées : l’économie de marché a mieux réussi que la planification"],
      ["**Autres**", "Richesses naturelles, population, innovation, investissement, connaissance, cohérence du développement"]
    ]),
    H("Le cycle économique"),
    P("Le **cycle type** est une construction théorique, il n’existe jamais tel quel : maximum ⇒ **contraction** ⇒ creux ⇒ **expansion** ⇒ l’économie devient « prospère » quand elle dépasse le pic précédent."),
    P("**Deux familles de théories du cycle** : (1) celles qui l’expliquent par des phénomènes **monétaires et financiers** ; (2) celles qui cherchent la cause dans la **mauvaise coordination des décisions individuelles** (niveau de production)."),
    TB(["Cycle", "Durée", "À retenir"], [
      ["**Kitchin**", "3 à 5 ans", "Cycle **court**, décelé en **1923** sur l’économie américaine. Prix, taux d’intérêt, **stocks** des entreprises. Explications peu claires"],
      ["**Juglar**", "7 à 11 ans (moyenne 8)", "**Cycle d’affaires**. Variables financières, taux d’intérêt, prix. Clément Juglar (1819-1905), français. Se superpose à Kitchin"],
      ["**Kuznets**", "15 à 25 ans", "Concerne les **taux de croissance** de la production plutôt que les variables elles-mêmes. Simon Kuznets, **Nobel 1971**"],
      ["**Kondratiev**", "45 à 70 ans", "Le plus long et le plus célèbre. **Schumpeter** en identifie **3** dans les deux derniers siècles"]
    ]),
    H("Les cycles de Kondratiev et les grappes d’innovations"),
    TL([
      { d: "1780-1842", h: "1er cycle · débuts de la révolution industrielle", p: "Textile, métallurgie, agriculture. Charbon et vapeur comme énergies nouvelles." },
      { d: "1842-1897", h: "2e cycle · chemin de fer", p: "L’usage de la vapeur dans les transports, surtout le chemin de fer, relance le cycle." },
      { d: "1897-1942", h: "3e cycle · seconde révolution industrielle", p: "Électricité, moteur à essence, chimie, automobile." }
    ]),
    UL("**Schumpeter** : les **grappes d’innovations** sont à l’origine des cycles longs.",
       "Population mondiale : environ **1 milliard (1800)** à environ **7 milliards (2010)**. Le progrès technique est **continu et cumulatif** seulement depuis la révolution industrielle.")
  ],
  keys: [
    ["Kitchin", "3-5 ans · décelé en 1923 · stocks, prix, taux"],
    ["Juglar", "7-11 ans (moy. 8) · cycle d’affaires"],
    ["Kuznets", "15-25 ans · taux de croissance · Nobel 1971"],
    ["Kondratiev", "45-70 ans · Schumpeter identifie 3 cycles"],
    ["Kondratiev n°1", "1780-1842 · vapeur, charbon, textile"],
    ["Kondratiev n°2", "1842-1897 · chemin de fer"],
    ["Kondratiev n°3", "1897-1942 · électricité, moteur à essence, chimie, auto"],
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
    "Expliquer le rôle de Schumpeter (grappes d’innovations)"
  ],
  cards: [
    K("**Micro** vs **macro** ?", "Micro : phénomènes expliqués par les **comportements individuels**. Macro : économie d’un pays vue globalement, via des **agrégats** (PIB, emploi, masse monétaire…)."),
    K("Les **2 problèmes** du passage micro → macro ?", "**Technique** : additionner les fonctions individuelles. **Méthodologique** : est-il raisonnable de raisonner en agrégats indépendamment de la micro ?"),
    K("**PIB** ?", "Agrégat des comptes nationaux qui mesure le niveau de production (l’activité économique) d’un pays."),
    K("**Croissance** vs **expansion** ?", "Croissance : long terme. Expansion : court terme, par opposition à la récession ou la dépression."),
    K("**Croissance** vs **développement** ?", "Croissance : phénomène **quantitatif** (hausse du PIB). Développement : phénomène **qualitatif**."),
    K("Quel facteur rend vraiment une économie plus productive ?", "Le **progrès technique**."),
    K("Effet du **PIB par tête initial** sur la croissance ?", "Plus un pays est riche au départ, moins il croît vite. Les pays pauvres croissent plus vite et **rattrapent** les riches."),
    K("Rôle de l’**État** dans la croissance ?", "La **taille** du gouvernement a peu d’importance, la **qualité** de son intervention en a beaucoup."),
    K("Rôle des **libertés** (exemples) ?", "Liberté d’entreprendre, de circuler, des idées et des biens. Allemagne, Corée : l’économie de marché a surpassé l’économie planifiée."),
    K("Le **cycle type** ?", "Construction théorique : maximum ⇒ contraction ⇒ creux ⇒ expansion ⇒ nouveau pic plus haut que le précédent (« prospérité »)."),
    K("Les **2 familles** de théories du cycle ?", "Monétaires et financières, **ou** mauvaise coordination des décisions individuelles (affectant la production)."),
    K("Cycle **Kitchin** ?", "**3 à 5 ans**. Cycle court décelé en **1923** sur les États-Unis : prix, taux d’intérêt, stocks. Explications peu claires."),
    K("Cycle **Juglar** ?", "**7 à 11 ans** (moyenne 8). « Cycle d’affaires » : variables financières, taux, prix. Clément Juglar (1819-1905)."),
    K("Cycle **Kuznets** ?", "**15 à 25 ans**. Porte sur les **taux de croissance** de la production. Simon Kuznets, Nobel 1971."),
    K("Cycle **Kondratiev** ?", "**45 à 70 ans**. Le plus long et le plus célèbre, étudié par **Schumpeter** qui en identifie trois."),
    K("Les **3 cycles de Kondratiev** (dates et innovations) ?", "1780-1842 : textile, métallurgie, vapeur, charbon. 1842-1897 : chemin de fer. 1897-1942 : électricité, moteur à essence, chimie, automobile."),
    K("**Schumpeter** et les cycles ?", "Les **grappes d’innovations** sont à l’origine des cycles longs de croissance.")
  ],
  quiz: [
    Q("Le cycle Juglar dure en moyenne…", ["3 à 5 ans", "7 à 11 ans", "15 à 25 ans", "45 à 70 ans"], 1, "Juglar : 7 à 11 ans, moyenne 8, « cycle d’affaires »."),
    Q("Quel cycle est le plus long ?", ["Kitchin", "Juglar", "Kuznets", "Kondratiev"], 3, "Kondratiev : 45 à 70 ans."),
    Q("Quel facteur de croissance est « seul capable » de rendre une économie plus productive ?", ["Les richesses naturelles", "Le progrès technique", "La taille de l’État", "La population"], 1, "Le cours insiste sur le progrès technique."),
    Q("Le « rattrapage » signifie que…", ["les pays riches croissent plus vite", "les pays pauvres croissent plus vite que les riches", "tous les pays croissent au même rythme", "la croissance est impossible au départ"], 1, "Plus le PIB par tête initial est faible, plus la croissance est rapide."),
    Q("Le cycle de Kuznets concerne surtout…", ["les stocks des entreprises", "les taux de croissance de la production", "les taux d’intérêt à court terme", "les innovations de rupture"], 1, "Kuznets (Nobel 1971) : 15 à 25 ans, taux de croissance de la production."),
    Q("Le troisième cycle de Kondratiev (1897-1942) est porté par…", ["le textile et la vapeur", "le chemin de fer", "l’électricité, le moteur à essence, la chimie et l’automobile", "l’informatique"], 2, "Innovations de la seconde révolution industrielle."),
    Q("L’expansion s’oppose à…", ["la croissance", "la récession ou la dépression", "le développement", "l’inflation"], 1, "À court terme : expansion ≠ récession/dépression."),
    Q("Le problème « technique » du passage micro → macro est…", ["de savoir si c’est raisonnable", "d’additionner les fonctions individuelles", "de mesurer le PIB", "de trouver des agents"], 1, "Le problème méthodologique, lui, est de savoir s’il est raisonnable de raisonner en agrégats."),
    Q("Les cycles longs sont expliqués par Schumpeter par…", ["des chocs pétroliers", "des grappes d’innovations", "l’inflation", "les guerres"], 1, "Grappes d’innovations."),
    Q("Le développement économique est…", ["un phénomène quantitatif", "un phénomène qualitatif", "identique à la croissance", "la hausse des prix"], 1, "La croissance est quantitative (PIB), le développement qualitatif.")
  ],
  exos: []
});

addTheme({
  id: "i2", subject: "intro", num: "Séance 2", title: "La croissance économique",
  tag: "1ʳᵉ Guerre mondiale · hyperinflation · intensive vs extensive · Trente Glorieuses",
  fiche: [
    H("Le choc de la Première Guerre mondiale (1914-1918)"),
    UL("**Intervention de l’État** : il coordonne la production militaire. La consommation devient une variable **résiduelle** et mène au **rationnement**."),
    H("Hyperinflation allemande (1922-1924)"),
    UL("**Causes** : pénuries de production (**D > O**), **création monétaire**, suspension de la **convertibilité du mark en or**.",
       "Les prix **doublent toutes les 48 heures**.",
       "**Conséquences** : forte récession et climat de défiance, **ruine des classes moyennes**, route vers le **dirigisme** économique."),
    H("Les années 20"),
    P("Reconstruction : les besoins de consommation dopent la demande, facilitée par le **faible coût du crédit**. Croissance **fragile** : elle s’achève avec le **krach de 1929** (3e phase du cycle de Kondratiev) puis un second conflit mondial."),
    CMP(
      { title: "États-Unis : croissance intensive", items: [
        "Demande de reconstruction de l’Europe",
        "Innovations de la seconde révolution industrielle (électricité, automobile)",
        "**Organisation scientifique du travail** (OST)" ] },
      { title: "Europe et Japon : croissance extensive", items: [
        "Taylorisme et fordisme peu diffusés",
        "PIB en hausse par l’augmentation du **volume des facteurs**",
        "Croissance **bornée** par la disponibilité des facteurs" ] }
    ),
    H("Croissance extensive ou intensive"),
    FM("Fonction de production", "Y = A · F(K, L)", "Y : production · K : capital · L : travail · A : productivité totale des facteurs (technologie)"),
    TB(["Type", "Comment produire plus ?", "Exemple"], [
      ["**Extensive**", "Plus de **quantité** de facteurs : ↑L ou ↑K", "embaucher, heures supplémentaires, machines identiques"],
      ["**Intensive**", "Plus de **productivité** : ↑A", "nouvelle technique, équipement plus performant"]
    ]),
    H("Taylorisme, fordisme, toyotisme"),
    TB(["Modèle", "Principe"], [
      ["**Taylorisme** (OST)", "**Double division du travail** : **horizontale** (parcellisation : suite de tâches simples, un ouvrier spécialisé par tâche) et **verticale** (conception par les ingénieurs / exécution par les ouvriers)"],
      ["**Fordisme** (Henry Ford, **1908**)", "Division horizontale et verticale + **travail à la chaîne**. Salaire de **5 $/h** au lieu de 2-3 $ : éviter les départs et créer des **débouchés** par une consommation plus élevée"],
      ["**Toyotisme** (Taiichi Ōno, usines Toyota, années **50**)", "Travailleurs **polyvalents**, plus d’**autonomie** et d’initiative. Décloisonnement des fonctions, implication des salariés"]
    ]),
    H("Les Trente Glorieuses (1945-1973)"),
    P("Âge d’or : **forte croissance**, **faible chômage**, naissance de la **société de consommation**."),
    CO("tip", "**Plan Marshall** : discours du 5 juin 1947 à Harvard par le secrétaire d’État George Marshall. Plutôt que des réparations impayables, les États-Unis **prêtent** à l’Allemagne, à condition que les crédits servent à acheter l’**équipement importé des USA**. Coopération efficace et mutuellement profitable."),
    TB(["Causes (5)", "Limites (3)"], [
      ["Hausse de la **productivité**", "**Inflation** : spirale salaire-prix-salaire, politiques expansionnistes, transferts de revenus, hausse de la masse monétaire, dévaluations"],
      ["**Baby boom**", "Hausse des **inégalités**"],
      ["**Locomotive US**", "**Dégradation de l’environnement**"],
      ["**Commerce international** (GATT puis OMC)", ""],
      ["**Stabilité monétaire**", ""]
    ])
  ],
  keys: [
    ["Hyperinflation allemande", "1922-1924 · prix ×2 toutes les 48 h"],
    ["Causes de l’hyperinflation", "pénuries D > O · création monétaire · fin de la convertibilité-or du mark"],
    ["Fordisme", "1908 · chaîne · 5 $/h au lieu de 2-3 $"],
    ["Toyotisme", "années 1950 · Taiichi Ōno · polyvalence, autonomie"],
    ["Plan Marshall", "discours du 5 juin 1947 à Harvard"],
    ["Trente Glorieuses", "1945-1973"],
    ["Fonction de production", "Y = A·F(K, L) · extensive : ↑L, ↑K · intensive : ↑A"],
    ["Causes des 30 G (5)", "productivité · baby boom · locomotive US · commerce international · stabilité monétaire"]
  ],
  todo: [
    "Décrire les effets de la guerre sur l’économie (État, rationnement)",
    "Expliquer l’hyperinflation allemande : causes et conséquences",
    "Distinguer croissance intensive et extensive avec Y = A·F(K, L)",
    "Expliquer pourquoi les USA sont intensifs et l’Europe extensive dans les années 20",
    "Définir taylorisme, fordisme, toyotisme",
    "Expliquer pourquoi Ford payait 5 $/h",
    "Expliquer le plan Marshall (date, condition, intérêt)",
    "Citer les 5 causes et les limites des Trente Glorieuses"
  ],
  cards: [
    K("Effets de la **1ʳᵉ Guerre mondiale** sur l’économie ?", "L’**État** coordonne la production militaire ; la consommation devient une variable **résiduelle** ⇒ **rationnement**."),
    K("**Hyperinflation allemande** : dates et causes ?", "1922-1924. Causes : pénuries (D > O), **création monétaire**, suspension de la convertibilité du mark en or."),
    K("Vitesse de l’hyperinflation allemande ?", "Les prix **doublent toutes les 48 h**."),
    K("**Conséquences** de l’hyperinflation allemande ?", "Forte récession et défiance, **ruine des classes moyennes**, route vers le **dirigisme** économique."),
    K("Pourquoi la croissance des années 20 est-elle **fragile** ?", "Reconstruction portée par le crédit bon marché, elle s’arrête avec le **krach de 1929** (3e phase du cycle de Kondratiev)."),
    K("**Croissance extensive** ?", "On augmente la **quantité** de facteurs (L ou K). Exemple : embaucher, acheter des machines identiques."),
    K("**Croissance intensive** ?", "On augmente la **productivité** des facteurs (A) : nouvelle technique, équipement plus performant."),
    K("**Fonction de production** ?", "`Y = A·F(K, L)` : K capital, L travail, **A productivité totale des facteurs** (technologie)."),
    K("Pourquoi la croissance US des années 20 est **intensive** ?", "Demande de reconstruction de l’Europe, innovations de la 2e révolution industrielle (électricité, auto) et **OST**."),
    K("Pourquoi l’Europe est **extensive** dans les années 20 ?", "Taylorisme et fordisme peu diffusés : le PIB augmente par le volume des facteurs, bornée par leur disponibilité."),
    K("**Taylorisme** ?", "OST reposant sur la **double division** du travail : **horizontale** (parcellisation des tâches) et **verticale** (conception / exécution)."),
    K("**Fordisme** ?", "Modèle de 1908 : division horizontale et verticale + **travail à la chaîne**, salaire élevé (5 $/h) pour fidéliser et créer des débouchés."),
    K("Pourquoi Ford payait **5 $/h** ?", "Éviter les départs d’ouvriers et **favoriser les débouchés** grâce à une consommation plus élevée (2-3 $/h habituellement)."),
    K("**Toyotisme** ?", "Méthode japonaise des années 50 (Taiichi Ōno, Toyota) : travailleurs **polyvalents**, autonomes, plus d’initiative ; décloisonnement des fonctions."),
    K("**Trente Glorieuses** ?", "1945-1973 : forte croissance, faible chômage, naissance de la **société de consommation**."),
    K("**Plan Marshall** ?", "Discours du **5 juin 1947** à Harvard. Crédits des USA à l’Europe, à condition d’acheter l’**équipement américain**. Mutuellement profitable."),
    K("Les **5 causes** des Trente Glorieuses ?", "Productivité · baby boom · locomotive US · commerce international (GATT puis OMC) · stabilité monétaire."),
    K("Les **limites** des Trente Glorieuses ?", "**Inflation** (spirale salaire-prix, expansion, transferts, masse monétaire, dévaluations), **inégalités**, **environnement**.")
  ],
  quiz: [
    Q("L’hyperinflation allemande de 1922-1924 est déclenchée notamment par…", ["un excès d’épargne", "des pénuries (D > O) et la création monétaire", "un excédent commercial", "la nationalisation des banques"], 1, "Pénuries de production, création monétaire et suspension de la convertibilité du mark en or."),
    Q("Une croissance **intensive** repose surtout sur…", ["l’augmentation du travail", "l’augmentation du capital en volume", "l’augmentation de la productivité (A)", "l’augmentation de la population"], 2, "Intensive : ↑A. Extensive : ↑L ou ↑K."),
    Q("Pendant les années 20, la croissance européenne était plutôt…", ["intensive", "extensive", "nulle", "fondée sur l’OST"], 1, "Taylorisme et fordisme peu diffusés en Europe."),
    Q("La division **verticale** du travail (Taylor) sépare…", ["les tâches simples entre ouvriers", "la conception et l’exécution", "les entreprises du marché", "les salaires et les profits"], 1, "Horizontale : parcellisation des tâches. Verticale : conception (ingénieurs) / exécution (ouvriers)."),
    Q("Quelle méthode est d’origine japonaise ?", ["Le taylorisme", "Le fordisme", "Le toyotisme", "Le mercantilisme"], 2, "Toyotisme : Taiichi Ōno, usines Toyota, années 50."),
    Q("Le plan Marshall prévoyait que les crédits servent à…", ["payer des réparations", "acheter l’équipement importé des USA", "rembourser le FMI", "financer l’armée"], 1, "Condition : acheter l’équipement américain, d’où un intérêt mutuel."),
    Q("Laquelle n’est PAS une cause des Trente Glorieuses ?", ["Le baby boom", "La stabilité monétaire", "La locomotive américaine", "L’hyperinflation"], 3, "Les 5 causes : productivité, baby boom, locomotive US, commerce international, stabilité monétaire."),
    Q("Pourquoi Henry Ford paie-t-il 5 $/h ?", ["Pour imiter Taylor", "Pour limiter les départs et soutenir la consommation", "Parce que la loi l’impose", "Pour réduire la productivité"], 1, "Éviter les départs et favoriser les débouchés."),
    Q("Les Trente Glorieuses correspondent à la période…", ["1914-1945", "1945-1973", "1973-1990", "1929-1939"], 1, "1945-1973.")
  ],
  exos: []
});

addTheme({
  id: "i3", subject: "intro", num: "Séance 3", title: "Les crises économiques",
  tag: "4 types de crises · 1873 · 1929 · subprimes 2008 · 1973",
  fiche: [
    H("Chocs exogènes ou endogènes"),
    P("**Exogènes** : guerre/paix, crises agricoles, COVID-19. **Endogènes** : dus au fonctionnement du système lui-même."),
    H("Quatre types de crises"),
    TB(["Type", "Description", "Exemples"], [
      ["**Frumentaires**", "Crises de subsistances (le grain)", "1789"],
      ["**Mixtes**", "Crises du capitalisme naissant", ""],
      ["**Classiques**", "Crises de **surproduction** (O > D) : **récession + déflation**", "Grande Dépression 1873-1896 · Grande Crise 1929"],
      ["**Productivité et rentabilité**", "Baisse des marges de profit et de la productivité : **récession + inflation** (stagflation)", "1973"]
    ]),
    P("**Mécanisme en 4 phases** : (1) déclenchement ⇒ (2) propagation aux autres secteurs ⇒ (3) généralisation à l’économie (récession) ⇒ (4) mondialisation."),
    H("La Grande Dépression (1873-1896)"),
    UL("Fin du 2e cycle de Kondratiev, **première crise classique**.",
       "**Causes** : surproduction dans l’**industrie lourde**, problème de **répartition des revenus**. Les profits élevés nourrissent la **spéculation**.",
       "**Phases** : krach boursier aux **USA en 1873** ⇒ baisse des importations venant d’Europe ⇒ généralisation, guerre économique.",
       "**Symptômes** : **déflation** (demande faible) et **récession** (faillites, chômage)."),
    H("La Grande Crise de 1929"),
    TB(["Pays (entre-deux-guerres)", "Situation"], [
      ["Royaume-Uni", "**Désinflation** (la hausse des prix ralentit mais reste positive)"],
      ["France", "**Inflation**"],
      ["Allemagne", "**Hyperinflation**"],
      ["États-Unis", "« **Années folles** » : créanciers du monde, forte croissance, **spéculation boursière**"]
    ]),
    P("**Bulle spéculative** : actions **surcotées** par rapport à la valeur réelle des entreprises ; leur profit croît moins vite que les cours et devient inférieur au taux d’intérêt bancaire."),
    TL([
      { d: "24 oct. 1929", h: "Jeudi noir", p: "D’après le cours, la hausse du taux d’escompte de la Banque d’Angleterre provoque la panique. Krach de Wall Street : vente massive d’actions, effondrement des cours." },
      { d: "1929-1930", h: "Propagation", p: "Crise boursière ⇒ monétaire ⇒ **bancaire** (1 352 banques en faillite en 1930) ⇒ faillites d’entreprises et chômage ⇒ **crise de confiance** (ruée vers les guichets) ⇒ plus de la **moitié de la richesse nationale US** disparue." },
      { d: "Ensuite", h: "Internationalisation", p: "Interdépendance des banques (dettes européennes envers les banques US) ⇒ crise bancaire en Europe. **Protectionnisme** américain (cercle vicieux). Méfiance envers le capitalisme." }
    ]),
    H("Les subprimes (2008)"),
    UL("**Subprime** : prêt immobilier **à risque**, à taux révisable indexé sur le taux directeur de la FED + forte **prime de risque**. Les 1, 3 ou 5 premières années : taux fixe promotionnel, puis variable.",
       "Prêts massifs à des personnes peu solvables ⇒ **bulle immobilière** qui nourrit une **bulle de crédit**.",
       "Hausse des mensualités + baisse de la valeur des biens ⇒ **défauts en masse** ⇒ crise des banques qui mettent les maisons en vente ⇒ chute des prix.",
       "Risque **systémique** et transmission à l’économie réelle."),
    H("La crise de 1973-1974"),
    UL("Avant : croissance **inflationniste**, **crise de productivité** (profits en baisse).",
       "**Choc pétrolier** : le baril passe de **3 $ (1973) à 15 $ (1974)**.",
       "**Contagion** : inflation (coûts de production ↑, consommation ↓) et ralentissement de la croissance (consommation absorbée par le pétrole).",
       "**Généralisation** : tous les pays touchés symétriquement (**choc symétrique**). **Stagflation** : inflation **et** chômage simultanés.",
       "**Crise de l’offre** : les débouchés ne manquent pas, ce sont les disponibilités financières des entreprises qui manquent."),
    CO("trap", "**Ne pas confondre** : crise classique (1873, 1929) = surproduction, **déflation**. Crise de productivité (1973) = **inflation** + récession.")
  ],
  keys: [
    ["Crise frumentaire", "1789"],
    ["Grande Dépression", "1873-1896 · 1re crise classique · krach USA 1873"],
    ["Jeudi noir", "24 octobre 1929 · krach de Wall Street"],
    ["Faillites bancaires 1930", "1 352 banques"],
    ["Richesse US disparue", "plus de la moitié (crise de 1929)"],
    ["Choc pétrolier", "baril : 3 $ (1973) → 15 $ (1974)"],
    ["Stagflation", "inflation + chômage · années 70"],
    ["Crise classique", "O > D · récession + déflation"],
    ["Crise de productivité", "récession + inflation · 1973"]
  ],
  todo: [
    "Distinguer chocs exogènes et endogènes",
    "Citer et illustrer les 4 types de crises",
    "Décrire les 4 phases d’une crise",
    "Expliquer la Grande Dépression (causes, phases, symptômes)",
    "Raconter 1929 : contexte, bulle, jeudi noir, propagation, internationalisation",
    "Expliquer les subprimes de 2008 étape par étape",
    "Expliquer la crise de 1973 : choc pétrolier, stagflation, crise de l’offre",
    "Opposer déflation (1873, 1929) et inflation (1973)"
  ],
  cards: [
    K("Chocs **exogènes** vs **endogènes** ?", "Exogènes : venus de l’extérieur (guerre, crise agricole, COVID-19). Endogènes : dus au fonctionnement du système."),
    K("Les **4 types** de crises ?", "Frumentaires (1789) · mixtes (capitalisme naissant) · classiques (surproduction) · de productivité et de rentabilité (1973)."),
    K("**Crise classique** ?", "Crise de **surproduction** (O > D) avec **récession et déflation**. Exemples : Grande Dépression 1873-1896, Grande Crise 1929."),
    K("**Crise de productivité et de rentabilité** ?", "Baisse des marges et de la productivité ; **récession + inflation** (stagflation). Exemple : 1973."),
    K("Les **4 phases** d’une crise ?", "Déclenchement ⇒ propagation aux autres secteurs ⇒ généralisation à l’économie (récession) ⇒ mondialisation."),
    K("**Grande Dépression** : dates et causes ?", "1873-1896, première crise classique. Surproduction dans l’industrie lourde, mauvaise répartition des revenus, profits nourrissant la spéculation."),
    K("Grande Dépression : **déclenchement et propagation** ?", "Krach boursier aux **USA (1873)**, puis baisse des importations en provenance d’Europe, puis guerre économique."),
    K("Grande Dépression : **symptômes** ?", "**Déflation** (la faible demande fait baisser les prix) et **récession** (faillites, chômage)."),
    K("Situation monétaire de l’Europe avant **1929** ?", "Royaume-Uni : désinflation. France : inflation. Allemagne : hyperinflation."),
    K("**Bulle spéculative** des années 20 aux USA ?", "Actions surcotées ; le profit des entreprises progresse moins vite que les cours et devient inférieur au taux d’intérêt des banques."),
    K("**Jeudi noir** ?", "24 octobre 1929 : krach de Wall Street, vente massive d’actions, effondrement des cours."),
    K("**Propagation** de la crise de 1929 ?", "Crise boursière ⇒ monétaire ⇒ bancaire (1 352 faillites en 1930) ⇒ faillites d’entreprises, chômage ⇒ crise de confiance (ruée) ⇒ plus de la moitié de la richesse US détruite."),
    K("**Internationalisation** de la crise de 1929 ?", "Interdépendance des banques (dettes européennes envers les USA), **protectionnisme** américain, méfiance envers le capitalisme."),
    K("**Subprime** ?", "Prêt immobilier à risque, à taux promotionnel fixe puis **variable** (indexé sur le taux directeur de la FED + forte prime de risque)."),
    K("**Mécanisme** de la crise des subprimes ?", "Prêts à des personnes peu solvables ⇒ bulle immobilière et de crédit ⇒ hausse des mensualités et baisse de la valeur des biens ⇒ défauts en masse ⇒ crise des banques ⇒ chute des prix."),
    K("**Choc pétrolier de 1973** : chiffres ?", "Le baril passe de **3 $ (1973) à 15 $ (1974)**."),
    K("**Stagflation** ?", "Accélération simultanée de l’**inflation** et du **chômage** (années 70)."),
    K("Pourquoi la crise de 1973 est une **crise de l’offre** ?", "Les débouchés ne manquent pas : l’insuffisance de l’investissement vient du manque de disponibilités financières des entreprises (profits en baisse), pas de la demande.")
  ],
  quiz: [
    Q("Une crise de surproduction avec déflation est une crise…", ["frumentaire", "classique", "de productivité", "mixte"], 1, "Crise classique : O > D, récession et déflation."),
    Q("La Grande Dépression a commencé en…", ["1789", "1873", "1929", "1973"], 1, "1873 (krach boursier aux USA), jusqu’en 1896."),
    Q("Le jeudi noir correspond au…", ["24 octobre 1929", "5 juin 1947", "15 août 1971", "1er janvier 1999"], 0, "Krach de Wall Street du 24 octobre 1929."),
    Q("En 1930, combien de banques américaines ont fait faillite selon le cours ?", ["352", "1 352", "13 520", "135"], 1, "1 352 banques."),
    Q("La stagflation est…", ["inflation et chômage simultanés", "déflation et croissance", "inflation et plein-emploi", "récession et baisse des prix"], 0, "Années 70 : inflation et chômage augmentent ensemble."),
    Q("Le choc pétrolier de 1973-1974 fait passer le baril de…", ["1 $ à 5 $", "3 $ à 15 $", "10 $ à 30 $", "15 $ à 60 $"], 1, "3 $ en 1973 à 15 $ en 1974."),
    Q("Un subprime est un prêt immobilier…", ["à taux fixe garanti par l’État", "à risque, à taux révisable majoré d’une prime de risque", "réservé aux entreprises", "sans intérêt"], 1, "Taux fixe promotionnel puis variable, indexé sur le taux de la FED plus une prime de risque."),
    Q("La crise de 1973 est surtout une crise…", ["de la demande", "de l’offre", "de surproduction", "agricole"], 1, "Crise de l’offre : manque de disponibilités financières des entreprises."),
    Q("Dans la crise de 1929, la propagation internationale passe notamment par…", ["l’interdépendance des banques et le protectionnisme", "la hausse des salaires", "la nationalisation du pétrole", "la création de l’euro"], 0, "Dettes des banques européennes envers les banques US et cercle vicieux protectionniste."),
    Q("Le symptôme d’une crise classique est…", ["la déflation", "l’inflation", "la stagflation", "l’hyperinflation"], 0, "Surproduction : la faible demande fait baisser les prix.")
  ],
  exos: []
});
