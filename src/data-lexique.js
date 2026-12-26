/* ============ ÉcoFlash — lexique : les mots techniques, en mots simples ============
   W(mot, formes repérées dans les fiches (expression régulière), explication, thème, exemple) */
const LEXIQUE = [];
const W = (m, f, x, t, e) => LEXIQUE.push({ m, f, x, t, e });

/* ---------- grandeurs et raisonnement ---------- */
W("Agrégat", "agrégats?", "Un grand total qui résume tout un pays : on additionne ce que font des millions de gens et d’entreprises.", "i1", "Le PIB, l’emploi total, la masse monétaire sont des agrégats.");
W("PIB, produit intérieur brut", "PIB", "La valeur de tout ce qui est produit dans un pays en un an, en ne comptant que ce que chacun a ajouté.", "m1");
W("PNB, produit national brut", "PNB", "La valeur produite par les facteurs de production d’une même nationalité, même s’ils sont à l’étranger.", "m1", "L’usine de Renault en Roumanie compte dans le PNB français et dans le PIB roumain.");
W("Valeur ajoutée", "valeurs? ajoutées?", "Ce qu’une entreprise crée vraiment : ses ventes, moins ce qu’elle a acheté à d’autres pour produire.", "m1", "Un pain vendu 1 € avec 0,60 € de farine : 0,40 € de valeur ajoutée.");
W("Consommation intermédiaire", "consommations? intermédiaires?", "Un produit utilisé et détruit pendant la fabrication d’un autre.", "m1", "La farine dans le pain, l’électricité de l’usine.");
W("Nominal", "nominale?s?|nominaux", "Mesuré aux prix du moment, sans corriger la hausse des prix.", "m1", "Ton salaire passe de 1 500 à 1 530 € : + 2 % en nominal.");
W("Réel, en volume", "en volume|prix constants", "Mesuré comme si les prix n’avaient pas bougé : on voit les vraies quantités.", "m1", "Salaire + 2 %, prix + 3 % : en réel, tu perds environ 1 %.");
W("Déflateur du PIB", "déflateur", "Nombre qui dit de combien les prix de tout ce qu’on produit ont monté.", "m1", "Un déflateur de 1,10 : les prix ont pris 10 %.");
W("IPC, indice des prix à la consommation", "IPC", "Suit le prix d’un panier d’achats typique des ménages.", "m1");
W("Inflation", "inflation", "Hausse générale des prix : avec le même billet, on achète moins.", "i3", "À 5 % par an, ce qui coûtait 100 € en coûte 105 un an après.");
W("Désinflation", "désinflation", "Les prix montent toujours, mais moins vite qu’avant.", "i3", "L’inflation passe de 5 % à 2 %.");
W("Déflation", "déflation", "Les prix baissent. Chacun attend que ce soit moins cher pour acheter, ce qui aggrave la crise.", "i3");
W("Hyperinflation", "hyperinflation", "Les prix s’envolent si vite que la monnaie ne sert presque plus à rien.", "i2", "Allemagne, 1922-1924 : prix doublés toutes les 48 heures.");
W("Stagflation", "stagflation", "Le chômage et les prix montent en même temps, alors qu’ils vont d’habitude en sens inverse.", "i3");
W("Pouvoir d’achat", "pouvoir d’achat", "La quantité de choses qu’on peut acheter avec son revenu.", "m1", "Si ton revenu monte de 2 % et les prix de 4 %, ton pouvoir d’achat baisse.");
W("Exogène", "exogènes?", "Qui vient du dehors : le modèle le prend tel quel, sans l’expliquer.", "m3", "La quantité de monnaie fixée par la banque centrale, une guerre, un virus.");
W("Endogène", "endogènes?", "Qui vient de l’intérieur du système, produit par son propre fonctionnement.", "i3");
W("Autonome (dépense)", "autonomes?", "Qui ne dépend pas du revenu : on la fait de toute façon.", "m2", "Se nourrir, même quand on ne gagne rien.");
W("Toutes choses égales par ailleurs", "toutes choses égales par ailleurs", "On change une seule chose à la fois et on garde tout le reste fixe, pour voir son effet.", "m4");
W("Conjoncture", "conjoncture", "L’état de l’économie en ce moment : production, prix, emploi.", "i5");

