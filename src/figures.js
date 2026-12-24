/* ============ ÉcoFlash — schémas (SVG dessinés à la main, largeur 360 = un écran de téléphone) ============ */
const g_e = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const g_t = (x, y, s, cls = "", anchor = "middle") => '<text x="' + x + '" y="' + y + '" class="' + cls + '" text-anchor="' + anchor + '">' + g_e(s) + "</text>";
/* boîte : lignes centrées, la première en gras, les suivantes en petit */
function g_box(x, y, w, h, lines, cls = "") {
  const lh = 13; const y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + 4;
  return '<rect class="bx ' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9"/>' +
    lines.map((l, i) => g_t(x + w / 2, y0 + i * lh, l, i ? "s" : "b")).join("");
}
/* flèche le long d'une ligne brisée */
function g_a(pts, cls = "") {
  const n = pts.length; const [x1, y1] = pts[n - 2], [x2, y2] = pts[n - 1];
  const d = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / d, uy = (y2 - y1) / d;
  const bx = x2 - ux * 7, by = y2 - uy * 7;
  const head = [[x2, y2], [bx - uy * 4, by + ux * 4], [bx + uy * 4, by - ux * 4]].map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");
  return '<polyline class="ln ' + cls + '" points="' + pts.slice(0, n - 1).concat([[bx.toFixed(1), by.toFixed(1)]]).map((p) => p.join(",")).join(" ") + '"/><polygon class="hd ' + cls + '" points="' + head + '"/>';
}
const g_l = (x1, y1, x2, y2, cls = "") => '<line class="ln ' + cls + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
const g_p = (d, cls = "") => '<path class="ln ' + cls + '" d="' + d + '"/>';
const g_dot = (x, y, cls = "") => '<circle class="dot ' + cls + '" cx="' + x + '" cy="' + y + '" r="4"/>';
/* chaîne verticale de boîtes reliées : [[titre, détail?, classe?], …] */
function g_chain(steps, y = 4, x = 40, w = 280) {
  let out = "", cy = y;
  steps.forEach((s, i) => {
    const h = s[1] ? 40 : 30;
    out += g_box(x, cy, w, h, s[1] ? [s[0], s[1]] : [s[0]], s[2] || "");
    cy += h;
    if (i < steps.length - 1) { out += g_a([[x + w / 2, cy], [x + w / 2, cy + 17]]); cy += 17; }
  });
  return { out, h: cy + 6 };
}
/* axes d'un graphique */
const g_axes = (x0, y0, x1, y1, xl, yl) => g_a([[x0, y1], [x0, y0]], "ax") + g_a([[x0, y1], [x1, y1]], "ax") + g_t(x0 - 4, y0 - 6, yl, "b", "start") + g_t(x1, y1 + 15, xl, "b", "end");

const FIGS = [];
const g_fig = (id, th, after, title, cap, draw) => FIGS.push({ id, th, after, title, cap, draw });

/* ---------- MACRO 1 ---------- */
g_fig("say", "m1", "débat doctrinal", "Say ou Keynes : qui commande ?", "La flèche part de l’offre chez les classiques, de la demande chez Keynes.", () => {
  let o = g_t(90, 14, "Classiques (Say)", "h") + g_t(270, 14, "Keynes", "h a");
  const L = g_chain([["Offre", "on produit"], ["Revenus", "distribués"], ["Demande", "= tout est vendu"]], 26, 14, 152);
  const R = g_chain([["Demande anticipée", "par les entreprises", "a"], ["Production"], ["Emploi", "parfois trop peu", "r"]], 26, 194, 152);
  return { h: Math.max(L.h, R.h), body: o + L.out + R.out };
});

g_fig("pib3", "m1", "PIB et ses trois approches", "Un seul PIB, trois façons de le compter", "Ce qui est produit est distribué en revenus, puis dépensé : les trois calculs tombent sur le même total.", () => ({
  h: 232,
  body: g_box(105, 8, 150, 46, ["Production", "ΣVA + TVA + douane"], "a") + g_box(208, 150, 144, 46, ["Revenus", "W + Π + T + (X − M)"], "g") + g_box(8, 150, 144, 46, ["Dépenses", "C + I + G + (X − M)"], "v") +
    '<circle class="bx" cx="180" cy="112" r="30"/>' + g_t(180, 117, "PIB", "h") +
    g_a([[255, 40], [306, 70], [306, 146]]) + g_t(312, 100, "distribuée", "s", "start").replace('x="312"', 'x="300"').replace('text-anchor="start"', 'text-anchor="end"') +
    g_a([[208, 182], [156, 182]]) + g_t(180, 176, "dépensés", "s") +
    g_a([[54, 146], [54, 70], [105, 40]]) + g_t(60, 100, "achètent", "s", "start") +
    g_l(180, 54, 180, 82, "dash") + g_l(206, 128, 236, 150, "dash") + g_l(154, 128, 124, 150, "dash") + g_t(180, 222, "Production = Revenus = Dépenses", "b")
}));

