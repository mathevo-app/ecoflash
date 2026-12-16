/* ============ INTRO À L'ANALYSE ÉCONOMIQUE — Séances 4 à 7 ============ */

addTheme({
  id: "i4", subject: "intro", num: "Séance 4", title: "Le financement de l’économie",
  tag: "Banques XIXe · loi bancaire 1945 · finance directe/indirecte · marchés · 3D",
  fiche: [
    H("Financer, c’est quoi ?"),
    P("**Financement** : obtenir les ressources monétaires nécessaires à un projet (particuliers, entreprises, institutions)."),
    TB(["Les 4 sources de financement"], [["**1.** Épargne des particuliers"], ["**2.** Fonds propres (**autofinancement**)"], ["**3.** Crédit (fonds d’emprunt)"], ["**4.** Prélèvements obligatoires (impôts, cotisations)"]]),
    H("Les banques au XIXe siècle"),
    UL("Héritage de l’Ancien Régime : **circulation métallique** (or, argent) et **monnaie scripturale**.",
       "**John Law (1718)** : préconise le **papier-monnaie**. Sa banque devient **Banque Royale**, banque d’émission (billets de 1720).",
       "La contribution bancaire à la **première révolution industrielle** reste limitée : innovations financées par l’**autofinancement**."),
    CMP(
      { title: "Modèle britannique : spécialisation", items: [
        "**Banques d’affaires** : financement de l’investissement long (chemins de fer, industrie, immobilier). Ex. Banque de Paris et des Pays-Bas (fusion **1872**)",
        "**Banques de dépôt** : épargne privée, crédit **court terme**, « banques à guichets ». Ex. **Crédit Lyonnais 1863**, **Société Générale 1864**",
        "La **France** suit ce modèle à partir de **1860**" ] },
      { title: "Modèle allemand : banque universelle", items: [
        "Banque « **à tout faire** »",
        "Gère tout : financement de l’investissement et gestion de l’épargne",
        "Collecte les dépôts pour les transformer en **crédit** à l’investissement ou à la consommation" ] }
    ),
    H("L’impossible retour à l’étalon-or"),
    UL("**1919-1926** : forte dépréciation du franc, inflation, instabilité monétaire donc politique.",
       "**Franc Poincaré (1928)** : dernière tentative de retour à l’étalon-or (**1/5 du franc germinal**).",
       "**1929** : effondrement du Gold Exchange Standard en Grande-Bretagne.",
       "Keynes qualifie l’étalon-or de **« relique barbare »** : la défense aveugle de la parité-or doit laisser place à une gestion plus réaliste de la monnaie."),
    H("Les Trente Glorieuses : la loi bancaire de 1945"),
    UL("**Nationalisation de la Banque de France** (actionnaires indemnisés en obligations) et de 3 banques : **Crédit Lyonnais, Société Générale, future BNP**.",
       "**Confirmation de la spécialisation** : banques de dépôt et banques d’affaires. Cloisonnement renforcé par Crédit Agricole, Crédit Mutuel, Banque Populaire.",
       "La **réforme de 1966** remet en cause cette distinction."),
    H("L’économie d’endettement (1950-1990)"),
    P("Les entreprises se financent surtout par le **crédit bancaire** (**finance indirecte**) : les investissements **longs** sont financés par des ressources **courtes** (dépôts)."),
    TB(["Voie de financement", "Description"], [
      ["**Interne**", "**Autofinancement**"],
      ["**Externe directe**", "Appel à l’épargne **directement** sur le **marché financier**"],
      ["**Externe indirecte**", "Via des **intermédiaires financiers** (banques)"]
    ]),
    H("Le rôle de la banque centrale"),
    UL("**Banque des banques** (refinancement) et banque de l’État.",
       "**Monopole d’émission** de la monnaie fiduciaire : lui permet de fixer les taux d’intérêt et de mener la politique monétaire.",
       "**Prêteur en dernier ressort** : assure le bouclage du circuit financier.",
       "**Gestion des réserves de change** (or, devises) : intervention sur le marché des changes."),
    TL([
      { d: "1800", h: "Banque de France", p: "Champ d’action limité à Paris. Statut de banque **privée**." },
      { d: "1945", h: "Nationalisation", p: "La BdF passe à l’État." },
      { d: "1992-1993", h: "Maastricht, SEBC, indépendance", p: "La perspective du SEBC permet l’indépendance de la Banque de France (1993)." }
    ]),
    H("Finance directe ou indirecte"),
    UL("Années **70-80** : opposition entre pays à finance **indirecte** (France, Japon) et pays à finance **directe** (USA, Royaume-Uni : marché monétaire pour le court terme, marché des capitaux pour le long terme).",
       "**Depuis 1985**, la finance directe domine de plus en plus. Causes : évolution technologique et **concurrence internationale entre places financières**."),
    TB(["Marché", "Contenu"], [
      ["**Marché de taux**", "Dette. **Monétaire** : dettes < 1 an. **Obligataire** : dettes > 1 an"],
      ["**Forex**", "Devises. États, banques, fonds, entreprises importatrices/exportatrices (couverture du risque de change)"],
      ["**Marché d’actions**", "Titres de propriété. **Seul ouvert aux particuliers.** Très exposé aux dérèglements (crise 2007-2011)"],
      ["**Or et argent**", "Minuscules par rapport aux autres"]
    ]),
    CO("tip", "**Règle des 3D** : **D**écloisonnement, **D**éréglementation, **D**ésintermédiation. Conséquences : meilleure allocation des ressources, mais système **plus instable et plus risqué**."),
    H("La Bourse et le CAC 40"),
    UL("**1724** : naissance de la Bourse de Paris (Hôtel Mazarin). **1826** : installation au palais Brongniart.",
       "**CAC 40** (1987) : « cotation assistée en continu », calculé sur les **40** plus grandes valeurs. Capitalisation multipliée par **17 en 20 ans**.",
       "**5 rôles de la Bourse** : financer les entreprises · lieu d’épargne · gestion (transfert) du risque · indicateur économique · chambre de compensation.")
  ],
  keys: [
    ["4 sources de financement", "épargne · fonds propres · crédit · prélèvements obligatoires"],
    ["John Law", "1718 · papier-monnaie · Banque Royale"],
    ["Crédit Lyonnais / Société Générale", "1863 / 1864 · banques de dépôt"],
    ["Banque de Paris et des Pays-Bas", "fusion en 1872 · banque d’affaires"],
    ["Franc Poincaré", "1928 · 1/5 du franc germinal"],
    ["Loi bancaire", "1945 · nationalisation BdF + 3 banques · réforme de 1966"],
    ["Économie d’endettement", "1950-1990 · finance indirecte"],
    ["Banque de France", "1800 (privée) · 1945 nationalisée · 1993 indépendante"],
    ["Finance directe domine", "depuis 1985"],
    ["Règle des 3D", "décloisonnement · déréglementation · désintermédiation"],
    ["Bourse de Paris", "1724 Hôtel Mazarin · 1826 palais Brongniart"],
    ["CAC 40", "1987 · 40 valeurs · capitalisation ×17 en 20 ans"]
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
    "Citer les rôles de la Bourse et les dates clés (1724, 1826, 1987)"
  ],
  cards: [
    K("**Financement** ?", "Opération qui consiste à obtenir les ressources monétaires nécessaires à la réalisation d’un projet."),
    K("Les **4 sources** de financement ?", "Épargne des particuliers · fonds propres (autofinancement) · crédit (fonds d’emprunt) · prélèvements obligatoires."),
    K("**John Law** (1718) ?", "Banquier écossais qui préconise le **papier-monnaie**. Sa banque devient la **Banque Royale** (banque d’émission)."),
    K("Comment la 1ʳᵉ révolution industrielle est-elle financée ?", "Surtout par l’**autofinancement** : la contribution bancaire reste limitée."),
    K("**Modèle britannique** de banque ?", "**Spécialisation** : banques d’affaires (investissement long) et banques de dépôt (crédit court, guichets). La France le suit à partir de 1860."),
    K("**Banque de dépôt** vs **banque d’affaires** ?", "Dépôt : épargne privée, crédit à **court terme** (Crédit Lyonnais 1863, Société Générale 1864). Affaires : investissement **long** (Banque de Paris et des Pays-Bas, 1872)."),
    K("**Banque universelle** ?", "Modèle **allemand** : banque « à tout faire » qui collecte les dépôts et finance investissement et consommation."),
    K("**Franc Poincaré** ?", "1928 : dernière tentative de retour à l’étalon-or, valant 1/5 du franc germinal."),
    K("Keynes et l’étalon-or ?", "Il le nomme **« relique barbare »** : il faut une gestion plus réaliste de la monnaie."),
    K("**Loi bancaire de 1945** ?", "Nationalisation de la **Banque de France** et de 3 banques (**Crédit Lyonnais, Société Générale, future BNP**) ; confirmation de la spécialisation. Remise en cause par la réforme de **1966**."),
    K("**Économie d’endettement** (1950-1990) ?", "Les entreprises se financent surtout par le **crédit bancaire** (finance indirecte) : le long terme est financé par des ressources courtes (dépôts)."),
    K("**Financement interne** vs **externe** ?", "Interne : **autofinancement**. Externe : appel à l’épargne, directement sur le marché ou indirectement via les intermédiaires financiers."),
    K("Les **4 fonctions** de la banque centrale ?", "Banque des banques (et de l’État) · monopole d’émission de la monnaie fiduciaire · prêteur en dernier ressort · gestion des réserves de change."),
    K("**Banque de France** : dates ?", "Créée en **1800** (banque privée, limitée à Paris), nationalisée en **1945**, indépendante en **1993**."),
    K("**Finance directe** vs **indirecte** ?", "Indirecte : via les banques (France, Japon). Directe : via les marchés financiers (USA, Royaume-Uni). Depuis **1985**, la directe domine de plus en plus."),
    K("Les **4 marchés financiers** ?", "Marché de taux (monétaire < 1 an, obligataire > 1 an) · Forex · marché d’actions · marchés de l’or et de l’argent."),
    K("Quel marché est le seul ouvert aux **particuliers** ?", "Le **marché d’actions**."),
    K("La règle des **3D** ?", "**D**écloisonnement, **D**éréglementation, **D**ésintermédiation. Meilleure allocation des ressources mais système plus instable et risqué."),
    K("Dates de la **Bourse de Paris** ?", "**1724** Hôtel Mazarin ; **1826** palais Brongniart. **CAC 40** en **1987**."),
    K("**CAC 40** ?", "« Cotation assistée en continu », calculé sur les **40** plus grandes valeurs. Capitalisation multipliée par 17 en 20 ans."),
    K("Les **rôles de la Bourse** ?", "Financement des entreprises · lieu d’épargne · gestion du risque · indicateur économique · chambre de compensation.")
  ],
  quiz: [
    Q("Parmi ces sources, laquelle est du financement **interne** ?", ["Le crédit bancaire", "L’autofinancement", "L’émission d’actions", "Les obligations"], 1, "Interne = fonds propres, autofinancement."),
    Q("Le modèle bancaire de la banque « à tout faire » est…", ["britannique", "allemand", "français", "américain"], 1, "Banque universelle : modèle allemand."),
    Q("La loi bancaire de 1945 a…", ["privatisé la Banque de France", "nationalisé la Banque de France et trois banques", "supprimé les banques de dépôt", "créé l’euro"], 1, "Nationalisation de la BdF, du Crédit Lyonnais, de la Société Générale et de la future BNP."),
    Q("Keynes qualifie l’étalon-or de…", ["pilier de la stabilité", "relique barbare", "outil de relance", "mécanisme neutre"], 1, "« Relique barbare »."),
    Q("Dans une économie d’endettement, les entreprises se financent surtout…", ["sur les marchés financiers", "par le crédit bancaire", "par l’impôt", "par la création monétaire"], 1, "Finance indirecte via les banques (1950-1990)."),
    Q("Quelle fonction n’appartient PAS à la banque centrale ?", ["Prêteur en dernier ressort", "Banque des banques", "Fixer les prix des entreprises", "Gestion des réserves de change"], 2, "Les 4 fonctions : banque des banques, émission, prêteur en dernier ressort, réserves de change."),
    Q("Depuis 1985, quelle finance domine de plus en plus ?", ["La finance indirecte", "La finance directe", "L’autofinancement", "Le troc"], 1, "La finance directe, via les marchés financiers."),
    Q("Le marché obligataire concerne des dettes de durée…", ["inférieure à 1 an", "supérieure à 1 an", "nulle", "uniquement de 24 h"], 1, "Monétaire : < 1 an. Obligataire : > 1 an."),
    Q("Les « 3D » désignent…", ["Décloisonnement, Déréglementation, Désintermédiation", "Dette, Déficit, Dévaluation", "Demande, Dépense, Déflation", "Dollar, Deutsche Mark, Drachme"], 0, "Règle de la globalisation financière."),
    Q("Le CAC 40 a été créé en…", ["1724", "1826", "1987", "1999"], 2, "1987 : cotation assistée en continu, 40 valeurs."),
    Q("Le seul marché financier ouvert aux particuliers est celui…", ["du Forex", "des actions", "de l’or", "monétaire"], 1, "Le marché d’actions.")
  ],
  exos: []
});

