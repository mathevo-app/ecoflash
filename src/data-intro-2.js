/* ============ INTRO À L'ANALYSE ÉCONOMIQUE — Séances 4 à 7 ============ */

addTheme({
  id: "i4", subject: "intro", num: "Séance 4", title: "Le financement de l’économie",
  tag: "Banques, loi de 1945, finance directe ou indirecte, marchés, Bourse",
  ess: {
    une: "Pour réaliser un projet, il faut trouver de l’argent : le sien, celui d’une **banque** ou celui des **marchés**. Depuis 1945, la France est passée peu à peu des banques aux marchés.",
    pts: [
      "**4 sources** : épargne, fonds propres, crédit, prélèvements obligatoires.",
      "**Indirecte** : une banque s’intercale (France, Japon). **Directe** : on va soi-même sur le marché (USA, Royaume-Uni).",
      "**1945** : la Banque de France et trois grandes banques sont nationalisées. **1985** : la finance directe prend le dessus.",
      "**Règle des 3D** (décloisonnement, déréglementation, désintermédiation) : l’argent circule mieux, mais le système devient plus instable."
    ]
  },
  fiche: [
    H("Financer, c’est quoi ?", "Trouver l’argent nécessaire à un projet, avant qu’il ne rapporte."),
    DEF("Financement", "Opération qui consiste à obtenir les ressources monétaires nécessaires à la réalisation d’un projet.", "un particulier finance sa maison, une entreprise sa machine, l’État ses écoles."),
    TB(["Les 4 sources", "Exemple"], [
      ["**1. Épargne** des particuliers", "ton livret"],
      ["**2. Fonds propres** (autofinancement)", "une entreprise réinvestit ses bénéfices"],
      ["**3. Crédit** (fonds d’emprunt)", "un prêt à la banque"],
      ["**4. Prélèvements obligatoires**", "impôts et cotisations, pour l’État"]
    ]),
    FIG("financement"),
    TB(["Moyen", "Voie", "Durée", "À rembourser ?"], [
      ["**Bénéfices gardés** (autofinancement)", "interne", "", "non, fonds propres"],
      ["**Actions**", "externe, directe", "moyen terme", "non, fonds propres"],
      ["**Obligations**", "externe, directe", "moyen et long terme", "oui, endettement"],
      ["**Titres du marché monétaire**", "externe, directe", "court terme", "oui, endettement"],
      ["**Crédit d’une banque**", "externe, indirecte", "variable", "oui, endettement"]
    ]),
    CO("trap", "Émettre des **actions** est un financement *externe* (l’argent vient d’investisseurs), mais ce sont des **fonds propres** : on ne les rembourse pas. Externe ne veut pas dire dette."),
    TB(["Deux façons de prêter", "D’où vient l’argent", "Financement"], [
      ["**La banque transforme l’épargne**", "des dépôts de ses autres clients", "**non monétaire**"],
      ["**La banque crée de la monnaie**", "de nulle part : une simple écriture sur un compte", "**monétaire**"]
    ]),

    H("Les banques au XIXe siècle", "Les Britanniques séparent les métiers, les Allemands font tout sous le même toit."),
    UL("Deux circuits hérités de l’Ancien Régime : la **monnaie métallique** (or, argent) et la **monnaie scripturale** (écrite sur des comptes).",
       "**John Law** (1718), banquier écossais, propose le **papier-monnaie**. Sa banque devient la **Banque Royale**, une banque d’émission.",
       "La **première révolution industrielle** est surtout financée par l’**autofinancement** : les banques y jouent un petit rôle."),
    CMP(
      { title: "Modèle britannique : chacun son métier", items: [
        "**Banques d’affaires** : investissements **longs** (chemins de fer, industrie, immobilier). Ex. Banque de Paris et des Pays-Bas, fusion en 1872",
        "**Banques de dépôt** : épargne des particuliers et crédit **court**, les « banques à guichets ». Ex. Crédit Lyonnais 1863, Société Générale 1864",
        "La **France** suit ce modèle à partir de 1860" ] },
      { title: "Modèle allemand : la banque universelle", items: [
        "La banque « **à tout faire** »",
        "Elle collecte les dépôts et les transforme en crédit à l’investissement ou à la consommation",
        "Exemple sur la diapo : Deutsche Bank" ] }
    ),

    H("L’impossible retour à l’étalon-or", "Après la guerre, la France rêve de la stabilité d’avant 1914. Elle doit y renoncer."),
    TL([
      { d: "1919-1926", h: "Le franc s’effondre", p: "Forte dépréciation et inflation. L’instabilité de la monnaie crée une instabilité politique." },
      { d: "1928", h: "Franc Poincaré", p: "Dernière tentative d’étalon-or : le franc ne vaut plus que **1/5** du franc germinal." },
      { d: "1929", h: "La crise", p: "Le Gold Exchange Standard s’effondre en Grande-Bretagne." }
    ]),
    P("**Keynes** appelle l’étalon-or une **« relique barbare »** : au lieu de défendre à tout prix la valeur en or, il faut gérer la monnaie de façon réaliste."),

    H("La loi bancaire de 1945", "Après la guerre, l’État prend la main sur les banques pour organiser la reconstruction."),
    UL("**Nationalisation de la Banque de France** (les actionnaires sont indemnisés en obligations) et de trois banques : **Crédit Lyonnais, Société Générale, future BNP**.",
       "**Confirmation de la spécialisation** : banques de dépôt d’un côté, banques d’affaires de l’autre. Crédit Agricole, Crédit Mutuel et Banque Populaire renforcent ce cloisonnement.",
       "La **réforme de 1966** commence à effacer cette frontière."),

    H("L’économie d’endettement (1950-1990)", "Les entreprises vont voir leur banquier, pas la Bourse."),
    DEF("Économie d’endettement", "Système où les entreprises se financent surtout par le **crédit bancaire** (finance indirecte). Des investissements **longs** sont payés avec des ressources **courtes** (les dépôts).", "la banque prête pour 10 ans l’argent que ses clients peuvent retirer demain. Ça marche tant que tout le monde ne retire pas en même temps."),

    H("Le rôle de la banque centrale", "Elle prête aux banques quand plus personne ne veut le faire."),
    TB(["Fonction", "En clair"], [
      ["**Banque des banques** (et de l’État)", "elle les refinance"],
      ["**Monopole d’émission** de la monnaie fiduciaire", "elle seule émet les billets, ce qui lui permet de fixer les taux et de mener la politique monétaire"],
      ["**Prêteur en dernier ressort**", "si une banque est à sec et que personne ne lui prête, la banque centrale le fait"],
      ["**Réserves de change** (or, devises)", "elle achète ou vend des devises sur le marché des changes"]
    ]),
    TL([
      { d: "1800", h: "Naissance de la Banque de France", p: "Banque **privée**, active seulement à Paris." },
      { d: "1945", h: "Nationalisation", p: "Elle passe à l’État." },
      { d: "1992", h: "Traité de Maastricht", p: "Il prévoit le SEBC : la BCE et les 27 banques centrales de l’UE." },
      { d: "1993", h: "Indépendance", p: "Dans la perspective du SEBC, la Banque de France devient indépendante du gouvernement." }
    ]),
    SRC("**Qui décide de la politique monétaire ?** Cette séance écrit que « le **SEBC** détermine la politique monétaire de la zone euro » et que la BCE exécute. Ton cours de Macro dit, plus précisément, que c’est le **Conseil des gouverneurs de la BCE** (l’Eurosystème). Dans chaque copie, utilise la version du cours concerné."),

    H("Finance directe ou indirecte", "Tout dépend de qui se trouve entre celui qui a l’argent et celui qui en a besoin."),
    FIG("finance"),
    TB(["", "Finance indirecte", "Finance directe"], [
      ["**Intermédiaire**", "une banque", "le marché (actions, obligations)"],
      ["**Pays, années 70-80**", "France, Japon", "États-Unis, Royaume-Uni"]
    ]),
    P("**Capacité de financement** : ceux qui ont plus qu’ils ne dépensent. **Besoin de financement** : ceux à qui il en manque. Ce sont, des deux côtés, des ménages, des entreprises, des États et l’étranger."),
    CH("Pourquoi la finance directe domine depuis 1985", [
      ["Progrès technologique", "et concurrence entre places financières", "c"],
      ["Les marchés deviennent rapides et bon marché"],
      ["Les entreprises s’y financent directement"],
      ["Les banques ne sont plus un passage obligé", "désintermédiation", "v"]
    ]),
    DEF("Règle des 3D", "**D**écloisonnement (les marchés communiquent), **D**éréglementation (moins de règles), **D**ésintermédiation (moins besoin des banques).", "les murs tombent. L’argent va là où il est le plus utile (**meilleure allocation**), mais une panique circule aussi vite que lui (**système plus instable et plus risqué**)."),

    H("Les quatre marchés financiers", "Dette, devises, actions, métaux : quatre rayons du même magasin."),
    TB(["Marché", "On y échange", "À retenir"], [
      ["**Marché de taux**", "de la dette", "**monétaire** : moins d’un an. **Obligataire** : plus d’un an"],
      ["**Forex**", "des devises", "États, banques, fonds, entreprises qui se couvrent contre le risque de change"],
      ["**Marché d’actions**", "des parts d’entreprises", "le **seul ouvert aux particuliers** ; très exposé aux crises (2007-2011)"],
      ["**Or et argent**", "des métaux", "minuscules à côté des autres"]
    ]),

    H("La Bourse et le CAC 40", "La Bourse met en contact direct ceux qui ont de l’argent et les entreprises qui en cherchent."),
    TL([
      { d: "1724", h: "Naissance de la Bourse de Paris", p: "À l’Hôtel Mazarin." },
      { d: "1826", h: "Palais Brongniart" },
      { d: "1987", h: "CAC 40", p: "« Cotation assistée en continu », calculé sur les 40 plus grandes valeurs. Capitalisation multipliée par **17 en 20 ans**." }
    ]),
    TB(["Rôle de la Bourse", "En clair"], [
      ["**Financer** les entreprises", "elles vendent des actions pour investir"],
      ["**Lieu d’épargne**", "l’argent va vers les projets les plus rentables"],
      ["**Gérer le risque**", "on peut le transférer à quelqu’un qui l’accepte"],
      ["**Indicateur** économique", "les cours donnent une idée de la confiance"],
      ["**Chambre de compensation**", "elle garantit que chaque échange est réglé"]
    ]),
    SRC("Ton cours dit que la Bourse de Paris « se trouve aujourd’hui » au palais Brongniart. Les échanges y ont cessé à la fin des années 1990 : tout est électronique (Euronext). Retiens la date de 1826.")
  ],
  keys: [
    ["4 sources de financement", "épargne · fonds propres · crédit · prélèvements obligatoires"],
    ["Fonds propres / endettement", "autofinancement et actions / obligations, titres courts, crédits"],
    ["John Law", "1718 · papier-monnaie · Banque Royale"],
    ["Crédit Lyonnais / Société Générale", "1863 / 1864 · banques de dépôt"],
    ["Banque de Paris et des Pays-Bas", "fusion en 1872 · banque d’affaires"],
    ["Franc Poincaré", "1928 · 1/5 du franc germinal"],
    ["Loi bancaire", "1945 · nationalise la Banque de France + 3 banques · réforme en 1966"],
    ["Économie d’endettement", "1950-1990 · finance indirecte"],
    ["Banque de France", "1800 (privée) · 1945 nationalisée · 1993 indépendante"],
    ["La finance directe domine", "depuis 1985"],
    ["Règle des 3D", "décloisonnement · déréglementation · désintermédiation"],
    ["Bourse de Paris", "1724 Hôtel Mazarin · 1826 palais Brongniart"],
    ["CAC 40", "1987 · 40 valeurs · capitalisation × 17 en 20 ans"]
  ],
  todo: [
    "Définir le financement et citer les 4 sources",
    "Opposer le modèle bancaire britannique (spécialisation) et allemand (universel)",
    "Expliquer l’échec du retour à l’étalon-or (franc Poincaré, Keynes)",
    "Citer le contenu et la date de la loi bancaire de 1945",
    "Définir l’économie d’endettement et la finance indirecte",
    "Citer les 4 fonctions de la banque centrale",
    "Opposer finance directe et indirecte (France/Japon vs USA/RU)",
    "Citer les 4 marchés financiers et la règle des 3D",
    "Citer les rôles de la Bourse et les dates clés (1724, 1826, 1987)",
    "Classer un financement : interne ou externe, direct ou indirect, fonds propres ou endettement"
  ],
  cards: [
    K("**Financement** ?", "Opération qui consiste à obtenir les ressources monétaires nécessaires à la réalisation d’un projet."),
    K("Les **4 sources** de financement ?", "Épargne des particuliers · fonds propres (autofinancement) · crédit (fonds d’emprunt) · prélèvements obligatoires."),
    K("**John Law** (1718) ?", "Banquier écossais qui préconise le **papier-monnaie**. Sa banque devient la **Banque Royale** (banque d’émission)."),
    K("Comment la 1ʳᵉ révolution industrielle est-elle financée ?", "Surtout par l’**autofinancement** : la contribution bancaire reste limitée."),
    K("**Modèle britannique** de banque ?", "**Spécialisation** : banques d’affaires (investissement long) et banques de dépôt (crédit court, guichets). La France le suit à partir de 1860."),
    K("**Banque de dépôt** ou **banque d’affaires** : quelle différence ?", "Dépôt : épargne privée, crédit à **court terme** (Crédit Lyonnais 1863, Société Générale 1864). Affaires : investissement **long** (Banque de Paris et des Pays-Bas, 1872).", "**Banque de dépôt** vs **banque d’affaires** ?"),
    K("**Banque universelle** ?", "Modèle **allemand** : la banque « à tout faire », qui collecte les dépôts et finance l’investissement comme la consommation."),
    K("**Franc Poincaré** ?", "1928 : dernière tentative de retour à l’étalon-or, valant 1/5 du franc germinal."),
    K("Keynes et l’étalon-or ?", "Il le nomme **« relique barbare »** : il faut une gestion plus réaliste de la monnaie."),
    K("**Loi bancaire de 1945** ?", "Nationalisation de la **Banque de France** et de 3 banques (**Crédit Lyonnais, Société Générale, future BNP**) ; confirmation de la spécialisation. Remise en cause par la réforme de **1966**."),
    K("**Économie d’endettement** (1950-1990) ?", "Les entreprises se financent surtout par le **crédit bancaire** (finance indirecte). Des projets longs sont payés avec des ressources courtes : les dépôts."),
    K("**Financement interne** ou **externe** : quelle différence ?", "Interne : **autofinancement**, avec ses propres bénéfices. Externe : l’argent des autres, directement sur le marché ou par une banque.", "**Financement interne** vs **externe** ?"),
    K("Les **4 fonctions** de la banque centrale ?", "Banque des banques (et de l’État) · monopole d’émission de la monnaie fiduciaire · prêteur en dernier ressort · gestion des réserves de change."),
    K("**Banque de France** : dates ?", "Créée en **1800** (banque privée, limitée à Paris), nationalisée en **1945**, indépendante en **1993**."),
    K("**Finance directe** ou **indirecte** : quelle différence ?", "Indirecte : une **banque** s’intercale (France, Japon). Directe : on passe par le **marché** (USA, Royaume-Uni). Depuis **1985**, la directe domine de plus en plus.", "**Finance directe** vs **indirecte** ?"),
    K("Les **4 marchés financiers** ?", "Marché de taux (monétaire < 1 an, obligataire > 1 an) · Forex · marché d’actions · marchés de l’or et de l’argent."),
    K("Quel marché est le seul ouvert aux **particuliers** ?", "Le **marché d’actions**."),
    K("La règle des **3D** ?", "**D**écloisonnement, **D**éréglementation, **D**ésintermédiation. L’argent va là où il est le plus utile, mais le système est plus instable et plus risqué."),
    K("Dates de la **Bourse de Paris** ?", "**1724** Hôtel Mazarin ; **1826** palais Brongniart. **CAC 40** en **1987**."),
    K("**CAC 40** ?", "« Cotation assistée en continu », calculé sur les **40** plus grandes valeurs. Capitalisation multipliée par 17 en 20 ans."),
    K("Les **rôles de la Bourse** ?", "Financement des entreprises · lieu d’épargne · gestion du risque · indicateur économique · chambre de compensation."),
    K("**Fonds propres** ou **endettement** : que met-on dans chaque case ?", "Fonds propres (rien à rembourser) : autofinancement et **actions**. Endettement : **obligations**, titres du marché monétaire, crédits."),
    K("Financement **monétaire** ou **non monétaire** ?", "Monétaire : la banque **crée** de la monnaie pour prêter. Non monétaire : elle prête l’**épargne déposée** par d’autres clients."),
    K("**Capacité** et **besoin** de financement ?", "Capacité : on a plus d’argent qu’on n’en dépense (prêteurs). Besoin : il en manque (emprunteurs).")
  ],
  quiz: [
    Q("Parmi ces sources, laquelle est du financement **interne** ?", ["Le crédit bancaire", "L’autofinancement", "L’émission d’actions", "Les obligations"], 1,
      "L’entreprise utilise ses propres bénéfices : l’argent vient de l’intérieur.",
      "Les actions sont des *fonds propres*, mais l’argent vient d’investisseurs extérieurs : c’est un financement **externe**."),
    Q("Le modèle bancaire de la banque « à tout faire » est…", ["britannique", "allemand", "français", "américain"], 1,
      "La banque universelle fait tout sous le même toit : dépôts, crédits, investissements. C’est le modèle allemand.",
      "Le modèle britannique, suivi par la France à partir de 1860, fait l’inverse : il **spécialise** les banques."),
    Q("La loi bancaire de 1945 a…", ["privatisé la Banque de France", "nationalisé la Banque de France et trois banques", "supprimé les banques de dépôt", "créé l’euro"], 1,
      "L’État nationalise la Banque de France, le Crédit Lyonnais, la Société Générale et la future BNP, et confirme la spécialisation.",
      "La loi de 1945 *confirme* les banques de dépôt, elle ne les supprime pas. C’est la réforme de 1966 qui commence à effacer la séparation."),
    Q("Keynes qualifie l’étalon-or de…", ["pilier de la stabilité", "relique barbare", "outil de relance", "mécanisme neutre"], 1,
      "Pour Keynes, s’accrocher à l’or est dépassé : « relique barbare ». Il faut gérer la monnaie de façon réaliste.",
      "Ne le confonds pas avec Ricardo, partisan d’une règle stricte sur l’or (séance 7)."),
    Q("Dans une économie d’endettement, les entreprises se financent surtout…", ["sur les marchés financiers", "par le crédit bancaire", "par l’impôt", "par la création monétaire"], 1,
      "Entre 1950 et 1990, les entreprises françaises empruntent surtout aux banques : finance indirecte.",
      "« Endettement » ne veut pas dire que l’État est endetté : on parle ici des **entreprises** et de leurs banques."),
    Q("Quelle fonction n’appartient PAS à la banque centrale ?", ["Prêteur en dernier ressort", "Banque des banques", "Fixer les prix des entreprises", "Gestion des réserves de change"], 2,
      "La banque centrale agit sur la monnaie, les taux et le change. Les entreprises fixent leurs prix elles-mêmes.",
      "La question demande ce qui n’en fait **pas** partie. Les trois autres sont bien dans la liste du cours."),
    Q("Depuis 1985, quelle finance domine de plus en plus ?", ["La finance indirecte", "La finance directe", "L’autofinancement", "Le troc"], 1,
      "Technologie et concurrence entre places financières ont rendu les marchés plus attirants que les banques.",
      "La date (1985) est la clé : avant, c’est l’économie d’endettement, donc la finance **indirecte**."),
    Q("Le marché obligataire concerne des dettes de durée…", ["inférieure à 1 an", "supérieure à 1 an", "nulle", "uniquement de 24 h"], 1,
      "Obligataire : dettes de plus d’un an. Monétaire : moins d’un an.",
      "Les deux sont des marchés de **taux** (de la dette). Seule la durée les distingue."),
    Q("Les « 3D » désignent…", ["Décloisonnement, Déréglementation, Désintermédiation", "Dette, Déficit, Dévaluation", "Demande, Dépense, Déflation", "Dollar, Deutsche Mark, Drachme"], 0,
      "Les murs tombent entre les marchés, les règles s’allègent, on se passe des banques : c’est la globalisation financière.",
      "Les autres listes commencent aussi par D, mais n’ont aucun rapport. Cherche trois mots qui *ouvrent* les marchés."),
    Q("Le CAC 40 a été créé en…", ["1724", "1826", "1987", "1999"], 2,
      "CAC 40 : « cotation assistée en continu », lancé en 1987.",
      "1724 : naissance de la Bourse de Paris. 1826 : palais Brongniart. 1999 : euro."),
    Q("Le seul marché financier ouvert aux particuliers est celui…", ["du Forex", "des actions", "de l’or", "monétaire"], 1,
      "Selon le cours, un particulier n’a directement accès qu’au marché d’actions.",
      "Le Forex, le marché monétaire et les autres sont surtout l’affaire des États, des banques et des grandes entreprises."),
    Q("Une entreprise émet des actions. Ce financement est…", ["interne et en fonds propres", "externe et en fonds propres", "externe et en endettement", "indirect et en endettement"], 1,
      "L’argent vient d’investisseurs (externe, direct), mais il n’est pas à rembourser : ce sont des fonds propres.",
      "Externe n’est pas synonyme de dette. Ce sont les **obligations** qui sont externes *et* à rembourser."),
    Q("Une banque prête en créant de la monnaie. On parle de financement…", ["monétaire", "non monétaire", "interne", "direct"], 0,
      "La banque crédite un compte par une simple écriture : de la monnaie apparaît.",
      "Si elle prêtait l’épargne déposée par ses clients, ce serait un financement **non monétaire**.")
  ],
  exos: []
});