/* ---------- offre, demande, emploi ---------- */
W("Demande globale", "demande globale", "Tout ce que ménages, entreprises, État et étrangers veulent acheter au pays.", "m1");
W("Demande intérieure", "demande intérieure", "Ce que veulent acheter les gens d’ici : C + I + G, sans l’étranger.", "m2");
W("Demande effective", "demande effective", "Ce que les entreprises pensent vendre. Elles produisent et embauchent d’après cette prévision.", "m1", "Une boulangerie qui prévoit 300 clients cuit 300 pains.");
W("Loi de Say, loi des débouchés", "loi de Say|loi des débouchés", "L’idée classique qu’on vend toujours ce qu’on produit, car produire distribue de quoi acheter.", "m1");
W("Plein emploi", "plein[- ]emploi", "Tous ceux qui veulent travailler au salaire du marché ont un travail.", "m2");
W("Sous-emploi", "sous-emploi", "Il reste des machines à l’arrêt et des gens prêts à travailler : on pourrait produire plus.", "m2");
W("Chômage involontaire", "chômage involontaire", "On accepterait le salaire proposé, mais il n’y a pas de poste, faute de clients pour les entreprises.", "m1");
W("Rigidité (des prix, des salaires)", "rigidités?|rigides", "Un prix ou un salaire qui ne bouge pas tout de suite quand la situation change.", "m1", "Un salaire écrit dans un contrat ne baisse pas du jour au lendemain.");
W("Neutralité de la monnaie", "neutralité de la monnaie", "Plus de monnaie fait monter les prix, sans rien changer à la production.", "m1");
W("Anticipations rationnelles", "anticipations rationnelles", "Les gens utilisent toutes les informations pour prévoir, et ne se trompent pas toujours dans le même sens.", "m1");
W("Concurrence imparfaite", "concurrence imparfaite", "Les entreprises ont assez de pouvoir pour choisir leurs prix, au lieu de les subir.", "m1");
W("Monopole", "monopoles?", "Un seul vendeur : il peut fixer un prix élevé, le client n’a pas le choix.", "i6");
W("Débouchés", "débouchés", "Des clients pour ce qu’on produit.", "i2");

/* ---------- circuit et multiplicateur ---------- */
W("Épargne", "épargne", "La part du revenu qu’on ne dépense pas.", "m2");
W("Investissement (des entreprises)", "investissements?", "Achat, par une entreprise, d’un bien qui servira à produire pendant plus d’un an.", "m2", "Une machine, un bâtiment. Pas une action en Bourse.");
W("Autofinancement", "autofinancement|autofinancée", "Payer un projet avec ses propres bénéfices, sans emprunter.", "i4");
W("Transferts", "transferts", "Argent versé par l’État sans rien demander en échange.", "m2", "Allocations chômage, aides au logement.");
W("Revenu disponible", "revenu disponible", "Ce qu’il reste après avoir payé ses impôts et reçu ses aides.", "m2");
W("Propension marginale à consommer", "propension marginale à consommer", "Sur 1 € de plus gagné, la part qu’on dépense.", "m2", "c = 0,8 : on dépense 80 centimes, on en garde 20.");
W("Propension marginale à épargner", "propension marginale à épargner", "Sur 1 € de plus gagné, la part qu’on met de côté : s = 1 − c.", "m2");
W("Propension marginale à importer", "propension marginale à importer", "Sur 1 € de plus gagné, la part qui part en produits étrangers.", "m2");
W("Multiplicateur", "multiplicateurs?", "Le nombre par lequel une dépense en plus est multipliée quand on regarde le revenu final.", "m2", "k = 5 : 1 € dépensé en plus donne 5 € de revenu.");
W("Fuite", "fuites?", "La part d’un revenu qui ne revient pas en achats dans le pays : épargne, impôts, importations.", "m2");
W("Balance commerciale", "balance commerciale", "Ce que le pays vend à l’étranger, moins ce qu’il lui achète.", "m2");
W("Balance des paiements", "balance des paiements", "Le compte de tout l’argent qui entre dans le pays et qui en sort.", "i5");
W("Solde", "soldes?", "Ce qui reste quand on retire les sorties des entrées. Négatif, c’est un déficit.", "m2");
W("Taux marginal d’imposition", "taux marginal d’imposition", "Sur 1 € de plus gagné, la part prise par l’impôt.", "m2");