addTheme({
  id: "i5", subject: "intro", num: "Séance 5", title: "L’État et les politiques économiques",
  tag: "Mercantilisme · New Deal · carré magique · Stop & Go · demande vs offre",
  fiche: [
    H("Politique économique et économie politique"),
    UL("**Politique économique** : ensemble des interventions des administrations publiques (État, banque centrale, collectivités) pour atteindre des objectifs (croissance, plein-emploi, justice sociale) et corriger des déséquilibres (inflation, inégalités, chômage, déficit public, excès de création monétaire).",
       "**Économie politique** : étude des conséquences économiques de ces interventions."),
    H("L’interventionnisme de l’État dans le temps"),
    TB(["Période", "Doctrine / événement"], [
      ["XVIe-XIXe", "**Mercantilisme**. Commercialiste (GB) : excédent commercial (X − M) > 0, exporter cher et importer peu. Industrialiste (France) : subventions, commandes, entreprises d’État. Bulloniste : les métaux précieux sont la richesse"],
      ["Réaction", "**Libéralisme** : libre-échange, liberté d’entreprendre, État le plus limité possible"],
      ["Fin XIXe", "**Interventionnisme libéré** : l’État fixe les règles du marché et de la concurrence sans contribuer directement au développement"],
      ["Guerres mondiales", "**État-gendarme** : l’État mobilise l’économie. Financement : épargne (S), impôts (T), emprunts étrangers, création monétaire ⇒ transformation en **État-providence**"],
      ["Entre-deux-guerres", "**Nationalisme**, **protectionnisme** (prohibition). Contre la crise de 1929 : politiques **malthusiennes** de déflation (baisse des salaires, baisse de G). Elles **aggravent** la crise"],
      ["1932-1933", "**Relance de la demande** : l’État exerce une **fonction de régulation**"]
    ]),
    TB(["New Deal (Roosevelt)", "Contenu"], [
      ["**1er (1933-1935)**", "Banking Act · inconvertibilité du dollar en or · AAA (Agricultural Adjustment Act) · grands travaux"],
      ["**2e (1935)**", "Social Security Act · Work act · nouvelle politique de grands travaux"]
    ]),
    H("Politique conjoncturelle et carré magique"),
    P("**Politique économique** : stratégie qui articule des instruments pour atteindre des objectifs. **3 phases** : (1) **diagnostic** à partir des indices conjoncturels, (2) **priorités**, (3) **instruments**. La **conjoncture** est l’ensemble des agrégats macroéconomiques."),
    CO("tip", "**Carré magique de Kaldor** : 4 objectifs finaux : **croissance** · **plein-emploi** · **stabilité des prix** · **équilibre extérieur** (balance des paiements)."),
    TB(["Politique conjoncturelle", "Principe"], [
      ["**Monétaire**", "Banque centrale : taux d’intérêt, masse monétaire"],
      ["**Fiscale**", "Prélèvement des impôts : nature et taux de l’impôt"],
      ["**Budgétaire**", "Répartition des prélèvements et affectations : subventions, investissements publics"],
      ["**De change**", "Agit sur le taux de change"]
    ]),
    TB(["Règle", "Énoncé"], [
      ["**Tinbergen**", "Il faut **autant d’instruments que d’objectifs** (4 objectifs ⇒ au moins 4 politiques)"],
      ["**Mundell**", "On affecte chaque instrument à l’objectif où il est **relativement le plus efficace**"]
    ]),
    H("Relance, rigueur, Stop & Go"),
    UL("**Trente Glorieuses** : objectifs de croissance et plein-emploi ⇒ gestion expansionniste (taux d’intérêt faibles, dépenses budgétaires importantes) ⇒ souvent **surchauffe** (forte croissance avec inflation).",
       "**Stop & Go** (contre-cyclique) : **rigueur** en phase de croissance (éviter la surchauffe), **relance** en phase de récession (éviter déflation et chômage). Amortit les crises et lisse la croissance.",
       "**Années 70** : stagflation. Inflation d’abord structurelle (années 60) puis rampante (début 80) à cause de la spirale salaire-prix-salaire et du premier choc pétrolier ⇒ politiques conjoncturelles traditionnelles **inefficaces**.",
       "**Années 80** : lutte contre l’inflation par la **hausse des taux d’intérêt**. Les plans de régulation de la demande sont remplacés par des politiques de **rigueur** (stabilité des prix)."),
    H("Politique de demande ou politique d’offre"),
    TB(["", "Politique de **demande**", "Politique d’**offre**"], [
      ["**Objectif**", "Augmenter la consommation et la demande des ménages", "Améliorer la **compétitivité** : produire à moindre coût, baisser les prix"],
      ["**Limites**", "Les ménages **épargnent** · la conso se porte sur les **importations** (la relance est exportée) · le revenu du chômage devient intéressant par rapport au revenu d’activité", "L’entreprise **garde le profit** sans baisser son prix · l’État augmente la pression fiscale, les ménages consomment moins"]
    ]),
    H("Politique structurelle"),
    UL("**1945-1975** : politique industrielle interventionniste (concentration, spécialisation).",
       "**À partir de 1980** : désengagement de l’État, la régulation passe par le marché.",
       "**1986** : privatisations (TF1, Suez, Paribas…), ralenties par le krach de 1987. **1988-1993** : règle du « **ni-ni** » (ni nationalisation ni privatisation). **Depuis 1993** : privatisations irrégulières.")
  ],
  keys: [
    ["Mercantilisme", "commercialiste (GB) · industrialiste (France) · bulloniste (métaux)"],
    ["Carré magique (Kaldor)", "croissance · plein-emploi · stabilité des prix · équilibre extérieur"],
    ["Règle de Tinbergen", "autant d’instruments que d’objectifs"],
    ["Règle de Mundell", "instrument affecté à l’objectif où il est le plus efficace"],
    ["New Deal", "Roosevelt · 1933-1935 puis 1935"],
    ["Stop & Go", "rigueur en croissance · relance en récession"],
    ["Politiques malthusiennes", "baisse des salaires et de G · aggravent la crise"],
    ["Privatisations", "1986 · « ni-ni » 1988-1993 · irrégulières depuis 1993"]
  ],
  todo: [
    "Distinguer politique économique et économie politique",
    "Décrire les 3 formes de mercantilisme et l’opposition libéralisme / protectionnisme",
    "Expliquer le passage État-gendarme → État-providence",
    "Expliquer pourquoi les politiques malthusiennes aggravent la crise",
    "Citer le contenu des deux New Deal",
    "Citer le carré magique, les 4 politiques conjoncturelles et les règles de Tinbergen et Mundell",
    "Expliquer le Stop & Go et la fin des politiques conjoncturelles dans les années 70-80",
    "Comparer politique de demande et d’offre (limites)",
    "Dater l’évolution de la politique structurelle (1945-75, 1980, 1986, ni-ni)"
  ],
  cards: [
    K("**Politique économique** ?", "Ensemble des interventions des administrations publiques (État, banque centrale, collectivités) pour atteindre des objectifs et corriger des déséquilibres."),
    K("**Économie politique** ?", "Étude des conséquences économiques des interventions de l’État."),
    K("Les **3 mercantilismes** ?", "**Commercialiste** (GB : (X − M) > 0), **industrialiste** (France : politique industrielle), **bulloniste** (richesse = métaux précieux)."),
    K("**Libéralisme** ?", "Les libertés économiques (libre-échange, entreprendre, consommer, travailler) sont nécessaires et l’intervention de l’État doit être limitée."),
    K("**Interventionnisme libéré** (fin XIXe) ?", "L’État met en place les règles du marché et de la concurrence, mais ne contribue pas directement au développement."),
    K("**État-gendarme** pendant les guerres ?", "L’État mobilise l’économie pour les dépenses militaires, financées par S, T, emprunts étrangers, création monétaire. Les guerres le transforment en **État-providence**."),
    K("**Politiques malthusiennes** (années 30) ?", "Politiques de **déflation** : baisse des salaires et des dépenses publiques. Elles **aggravent** la crise."),
    K("**New Deal** : contenu ?", "1er (1933-35) : Banking Act, inconvertibilité du dollar en or, AAA, grands travaux. 2e (1935) : Social Security Act, Work act, grands travaux."),
    K("Les **3 phases** d’une politique économique ?", "1) Diagnostic (indices conjoncturels). 2) Priorités. 3) Instruments."),
    K("**Carré magique** de Kaldor ?", "4 objectifs : **croissance**, **plein-emploi**, **stabilité des prix**, **équilibre extérieur**."),
    K("Les **4 politiques conjoncturelles** ?", "Monétaire · fiscale (impôts) · budgétaire (répartition et affectation des prélèvements) · de change."),
    K("**Politique fiscale** vs **budgétaire** ?", "Fiscale : prélèvement des impôts (nature, taux). Budgétaire : répartition et affectation des prélèvements (subventions, investissements publics)."),
    K("**Règle de Tinbergen** ?", "Autant d’**instruments** que d’**objectifs** (4 objectifs ⇒ au moins 4 politiques)."),
    K("**Règle de Mundell** ?", "Chaque instrument est affecté à l’objectif pour lequel il est **relativement le plus efficace**."),
    K("**Stop & Go** ?", "Politique **contre-cyclique** : rigueur en croissance (éviter la surchauffe), relance en récession (éviter déflation et chômage)."),
    K("Pourquoi les politiques conjoncturelles échouent-elles dans les **années 70** ?", "**Stagflation** (inflation + chômage) : spirale salaire-prix-salaire et choc pétrolier rendent les outils traditionnels inefficaces."),
    K("Politique des **années 80** ?", "Lutte contre l’inflation par la **hausse des taux d’intérêt** ; rigueur et stabilité des prix remplacent la régulation de la demande."),
    K("Politique de **demande** : limites ?", "Les ménages **épargnent**, la consommation se porte sur les **importations** (relance exportée), l’allocation chômage devient attractive."),
    K("Politique d’**offre** : objectif et limites ?", "Objectif : compétitivité (produire à moindre coût). Limites : l’entreprise garde le profit sans baisser son prix ; la pression fiscale réduit la demande."),
    K("**Politique structurelle** en France ?", "1945-75 : industrielle, interventionniste. Dès 1980 : désengagement. 1986 : privatisations. 1988-93 : « ni-ni ». Depuis 1993 : privatisations irrégulières.")
  ],
  quiz: [
    Q("Le mercantilisme **bulloniste** considère que la richesse est…", ["l’industrie", "les excédents commerciaux", "les métaux précieux", "la monnaie scripturale"], 2, "Bulloniste : la quantité d’or détenue. Commercialiste : excédent commercial. Industrialiste : politique industrielle."),
    Q("Les politiques malthusiennes des années 30 consistent à…", ["relancer la demande", "baisser salaires et dépenses publiques", "nationaliser les banques", "dévaluer"], 1, "Politiques de déflation : elles aggravent la crise."),
    Q("Le « carré magique » comprend…", ["croissance, plein-emploi, stabilité des prix, équilibre extérieur", "impôts, dépenses, dette, change", "offre, demande, monnaie, change", "salaires, profits, rentes, impôts"], 0, "Carré magique de Kaldor : 4 objectifs finaux de la politique conjoncturelle."),
    Q("La règle de Tinbergen dit qu’il faut…", ["autant d’instruments que d’objectifs", "un seul instrument pour tout", "plus d’objectifs que d’instruments", "supprimer les objectifs"], 0, "Pour 4 objectifs, au moins 4 politiques."),
    Q("Le « Stop & Go » est une politique…", ["pro-cyclique", "contre-cyclique", "structurelle", "de change"], 1, "Rigueur en croissance, relance en récession."),
    Q("La règle du « ni-ni » (1988-1993) signifie…", ["ni impôts ni dépenses", "ni nationalisation ni privatisation", "ni inflation ni chômage", "ni euro ni franc"], 1, "Pause dans les privatisations et les nationalisations."),
    Q("Le New Deal est un programme de…", ["Roosevelt", "Keynes", "Marshall", "Poincaré"], 0, "Franklin Roosevelt : 1933-1935 puis 1935."),
    Q("Une limite de la politique de demande est que la consommation se porte sur…", ["l’épargne", "les importations", "les exportations", "les impôts"], 1, "La relance est « exportée »."),
    Q("Quelle politique agit sur le taux de change ?", ["Budgétaire", "Fiscale", "Monétaire", "De change"], 3, "Politique de change."),
    Q("Après les années 70, la politique conjoncturelle change de cap en…", ["relançant la demande", "luttant contre l’inflation par la hausse des taux", "nationalisant massivement", "supprimant l’État"], 1, "Années 80 : rigueur et stabilité des prix."),
    Q("Le libéralisme est né en réaction…", ["à l’État-providence", "au protectionnisme mercantiliste", "à l’euro", "au New Deal"], 1, "Le protectionnisme fait naître un système de valeurs inverses : le libéralisme.")
  ],
  exos: []
});