addTheme({
  id: "i5", subject: "intro", num: "Séance 5", title: "L’État et les politiques économiques",
  tag: "Mercantilisme, New Deal, carré magique, Stop & Go, demande ou offre",
  ess: {
    une: "L’État passe de simple **gendarme** à **pilote** de l’économie, puis il lâche une partie des commandes à partir des années 1980. Chaque grande crise change son rôle.",
    pts: [
      "**État-gendarme** : armée, police, justice, et c’est tout. **État-providence** : il intervient et protège.",
      "**Années 30** : baisser les salaires et les dépenses aggrave la crise ; le **New Deal** relance la demande.",
      "**Carré magique** : croissance, plein emploi, stabilité des prix, équilibre extérieur. Impossible de tout avoir à la fois.",
      "**Stop & Go** pendant les Trente Glorieuses, puis la **stagflation** le met en échec : place à la rigueur et au marché."
    ]
  },
  fiche: [
    H("Politique économique ou économie politique ?", "L’une agit, l’autre étudie."),
    CMP(
      { title: "Politique économique", items: ["Les **interventions** des administrations publiques : État, banque centrale, collectivités", "Pour atteindre des objectifs : croissance, plein emploi, justice sociale", "Et corriger des déséquilibres : inflation, inégalités, chômage, déficit, excès de monnaie"] },
      { title: "Économie politique", items: ["L’**étude** des conséquences de ces interventions", "Le sens du mot a changé selon les époques"] }
    ),

    H("Du mercantilisme au libéralisme (XVIe-XIXe siècles)", "D’abord l’État veut enrichir le pays contre les autres, puis on lui demande de s’effacer."),
    TB(["Mercantilisme", "Pays", "La richesse vient…"], [
      ["**Commercialiste**", "Grande-Bretagne", "du commerce : exporter cher, importer peu, `X − M > 0`"],
      ["**Industrialiste**", "France", "de l’industrie : subventions, commandes et entreprises d’État"],
      ["**Bullioniste**", "", "des **métaux précieux** : l’or, parce qu’il est impérissable"]
    ]),
    P("Le **protectionnisme** fait naître son contraire, le **libéralisme** : libre-échange, liberté d’entreprendre, de consommer, de travailler, et un État aussi limité que possible."),
    P("À la **fin du XIXe siècle**, l’État fixe les règles du marché et de la concurrence, sans contribuer lui-même au développement : c’est l’« interventionnisme libéré » du cours."),

    H("De l’État-gendarme à l’État-providence", "Les deux guerres obligent l’État à diriger l’économie. Après, il ne revient pas en arrière."),
    CMP(
      { title: "État-gendarme (conception libérale)", items: ["Seulement les fonctions **régaliennes** : armée, justice, police", "Et quelques biens collectifs", "Il intervient le moins possible : le marché organise le reste"] },
      { title: "État-providence (conception keynésienne)", items: ["Intervention forte, économique et sociale", "**Protection sociale pour tous**", "En crise depuis les années 1980 : légitimité, efficacité, financement"] }
    ),
    CH("Ce que changent les deux guerres", [
      ["Ce n’est plus le marché qui règle l’économie, c’est l’État", "il la mobilise pour l’armée", "c"],
      ["Il trouve l’argent partout", "épargne, impôts, emprunts à l’étranger, création monétaire"],
      ["Il prend l’habitude d’intervenir"],
      ["L’État-gendarme devient État-providence", "", "v"]
    ]),
    CO("trap", "La diapo s’appelle « Pendant les deux guerres : État-gendarme », mais elle décrit le **retour de l’État**. L’État-gendarme, c’est l’État *minimal*, celui d’avant."),

    H("Les années 30 : l’erreur, puis la relance", "D’abord on serre la ceinture et tout empire. Puis on relance la demande."),
    CH("Pourquoi les politiques malthusiennes aggravent la crise", [
      ["L’État baisse les salaires et ses dépenses (G)", "politique de déflation", "c"],
      ["Les gens achètent encore moins"],
      ["Les entreprises vendent moins et licencient", "", "r"],
      ["La crise s’aggrave, l’instabilité politique aussi", "", "r"]
    ]),
    P("Au même moment montent le **nationalisme** et le **protectionnisme** (la prohibition des importations) : chacun se replie sur soi."),
    P("**La relance de Roosevelt, le New Deal**, fait l’inverse : remettre de l’argent et de la confiance dans l’économie."),
    CMP(
      { title: "1er New Deal (1933-1935)", items: ["**Banking Act** : des règles strictes pour les banques, et des dépôts garantis", "**Dollar non convertible en or**", "**AAA** (Agricultural Adjustment Act) : payer les agriculteurs pour produire moins, afin que leurs prix remontent", "**Grands travaux** : l’État embauche pour construire routes et barrages"] },
      { title: "2e New Deal (1935)", items: ["**Social Security Act** : retraites et allocations chômage", "**Work Act** : des lois sur le travail", "**Nouveaux grands travaux**"] }
    ),
    P("Avec la relance de 1932-1933, l’État commence à exercer une **fonction de régulation** : il pilote l’activité."),
    SRC("Ton cours écrit que ces politiques luttaient contre « l’**inflation** créée par la crise de 1929 ». Or 1929 a surtout fait **baisser** les prix (la séance 3 le dit). Dans une copie, écris : « des politiques de *déflation*, baisse des salaires et des dépenses publiques, qui aggravent la crise »."),
    SRC("**« Work Act ».** Aucune loi de 1935 ne porte exactement ce nom. Ton cours vise sans doute la **loi Wagner** (droit de se syndiquer) ou le programme de grands travaux, la **WPA**. À l’examen, garde le nom du cours."),

    H("Comment se construit une politique économique", "On regarde l’état du pays, on choisit une priorité, puis un outil."),
    CH("", [["1. Diagnostic", "lire les indices de la conjoncture", "c"], ["2. Priorités", "que régler d’abord ?"], ["3. Instruments", "quel levier actionner ?", "v"]]),
    TB(["", "Politique conjoncturelle", "Politique structurelle"], [
      ["**Horizon**", "court terme", "long terme"],
      ["**But**", "corriger la conjoncture : les agrégats du moment", "changer en profondeur la façon de produire"],
      ["**Exemples**", "budgétaire, monétaire, de l’emploi", "industrielle, de la concurrence, sociale"]
    ]),
    P("Les **instruments** visent des objectifs **intermédiaires** (la masse monétaire, un taux), qui servent des objectifs **finaux** (la croissance, l’emploi)."),

    H("Le carré magique et ses règles", "Quatre objectifs que l’on n’arrive presque jamais à atteindre ensemble."),
    FIG("carre"),
    TB(["Objectif de Kaldor", "Mesuré par"], [
      ["**Croissance**", "le taux de croissance du PIB"],
      ["**Plein emploi**", "le taux de chômage"],
      ["**Stabilité des prix**", "le taux d’inflation"],
      ["**Équilibre extérieur**", "le solde de la balance des paiements"]
    ]),
    EX("pourquoi « magique »", "L’État relance pour créer des emplois : les prix montent (stabilité perdue) et les ménages achètent des produits importés (équilibre extérieur perdu). On gagne deux coins, on en perd deux."),
    TB(["Règle", "Ce qu’elle dit"], [
      ["**Tinbergen**", "il faut **autant d’instruments que d’objectifs** : 4 objectifs, au moins 4 politiques"],
      ["**Mundell**", "chaque instrument va à l’objectif où il est **relativement le plus efficace**"]
    ]),

    H("Les quatre politiques conjoncturelles", "Monnaie, impôts, dépenses, change : quatre leviers."),
    TB(["Politique", "Levier", "Exemple de relance"], [
      ["**Monétaire**", "taux d’intérêt, masse monétaire (banque centrale)", "baisser les taux pour relancer le crédit"],
      ["**Fiscale**", "le **prélèvement** des impôts : leur nature, leur taux", "réduire un impôt"],
      ["**Budgétaire**", "la **répartition** des recettes : subventions, investissements publics", "embaucher, aider les entreprises"],
      ["**De change**", "la valeur de la monnaie", "dévaluer pour exporter plus"]
    ]),
    CO("trap", "**Fiscale ou budgétaire ?** Fiscale : l’argent qui *entre* (impôts). Budgétaire : ce qu’on *en fait* (dépenses)."),
    CH("Comment une dévaluation réduit un déficit commercial", [
      ["La monnaie vaut moins", "dévaluation ou dépréciation", "c"],
      ["Nos produits coûtent moins cher aux étrangers", "et leurs produits plus cher à nous"],
      ["On exporte plus, on importe moins"],
      ["Le déficit commercial se réduit", "", "v"]
    ]),

    H("Relance, rigueur, Stop & Go", "Relancer quand ça cale, freiner quand ça s’emballe."),
    CH("Politique de relance", [["Déficit budgétaire, taux bas, aides en hausse", "", "c"], ["La consommation monte"], ["La production suit"], ["Croissance et emploi", "", "v"]]),
    CH("Politique de rigueur", [["Budget équilibré, taux élevés, salaires gelés", "", "c"], ["La demande freine"], ["L’inflation baisse"], ["On importe moins, on exporte plus", "excédent commercial", "v"]]),
    FIG("stopgo"),
    P("**Pendant les Trente Glorieuses**, l’objectif est la croissance et le plein emploi : taux bas, fortes dépenses. L’économie **surchauffe** souvent (croissance avec inflation), d’où l’alternance Stop puis Go. Cette politique est **contre-cyclique** : elle lisse la croissance."),
    CH("Pourquoi ça ne marche plus dans les années 70", [
      ["Stagflation", "inflation et chômage montent ensemble", "c"],
      ["Chaque remède aggrave l’autre mal", "relancer fait monter les prix, freiner fait monter le chômage", "r"],
      ["Années 80 : on choisit de battre l’inflation", "taux élevés, rigueur, au prix de la croissance"]
    ]),
    TB(["L’inflation", ""], [
      ["**D’où elle vient**", "trop de demande par rapport à l’offre, ou des coûts de production qui montent"],
      ["**Ce qu’elle abîme**", "le pouvoir d’achat de la monnaie, avec un risque d’hyperinflation"],
      ["**Comment on la combat**", "taux d’intérêt plus élevés, salaires qui progressent moins : au prix d’une croissance plus faible"]
    ]),

    H("Politique de demande ou politique d’offre", "Aider ceux qui achètent, ou aider ceux qui produisent."),
    TB(["", "Demande", "Offre"], [
      ["**But**", "faire consommer les ménages", "rendre les entreprises **compétitives** : produire à moindre coût et baisser les prix"],
      ["**Ce qui peut rater**", "les ménages **épargnent** · ils achètent des **importations** (relance exportée) · le chômage indemnisé devient intéressant", "l’entreprise **garde le profit** sans baisser ses prix · l’État augmente les impôts des ménages pour payer, et la demande recule"]
    ]),

    H("La politique structurelle en France", "Trente ans d’État industriel, puis le retour au marché."),
    TL([
      { d: "1945-1975", h: "L’État dirige l’industrie", p: "Politique de **concentration** et de **spécialisation**, pour rendre la France plus visible dans le monde." },
      { d: "Depuis 1980", h: "Désengagement", p: "C’est au marché de réguler." },
      { d: "1986", h: "Privatisations", p: "TF1, Suez, Paribas. Le krach boursier de 1987 les ralentit." },
      { d: "1988-1993", h: "Le « ni-ni »", p: "Ni nationalisation, ni privatisation." },
      { d: "Depuis 1993", h: "Privatisations irrégulières" }
    ]),
    P("Ses trois volets : **réglementation** (ou déréglementation), politique **industrielle**, politique **sociale**. Ses effets : un appareil productif restructuré, une protection sociale, moins d’inégalités.")
  ],
  keys: [
    ["Mercantilisme", "commercialiste (GB) · industrialiste (France) · bullioniste (métaux)"],
    ["État-gendarme / État-providence", "armée, police, justice / intervention et protection sociale"],
    ["Politiques malthusiennes", "années 30 · baisse des salaires et de G · aggravent la crise"],
    ["New Deal", "Roosevelt · 1933-1935, puis 1935"],
    ["Carré magique (Kaldor)", "croissance · plein emploi · stabilité des prix · équilibre extérieur"],
    ["Règle de Tinbergen", "autant d’instruments que d’objectifs"],
    ["Règle de Mundell", "chaque instrument là où il est le plus efficace"],
    ["Fiscale / budgétaire", "ce qui entre (impôts) / ce qu’on en fait (dépenses)"],
    ["Stop & Go", "rigueur en croissance · relance en récession"],
    ["Privatisations", "1986 · « ni-ni » 1988-1993 · irrégulières depuis 1993"]
  ],
  todo: [
    "Distinguer politique économique et économie politique",
    "Décrire les 3 formes de mercantilisme et l’opposition libéralisme / protectionnisme",
    { x: "Définir État-gendarme et État-providence, et expliquer le passage de l’un à l’autre", was: "Expliquer le passage État-gendarme → État-providence" },
    "Expliquer pourquoi les politiques malthusiennes aggravent la crise",
    "Citer le contenu des deux New Deal",
    "Citer le carré magique, les 4 politiques conjoncturelles et les règles de Tinbergen et Mundell",
    "Expliquer le Stop & Go et la fin des politiques conjoncturelles dans les années 70-80",
    "Comparer politique de demande et d’offre (limites)",
    "Dater l’évolution de la politique structurelle (1945-75, 1980, 1986, ni-ni)",
    "Dérouler la chaîne d’une politique de relance et celle d’une politique de rigueur",
    "Expliquer comment une dévaluation réduit un déficit commercial"
  ],
  cards: [
    K("**Politique économique** ?", "Ensemble des interventions des administrations publiques (État, banque centrale, collectivités) pour atteindre des objectifs et corriger des déséquilibres."),
    K("**Économie politique** ?", "Étude des conséquences économiques des interventions de l’État."),
    K("Les **3 mercantilismes** ?", "**Commercialiste** (Grande-Bretagne : `X − M > 0`), **industrialiste** (France : l’État soutient l’industrie), **bullioniste** (la richesse, ce sont les métaux précieux)."),
    K("**Libéralisme** ?", "Les libertés économiques (libre-échange, entreprendre, consommer, travailler) sont nécessaires et l’intervention de l’État doit être limitée."),
    K("**Interventionnisme libéré** (fin XIXe) ?", "L’État met en place les règles du marché et de la concurrence, mais ne contribue pas directement au développement."),
    K("De l’**État-gendarme** à l’**État-providence** ?", "État-gendarme : seulement armée, police et justice. Les deux guerres l’obligent à diriger l’économie (financée par l’épargne, l’impôt, l’emprunt étranger, la création monétaire). Il devient **État-providence** : il intervient et protège.", "**État-gendarme** pendant les guerres ?"),
    K("**Politiques malthusiennes** (années 30) ?", "Politiques de **déflation** : baisser les salaires et les dépenses publiques. La demande chute encore : elles **aggravent** la crise."),
    K("**New Deal** : contenu ?", "1er (1933-35) : Banking Act, inconvertibilité du dollar en or, AAA, grands travaux. 2e (1935) : Social Security Act, Work Act, grands travaux."),
    K("Les **3 phases** d’une politique économique ?", "1) Diagnostic (indices conjoncturels). 2) Priorités. 3) Instruments."),
    K("**Carré magique** de Kaldor ?", "4 objectifs : **croissance**, **plein-emploi**, **stabilité des prix**, **équilibre extérieur**."),
    K("Les **4 politiques conjoncturelles** ?", "Monétaire · fiscale (impôts) · budgétaire (répartition et affectation des prélèvements) · de change."),
    K("**Politique fiscale** ou **budgétaire** : quelle différence ?", "Fiscale : l’argent qui **entre** (nature et taux des impôts). Budgétaire : ce qu’on **en fait** (subventions, investissements publics).", "**Politique fiscale** vs **budgétaire** ?"),
    K("**Règle de Tinbergen** ?", "Autant d’**instruments** que d’**objectifs** (4 objectifs ⇒ au moins 4 politiques)."),
    K("**Règle de Mundell** ?", "Chaque instrument est affecté à l’objectif pour lequel il est **relativement le plus efficace**."),
    K("**Stop & Go** ?", "Politique **contre-cyclique** : rigueur en croissance (éviter la surchauffe), relance en récession (éviter déflation et chômage)."),
    K("Pourquoi les politiques conjoncturelles échouent-elles dans les **années 70** ?", "À cause de la **stagflation** : relancer fait monter les prix, freiner fait monter le chômage. Chaque outil aggrave un des deux maux."),
    K("Politique des **années 80** ?", "Lutte contre l’inflation par la **hausse des taux d’intérêt** ; rigueur et stabilité des prix remplacent la régulation de la demande."),
    K("Politique de **demande** : limites ?", "Les ménages **épargnent**, la consommation se porte sur les **importations** (relance exportée), l’allocation chômage devient attractive."),
    K("Politique d’**offre** : objectif et limites ?", "Objectif : compétitivité (produire à moindre coût). Limites : l’entreprise garde le profit sans baisser son prix ; la pression fiscale réduit la demande."),
    K("**Politique structurelle** en France ?", "1945-75 : industrielle, interventionniste. Dès 1980 : désengagement. 1986 : privatisations. 1988-93 : « ni-ni ». Depuis 1993 : privatisations irrégulières."),
    K("**État-gendarme** et **État-providence** : qui est derrière chaque idée ?", "État-gendarme : conception **libérale**, intervenir le moins possible. État-providence : conception **keynésienne**, protection sociale pour tous."),
    K("Politique **conjoncturelle** ou **structurelle** ?", "Conjoncturelle : court terme (budgétaire, monétaire). Structurelle : long terme (industrielle, concurrence, sociale)."),
    K("La chaîne d’une politique de **relance** ?", "Déficit budgétaire, taux bas, aides en hausse → consommation ↑ → production ↑ → croissance → emploi ↑."),
    K("La chaîne d’une politique de **rigueur** ?", "Budget équilibré, taux élevés, salaires gelés → demande freinée → inflation ↓ → importations ↓ et exportations ↑ → excédent commercial."),
    K("Comment une **dévaluation** réduit-elle un déficit commercial ?", "Nos produits coûtent moins cher à l’étranger et les produits importés plus cher ici : on exporte plus, on importe moins.")
  ],
  quiz: [
    Q("Le mercantilisme **bullioniste** considère que la richesse est…", ["l’industrie", "les excédents commerciaux", "les métaux précieux", "la monnaie scripturale"], 2,
      "Pour les bullionistes, la richesse d’un pays se mesure à son or, parce qu’il est impérissable.",
      "Les excédents commerciaux, c’est le mercantilisme *commercialiste* (Grande-Bretagne) ; l’industrie, l’*industrialiste* (France).",
      "Le mercantilisme **bulloniste** considère que la richesse est…"),
    Q("Les politiques malthusiennes des années 30 consistent à…", ["relancer la demande", "baisser salaires et dépenses publiques", "nationaliser les banques", "dévaluer"], 1,
      "Baisser les salaires et les dépenses publiques : une politique de déflation. La demande recule, la crise s’aggrave.",
      "Relancer la demande, c’est l’inverse : le New Deal. « Malthusien » veut dire ici restreindre."),
    Q("Le « carré magique » comprend…", ["croissance, plein-emploi, stabilité des prix, équilibre extérieur", "impôts, dépenses, dette, change", "offre, demande, monnaie, change", "salaires, profits, rentes, impôts"], 0,
      "Les quatre objectifs finaux de Kaldor : croissance, plein emploi, stabilité des prix, équilibre extérieur.",
      "Impôts, dépenses et monnaie sont des **instruments**, pas des objectifs."),
    Q("La règle de Tinbergen dit qu’il faut…", ["autant d’instruments que d’objectifs", "un seul instrument pour tout", "plus d’objectifs que d’instruments", "supprimer les objectifs"], 0,
      "Pour 4 objectifs, il faut au moins 4 politiques différentes.",
      "Ne confonds pas avec Mundell, qui dit *à quel objectif affecter* chaque instrument."),
    Q("Le « Stop & Go » est une politique…", ["pro-cyclique", "contre-cyclique", "structurelle", "de change"], 1,
      "On va contre le cycle : rigueur quand ça s’emballe, relance quand ça cale.",
      "Pro-cyclique voudrait dire suivre le mouvement, donc l’amplifier. Structurelle : ce serait du long terme."),
    Q("La règle du « ni-ni » (1988-1993) signifie…", ["ni impôts ni dépenses", "ni nationalisation ni privatisation", "ni inflation ni chômage", "ni euro ni franc"], 1,
      "De 1988 à 1993, l’État ne nationalise plus et ne privatise plus : pause.",
      "Le « ni-ni » suit la vague de privatisations de 1986 (TF1, Suez, Paribas). Ne l’inverse pas."),
    Q("Le New Deal est un programme de…", ["Roosevelt", "Keynes", "Marshall", "Poincaré"], 0,
      "Franklin Roosevelt, à partir de 1933.",
      "Keynes a donné les idées de la relance, mais il n’a pas dirigé le programme. Marshall, c’est 1947."),
    Q("Une limite de la politique de demande est que la consommation se porte sur…", ["l’épargne", "les importations", "les exportations", "les impôts"], 1,
      "Les ménages dépensent l’aide en produits étrangers : la relance profite aux usines d’ailleurs, elle est « exportée ».",
      "L’épargne est aussi une limite, mais la question parle de ce que l’on *consomme*."),
    Q("Un pays baisse volontairement la valeur de sa monnaie pour exporter plus. C’est une politique…", ["budgétaire", "fiscale", "structurelle", "de change"], 3,
      "Agir sur la valeur de la monnaie, c’est la politique de change.",
      "Budgétaire : les dépenses. Fiscale : les impôts. Le mot à repérer est « valeur de sa monnaie ».",
      "Quelle politique agit sur le taux de change ?"),
    Q("Après les années 70, la politique conjoncturelle change de cap en…", ["relançant la demande", "luttant contre l’inflation par la hausse des taux", "nationalisant massivement", "supprimant l’État"], 1,
      "Dans les années 1980, on accepte plus de chômage pour casser l’inflation : taux élevés et rigueur.",
      "Relancer la demande était l’ancienne recette. Elle ne marche plus avec la stagflation."),
    Q("Le libéralisme est né en réaction…", ["à l’État-providence", "au protectionnisme mercantiliste", "à l’euro", "au New Deal"], 1,
      "Le protectionnisme mercantiliste fait naître son contraire : liberté des échanges et État limité.",
      "L’État-providence et le New Deal arrivent bien plus tard, au XXe siècle."),
    Q("L’**État-gendarme** est un État qui…", ["dirige l’économie de guerre", "se limite à l’armée, à la police et à la justice", "assure une protection sociale à tous", "possède les grandes entreprises"], 1,
      "C’est la conception libérale : l’État fait le strict minimum, le marché organise le reste.",
      "La protection sociale, c’est l’État-**providence**. Diriger l’économie de guerre, c’est justement ce qui fait *sortir* de l’État-gendarme."),
    Q("Modifier le taux de la TVA relève de la politique…", ["budgétaire", "fiscale", "monétaire", "de change"], 1,
      "La TVA est un impôt : on touche aux recettes de l’État, donc politique fiscale.",
      "Budgétaire, ce serait décider à quoi servent ces recettes. Fiscale : ce qui entre ; budgétaire : ce qui sort."),
    Q("Quelle suite décrit une politique de **rigueur** ?", ["Taux bas, consommation en hausse, emploi", "Taux élevés, demande freinée, inflation en baisse", "Dévaluation, exportations, inflation", "Baisse des impôts, hausse de la production"], 1,
      "On refroidit l’économie : moins de demande, donc des prix plus sages, et ensuite de meilleures exportations.",
      "Taux bas et baisse d’impôts sont les outils de la **relance**.")
  ],
  exos: []
});