/* ---------- monnaie et banque ---------- */
W("Banque centrale", "banques? centrales?", "La banque des banques : elle émet les billets et fixe les taux à court terme.", "m3", "La BCE pour l’euro, la FED pour le dollar.");
W("Masse monétaire", "masse monétaire", "La quantité totale de monnaie qui circule : billets, pièces et comptes courants.", "m3");
W("Liquidités", "liquidités?", "De l’argent disponible tout de suite.", "m3");
W("Monnaie fiduciaire", "monnaie fiduciaire", "Les billets et les pièces : leur valeur tient à la confiance qu’on leur fait.", "i4");
W("Monnaie scripturale", "monnaie scripturale", "La monnaie écrite sur les comptes en banque : elle n’existe que par une ligne de compte.", "i4");
W("Papier-monnaie", "papier-monnaie", "Des billets utilisés à la place de l’or et de l’argent.", "i4");
W("De gré à gré", "gré à gré", "Deux parties se mettent d’accord directement, sans passer par une Bourse.", "m3");
W("Taux directeur", "taux directeurs?", "Un taux fixé par la banque centrale, qui commande les autres taux à court terme.", "m3");
W("Taux au jour le jour", "taux au jour le jour", "Le prix d’un prêt d’une seule journée entre banques.", "m3");
W("Refinancement", "refinancement|refinance", "Une banque emprunte à la banque centrale pour avoir de quoi prêter à ses propres clients.", "m3");
W("Prise en pension", "prise en pension", "Vendre un titre en promettant de le racheter peu après : en pratique, un prêt garanti par ce titre.", "m3");
W("Open market", "open market", "La banque centrale achète ou prend en gage des titres sur le marché, ce qui met de la monnaie en circulation.", "m3");
W("Forward guidance", "forward guidance", "La banque centrale annonce à l’avance ce qu’elle fera de ses taux, pour rassurer tout le monde.", "m3");
W("Quantitative easing", "quantitative easing", "La banque centrale achète massivement des titres pour faire baisser les taux longs.", "m3");
W("Réserves de change", "réserves de change", "Le stock d’or et de monnaies étrangères gardé par la banque centrale.", "m3");
W("Prêteur en dernier ressort", "prêteur en dernier ressort", "Celui qui prête quand plus personne ne veut le faire : la banque centrale.", "i4");
W("Encaisses réelles", "encaisses réelles", "La monnaie que les gens gardent, corrigée des prix : ce qu’elle permet vraiment d’acheter.", "m3");
W("Spéculation", "spéculation|spéculer", "Acheter ou attendre en pariant sur un changement de prix, pas pour utiliser ce qu’on achète.", "m3");
W("Trappe à liquidités", "trappe à liquidités", "Le taux est déjà au plus bas : la monnaie en plus dort, elle ne relance plus rien.", "m3");
W("Point de base", "points? de base", "Un centième de pour cent. 100 points de base font 1 %.", "m3", "160 points de base = 1,6 %.");
W("Taux d’escompte", "taux d’escompte", "L’ancien nom du taux auquel la banque centrale prête aux banques.", "i3");