g_fig("circuit", "m2", "Le circuit économique", "Le circuit : où va l’argent", "Chaque flèche est un flux d’argent. Le travail et les biens circulent en sens inverse.", () => ({
  h: 330,
  body: g_box(8, 136, 100, 54, ["Ménages", "Y = revenu"], "a") + g_box(252, 136, 100, 54, ["Entreprises", "produisent"], "a") +
    g_box(118, 8, 124, 40, ["État", "G, T, transferts F"], "g") + g_box(118, 278, 124, 44, ["Marché financier", "l’épargne S finance I"], "v") +
    /* ménages <-> entreprises */
    g_a([[108, 150], [252, 150]], "b") + g_t(180, 143, "consommation C", "s") +
    g_a([[252, 178], [108, 178]], "b") + g_t(180, 192, "salaires, dividendes", "s") +
    /* État */
    g_a([[24, 136], [24, 20], [118, 20]], "y") + g_t(30, 66, "impôts T", "s", "start") +
    g_a([[118, 38], [88, 38], [88, 136]], "y") + g_t(94, 100, "transferts F", "s", "start") +
    g_a([[242, 28], [316, 28], [316, 136]], "y") + g_t(310, 66, "dépenses G", "s", "end") +
    /* épargne / investissement */
    g_a([[58, 190], [58, 300], [118, 300]], "g") + g_t(64, 250, "épargne S", "s", "start") +
    g_a([[242, 300], [302, 300], [302, 190]], "g") + g_t(296, 250, "investissement I", "s", "end") +
    g_t(180, 222, "Reste du monde :", "b") + g_t(180, 238, "X entre, M sort", "s")
}));

g_fig("soldes", "m2", "emplois-ressources", "Déficits jumeaux, en chaîne", "Exemple : l’État est en déficit et l’épargne privée ne couvre pas l’investissement.", () => {
  const c = g_chain([["Déficit public", "T − G − TR < 0", "r"], ["Épargne privée trop faible", "S − I < 0 (ou nul)", "r"], ["Il faut emprunter à l’étranger"], ["Déficit commercial", "X − M < 0", "r"]]);
  return { h: c.h, body: c.out };
});

g_fig("croix45", "m2", "équilibre sur le marché des biens", "La croix à 45° et le multiplicateur", "Exemple avec c = 0,5 : la demande monte de ΔA, le revenu monte de deux fois plus (k = 2).", () => {
  const X0 = 56, Y0 = 280, X = (v) => X0 + v, Yp = (v) => Y0 - v;
  return { h: 320,
    body: g_axes(X0, 18, 330, Y0, "Revenu Y", "Demande Z") +
      g_l(X(0), Yp(0), X(248), Yp(248), "dash") + g_t(X(244), Yp(250), "Y = Z (45°)", "s", "end") +
      g_l(X(0), Yp(60), X(250), Yp(185), "b") + g_t(X(254), Yp(183), "Z", "b a", "start") +
      g_l(X(0), Yp(100), X(250), Yp(225), "y") + g_t(X(254), Yp(225), "Z’", "b g", "start") +
      g_l(X(120), Yp(120), X(120), Y0, "dash") + g_l(X(200), Yp(200), X(200), Y0, "dash") + g_dot(X(120), Yp(120)) + g_dot(X(200), Yp(200)) +
      g_a([[X(60), Yp(90)], [X(60), Yp(130)]], "y") + g_t(X(54), Yp(92), "ΔA = 40", "b g", "end") +
      g_a([[X(120), Y0 - 8], [X(200), Y0 - 8]], "g") + g_t(X(160), Y0 - 14, "ΔY = 80", "b v") +
      g_t(X(120), Y0 + 15, "Y*", "s") + g_t(X(200), Y0 + 15, "Y*’", "s") };
});

