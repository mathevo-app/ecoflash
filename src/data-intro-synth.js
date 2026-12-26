/* ============ INTRO À L'ANALYSE ÉCONOMIQUE — Questions de synthèse (plusieurs séances à la fois) ============ */

addTheme({
  id: "i10", subject: "intro", num: "Synthèse", sig: "S", title: "Questions de synthèse : croiser les séances",
  tag: "Les fils rouges du cours et 9 questions préparées",
  exosLabel: "Questions",
  ess: {
    une: "Les sept séances racontent **la même histoire** sous sept angles : une crise casse les règles, l’État et les pays en écrivent de nouvelles, qui tiennent jusqu’à la crise suivante.",
    pts: [
      "**1929** casse tout. **1944-1947** reconstruit : Bretton Woods, loi bancaire, GATT, plan Marshall.",
      "**Les années 1970** cassent ce monde : fin du dollar-or (1971), pétrole (1973), changes flottants (1976).",
      "**Depuis 1980** : marché, finance directe, OMC, euro.",
      "**Une synthèse** : une idée par paragraphe, avec des exemples de plusieurs séances."
    ]
  },
  fiche: [
    SRC("Ces questions sont des **sujets possibles**, construits avec le contenu de tes séances. Ce ne sont ni des annales, ni des sujets donnés par ton prof."),
    H("Le grand récit en trois ruptures", "Si tu ne retiens qu’une chose du cours, retiens ces trois moments."),
    TB(["", "1929-1945", "1945-1973", "Depuis 1973"], [
      ["**Croissance**", "crise, déflation", "Trente Glorieuses", "stagflation, puis croissance plus lente"],
      ["**État**", "malthusien, puis New Deal", "nationalise, dirige l’industrie, Stop & Go", "rigueur, privatisations"],
      ["**Banques**", "faillites en chaîne", "loi de 1945, économie d’endettement", "finance directe, 3D"],
      ["**Commerce**", "protectionnisme", "GATT", "OMC, GATS, Triade"],
      ["**Monnaie**", "zones fermées", "Bretton Woods, changes fixes", "changes flottants, SME, euro"]
    ]),
    CO("tip", "Pour voir ces dates côte à côte, ouvre la **frise** : Accueil, puis Dates et frise."),

    H("La carte des liens entre séances", "Avant de chercher un plan, repère les séances à mobiliser."),
    TB(["Fil rouge", "Séances", "Ce qui les relie"], [
      ["**Les crises et les réponses**", "3, 5, 4, 7", "1929 → New Deal, loi de 1945, Bretton Woods ; 1973 → rigueur, changes flottants"],
      ["**Le rôle de l’État**", "2, 4, 5", "guerre, nationalisations, Stop & Go, puis désengagement et privatisations"],
      ["**La mondialisation**", "6, 7, 3", "échanges, multinationales, système monétaire, contagion des crises"],
      ["**La croissance**", "1, 2, 6", "progrès technique, organisation du travail, commerce international"],
      ["**Monnaie et finance**", "4, 7, 2, 3", "banques, banque centrale, marchés, hyperinflation, subprimes"]
    ]),

    H("Traiter une question de synthèse", "Une idée par paragraphe, et jamais « une séance par paragraphe »."),
    CH("", [
      ["Repérer les séances", "avec la carte", "c"],
      ["Trouver 2 ou 3 idées", "pas des périodes, des idées"],
      ["Mélanger les exemples", "de séances différentes, avec leurs dates"],
      ["Répondre à la question", "en une phrase, à la fin", "v"]
    ]),
    CO("trap", "Raconter la séance 3, puis la séance 5, puis la séance 7, ce n’est pas une synthèse : c’est un résumé. Le correcteur cherche les **liens**.")
  ],
  keys: [
    ["1929 → après-guerre", "New Deal · Bretton Woods 1944 · loi bancaire 1945 · GATT et plan Marshall 1947"],
    ["Années 1970", "1971 fin du dollar-or · 1973 choc pétrolier · stagflation · 1976 Jamaïque"],
    ["Depuis 1980", "lutte contre l’inflation · désengagement · finance directe (1985) · OMC 1995 · euro 1999"],
    ["Une synthèse", "une idée par paragraphe, des exemples de plusieurs séances"]
  ],
  todo: [
    "Citer pour chaque fil rouge les séances à mobiliser",
    "Relier 1929 aux institutions de l’après-guerre",
    "Expliquer le tournant des années 1970 avec au moins trois séances",
    "Retracer le rôle de l’État de 1914 à aujourd’hui",
    "Discuter les effets positifs et négatifs de la mondialisation",
    "Traiter une question de synthèse au brouillon en 15 minutes",
    "Résumer chaque ligne du tableau des trois ruptures sans le regarder"
  ],
  cards: [
    K("Quels liens entre la crise de **1929** et l’après-guerre ?", "La crise et la balkanisation monétaire poussent à réguler et à coopérer : New Deal, Bretton Woods (1944), loi bancaire (1945), GATT (1947)."),
    K("Trois ruptures des années **1970** ?", "Fin de la convertibilité du dollar (1971), choc pétrolier (1973) et stagflation, changes flottants (Jamaïque, 1976)."),
    K("Les **causes des Trente Glorieuses** qui viennent d’autres chapitres ?", "Commerce international (GATT, séance 6), stabilité monétaire (Bretton Woods, séance 7), politiques Stop & Go (séance 5), financement bancaire (séance 4)."),
    K("Comment une crise devient-elle **mondiale** ?", "Par les banques (interdépendance), le commerce (baisse des importations, protectionnisme) et la monnaie (zones monétaires)."),
    K("L’État : de la **guerre** aux **privatisations** ?", "État-gendarme → les guerres le font intervenir → État-providence et régulateur (New Deal, 1945) → Stop & Go → désengagement depuis 1980, privatisations en 1986."),
    K("Qu’attend-on d’une **synthèse** ?", "Une réponse courte et organisée qui croise **plusieurs séances**, avec une idée par paragraphe."),
    K("Monnaie, État, commerce : que change-t-il après **1973** ?", "Changes flottants au lieu de Bretton Woods, rigueur au lieu du Stop & Go, puis privatisations et finance directe. Le commerce, lui, continue de s’ouvrir (OMC, 1995).")
  ],
  quiz: [
    Q("Quelle institution ou accord ne vient PAS de l’après-guerre immédiat ?", ["Le FMI", "Le GATT", "L’OMC", "La BIRD"], 2,
      "L’OMC naît en 1995, un demi-siècle après la guerre.",
      "FMI et BIRD : Bretton Woods, 1944. GATT : 1947. L’OMC *supervise* le GATT, elle ne naît pas avec lui."),
    Q("Quel enchaînement est chronologiquement correct ?", ["Choc pétrolier, fin du dollar-or, accords de la Jamaïque", "Fin du dollar-or, choc pétrolier, accords de la Jamaïque", "Accords de la Jamaïque, fin du dollar-or, choc pétrolier", "Choc pétrolier, accords de la Jamaïque, fin du dollar-or"], 1,
      "1971, fin du dollar convertible ; 1973, choc pétrolier ; 1976, Jamaïque.",
      "On croit souvent que le pétrole a tout déclenché. Le système monétaire avait craqué deux ans *avant*."),
    Q("La loi bancaire de 1945 et le New Deal illustrent…", ["le retrait de l’État", "un État qui régule et intervient", "le mercantilisme bulloniste", "la finance directe"], 1,
      "Dans les deux cas, l’État prend la main après une catastrophe : la crise de 1929 et la guerre.",
      "Le retrait de l’État ne vient que dans les années 1980."),
    Q("Quel canal de transmission des crises vient de la séance 6 ?", ["Le protectionnisme qui réduit les échanges", "Le Stop & Go", "La parcellisation des tâches", "La convertibilité-or"], 0,
      "La séance 6 parle d’échanges et de barrières : quand chacun se ferme, tout le monde vend moins.",
      "Le Stop & Go est en séance 5, la parcellisation des tâches en séance 2, la convertibilité-or en séance 7."),
    Q("Laquelle de ces causes des Trente Glorieuses renvoie à la séance 7 ?", ["Le baby boom", "La stabilité monétaire", "La productivité", "La locomotive américaine"], 1,
      "La stabilité monétaire vient de Bretton Woods : des changes fixes pendant toute la période.",
      "Baby boom, productivité et locomotive américaine sont dans la séance 2 : justes, mais sans lien avec la monnaie."),
    Q("Quel trio résume la reconstruction de l’ordre économique après 1929 et la guerre ?", ["Bretton Woods, loi bancaire de 1945, GATT", "Jamaïque, SME, euro", "OMC, GATS, privatisations", "Gênes, zone sterling, New Deal"], 0,
      "1944 pour la monnaie, 1945 pour les banques françaises, 1947 pour le commerce.",
      "Le deuxième trio est la réponse européenne aux années 1970 ; le quatrième appartient à l’entre-deux-guerres.")
  ],
  exos: [
    X("1. « De la crise de 1929 aux Trente Glorieuses : comment les leçons ont-elles été tirées ? »", "Séances 2, 3, 4, 5, 6 et 7.", [
      ["Problématique", "En quoi les réponses à la crise de 1929 ont-elles préparé la croissance de 1945-1973 ?"],
      ["Plan", "**I. La crise montre les limites du laisser-faire** : krach de 1929, faillites bancaires (séance 3) ; déflation malthusienne qui aggrave la crise (séance 5) ; balkanisation monétaire et protectionnisme (séances 7 et 6).\n\n**II. De nouveaux cadres sont construits** : New Deal (séance 5) ; loi bancaire de 1945 (séance 4) ; Bretton Woods, FMI et BIRD (séance 7) ; GATT (séance 6).\n\n**III. Une croissance exceptionnelle** : plan Marshall, productivité, fordisme, stabilité monétaire (séance 2) ; Stop & Go (séance 5) ; limites : inflation, inégalités, environnement."],
      ["Pièges", "Ne pas raconter la guerre. Chaque partie doit répondre à la question des **leçons** tirées."]
    ]),
    X("2. « Pourquoi les années 1970 sont-elles un tournant ? »", "Séances 2, 3, 4, 5 et 7.", [
      ["Problématique", "La crise des années 1970 remet-elle en cause tout le modèle de l’après-guerre ?"],
      ["Plan", "**I. Un triple choc** : fin de la convertibilité du dollar en 1971 et changes flottants (séance 7) ; choc pétrolier, baril de 3 $ à 15 $ (séance 3) ; fin des Trente Glorieuses (séance 2).\n\n**II. Des outils devenus inefficaces** : stagflation, crise de l’offre, Stop & Go dépassé (séances 3 et 5).\n\n**III. Un nouveau cap** : lutte contre l’inflation, rigueur, désengagement de l’État (séance 5) ; montée de la finance directe et des 3D (séance 4) ; SME puis euro (séance 7)."],
      ["Pièges", "La crise de 1973 est une crise de **l’offre** avec inflation, pas une crise de surproduction avec déflation."]
    ]),
    X("3. « Comment le rôle de l’État dans l’économie a-t-il évolué depuis 1914 ? »", "Séances 2, 4, 5 et 7.", [
      ["Problématique", "L’État est-il durablement devenu un acteur central, ou son rôle dépend-il des circonstances ?"],
      ["Plan", "**I. 1914-1945 : l’État s’impose** : économie de guerre et rationnement (séance 2) ; fin de l’État-gendarme, puis New Deal (séance 5).\n\n**II. 1945-1975 : l’État organise la croissance** : nationalisations bancaires (séance 4) ; politique industrielle et Stop & Go (séance 5) ; plan Marshall (séance 2).\n\n**III. Depuis 1980 : l’État se désengage** : privatisations, « ni-ni » (séance 5) ; indépendance de la Banque de France en 1993 (séance 4) ; monnaie confiée à la BCE (séance 7)."],
      ["Pièges", "Désengagement ne veut pas dire disparition de l’État. Nuancer en conclusion."]
    ]),
    X("4. « La mondialisation favorise-t-elle la croissance ou les crises ? »", "Séances 2, 3, 4, 6 et 7.", [
      ["Problématique", "L’ouverture des économies est-elle une source de richesse ou un canal de propagation des déséquilibres ?"],
      ["Plan", "**I. Un moteur de croissance** : avantages comparatifs, cercle vertueux des économies d’échelle (séance 6) ; GATT et Trente Glorieuses (séances 6 et 2) ; FMN et IDE.\n\n**II. Un vecteur de crises** : 1873 et 1929 se propagent d’un continent à l’autre (séance 3) ; globalisation financière plus instable (séance 4) ; dévaluations compétitives et crise du SME (séance 7)."],
      ["Pièges", "Distinguer **mondialisation**, **internationalisation** et **globalisation** dès l’introduction."]
    ]),
    X("5. « La finance est-elle au service de la croissance ? »", "Séances 2, 3, 4 et 7.", [
      ["Problématique", "Le système financier soutient-il l’économie réelle ou la menace-t-il ?"],
      ["Plan", "**I. Financer, c’est permettre la croissance** : banques au XIXe siècle, économie d’endettement, Bourse (séance 4) ; crédit bon marché des années 1920 (séance 2).\n\n**II. Mais les excès provoquent des crises** : bulle de 1929, subprimes (séance 3) ; hyperinflation par création monétaire (séance 2).\n\n**III. D’où la nécessité d’un encadrement** : banque centrale prêteur en dernier ressort (séance 4) ; système monétaire international (séance 7)."],
      ["Pièges", "Ne pas confondre **finance directe** et **indirecte**. Donner un mécanisme, pas seulement des dates."]
    ]),
    X("6. « Les États-Unis : moteur ou source d’instabilité de l’économie mondiale ? »", "Séances 2, 3, 6 et 7.", [
      ["Problématique", "La puissance américaine stabilise-t-elle ou déstabilise-t-elle l’économie mondiale ?"],
      ["Plan", "**I. Une locomotive** : croissance intensive des années 1920, plan Marshall, locomotive US des Trente Glorieuses (séance 2) ; pôle de la Triade (séance 6) ; dollar au centre de Bretton Woods (séance 7).\n\n**II. Un foyer d’instabilité** : crise boursière de 1873, krach de 1929, subprimes (séance 3) ; principe de N − 1, surabondance du dollar et fin de la convertibilité en 1971 (séance 7)."],
      ["Pièges", "Éviter le jugement moral. Montrer par quels **canaux** les effets passent."]
    ]),
    X("7. « Quel est le rôle de l’innovation et de l’organisation du travail dans la croissance et les cycles ? »", "Séances 1, 2 et 6.", [
      ["Problématique", "L’innovation explique-t-elle à la fois la croissance de long terme et ses fluctuations ?"],
      ["Plan", "**I. Une source de croissance** : progrès technique (séance 1) ; OST, fordisme, toyotisme, croissance intensive (séance 2) ; économies d’échelle et DIT (séance 6).\n\n**II. Une source de cycles** : grappes d’innovations de Schumpeter et cycles de Kondratiev (séance 1) : vapeur (1780-1842), chemin de fer (1842-1897), électricité et automobile (1897-1942)."],
      ["Pièges", "Kondratiev est un cycle **long** (45 à 70 ans). Ne pas le confondre avec Juglar (7 à 11 ans)."]
    ]),
    X("8. « La coopération internationale est-elle indispensable à la stabilité économique ? »", "Séances 2, 3, 6 et 7.", [
      ["Problématique", "Un pays peut-il assurer seul sa stabilité dans une économie ouverte ?"],
      ["Plan", "**I. L’absence de coopération coûte cher** : protectionnisme, zones monétaires, échanges en chute de 60 % (séances 7 et 3) ; dévaluations compétitives.\n\n**II. La coopération a des résultats** : plan Marshall (séance 2) ; FMI, BIRD, GATT, OMC (séances 7 et 6) ; SME et euro (séance 7).\n\n**III. Elle a des limites** : domination d’un pays leader (N − 1), perte d’autonomie monétaire avec l’euro, crise du SME en 1992."],
      ["Pièges", "Ne pas réciter la liste des institutions : dire **à quoi** sert chacune."]
    ]),
    X("9. « Les politiques économiques peuvent-elles empêcher les crises ? »", "Séances 1, 3, 4 et 5.", [
      ["Problématique", "Les politiques économiques permettent-elles d’éviter les crises ou seulement d’en limiter les effets ?"],
      ["Plan", "**I. Elles peuvent atténuer les fluctuations** : New Deal, Stop & Go (séance 5) ; banque centrale qui injecte des liquidités en cas de crise de confiance (séances 3 et 4).\n\n**II. Elles ne les suppriment pas** : cycles observés depuis longtemps (séance 1) ; stagflation de 1973 ; subprimes de 2008 (séance 3) ; système financier plus instable (séance 4)."],
      ["Pièges", "La réponse attendue est nuancée : distinguer **prévenir** et **atténuer**. Une introduction rédigée de ce sujet est dans la fiche « La dissertation »."]
    ])
  ]
});
