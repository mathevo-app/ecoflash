/* ============ MACRO 1 — Chapitres 1 et 2 ============ */

addTheme({
  id: "m1", subject: "macro", num: "Chap. 1", title: "Introduction et grandeurs",
  tag: "Court / moyen / long terme · Classiques vs Keynes · PIB · inflation",
  fiche: [
    H("Les trois horizons"),
    TB(["Horizon", "Durée", "Ce qui détermine l’activité"], [
      ["**Court terme**", "quelques trimestres", "la **demande globale**"],
      ["**Moyen terme**", "quelques années", "l’**offre** : technologie, capital, population active"],
      ["**Long terme**", "des décennies", "les capacités d’**investissement** et d’**innovation** (croissance)"]
    ]),
    H("Le débat doctrinal"),
    CMP(
      { title: "Classiques / Néoclassiques", items: [
        "Marchés parfaitement concurrentiels, prix et salaires **flexibles**",
        "**Loi des débouchés (Say)** : l’offre crée sa propre demande",
        "**Neutralité de la monnaie** (dichotomie réel / monétaire)",
        "Chômage **volontaire** (rigidité du salaire à la baisse)",
        "Efficience des marchés" ] },
      { title: "Keynes (1936)", items: [
        "**Défaillances de marché**, prix et salaires rigides",
        "**Demande effective** : la demande *anticipée* par les chefs d’entreprise fixe production et emploi",
        "Une demande insuffisante crée un **chômage involontaire**",
        "Équilibre de **sous-emploi** possible" ] }
    ),
    CO("tip", "**Synthèse néoclassique = modèle IS/LM** : Keynes à court terme, les classiques à long terme."),
    CMP(
      { title: "NEC — Nouvelle École Classique", items: [
        "Marchés efficients", "**Anticipations rationnelles**", "Politiques conjoncturelles **inefficaces**" ] },
      { title: "NEK — Nouvelle École Keynésienne", items: [
        "**Concurrence imparfaite**", "**Rigidités nominales**", "Fondements microéconomiques des rigidités" ] }
    ),
    H("Le PIB et ses trois approches"),
    DEF("PIB", "Richesse produite par les unités **résidentes** sur un territoire. Le **PNB** se fonde sur la **nationalité** des facteurs de production."),
    FM("Approche par les dépenses", "PIB = C + I + G + (X − M)"),
    FM("Approche par la production", "PIB = ΣVA + TVA + droits de douane"),
    FM("Approche par les revenus", "PIB = W + Π + T + (X − M)", "Convention du cours : T = impôts − transferts"),
    FM("Valeur ajoutée", "VA = chiffre d’affaires − consommations intermédiaires"),
    CO("trap", "**Piège résidence / nationalité.** Une usine d’une entreprise française aux États-Unis compte dans le **PIB américain** (elle est résidente) et dans le **PNB français** (nationalité)."),
    P("**Exemple de calcul (chaîne du pain).** Le blé est vendu 100, la farine 180, le pain 300."),
    TB(["Étape", "Chiffre d’affaires", "Conso. intermédiaires", "Valeur ajoutée"], [
      ["Agriculteur", "100", "0", "100"], ["Meunier", "180", "100", "80"], ["Boulanger", "300", "180", "120"],
      ["**Total**", "", "", "**300 = PIB** (valeur du bien final)"]
    ]),
    H("Nominal, réel, inflation"),
    UL("**Nominal** : mesuré à prix courants. **Réel** (en volume) : à prix constants, sans l’effet de l’inflation.",
       "**Inflation** : taux de croissance du niveau général des prix.",
       "Deux instruments : le **déflateur du PIB** (PIB nominal / PIB réel) et l’**IPC** (panier moyen de consommation des ménages)."),
    FM("Déflateur du PIB", "Déflateur = PIB nominal / PIB réel"),
    FM("Taux d’inflation", "π = (P~t~ − P~t−1~) / P~t−1~")
  ],
  keys: [
    ["Court terme", "quelques trimestres → demande globale"],
    ["Moyen terme", "quelques années → offre (technologie, capital, population active)"],
    ["Long terme", "décennies → investissement et innovation"],
    ["Keynes", "1936 · demande effective · chômage involontaire"],
    ["Loi de Say", "l’offre crée sa propre demande (classiques)"],
    ["PIB (production)", "ΣVA + TVA + droits de douane"],
    ["PIB (dépenses)", "C + I + G + (X − M)"],
    ["Déflateur du PIB", "PIB nominal / PIB réel"]
  ],
  todo: [
    "Distinguer court, moyen et long terme et dire ce qui pilote l’activité à chaque horizon",
    "Expliquer la loi de Say et l’opposer à la demande effective de Keynes",
    "Expliquer chômage volontaire (classiques) et chômage involontaire (Keynes)",
    "Définir la neutralité de la monnaie et la dichotomie",
    "Différencier la NEC et la NEK en deux phrases",
    "Classer une situation en PIB ou PNB (résidence ou nationalité)",
    "Calculer une valeur ajoutée et reconstituer le PIB",
    "Écrire le PIB par les dépenses, la production et les revenus",
    "Passer du nominal au réel et calculer un déflateur",
    "Citer les deux instruments de mesure de l’inflation"
  ],
  cards: [
    K("Qu’est-ce qui détermine l’activité à **court terme** ?", "La **demande globale** (quelques trimestres)."),
    K("Qu’est-ce qui détermine l’activité à **moyen terme** ?", "Les facteurs d’**offre** : technologie, capital, population active (quelques années)."),
    K("Qu’est-ce qui détermine la croissance à **long terme** ?", "Les capacités d’**investissement** et d’**innovation** (des décennies)."),
    K("**Loi des débouchés** (loi de Say) ?", "**L’offre crée sa propre demande.** Thèse des classiques."),
    K("**Demande effective** (Keynes) ?", "La demande **anticipée** par les chefs d’entreprise. Elle détermine la production et l’emploi."),
    K("Chômage **volontaire** vs **involontaire** ?", "**Volontaire** (classiques) : rigidité du salaire à la baisse. **Involontaire** (Keynes) : équilibre de sous-emploi dû à une demande insuffisante."),
    K("**Neutralité de la monnaie** / dichotomie ?", "La sphère monétaire n’influence pas la sphère réelle. Thèse classique."),
    K("**NEC** ?", "Nouvelle École Classique : marchés efficients, **anticipations rationnelles**, politiques conjoncturelles inefficaces."),
    K("**NEK** ?", "Nouvelle École Keynésienne : **concurrence imparfaite**, rigidités nominales, fondements microéconomiques des rigidités."),
    K("**Synthèse néoclassique** ?", "Le modèle **IS/LM** : analyse keynésienne à court terme, classique à long terme."),
    K("**PIB** vs **PNB** ?", "PIB : critère de **résidence** (production sur le territoire). PNB : **nationalité** des facteurs de production."),
    K("Les **3 approches du PIB** ?", "Dépenses `C + I + G + (X − M)` · Production `ΣVA + TVA + droits de douane` · Revenus `W + Π + T + (X − M)`."),
    K("**Valeur ajoutée** ?", "`VA = chiffre d’affaires − consommations intermédiaires`."),
    K("Variables **nominales** vs **réelles** ?", "Nominales : prix courants. Réelles (en volume) : prix constants, sans l’effet de l’inflation."),
    K("Comment mesure-t-on l’**inflation** ?", "Taux de croissance du niveau général des prix, via le **déflateur du PIB** (PIB nominal / PIB réel) ou l’**IPC** (panier moyen des ménages)."),
    K("Que cherche à comprendre la macroéconomie ?", "La richesse globale (produit global), ses fluctuations (crises, récessions), le pouvoir d’achat et les déterminants du chômage.")
  ],
  quiz: [
    Q("À court terme, l’activité est surtout déterminée par…", ["le stock de capital", "la demande globale", "la démographie", "le progrès technique"], 1, "Court terme (quelques trimestres) : demande. Moyen terme : offre. Long terme : investissement et innovation."),
    Q("Selon la loi des débouchés de Say…", ["la demande anticipée fixe la production", "l’offre crée sa propre demande", "la monnaie détermine la production", "l’État doit relancer la demande"], 1, "Say : l’offre crée sa propre demande. C’est la demande effective qui est keynésienne."),
    Q("Pour Keynes, le chômage est…", ["toujours volontaire", "dû uniquement à des salaires trop élevés", "involontaire, lié à une demande effective insuffisante", "impossible à l’équilibre"], 2, "Équilibre de sous-emploi : la demande est insuffisante, donc les entreprises n’embauchent pas."),
    Q("La neutralité de la monnaie signifie que…", ["la monnaie n’a pas de valeur", "la sphère monétaire n’influence pas la sphère réelle", "les banques centrales sont neutres", "la monnaie est créée par l’État"], 1, "Thèse classique : dichotomie entre sphère réelle et sphère monétaire."),
    Q("Une entreprise française implantée aux États-Unis produit pour 100. Cela compte…", ["dans le PIB de la France", "dans le PIB des États-Unis et le PNB de la France", "dans le PNB des États-Unis uniquement", "ni dans l’un ni dans l’autre"], 1, "PIB = résidence (production sur le territoire américain). PNB = nationalité (entreprise française)."),
    Q("Une boulangerie vend pour 300 € de pain et a acheté 180 € de farine. Sa valeur ajoutée est…", ["480 €", "300 €", "180 €", "120 €"], 3, "VA = chiffre d’affaires − consommations intermédiaires = 300 − 180 = 120."),
    Q("Le déflateur du PIB est égal à…", ["PIB réel / PIB nominal", "PIB nominal / PIB réel", "la variation de l’IPC", "PIB / nombre d’habitants"], 1, "Déflateur = PIB nominal / PIB réel (× 100 en indice)."),
    Q("Quelle école défend les anticipations rationnelles et l’inefficacité des politiques conjoncturelles ?", ["La NEK", "La NEC", "Les keynésiens de 1936", "La synthèse néoclassique"], 1, "NEC. La NEK met en avant la concurrence imparfaite et les rigidités nominales."),
    Q("Le PIB par l’approche « production » vaut…", ["C + I + G + (X − M)", "W + Π + T", "ΣVA + TVA + droits de douane", "S + T + M"], 2, "Somme des valeurs ajoutées + TVA + droits de douane."),
    Q("À moyen terme, l’économie est surtout contrainte par…", ["la demande globale", "la politique monétaire", "les facteurs d’offre", "les anticipations de court terme"], 2, "Technologie, capital et population active : ce sont des contraintes d’offre.")
  ],
  exos: []
});