g_fig("tours", "m2", "multiplicateur d’investissement", "Le multiplicateur, tour par tour", "c = 0,8 : chaque tour vaut 80 % du précédent. Le reste (épargne) sort du circuit.", () => {
  const v = [1000, 800, 640, 512, 410]; let o = "";
  v.forEach((n, i) => {
    const h = n * 0.13, x = 14 + i * 60;
    o += '<rect class="col ' + (i ? "" : "g") + '" x="' + x + '" y="' + (160 - h) + '" width="46" height="' + h + '" rx="6"/>' + g_t(x + 23, 152 - h, String(n), "b") + g_t(x + 23, 176, i ? "tour " + (i + 1) : "ΔI", "s");
    if (i) o += g_t(x - 7, 192, "× 0,8", "s a");
  });
  o += g_t(332, 140, "…", "h");
  return { h: 232, body: o + g_box(30, 202, 300, 28, ["Somme de tous les tours : 5 000 = 5 × 1 000"], "v") };
});

g_fig("fuites", "m2", "Économie ouverte", "Où part 1 € de revenu en plus ?", "Seule la part qui revient en demande nationale relance un nouveau tour. Plus les fuites sont grosses, plus k est petit.", () => ({
  h: 214,
  body: g_box(120, 8, 120, 34, ["+ 1 € de revenu"], "a") +
    g_a([[150, 42], [62, 90]]) + g_a([[170, 42], [150, 90]]) + g_a([[190, 42], [232, 90]]) + g_a([[212, 42], [312, 90]]) +
    g_box(12, 92, 76, 44, ["Épargne", "fuite"], "r") + g_box(96, 92, 76, 44, ["Impôts", "fuite"], "r") + g_box(180, 92, 80, 44, ["Imports", "fuite"], "r") + g_box(268, 92, 84, 44, ["Achats ici", "reste"], "v") +
    g_a([[310, 136], [310, 184], [216, 184]], "g") + g_box(64, 166, 150, 36, ["nouveau revenu"], "v") +
    g_a([[64, 184], [4, 184], [4, 25], [120, 25]], "dash")
}));

g_fig("sebc", "m3", "BCE, SEBC", "Qui est dans quoi ?", "La BCE est dans les deux ensembles. L’Eurosystème est la partie « euro » du SEBC.", () => ({
  h: 196,
  body: '<rect class="bx" x="8" y="6" width="344" height="184" rx="16"/>' + g_t(180, 26, "SEBC : BCE + les 27 banques centrales de l’UE", "b") +
    '<rect class="bx a" x="22" y="40" width="196" height="138" rx="14"/>' + g_t(120, 60, "Eurosystème", "h a") + g_box(70, 72, 100, 34, ["BCE"], "a") + g_box(40, 116, 160, 46, ["BCN zone euro", "21 pays"]) +
    g_box(232, 92, 106, 70, ["6 BCN", "hors zone euro", "(Suède…)"])
}));

g_fig("couloir", "m3", "offre de monnaie centrale", "Le couloir des taux", "Une banque ne paie pas plus que la facilité de prêt et n’accepte pas moins que la facilité de dépôt.", () => ({
  h: 222,
  body: '<rect class="zone" x="20" y="48" width="320" height="124"/>' +
    g_l(20, 48, 340, 48, "r") + g_t(24, 40, "Facilité de prêt : PLAFOND", "b r", "start") +
    g_l(20, 110, 340, 110, "dash") + g_t(336, 102, "taux de refinancement", "b a", "end") +
    g_l(20, 172, 340, 172, "g") + g_t(24, 192, "Facilité de dépôt : PLANCHER", "b v", "start") +
    g_p("M22 146 C60 118 92 160 130 138 S200 116 232 142 S300 156 338 130", "b") + g_t(24, 164, "taux au jour le jour (€STER)", "s", "start") +
    g_t(180, 214, "Le taux du marché reste coincé entre les deux", "s")
}));