/* ---------- titres et marchés ---------- */
W("Titre", "titres", "Un papier (aujourd’hui une ligne informatique) qui donne un droit sur de l’argent : action ou obligation.", "m3");
W("Action", "actions|une action", "Une part d’entreprise. On devient un peu propriétaire et on touche une partie des bénéfices.", "i4");
W("Obligation", "obligations?", "Un morceau de dette : on prête à un État ou à une entreprise, qui verse un intérêt puis rembourse.", "m3");
W("Dividende", "dividendes?", "La part des bénéfices versée aux propriétaires d’actions.", "m2");
W("Coupon", "coupons?", "L’intérêt versé chaque année au propriétaire d’une obligation.", "m2");
W("Rendement", "rendements?", "Ce que rapporte un placement, en pourcentage de ce qu’il a coûté.", "m3");
W("Prime de risque", "primes? de risque", "Le supplément d’intérêt exigé quand on a peur de ne pas être remboursé.", "m3");
W("Spread", "spread", "L’écart entre deux taux, souvent entre deux pays.", "m3", "La France emprunte à 5 %, l’Allemagne à 3,4 % : 1,6 point d’écart.");
W("OAT et Bund", "OAT|Bund", "Les obligations d’État : OAT pour la France, Bund pour l’Allemagne.", "m3");
W("Krach", "krachs?", "Chute brutale des prix sur un marché, parce que tout le monde vend en même temps.", "i3");
W("Bulle spéculative", "bulles? spéculatives?|bulle immobilière", "Des prix qui montent loin au-dessus de la vraie valeur, seulement parce que chacun pense revendre plus cher.", "i3");
W("Risque systémique", "systémique", "Le risque qu’une seule faillite fasse tomber tout le système, comme des dominos.", "i4");
W("Solvable", "solvables?", "Capable de rembourser ses dettes.", "i3");
W("Subprime", "subprimes?", "Prêt immobilier accordé à un emprunteur fragile, à un taux qui grimpe après quelques années.", "i3");
W("Marché monétaire", "marché monétaire", "Là où l’on prête et emprunte pour moins d’un an.", "i4");
W("Marché obligataire", "marché obligataire", "Là où s’échangent les dettes de plus d’un an.", "i4");
W("Forex", "Forex", "Le marché mondial des monnaies : on y échange des euros contre des dollars.", "i4");
W("Intermédiaire financier", "intermédiaires? financiers?", "Quelqu’un qui se place entre celui qui a l’argent et celui qui en a besoin, comme une banque.", "i4");
W("Fonds propres", "fonds propres", "L’argent qui appartient à l’entreprise et qu’elle n’a pas à rembourser.", "i4");
W("Endettement", "endettement|endettées", "Le fait de devoir de l’argent.", "i4");
W("Désintermédiation", "désintermédiation", "On se passe des banques : les entreprises vont chercher l’argent directement sur les marchés.", "i4");
W("Décloisonnement", "décloisonnement", "On enlève les murs entre des métiers ou des marchés séparés.", "i4");
W("Déréglementation", "déréglementation", "On allège les règles.", "i4");
W("Capitalisation boursière", "capitalisation", "La valeur totale d’une entreprise en Bourse : prix d’une action × nombre d’actions.", "i4");
W("Chambre de compensation", "chambre de compensation", "Un organisme qui se place entre acheteur et vendeur et garantit que chacun reçoit son dû.", "i4");
W("Compensation", "compensent|compensation internationale", "On additionne ce que chacun doit à l’autre et on ne règle que la différence.", "m3");
W("Crédibilité", "crédibilité|crédibles?", "Le fait que les gens croient ce que la banque centrale annonce.", "m3");

