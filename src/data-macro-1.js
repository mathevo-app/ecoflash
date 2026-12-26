/* ============ MACRO 1 — Chapitres 1 et 2 ============ */

addTheme({
  id: "m1", subject: "macro", num: "Chap. 1", title: "Introduction et grandeurs",
  tag: "Les trois horizons, Keynes contre les classiques, le PIB, l’inflation",
  ess: {
    une: "La macroéconomie regarde l’économie d’un pays en entier. Son compteur est le **PIB**, et son grand débat tient en une question : qui commande, l’offre ou la demande ?",
    pts: [
      "**Court terme : la demande.** Moyen terme : l’offre. Long terme : l’investissement et l’innovation.",
      "**Classiques** : produire suffit à vendre, le chômage est volontaire. **Keynes** : on ne produit que ce qu’on pense vendre, le chômage peut être subi.",
      "**Le PIB** compte ce qui est produit *sur le territoire*. Trois calculs (dépenses, production, revenus), un seul total.",
      "**Réel = nominal sans la hausse des prix.** Si les prix prennent 10 %, un PIB nominal qui monte de 10 % n’a rien produit de plus."
    ]
  },
  fiche: [
    H("Ce que la macro cherche à comprendre", "Pourquoi un pays est riche, pourquoi il traverse des crises, pourquoi des gens n’ont pas de travail."),
    UL("la **richesse globale** : tout ce qu’un pays produit en un an (le produit global)",
       "ses **fluctuations** : crises, récessions, reprises",
       "le **pouvoir d’achat** : ce qu’on peut acheter avec son revenu",
       "le **chômage** : ce qui le crée, ce qui le réduit"),

    H("Les trois horizons", "Selon la durée qu’on regarde, ce n’est pas la même chose qui fait avancer l’économie."),
    TB(["Horizon", "Durée", "Ce qui commande", "Exemple"], [
      ["**Court terme**", "quelques trimestres", "la **demande globale**", "les restaurants se vident : ils réduisent leurs horaires"],
      ["**Moyen terme**", "quelques années", "l’**offre** : technologie, capital, population active", "toutes les usines tournent à fond : impossible de produire plus vite"],
      ["**Long terme**", "des décennies", "les capacités d’**investissement** et d’**innovation**", "l’électricité puis Internet : chaque heure de travail produit davantage"]
    ]),

    H("Le débat : offre ou demande ?", "Pour les classiques, tout ce qui est produit trouve preneur. Pour Keynes, les entreprises ne produisent que ce qu’elles espèrent vendre."),
    FIG("say"),
    CMP(
      { title: "Classiques et néoclassiques", items: [
        "Marchés parfaitement concurrentiels, prix et salaires **flexibles**",
        "**Loi des débouchés (Say)** : l’offre crée sa propre demande",
        "**Neutralité de la monnaie** : elle n’agit que sur les prix",
        "Chômage **volontaire**",
        "Efficience des marchés : ils s’équilibrent seuls" ] },
      { title: "Keynes (1936)", items: [
        "**Défaillances de marché**, prix et salaires **rigides**",
        "**Demande effective** : la demande prévue par les entreprises fixe la production et l’emploi",
        "Demande trop faible : **chômage involontaire**",
        "L’économie peut rester bloquée en **sous-emploi**" ] }
    ),
    DEF("Demande effective", "La demande **anticipée** par les chefs d’entreprise. C’est elle qui détermine la production et l’emploi (Keynes).", "ce que les patrons pensent vendre demain, pas ce que les gens rêvent d’acheter."),
    EX("une boulangerie", "Elle peut cuire 500 baguettes par jour, mais pense n’en vendre que 300. Elle en cuit 300 et n’embauche personne. Un boulanger au chômage accepterait pourtant le salaire proposé : son chômage est **involontaire**."),
    TB(["Chômage", "Qui en parle", "D’où il vient"], [
      ["**Volontaire**", "les classiques", "le salaire ne baisse pas assez (rigidité à la baisse) : ceux qui refusent de travailler pour moins restent sans emploi"],
      ["**Involontaire**", "Keynes", "la demande est trop faible : même en acceptant moins, on ne trouve pas de poste"]
    ]),
    CO("trap", "Le mot **rigidité** apparaît des deux côtés. Chez les classiques, la rigidité du salaire est l’anomalie qui *explique* le chômage. Chez Keynes, elle est normale, et la vraie cause du chômage est la *demande*."),
    DEF("Neutralité de la monnaie (dichotomie)", "La sphère monétaire n’influence pas la sphère réelle. C’est une thèse **classique**.", "doubler la quantité de billets double les prix, mais ne fait pas sortir un pain de plus du four."),

    H("Les écoles modernes", "D’abord un compromis, puis le débat repart : les politiques de relance servent-elles à quelque chose ?"),
    TB(["École", "Idée", "Les politiques conjoncturelles"], [
      ["**Synthèse néoclassique**", "le modèle **IS/LM** : Keynes à court terme, les classiques à long terme", "utiles à court terme"],
      ["**NEC**, Nouvelle École Classique", "marchés efficients, **anticipations rationnelles**", "**inefficaces**"],
      ["**NEK**, Nouvelle École Keynésienne", "**concurrence imparfaite** et **rigidités nominales**, expliquées par la microéconomie", "elles peuvent agir, car prix et salaires s’ajustent lentement"]
    ]),
    EX("les anticipations rationnelles", "L’État annonce qu’il crée de la monnaie pour relancer. Tout le monde comprend que les prix vont monter et réclame tout de suite un salaire plus haut. La relance est avalée par les prix, l’emploi ne bouge pas : c’est l’argument de la NEC."),

    H("Le PIB et ses trois calculs", "Ce qui est produit est distribué en revenus, puis dépensé. On peut compter à chacun de ces trois endroits."),
    DEF("PIB et PNB", "**PIB** : richesse produite par les unités **résidentes** sur un territoire. **PNB** : richesse produite par les facteurs de production d’une même **nationalité**, où qu’ils soient.", "PIB, on regarde *où* c’est produit. PNB, on regarde *par qui*."),
    CO("trap", "**Une usine d’une entreprise française aux États-Unis** compte dans le **PIB américain** (elle est installée là-bas) et dans le **PNB français** (elle est de nationalité française)."),
    FIG("pib3"),
    FM("Par les dépenses", "PIB = C + I + G + (X − M)", "Qui achète la production ?", [["C", "consommation des ménages"], ["I", "investissement des entreprises"], ["G", "dépenses publiques"], ["X − M", "exportations moins importations"]]),
    FM("Par la production", "PIB = ΣVA + TVA + droits de douane", "Qui a produit quoi ? ΣVA est la somme des valeurs ajoutées."),
    FM("Valeur ajoutée", "VA = chiffre d’affaires − consommations intermédiaires", "Ce que l’entreprise a vraiment créé, une fois retiré ce qu’elle a acheté aux autres."),
    FM("Par les revenus", "PIB = W + Π + T + (X − M)", "Qui touche l’argent ?", [["W", "salaires"], ["Π", "profits"], ["T", "impôts moins transferts (convention du cours)"]]),
    EX("la chaîne du pain", [
      P("Le blé est vendu 100, la farine 180, le pain 300."),
      TB(["Étape", "Ventes", "Achats", "Valeur ajoutée"], [["Agriculteur", "100", "0", "100"], ["Meunier", "180", "100", "80"], ["Boulanger", "300", "180", "120"], ["**Total**", "", "", "**300**"]]),
      P("Additionner les ventes (580) compterait le blé trois fois. La somme des valeurs ajoutées donne 300 : la valeur du pain vendu au client.")
    ]),
    SRC("**Les diapos du chapitre 1 ne sont pas dans tes fichiers.** Cette fiche suit les deux résumés de tes TD (séances 1 et 2). Compare avec les diapos dès que tu les as."),
    SRC("**PIB par les revenus.** Ton cours ajoute (X − M). Dans la plupart des manuels, le PIB par les revenus est seulement salaires + profits + impôts nets : les exportations ont déjà été distribuées en salaires et en profits. À l’examen, écris la formule du cours."),

    H("Nominal, réel, inflation", "Quand les prix montent, le PIB grossit même si on ne produit rien de plus."),
    UL("**Nominal** : aux prix du moment (prix courants).",
       "**Réel**, ou en volume : aux prix d’une année fixe (prix constants), donc sans l’effet de l’inflation.",
       "**Inflation** : hausse du niveau général des prix, mesurée par son taux de croissance."),
    FIG("reel"),
    EX("un pays qui ne fait que du pain", [
      TB(["", "Année 1", "Année 2"], [["Pains produits", "100", "104"], ["Prix d’un pain", "1,00 €", "1,10 €"], ["PIB nominal", "100 €", "114,40 €"], ["PIB réel", "100 €", "104 €"], ["Déflateur", "1", "1,10"]]),
      P("Le PIB nominal monte de 14,4 %. En vrai, on a produit **4 % de pain en plus** et les prix ont pris **10 %**.")
    ]),
    FM("Déflateur du PIB", "Déflateur = PIB nominal / PIB réel", "Dans l’exemple : `114,4/104 = 1,10`. Souvent multiplié par 100 pour en faire un indice."),
    FM("Taux d’inflation", "π = (P~t~ − P~t−1~)/P~t−1~", "", [["P~t~", "niveau des prix cette année"], ["P~t−1~", "niveau des prix l’année d’avant"]]),
    TB(["Instrument", "Ce qu’il suit"], [
      ["**Déflateur du PIB**", "les prix de tout ce qui est produit dans le pays"],
      ["**IPC**, indice des prix à la consommation", "les prix du panier moyen des ménages"]
    ])
  ],
  keys: [
    ["Court terme", "quelques trimestres → demande globale"],
    ["Moyen terme", "quelques années → offre (technologie, capital, population active)"],
    ["Long terme", "décennies → investissement et innovation"],
    ["Keynes", "1936 · demande effective · chômage involontaire"],
    ["Loi de Say", "l’offre crée sa propre demande (classiques)"],
    ["NEC / NEK", "anticipations rationnelles / rigidités nominales et concurrence imparfaite"],
    ["PIB / PNB", "où c’est produit (résidence) / par qui (nationalité)"],
    ["PIB par la production", "`ΣVA + TVA + droits de douane`"],
    ["PIB par les dépenses", "`C + I + G + (X − M)`"],
    ["PIB par les revenus", "`W + Π + T + (X − M)`"],
    ["Déflateur du PIB", "PIB nominal divisé par PIB réel"]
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
    "Citer les deux instruments de mesure de l’inflation",
    "Expliquer pourquoi on additionne les valeurs ajoutées et pas les ventes"
  ],
  cards: [
    K("Qu’est-ce qui détermine l’activité à **court terme** ?", "La **demande globale** (quelques trimestres)."),
    K("Qu’est-ce qui détermine l’activité à **moyen terme** ?", "Les facteurs d’**offre** : technologie, capital, population active (quelques années)."),
    K("Qu’est-ce qui détermine la croissance à **long terme** ?", "Les capacités d’**investissement** et d’**innovation** (des décennies)."),
    K("**Loi des débouchés** (loi de Say) ?", "**L’offre crée sa propre demande.** Thèse des classiques."),
    K("**Demande effective** (Keynes) ?", "La demande **anticipée** par les chefs d’entreprise : ce qu’ils pensent vendre. Elle détermine la production et l’emploi."),
    K("Chômage **volontaire** ou **involontaire** : quelle différence ?", "**Volontaire** (classiques) : le salaire ne baisse pas assez. **Involontaire** (Keynes) : la demande est trop faible, l’économie est en équilibre de sous-emploi.", "Chômage **volontaire** vs **involontaire** ?"),
    K("**Neutralité de la monnaie** / dichotomie ?", "La sphère monétaire n’influence pas la sphère réelle : plus de monnaie fait monter les prix, pas la production. Thèse **classique**."),
    K("**NEC** ?", "Nouvelle École Classique : marchés efficients, **anticipations rationnelles**, politiques conjoncturelles inefficaces."),
    K("**NEK** ?", "Nouvelle École Keynésienne : **concurrence imparfaite**, rigidités nominales, fondements microéconomiques des rigidités."),
    K("**Synthèse néoclassique** ?", "Le modèle **IS/LM** : analyse keynésienne à court terme, classique à long terme."),
    K("**PIB** ou **PNB** : quelle différence ?", "PIB : *où* c’est produit (**résidence**). PNB : *par qui* (**nationalité** des facteurs de production).", "**PIB** vs **PNB** ?"),
    K("Les **3 approches du PIB** ?", "Dépenses : `C + I + G + (X − M)`. Production : `ΣVA + TVA + droits de douane`. Revenus : `W + Π + T + (X − M)`."),
    K("**Valeur ajoutée** ?", "`VA = chiffre d’affaires − consommations intermédiaires`."),
    K("Variable **nominale** ou **réelle** : quelle différence ?", "Nominale : aux prix du moment. Réelle (en volume) : aux prix d’une année fixe, donc sans l’effet de l’inflation.", "Variables **nominales** vs **réelles** ?"),
    K("Comment mesure-t-on l’**inflation** ?", "Taux de croissance du niveau général des prix, via le **déflateur du PIB** (PIB nominal / PIB réel) ou l’**IPC** (panier moyen des ménages)."),
    K("Que cherche à comprendre la macroéconomie ?", "La richesse globale (produit global), ses fluctuations (crises, récessions), le pouvoir d’achat et les déterminants du chômage."),
    K("Pourquoi le PIB additionne-t-il les **valeurs ajoutées** et pas les ventes ?", "Pour ne pas compter plusieurs fois la même chose. Blé 100, farine 180, pain 300 : les ventes font 580, mais on n’a créé que **300**."),
    K("Le PIB nominal monte de 5 %, les prix de 3 %. Et la **production réelle** ?", "Elle monte d’environ **2 %** : on retire la hausse des prix (5 − 3).")
  ],
  quiz: [
    Q("À court terme, l’activité est surtout déterminée par…", ["le stock de capital", "la demande globale", "la démographie", "le progrès technique"], 1,
      "Sur quelques trimestres, les usines et les machines ne changent pas. Ce sont les commandes qui font varier l’activité, donc la demande globale.",
      "Le capital, la démographie et le progrès technique comptent aussi, mais à moyen et long terme. Lis bien l’horizon dans la question."),
    Q("Selon la loi des débouchés de Say…", ["la demande anticipée fixe la production", "l’offre crée sa propre demande", "la monnaie détermine la production", "l’État doit relancer la demande"], 1,
      "Pour Say, produire distribue des revenus, et ces revenus achètent la production : l’offre crée sa propre demande.",
      "« La demande anticipée fixe la production », c’est exactement l’inverse : c’est la demande effective de Keynes."),
    Q("Pour Keynes, le chômage est…", ["toujours volontaire", "dû uniquement à des salaires trop élevés", "involontaire, lié à une demande effective insuffisante", "impossible à l’équilibre"], 2,
      "Les entreprises n’embauchent que pour ce qu’elles pensent vendre. Si la demande prévue est faible, des gens prêts à travailler restent sans emploi : c’est l’équilibre de sous-emploi.",
      "« Dû à des salaires trop élevés » est l’explication des classiques. Et chez Keynes, l’équilibre peut très bien comporter du chômage."),
    Q("La neutralité de la monnaie signifie que…", ["la monnaie n’a pas de valeur", "la sphère monétaire n’influence pas la sphère réelle", "les banques centrales sont neutres", "la monnaie est créée par l’État"], 1,
      "C’est la thèse classique : la monnaie agit sur les prix, pas sur la production ni sur l’emploi. On sépare la sphère réelle et la sphère monétaire (dichotomie).",
      "Rien à voir avec la neutralité politique des banques centrales. « Neutre » veut dire ici : sans effet réel."),
    Q("Une entreprise française implantée aux États-Unis produit pour 100. Cela compte…", ["dans le PIB de la France", "dans le PIB des États-Unis et le PNB de la France", "dans le PNB des États-Unis uniquement", "ni dans l’un ni dans l’autre"], 1,
      "Le PIB regarde le lieu : l’usine est aux États-Unis. Le PNB regarde la nationalité : l’entreprise est française. La même production entre donc dans deux comptes différents.",
      "Une production faite à l’étranger n’entre jamais dans le PIB de la France, même si l’entreprise est française."),
    Q("Une boulangerie vend pour 300 € de pain et a acheté 180 € de farine. Sa valeur ajoutée est…", ["480 €", "300 €", "180 €", "120 €"], 3,
      "VA = chiffre d’affaires − consommations intermédiaires : `300 − 180 = 120`. C’est ce que la boulangerie a ajouté à la farine.",
      "300 € est le chiffre d’affaires, 180 € l’achat de farine. Les additionner (480 €) compterait la farine deux fois."),
    Q("Le déflateur du PIB est égal à…", ["PIB réel / PIB nominal", "PIB nominal / PIB réel", "la variation de l’IPC", "PIB / nombre d’habitants"], 1,
      "On divise le PIB aux prix d’aujourd’hui par le PIB aux prix d’une année fixe : il ne reste que l’effet des prix.",
      "L’inverse (réel / nominal) donne un nombre plus petit que 1 quand les prix montent. Pour vérifier : un déflateur doit augmenter avec l’inflation."),
    Q("Quelle école défend les anticipations rationnelles et l’inefficacité des politiques conjoncturelles ?", ["La NEK", "La NEC", "Les keynésiens de 1936", "La synthèse néoclassique"], 1,
      "La Nouvelle École Classique suppose des agents qui utilisent toute l’information et prévoient l’effet des relances : elles deviennent inefficaces.",
      "La NEK garde l’idée d’agents rationnels mais ajoute la concurrence imparfaite et les rigidités nominales : prix et salaires s’ajustent lentement, donc les politiques peuvent agir."),
    Q("Le PIB par l’approche « production » vaut…", ["C + I + G + (X − M)", "W + Π + T", "ΣVA + TVA + droits de douane", "S + T + M"], 2,
      "On additionne ce que chaque entreprise a ajouté (ΣVA), puis on ajoute la TVA et les droits de douane, qui font partie du prix payé.",
      "`C + I + G + (X − M)`, ce sont les dépenses ; `W + Π + T`, les revenus. Le mot « valeur ajoutée » signale l’approche par la production."),
    Q("À moyen terme, l’économie est surtout contrainte par…", ["la demande globale", "la politique monétaire", "les facteurs d’offre", "les anticipations de court terme"], 2,
      "Sur quelques années, on bute sur ce qu’on est capable de produire : technologie, capital, population active. Ce sont les facteurs d’offre.",
      "La demande globale est la bonne réponse à *court* terme. Ne réponds pas « demande » par réflexe."),
    Q("Le PIB nominal augmente de 6 % et les prix de 4 %. La production réelle a augmenté d’environ…", ["10 %", "6 %", "2 %", "− 2 %"], 2,
      "On retire la hausse des prix : 6 − 4 = 2 %. (Calcul exact : `1,06/1,04 ≈ 1,019`.)",
      "Additionner (10 %) est l’erreur classique : le nominal contient déjà la hausse des prix, on l’enlève."),
    Q("Blé vendu 100 au meunier, farine vendue 180 au boulanger, pain vendu 300 au client. Le PIB créé est de…", ["580", "480", "300", "120"], 2,
      "On additionne les valeurs ajoutées : `100 + 80 + 120 = 300`. C’est aussi la valeur du produit final.",
      "580 additionne toutes les ventes : le blé y est compté trois fois et la farine deux fois. 120 n’est que la valeur ajoutée du boulanger.")
  ],
  exos: []
});