g_fig("monnaie", "m3", "équilibre du marché monétaire", "Le marché de la monnaie", "Plus de monnaie fait baisser le taux, jusqu’au palier : dans la trappe, i ne descend plus.", () => ({
  h: 262,
  body: g_axes(46, 20, 342, 226, "Quantité de monnaie M", "Taux i") +
    g_p("M62 34 C84 130 134 178 214 196 L336 198", "b") + g_t(300, 188, "Md/P = L(Y, i)", "b a") +
    g_l(108, 30, 108, 226, "y") + g_t(108, 242, "Ms", "b g") + g_l(178, 30, 178, 226, "y dash") + g_t(178, 242, "Ms’", "b g") +
    g_dot(108, 136) + g_dot(178, 185) + g_l(46, 136, 108, 136, "dash") + g_l(46, 185, 178, 185, "dash") + g_t(40, 140, "i₁", "b", "end") + g_t(40, 189, "i₂", "b", "end") +
    g_a([[112, 56], [172, 56]], "y") + g_t(142, 48, "BC ↑", "b g") +
    g_t(270, 216, "trappe à liquidités", "b r")
}));

g_fig("krach", "m3", "taux longs et krach", "Krach obligataire : la chaîne", "Le prix d’une obligation et son taux évoluent toujours en sens inverse.", () => {
  const c = g_chain([["Doute sur le budget de l’État"], ["Vente massive d’obligations"], ["Prix des obligations ↓", "", "r"], ["Taux longs ↑", "OAT 10 ans > 5 %", "r"], ["L’État et les crédits coûtent plus cher"], ["Les banques qui en détiennent perdent", "boucle infernale", "r"]]);
  return { h: c.h, body: c.out };
});

g_fig("is", "m4", "Construire IS", "IS : pourquoi elle descend", "Un taux plus haut freine l’investissement, donc la demande, donc le revenu.", () => ({
  h: 288,
  body: g_box(8, 6, 70, 32, ["i ↑"], "r") + g_a([[78, 22], [100, 22]]) + g_box(100, 6, 70, 32, ["I ↓"]) + g_a([[170, 22], [192, 22]]) + g_box(192, 6, 70, 32, ["Z ↓"]) + g_a([[262, 22], [284, 22]]) + g_box(284, 6, 68, 32, ["Y ↓"], "r") +
    g_axes(46, 66, 342, 254, "Revenu Y", "Taux i") +
    g_l(72, 84, 280, 236, "b") + g_t(288, 240, "IS", "h a", "start") +
    g_l(124, 84, 332, 236, "b dash") + g_t(340, 243, "IS’", "b a") +
    g_a([[190, 170], [236, 170]], "y") + g_t(246, 158, "G, I₀, C₀ ↑", "b g", "start") +
    g_t(180, 284, "i change : on glisse SUR la courbe", "s")
}));

g_fig("lm", "m4", "Construire LM", "LM : pourquoi elle monte", "Plus de revenu demande plus de monnaie ; à offre fixe, le taux doit monter.", () => ({
  h: 288,
  body: g_box(8, 6, 70, 32, ["Y ↑"], "a") + g_a([[78, 22], [100, 22]]) + g_box(100, 6, 70, 32, ["Mt ↑"]) + g_a([[170, 22], [192, 22]]) + g_box(192, 6, 70, 32, ["Ms ↓"]) + g_a([[262, 22], [284, 22]]) + g_box(284, 6, 68, 32, ["i ↑"], "a") +
    g_t(135, 52, "transaction", "s") + g_t(227, 52, "spéculation", "s") +
    g_axes(46, 70, 342, 254, "Revenu Y", "Taux i") +
    g_l(70, 238, 268, 90, "y") + g_t(272, 88, "LM", "h g", "start") +
    g_l(132, 238, 330, 90, "y dash") + g_t(334, 108, "LM’", "b g") +
    g_a([[178, 180], [226, 180]], "g") + g_t(234, 196, "M⁰ ↑", "b v", "start") +
    g_t(180, 284, "Offre de monnaie M⁰ fixée par la banque centrale", "s")
}));

