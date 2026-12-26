/* ============ INTRO À L'ANALYSE ÉCONOMIQUE — Dissertation : méthode et sujets types ============ */

addTheme({
  id: "i8", subject: "intro", num: "Méthode", sig: "D", title: "La dissertation : méthode et sujets types",
  tag: "Analyser, problématiser, construire un plan, rédiger · 9 sujets préparés",
  exosLabel: "Sujets",
  ess: {
    une: "Une dissertation n’est pas « tout ce que je sais sur… ». C’est une **réponse argumentée à une question**, avec des exemples précis du cours.",
    pts: [
      "**5 étapes** : analyser, problématiser, planifier, rédiger, relire.",
      "**Introduction** : accroche, définitions, contexte, problématique, annonce du plan.",
      "**Un paragraphe** : une idée, une explication, un exemple daté.",
      "**La conclusion répond** à la question, puis ouvre."
    ]
  },
  fiche: [
    SRC("**D’où vient cette méthode ?** C’est la méthode classique de la dissertation en économie, elle n’est pas dans tes PDF. Les sujets et les plans sont construits avec le contenu de tes 7 séances. Si ton prof donne d’autres consignes (nombre de parties, titres apparents ou non), suis les siennes."),
    H("Les 5 étapes, dans l’ordre", "On ne rédige qu’à la quatrième. Les trois premières font la note."),
    TL([
      { d: "1", h: "Analyser", p: "Souligne les **mots-clés**, définis-les, fixe les **bornes** (période, pays), repère ce qu’on te demande : expliquer, comparer, juger ?" },
      { d: "2", h: "Problématiser", p: "Trouve la **tension** : une question qui n’a pas de réponse évidente, un « oui, mais »." },
      { d: "3", h: "Planifier", p: "2 ou 3 parties qui **répondent** à la question. Au brouillon : le titre de chaque partie, ses 2 sous-parties, un exemple pour chacune." },
      { d: "4", h: "Rédiger", p: "Introduction et conclusion d’abord au brouillon. Saute des lignes entre les parties, soigne les transitions." },
      { d: "5", h: "Relire", p: "Garde 5 minutes : dates, noms, chiffres, orthographe. Vérifie que la conclusion répond vraiment à la question." }
    ]),

    H("L’introduction en 5 temps", "On part large, on resserre jusqu’à la question, on annonce le plan."),
    FIG("entonnoir"),
    TB(["Temps", "Ce qu’on y met", "Exemple (sujet sur le libre-échange)"], [
      ["**1. Accroche**", "un fait, une date, un chiffre du cours", "« Depuis 1945, le libre-échange est devenu la norme. »"],
      ["**2. Définitions**", "les mots-clés du sujet", "le libre-échange, c’est l’absence de barrières tarifaires et non tarifaires entre pays"],
      ["**3. Contexte**", "pourquoi la question se pose", "GATT en 1947, OMC en 1995 ; mais le protectionnisme revient à chaque phase descendante du cycle"],
      ["**4. Problématique**", "la question centrale", "le libre-échange profite-t-il à tous les pays ?"],
      ["**5. Annonce du plan**", "une phrase par partie", "« Nous verrons d’abord… avant de… »"]
    ]),

    H("Choisir son plan", "Le verbe du sujet te dit quel plan prendre."),
    TB(["Le sujet dit…", "Plan", "Forme"], [
      ["« … est-il… ? », « … doit-il… ? »", "**dialectique**", "I. Pourquoi oui. II. Mais les limites"],
      ["« Pourquoi… ? », « Quelles causes… ? »", "**thématique**", "I. Facteur A. II. Facteur B"],
      ["une évolution dans le temps", "**chronologique**", "I. Avant 1914. II. Entre-deux-guerres. III. Après 1945"],
      ["une crise", "**causes et conséquences**", "I. Origines et déclenchement. II. Propagation et effets"]
    ]),
    CO("trap", "Un plan chronologique devient vite un **récit**. Donne à chaque période une idée directrice : « 1945-1973, l’État organise la croissance », pas « Les années 1945 à 1973 »."),

    H("Construire un paragraphe : A.E.I.", "Affirmer, expliquer, illustrer. Puis une phrase qui ramène au sujet."),
    CH("", [
      ["Affirmer", "une phrase qui donne l’idée", "c"],
      ["Expliquer", "le mécanisme, étape par étape"],
      ["Illustrer", "un fait, une date, un chiffre du cours"],
      ["Revenir au sujet", "sinon, ce n’est qu’une récitation", "v"]
    ]),
    UL("**Une partie = une idée forte**, annoncée par un titre-phrase, pas par un mot.",
       "**Mini-conclusion** à la fin de chaque partie, puis **transition** vers la suivante.",
       "Des parties **équilibrées** : à peu près la même longueur."),

    H("Un exemple entièrement rédigé", "« Les politiques économiques peuvent-elles empêcher les crises ? »"),
    EX("l’introduction", "En 2008, la crise des subprimes rappelle que les économies modernes ne sont pas à l’abri d’un effondrement. Une crise économique est une rupture brutale de l’activité ; les politiques économiques désignent les interventions des administrations publiques et de la banque centrale pour atteindre des objectifs comme la croissance ou le plein emploi. Depuis les années 1930, l’État assume une fonction de régulation. Dès lors, les politiques économiques permettent-elles d’éviter les crises, ou seulement d’en limiter les effets ? Nous verrons qu’elles peuvent en atténuer l’ampleur, avant de montrer qu’elles ne les suppriment pas."),
    EX("un paragraphe A.E.I.", "La politique conjoncturelle peut d’abord lisser le cycle. En effet, en freinant l’activité lors d’une surchauffe et en la relançant lors d’une récession, l’État réduit l’amplitude des fluctuations. C’est le principe du « Stop & Go » pratiqué pendant les Trente Glorieuses, période de forte croissance et de faible chômage. L’action publique apparaît donc capable de contenir les crises."),
    EX("une transition", "Si la régulation a semblé efficace jusqu’au début des années 1970, la stagflation montre qu’elle ne répond pas à tous les types de crises."),
    EX("la conclusion", "En définitive, les politiques économiques atténuent les crises mais ne les empêchent pas : leur efficacité dépend de la nature du choc, de demande ou d’offre. On peut alors se demander si une coopération internationale permettrait de mieux prévenir des crises devenues mondiales."),

    H("Des phrases prêtes à l’emploi", "Apprends-en une par moment du devoir : tu gagneras du temps."),
    TB(["Moment", "Formulation"], [
      ["**Accroche**", "« En 1929, le krach de Wall Street ouvre la plus grave crise du siècle. »"],
      ["**Définir**", "« On appelle… l’ensemble de… »"],
      ["**Problématiser**", "« Dès lors, dans quelle mesure… ? » · « Si…, comment expliquer que… ? »"],
      ["**Annoncer le plan**", "« Nous montrerons d’abord que…, avant d’analyser… »"],
      ["**Illustrer**", "« C’est ce que montre… » · « L’exemple de… le confirme. »"],
      ["**Nuancer**", "« Cette analyse trouve toutefois ses limites. »"],
      ["**Transition**", "« Si… explique…, il ne suffit pas à rendre compte de… »"],
      ["**Conclure**", "« En définitive, … à condition que… »"]
    ]),
    TB(["Pour…", "Connecteurs"], [
      ["**Ajouter**", "de plus, en outre, par ailleurs, également"],
      ["**Expliquer une cause**", "car, en effet, puisque, parce que, du fait de"],
      ["**Tirer une conséquence**", "donc, ainsi, dès lors, c’est pourquoi, il en résulte que"],
      ["**Opposer ou nuancer**", "cependant, pourtant, néanmoins, en revanche, toutefois"],
      ["**Illustrer**", "par exemple, c’est le cas de, comme l’illustre"]
    ]),

    H("Gérer son temps", "Un quart du temps avant d’écrire la première phrase."),
    TB(["Étape", "Part du temps", "Sur 2 heures"], [
      ["Analyse, problématique, plan au brouillon", "25 %", "30 min"],
      ["Introduction", "10 %", "12 min"],
      ["Développement", "50 %", "60 min"],
      ["Conclusion", "10 %", "12 min"],
      ["Relecture", "5 %", "6 min"]
    ]),

    H("Question de synthèse : la version courte", "Pas de titres, pas de grand plan : une réponse claire en trois ou quatre paragraphes."),
    UL("**2 ou 3 phrases d’introduction** : définir les mots-clés, poser la question.",
       "**2 ou 3 paragraphes** A.E.I., un par idée.",
       "**1 ou 2 phrases de conclusion** qui répondent directement.",
       "Croise **plusieurs séances** : c’est ce qu’on attend d’une synthèse."),

    H("Les erreurs qui coûtent des points", "La plupart viennent d’un sujet mal lu."),
    TB(["Erreur", "Pourquoi", "Fais plutôt"], [
      ["**Réciter le cours**", "le sujet n’est pas « tout ce que je sais »", "trier : garde ce qui répond à la question"],
      ["**Hors-sujet**", "traiter « croissance » au lieu de « croissance et progrès »", "relire le sujet avant chaque partie"],
      ["**Pas de problématique**", "le devoir n’a pas de fil", "une vraie question, avec une tension"],
      ["**Plan descriptif**", "une liste de faits n’est pas un argument", "des titres-phrases qui défendent une idée"],
      ["**Parties déséquilibrées**", "le plan paraît bancal", "le même poids pour chaque partie"],
      ["**Dates et chiffres faux**", "tu perds ta crédibilité", "citer peu, mais juste"],
      ["**Pas de conclusion**", "le travail n’est pas fini", "garder du temps pour elle"]
    ]),
    CO("trap", "**N’invente jamais une date ou un chiffre.** Si tu hésites, écris « au début des années 1970 » plutôt qu’une année fausse."),

    H("Les mots à ne pas confondre", "Une définition floue dans l’introduction, et toute la copie en souffre."),
    TB(["Ne pas confondre", "Différence"], [
      ["**Désinflation / déflation**", "les prix montent moins vite / les prix baissent"],
      ["**Inflation / hyperinflation**", "hausse générale des prix / hausse extrêmement rapide (Allemagne, 1922-1924)"],
      ["**Croissance / expansion / développement**", "long terme / court terme / qualitatif"],
      ["**Croissance extensive / intensive**", "plus de L ou de K / plus de productivité (A)"],
      ["**Crise classique / de productivité**", "surproduction et déflation (1873, 1929) / profits en baisse et stagflation (1973)"],
      ["**Finance directe / indirecte**", "par les marchés / par les banques"],
      ["**Politique fiscale / budgétaire**", "les impôts qui entrent / les dépenses qui sortent"],
      ["**État-gendarme / État-providence**", "armée, police, justice / intervention et protection sociale"],
      ["**Étalon-or / étalon de change-or**", "convertibilité en or / des devises acceptées en réserve (Gênes 1922, Bretton Woods)"],
      ["**Mondialisation / internationalisation / globalisation**", "marché mondial / essor des échanges / formes financières"],
      ["**PIB / PNB**", "résidence / nationalité"],
      ["**Politique de demande / d’offre**", "soutenir la consommation / rendre les entreprises compétitives"],
      ["**Dévaluation / dépréciation**", "décision officielle, changes fixes / baisse sur le marché, changes flottants"]
    ])
  ],
  keys: [
    ["Les 5 étapes", "analyser · problématiser · planifier · rédiger · relire"],
    ["Introduction", "accroche · définitions · contexte · problématique · annonce du plan"],
    ["Un paragraphe", "affirmer · expliquer · illustrer · revenir au sujet"],
    ["Plan dialectique", "sujets « … est-il… ? » : pour, puis limites"],
    ["Plan thématique", "sujets « pourquoi ? », « quelles causes ? »"],
    ["Conclusion", "réponse nette à la question · ouverture"]
  ],
  todo: [
    "Citer les 5 étapes de la dissertation et leur ordre",
    "Analyser un sujet : mots-clés, définitions, bornes, ce qui est demandé",
    "Formuler une problématique qui n’est pas une simple reformulation",
    "Choisir entre plan dialectique, thématique, chronologique ou causes / conséquences",
    "Rédiger une introduction en 5 temps",
    "Écrire une partie : titre-phrase, idées, exemples du cours, mini-conclusion, transition",
    "Rédiger une conclusion qui répond à la problématique et ouvre",
    "Citer 6 erreurs classiques et les éviter",
    "Distinguer sans erreur désinflation, inflation, hyperinflation et déflation",
    { x: "Avoir préparé un plan pour chacun des 9 sujets types", was: "Avoir préparé un plan pour chacun des 8 sujets types" }
  ],
  cards: [
    K("Les **5 étapes** de la dissertation ?", "1) Analyser le sujet. 2) Problématiser. 3) Planifier. 4) Rédiger. 5) Relire."),
    K("**Analyser** un sujet, c’est…", "Souligner les mots-clés, les **définir**, fixer les **bornes** (période, pays) et repérer ce qui est demandé (expliquer, comparer, juger)."),
    K("Une bonne **problématique** ?", "Une question qui découle du sujet, avec une **tension** (« oui mais »). Ce n’est pas une reformulation du sujet."),
    K("L’**introduction** en 5 temps ?", "Accroche · définitions · contexte / intérêt · problématique · annonce du plan."),
    K("Que contient une **partie** ?", "Un titre-phrase, des sous-parties (idée, explication, exemple du cours), une mini-conclusion, une transition."),
    K("Le plan **dialectique** ?", "Pour les sujets « … est-il… ? » : I. les arguments pour, II. les limites."),
    K("Le plan **thématique** ?", "Pour « pourquoi / quelles causes ? » : une partie par facteur."),
    K("Le plan **chronologique** ?", "Pour un sujet sur une évolution : une partie par période. À manier avec attention : il ne doit pas devenir un récit."),
    K("La **conclusion** ?", "Une réponse claire à la problématique en quelques phrases (pas un résumé), puis une ouverture."),
    K("Les **erreurs** classiques ?", "Réciter le cours, hors-sujet, pas de problématique, plan descriptif, parties déséquilibrées, dates fausses, notions confondues, pas de conclusion."),
    K("**Désinflation** ou **déflation** : quelle différence ?", "Désinflation : les prix montent encore, mais moins vite (de + 5 % à + 2 %). Déflation : les prix baissent.", "**Désinflation** vs **déflation** ?"),
    K("**Dévaluation** ou **dépréciation** : quelle différence ?", "Dévaluation : baisse décidée officiellement (changes fixes). Dépréciation : baisse sur le marché des changes (changes flottants).", "**Dévaluation** vs **dépréciation** ?"),
    K("Comment citer une date incertaine ?", "Mieux vaut « au début des années 1970 » qu’une année fausse : ne jamais inventer."),
    K("Un **paragraphe** réussi ?", "A.E.I. : **affirmer** une idée, **expliquer** le mécanisme, **illustrer** par un exemple daté. Puis une phrase qui revient au sujet.")
  ],
  quiz: [
    Q("Une bonne problématique est…", ["une reformulation du sujet", "une question avec une tension, qui n’a pas de réponse évidente", "la réponse au sujet", "un plan en deux parties"], 1,
      "Une bonne problématique met deux idées face à face : on ne peut pas y répondre par un simple oui.",
      "Transformer le sujet en question ne suffit pas : « Le libre-échange est-il favorable à tous ? » *est* le sujet, pas encore la problématique."),
    Q("L’introduction contient dans l’ordre…", ["problématique, accroche, plan", "accroche, définitions, contexte, problématique, annonce du plan", "plan, définitions, conclusion", "définitions uniquement"], 1,
      "Accroche, définitions, contexte, problématique, annonce du plan : du plus large au plus précis.",
      "Commencer par la problématique perd le lecteur : il ne connaît pas encore les mots du sujet."),
    Q("Pour un sujet « Le libre-échange est-il favorable à tous ? », le plan le plus adapté est…", ["chronologique", "dialectique (pour puis limites)", "une liste de définitions", "un seul grand paragraphe"], 1,
      "« Est-il… ? » appelle un oui, mais : les arguments, puis les limites.",
      "Le plan chronologique convient aux sujets sur une *évolution* dans le temps."),
    Q("Réciter tout le cours sur le thème du sujet est…", ["la meilleure stratégie", "une erreur : il faut trier selon la problématique", "obligatoire", "conseillé en conclusion"], 1,
      "On note ta capacité à répondre à une question. Le cours sert de réserve d’arguments : on trie.",
      "Tout réciter donne une copie longue et mal notée. Chaque paragraphe doit pouvoir commencer par « je réponds à la question en disant que… »."),
    Q("La conclusion doit…", ["résumer le plan", "répondre à la problématique puis ouvrir", "introduire de nouveaux arguments", "répéter l’introduction"], 1,
      "D’abord la réponse, claire. Ensuite une ouverture vers une question proche.",
      "Résumer le plan n’apporte rien, et un nouvel argument n’a rien à faire là : il appartient au développement."),
    Q("Une inflation qui passe de 5 % à 2 % par an est…", ["une déflation", "une désinflation", "une hyperinflation", "une stagflation"], 1,
      "Les prix montent encore de 2 % par an, mais moins vite : désinflation.",
      "Pour une déflation, il faudrait un taux *négatif*. C’est la confusion la plus fréquente du programme."),
    Q("Un pays décide officiellement de baisser la valeur de sa monnaie en changes fixes : c’est…", ["une dépréciation", "une dévaluation", "une appréciation", "une démonétisation"], 1,
      "Décision officielle + changes fixes = dévaluation.",
      "Dépréciation : la même baisse, mais décidée par le marché, en changes flottants."),
    Q("Que faire si tu ne te souviens pas d’une date exacte ?", ["en inventer une", "écrire « au début des années 1970 » ou une formule prudente", "supprimer l’exemple", "mettre un point d’interrogation"], 1,
      "Une formule prudente reste juste. Une date fausse fait douter de tout le reste.",
      "Supprimer l’exemple t’en prive pour rien : garde-le, avec une date approximative."),
    Q("Un bon titre de partie est…", ["un mot (« Crises »)", "une phrase qui défend une idée", "une date", "une définition"], 1,
      "Une phrase qui affirme quelque chose : le lecteur connaît ton argument avant même de lire la partie.",
      "« Crises » dit de quoi tu parles, pas ce que tu en penses."),
    Q("Une transition sert à…", ["remplir la copie", "relier une partie à la suivante en montrant la logique", "répéter l’introduction", "annoncer la conclusion"], 1,
      "Elle dit pourquoi, après avoir montré ceci, il faut regarder cela.",
      "« Passons à la deuxième partie » n’est pas une transition : il manque la logique.")
  ],
  exos: [
    X("Sujet 1 : « Les cycles économiques sont-ils inévitables ? »", "Séance 1 (cycles) + séance 5 (politiques conjoncturelles).", [
      ["Analyse du sujet", "**Cycle** : alternance de phases d’expansion et de contraction du PIB (maximum, contraction, creux, expansion). **Inévitable** : peut-on les supprimer ? Borne : économies modernes depuis la révolution industrielle."],
      ["Problématique", "Les cycles sont-ils un phénomène structurel de l’économie, ou les politiques économiques peuvent-elles les atténuer ?"],
      ["Plan", "**I. Les cycles semblent inhérents au capitalisme** : 4 cycles observés (Kitchin 3-5 ans, Juglar 7-11 ans, Kuznets 15-25 ans, Kondratiev 45-70 ans) ; explications par grappes d’innovations (Schumpeter), par les phénomènes monétaires et financiers, par la mauvaise coordination des décisions.\n\n**II. Mais l’État peut en réduire l’amplitude** : politiques de Stop & Go (rigueur en croissance, relance en récession) qui lissent la croissance ; limites dans les années 70 (stagflation, politiques conjoncturelles inefficaces)."],
      ["Pièges", "Ne pas confondre **croissance** (long terme) et **expansion** (court terme). Attention aux durées : Juglar, c’est 7 à 11 ans (8 en moyenne). Ne décris pas chaque cycle en détail : utilise-les comme **arguments**."]
    ]),
    X("Sujet 2 : « La croissance économique est-elle toujours synonyme de progrès ? »", "Séance 1 (croissance, développement) et séance 2 (Trente Glorieuses).", [
      ["Analyse du sujet", "**Croissance** : hausse du PIB (quantitatif). **Progrès** : amélioration du niveau de vie, en lien avec le **développement** (qualitatif). « Toujours » invite à chercher des contre-exemples."],
      ["Problématique", "La hausse du PIB suffit-elle à améliorer durablement les conditions de vie ?"],
      ["Plan", "**I. La croissance produit du progrès** : Trente Glorieuses (1945-1973) : forte croissance, faible chômage, société de consommation ; rôle du progrès technique, du plan Marshall, de la productivité.\n\n**II. Mais elle a des limites** : inflation (spirale salaire-prix-salaire, expansion monétaire), hausse des inégalités, dégradation de l’environnement ; croissance (quantitatif) ≠ développement (qualitatif)."],
      ["Pièges", "Ne pas écrire que croissance et développement sont identiques. Ne pas oublier la **conclusion nuancée** (« pas toujours »). Ne pas faire un exposé sur toute l’histoire de la croissance."]
    ]),
    X("Sujet 3 : « Qu’est-ce qui explique la croissance économique ? »", "Séances 1 et 2.", [
      ["Analyse du sujet", "Sujet de **causes** : plan thématique. Il faut distinguer les sources de la croissance (extensive / intensive) et les conditions (État, libertés)."],
      ["Problématique", "La croissance vient-elle de l’accumulation des facteurs de production ou de l’amélioration de leur productivité ?"],
      ["Plan", "**I. La croissance extensive** : plus de travail (L) ou de capital (K) dans `Y = A·K^α·L^β` ; exemple de l’Europe des années 20, bornée par la disponibilité des facteurs.\n\n**II. La croissance intensive** : hausse de la productivité A, progrès technique ; exemple des États-Unis des années 20 (électricité, automobile, taylorisme, fordisme).\n\n**III. Le rôle des conditions institutionnelles** : qualité de l’intervention de l’État, libertés (Allemagne, Corée : marché plus performant), rattrapage des pays pauvres."],
      ["Pièges", "Ne pas confondre intensive et extensive. Le **progrès technique** est présenté dans le cours comme le seul facteur qui rend l’économie plus productive : donne-lui la place centrale."]
    ]),
    X("Sujet 4 : « Les crises économiques sont-elles toutes de même nature ? »", "Séance 3.", [
      ["Analyse du sujet", "**Crise** : rupture brutale de l’activité. **Nature** : cause (exogène / endogène), symptômes, mécanisme. Réponse attendue : non, mais avec des points communs."],
      ["Problématique", "Au-delà de leurs différences, les crises suivent-elles un même mécanisme ?"],
      ["Plan", "**I. Des crises de natures différentes** : 4 types (frumentaires 1789, mixtes, classiques par surproduction, de productivité et de rentabilité) ; **déflation** en 1873 et 1929, **inflation et stagflation** en 1973 ; crise de l’offre en 1973.\n\n**II. Un mécanisme commun** : déclenchement, propagation, généralisation, mondialisation (krach de 1873 aux USA, Wall Street 1929, subprimes 2008, choc pétrolier 1973)."],
      ["Pièges", "Ne pas confondre déflation (1929) et inflation (1973). Éviter de raconter chaque crise en entier. Respecter le vocabulaire : **crise classique**, **stagflation**."]
    ]),
    X("Sujet 5 : « Comment la crise de 1929 est-elle devenue mondiale ? »", "Séance 3, avec séances 4 et 6 pour le contexte.", [
      ["Analyse du sujet", "Sujet de **propagation** : on suit le chemin du krach boursier américain à la crise mondiale. Borne : 1929-1933."],
      ["Problématique", "Par quels canaux un krach boursier américain a-t-il provoqué une crise économique mondiale ?"],
      ["Plan", "**I. Du krach à l’effondrement de l’économie américaine** : bulle spéculative, jeudi noir (24 octobre 1929), crise monétaire, bancaire (1 352 faillites en 1930), faillites d’entreprises, chômage, crise de confiance.\n\n**II. De la crise américaine à la crise mondiale** : interdépendance des banques (endettement européen), protectionnisme américain (cercle vicieux), balkanisation monétaire et chute de plus de 60 % des échanges entre 1929 et 1933."],
      ["Pièges", "Ne pas confondre le **krach** (déclencheur) et ses **causes profondes** (bulle, surproduction). Bien utiliser les chiffres du cours."]
    ]),
    X("Sujet 6 : « Comment le financement de l’économie a-t-il évolué depuis 1945 ? »", "Séance 4.", [
      ["Analyse du sujet", "Sujet **chronologique** : financer c’est obtenir des ressources monétaires pour un projet. Borne : 1945 à aujourd’hui, en insistant sur la France."],
      ["Problématique", "Comment est-on passé d’un financement dominé par les banques à un financement dominé par les marchés ?"],
      ["Plan", "**I. 1945-1985 : une économie d’endettement** : loi bancaire de 1945, nationalisations, spécialisation bancaire, finance indirecte, réforme de 1966.\n\n**II. Depuis 1985 : la montée de la finance directe** : mutations technologiques, concurrence entre places financières, règle des 3D (décloisonnement, déréglementation, désintermédiation), marchés de taux, d’actions, Forex.\n\n**III. Un système plus efficace mais plus instable** : meilleure allocation des ressources, mais risque systémique."],
      ["Pièges", "Ne pas confondre finance **directe** et **indirecte**. Le plan chronologique ne doit pas être un récit : chaque période doit avoir une **idée directrice**."]
    ]),
    X("Sujet 7 : « L’État doit-il intervenir dans l’économie ? »", "Séance 5.", [
      ["Analyse du sujet", "**Intervenir** : politique économique (monétaire, budgétaire, fiscale, de change). Question normative : on peut la traiter historiquement et par ses résultats."],
      ["Problématique", "L’intervention de l’État est-elle un remède aux déséquilibres ou une source de dysfonctionnements ?"],
      ["Plan", "**I. L’intervention a prouvé son utilité** : fonction de régulation après 1929 (New Deal), échec de la déflation malthusienne, Stop & Go et Trente Glorieuses, État-providence.\n\n**II. Mais elle a des limites** : stagflation des années 70 (politiques conjoncturelles inefficaces), limites des politiques de demande (épargne, relance exportée) et d’offre, objectifs du carré magique difficiles à tenir ensemble (règles de Tinbergen et de Mundell), retour au marché depuis 1980."],
      ["Pièges", "Ne pas se contenter d’un avis personnel : **argumenter avec des exemples**. Ne pas confondre politique économique et économie politique."]
    ]),
    X("Sujet 8 : « Le libre-échange est-il favorable à tous les pays ? »", "Séance 6.", [
      ["Analyse du sujet", "**Libre-échange** : absence de barrières tarifaires et non tarifaires. « Tous » appelle une analyse nuancée (pays développés, émergents, pauvres)."],
      ["Problématique", "Le libre-échange produit-il des gains pour tous ou renforce-t-il les inégalités entre pays ?"],
      ["Plan", "**I. Les arguments en faveur du libre-échange** : avantages absolus (Smith), comparatifs (Ricardo, avec l’exemple du vin et du drap), HOS ; effets de dimension, de diversification et de concurrence ; GATT (1947), OMC (1995), GATS (1997).\n\n**II. Les limites** : paradoxe de Leontief, risque de monopoles, DIT traditionnelle Nord / Sud et inégale répartition (Triade), protectionnisme en phase descendante du cycle."],
      ["Pièges", "Ne pas confondre **mondialisation**, **internationalisation** et **globalisation**. Ne pas oublier que les études citées dans le cours montrent que le protectionnisme dégrade la situation de tous les pays."]
    ]),
    X("Sujet 9 : « Changes fixes ou changes flottants : quel système monétaire international ? »", "Séance 7.", [
      ["Analyse du sujet", "**Changes fixes** : parité fixée (étalon-or, Bretton Woods). **Changes flottants** : taux fixé par l’offre et la demande sur le Forex. Sujet de choix : comparer avantages et inconvénients."],
      ["Problématique", "Quel régime de change concilie le mieux stabilité monétaire et autonomie des politiques économiques ?"],
      ["Plan", "**I. La stabilité des changes fixes** : étalon-or (1880-1914, ajustement par les gold points), Bretton Woods (1944, 35 $ l’once) ; mais instabilité économique, principe de N − 1, déficit américain et inflation mondiale, fin en 1971.\n\n**II. Les changes flottants depuis 1976** : Jamaïque, rééquilibrage automatique et autonomie des politiques ; mais volatilité et dévaluations compétitives.\n\n**III. Une réponse européenne** : SME (±2,25 %), crise de 1992, puis euro (1999)."],
      ["Pièges", "Ne pas confondre **dévaluation** et **dépréciation**. Bien distinguer étalon-or et Gold Exchange Standard. Ne pas réciter toute l’histoire monétaire."]
    ])
  ]
});