addTheme({
  id: "i6", subject: "intro", num: "Séance 6", title: "L’internationalisation des économies",
  tag: "Smith, Ricardo, HOS, Leontief · GATT, OMC · Triade · FMN et IDE",
  fiche: [
    H("Trois mots à ne pas confondre"),
    TB(["Notion", "Définition"], [
      ["**Mondialisation**", "Émergence d’un vaste marché mondial des biens, services, capitaux et force de travail, qui s’affranchit des frontières et accroît les interdépendances"],
      ["**Internationalisation**", "Essor des échanges internationaux : ouverture croissante d’économies nationales qui ont encore des frontières. Le commerce international est un facteur de croissance"],
      ["**Globalisation**", "Les **formes financières** de la mondialisation"]
    ]),
    H("Pourquoi les pays échangent-ils ? Les théories pro-libre-échange"),
    TB(["Théorie", "Idée"], [
      ["**Avantages absolus** (Adam Smith)", "Chaque pays se spécialise dans les biens pour lesquels il a un **avantage absolu** (il les vend moins cher que tous les autres) et achète tout le reste"],
      ["**Avantages comparatifs** (David Ricardo)", "On raisonne en **coûts comparatifs** : chacun se spécialise là où son avantage est **le plus fort** ou son désavantage **le plus faible**"],
      ["**HOS** (Heckscher-Ohlin-Samuelson)", "Modèle néoclassique de base. Ce sont les **dotations initiales en facteurs** de production qui créent les avantages : chaque pays se spécialise dans les biens intensifs dans le facteur dont il est **le mieux doté**"]
    ]),
    CO("trap", "**Paradoxe de Leontief** : les États-Unis, très riches en capital, exportent des produits relativement intensifs en **travail** (contraire à HOS)."),
    UL("**Courant anti-libre-échange** : le commerce international favorise les **monopoles** qui imposent des prix plus élevés. Limite : les études économétriques montrent que le **protectionnisme** dégrade la situation de tous les pays.",
       "Le commerce suit la croissance : périodes **libre-échangistes** en phase **ascendante** du cycle, périodes **protectionnistes** en phase **descendante**."),
    H("Barrières et institutions du libre-échange"),
    TB(["Barrières", "Exemples"], [
      ["**Tarifaires**", "Droits de douane (mark-up) : baisse de la compétitivité-prix sur le marché local"],
      ["**Non tarifaires**", "Limitations quantitatives (**quotas**), normes techniques sanitaires/environnementales, formalités administratives"],
      ["**Dépréciation**", "Dépréciation de la monnaie, citée comme barrière dans le cours (elle renchérit les importations)"]
    ]),
    TL([
      { d: "1840", h: "La Grande-Bretagne initie le libre-échange", p: "Baisse des droits de douane, suivie par de nombreux pays." },
      { d: "Entre-deux-guerres", h: "Retour au protectionnisme", p: "" },
      { d: "1947", h: "GATT", p: "Accord général sur les tarifs douaniers et le commerce. Accord multilatéral : **8 rounds** jusqu’en **1993**." },
      { d: "1995", h: "OMC", p: "Supervise le GATT. Conférences ministérielles à la place des rounds. **Clause de la nation la plus favorisée.**" },
      { d: "1997", h: "GATS", p: "Accord général sur le commerce des **services** (agriculture et services étaient exclus des négociations)." }
    ]),
    H("Structure des échanges"),
    UL("**Cercle vertueux** : croissance ⇒ échanges ⇒ **économies d’échelle** (baisse du coût unitaire) ⇒ compétitivité-prix ⇒ exportations ⇒ croissance.",
       "**Commerce intra-branche** : flux croisés dans la **même branche** (Nord-Nord). **Commerce inter-branche** : branches différentes (Nord/Sud, Nord/émergents).",
       "**DIT** (division internationale du travail) fondée sur les avantages comparatifs : ressources naturelles, facteurs disponibles (L, K), coûts de production."),
    CMP(
      { title: "DIT traditionnelle", items: ["**Nord** : produits manufacturés et services", "**Sud** : produits primaires (agricoles, matières premières)"] },
      { title: "« Nouvelle » DIT", items: ["**Pays industrialisés asiatiques** : manufacturés, y compris haut de gamme", "**Pays développés** : produits technologiques et services très qualifiés", "**Pays les plus pauvres** : produits primaires à faible valeur ajoutée"] }
    ),
    H("La Triade"),
    UL("**3 pôles** : Asie orientale · Union européenne · Amérique du Nord. Ils échangent d’abord **entre eux**.",
       "**Puissance économique** : environ ¾ du PIB mondial (≈ ¼ chacun). **Financière** : réserves d’or, monnaies ($, €, ¥), grandes bourses et banques. **Militaire** : plus de **80 %** du budget militaire mondial."),
    H("Firmes multinationales et IDE"),
    DEF("FMN / FTN", "Firme possédant ou contrôlant des entreprises implantées dans plusieurs pays : maison-mère et **filiales**, selon des stratégies qui se traduisent par des **IDE**."),
    DEF("IDE", "Investissements directs étrangers : création ou acquisition d’une entreprise à l’étranger et réinvestissement sur place des bénéfices. Logique de **production** (pas financière)."),
    TB(["Type de FMN", "Rôle"], [
      ["**Primaires**", "Matières premières et produits agricoles"],
      ["**Relais**", "Produisent à l’étranger plutôt que d’y exporter"],
      ["**Ateliers**", "S’implantent dans les pays à **bas salaires** (années 90 : Asie, Mexique)"],
      ["**Services**", "Banques, assurances, télécoms : principales sources d’IDE"],
      ["**Globales / hybrides**", "Coca-Cola, Disney…"]
    ])
  ],
  keys: [
    ["Avantage absolu", "Adam Smith · moins cher que tous les autres"],
    ["Avantage comparatif", "David Ricardo · avantage le plus fort / désavantage le plus faible"],
    ["HOS", "dotations en facteurs · Heckscher, Ohlin, Samuelson"],
    ["Paradoxe de Leontief", "les USA exportent des biens intensifs en travail"],
    ["Libre-échange britannique", "1840"],
    ["GATT", "1947 · 8 rounds jusqu’en 1993"],
    ["OMC", "1995 · clause de la nation la plus favorisée"],
    ["GATS", "1997 · services"],
    ["Triade", "Asie orientale · UE · Amérique du Nord · ≈ ¾ du PIB mondial"],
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
    "Définir FMN, IDE et citer les 5 types de FMN"
  ],
  cards: [
    K("**Mondialisation** ?", "Émergence d’un vaste marché mondial des biens, services, capitaux et travail, qui s’affranchit des frontières et accroît les interdépendances."),
    K("**Internationalisation** ?", "Essor des échanges internationaux lié à l’ouverture croissante des économies nationales (qui ont encore des frontières). Le commerce est un facteur de croissance."),
    K("**Globalisation** ?", "Les **formes financières** de la mondialisation."),
    K("**Avantage absolu** (Adam Smith) ?", "Un pays qui vend un produit **moins cher que tous les autres** doit s’y spécialiser et acheter le reste."),
    K("**Avantage comparatif** (Ricardo) ?", "On compare les **coûts comparatifs** : chaque pays se spécialise là où son avantage est le plus fort ou son désavantage le plus faible."),
    K("Modèle **HOS** ?", "Heckscher-Ohlin-Samuelson : les **dotations en facteurs** créent les avantages ; chaque pays se spécialise dans les biens intensifs en facteur abondant."),
    K("**Paradoxe de Leontief** ?", "Les États-Unis, riches en capital, exportent des produits intensifs en **travail**."),
    K("Argument des **anti-libre-échange** ?", "Le commerce international favorise des **monopoles** qui imposent des prix plus élevés."),
    K("Libre-échange et **cycle** ?", "Périodes libre-échangistes : phases ascendantes. Périodes protectionnistes : phases descendantes."),
    K("**Barrières tarifaires** ?", "**Droits de douane** : renchérissent le produit (mark-up) et réduisent la compétitivité-prix sur le marché local."),
    K("**Barrières non tarifaires** ?", "**Quotas**, normes techniques sanitaires et environnementales, formalités administratives."),
    K("Évolution du libre-échange ?", "1840 : la Grande-Bretagne l’initie. Entre-deux-guerres : protectionnisme. Depuis 1945 : le libre-échange est la norme."),
    K("**GATT** ?", "1947. Accord multilatéral sur les tarifs douaniers et le commerce. **8 rounds** jusqu’en 1993."),
    K("**OMC** ?", "1995. Supervise le GATT, organise des conférences ministérielles, règle les différends. **Clause de la nation la plus favorisée.**"),
    K("**GATS** ?", "1997. Accord général sur le commerce des **services** (exclus jusque-là des négociations, comme l’agriculture)."),
    K("**Cercle vertueux** croissance-échanges ?", "Économies d’échelle ⇒ baisse du coût unitaire ⇒ compétitivité-prix ⇒ exportations ⇒ croissance."),
    K("Commerce **intra-branche** vs **inter-branche** ?", "Intra : flux croisés dans la même branche (Nord-Nord). Inter : branches différentes (Nord/Sud, Nord/émergents)."),
    K("**DIT traditionnelle** vs **nouvelle** ?", "Traditionnelle : Nord = manufacturés, Sud = produits primaires. Nouvelle : pays asiatiques industrialisés (y compris haut de gamme), pays développés = technologie et services, pays pauvres = primaires."),
    K("**Triade** ?", "Asie orientale, Union européenne, Amérique du Nord : environ ¾ du PIB mondial, plus de 80 % du budget militaire mondial."),
    K("**FMN** et **IDE** ?", "FMN : maison-mère et filiales dans plusieurs pays. IDE : création ou acquisition d’entreprise à l’étranger + réinvestissement des bénéfices, logique de production."),
    K("Les **5 types de FMN** ?", "Primaires · relais · ateliers (bas salaires) · services (banques, assurances, télécoms) · globales ou hybrides.")
  ],
  quiz: [
    Q("Selon Ricardo, un pays doit se spécialiser dans…", ["le bien qu’il produit le moins cher au monde", "le bien où son avantage est le plus fort ou son désavantage le plus faible", "les biens de luxe", "les services uniquement"], 1, "Avantages comparatifs : raisonner en coûts comparatifs, pas en coûts absolus."),
    Q("Le paradoxe de Leontief observe que les États-Unis exportent des biens…", ["intensifs en capital", "intensifs en travail", "agricoles uniquement", "de haute technologie uniquement"], 1, "Contraire à la prédiction du modèle HOS."),
    Q("L’OMC est née en…", ["1947", "1971", "1995", "1999"], 2, "OMC : 1995. GATT : 1947. GATS : 1997."),
    Q("La clause de la nation la plus favorisée est liée…", ["à l’OMC", "au FMI", "au plan Marshall", "au SME"], 0, "Principe de non-discrimination commerciale de l’OMC."),
    Q("Le GATS concerne…", ["l’agriculture", "les services", "les matières premières", "les capitaux"], 1, "General Agreement on Trade in Services, 1997."),
    Q("Un quota est une barrière…", ["tarifaire", "non tarifaire", "monétaire", "fiscale"], 1, "Limitation quantitative : barrière non tarifaire."),
    Q("Le commerce intra-branche concerne surtout…", ["Nord/Sud", "Nord-Nord", "Sud-Sud", "pays pauvres"], 1, "Flux croisés de produits de la même branche."),
    Q("La Triade représente environ…", ["¼ du PIB mondial", "½ du PIB mondial", "¾ du PIB mondial", "tout le PIB mondial"], 2, "Environ ¾ du PIB mondial, ≈ ¼ pour chaque pôle."),
    Q("Les IDE s’inscrivent dans une logique…", ["financière", "de production", "de spéculation", "de change"], 1, "Création ou acquisition d’entreprise à l’étranger : logique de production."),
    Q("Les FMN « ateliers » s’implantent…", ["près des matières premières", "dans les pays à bas salaires", "dans les paradis fiscaux", "uniquement en Europe"], 1, "Ex. années 90 : Asie, Mexique."),
    Q("Le modèle HOS explique les avantages par…", ["la technologie", "les dotations en facteurs de production", "les goûts des consommateurs", "les économies d’échelle"], 1, "Dotations initiales en capital et travail.")
  ],
  exos: []
});