g_fig("politiques", "m4", "Équilibre et politiques", "Budget ou monnaie : qu’est-ce qui bouge ?", "Les deux font monter Y. La différence est sur le taux : il monte avec le budget, il baisse avec la monnaie.", () => {
  const panel = (dx, title, cls, move, iTxt) => g_t(dx + 86, 16, title, "h") +
    g_a([[dx + 22, 176], [dx + 22, 30]], "ax") + g_a([[dx + 22, 176], [dx + 166, 176]], "ax") + g_t(dx + 16, 38, "i", "b", "end") + g_t(dx + 166, 190, "Y", "b", "end") + move +
    g_box(dx + 22, 200, 144, 40, ["Y ↑", iTxt], cls);
  const budget = g_l(36, 66, 124, 160, "b") + g_l(66, 52, 160, 152, "b dash") + g_l(36, 160, 156, 54, "y") + g_dot(83, 118) + g_dot(106, 98) + g_a([[88, 114], [102, 102]], "g") +
    g_t(130, 162, "IS", "b a") + g_t(166, 148, "IS’", "b a") + g_t(164, 58, "LM", "b g", "end").replace('x="164"', 'x="174"');
  const money = g_l(218, 56, 334, 160, "b") + g_l(212, 148, 302, 50, "y") + g_l(244, 168, 342, 62, "y dash") + g_dot(256, 90) + g_dot(290, 121) + g_a([[262, 95], [284, 115]], "g") +
    g_t(344, 162, "IS", "b a") + g_t(304, 46, "LM", "b g") + g_t(346, 58, "LM’", "b g", "end").replace('x="346"', 'x="356"');
  return { h: 248, body: panel(0, "Budgétaire", "r", budget, "i ↑ (éviction)") + panel(184, "Monétaire", "v", money, "i ↓") };
});

/* ---------- INTRO ÉCO ---------- */
g_fig("cycle", "i1", "Le cycle économique", "Les 4 moments d’un cycle", "Un cycle n’est « prospère » que lorsqu’il dépasse le pic précédent. La tendance de fond, elle, est la croissance.", () => ({
  h: 250,
  body: g_axes(34, 20, 344, 214, "temps", "PIB") +
    g_l(40, 186, 336, 74, "dash") + g_t(258, 132, "tendance", "s", "start") +
    g_p("M40 180 C70 176 82 86 118 86 S166 184 198 180 S262 40 298 44 S322 76 338 100", "b") +
    g_dot(118, 86, "g") + g_t(118, 76, "maximum (pic)", "b g") + g_dot(194, 181, "r") + g_t(196, 200, "creux", "b r") +
    g_t(68, 122, "expansion", "s v", "end") + g_t(168, 122, "contraction", "s r", "start") +
    g_l(118, 86, 252, 86, "g dash") + g_t(262, 40, "prospérité", "b v", "end") + g_t(180, 244, "Croissance = long terme · expansion = court terme", "s")
}));

g_fig("cycles4", "i1", "Le cycle économique", "Quatre durées à comparer", "Longueur des barres proportionnelle à la durée maximale de chaque cycle.", () => {
  let o = "";
  [["Kitchin", 3, 5, "stocks"], ["Juglar", 7, 11, "affaires"], ["Kuznets", 15, 25, "croissance"], ["Kondratiev", 45, 70, "innovations"]].forEach((c, i) => {
    const y = 12 + i * 44;
    o += g_t(8, y + 12, c[0], "b", "start") + g_t(8, y + 26, c[3], "s", "start") + '<rect class="col" x="96" y="' + y + '" width="' + c[2] * 3 + '" height="22" rx="5"/>' +
      '<rect class="col g" x="96" y="' + y + '" width="' + c[1] * 3 + '" height="22" rx="5"/>' + g_t(c[2] > 40 ? 306 : 104 + c[2] * 3, c[2] > 40 ? y + 36 : y + 15, c[1] + " à " + c[2] + " ans", "b", c[2] > 40 ? "end" : "start");
  });
  return { h: 194, body: o };
});

g_fig("kondra", "i1", "Kondratiev et les grappes", "Trois vagues d’innovations", "Chaque grappe d’innovations lance une nouvelle vague longue (idée de Schumpeter).", () => {
  const w = (x, n, d, a, b, cls) => g_p("M" + x + " 120 C" + (x + 30) + " 120 " + (x + 34) + " 46 " + (x + 56) + " 46 S" + (x + 82) + " 120 " + (x + 112) + " 120", cls) +
    g_t(x + 56, 36, n, "h") + g_t(x + 56, 138, d, "b") + g_t(x + 56, 156, a, "s") + g_t(x + 56, 170, b, "s");
  return { h: 182, body: w(10, "1er", "1780-1842", "vapeur, charbon", "textile", "b") + w(124, "2e", "1842-1897", "chemin de fer", "métallurgie", "g") + w(238, "3e", "1897-1942", "électricité, auto", "chimie, moteur", "y") + g_l(10, 120, 350, 120, "ax") };
});