/* ---------- IS-LM et politiques ---------- */
W("Effet d’éviction", "effet d’éviction|éviction", "L’État emprunte et dépense, le taux monte, et des entreprises renoncent à investir : le public prend la place du privé.", "m4");
W("Policy mix", "policy mix", "Le dosage entre le budget de l’État et la politique de la banque centrale.", "m4");
W("Politique budgétaire", "politiques? budgétaires?|relance budgétaire", "Agir avec les dépenses et les recettes de l’État.", "i5");
W("Politique monétaire", "politiques? monétaires?|relance monétaire", "Agir avec la monnaie et les taux, par la banque centrale.", "m3");
W("Politique de relance", "politiques? de relance", "Soutenir la demande : dépenser plus, baisser les taux ou les impôts.", "i5");
W("Rigueur", "rigueur", "Freiner la demande : dépenser moins, monter les taux ou les impôts.", "i5");
W("Contre-cyclique", "contre-cyclique", "Qui va contre le mouvement : freiner quand ça s’emballe, pousser quand ça cale.", "i5");
W("Surchauffe", "surchauffe", "L’économie tourne trop vite : on manque de bras et de machines, les prix montent.", "i5");
W("Politique structurelle", "politiques? structurelles?", "Changer en profondeur et sur la durée la façon dont le pays produit.", "i5");
W("Politique conjoncturelle", "politiques? conjoncturelles?", "Agir vite sur l’état du moment : croissance, prix, emploi.", "i5");
W("Malthusien", "malthusien(?:ne)?s?", "Ici : qui restreint, en baissant les salaires et les dépenses.", "i5");
W("Régalien", "régaliennes?", "Qui relève du cœur de l’État : armée, police, justice.", "i5");
W("État-gendarme", "État-gendarme", "Un État réduit au minimum, qui assure seulement la sécurité et la justice.", "i5");
W("État-providence", "État-providence", "Un État qui intervient dans l’économie et protège chacun contre la maladie, le chômage, la vieillesse.", "i5");
W("Compétitivité", "compétitivité|compétitifs?|compétitives", "La capacité à vendre face aux concurrents, par le prix ou par la qualité.", "i5");
W("Nationalisation", "nationalisations?|nationalisée?s?", "L’État devient propriétaire d’une entreprise privée.", "i4");
W("Privatisation", "privatisations?", "L’État vend au privé une entreprise qu’il possédait.", "i5");
W("Mercantilisme", "mercantilisme|mercantiliste", "L’idée qu’un pays s’enrichit en accumulant or et excédents, au détriment des autres.", "i5");
W("Libéralisme", "libéralisme", "L’idée que l’économie marche mieux quand on laisse les gens libres d’échanger et que l’État reste discret.", "i5");
W("Protectionnisme", "protectionnisme|protectionniste", "Protéger ses entreprises en freinant les produits étrangers.", "i6");
W("Dirigisme", "dirigisme", "L’État décide lui-même de ce que l’économie doit faire.", "i2");

/* ---------- croissance, production ---------- */
W("Facteurs de production", "facteurs de production", "Ce qu’il faut pour produire : du travail et du capital.", "i2");
W("Capital (facteur)", "capital", "Les machines, les bâtiments, les outils qui servent à produire.", "i2");
W("Productivité", "productivité", "Ce que produit un ouvrier ou une machine en un temps donné.", "i2", "20 chaises par jour et par ouvrier au lieu de 10 : la productivité a doublé.");
W("Progrès technique", "progrès technique", "Tout ce qui permet de produire plus avec les mêmes moyens.", "i1");
W("Récession", "récessions?", "L’activité recule pendant plusieurs mois.", "i1");
W("Expansion", "expansion(?! de la)(?! mon)", "L’activité augmente, sur une courte période.", "i1");
W("Grappe d’innovations", "grappes? d’innovations", "Des inventions qui arrivent ensemble et se renforcent.", "i1");
W("Surproduction", "surproduction", "On a produit plus que ce que les gens peuvent ou veulent acheter.", "i3");
W("Rationnement", "rationnement", "Chacun n’a droit qu’à une quantité limitée.", "i2");
W("Convertibilité", "convertibilité|convertible", "Le droit d’échanger un billet contre un poids d’or fixé.", "i7");
W("Parcellisation", "parcellisation", "Découper le travail en gestes tout petits et répétés.", "i2");
W("Polyvalent", "polyvalents?", "Capable de faire plusieurs tâches différentes.", "i2");
W("Choc symétrique", "choc symétrique", "Un choc qui touche tous les pays de la même façon.", "i3");

/* ---------- échanges ---------- */
W("Libre-échange", "libre-échange", "Laisser les marchandises passer les frontières sans taxe ni limite.", "i6");
W("Avantage comparatif", "avantages? comparatifs?", "Ce qu’un pays fait le mieux, ou le moins mal, par rapport à ses autres productions.", "i6", "Un chirurgien qui tape plus vite que son secrétaire a quand même intérêt à opérer.");
W("Avantage absolu", "avantages? absolus?", "Produire quelque chose moins cher que tous les autres.", "i6");
W("Dotation en facteurs", "dotations? en facteurs", "Ce qu’un pays a au départ : beaucoup de bras, beaucoup de machines, des terres.", "i6");
W("Intensif en travail, en capital", "intensifs? en travail|intensifs? en capital|intensifs?", "Dont la fabrication demande surtout du travail, ou surtout des machines.", "i6", "Les vêtements : intensifs en travail. Les avions : intensifs en capital.");
W("Quota", "quotas?", "Une quantité maximale autorisée.", "i6", "Pas plus de 10 000 voitures importées par an.");
W("Droits de douane", "droits de douane", "Une taxe sur les produits qui entrent dans le pays.", "i6");
W("Multilatéral", "multilatéralisme|multilatéral", "Négocié entre beaucoup de pays à la fois, pas à deux.", "i6");
W("Économies d’échelle", "économies d’échelle", "Plus on produit, moins chaque unité coûte, car les frais fixes se partagent.", "i6");
W("Branche", "intra-branche|inter-branche", "Toutes les entreprises qui fabriquent le même type de produit, comme l’automobile.", "i6");
W("Filiale", "filiales?", "Une entreprise contrôlée par une autre, la maison-mère.", "i6");
W("IDE", "IDE", "Investissement direct à l’étranger : créer ou acheter une entreprise dans un autre pays pour y produire.", "i6");
W("Union douanière", "union douanière", "Des pays sans droits de douane entre eux, et avec le même tarif envers tous les autres.", "i6");