addTheme({
  id: "i7", subject: "intro", num: "Séance 7", title: "Les paiements internationaux",
  tag: "Étalon-or · Gênes · Bretton Woods · Jamaïque · SME · euro",
  fiche: [
    H("Le système monétaire international (SMI)"),
    P("**SMI** : les méthodes utilisées pour échanger biens, dettes et services entre pays de devises différentes. Il a connu des phases de stabilité et d’instabilité, de domination de l’or puis du dollar, puis le **polycentrisme monétaire** ($, €, yuan)."),
    TL([
      { d: "1880-1914", h: "Étalon-or", p: "Convertibilité des monnaies en or, libre circulation de l’or, monométallisme." },
      { d: "1922", h: "Conférence de Gênes", p: "Gold Exchange Standard : l’or reste la base, mais des devises servent de réserves." },
      { d: "1929-1933", h: "Balkanisation monétaire", p: "Zones sterling (1932), franc, dollar. Commerce mondial : -60 %." },
      { d: "1944", h: "Bretton Woods", p: "Changes fixes, étalon de change-or. Plans Keynes (bancor) et White (dollar). FMI et BIRD." },
      { d: "1971", h: "Fin de la convertibilité du dollar", p: "Annoncée par Nixon. Accords de Washington : tunnel de ±2,25 %." },
      { d: "1976", h: "Accords de la Jamaïque", p: "Changes flottants, démonétisation de l’or." },
      { d: "1992 → 1999", h: "Crise du SME puis euro", p: "Le SME (ECU, marges de ±2,25 %) entre en crise en 1992. L’euro est adopté en 1999." }
    ]),
    H("L’étalon-or (1880-1914)"),
    UL("**Convertibilité-or** : chaque monnaie vaut un poids d’or. Franc germinal (1803) = **322,5 mg** d’or ; livre sterling = **7,32 g** ⇒ **£ = 25,22 FF**.",
       "**Libre circulation** interne et externe de l’or. **Monométallisme** (or).",
       "Système à la fois **neutre et contraignant**."),
    CMP(
      { title: "Currency Principle (Ricardo)", items: ["**Stricte équivalence** entre le stock d’or de la banque centrale et les billets en circulation", "Création monétaire limitée à l’accroissement du stock d’or", "Adopté par la **Grande-Bretagne**"] },
      { title: "Banking Principle", items: ["Émission **plus souple**, selon les besoins de l’activité, avec un **plafond**", "Choix de la **France**"] }
    ),
    P("**Ajustement automatique** des balances par les **gold points** : un déficit commercial entraîne une sortie d’or ⇒ masse monétaire ↓ ⇒ prix ↓ ⇒ compétitivité ↑ ⇒ exportations ↑ ⇒ le déficit se résorbe. Un excédent fait l’inverse (entrée d’or ⇒ prix ↑ ⇒ l’excédent disparaît)."),
    CO("warn", "**Déclin de l’étalon-or** : stabilité monétaire et absence d’inflation, mais **instabilité économique** (cyclicité de la conjoncture)."),
    H("L’entre-deux-guerres"),
    UL("**Déclin après la 1GM** : contestation du leadership britannique, financement inflationniste de la guerre.",
       "**Gênes (1922)** : Gold Exchange Standard, **change fixe** entre monnaies et or, plus souple car la convertibilité n’est plus obligatoire.",
       "**Effondrement après 1929** : instabilité des systèmes monétaires nationaux · perte de prestige de la £ face au $ · manque de coopération internationale.",
       "**Balkanisation** : zone sterling (1932), zone franc, zone dollar, fort protectionnisme ⇒ **chute de plus de 60 %** des échanges (1929-1933)."),
    H("Bretton Woods (1944)"),
    P("**Points communs** : changes **fixes** et étalon de change-or (pas d’étalon-or)."),
    CMP(
      { title: "Plan Keynes (Royaume-Uni)", items: ["Banque centrale internationale indépendante", "Monnaie propre : le **bancor**", "**Clearing Union** (compensation internationale)"] },
      { title: "Plan White (États-Unis)", items: ["**Gold Exchange Standard $** : monnaies convertibles en $, convertible en or à **35 $ l’once**", "Création du **FMI**"] }
    ),
    UL("**Institutions** : **FMI** (régulation financière) et **BIRD** (Banque mondiale, lutte contre la pauvreté).",
       "**Limites** : **principe de N − 1** (le pays leader n’a aucun taux de change à respecter, donc une autonomie totale de politique monétaire) · le déficit commercial des États-Unis nourrit l’expansion monétaire puis l’**inflation mondiale**."),
    TB(["Période du dollar", "Description"], [
      ["**Dollar Gap** (1944-1958)", "**Pénurie de dollars**. Sources : déficit commercial US et aide Marshall"],
      ["**Surabondance** (1958-1971)", "Contestation du leadership américain : 1ʳᵉ crise en **1959** (conversion des dollars en or), marché des **eurodollars**, IDE américains, dépenses militaires (Vietnam)"]
    ]),
    H("De 1971 à aujourd’hui"),
    UL("**1971** : attaques spéculatives contre le $ (1967-68), baisse du stock d’or US ⇒ Nixon met fin à la convertibilité du $ en or. Accords de Washington : **tunnel ±2,25 %** autour du dollar.",
       "**Accords de la Jamaïque (1976)** : changes **flottants**. Deux règles : **démonétisation de l’or**, plus de parités fixes (chaque pays choisit fixe ou flottant)."),
    TB(["Changes flottants", ""], [
      ["**Avantages**", "Rééquilibrage automatique des comptes extérieurs · politiques économiques plus autonomes"],
      ["**Inconvénients**", "Volatilité monétaire · gestion de l’instabilité prioritaire"]
    ]),
    CO("trap", "**Dévaluations compétitives** : un pays dévalue pour gagner en compétitivité-prix, ses voisins font de même ⇒ à la fin, toutes les monnaies sont moins crédibles et plus inflationnistes."),
    H("SME et euro"),
    UL("**SME** : marges de fluctuation de **±2,25 %** autour d’un cours pivot, l’**ECU** · **FECOM** (crédit, solidarité monétaire). Très efficace contre l’inflation.",
       "**Crise du SME (1992)** : réunification allemande (1989) ⇒ déficit budgétaire ⇒ risque d’inflation ⇒ politique monétaire allemande restrictive (taux élevés) ⇒ marges de manœuvre réduites pour les autres pays.",
       "**Euro (1999)** : réponse à la crise du SME. Monnaie unique de l’UEM, monopole d’émission de la **BCE**."),
    TB(["Euro : avantages", "Euro : inconvénients"], [
      ["Suppression du risque de change", "Le taux de change ne joue plus le rôle de variable d’ajustement"],
      ["Suppression des coûts de transaction", "Plus d’autonomie monétaire"],
      ["", "Objectif de la BCE : lutte contre l’inflation"]
    ])
  ],
  keys: [
    ["Étalon-or", "1880-1914 · franc germinal 322,5 mg · £ = 25,22 FF"],
    ["Currency vs Banking Principle", "Ricardo / GB (strict) · France (souple, plafond)"],
    ["Conférence de Gênes", "1922 · Gold Exchange Standard"],
    ["Balkanisation", "zone sterling 1932 · échanges -60 % (1929-33)"],
    ["Bretton Woods", "1944 · 35 $ l’once · FMI + BIRD · Keynes (bancor) vs White"],
    ["Dollar Gap", "1944-1958"],
    ["Surabondance du dollar", "1958-1971 · 1ʳᵉ crise en 1959"],
    ["Fin de la convertibilité du $", "1971 · Nixon · tunnel ±2,25 %"],
    ["Accords de la Jamaïque", "1976 · changes flottants · démonétisation de l’or"],
    ["Crise du SME", "1992 · réunification allemande"],
    ["Euro", "1999 · BCE monopole d’émission"]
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
    "Expliquer le SME, la crise de 1992 et l’euro (avantages et inconvénients)"
  ],
  cards: [
    K("**SMI** ?", "Système monétaire international : les méthodes pour échanger biens, dettes et services entre pays de devises différentes."),
    K("**Étalon-or** : caractéristiques ?", "Période 1880-1914. **Convertibilité-or** des monnaies, **libre circulation** de l’or, monométallisme. Système neutre et contraignant."),
    K("**Franc germinal** et livre sterling ?", "Franc germinal (1803) = **322,5 mg** d’or. Livre = **7,32 g** ⇒ **£ = 25,22 FF**."),
    K("**Currency Principle** ?", "Ricardo. Stricte équivalence entre stock d’or et billets émis. Adopté par la **Grande-Bretagne**."),
    K("**Banking Principle** ?", "Émission plus souple selon les besoins de l’activité, avec un plafond. Choix de la **France**."),
    K("Ajustement automatique par les **gold points** ?", "Déficit ⇒ sortie d’or ⇒ masse monétaire ↓ ⇒ prix ↓ ⇒ compétitivité ↑ ⇒ déficit résorbé. Excédent ⇒ l’inverse."),
    K("**Déclin** de l’étalon-or ?", "Stable et sans inflation, mais il favorise l’**instabilité économique** (cyclicité de la conjoncture). Déclin après la 1GM : leadership britannique contesté, guerre financée par l’inflation."),
    K("**Conférence de Gênes** (1922) ?", "**Gold Exchange Standard** : l’or reste la base, des devises servent de réserves aux banques centrales. Change fixe, convertibilité plus souple."),
    K("**3 raisons** de l’effondrement du SMI après 1929 ?", "Instabilité des systèmes monétaires nationaux · perte de prestige de la £ face au $ · manque de coopération internationale."),
    K("**Balkanisation monétaire** ?", "Zones monétaires protectionnistes : zone sterling (1932), zone franc, zone dollar. Échanges mondiaux -60 % entre 1929 et 1933."),
    K("**Bretton Woods** (1944) : points communs des deux plans ?", "Changes **fixes** et étalon de change-or (pas d’étalon-or)."),
    K("**Plan Keynes** vs **plan White** ?", "Keynes : banque centrale internationale, **bancor**, Clearing Union. White : Gold Exchange Standard dollar (**35 $ l’once**) et **FMI**."),
    K("Institutions de **Bretton Woods** ?", "**FMI** (régulation financière) et **BIRD** (Banque mondiale, lutte contre la pauvreté)."),
    K("**Principe de N − 1** ?", "Dans un système de N pays, le pays leader (monnaie internationale) n’a pas de taux de change à respecter : autonomie totale de politique monétaire. Les autres subissent."),
    K("**Dollar Gap** vs **surabondance** ?", "Dollar Gap (1944-1958) : pénurie de dollars. Surabondance (1958-1971) : trop de dollars, leadership américain contesté."),
    K("Pourquoi le dollar perd son attrait ?", "1ʳᵉ crise de confiance en 1959 (conversion en or), eurodollars, IDE américains, dépenses militaires (Vietnam) ⇒ sorties de capitaux et inflation."),
    K("**1971** ?", "Après les attaques spéculatives, **Nixon** met fin à la convertibilité du dollar en or. Accords de Washington : tunnel de ±2,25 %."),
    K("**Accords de la Jamaïque** (1976) ?", "Changes **flottants** : démonétisation de l’or, plus de parités fixes (chaque pays choisit son régime)."),
    K("Changes **flottants** : avantages et inconvénients ?", "Avantages : rééquilibrage automatique des comptes extérieurs, politiques plus autonomes. Inconvénients : volatilité, gestion de l’instabilité prioritaire."),
    K("**Dévaluations compétitives** ?", "Un pays dévalue pour gagner en compétitivité ; les voisins suivent. À la fin, toutes les monnaies sont moins crédibles et plus inflationnistes."),
    K("**SME** ?", "Marges de fluctuation de ±2,25 % autour d’un cours pivot, l’**ECU**, et le **FECOM**. Très efficace contre l’inflation."),
    K("**Crise du SME** (1992) ?", "Réunification allemande (1989) ⇒ déficit budgétaire ⇒ risque d’inflation ⇒ taux élevés allemands ⇒ marges de manœuvre réduites pour les autres."),
    K("**Euro** : avantages et inconvénients ?", "Avantages : fin du risque de change, fin des coûts de transaction. Inconvénients : plus de variable d’ajustement par le change, plus d’autonomie monétaire, BCE centrée sur l’inflation.")
  ],
  quiz: [
    Q("Dans l’étalon-or, un déficit commercial entraîne…", ["une entrée d’or", "une sortie d’or puis une baisse des prix", "une hausse des prix", "aucun effet"], 1, "Sortie d’or ⇒ masse monétaire ↓ ⇒ prix ↓ ⇒ compétitivité ↑ : le déficit se résorbe."),
    Q("Quel pays adopte le Currency Principle ?", ["La France", "L’Allemagne", "La Grande-Bretagne", "Les États-Unis"], 2, "La France a choisi le Banking Principle (émission plus souple avec plafond)."),
    Q("Le Gold Exchange Standard est mis en place à…", ["Bretton Woods en 1944", "Gênes en 1922", "La Jamaïque en 1976", "Maastricht en 1992"], 1, "Conférence de Gênes (1922). Bretton Woods crée un Gold Exchange Standard dollar en 1944."),
    Q("Le plan Keynes prévoyait…", ["un étalon-or strict", "une monnaie internationale, le bancor", "la création du FMI", "des changes flottants"], 1, "Bancor + Clearing Union. Le FMI vient du plan White."),
    Q("À Bretton Woods, le dollar est convertible en or au taux de…", ["10 $ l’once", "35 $ l’once", "100 $ l’once", "322 $ l’once"], 1, "35 $ pour une once d’or."),
    Q("Le principe de N − 1 signifie que…", ["le pays leader n’a pas de taux de change à respecter", "tous les pays ont le même taux", "il y a N monnaies et N taux", "le FMI fixe les taux"], 0, "Le pays leader a une autonomie totale de politique monétaire."),
    Q("Qui annonce la fin de la convertibilité du dollar en or en 1971 ?", ["Roosevelt", "Marshall", "Nixon", "Reagan"], 2, "Richard Nixon."),
    Q("Les accords de la Jamaïque (1976) instaurent…", ["des changes fixes", "des changes flottants et la démonétisation de l’or", "l’euro", "le tunnel à ±2,25 %"], 1, "Changes flottants, chaque pays choisit son régime."),
    Q("Un inconvénient des changes flottants est…", ["la rigidité des parités", "la volatilité monétaire", "le manque d’autonomie", "la fin des échanges"], 1, "Volatilité et gestion prioritaire de l’instabilité."),
    Q("La crise du SME de 1992 a pour contexte…", ["la crise de 1929", "la réunification allemande", "le choc pétrolier", "les subprimes"], 1, "Politique monétaire restrictive allemande après la réunification."),
    Q("Un avantage de l’euro est…", ["la fin du risque de change entre pays membres", "plus d’autonomie monétaire", "le taux de change comme variable d’ajustement", "l’inflation plus forte"], 0, "Suppression du risque de change et des coûts de transaction."),
    Q("La « balkanisation monétaire » désigne…", ["la création de l’euro", "la division du monde en zones monétaires protectionnistes", "la fin du Dollar Gap", "l’étalon-or"], 1, "Zones sterling, franc et dollar après 1929 : échanges mondiaux -60 %.")
  ],
  exos: []
});