g_fig("hyper", "i2", "Hyperinflation", "La spirale de l’hyperinflation", "Allemagne 1922-1924 : les prix doublent toutes les 48 heures.", () => ({
  h: 236,
  body: g_box(8, 8, 160, 44, ["Pénuries", "demande > offre"]) + g_box(192, 8, 160, 44, ["Création monétaire", "+ fin du mark-or"]) +
    g_a([[88, 52], [150, 86]]) + g_a([[272, 52], [210, 86]]) + g_box(110, 88, 140, 40, ["Les prix montent"], "r") +
    g_a([[180, 128], [180, 152]]) + g_box(90, 154, 180, 34, ["La monnaie perd sa valeur"], "r") +
    g_a([[90, 171], [58, 171], [58, 108], [110, 108]], "r") + g_t(52, 144, "en boucle", "s r", "end") +
    g_a([[180, 188], [180, 206]]) + g_t(180, 226, "Ruine des classes moyennes, dirigisme", "b")
}));

g_fig("intens", "i2", "extensive ou intensive", "Produire plus : deux chemins", "Extensive : plus d’ouvriers ou de machines. Intensive : les mêmes, mais plus efficaces (A).", () => {
  const men = (x, y, n, cls) => Array.from({ length: n }, (_, i) => '<rect class="bx ' + cls + '" x="' + (x + i * 22) + '" y="' + y + '" width="17" height="17" rx="4"/>').join("");
  return { h: 190,
    body: g_t(180, 14, "Départ", "b") + men(148, 22, 3, "") + g_t(232, 35, "→ Y = 3", "s", "start") +
      g_a([[150, 46], [96, 72]]) + g_a([[210, 46], [264, 72]]) +
      g_t(88, 90, "Extensive : ↑ L, K", "b a") + men(22, 100, 6, "a") + g_t(88, 140, "2 fois plus de facteurs", "s") + g_t(88, 162, "Y = 6", "h") +
      g_t(272, 90, "Intensive : ↑ A", "b g") + men(240, 100, 3, "g") + g_t(272, 140, "mêmes facteurs, ×2", "s") + g_t(272, 162, "Y = 6", "h") + g_t(180, 186, "Y = A · F(K, L)", "b") };
});

g_fig("phases", "i3", "Quatre types de crises", "Les 4 phases d’une crise", "Le même enchaînement sert à raconter 1873, 1929 ou 2008.", () => {
  const c = g_chain([["1 · Déclenchement", "un choc, un krach", "r"], ["2 · Propagation", "aux autres secteurs"], ["3 · Généralisation", "récession de l’économie"], ["4 · Mondialisation", "les autres pays", "r"]]);
  return { h: c.h, body: c.out };
});

g_fig("c1929", "i3", "Crise de 1929", "1929 : de Wall Street au monde", "Chaque étage entraîne le suivant.", () => {
  const c = g_chain([["Bulle : actions surcotées"], ["Krach du 24 octobre 1929", "vente massive d’actions", "r"], ["Crise bancaire", "1 352 faillites en 1930", "r"], ["Entreprises en faillite, chômage"], ["Crise de confiance", "ruée aux guichets"], ["Contagion mondiale", "dettes bancaires et protectionnisme", "r"]]);
  return { h: c.h, body: c.out };
});

g_fig("subprimes", "i3", "subprimes", "Subprimes : le piège qui se referme", "La boucle de droite est le cœur du problème : les ventes font baisser les prix, ce qui aggrave les défauts.", () => {
  const c = g_chain([["Prêts à des ménages fragiles"], ["Bulle immobilière et de crédit"], ["Le taux devient variable", "les mensualités montent"], ["Défauts de paiement en masse", "", "r"], ["Les banques revendent les maisons"], ["Les prix chutent", "", "r"]], 4, 30, 260);
  return { h: c.h, body: c.out + g_a([[290, c.h - 22], [330, c.h - 22], [330, 196], [290, 196]], "r") + g_t(342, c.h - 90, "boucle", "s r").replace("<text ", '<text transform="rotate(-90 342 ' + (c.h - 90) + ')" ') };
});

g_fig("c1973", "i3", "crise de 1973", "1973 : la stagflation", "Ici le problème vient de l’offre : les coûts montent, les profits et l’investissement baissent.", () => ({
  h: 208,
  body: g_box(90, 6, 180, 42, ["Choc pétrolier", "baril : 3 $ → 15 $"], "r") + g_a([[180, 48], [180, 68]]) + g_box(90, 70, 180, 34, ["Coûts de production ↑"]) +
    g_a([[130, 104], [90, 132]]) + g_a([[230, 104], [270, 132]]) + g_box(16, 134, 148, 40, ["Les prix montent", "INFLATION"], "r") + g_box(196, 134, 148, 40, ["Profits ↓, emploi ↓", "CHÔMAGE"], "r") +
    g_t(180, 200, "Les deux à la fois = stagflation", "h")
}));