/* ---------- monnaies du monde ---------- */
W("SMI, système monétaire international", "SMI", "Les règles qui fixent la valeur des monnaies entre elles.", "i7");
W("Devise", "devises?", "La monnaie d’un autre pays.", "i7");
W("Taux de change", "taux de change", "Le prix d’une monnaie dans une autre.", "i7", "1 € = 1,10 $.");
W("Changes fixes", "changes fixes|taux fixes", "La valeur des monnaies est décidée à l’avance et défendue par les banques centrales.", "i7");
W("Changes flottants", "changes flottants", "La valeur des monnaies change chaque jour selon l’offre et la demande.", "i7");
W("Étalon-or", "étalon-or", "Chaque monnaie vaut un poids d’or fixe, et on peut l’échanger contre cet or.", "i7");
W("Gold Exchange Standard", "Gold Exchange Standard|étalon de change-or", "L’or reste la base, mais les pays gardent aussi des devises solides, comme la livre ou le dollar.", "i7");
W("Parité", "parités?", "La valeur officielle d’une monnaie dans une autre ou en or.", "i7");
W("Cours pivot", "cours pivot", "La valeur centrale autour de laquelle une monnaie a le droit de bouger un peu.", "i7");
W("Dévaluation", "dévaluations?", "L’État décide de baisser la valeur officielle de sa monnaie.", "i7");
W("Dépréciation", "dépréciation|se déprécie", "Une monnaie perd de la valeur toute seule, sur le marché.", "i7");
W("Démonétisation de l’or", "démonétisation", "L’or n’est plus une monnaie : il redevient une marchandise.", "i7");
W("Clearing Union", "Clearing Union", "L’idée de Keynes : une caisse mondiale où les pays règlent leurs comptes entre eux.", "i7");
W("Bancor", "bancor", "La monnaie internationale imaginée par Keynes en 1944. Elle n’a jamais existé.", "i7");
W("Eurodollars", "eurodollars", "Des dollars déposés dans des banques hors des États-Unis. Rien à voir avec l’euro.", "i7");
W("ECU", "ECU", "Un panier de monnaies européennes qui servait de repère avant l’euro.", "i7");
W("Volatilité", "volatilité", "Des prix qui montent et descendent sans arrêt.", "i7");
W("Risque de change", "risque de change", "Le risque que la monnaie étrangère ait changé de valeur au moment de payer.", "i7", "Tu vends 100 $ de marchandise ; quand on te paie, 100 $ ne valent plus que 85 €.");
W("Coûts de transaction", "coûts de transaction", "Les frais à payer pour faire un échange, comme la commission du bureau de change.", "i7");
W("Variable d’ajustement", "variable d’ajustement", "Ce qu’on laisse bouger pour absorber un choc.", "i7");
W("Balkanisation", "balkanisation", "Le découpage d’un ensemble en morceaux qui se ferment les uns aux autres.", "i7");
W("Monométallisme", "monométallisme", "Un seul métal, l’or, sert de monnaie.", "i7");
W("Leadership", "leadership", "La position du pays que tous les autres suivent.", "i7");
W("Attaque spéculative", "attaques? spéculatives?", "Beaucoup d’investisseurs vendent une monnaie en même temps, en pariant qu’elle va baisser.", "i7");