addTheme({
  id: "m2", subject: "macro", num: "Chap. 2", title: "Circuit économique et multiplicateurs keynésiens",
  tag: "Le circuit, les trois soldes, `k = 1/(1 − c)`, Haavelmo",
  ess: {
    une: "Une dépense en plus fait monter le revenu de **plusieurs fois** son montant, car chaque euro gagné est en partie redépensé. Ce sont les fuites qui arrêtent la réaction.",
    pts: [
      "**Équilibre** : ce qui est produit (Y) est égal à ce qui est demandé (`Z = C + I + G + X − M`).",
      "**Multiplicateur** : `k = 1/(1 − c)`. Avec `c = 0,8`, 1 € investi donne 5 € de revenu.",
      "**Plus il y a de fuites, plus k est petit** : `1/(s + m)` en économie ouverte.",
      "**Dépenser relance plus que baisser l’impôt.** Et même payée par l’impôt, la dépense publique relance (Haavelmo)."
    ]
  },
  fiche: [
    H("Le circuit économique", "L’argent tourne en rond : ce que l’un dépense, un autre le gagne."),
    FIG("circuit"),
    TB(["Qui", "Ce qu’il fait"], [
      ["**Ménages**", "vendent leur travail, reçoivent un revenu (salaires et revenus financiers), consomment, épargnent"],
      ["**Entreprises**", "produisent, investissent, paient les salaires et rémunèrent l’épargne : **dividendes** pour les actions, **coupons** pour les obligations, **intérêts** pour les autres emprunts"],
      ["**État**", "prélève des impôts (T), verse des transferts (F), achète aux entreprises (G) ; il finance son déficit en émettant des **obligations du Trésor**"],
      ["**Reste du monde**", "achète nos exportations (X), nous vend nos importations (M)"]
    ]),
    DEF("Épargne", "La part du revenu des ménages qui n’est pas consommée : `S = Y − C`.", "ce qu’on ne dépense pas. Placée, elle finance une partie de l’investissement ; le reste, les entreprises le paient avec leurs bénéfices (autofinancement)."),
    DEF("Investissement", "Biens achetés par les **entreprises** pour être utilisés **plus d’un an** dans la production : ordinateurs, machines-outils, bâtiments.", "acheter une action en Bourse n’est pas un investissement au sens du cours, c’est un placement d’épargne."),
    TB(["Économie", "Revenu", "Demande globale"], [
      ["Fermée, sans État", "`Y = C + S`", "`Z = C + I`"],
      ["Fermée, avec État", "`Y = C + S + T − F`", "`Z = C + I + G`"],
      ["Ouverte, avec État", "`Y = W + Π + T + (X − M)`", "`Z = C + I + G + (X − M)`"]
    ]),
    UL("**X − M** est la balance commerciale (ou exportations nettes) : positive, on parle d’excédent ; négative, de déficit.",
       "**C + I + G** est la **demande intérieure** : ce que veulent acheter les gens d’ici."),
    CO("trap", "**T n’a pas toujours le même sens.** Dans `Y = W + Π + T`, T veut dire impôts *moins* transferts. Dans `Y = C + S + T − F`, impôts et transferts sont séparés. Regarde quelle version l’énoncé utilise."),

    H("Emplois-ressources et les trois soldes", "Un pays qui dépense plus qu’il ne produit emprunte forcément à l’étranger. C’est de la comptabilité, pas une opinion."),
    FM("Égalité emplois-ressources", "PIB + M = C + I + G + X", "À gauche, ce dont on dispose (produit ici ou importé). À droite, ce qu’on en fait."),
    FM("Revenu disponible", "Y~d~ = PIB − T + TR", "Ce qui reste vraiment aux ménages et aux entreprises. Il est consommé ou épargné : `Y~d~ = C + S`.", [["T", "impôts, taxes et cotisations"], ["TR", "transferts reçus : allocations, aides"]]),
    CH("Comment on arrive aux trois soldes", [
      ["`PIB = C + S + T − TR`", "le revenu est consommé, épargné ou prélevé", "c"],
      ["`PIB = C + I + G + X − M`", "la production est achetée", "c"],
      ["On écrit que c’est égal", "C s’annule des deux côtés"],
      ["`(S − I) + (T − G − TR) = X − M`", "les trois soldes", "v"]
    ]),
    TB(["Solde", "Nom", "S’il est négatif"], [
      ["`S − I`", "solde financier **privé**", "l’épargne ne suffit pas à payer l’investissement"],
      ["`T − G − TR`", "solde **budgétaire** de l’État", "déficit public : l’État dépense plus qu’il ne prélève"],
      ["`X − M`", "solde **extérieur**", "déficit commercial : on importe plus qu’on n’exporte"]
    ]),
    FIG("soldes"),
    DEF("Déficits jumeaux", "Un déficit public que l’épargne privée ne compense pas se retrouve en **déficit commercial**.", "si l’État et les entreprises dépensent ensemble plus que ce que le pays met de côté, la différence est importée et financée par l’étranger."),

    H("L’équilibre du marché des biens", "La production s’ajuste jusqu’à être égale à ce qui est demandé."),
    FM("Fonction de consommation", "C = c~0~ + c~1~·Y~d~", "", [["c~0~", "consommation autonome : incompressible, même sans revenu"], ["c~1~", "propension marginale à consommer : part dépensée de chaque euro en plus"], ["Y~d~", "revenu disponible, `Y − T`"]]),
    EX("lire la formule", "`C = 100 + 0,8·Y~d~`. Avec 1 000 € de revenu disponible, on consomme 900 € et on épargne 100 €. Avec 1 € de plus, on dépense 0,80 € et on garde 0,20 €."),
    FM("Fonction d’épargne (sans impôt)", "S = (1 − c)·Y − c~0~", "Elle démarre à `−c~0~` : sans revenu, il faut puiser dans ses réserves pour vivre.", [["1 − c", "propension marginale à épargner, notée s"]]),
    FM("Revenu d’équilibre", "Y* = [1/(1 − c~1~)] · (c~0~ + I + G − c~1~·T)", "Le multiplicateur, fois les **dépenses autonomes** (celles qui ne dépendent pas du revenu)."),
    FIG("croix45"),

    H("Le multiplicateur d’investissement", "1 € investi crée plus de 1 € de revenu, parce que celui qui le reçoit en redépense une partie."),
    P("Condition : être en **sous-emploi**, avec des machines et des gens disponibles pour produire plus."),
    CH("La réaction en chaîne, avec c = 0,8", [
      ["Une entreprise investit 1 000", "ΔI", "c"],
      ["On produit 1 000 de plus", "ΔY, et on embauche (ΔL)"],
      ["1 000 de salaires et de profits", "distribués aux ménages"],
      ["Ils en redépensent 800", "ΔC = 0,8 × 1 000"],
      ["On produit 800 de plus", "et ça recommence, en plus petit", "v"]
    ], "À chaque tour, une part du revenu est **épargnée** : la vague s’amortit, puis s’arrête."),
    FM("Multiplicateur d’investissement", "k = ΔY/ΔI = 1/(1 − c) = 1/s", "Plus c est grand (donc s petit), plus k est grand. Ensuite, `ΔY = k·ΔI`."),
    P("**D’où vient la formule ?** À l’équilibre `ΔY = ΔC + ΔI`, donc `ΔI = ΔY − ΔC` et `k = ΔY/(ΔY − ΔC)`. On divise en haut et en bas par ΔY : `k = 1/(1 − ΔC/ΔY)`, et ΔC/ΔY, c’est c."),
    FIG("tours"),
    EX("le tableau du cours", [
      P("`C = 0,8Y + 5 000`, donc `c = 0,8` et `k = 1/0,2 = 5`. L’investissement augmente de 1 000."),
      TB(["Période", "ΔI", "ΔC", "ΔY"], [["1", "1 000", "0", "1 000"], ["2", "0", "800", "800"], ["3", "0", "640", "640"], ["4", "0", "512", "512"], ["5", "0", "409,6", "409,6"], ["…", "0", "…", "…"], ["**Somme**", "", "", "**5 000**"]])
    ]),
    CO("trap", "`c` est la propension **marginale** : la part dépensée sur *1 € de plus*. Ce n’est pas C/Y. Dans `C = 0,8Y + 5 000`, c vaut 0,8, quel que soit le revenu."),

    H("Économie ouverte : une relance qui fuit", "Une partie de ce qu’on achète est fabriquée ailleurs et fait travailler l’étranger."),
    P("La demande devient `Z = C + I + X − M`, avec `M = mY + M~0~`. À l’équilibre : `S + M = I + X`."),
    FM("Revenu d’équilibre (ouvert)", "Y = (I~0~ + C~0~ − M~0~ + X)/(1 − c + m)", "", [["m", "propension marginale à importer"], ["M~0~", "importations autonomes"]]),
    FM("Multiplicateur ouvert", "k~ouv~ = 1/(s + m) < 1/s", "Il peut descendre sous 1 dans un petit pays très ouvert, comme les Pays-Bas."),
    FIG("fuites"),
    EX("fermé ou ouvert", "Avec `c = 0,8`, un pays fermé a `k = 5`. S’il importe 30 centimes par euro de revenu en plus (`m = 0,3`), `k = 1/(0,2 + 0,3) = 2`. La même relance rapporte 2,5 fois moins : elle est en partie **exportée**."),

    H("Dépenser plus ou baisser l’impôt ?", "Un euro dépensé par l’État est dépensé en entier. Un euro rendu aux ménages est en partie épargné."),
    FM("Impôts", "T = T~0~ + t·Y", "La différence entre G et T est financée par l’emprunt public.", [["T~0~", "recettes qui ne dépendent pas de l’activité"], ["t", "taux marginal d’imposition"]]),
    FM("Revenu d’équilibre avec État", "Y = (I~0~ + C~0~ + G − c·T~0~)/(1 − c(1 − t))", "Avec `C = c(Y − T) + C~0~`."),
    TB(["Multiplicateur", "Formule", "Avec c = 0,8 et t = 0,25"], [
      ["**Dépenses publiques** `k~G~`", "`1/(1 − c(1 − t))`", "`1/0,4 = 2,5`"],
      ["**Fiscal** `k~T~`", "`−c/(1 − c(1 − t))`", "`−0,8/0,4 = −2`"],
      ["**Budget équilibré** (`ΔG = ΔT`)", "`(1 − c)/(1 − c(1 − t))`", "`0,2/0,4 = 0,5`"]
    ]),
    CH("Pourquoi l’impôt relance moins bien que la dépense", [
      ["L’impôt baisse de 100", "les ménages ont 100 de plus", "c"],
      ["Ils en épargnent 20", "avec c = 0,8", "r"],
      ["80 entrent dans la demande", "contre 100 si l’État dépense lui-même"],
      ["`|k~T~| < k~G~`", "", "v"]
    ]),
    DEF("Théorème d’Haavelmo", "Si l’État augmente ses dépenses et ses impôts du **même montant**, le revenu national **augmente** quand même. Trygve Haavelmo, économiste norvégien keynésien, Nobel 1989.", "l’État dépense tout ce qu’il prend, alors que les ménages en auraient épargné une partie."),
    CO("trap", "`k~T~` est **négatif** : quand l’impôt monte, le revenu baisse. Pour une *baisse* d’impôt de 100, `ΔT = −100`, donc `ΔY = −2 × (−100) = +200`."),

    H("Le paradoxe de l’épargne", "Si tout le monde épargne plus en même temps, tout le monde gagne moins, et l’épargne totale ne bouge pas."),
    CH("", [
      ["Chacun veut épargner plus", "", "c"],
      ["On consomme moins"],
      ["Les entreprises vendent et produisent moins"],
      ["Les revenus baissent"],
      ["L’épargne totale n’a pas augmenté", "elle reste égale à I", "r"]
    ]),
    TB(["", "Keynes", "Classiques"], [
      ["Ce qui ramène I = S", "le **revenu** Y s’ajuste", "le **taux d’intérêt** i s’ajuste"],
      ["Si on épargne plus", "la production recule", "le taux baisse et l’investissement prend le relais"]
    ])
  ],
  keys: [
    ["Revenu, fermée sans État", "`Y = C + S`"],
    ["Demande globale, ouverte", "`Z = C + I + G + (X − M)`"],
    ["Investissement", "biens utilisés plus d’un an dans la production"],
    ["Les 3 soldes", "`(S − I) + (T − G − TR) = X − M`"],
    ["Multiplicateur d’investissement", "`k = 1/(1 − c) = 1/s`"],
    ["Multiplicateur ouvert", "`k = 1/(s + m) < 1/s`"],
    ["Multiplicateur de dépenses", "`k_G = 1/(1 − c(1 − t))`"],
    ["Multiplicateur fiscal", "`k_T = −c/(1 − c(1 − t))`"],
    ["Budget équilibré", "`ΔY = (1 − c)/(1 − c(1 − t)) · ΔG` · Haavelmo, Nobel 1989"],
    ["Exemple du cours", "`c = 0,8`, donc `k = 5` ; `ΔI = 1 000` donne `ΔY = 5 000`"]
  ],
  todo: [
    "Écrire revenu et demande globale pour les trois cas (fermée sans État, avec État, ouverte)",
    "Écrire de mémoire l’égalité des trois soldes et l’interpréter (déficits jumeaux)",
    { x: "Écrire `C = c₀ + c₁·Yd` et distinguer c₀ de c₁", was: "Écrire C = c₀ + c₁·Y_d et distinguer c₀ de c₁" },
    { x: "Calculer le revenu d’équilibre `Y* = A/(1 − c)`", was: "Calculer le revenu d’équilibre Y* = A/(1 − c)" },
    "Expliquer le mécanisme du multiplicateur et pourquoi il s’amortit",
    { x: "Calculer `k = 1/(1 − c)` et ΔY pour un ΔI donné, puis dérouler le tableau période par période", was: "Calculer k = 1/(1 − c) et ΔY pour un ΔI donné, puis dérouler le tableau période par période" },
    "Montrer pourquoi k ouvert < k fermé",
    "Calculer k_G, k_T et le multiplicateur de budget équilibré (Haavelmo)",
    "Dire si une économie est en sous-emploi et calculer la hausse de demande autonome nécessaire",
    "Expliquer le paradoxe de l’épargne et comment I = S est assurée (Keynes / classiques)",
    "Définir l’épargne et l’investissement au sens du cours",
    "Retrouver `k = 1/(1 − c)` à partir de `ΔY = ΔC + ΔI`"
  ],
  cards: [
    K("Revenu et demande globale en économie **fermée sans État** ?", "`Y = C + S` et `Z = C + I`."),
    K("Revenu et demande globale **avec État** ?", "`Y = C + S + T − F` et `Z = C + I + G` (T impôts, F transferts, G dépenses publiques)."),
    K("**Demande globale en économie ouverte** ?", "`Z = C + I + G + (X − M)`. Et `C + I + G` est la demande intérieure."),
    K("**X − M** : qu’est-ce que c’est ?", "La balance commerciale (exportations nettes). Positive : excédent. Négative : déficit.", "**X − M** ?"),
    K("**Revenu global** (identité du cours) ?", "`Y = W + Π + T + (X − M)` avec T = impôts et taxes − transferts."),
    K("**Égalité emplois-ressources** ?", "`PIB + M = C + I + G + X`. Ressources : PIB + M. Emplois : C, I, G, X."),
    K("Les **trois soldes** ?", "`(S − I) + (T − G − TR) = (X − M)` : solde financier privé + solde budgétaire = solde extérieur."),
    K("**Déficits jumeaux** ?", "Déficit public **et** épargne privée insuffisante (S < I) ⇒ déficit commercial : le pays s’endette auprès du reste du monde."),
    K("**Fonction de consommation** ?", "`C = c₀ + c₁·Yd`, avec `Yd = Y − T`. c₀ : consommation autonome, incompressible. c₁ : propension marginale à consommer, la part dépensée de chaque euro en plus."),
    K("**Fonction d’épargne** (sans impôt) ?", "`S = (1 − c)·Y − c₀`. `1 − c = s` : propension marginale à épargner."),
    K("**Revenu d’équilibre** avec État (T fixe) ?", "`Y* = [c₀ + I + G − c₁T] / (1 − c₁)` : multiplicateur × dépenses autonomes."),
    K("**Multiplicateur d’investissement** ?", "`k = ΔY/ΔI = 1/(1 − c) = 1/s`."),
    K("Pourquoi le multiplicateur **s’amortit** ?", "À chaque tour, une partie du revenu supplémentaire est **épargnée** : la consommation additionnelle diminue."),
    K("Si **c = 0,75**, que vaut k ?", "`k = 1/(1 − 0,75) = 1/0,25 = 4`."),
    K("Exemple du cours : c = 0,8 et ΔI = 1 000. **ΔY par période** ?", "1 000, 800, 640, 512, 409,6… La somme tend vers **5 000 = k·ΔI**."),
    K("**Multiplicateur en économie ouverte** ?", "`k = 1/(s + m)`, avec m la propension marginale à importer. Plus faible que `1/s`."),
    K("Pourquoi k ouvert **<** k fermé ?", "Une part de la consommation supplémentaire achète des **importations** : elle ne crée pas de revenu national. La relance est en partie exportée."),
    K("Équilibre du marché des biens en économie ouverte ?", "`S + M = I + X`."),
    K("**Fonction d’importation** ?", "`M = mY + M₀`. m : propension marginale à importer. M₀ : importations autonomes."),
    K("Les **impôts** dans le modèle ?", "`T = T₀ + tY` et `Yd = Y − T`, donc `C = c(Y − T) + C₀`. t : taux marginal d’imposition."),
    K("**k_G** (dépenses publiques) ?", "`1/(1 − c(1 − t))`. Positif."),
    K("**k_T** (multiplicateur fiscal) ?", "`−c/(1 − c(1 − t))`. Négatif, et `|k_T| < k_G`, car une part de la baisse d’impôt est épargnée."),
    K("**Théorème d’Haavelmo** ?", "Si `ΔG = ΔT`, alors `ΔY = (1 − c)/(1 − c(1 − t)) · ΔG`, donc le revenu augmente : une relance à budget équilibré n’est pas neutre. Nobel 1989."),
    K("**Paradoxe de l’épargne** ?", "Si tous les ménages veulent épargner plus (c₀ baisse), le revenu d’équilibre chute et l’épargne totale **n’augmente pas** (elle reste égale à I)."),
    K("Comment **I = S** est-elle assurée ?", "Keynes : par l’ajustement du **revenu** (multiplicateur). Classiques : par l’ajustement du **taux d’intérêt**."),
    K("**Épargne** : définition du cours ?", "La part du revenu des ménages qui n’est pas consommée : `S = Y − C`."),
    K("**Investissement** : définition du cours ?", "Biens achetés par les **entreprises** pour être utilisés **plus d’un an** dans la production : machines, ordinateurs, bâtiments."),
    K("Comment les entreprises **rémunèrent-elles l’épargne** ?", "Dividendes pour les actions, coupons pour les obligations, intérêts pour les autres emprunts."),
    K("**Démontre** que `k = 1/(1 − c)`.", "`ΔY = ΔC + ΔI`, donc `ΔI = ΔY − ΔC`. Alors `k = ΔY/(ΔY − ΔC)`. On divise par ΔY : `k = 1/(1 − ΔC/ΔY) = 1/(1 − c)`."),
    K("Avec c = 0,8 et t = 0,25 : **k_G, k_T et budget équilibré** ?", "Le dénominateur vaut `1 − 0,8 × 0,75 = 0,4`. Donc `k_G = 2,5`, `k_T = −2`, budget équilibré 0,5.")
  ],
  quiz: [
    Q("La demande globale d’une économie ouverte avec État s’écrit…", ["Z = C + I + G", "Z = C + I + G + (X − M)", "Z = C + S + T", "Z = Y − T + F"], 1,
      "Dépenses des ménages, des entreprises, de l’État, plus ce que l’étranger nous achète, moins ce qu’on lui achète : `Z = C + I + G + (X − M)`.",
      "`C + I + G` est seulement la demande *intérieure*. Le mot « ouverte » impose d’ajouter X − M."),
    Q("Avec c = 0,8, le multiplicateur d’investissement vaut…", ["1,25", "4", "5", "0,2"], 2,
      "`k = 1/(1 − c) = 1/0,2 = 5` : 1 € investi crée 5 € de revenu.",
      "1,25 vient de 1/0,8 : on divise par `1 − c`, pas par c. Et 0,2 est s, pas k."),
    Q("Avec c = 0,75 et ΔI = 200, la hausse du revenu d’équilibre est de…", ["150", "200", "600", "800"], 3,
      "`k = 1/(1 − 0,75) = 4`, puis `ΔY = 4 × 200 = 800`.",
      "150 (= 0,75 × 200) n’est que la consommation du 2e tour. La question demande l’effet total."),
    Q("Avec s = 0,2 et m = 0,3, le multiplicateur de l’économie ouverte vaut…", ["5", "3,33", "2", "0,5"], 2,
      "`k = 1/(s + m) = 1/(0,2 + 0,3) = 2`.",
      "5 est le multiplicateur fermé (1/0,2) et 3,33 oublie s (1/0,3). En économie ouverte, les deux fuites s’additionnent."),
    Q("Pourquoi le multiplicateur est-il plus faible en économie ouverte ?", ["Les impôts augmentent", "Une partie de la consommation se porte sur les importations", "Les exportations baissent toujours", "L’épargne disparaît"], 1,
      "Une part de chaque euro gagné achète des produits étrangers : elle fait travailler les usines d’ailleurs, pas celles d’ici. Il en reste moins pour le tour suivant.",
      "Les exportations ne baissent pas forcément : c’est la *part importée* de la consommation qui affaiblit le multiplicateur."),
    Q("Avec c = 0,8, t = 0,25 et ΔG = ΔT = 100, le revenu varie de…", ["0", "50", "100", "250"], 1,
      "Budget équilibré : `ΔY = (1 − c)/(1 − c(1 − t)) × ΔG = 0,2/0,4 × 100 = 50`.",
      "« 0 » paraît logique (l’État prend ce qu’il donne), mais l’État dépense tout alors que les ménages en auraient épargné une partie. 250, c’est l’effet de G seul."),
    Q("Si (S − I) = +1 et (T − G − TR) = −3, le solde extérieur (X − M) vaut…", ["+4", "−2", "+2", "−4"], 1,
      "On additionne les deux soldes intérieurs : `1 + (−3) = −2`. Le pays a un déficit extérieur de 2.",
      "Attention au signe : le déficit public (−3) est plus gros que l’excédent privé (+1), donc le total est négatif."),
    Q("C = 0,7Y + 250 et I = 230. Le revenu d’équilibre est…", ["1 200", "1 600", "1 920", "685"], 1,
      "`Y = (250 + 230)/(1 − 0,7) = 480/0,3 = 1 600`.",
      "685 vient de 480/0,7. On divise toujours par la part *qui fuit* (0,3), jamais par la part consommée. 1 920 est le revenu de plein emploi du TD, pas l’équilibre."),
    Q("Le multiplicateur d’investissement s’amortit car…", ["les prix montent", "une partie de chaque revenu supplémentaire est épargnée", "les entreprises licencient", "l’État prélève tout"], 1,
      "À chaque tour, les ménages mettent de côté une part de ce qu’ils reçoivent. Il reste donc moins à dépenser au tour suivant : `ΔC = c × ΔY`, avec c < 1.",
      "Les prix ne jouent aucun rôle dans ce modèle : ils sont supposés fixes à court terme."),
    Q("Dans le modèle keynésien, l’égalité I = S est assurée par l’ajustement…", ["du taux d’intérêt", "du revenu", "des prix", "du taux de change"], 1,
      "Chez Keynes, c’est le revenu qui bouge : si l’épargne dépasse l’investissement, la production baisse jusqu’à l’égalité.",
      "Le taux d’intérêt est la réponse des **classiques**. La question précise « modèle keynésien »."),
    Q("Quel multiplicateur est négatif ?", ["Dépenses publiques", "Investissement", "Fiscal (variation de T)", "Budget équilibré"], 2,
      "`k_T = −c/(1 − c(1 − t))` : une hausse d’impôt réduit le revenu disponible, donc la consommation, donc le revenu.",
      "Le budget équilibré a un multiplicateur faible mais **positif** : c’est tout l’intérêt du théorème d’Haavelmo."),
    Q("Pourquoi |k_T| < k_G ?", ["L’État dépense mal", "Une partie de la baisse d’impôt est épargnée par les ménages", "Les impôts sont forfaitaires", "Le multiplicateur fiscal ignore c"], 1,
      "Un euro de dépense publique est dépensé en entier. Un euro d’impôt en moins arrive chez les ménages, qui en épargnent une part (1 − c).",
      "Le multiplicateur fiscal n’ignore pas c : au contraire, c est au numérateur, et c’est ce qui le rend plus petit."),
    Q("Laquelle de ces opérations est un **investissement** au sens du cours ?", ["Un ménage achète des actions", "Une entreprise achète une machine qu’elle gardera 8 ans", "Une entreprise achète la farine du mois", "L’État verse une allocation"], 1,
      "Un investissement est un bien acheté par une entreprise pour produire pendant plus d’un an.",
      "Acheter des actions, c’est placer son épargne. La farine disparaît dans le pain : c’est une consommation intermédiaire. L’allocation est un transfert."),
    Q("Avec c = 0,8 et t = 0,25, une **baisse d’impôt** de 100 fait varier le revenu de…", ["+ 250", "+ 200", "− 200", "+ 80"], 1,
      "`k_T = −0,8/0,4 = −2` et `ΔT = −100`, donc `ΔY = −2 × (−100) = +200`.",
      "− 200 oublie que l’impôt *baisse*. + 250 est l’effet de 100 de dépenses publiques. + 80 n’est que le premier tour."),
    Q("Dans l’identité Y + F = C + S + T, que représente F ?", ["Les exportations", "Les transferts reçus par les ménages", "Le déficit public", "La formation des prix"], 1,
      "Les ménages reçoivent leur revenu Y et des transferts F (chômage, allocations). Ils s’en servent pour consommer, épargner et payer l’impôt.",
      "G est la dépense publique en biens et services : elle va aux *entreprises*, pas aux ménages.")
  ],
  exos: [
    X("Le paradoxe de l’épargne", "Les ménages ont un revenu de **1 500** et consomment **1 300**. Face à la crise, ils décident d’augmenter leur épargne de **100**. L’offre est égale à la demande domestique (C + I, avec I autonome). La propension marginale à consommer est **0,8**.", [
      ["a) Impact sur le revenu d’équilibre ?", "**Situation de départ.** `S = Y − C = 200`, et l’équilibre `Y = C + I` impose `I = S = 200`. Comme `C = 0,8 × 1 500 + C₀ = 1 300`, on trouve `C₀ = 100`.\n\n**Le choc.** Épargner 100 de plus *à revenu donné*, c’est baisser la consommation autonome de 100 : C₀ passe de 100 à 0.\n\n**L’effet.** `k = 1/(1 − 0,8) = 5`, donc `ΔY = 5 × (−100) = −500` et **Y = 1 000**. On vérifie : `Y = (0 + 200)/0,2 = 1 000`.", "Ne retire pas 100 au revenu. Le choc touche C₀, puis il est multiplié par 5 : le revenu perd 500, pas 100."],
      ["b) Nouveaux montants de C et S ?", "`C = 0,8 × 1 000 + 0 = 800` et `S = Y − C = 200`.\n\nL’épargne totale **n’a pas bougé** (200, toujours égale à I) alors que chacun voulait épargner plus : c’est le **paradoxe de l’épargne**. Le taux d’épargne monte bien (de 13 % à 20 %), mais sur un revenu tombé de 1 500 à 1 000.", "S = 300 est la réponse intuitive, et elle est fausse : I n’a pas changé, donc S non plus."],
      ["c) Comment I = S est-elle assurée ? Et chez les classiques ?", "**Keynes** : par l’ajustement du **revenu**. Le multiplicateur fait baisser Y jusqu’à ce que S redevienne égale à I.\n\n**Classiques** : par l’ajustement du **taux d’intérêt**. Plus d’épargne fait baisser i, ce qui encourage l’investissement : pas de chute de la production (loi de Say).", "Ne dis pas « S = I parce que c’est une identité » : on te demande *ce qui s’ajuste*. Un seul mot par école : revenu, ou taux d’intérêt."]
    ]),
    X("L’économie Bêta", "Entreprises : `I₀ = 230`. Ménages : `C = 0,7Y + 250`. Revenu de plein emploi : **1 920**. En partie 2, on ajoute les exportations `X = 334` et les importations `H = 0,18Y + 10`. En partie 3, `X = 0,9Y* + 100`, où Y* est le revenu du reste du monde (260 au départ).", [
      ["Partie 1 a) Revenu d’équilibre ?", "Demande autonome : `A = C₀ + I₀ = 250 + 230 = 480`.\n\n`Y = A/(1 − c) = 480/0,3 = 1 600`.", "On divise par `1 − c = 0,3`, pas par `c = 0,7` (qui donnerait 685,7)."],
      ["Partie 1 b) Situation de l’économie ?", "`1 600 < 1 920` : l’économie est en **sous-emploi**. Il manque 320 de production, par insuffisance de demande.", "C’est un équilibre (offre = demande) *et* il y a du chômage : chez Keynes, les deux vont ensemble."],
      ["Partie 1 c) Valeur de c pour atteindre le plein emploi ?", "`480/(1 − c) = 1 920`, donc `1 − c = 480/1 920 = 0,25` et **c = 0,75**.\n\nLes ménages devraient dépenser 75 centimes de chaque euro en plus, au lieu de 70.", "Une hausse de 5 centimes seulement change le revenu de 320 : c agit sur le multiplicateur, qui passe de 3,33 à 4."],
      ["Partie 1 d) Variation de demande autonome nécessaire (c = 0,7) ?", "`k = 1/0,3 ≈ 3,33`. Il manque `ΔY = 320`, donc `ΔA = 320 × 0,3 = 96`.", "Il ne faut pas injecter 320 : le multiplicateur fait le reste."],
      ["Partie 2 a) Que représente 0,18 ?", "La **propension marginale à importer** m : sur 1 € de revenu en plus, 0,18 € part en importations.", "Ce n’est pas la part des importations dans le revenu : le 10 de `H = 0,18Y + 10` s’ajoute."],
      ["Partie 2 b) Revenu pour lequel la balance commerciale est équilibrée ?", "`X = H`, soit `334 = 0,18Y + 10`, donc `Y = 324/0,18 = 1 800`.\n\nEn dessous de 1 800, le pays est en excédent ; au-dessus, en déficit.", "Pense à retirer les importations autonomes (10) avant de diviser."],
      ["Partie 2 c) Revenu d’équilibre ouvert, solde, relation I = S ?", "`Y = 0,7Y + 250 + 230 + 334 − 0,18Y − 10`, donc `0,48Y = 804` et **Y = 1 675**.\n\n**Comparaison.** C’est plus que 1 600, car les exportations s’ajoutent à la demande autonome. Mais le multiplicateur est plus faible : `1/0,48 ≈ 2,08` au lieu de 3,33.\n\n**Solde.** `H = 0,18 × 1 675 + 10 = 311,5`, donc `X − H = 22,5` : excédent.\n\n**Relation d’équilibre.** I = S devient `S + H = I + X`. On vérifie : `S = 252,5` et `252,5 + 311,5 = 564 = 230 + 334`.", "Le dénominateur est `1 − c + m = 0,48`, pas `1 − c − m`. Une importation est une fuite de plus : elle fait baisser k."],
      ["Partie 2 d) Variation des exportations pour atteindre 1 920 ?", "`ΔY = 1 920 − 1 675 = 245`, donc `ΔX = 245 × 0,48 = 117,6`.\n\nC’est plus que les 96 du cas fermé : une partie de la relance **fuit** en importations.", "Il faut partir de l’équilibre ouvert (1 675), pas de celui de la partie 1 (1 600)."],
      ["Partie 2 e) Effet sur le solde extérieur ?", "Avec `ΔX = 117,6`, `X = 451,6` et `H = 0,18 × 1 920 + 10 = 355,6` : le solde passe de +22,5 à **+96**.\n\nSi la hausse avait porté sur I, G ou C₀, les importations auraient augmenté de `0,18 × 245 = 44,1` sans hausse de X : le solde serait tombé à `22,5 − 44,1 = −21,6`, donc en **déficit**.", "Le solde ne monte pas de 117,6 : le revenu en plus fait aussi importer davantage (+44,1)."],
      ["Partie 3 : le reste du monde perd 15 % de revenu", "**Exportations.** Y* passe de 260 à 221 (−39), donc `ΔX = 0,9 × (−39) = −35,1`.\n\n**Revenu.** `ΔY = −35,1/0,48 ≈ −73,1` : Y tombe à environ 1 601,9 (−4,4 %).\n\n**Solde.** Les importations baissent de 13,2 et l’excédent passe de 22,5 à **0,6** : il disparaît presque.\n\nLa crise se transmet par les exportations : plus un pays est ouvert, plus il est exposé.", "15 % s’applique au revenu *du reste du monde*, pas aux exportations du pays."]
    ])
  ]
});