g_fig("finance", "i4", "directe ou indirecte", "Comment l’argent arrive aux entreprises", "Deux routes entre ceux qui épargnent et ceux qui investissent.", () => ({
  h: 198,
  body: g_box(8, 76, 92, 46, ["Épargnants", "ont l’argent"], "v") + g_box(260, 76, 92, 46, ["Entreprises", "en ont besoin"], "a") +
    g_a([[54, 76], [54, 30], [122, 30]], "b") + g_box(122, 10, 116, 40, ["Marché", "actions, obligations"]) + g_a([[238, 30], [306, 30], [306, 76]], "b") + g_t(180, 66, "DIRECTE (USA, R.-Uni)", "b a") +
    g_a([[54, 122], [54, 164], [122, 164]], "y") + g_box(122, 144, 116, 40, ["Banque", "dépôts → crédits"]) + g_a([[238, 164], [306, 164], [306, 122]], "y") + g_t(180, 136, "INDIRECTE (France, Japon)", "b g")
}));

g_fig("carre", "i5", "carré magique", "Le carré magique de Kaldor", "Plus la surface est grande, meilleure est la situation. Le difficile est d’étirer les quatre coins à la fois (exemple illustratif).", () => ({
  h: 262,
  body: g_l(180, 34, 180, 226, "ax") + g_l(84, 130, 276, 130, "ax") +
    '<polygon class="area ideal" points="180,42 268,130 180,218 92,130"/><polygon class="area" points="180,70 232,130 180,200 148,130"/>' +
    g_t(180, 24, "Croissance ↑", "b") + g_t(350, 126, "Stabilité", "b", "end") + g_t(350, 142, "des prix", "s", "end") + g_t(180, 244, "Équilibre extérieur", "b") + g_t(10, 126, "Plein", "b", "start") + g_t(10, 142, "emploi", "s", "start") +
    g_t(14, 34, "- - idéal", "s v", "start") + g_t(14, 50, "— réel", "s a", "start")
}));

g_fig("stopgo", "i5", "Stop", "Stop & Go : freiner puis relancer", "La politique va à contre-courant du cycle pour l’aplatir.", () => ({
  h: 222,
  body: g_p("M20 112 C55 20 100 20 135 112 S220 204 255 112 S320 34 345 70", "b dash") + g_p("M20 112 C55 68 100 68 135 112 S220 156 255 112 S320 74 345 90", "y") + g_l(16, 112, 348, 112, "ax") +
    g_t(78, 20, "Surchauffe", "b r") + g_a([[78, 48], [78, 74]], "r") + g_t(148, 64, "STOP : rigueur", "b r", "middle").replace('x="148"', 'x="164"') +
    g_t(196, 208, "Récession", "b a") + g_a([[196, 178], [196, 150]], "g") + g_t(264, 170, "GO : relance", "b v", "start").replace('x="264"', 'x="246"') +
    g_t(10, 218, "- - sans État", "s a", "start") + g_t(352, 218, "— avec", "s g", "end")
}));

g_fig("ricardo", "i6", "pays échangent", "Avantage comparatif : l’exemple de Ricardo", "Exemple classique de Ricardo (il n’est pas chiffré dans tes séances). Heures de travail pour produire une unité.", () => {
  const cell = (x, y, w, s, cls) => g_box(x, y, w, 34, [s], cls);
  return { h: 244,
    body: g_t(166, 18, "1 vin", "b") + g_t(286, 18, "1 drap", "b") +
      g_t(10, 47, "Portugal", "b", "start") + cell(110, 26, 112, "80 h", "v") + cell(230, 26, 112, "90 h", "") +
      g_t(10, 87, "Angleterre", "b", "start") + cell(110, 66, 112, "120 h", "") + cell(230, 66, 112, "100 h", "g") +
      g_t(10, 126, "Port. / Angl.", "s", "start") + g_t(166, 126, "0,67", "b v") + g_t(286, 126, "0,90", "b") +
      g_t(180, 154, "Le Portugal est meilleur partout (avantage absolu)…", "s") +
      g_a([[110, 164], [90, 186]], "g") + g_a([[250, 164], [270, 186]], "y") +
      g_box(8, 188, 168, 46, ["Portugal → vin", "là où il gagne le plus"], "v") + g_box(184, 188, 168, 46, ["Angleterre → drap", "là où elle perd le moins"], "g") };
});