addTheme({
  id: "i6", subject: "intro", num: "Séance 6", title: "L’internationalisation des économies",
  tag: "Smith, Ricardo, HOS, GATT et OMC, Triade, multinationales",
  ess: {
    une: "Un pays gagne à échanger même s’il est **moins bon partout** : il lui suffit de faire ce où il est le *moins mauvais*. C’est l’avantage comparatif de Ricardo, la base du libre-échange.",
    pts: [
      "**Smith** : fais ce que tu produis moins cher que tous les autres. **Ricardo** : fais ce où ton avantage est le plus fort ou ton désavantage le plus faible.",
      "**HOS** : on exporte ce qui utilise le facteur qu’on a en abondance. **Leontief** montre que les USA font le contraire.",
      "**GATT** 1947, **OMC** 1995, **GATS** 1997 : faire baisser les barrières.",
      "**Triade** (Asie orientale, UE, Amérique du Nord) : environ les trois quarts du PIB mondial."
    ]
  },
  fiche: [
    H("Trois mots à ne pas confondre", "Un marché mondial, des échanges qui augmentent, de la finance sans frontières."),
    TB(["Mot", "Ce que c’est", "Repère"], [
      ["**Internationalisation**", "essor des échanges entre pays qui gardent leurs **frontières économiques**. Le commerce est un facteur de croissance", "on échange *entre* pays"],
      ["**Mondialisation**", "émergence d’un vaste **marché mondial** des biens, des services, des capitaux et du travail, qui s’affranchit des frontières et rend les pays dépendants les uns des autres", "un seul grand marché"],
      ["**Globalisation**", "les formes **financières** de la mondialisation", "la finance"]
    ]),

    H("Pourquoi les pays échangent-ils ?", "Parce que se spécialiser permet de produire plus avec le même travail."),
    TB(["Théorie", "Idée", "En clair"], [
      ["**Avantage absolu** (Adam Smith)", "se spécialiser dans ce qu’on vend moins cher que **tous les autres**, acheter le reste", "« je fais ce où je suis le meilleur »"],
      ["**Avantage comparatif** (David Ricardo)", "raisonner en coûts **comparatifs** : là où l’avantage est le plus fort ou le désavantage le plus faible", "« je fais ce où je suis le moins mauvais »"],
      ["**HOS** (Heckscher, Ohlin, Samuelson)", "les **dotations en facteurs** créent l’avantage : on se spécialise dans les biens qui utilisent beaucoup le facteur qu’on a en abondance", "beaucoup de bras : du textile. Beaucoup de machines : des avions"]
    ]),
    FIG("ricardo"),
    CO("trap", "Chez **Smith**, un pays moins bon partout n’a rien à vendre. Chez **Ricardo**, il a toujours quelque chose à gagner. C’est toute la différence entre *absolu* et *comparatif*."),
    DEF("Paradoxe de Leontief", "Les **États-Unis** ont l’un des capitaux par tête les plus élevés du monde. Selon HOS, ils devraient exporter des biens intensifs en capital. Or ils exportent des biens relativement intensifs en **travail**.", "la théorie dit « machines », les chiffres disent « bras ». D’où le mot paradoxe."),

    H("Pour ou contre le libre-échange", "Les critiques parlent de monopoles ; les études chiffrées donnent plutôt raison aux échanges."),
    CMP(
      { title: "Contre", items: ["Le commerce favorise de grands **monopoles**, qui imposent des prix plus élevés"] },
      { title: "La limite de cet argument", items: ["Les études économétriques montrent que le **protectionnisme** dégrade l’économie de **tous** les pays"] }
    ),
    P("Le commerce suit la croissance : on ouvre quand tout va bien (**libre-échange** dans les phases ascendantes du cycle), on ferme quand ça va mal (**protectionnisme** dans les phases descendantes)."),

    H("Les barrières aux échanges", "Taxer, limiter, compliquer : trois façons de freiner les importations."),
    TB(["Barrière", "Comment", "Effet"], [
      ["**Tarifaire**", "droits de douane", "le produit importé est plus cher, moins compétitif"],
      ["**Non tarifaire**", "**quotas** (quantités limitées), normes sanitaires ou environnementales, paperasse", "le produit entre difficilement, ou pas"],
      ["**Dépréciation** de la monnaie", "la monnaie vaut moins", "tout ce qui est importé coûte plus cher"]
    ]),

    H("GATT, OMC, GATS", "Des règles communes pour que personne ne ferme sa porte."),
    TL([
      { d: "1840", h: "La Grande-Bretagne ouvre la voie", p: "Elle baisse ses droits de douane, d’autres suivent." },
      { d: "Entre-deux-guerres", h: "Retour au protectionnisme" },
      { d: "1947", h: "GATT", p: "Accord général sur les tarifs douaniers et le commerce. **8 rounds** de négociations jusqu’en 1993. But : baisser les prix pour les consommateurs, mieux utiliser les facteurs, créer des emplois là où chaque pays a un avantage comparatif." },
      { d: "1995", h: "OMC", p: "Supervise le GATT, organise des conférences ministérielles, règle les conflits commerciaux." },
      { d: "1997", h: "GATS", p: "Accord sur les **services**, qui étaient exclus des négociations comme l’agriculture." }
    ]),
    TB(["Principe du GATT", "Ce que ça impose"], [
      ["**Libre-échange**", "interdiction des quotas, baisse progressive des droits de douane, règle de consolidation (on ne revient pas en arrière)"],
      ["**Multilatéralisme**", "**clause de la nation la plus favorisée** : un avantage accordé à un membre doit être étendu à tous"]
    ]),
    EX("la clause de la nation la plus favorisée", "La France baisse à 5 % ses droits sur les voitures japonaises. Elle doit alors appliquer 5 % aux voitures de tous les pays membres : pas de chouchou."),
    SRC("**GATS : 1997 ou 1995 ?** L’accord a été signé en 1994 et s’applique depuis 1995, avec l’OMC ; 1997 est l’année des accords sur les télécoms et la finance. Ton cours retient **1997** : garde cette date à l’examen."),

    H("Ce que les échanges apportent", "Produire pour le monde entier fait baisser le coût de chaque unité."),
    TB(["Effet", "Mécanisme"], [
      ["**De dimension**", "on produit plus : **économies d’échelle**, le coût par unité baisse"],
      ["**De diversification**", "plus de choix et des prix plus bas, pour les ménages et pour les entreprises"],
      ["**De concurrence**", "les entreprises doivent devenir plus productives et innover"]
    ]),
    FIG("vertueux"),
    TB(["Pour mesurer les échanges", "Ce qu’elle compte"], [
      ["**Balance commerciale**", "exportations et importations de **biens**"],
      ["**Balance des transactions courantes**", "biens, **services** et certains transferts : dit si un pays dépense plus qu’il ne gagne"]
    ]),
    P("D’après le cours, la **France** est le 5e exportateur et le 5e importateur mondial, et sa balance commerciale est **déficitaire** depuis le début des années 2000."),

    H("Qui échange quoi ?", "Entre pays riches, on s’échange des produits semblables. Entre Nord et Sud, des produits différents."),
    TB(["Commerce", "Quoi", "Entre qui"], [
      ["**Intra-branche**", "flux croisés de produits de la **même branche** : des Renault contre des Volkswagen", "Nord-Nord"],
      ["**Inter-branche**", "produits de **branches différentes** : des avions contre du cacao", "Nord-Sud, Nord-pays émergents"]
    ]),
    DEF("Division internationale du travail (DIT)", "La spécialisation des pays, fondée sur leurs avantages comparatifs : ressources naturelles, facteurs disponibles (L, K), coûts de production.", "chaque pays fait une partie du travail mondial."),
    CMP(
      { title: "DIT traditionnelle", items: ["**Nord** : produits manufacturés et services", "**Sud** : produits primaires (agriculture, matières premières)"] },
      { title: "Nouvelle DIT", items: ["**Nouveaux pays industrialisés** (Asie) : produits manufacturés, même haut de gamme", "**Pays développés** : technologie et services très qualifiés", "**Pays les plus pauvres** : toujours les produits primaires, à faible valeur ajoutée"] }
    ),

    H("La Triade", "Trois pôles concentrent la richesse et échangent d’abord entre eux."),
    P("**Asie orientale, Union européenne, Amérique du Nord.**"),
    TB(["Puissance", "Chiffre ou signe"], [
      ["**Économique**", "environ **¾ du PIB mondial**, à peu près ¼ chacun"],
      ["**Financière**", "réserves d’or, grandes monnaies (yuan, euro, dollar : « ¥€$ »), plus grandes bourses et banques"],
      ["**Militaire**", "plus de **80 %** des budgets militaires du monde"]
    ]),
    FIG("escalier"),
    TB(["Zone de libre-échange", "Part du PIB mondial", "Part de la population"], [["ALENA (Amérique du Nord)", "28 %", "7 %"], ["Union européenne", "23 %", "6,9 %"], ["ASEAN (Asie du Sud-Est)", "6 %", "8 %"]]),
    SRC("L’**ALENA** a été remplacé en 2020 par l’ACEUM (accord Canada-États-Unis-Mexique). La diapo date d’avant : cite l’ALENA comme dans le cours, en précisant si tu peux qu’il a changé de nom."),

    H("Multinationales et IDE", "Des entreprises qui produisent dans plusieurs pays, et l’argent qu’elles y investissent."),
    DEF("FMN (ou FTN)", "Firme qui possède ou contrôle des entreprises implantées dans plusieurs pays : une **maison-mère** et des **filiales**.", "Toyota ne se contente pas de vendre ses voitures en France : elle en fabrique à Valenciennes."),
    DEF("IDE, investissements directs à l’étranger", "Création ou achat d’une entreprise à l’étranger, et bénéfices réinvestis sur place. Logique de **production**, pas de placement financier.", "ouvrir une usine au Mexique est un IDE. Acheter trois actions mexicaines n’en est pas un."),
    TB(["Type de FMN", "Ce qu’elle cherche"], [
      ["**Primaire**", "des matières premières et des produits agricoles"],
      ["**Relais**", "produire sur place au lieu d’exporter"],
      ["**Atelier**", "des **bas salaires** (dans les années 90 : Asie, Mexique)"],
      ["**De services**", "banques, assurances, télécoms : la première source d’IDE"],
      ["**Globale**, ou hybride", "un peu de tout, partout : Coca-Cola, Disney"]
    ])
  ],
  keys: [
    ["Avantage absolu", "Adam Smith · moins cher que tous les autres"],
    ["Avantage comparatif", "David Ricardo · avantage le plus fort ou désavantage le plus faible"],
    ["Tableau de Ricardo", "vin : Portugal 80, Angleterre 120 · drap : 90 et 100"],
    ["HOS", "Heckscher, Ohlin, Samuelson · dotations en facteurs"],
    ["Paradoxe de Leontief", "les USA exportent des biens intensifs en travail"],
    ["Libre-échange britannique", "1840"],
    ["GATT", "1947 · 8 rounds jusqu’en 1993"],
    ["OMC", "1995 · règle les conflits commerciaux"],
    ["Clause de la nation la plus favorisée", "un avantage donné à un membre vaut pour tous"],
    ["GATS", "1997 · services"],
    ["Triade", "Asie orientale · UE · Amérique du Nord · ¾ du PIB mondial"],
    ["Budget militaire de la Triade", "plus de 80 % du total mondial"]
  ],
  todo: [
    "Distinguer mondialisation, internationalisation, globalisation",
    "Expliquer avantages absolus (Smith) et comparatifs (Ricardo)",
    "Expliquer HOS et le paradoxe de Leontief",
    "Citer les barrières tarifaires et non tarifaires",
    "Dater et décrire GATT, OMC, GATS et la clause de la nation la plus favorisée",
    "Expliquer le cercle vertueux croissance-échanges",
    "Distinguer commerce intra et inter-branche, DIT traditionnelle et nouvelle",
    "Décrire la Triade et ses facteurs de puissance",
    "Définir FMN, IDE et citer les 5 types de FMN",
    "Refaire l’exemple chiffré de Ricardo (vin et drap) et montrer le gain",
    "Citer les trois effets du commerce international",
    "Citer les étapes de l’intégration, de la zone de libre-échange à l’union monétaire"
  ],
  cards: [
    K("**Mondialisation** ?", "Émergence d’un vaste marché mondial des biens, services, capitaux et travail, qui s’affranchit des frontières et accroît les interdépendances."),
    K("**Internationalisation** ?", "Essor des échanges internationaux lié à l’ouverture croissante des économies nationales (qui ont encore des frontières). Le commerce est un facteur de croissance."),
    K("**Globalisation** ?", "Les **formes financières** de la mondialisation."),
    K("**Avantage absolu** (Adam Smith) ?", "Un pays qui vend un produit **moins cher que tous les autres** s’y spécialise et achète tout le reste."),
    K("**Avantage comparatif** (Ricardo) ?", "On compare les coûts **entre eux** : chaque pays se spécialise là où son avantage est le plus fort, ou son désavantage le plus faible. Même un pays moins bon partout y gagne."),
    K("Modèle **HOS** ?", "Heckscher, Ohlin, Samuelson : un pays exporte les biens qui utilisent beaucoup le **facteur qu’il a en abondance** (travail ou capital)."),
    K("**Paradoxe de Leontief** ?", "Les États-Unis, riches en capital, exportent des produits intensifs en **travail**."),
    K("Argument des **anti-libre-échange** ?", "Le commerce international favorise des **monopoles** qui imposent des prix plus élevés."),
    K("Libre-échange et **cycle** ?", "Périodes libre-échangistes : phases ascendantes. Périodes protectionnistes : phases descendantes."),
    K("**Barrières tarifaires** ?", "**Droits de douane** : renchérissent le produit (mark-up) et réduisent la compétitivité-prix sur le marché local."),
    K("**Barrières non tarifaires** ?", "**Quotas**, normes techniques sanitaires et environnementales, formalités administratives."),
    K("Évolution du libre-échange ?", "1840 : la Grande-Bretagne l’initie. Entre-deux-guerres : protectionnisme. Depuis 1945 : le libre-échange est la norme."),
    K("**GATT** ?", "1947. Accord multilatéral sur les tarifs douaniers et le commerce. **8 rounds** jusqu’en 1993."),
    K("**OMC** ?", "1995. Elle supervise le GATT, organise des conférences ministérielles et règle les conflits commerciaux."),
    K("**GATS** ?", "1997. Accord général sur le commerce des **services** (exclus jusque-là des négociations, comme l’agriculture)."),
    K("**Cercle vertueux** croissance-échanges ?", "Économies d’échelle ⇒ baisse du coût unitaire ⇒ compétitivité-prix ⇒ exportations ⇒ croissance."),
    K("Commerce **intra-branche** ou **inter-branche** : quelle différence ?", "Intra : produits de la même branche, entre pays riches (Renault contre Volkswagen). Inter : branches différentes (Nord-Sud, Nord-pays émergents).", "Commerce **intra-branche** vs **inter-branche** ?"),
    K("**DIT traditionnelle** ou **nouvelle** : qu’est-ce qui change ?", "Avant : le Nord fabrique, le Sud fournit des matières premières. Maintenant : les nouveaux pays industrialisés d’Asie fabriquent, même du haut de gamme ; les pays développés font la technologie et les services ; les plus pauvres restent aux produits primaires.", "**DIT traditionnelle** vs **nouvelle** ?"),
    K("**Triade** ?", "Asie orientale, Union européenne, Amérique du Nord : environ ¾ du PIB mondial, plus de 80 % du budget militaire mondial."),
    K("**FMN** et **IDE** ?", "FMN : maison-mère et filiales dans plusieurs pays. IDE : création ou acquisition d’entreprise à l’étranger + réinvestissement des bénéfices, logique de production."),
    K("Les **5 types de FMN** ?", "Primaires · relais · ateliers (bas salaires) · services (banques, assurances, télécoms) · globales ou hybrides."),
    K("L’exemple chiffré de **Ricardo** ?", "Vin : Portugal 80, Angleterre 120. Drap : 90 et 100. Le Portugal fait le vin, l’Angleterre le drap : 360 personnes suffisent au lieu de 390."),
    K("La **clause de la nation la plus favorisée** ?", "Tout avantage accordé à un pays membre doit être étendu à **tous** les membres. Principe de non-discrimination du GATT, repris par l’OMC."),
    K("Les **3 effets** du commerce international ?", "De **dimension** (économies d’échelle), de **diversification** (plus de choix, moins cher), de **concurrence** (productivité, innovation)."),
    K("**Balance commerciale** ou **des transactions courantes** ?", "Commerciale : les biens seulement. Transactions courantes : biens, services et certains transferts."),
    K("Les étapes de la **régionalisation** ?", "Zone de libre-échange → union douanière (tarif extérieur commun) → marché commun → union économique → union économique et monétaire → union économique totale."),
    K("Les principes du **GATT** ?", "**Libre-échange** : pas de quotas, droits de douane en baisse, règle de consolidation. **Multilatéralisme** : clause de la nation la plus favorisée.")
  ],
  quiz: [
    Q("Selon Ricardo, un pays doit se spécialiser dans…", ["le bien qu’il produit le moins cher au monde", "le bien où son avantage est le plus fort ou son désavantage le plus faible", "les biens de luxe", "les services uniquement"], 1,
      "Ricardo compare les coûts *entre eux* : on choisit ce qu’on fait le mieux, ou le moins mal.",
      "« Le moins cher au monde », c’est l’avantage **absolu** de Smith. Chez Ricardo, même un pays moins bon partout y gagne."),
    Q("Le paradoxe de Leontief observe que les États-Unis exportent des biens…", ["intensifs en capital", "intensifs en travail", "agricoles uniquement", "de haute technologie uniquement"], 1,
      "Le pays le plus riche en capital exporte des biens intensifs en travail : la théorie HOS prévoyait l’inverse.",
      "« Intensifs en capital » est ce que prévoit HOS. Le mot *paradoxe* t’indique que la réalité dit le contraire."),
    Q("L’OMC est née en…", ["1947", "1971", "1995", "1999"], 2,
      "L’OMC naît en 1995. Elle remplace les rounds du GATT par des conférences ministérielles et tranche les conflits commerciaux.",
      "1947 : GATT. 1971 : fin du dollar convertible. 1999 : euro. Retiens le trio 47, 95, 97 (GATT, OMC, GATS)."),
    Q("La clause de la nation la plus favorisée est liée…", ["à l’OMC", "au FMI", "au plan Marshall", "au SME"], 0,
      "Un avantage donné à un membre vaut pour tous. C’est un principe du GATT, repris par l’OMC.",
      "Malgré son nom, la clause *interdit* de favoriser quelqu’un."),
    Q("Le GATS concerne…", ["l’agriculture", "les services", "les matières premières", "les capitaux"], 1,
      "GATS : General Agreement on Trade in **Services**.",
      "L’agriculture était elle aussi exclue des négociations, mais ce n’est pas l’objet du GATS."),
    Q("Un quota est une barrière…", ["tarifaire", "non tarifaire", "monétaire", "fiscale"], 1,
      "Un quota limite les **quantités** : ce n’est pas une taxe, donc barrière non tarifaire.",
      "Tarifaire veut dire « droits de douane ». Pas de taxe, pas de tarif."),
    Q("Le commerce intra-branche concerne surtout…", ["Nord/Sud", "Nord-Nord", "Sud-Sud", "pays pauvres"], 1,
      "Entre pays riches, on s’échange des produits semblables, comme des voitures contre des voitures.",
      "Nord-Sud, c’est de l’**inter**-branche : des produits différents."),
    Q("La Triade représente environ…", ["¼ du PIB mondial", "½ du PIB mondial", "¾ du PIB mondial", "tout le PIB mondial"], 2,
      "Trois pôles, environ un quart chacun : ¾ du PIB mondial.",
      "¼, c’est la part d’*un seul* pôle. Et les 80 % concernent les budgets militaires."),
    Q("Les IDE s’inscrivent dans une logique…", ["financière", "de production", "de spéculation", "de change"], 1,
      "Un IDE crée ou achète une entreprise pour produire sur place.",
      "Acheter quelques actions étrangères pour les revendre est un placement *financier*, pas un IDE."),
    Q("Les FMN « ateliers » s’implantent…", ["près des matières premières", "dans les pays à bas salaires", "dans les paradis fiscaux", "uniquement en Europe"], 1,
      "Elles vont chercher des coûts de production plus bas, donc de bas salaires (Asie, Mexique dans les années 90).",
      "Près des matières premières, ce sont les FMN **primaires**."),
    Q("Le modèle HOS explique les avantages par…", ["la technologie", "les dotations en facteurs de production", "les goûts des consommateurs", "les économies d’échelle"], 1,
      "Chaque pays exporte ce qui utilise le facteur qu’il possède en abondance.",
      "Les économies d’échelle expliquent le cercle vertueux des échanges, pas l’avantage chez HOS."),
    Q("Pour produire un lot de vin et un lot de drap, il faut 80 et 90 personnes au Portugal, 120 et 100 en Angleterre. D’après Ricardo, l’Angleterre doit…", ["produire du vin", "produire du drap", "tout produire elle-même", "ne rien produire, car elle est moins efficace partout"], 1,
      "Elle est moins bonne partout, mais son retard est plus petit en drap (100 contre 90) qu’en vin (120 contre 80).",
      "« Ne rien produire » serait la conclusion de Smith. Compare toujours les *écarts*, pas les niveaux."),
    Q("Une union douanière, c’est une zone de libre-échange plus…", ["une monnaie unique", "un tarif extérieur commun", "un gouvernement commun", "un quota commun d’immigration"], 1,
      "Les membres suppriment les droits entre eux *et* appliquent le même tarif envers les autres pays (TEC).",
      "La monnaie unique arrive bien plus haut, à l’étape de l’union économique et **monétaire**."),
    Q("Produire en plus grande quantité fait baisser le coût de chaque unité. C’est…", ["une dépréciation", "une économie d’échelle", "un avantage absolu", "un quota"], 1,
      "Les coûts fixes (usine, recherche) se répartissent sur plus d’unités.",
      "Ne la confonds pas avec l’avantage absolu, qui compare *deux pays*, pas deux quantités.")
  ],
  exos: []
});