addTheme({
  id: "m2", subject: "macro", num: "Chap. 2", title: "Circuit économique et multiplicateurs keynésiens",
  tag: "Identités comptables · équilibre emplois-ressources · k = 1/(1−c) · Haavelmo",
  fiche: [
    H("Le circuit économique"),
    P("Les **ménages** vendent leur travail (salaires), consomment et épargnent. Les **entreprises** produisent, investissent et distribuent des revenus financiers (dividendes, coupons, intérêts). L’**épargne** finance une partie de l’investissement, l’autre partie est autofinancée."),
    TB(["Économie", "Revenu", "Demande globale"], [
      ["Fermée, sans État", "`Y = C + S`", "`Z = C + I`"],
      ["Fermée, avec État", "`Y = C + S + T − F`", "`Z = C + I + G`"],
      ["Ouverte, avec État", "`Y = W + Π + T + (X − M)`", "`Z = C + I + G + (X − M)`"]
    ]),
    UL("**T** : impôts et taxes · **G** : dépense publique · **F** : transferts reçus par les ménages.",
       "**X − M** : balance commerciale (exportations nettes). Positive : excédent. Négative : déficit.",
       "**C + I + G** est la **demande intérieure**."),
    CO("warn", "Dans l’identité du revenu global, **T = impôts − transferts** (convention du cours)."),
    H("Égalité emplois-ressources élargie"),
    FM("Équilibre en économie ouverte", "PIB + M = C + I + G + X", "Ressources : PIB + M. Emplois : C, I, G, X."),
    FM("Revenu disponible", "Y~d~ = PIB − T + TR", "TR = transferts. Puis Y~d~ = C + S."),
    FM("Les trois soldes", "(S − I) + (T − G − TR) = (X − M)", "En remplaçant PIB = C + S + T − TR dans l’égalité de base."),
    TB(["Solde", "Nom", "Sens"], [
      ["`S − I`", "Solde financier privé", "épargne privée − investissement"],
      ["`T − G − TR`", "Solde budgétaire de l’État", "prélèvements − (dépenses + transferts)"],
      ["`X − M`", "Solde extérieur", "balance commerciale"]
    ]),
    CO("tip", "**Déficits jumeaux.** Si l’État dépense plus qu’il ne prélève et que l’épargne privée ne couvre pas l’investissement (S < I), le pays s’endette auprès du reste du monde : déficit commercial (X − M < 0)."),
    H("L’équilibre sur le marché des biens"),
    FM("Fonction de consommation", "C = c~0~ + c~1~·Y~d~", "Y~d~ = Y − T · c~0~ : consommation autonome, incompressible · c~1~ : propension marginale à consommer"),
    FM("Fonction d’épargne (sans impôt)", "S = (1 − c)·Y − c~0~", "1 − c = s : propension marginale à épargner"),
    FM("Revenu d’équilibre", "Y* = [1/(1 − c~1~)] · (c~0~ + I + G − c~1~·T)", "Multiplicateur × dépenses autonomes. Graphiquement : demande globale Z coupe la droite à 45° (Y = Z)."),
    H("Le multiplicateur d’investissement"),
    P("En **sous-emploi**, une hausse de la demande globale entraîne une hausse **plus que proportionnelle** de la production et de l’emploi."),
    P("Mécanisme : `ΔI ⇒ ΔY ⇒ ΔC ⇒ ΔY ⇒ ΔC …` Il s’**amortit** car une partie de chaque revenu supplémentaire est **épargnée**."),
    FM("Multiplicateur d’investissement", "k = ΔY/ΔI = 1/(1 − c) = 1/s", "Plus c est élevé (s faible), plus k est fort. ΔY = k·ΔI."),
    P("**Exemple du cours** : `C = 0,8Y + 5 000`, donc `k = 1/0,2 = 5`. Pour `ΔI = 1 000` :"),
    TB(["Période", "ΔI", "ΔC", "ΔY"], [
      ["1", "1 000", "0", "1 000"], ["2", "0", "800", "800"], ["3", "0", "640", "640"],
      ["4", "0", "512", "512"], ["5", "0", "409,6", "409,6"], ["…", "…", "…", "…"],
      ["**Somme**", "", "", "**5 000 = k·ΔI**"]
    ]),
    H("Économie ouverte : le multiplicateur se dégonfle"),
    UL("`Z = C + I + X − M` et `M = mY + M~0~` (m : propension marginale à importer).",
       "Équilibre : `S + M = I + X`."),
    FM("Revenu d’équilibre (ouvert)", "Y = (I~0~ + C~0~ − M~0~ + X) / (1 − c + m)"),
    FM("Multiplicateur ouvert", "k~ouv~ = 1/(s + m) < 1/s", "Plus m est élevé, plus k est faible. Il peut passer sous 1 pour un petit pays très ouvert (Pays-Bas)."),
    CO("tip", "Une partie de la consommation supplémentaire se porte sur des **importations** : elle ne crée pas de revenu national. La relance est **exportée**."),
    H("Multiplicateurs et politique budgétaire"),
    FM("Impôts", "T = T~0~ + t·Y", "T~0~ : recettes indépendantes de l’activité · t : taux marginal d’imposition"),
    FM("Revenu d’équilibre avec État", "Y = (I~0~ + C~0~ + G − c·T~0~) / (1 − c(1 − t))", "avec C = c(Y − T) + C~0~"),
    TB(["Multiplicateur", "Formule", "À retenir"], [
      ["Dépenses publiques", "`k~G~ = 1/(1 − c(1−t))`", "positif, le plus efficace"],
      ["Fiscal", "`k~T~ = −c/(1 − c(1−t))`", "négatif, |k~T~| < k~G~ (une part de la baisse d’impôt est épargnée)"],
      ["Budget équilibré", "`ΔG = ΔT ⇒ ΔY = (1−c)/(1−c(1−t)) · ΔG`", "**théorème d’Haavelmo** : relance non neutre"]
    ]),
    CO("tip", "**Haavelmo** (économiste norvégien keynésien, Nobel 1989) : même financée par l’impôt, une hausse des dépenses publiques accroît le revenu national.")
  ],
  keys: [
    ["Revenu, fermée sans État", "Y = C + S"],
    ["Demande globale, ouverte", "Z = C + I + G + (X − M)"],
    ["Les 3 soldes", "(S − I) + (T − G − TR) = X − M"],
    ["Multiplicateur d’investissement", "k = 1/(1 − c) = 1/s"],
    ["Multiplicateur ouvert", "k = 1/(s + m) < 1/s"],
    ["Multiplicateur de dépenses", "k_G = 1/(1 − c(1 − t))"],
    ["Multiplicateur fiscal", "k_T = −c/(1 − c(1 − t))"],
    ["Budget équilibré", "ΔY = (1 − c)/(1 − c(1 − t)) · ΔG (Haavelmo, Nobel 1989)"],
    ["Exemple du cours", "c = 0,8 ⇒ k = 5 ; ΔI = 1 000 ⇒ ΔY = 5 000"]
  ],
  todo: [
    "Écrire revenu et demande globale pour les trois cas (fermée sans État, avec État, ouverte)",
    "Écrire de mémoire l’égalité des trois soldes et l’interpréter (déficits jumeaux)",
    "Écrire C = c₀ + c₁·Y_d et distinguer c₀ de c₁",
    "Calculer le revenu d’équilibre Y* = A/(1 − c)",
    "Expliquer le mécanisme du multiplicateur et pourquoi il s’amortit",
    "Calculer k = 1/(1 − c) et ΔY pour un ΔI donné, puis dérouler le tableau période par période",
    "Montrer pourquoi k ouvert < k fermé",
    "Calculer k_G, k_T et le multiplicateur de budget équilibré (Haavelmo)",
    "Dire si une économie est en sous-emploi et calculer la hausse de demande autonome nécessaire",
    "Expliquer le paradoxe de l’épargne et comment I = S est assurée (Keynes / classiques)"
  ],
  cards: [
    K("Revenu et demande globale en économie **fermée sans État** ?", "`Y = C + S` et `Z = C + I`."),
    K("Revenu et demande globale **avec État** ?", "`Y = C + S + T − F` et `Z = C + I + G` (T impôts, F transferts, G dépenses publiques)."),
    K("**Demande globale en économie ouverte** ?", "`Z = C + I + G + (X − M)`. Et `C + I + G` est la demande intérieure."),
    K("**X − M** ?", "Balance commerciale (exportations nettes). **> 0** : excédent. **< 0** : déficit."),
    K("**Revenu global** (identité du cours) ?", "`Y = W + Π + T + (X − M)` avec T = impôts et taxes − transferts."),
    K("**Égalité emplois-ressources** ?", "`PIB + M = C + I + G + X`. Ressources : PIB + M. Emplois : C, I, G, X."),
    K("Les **trois soldes** ?", "`(S − I) + (T − G − TR) = (X − M)` : solde financier privé + solde budgétaire = solde extérieur."),
    K("**Déficits jumeaux** ?", "Déficit public **et** épargne privée insuffisante (S < I) ⇒ déficit commercial : le pays s’endette auprès du reste du monde."),
    K("**Fonction de consommation** ?", "`C = c₀ + c₁·Yd`, avec `Yd = Y − T`. c₀ : conso autonome, incompressible. c₁ : propension marginale à consommer."),
    K("**Fonction d’épargne** (sans impôt) ?", "`S = (1 − c)·Y − c₀`. `1 − c = s` : propension marginale à épargner."),
    K("**Revenu d’équilibre** avec État (T fixe) ?", "`Y* = [c₀ + I + G − c₁T] / (1 − c₁)` : multiplicateur × dépenses autonomes."),
    K("**Multiplicateur d’investissement** ?", "`k = ΔY/ΔI = 1/(1 − c) = 1/s`."),
    K("Pourquoi le multiplicateur **s’amortit** ?", "À chaque tour, une partie du revenu supplémentaire est **épargnée** : la consommation additionnelle diminue."),
    K("Si **c = 0,75**, que vaut k ?", "`k = 1/(1 − 0,75) = 4`."),
    K("Exemple du cours : c = 0,8 et ΔI = 1 000. **ΔY par période** ?", "1 000, 800, 640, 512, 409,6… La somme tend vers **5 000 = k·ΔI**."),
    K("**Multiplicateur en économie ouverte** ?", "`k = 1/(s + m)`, avec m la propension marginale à importer. Plus faible que `1/s`."),
    K("Pourquoi k ouvert **<** k fermé ?", "Une part de la consommation supplémentaire se porte sur des **importations** : elle ne crée pas de revenu national (fuite). La relance est exportée."),
    K("Équilibre du marché des biens en économie ouverte ?", "`S + M = I + X`."),
    K("**Fonction d’importation** ?", "`M = mY + M₀`. m : propension marginale à importer. M₀ : importations autonomes."),
    K("Les **impôts** dans le modèle ?", "`T = T₀ + tY` et `Yd = Y − T`, donc `C = c(Y − T) + C₀`. t : taux marginal d’imposition."),
    K("**k_G** (dépenses publiques) ?", "`1/(1 − c(1 − t))`. Positif."),
    K("**k_T** (multiplicateur fiscal) ?", "`−c/(1 − c(1 − t))`. Négatif, et `|k_T| < k_G` car une part de la baisse d’impôt est épargnée."),
    K("**Théorème d’Haavelmo** ?", "Si `ΔG = ΔT`, alors `ΔY = (1 − c)/(1 − c(1 − t)) · ΔG > 0`. Une relance à budget équilibré n’est pas neutre. Nobel 1989."),
    K("**Paradoxe de l’épargne** ?", "Si les ménages veulent épargner plus (c₀ baisse), le revenu d’équilibre chute et l’épargne finale **n’augmente pas** (S = I)."),
    K("Comment **I = S** est-elle assurée ?", "Keynes : par l’ajustement du **revenu** (multiplicateur). Classiques : par l’ajustement du **taux d’intérêt**.")
  ],
  quiz: [
    Q("La demande globale d’une économie ouverte avec État s’écrit…", ["Z = C + I + G", "Z = C + I + G + (X − M)", "Z = C + S + T", "Z = Y − T + F"], 1, "Z = C + I + G + (X − M). Sans le reste du monde, Z = C + I + G."),
    Q("Avec c = 0,8, le multiplicateur d’investissement vaut…", ["1,25", "4", "5", "0,2"], 2, "k = 1/(1 − c) = 1/0,2 = 5."),
    Q("Avec c = 0,75 et ΔI = 200, la hausse du revenu d’équilibre est de…", ["150", "200", "600", "800"], 3, "k = 1/0,25 = 4, donc ΔY = 4 × 200 = 800."),
    Q("Avec s = 0,2 et m = 0,3, le multiplicateur de l’économie ouverte vaut…", ["5", "3,33", "2", "0,5"], 2, "k = 1/(s + m) = 1/0,5 = 2."),
    Q("Pourquoi le multiplicateur est-il plus faible en économie ouverte ?", ["Les impôts augmentent", "Une partie de la consommation se porte sur les importations", "Les exportations baissent toujours", "L’épargne disparaît"], 1, "Fuite par les importations : cette part de dépense ne crée pas de revenu national."),
    Q("Avec c = 0,8, t = 0,25 et ΔG = ΔT = 100, le revenu varie de…", ["0", "50", "100", "250"], 1, "ΔY = (1 − c)/(1 − c(1 − t)) × ΔG = 0,2/0,4 × 100 = 50. Théorème d’Haavelmo."),
    Q("Si (S − I) = +1 et (T − G − TR) = −3, le solde extérieur (X − M) vaut…", ["+4", "−2", "+2", "−4"], 1, "(S − I) + (T − G − TR) = X − M, donc 1 − 3 = −2 : déficit extérieur."),
    Q("C = 0,7Y + 250 et I = 230. Le revenu d’équilibre est…", ["1 200", "1 600", "1 920", "685"], 1, "Y = (250 + 230)/(1 − 0,7) = 480/0,3 = 1 600."),
    Q("Le multiplicateur d’investissement s’amortit car…", ["les prix montent", "une partie de chaque revenu supplémentaire est épargnée", "les entreprises licencient", "l’État prélève tout"], 1, "À chaque tour, la consommation additionnelle est plus petite : ΔC = c × ΔY et c < 1."),
    Q("Dans le modèle keynésien, l’égalité I = S est assurée par l’ajustement…", ["du taux d’intérêt", "du revenu", "des prix", "du taux de change"], 1, "Keynes : le revenu s’ajuste (multiplicateur). Chez les classiques : le taux d’intérêt."),
    Q("Quel multiplicateur est négatif ?", ["Dépenses publiques", "Investissement", "Fiscal (variation de T)", "Budget équilibré"], 2, "k_T = −c/(1 − c(1 − t)) : une hausse d’impôt réduit le revenu."),
    Q("Pourquoi |k_T| < k_G ?", ["L’État dépense mal", "Une partie de la baisse d’impôt est épargnée par les ménages", "Les impôts sont forfaitaires", "Le multiplicateur fiscal ignore c"], 1, "Une baisse d’impôt passe d’abord par le revenu disponible, dont une part est épargnée. Une dépense publique est entièrement injectée.")
  ],
  exos: [
    X("Le paradoxe de l’épargne", "Les ménages ont un revenu de **1 500** et consomment **1 300**. Face à la crise, ils décident d’augmenter leur épargne de **100**. L’offre est égale à la demande domestique (C + I autonome). La propension marginale à consommer est **0,8**.", [
      ["a) Impact sur le revenu d’équilibre ?", "Au départ `S = Y − C = 200`, et l’équilibre `Y = C + I` impose `I = S = 200`. Comme `C = 0,8 × 1 500 + C₀ = 1 300`, on a `C₀ = 100`.\n\nÉpargner 100 de plus à revenu donné revient à baisser C₀ de 100 : il passe de 100 à 0. Avec `k = 1/(1 − 0,8) = 5` :\n\n`ΔY = 5 × (−100) = −500`, donc **Y = 1 000**. Vérification : `Y = (0 + 200)/0,2 = 1 000`."],
      ["b) Nouveaux montants de C et S ?", "`C = 0,8 × 1 000 + 0 = 800` et `S = Y − C = 200`.\n\nL’épargne totale **n’a pas bougé** (200 = I) alors que les ménages voulaient épargner plus : c’est le **paradoxe de l’épargne**. Le taux d’épargne monte (13 % → 20 %) mais le revenu chute de 1 500 à 1 000."],
      ["c) Comment I = S est-elle assurée ? Et chez les classiques ?", "**Keynes** : par l’ajustement du **revenu**. Le multiplicateur fait baisser Y jusqu’à ce que S = I.\n\n**Classiques** : par l’ajustement du **taux d’intérêt**. Plus d’épargne fait baisser i, ce qui relance I, donc pas de chute de la production (loi de Say)."]
    ]),
    X("L’économie Bêta", "Entreprises : `I₀ = 230`. Ménages : `C = 0,7Y + 250`. Revenu de plein emploi : **1 920**.", [
      ["Partie 1 a) Revenu d’équilibre ?", "Demande autonome `A = C₀ + I₀ = 250 + 230 = 480`.\n\n`Y* = A/(1 − c) = 480/0,3 = 1 600`."],
      ["Partie 1 b) Situation de l’économie ?", "`1 600 < 1 920` : économie en **sous-emploi**. Il manque 320 de production par insuffisance de demande."],
      ["Partie 1 c) Valeur de c pour atteindre le plein emploi ?", "`480/(1 − c) = 1 920`, donc `1 − c = 0,25` et **c = 0,75**."],
      ["Partie 1 d) Variation de demande autonome nécessaire (c = 0,7) ?", "`k = 1/0,3 ≈ 3,33`. Il faut `ΔY = 320`, donc `ΔA = 320 × 0,3 =` **96**."],
      ["Partie 2 a) Que représente 0,18 ?", "La **propension marginale à importer** m : sur 1 € de revenu en plus, 0,18 € part en importations."],
      ["Partie 2 b) Revenu pour lequel la balance commerciale est équilibrée ?", "`X = M ⇒ 334 = 0,18Y + 10 ⇒ Y = 324/0,18 =` **1 800**."],
      ["Partie 2 c) Revenu d’équilibre ouvert, solde, relation I = S ?", "`Y = 0,7Y + 250 + 230 + 334 − 0,18Y − 10`, donc `0,48Y = 804` et **Y = 1 675**.\n\nC’est plus que 1 600 (les exportations s’ajoutent à la demande autonome) mais le multiplicateur est plus faible : `1/0,48 ≈ 2,08` contre `3,33`.\n\n`M = 0,18 × 1 675 + 10 = 311,5`, donc **X − M = +22,5** (excédent).\n\nRelation d’équilibre : `S + M = I + X`, soit `I = S − (X − M)`. Vérification : `S = 252,5` et `252,5 + 311,5 = 564 = 230 + 334`."],
      ["Partie 2 d) Variation des exportations pour atteindre 1 920 ?", "`ΔY = 1 920 − 1 675 = 245` et `ΔX = 245 × 0,48 =` **117,6**.\n\nC’est plus que les 96 du cas fermé : une partie de la relance **fuit** en importations."],
      ["Partie 2 e) Effet sur le solde extérieur ?", "Avec `ΔX = 117,6` : `M = 0,18 × 1 920 + 10 = 355,6` et `X = 451,6`, donc solde = **+96** (contre +22,5 avant : il s’améliore de 73,5).\n\nSi la hausse avait porté sur I, G ou C₀, les importations auraient augmenté de `0,18 × 245 = 44,1` sans hausse de X : le solde serait tombé à `22,5 − 44,1 = −21,6` (**déficit**)."],
      ["Partie 3 : le reste du monde perd 15 % de revenu", "`Y*` passe de 260 à 221 (−39). `ΔX = 0,9 × (−39) = −35,1`.\n\n`ΔY = (1/0,48) × (−35,1) ≈` **−73,1**, donc Y ≈ 1 601,9 (−4,4 %). Les importations baissent de 13,2 et le solde tombe à **+0,6** : l’excédent disparaît presque.\n\nLa crise se transmet par les exportations : plus un pays est ouvert, plus il est exposé."]
    ])
  ]
});