g_fig("vertueux", "i6", "Structure des échanges", "Le cercle vertueux des échanges", "La boucle se renforce à chaque tour.", () => ({
  h: 240,
  body: g_box(110, 6, 140, 38, ["Croissance"], "a") + g_box(232, 82, 120, 46, ["Échanges ↑", "marchés plus grands"]) + g_box(190, 186, 160, 46, ["Économies d’échelle", "coût par unité ↓"]) + g_box(10, 186, 150, 46, ["Compétitivité-prix ↑"]) + g_box(8, 82, 120, 46, ["Exportations ↑"], "v") +
    g_a([[250, 26], [292, 40], [292, 82]]) + g_a([[292, 128], [278, 186]]) + g_a([[190, 209], [160, 209]]) + g_a([[82, 186], [68, 128]]) + g_a([[68, 82], [68, 40], [110, 26]])
}));

g_fig("goldpoints", "i7", "étalon-or", "Étalon-or : le déficit se corrige seul", "Pour un excédent, toutes les flèches s’inversent : l’or entre, les prix montent.", () => {
  const c = g_chain([["Déficit commercial", "", "r"], ["L’or sort du pays"], ["Masse monétaire ↓"], ["Prix ↓"], ["Compétitivité ↑, exportations ↑", "", "v"], ["Le déficit se résorbe", "", "v"]], 4, 46, 268);
  return { h: c.h, body: c.out + g_a([[46, c.h - 21], [20, c.h - 21], [20, 19], [46, 19]], "dash") };
});

g_fig("smi", "i7", "système monétaire international", "Fixe ou flottant : 140 ans d’un coup d’œil", "Bleu : changes fixes. Or : désordre ou flottement.", () => {
  const rows = [["1880-1914", "Étalon-or", "a"], ["1922-1929", "Étalon de change-or (Gênes)", "a"], ["1929-1944", "Balkanisation monétaire", "g"], ["1944-1971", "Bretton Woods : $ = or", "a"], ["1971-1976", "Tunnel ±2,25 % puis désordre", "g"], ["depuis 1976", "Changes flottants (Jamaïque)", "g"], ["1999", "Euro : change fixe entre membres", "a"]];
  return { h: rows.length * 36 + 6, body: g_l(96, 10, 96, rows.length * 36, "ax") + rows.map((r, i) => { const y = 6 + i * 36; return g_t(86, y + 19, r[0], "b", "end") + g_dot(96, y + 15, r[2] === "g" ? "g" : "") + g_box(110, y, 242, 30, [r[1]], r[2]); }).join("") };
});

g_fig("entonnoir", "i8", "introduction en 5 temps", "L’introduction : un entonnoir", "On part large et on resserre jusqu’à la question, puis on annonce le plan.", () => {
  const rows = [["1 · Accroche"], ["2 · Définitions"], ["3 · Intérêt, contexte"], ["4 · Problématique"], ["5 · Annonce du plan"]];
  return { h: 5 * 40 + 4, body: rows.map((r, i) => g_box(10 + i * 24, 4 + i * 40, 340 - i * 48, 33, r, i === 3 ? "g" : i === 4 ? "a" : "")).join("") };
});

/* ---------- placement dans les fiches : juste après l'intertitre visé ---------- */
const figHtml = (f) => { const d = f.draw(); return '<figure class="fig" id="fig-' + f.id + '"><div class="figt">' + g_e(f.title) + '</div><svg viewBox="0 0 360 ' + d.h + '" role="img" aria-label="' + g_e(f.title + ". " + f.cap) + '">' + d.body + "</svg><figcaption>" + g_e(f.cap) + "</figcaption></figure>"; };
FIGS.slice().reverse().forEach((f) => {
  const th = THEMES.find((t) => t.id === f.th);
  const i = th.fiche.findIndex((b) => b.t === "h" && b.x.includes(f.after));
  if (i < 0) th.fiche.push({ t: "fig", f }); else th.fiche.splice(i + 1, 0, { t: "fig", f });
});