addTheme({
  id: "i7", subject: "intro", num: "Séance 7", title: "Les paiements internationaux",
  tag: "Étalon-or, Bretton Woods, changes flottants, SME, euro",
  ess: {
    une: "Pour commercer, les pays doivent s’accorder sur la **valeur de leurs monnaies**. L’histoire balance entre deux solutions : des taux **fixes**, stables mais contraignants, et des taux **flottants**, libres mais agités.",
    pts: [
      "**Étalon-or (1880-1914)** : chaque monnaie vaut un poids d’or. Stable, mais l’activité fait les montagnes russes.",
      "**Bretton Woods (1944-1971)** : tout le monde s’accroche au dollar, et le dollar à l’or (35 $ l’once).",
      "**1971** : Nixon coupe le lien avec l’or. **1976** (Jamaïque) : les monnaies flottent.",
      "**L’Europe** recrée des taux fixes : SME (± 2,25 %), crise de 1992, puis **euro** en 1999."
    ]
  },
  fiche: [
    H("Le système monétaire international", "Les règles du jeu pour payer quelqu’un qui n’utilise pas la même monnaie."),
    DEF("SMI", "Les méthodes utilisées pour échanger des biens, des dettes et des services entre pays de **devises différentes**.", "si un Français achète à un Américain, il faut savoir combien de francs valent un dollar. Le SMI, c’est l’accord sur ce prix."),
    FIG("smi"),
    P("Aujourd’hui, on parle de **polycentrisme monétaire** : plusieurs monnaies dominent ensemble, le dollar, l’euro et le yuan."),

    H("L’étalon-or (1880-1914)", "Chaque billet vaut un poids d’or, et l’or circule librement."),
    UL("**Convertibilité** : chaque monnaie est définie par un poids d’or. Franc germinal (1803) = 322,5 mg ; livre sterling = 7,32 g. D’où **1 £ = 25,22 F**.",
       "**Libre circulation** de l’or, à l’intérieur du pays et entre les pays.",
       "**Monométallisme** : un seul métal, l’or.",
       "Un système à la fois **neutre et contraignant**."),
    CMP(
      { title: "Currency Principle (Ricardo)", items: ["Autant d’or en réserve que de billets, **ni plus ni moins**", "On ne crée de la monnaie que si le stock d’or augmente", "Choix de la **Grande-Bretagne**"] },
      { title: "Banking Principle (Tooke)", items: ["Émission **plus souple**, selon les besoins de l’économie", "Avec un **plafond**", "Choix de la **France**"] }
    ),
    FIG("goldpoints"),
    P("**Pourquoi l’or bouge.** Quand un pays est en déficit, sa monnaie se déprécie. Plutôt que de perdre au change, il préfère payer directement en or : ce sont les **gold points**."),
    CO("trap", "Stabilité **monétaire** ne veut pas dire stabilité **économique**. L’étalon-or évite l’inflation, mais il rend l’activité très cyclique : c’est la raison de son déclin."),
    SRC("**322,5 mg et 25,22 F.** En divisant 7,32 g par 322,5 mg, on trouve 22,7, pas 25,22. C’est normal : 322,5 mg est le poids de la pièce (or à 90 %). En or pur, le franc pèse 290 mg, et là on retrouve 25,22. Retiens les chiffres du cours sans chercher à les diviser."),

    H("L’entre-deux-guerres : le système se casse", "La livre n’est plus assez forte, le dollar pas encore prêt, et personne ne coopère."),
    TB(["Étape", "Ce qui se passe"], [
      ["**Après 1918**", "le leadership britannique est contesté, la guerre a été financée par l’inflation : l’étalon-or décline"],
      ["**Gênes, 1922**", "**Gold Exchange Standard** : l’or reste la base, mais des **devises** servent aussi de réserves. Changes fixes, plus souples : la convertibilité n’est plus obligatoire"],
      ["**Après 1929**", "effondrement, pour trois raisons : monnaies nationales instables, livre qui perd son prestige face au dollar, manque de coopération"],
      ["**Balkanisation monétaire**", "le monde se coupe en zones fermées : **sterling** (1932), **franc** (Empire français), **dollar** (les deux Amériques)"]
    ]),
    P("Résultat : les échanges mondiaux chutent de **plus de 60 %** entre 1929 et 1933."),

    H("Bretton Woods (1944)", "Deux plans s’affrontent, le plan américain gagne : le dollar devient la monnaie du monde."),
    P("**D’accord sur deux points** : des taux de change **fixes**, et un étalon de **change-or** plutôt qu’un étalon-or."),
    TB(["", "Plan Keynes (Royaume-Uni)", "Plan White (États-Unis)"], [
      ["**Monnaie**", "une monnaie internationale, le **bancor**", "le **dollar**, convertible en or à **35 $ l’once**"],
      ["**Institution**", "une banque centrale internationale et une **Clearing Union** (compensation)", "le **FMI**"],
      ["**En cas de déséquilibre**", "les pays en excédent doivent aider les autres", "c’est aux pays en déficit de s’ajuster"],
      ["**But**", "qu’aucune monnaie nationale ne domine", "assurer la domination du dollar"]
    ]),
    TB(["Né à Bretton Woods", "Rôle"], [
      ["**FMI**, Fonds monétaire international", "régulation financière"],
      ["**BIRD**, aujourd’hui dans la Banque mondiale", "d’abord la reconstruction, aujourd’hui la lutte contre la pauvreté"]
    ]),
    FIG("nmoins1"),
    CH("La seconde faiblesse du système", [
      ["Les États-Unis importent plus qu’ils n’exportent", "", "c"],
      ["Ils paient en dollars, qui s’accumulent partout"],
      ["Trop de dollars dans le monde"],
      ["Inflation mondiale", "", "r"]
    ]),

    H("Du manque de dollars au trop-plein", "D’abord on en cherche, ensuite on ne sait plus quoi en faire."),
    TB(["Période", "Situation"], [
      ["**Dollar Gap** (1944-1958)", "**pénurie**. Les dollars ne sortent que par le déficit commercial américain et l’aide Marshall"],
      ["**Surabondance** (1958-1971)", "trop de dollars : le leadership américain est contesté"]
    ]),
    TB(["Pourquoi le dollar perd la confiance", ""], [
      ["**1959, première crise**", "certains pays demandent à échanger leurs dollars contre de l’or : le stock américain fond"],
      ["**Eurodollars**", "des dépôts en dollars gardés hors des États-Unis, surtout en Europe : la quantité de dollars échappe à tout contrôle"],
      ["**IDE américains**", "des capitaux sortent des États-Unis"],
      ["**Guerre du Vietnam**", "des dépenses militaires énormes, donc encore des dollars en plus"]
    ]),

    H("1971-1976 : la fin des taux fixes", "Plus assez d’or pour tous ces dollars : Nixon ferme le guichet."),
    TL([
      { d: "1967-1968", h: "Attaques spéculatives contre le dollar" },
      { d: "1971", h: "Fin de la convertibilité en or", p: "Annoncée par **Nixon**. Les accords de Washington créent un **tunnel de ± 2,25 %** autour du dollar." },
      { d: "Après 1973", h: "Les monnaies sortent du tunnel", p: "Le premier choc pétrolier l’emporte. Le cours parle d’« ère du non-système »." },
      { d: "1976", h: "Accords de la Jamaïque", p: "Deux règles : **démonétisation de l’or**, et plus de parités fixes. Chaque pays choisit son régime." }
    ]),

    H("Les changes flottants", "Le prix d’une monnaie se fixe comme celui des tomates : par l’offre et la demande."),
    CMP(
      { title: "Avantages", items: ["Les comptes extérieurs se rééquilibrent **automatiquement**", "Chaque pays mène sa politique économique plus librement"] },
      { title: "Inconvénients", items: ["**Volatilité** : les taux bougent sans arrêt", "Gérer cette instabilité devient une priorité"] }
    ),
    CO("trap", "**Dévaluation ou dépréciation ?** Dévaluation : *décision* officielle, en changes fixes. Dépréciation : baisse *sur le marché*, en changes flottants."),
    FIG("jcurve"),
    CH("Le cycle des dévaluations compétitives", [
      ["Un pays dévalue pour exporter plus", "", "c"],
      ["Ses voisins perdent des ventes"],
      ["Ils dévaluent à leur tour"],
      ["Personne n’a gagné", "toutes les monnaies sont moins crédibles, avec plus d’inflation", "r"]
    ]),

    H("Le SME puis l’euro", "L’Europe se remet des taux fixes, d’abord avec une marge, puis avec une seule monnaie."),
    UL("**1979** : création de l’**ECU**, un panier de monnaies européennes qui sert de cours pivot.",
       "**Mécanisme de change** : chaque monnaie peut varier de **± 2,25 %** autour de ce pivot (± 6 % pour l’Espagne et le Portugal).",
       "**FECOM** : un fonds de crédit, pour que les pays s’aident entre eux.",
       "On parle du **serpent monétaire dans le tunnel** : la monnaie ondule, mais ne sort pas du couloir.",
       "Le SME a été **très efficace contre l’inflation**."),
    FIG("serpent"),
    CH("La crise du SME (1992)", [
      ["Réunification allemande", "l’Ouest finance l’Est", "c"],
      ["Le déficit budgétaire allemand se creuse"],
      ["Risque d’inflation"],
      ["L’Allemagne monte ses taux d’intérêt", "politique restrictive"],
      ["Les autres doivent suivre, ou décrocher", "leurs marges de manœuvre disparaissent", "r"]
    ]),
    P("L’**euro (1999)** est la réponse à cette crise : une monnaie unique, émise par la seule **BCE**, au nom de l’intérêt européen."),
    CMP(
      { title: "Euro : avantages", items: ["Plus de **risque de change** entre membres", "Plus de **coûts de transaction** (frais de change)"] },
      { title: "Euro : inconvénients", items: ["Le taux de change n’est plus une **variable d’ajustement** : impossible de dévaluer", "Plus d’**autonomie monétaire**", "La BCE vise d’abord l’inflation"] }
    ),
    SRC("**Réunification allemande : 1989 ?** Le cours met 1989. C’est l’année de la chute du mur de Berlin ; la réunification date du **3 octobre 1990**. Écris « la réunification allemande, après la chute du mur en 1989 » : c’est juste dans les deux cas."),
    SRC("La diapo sur le SME annonce « 3 piliers » mais n’en liste que deux (mécanisme de change, FECOM). Le troisième est en général l’**ECU** lui-même. À confirmer.")
  ],
  keys: [
    ["Étalon-or", "1880-1914 · franc germinal 322,5 mg · £ = 25,22 F"],
    ["Currency / Banking Principle", "Ricardo, GB, strict / Tooke, France, souple avec plafond"],
    ["Conférence de Gênes", "1922 · Gold Exchange Standard"],
    ["Balkanisation", "zone sterling 1932 · échanges − 60 % (1929-1933)"],
    ["Bretton Woods", "1944 · 35 $ l’once · FMI et BIRD · Keynes (bancor) contre White (dollar)"],
    ["Dollar Gap", "1944-1958 · pénurie de dollars"],
    ["Surabondance du dollar", "1958-1971 · première crise en 1959"],
    ["Fin du dollar convertible en or", "1971 · Nixon · tunnel ± 2,25 %"],
    ["Accords de la Jamaïque", "1976 · changes flottants · or démonétisé"],
    ["SME", "1979 · ECU · ± 2,25 %"],
    ["Crise du SME", "1992 · réunification allemande"],
    ["Euro", "1999 · seule la BCE l’émet"]
  ],
  todo: [
    "Définir le SMI et dater ses grandes phases",
    "Décrire l’étalon-or (convertibilité, franc germinal, £) et l’ajustement par les gold points",
    "Opposer Currency Principle et Banking Principle",
    "Expliquer Gênes 1922 et l’effondrement après 1929 (3 raisons, balkanisation)",
    "Comparer les plans Keynes et White et citer les institutions de Bretton Woods",
    "Expliquer le principe de N − 1 et le passage du Dollar Gap à la surabondance",
    "Expliquer la fin de Bretton Woods (1971) et la Jamaïque (1976)",
    "Donner avantages et inconvénients des changes flottants et des dévaluations compétitives",
    "Expliquer le SME, la crise de 1992 et l’euro (avantages et inconvénients)",
    "Dessiner et expliquer la courbe en J après une dévaluation",
    "Distinguer dévaluation et dépréciation"
  ],
  cards: [
    K("**SMI** ?", "Système monétaire international : les méthodes pour échanger biens, dettes et services entre pays de devises différentes."),
    K("**Étalon-or** : caractéristiques ?", "Période 1880-1914. **Convertibilité-or** des monnaies, **libre circulation** de l’or, monométallisme. Système neutre et contraignant."),
    K("**Franc germinal** et livre sterling ?", "Franc germinal (1803) = **322,5 mg** d’or. Livre = **7,32 g** ⇒ **£ = 25,22 FF**."),
    K("**Currency Principle** ?", "Ricardo. Stricte équivalence entre stock d’or et billets émis. Adopté par la **Grande-Bretagne**."),
    K("**Banking Principle** ?", "Thomas Tooke. Émission plus souple, selon les besoins de l’économie, avec un plafond. Choix de la **France**."),
    K("Ajustement automatique par les **gold points** ?", "Déficit → on paie en or → moins de monnaie → les prix baissent → les exportations repartent → le déficit disparaît. Pour un excédent, tout s’inverse."),
    K("**Déclin** de l’étalon-or ?", "Stable et sans inflation, mais il favorise l’**instabilité économique** (cyclicité de la conjoncture). Déclin après la 1GM : leadership britannique contesté, guerre financée par l’inflation."),
    K("**Conférence de Gênes** (1922) ?", "**Gold Exchange Standard** : l’or reste la base, des devises servent de réserves aux banques centrales. Change fixe, convertibilité plus souple."),
    K("**3 raisons** de l’effondrement du SMI après 1929 ?", "Instabilité des systèmes monétaires nationaux · perte de prestige de la £ face au $ · manque de coopération internationale."),
    K("**Balkanisation monétaire** ?", "Zones monétaires protectionnistes : zone sterling (1932), zone franc, zone dollar. Échanges mondiaux -60 % entre 1929 et 1933."),
    K("**Bretton Woods** (1944) : points communs des deux plans ?", "Changes **fixes** et étalon de change-or (pas d’étalon-or)."),
    K("**Plan Keynes** ou **plan White** : quelle différence ?", "Keynes : une monnaie internationale (**bancor**), une banque centrale mondiale, les pays en excédent aident les autres. White : le **dollar** au centre (35 $ l’once), le **FMI**, les pays en déficit s’ajustent. White l’emporte.", "**Plan Keynes** vs **plan White** ?"),
    K("Institutions de **Bretton Woods** ?", "**FMI** (régulation financière) et **BIRD** (Banque mondiale, lutte contre la pauvreté)."),
    K("**Principe de N − 1** ?", "Avec N monnaies, il n’y a que N − 1 taux à défendre. Le pays leader n’en défend aucun : il est libre de sa politique monétaire, les autres subissent."),
    K("**Dollar Gap** ou **surabondance** : quelles dates, quelle situation ?", "Dollar Gap (1944-1958) : pénurie de dollars. Surabondance (1958-1971) : trop de dollars, leadership américain contesté.", "**Dollar Gap** vs **surabondance** ?"),
    K("Pourquoi le dollar perd son attrait ?", "1ʳᵉ crise de confiance en 1959 (conversion en or), eurodollars, IDE américains, dépenses militaires (Vietnam) ⇒ sorties de capitaux et inflation."),
    K("Que se passe-t-il en **1971** ?", "Après les attaques spéculatives, **Nixon** met fin à la convertibilité du dollar en or. Accords de Washington : tunnel de ±2,25 %.", "**1971** ?"),
    K("**Accords de la Jamaïque** (1976) ?", "Changes **flottants** : démonétisation de l’or, plus de parités fixes (chaque pays choisit son régime)."),
    K("Changes **flottants** : avantages et inconvénients ?", "Avantages : rééquilibrage automatique des comptes extérieurs, politiques plus autonomes. Inconvénients : volatilité, gestion de l’instabilité prioritaire."),
    K("**Dévaluations compétitives** ?", "Un pays dévalue pour gagner en compétitivité ; les voisins suivent. À la fin, toutes les monnaies sont moins crédibles et plus inflationnistes."),
    K("**SME** ?", "Système monétaire européen (1979). Chaque monnaie varie de ± 2,25 % autour d’un cours pivot en **ECU**. Le **FECOM** aide les pays. Très efficace contre l’inflation."),
    K("**Crise du SME** (1992) ?", "Réunification allemande (1989) ⇒ déficit budgétaire ⇒ risque d’inflation ⇒ taux élevés allemands ⇒ marges de manœuvre réduites pour les autres."),
    K("**Euro** : avantages et inconvénients ?", "Avantages : fin du risque de change, fin des coûts de transaction. Inconvénients : plus de variable d’ajustement par le change, plus d’autonomie monétaire, BCE centrée sur l’inflation."),
    K("La **courbe en J** ?", "Après une dévaluation, le solde commercial **plonge d’abord** (les importations coûtent plus cher), puis **remonte** (les exportations augmentent)."),
    K("**Étalon-or** ou **étalon de change-or** ?", "Étalon-or : chaque monnaie est convertible en or. Étalon de change-or (Gênes, Bretton Woods) : des **devises** servent aussi de réserves."),
    K("Que fait la banque centrale quand une monnaie touche le bord du **SME** ?", "Elle intervient : elle vend sa monnaie si elle est trop chère, elle l’achète si elle est trop faible, pour la ramener dans les ± 2,25 %.")
  ],
  quiz: [
    Q("Dans l’étalon-or, un déficit commercial entraîne…", ["une entrée d’or", "une sortie d’or puis une baisse des prix", "une hausse des prix", "aucun effet"], 1,
      "Le pays paie en or, il lui reste moins de monnaie, ses prix baissent, ses produits redeviennent compétitifs.",
      "Une *entrée* d’or suit un **excédent**, et fait monter les prix. Demande-toi toujours qui paie."),
    Q("Quel pays adopte le Currency Principle ?", ["La France", "L’Allemagne", "La Grande-Bretagne", "Les États-Unis"], 2,
      "La Grande-Bretagne suit Ricardo : autant de billets que d’or, pas un de plus.",
      "La France choisit le *Banking* Principle, plus souple, avec un plafond."),
    Q("Le **premier** Gold Exchange Standard est mis en place à…", ["Bretton Woods en 1944", "Gênes en 1922", "La Jamaïque en 1976", "Maastricht en 1992"], 1,
      "La conférence de Gênes (1922) ajoute des devises à l’or dans les réserves des banques centrales.",
      "Bretton Woods crée *aussi* un étalon de change-or, mais centré sur le dollar et 22 ans plus tard. Le mot « premier » tranche.",
      "Le Gold Exchange Standard est mis en place à…"),
    Q("Le plan Keynes prévoyait…", ["un étalon-or strict", "une monnaie internationale, le bancor", "la création du FMI", "des changes flottants"], 1,
      "Keynes voulait une monnaie qui n’appartienne à aucun pays : le bancor, avec une chambre de compensation (Clearing Union).",
      "Le FMI vient du plan **White**, qui l’a emporté. Et les deux plans voulaient des changes *fixes*."),
    Q("À Bretton Woods, le dollar est convertible en or au taux de…", ["10 $ l’once", "35 $ l’once", "100 $ l’once", "322 $ l’once"], 1,
      "35 $ pour une once d’or, garanti par les États-Unis.",
      "322 rappelle le poids du franc germinal (322,5 mg) : ne mélange pas les chiffres."),
    Q("Le principe de N − 1 signifie que…", ["le pays leader n’a pas de taux de change à respecter", "tous les pays ont le même taux", "il y a N monnaies et N taux", "le FMI fixe les taux"], 0,
      "Il y a N monnaies mais seulement N − 1 taux par rapport à la monnaie centrale. Le pays au centre n’a rien à défendre.",
      "« N monnaies et N taux » est faux justement parce qu’on compte les taux *par rapport au dollar*."),
    Q("Qui annonce la fin de la convertibilité du dollar en or en 1971 ?", ["Roosevelt", "Marshall", "Nixon", "Reagan"], 2,
      "Le président Richard Nixon l’annonce en 1971, après des attaques spéculatives et la fonte du stock d’or américain.",
      "Roosevelt avait suspendu la convertibilité pour les Américains en 1933 : c’est le New Deal, pas Bretton Woods."),
    Q("Les accords de la Jamaïque (1976) instaurent…", ["des changes fixes", "des changes flottants et la démonétisation de l’or", "l’euro", "le tunnel à ±2,25 %"], 1,
      "Jamaïque 1976 : les monnaies flottent et l’or perd son rôle monétaire.",
      "Le tunnel de ± 2,25 % date de 1971 (accords de Washington) : c’était une dernière tentative de changes presque fixes."),
    Q("Un inconvénient des changes flottants est…", ["la rigidité des parités", "la volatilité monétaire", "le manque d’autonomie", "la fin des échanges"], 1,
      "Les taux bougent en permanence au gré du marché : c’est la volatilité.",
      "La rigidité des parités est le défaut des changes **fixes**. Le manque d’autonomie aussi."),
    Q("La crise du SME de 1992 a pour contexte…", ["la crise de 1929", "la réunification allemande", "le choc pétrolier", "les subprimes"], 1,
      "L’Allemagne finance sa réunification, craint l’inflation, monte ses taux : les autres monnaies ne suivent plus.",
      "Le choc pétrolier (1973) a fait éclater le *tunnel*, pas le SME, qui n’existait pas encore."),
    Q("Un avantage de l’euro est…", ["la fin du risque de change entre pays membres", "plus d’autonomie monétaire", "le taux de change comme variable d’ajustement", "l’inflation plus forte"], 0,
      "Une seule monnaie : plus de mauvaise surprise sur le change entre pays membres, plus de frais de conversion.",
      "Les autres réponses sont des **pertes** : l’euro supprime l’autonomie monétaire et le change comme variable d’ajustement."),
    Q("La « balkanisation monétaire » désigne…", ["la création de l’euro", "la division du monde en zones monétaires protectionnistes", "la fin du Dollar Gap", "l’étalon-or"], 1,
      "Après 1929, le monde se coupe en zones sterling, franc et dollar, fermées les unes aux autres : les échanges chutent de plus de 60 %.",
      "Rien à voir avec l’euro, qui fait l’inverse : il réunit des monnaies."),
    Q("Juste après une dévaluation, le solde commercial a tendance à…", ["s’améliorer aussitôt", "se dégrader d’abord, puis s’améliorer", "ne pas changer", "s’améliorer d’abord, puis se dégrader"], 1,
      "Les importations déjà prévues coûtent tout de suite plus cher. Les exportations, elles, mettent du temps à augmenter : c’est la courbe en J.",
      "L’effet recherché arrive, mais plus tard. C’est le dessin de la lettre J : ça descend avant de monter."),
    Q("Une monnaie perd 10 % sur le marché, sans aucune décision officielle. C’est une…", ["dévaluation", "dépréciation", "démonétisation", "convertibilité"], 1,
      "En changes flottants, la valeur baisse par l’offre et la demande : dépréciation.",
      "Dévaluation suppose une *décision* officielle, dans un système de changes **fixes**."),
    Q("Dans le SME, une monnaie pouvait s’écarter de son cours pivot de…", ["± 1 %", "± 2,25 %", "± 10 %", "autant que le marché le voulait"], 1,
      "± 2,25 % autour de l’ECU (± 6 % pour l’Espagne et le Portugal). Au bord, les banques centrales intervenaient.",
      "Même chiffre que le tunnel de 1971, mais autour de l’**ECU**, plus autour du dollar.")
  ],
  exos: []
});
