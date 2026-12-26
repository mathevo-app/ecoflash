/* ============ ÉcoFlash — schémas (SVG, largeur 340 = un écran de téléphone) ============
   Placés dans les fiches avec FIG("identifiant"). Chaque légende dit ce qu'il faut regarder. */
const g_e = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const g_t = (x, y, s, cls = "", anchor = "middle") => '<text x="' + x + '" y="' + y + '" class="' + cls + '" text-anchor="' + anchor + '">' + g_e(s) + "</text>";
/* boîte : première ligne en gras, les suivantes en petit */
function g_box(x, y, w, h, lines, cls = "") {
  const lh = 15, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + 4.5;
  return '<rect class="bx ' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/>' + lines.map((l, i) => g_t(x + w / 2, y0 + i * lh, l, i ? "s" : "b")).join("");
}
/* flèche le long d'une ligne brisée */
function g_a(pts, cls = "") {
  const n = pts.length, [x1, y1] = pts[n - 2], [x2, y2] = pts[n - 1], d = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / d, uy = (y2 - y1) / d, bx = x2 - ux * 8, by = y2 - uy * 8, f = (v) => v.toFixed(1);
  const head = [[x2, y2], [bx - uy * 4.500, by + ux * 4.500], [bx + uy * 4.500, by - ux * 4.500]].map((p) => p.map(f).join(",")).join(" ");
  return '<polyline class="ln ' + cls + '" points="' + pts.slice(0, n - 1).concat([[+f(bx), +f(by)]]).map((p) => p.join(",")).join(" ") + '"/><polygon class="hd ' + cls + '" points="' + head + '"/>';
}
const g_l = (x1, y1, x2, y2, cls = "") => '<line class="ln ' + cls + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
const g_p = (d, cls = "") => '<path class="ln ' + cls + '" d="' + d + '"/>';
const g_dot = (x, y, cls = "", r = 5) => '<circle class="dot ' + cls + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>';
const g_r = (x, y, w, h, cls, rx = 0) => '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '"/>';
/* axes : (x0, y1) est l'origine */
const g_axes = (x0, y0, x1, y1, xl, yl, dy = 17) => g_a([[x0, y1], [x0, y0]], "ax") + g_a([[x0, y1], [x1, y1]], "ax") + g_t(x0 - 6, y0 - 8, yl, "b", "start") + g_t(x1, y1 + dy, xl, "b", "end");
function g_chain(steps, x, y, w, gap = 17) {
  let out = "", cy = y;
  steps.forEach((s, i) => { const h = s[1] ? 44 : 32; out += g_box(x, cy, w, h, s[1] ? [s[0], s[1]] : [s[0]], s[2] || ""); cy += h; if (i < steps.length - 1) { out += g_a([[x + w / 2, cy + 1], [x + w / 2, cy + gap]]); cy += gap + 1; } });
  return { out, h: cy + 4 };
}

const FIGS = [], FIGMAP = {};
const g_fig = (id, title, cap, draw) => { const f = { id, title, cap, draw }; FIGS.push(f); FIGMAP[id] = f; };

/* ---------- MACRO, chapitre 1 ---------- */
g_fig("say", "Qui commande : l’offre ou la demande ?", "**À regarder :** la première case. Les classiques partent de ce qu’on produit, Keynes de ce qu’on pense vendre.", () => {
  const L = g_chain([["On produit", "l’offre d’abord", "a"], ["Revenus distribués"], ["Tout est acheté"], ["Plein emploi", "", "v"]], 4, 32, 160), R = g_chain([["Ventes prévues", "la demande d’abord", "g"], ["On produit autant"], ["On embauche autant"], ["Chômage possible", "", "r"]], 176, 32, 160);
  return { h: Math.max(L.h, R.h), body: g_t(84, 18, "Classiques (Say)", "h") + g_t(256, 18, "Keynes", "h") + L.out + R.out };
});
g_fig("pib3", "Un seul PIB, trois façons de le compter", "**À regarder :** la boucle. Ce qui est produit est distribué en revenus, qui sont dépensés, ce qui fait produire. Les trois calculs donnent le même total.", () => ({
  h: 238, body: g_box(88, 6, 164, 48, ["Production", "ΣVA + TVA + douane"], "a") + g_box(180, 166, 156, 48, ["Revenus", "W + Π + T + (X − M)"], "g") + g_box(4, 166, 156, 48, ["Dépenses", "C + I + G + (X − M)"], "v") + g_t(170, 116, "PIB", "xl") +
    g_a([[252, 32], [292, 66], [292, 163]]) + g_a([[180, 192], [164, 192]]) + g_a([[48, 166], [48, 66], [87, 32]]) + g_t(286, 112, "distribue", "s", "end") + g_t(56, 112, "font produire", "s", "start") + g_t(170, 232, "paient", "s")
}));
g_fig("reel", "Pourquoi corriger la hausse des prix", "**À regarder :** la partie dorée. Le PIB nominal gonfle de 14,4 %, mais on n’a produit que 4 % de pain en plus.", () => {
  const y0 = 186, k = 1.32; const b = (x, v, c, y = y0) => g_r(x, (y - v * k).toFixed(1), 74, (v * k).toFixed(1), "col " + c, 6);
  return { h: 226, body: b(36, 100, "") + b(150, 104, "") + g_r(150, (y0 - 114.4 * k).toFixed(1), 74, (10.4 * k + 5).toFixed(1), "col g", 6) + g_r(150, (y0 - 104 * k).toFixed(1), 74, 20, "col") + g_l(20, y0, 240, y0, "ax") + g_t(73, y0 - 100 * k - 8, "100 €", "b") + g_t(187, y0 - 114.4 * k - 8, "114,40 €", "b") + g_t(73, y0 + 17, "Année 1", "b") + g_t(187, y0 + 17, "Année 2", "b") + g_t(73, y0 + 33, "100 pains à 1 €", "s") + g_t(187, y0 + 33, "104 pains à 1,10 €", "s") +
    g_t(236, y0 - 106 * k, "+ 10,40 €", "b g", "start") + g_t(236, y0 - 106 * k + 15, "seulement les prix", "s", "start") + g_t(236, y0 - 60 * k, "+ 4 pains", "b a", "start") + g_t(236, y0 - 60 * k + 15, "vraie hausse", "s", "start") };
});

/* ---------- MACRO, chapitre 2 ---------- */
g_fig("circuit", "Le circuit : où va l’argent", "**À regarder :** chaque flèche est un flux d’argent. Le travail et les produits circulent en sens inverse.", () => ({
  h: 352, body: g_box(4, 150, 98, 54, ["Ménages", "revenu Y"], "a") + g_box(238, 150, 98, 54, ["Entreprises", "produisent"], "a") + g_box(114, 6, 112, 46, ["État", "T, F et G"], "g") + g_box(104, 296, 132, 48, ["Marchés", "S finance I"], "v") +
    g_a([[102, 166], [236, 166]], "b") + g_t(170, 159, "consommation C", "s") + g_a([[238, 190], [104, 190]], "b") + g_t(170, 206, "salaires, profits", "s") +
    g_a([[24, 150], [24, 22], [112, 22]], "y") + g_t(30, 86, "impôts T", "s", "start") + g_a([[114, 40], [84, 40], [84, 148]], "y") + g_t(90, 122, "transferts F", "s", "start") + g_a([[226, 28], [288, 28], [288, 148]], "y") + g_t(282, 86, "dépenses G", "s", "end") +
    g_a([[52, 204], [52, 320], [102, 320]], "v") + g_t(58, 278, "épargne S", "s", "start") + g_a([[236, 320], [288, 320], [288, 206]], "v") + g_t(282, 278, "investissement I", "s", "end") + g_t(170, 234, "Reste du monde", "b") + g_t(170, 250, "X fait entrer, M fait sortir", "s")
}));
g_fig("soldes", "Trois soldes, une seule addition", "**À regarder :** les deux trous intérieurs s’additionnent. S = 100, I = 120, T = 50, G + TR = 60 : le pays doit emprunter 30 à l’étranger.", () => {
  const b = (x, v, t, f, c) => g_t(x + 40, 18, t, "b") + g_t(x + 40, 34, f, "s") + g_r(x, 48, 80, v * 3, "zone " + c, 8) + g_t(x + 40, 48 + v * 1.5 + 7, "− " + v, "xl " + c);
  return { h: 158, body: b(12, 20, "Privé", "S − I", "r") + b(130, 10, "État", "T − G − TR", "r") + b(248, 30, "Extérieur", "X − M", "r") + g_l(4, 48, 336, 48, "ax") + g_t(111, 82, "+", "xl") + g_t(229, 82, "=", "xl") + g_t(170, 152, "Déficit public + épargne insuffisante = déficit extérieur", "s") };
});
g_fig("croix45", "L’équilibre, puis le multiplicateur", "**À regarder :** la demande ne monte que de 40, le revenu de 80. Avec `c = 0,5`, `k = 1/(1 − 0,5) = 2`.", () => {
  const X0 = 40, Y0 = 268, X = (v) => X0 + v, V = (v) => Y0 - v;
  return { h: 292, body: g_axes(X0, 24, 334, Y0, "Revenu Y", "Demande Z") + g_l(X0, Y0, X(232), V(232), "dash") + g_t(X(212), V(232), "Y = Z", "s", "end") +
    g_l(X0, V(56), X(268), V(190), "b") + g_t(X(272), V(184), "Z", "b a", "start") + g_l(X0, V(96), X(268), V(230), "y") + g_t(X(272), V(232), "Z′", "b g", "start") +
    g_l(X(112), V(112), X(112), Y0, "dash") + g_l(X(192), V(192), X(192), Y0, "dash") + g_dot(X(112), V(112), "a") + g_dot(X(192), V(192), "g") + g_a([[X(34), V(76)], [X(34), V(112)]], "y") + g_t(X(39), V(90), "+ 40", "b g", "start") + g_a([[X(114), Y0 - 14], [X(190), Y0 - 14]], "v") + g_t(X(152), Y0 - 21, "+ 80", "b v") + g_t(X(112), Y0 + 16, "Y", "s") + g_t(X(192), Y0 + 16, "Y′", "s") };
});
g_fig("tours", "Le multiplicateur, tour par tour", "**À regarder :** chaque barre vaut 80 % de la précédente, car 20 % sont épargnés. Même les petites barres comptent : tout ajouté, 1 000 deviennent 5 000.", () => {
  let o = ""; [1000, 800, 640, 512, 410, 328].forEach((n, i) => { const h = n * 0.132, x = 6 + i * 50; o += g_r(x, (152 - h).toFixed(1), 40, h.toFixed(1), "col " + (i ? "" : "g"), 6) + g_t(x + 20, (145 - h).toFixed(1), n === 1000 ? "1 000" : String(n), "b") + g_t(x + 20, 168, i ? "tour " + (i + 1) : "choc", "s"); if (i) o += g_t(x - 5, 185, "× 0,8", "s a"); });
  return { h: 240, body: o + g_t(320, 146, "…", "xl") + g_box(20, 200, 300, 34, ["Au total : 5 × 1 000 = 5 000"], "v") };
});
g_fig("fuites", "Où part 1 € de revenu en plus ?", "**À regarder :** la seule flèche verte. Seuls les achats faits ici relancent un tour. Plus les fuites sont grosses, plus k est petit.", () => ({
  h: 206, body: g_box(108, 4, 124, 34, ["1 € gagné en plus"], "a") + g_a([[130, 38], [44, 82]]) + g_a([[156, 38], [124, 82]]) + g_a([[184, 38], [208, 82]]) + g_a([[210, 38], [292, 82]], "v") +
    g_box(4, 84, 78, 46, ["Épargne", "fuite"], "r") + g_box(88, 84, 74, 46, ["Impôts", "fuite"], "r") + g_box(168, 84, 82, 46, ["Imports", "fuite"], "r") + g_box(256, 84, 80, 46, ["Achats ici", "reste"], "v") + g_a([[296, 130], [296, 182], [242, 182]], "v") + g_box(90, 164, 150, 36, ["Nouveau revenu"], "a") + g_a([[90, 182], [2, 182], [2, 21], [106, 21]], "dash") + g_t(46, 198, "et ça repart", "s")
}));

/* ---------- MACRO, chapitre 3 ---------- */
g_fig("sebc", "Qui est dans quoi ?", "**À regarder :** la BCE est dans les deux ensembles. L’Eurosystème, c’est la partie « euro » du SEBC.", () => ({
  h: 206, body: '<rect class="bx" x="4" y="4" width="332" height="198" rx="18"/>' + g_t(170, 25, "SEBC : BCE + 27 banques centrales de l’UE", "b") + '<rect class="bx a" x="16" y="40" width="196" height="150" rx="16"/>' + g_t(114, 62, "Eurosystème", "h a") + g_box(64, 74, 100, 36, ["BCE"], "") + g_box(36, 122, 156, 52, ["21 pays de l’euro", "leurs banques centrales"]) + g_box(222, 88, 104, 74, ["6 pays", "sans l’euro", "(Suède…)"])
}));
g_fig("couloir", "Le couloir des taux de la BCE", "**À regarder :** le taux du marché est coincé. Aucune banque n’emprunte plus cher que le plafond ni ne prête pour moins que le plancher. Taux en vigueur depuis le 16 septembre 2026.", () => ({
  h: 206, body: g_r(4, 44, 332, 120, "zone") + g_l(4, 44, 336, 44, "r") + g_t(8, 35, "Facilité de prêt : plafond", "b r", "start") + g_t(334, 35, "2,90 %", "b r", "end") + g_l(4, 119, 336, 119, "dash") + g_t(8, 111, "Refinancement", "b a", "start") + g_t(334, 111, "2,65 %", "b a", "end") + g_l(4, 164, 336, 164, "v") + g_t(8, 183, "Facilité de dépôt : plancher", "b v", "start") + g_t(334, 183, "2,50 %", "b v", "end") +
    g_p("M8 146 C40 128 66 158 100 145 S160 130 196 148 S262 154 332 136", "b") + g_t(170, 78, "Les banques se prêtent entre elles", "s") + g_t(170, 94, "à un taux qui reste dans ce couloir", "s")
}));
const g_monnaie = (dx) => g_axes(40, 28, 330, 226, "Monnaie M/P", "Taux i") + g_p("M58 " + 44 + " L196 190 L322 190", "b" + (dx ? " dash" : "")) + g_t(300, 208, "trappe", "s r");
g_fig("monnaie", "La banque centrale ajoute de la monnaie", "**À regarder :** la droite dorée glisse à droite et coupe la demande plus bas : le taux passe de `i₁` à `i₂`. Dans la partie plate (la trappe), il ne descendrait plus.", () => ({
  h: 252, body: g_monnaie(0) + g_t(262, 182, "demande L(Y, i)", "b a") + g_l(106, 40, 106, 226, "y") + g_l(160, 40, 160, 226, "y dash") + g_a([[110, 56], [156, 56]], "y") + g_t(133, 48, "+ M", "b g") + g_dot(106, 94.800) + g_dot(160, 152, "g") + g_l(40, 94.800, 106, 94.800, "dash fin") + g_l(40, 152, 160, 152, "dash fin") + g_t(34, 99, "i₁", "b", "end") + g_t(34, 156, "i₂", "b", "end") + g_t(106, 243, "Offre", "b g")
}));
g_fig("monnaie2", "Le revenu monte : il faut plus de monnaie pour payer", "**À regarder :** cette fois c’est la demande (bleue) qui part à droite. L’offre ne bouge pas, donc le taux monte.", () => ({
  h: 252, body: g_monnaie(1) + g_p("M104 44 L242 190", "b") + g_l(124, 40, 124, 226, "y") + g_a([[74, 72], [122, 72]].map((p) => [p[0] + 14, p[1] + 34]), "b") + g_dot(124, 113.800) + g_dot(124, 65.200, "a") + g_l(40, 113.800, 124, 113.800, "dash fin") + g_l(40, 65.200, 124, 65.200, "dash fin") + g_t(34, 118, "i₁", "b", "end") + g_t(34, 70, "i₂", "b", "end") + g_t(212, 128, "demande après", "b a", "start") + g_t(212, 144, "la hausse de Y", "s", "start") + g_t(124, 243, "Offre fixe", "b g")
}));
g_fig("bascule", "Prix et taux d’une obligation : une balançoire", "**À regarder :** l’obligation verse toujours 3 € par an. Si on la vend moins cher, ces 3 € rapportent plus en proportion : le taux monte. Exemple simplifié.", () => ({
  h: 196, body: g_l(62, 142, 278, 72, "b") + '<path class="col" d="M170 108 L190 158 L150 158 z"/>' + g_l(120, 158, 220, 158, "ax") + g_box(4, 92, 116, 48, ["Prix ↓", "100 € → 90 €"], "r") + g_box(220, 22, 116, 48, ["Taux ↑", "3 % → 3,33 %"], "g") + g_t(76, 184, "3 sur 100 = 3 %", "s") + g_t(264, 184, "3 sur 90 = 3,33 %", "s")
}));

/* ---------- MACRO, chapitre 4 ---------- */
g_fig("is", "IS : glisser ou se déplacer", "**À regarder :** le taux change, on glisse sur la même courbe (A vers B). Une dépense change (G, I₀, C₀), toute la courbe se déplace.", () => ({
  h: 276, body: g_axes(40, 26, 330, 236, "Revenu Y", "Taux i") + g_l(60, 58, 238, 214, "b") + g_t(246, 220, "IS", "h a", "start") + g_l(134, 58, 312, 214, "b dash") + g_t(306, 196, "IS′", "h a", "start") + g_dot(100, 93, "a") + g_dot(172, 156, "a") + g_t(86, 108, "A", "b", "end") + g_t(162, 174, "B", "b", "end") + g_a([[100, 108], [156, 158]].map((p) => [p[0] - 8, p[1] + 8]), "") + g_t(58, 156, "i baisse :", "s", "start") + g_t(58, 171, "on glisse", "s", "start") + g_a([[148, 126], [206, 126]], "y") + g_t(222, 96, "G, I₀ ou C₀ ↑ :", "b g", "start") + g_t(222, 111, "IS se déplace", "s", "start") + g_t(170, 270, "Taux plus bas : I augmente, donc Y augmente", "s")
}));
const LMx = (y) => 40 + (y / 3250) * 288, LMy = (i) => 236 - (i / 10.5) * 206;
g_fig("lm", "LM et ses trois zones (chiffres du TD 1)", "**À regarder :** à 3 %, LM est plate (trappe). De 3 % à 8 %, elle monte. À 8 %, plus personne ne spécule : elle devient verticale à Y = 2 400.", () => ({
  h: 278, body: g_r(LMx(800), 30, LMx(1400) - LMx(800), 206, "zone r") + g_r(LMx(2400) - 1, 30, 328 - LMx(2400), 206, "zone g") + g_axes(40, 26, 330, 236, "Revenu Y", "Taux i", 34) + g_p("M" + LMx(800) + " " + LMy(3) + "L" + LMx(1400) + " " + LMy(3) + "L" + LMx(2400) + " " + LMy(8) + "L" + LMx(2400) + " 34", "y") + g_l(40, LMy(3), LMx(800), LMy(3), "dash fin") + g_l(40, LMy(8), LMx(2400), LMy(8), "dash fin") + g_t(35, LMy(3) + 4, "3 %", "s", "end") + g_t(35, LMy(8) + 4, "8 %", "s", "end") + g_t(LMx(1100), LMy(3) + 18, "trappe", "b r") + g_t(LMx(1100), LMy(3) + 32, "la monnaie", "s") + g_t(LMx(1100), LMy(3) + 45, "dort", "s") + g_t(LMx(1500), LMy(6.600), "zone normale", "b g") + g_t(LMx(2830), LMy(4.500), "zone", "b g") + g_t(LMx(2830), LMy(4.500) + 15, "classique", "b g") +
    [800, 1400, 2400].map((v) => g_t(LMx(v), 252, v.toLocaleString("fr-FR"), "s")).join("") + g_t(LMx(2400) - 14, 46, "LM", "h g", "end")
}));
const EQx = (y) => 40 + (y / 3700) * 290, EQy = (i) => 232 - (i / 14.5) * 200;
g_fig("eqislm", "L’équilibre du TD 1", "**À regarder :** le croisement. C’est le seul point où les deux marchés sont équilibrés en même temps : Y = 2 000 et i = 6 %.", () => ({
  h: 268, body: g_axes(40, 24, 332, 232, "Revenu Y", "Taux i") + g_l(EQx(0), EQy(14), EQx(3500), EQy(0), "b") + g_p("M" + EQx(800) + " " + EQy(3) + "L" + EQx(1400) + " " + EQy(3) + "L" + EQx(2400) + " " + EQy(8) + "L" + EQx(2400) + " 36", "y") + g_l(EQx(2000), EQy(6), EQx(2000), 232, "dash fin") + g_l(40, EQy(6), EQx(2000), EQy(6), "dash fin") + g_dot(EQx(2000), EQy(6), "", 7) + g_t(EQx(2000), 249, "2 000", "b") + g_t(35, EQy(6) + 4, "6 %", "b", "end") + g_t(EQx(3280), EQy(2.2), "IS", "h a") + g_t(EQx(2400) + 8, 48, "LM", "h g", "start") + g_t(EQx(2200), EQy(5.6), "équilibre", "b", "start")
}));
g_fig("politiques", "Budget ou monnaie : quelle courbe bouge ?", "**À regarder :** le revenu monte dans les deux cas. La différence est sur le taux : il monte avec le budget, il baisse avec la monnaie.", () => {
  const cadre = (d, t) => g_t(d + 82, 16, t, "h") + g_a([[d + 20, 182], [d + 20, 34]], "ax") + g_a([[d + 20, 182], [d + 160, 182]], "ax") + g_t(d + 12, 42, "i", "b", "end") + g_t(d + 160, 197, "Y", "b", "end");
  const bud = g_l(34, 70, 116, 168, "b dash") + g_l(66, 52, 154, 158, "b") + g_l(34, 166, 150, 60, "y") + g_dot(79, 124.500, "", 4.500) + g_dot(103, 102.500, "a") + g_t(154, 174, "IS′", "b a", "end") + g_t(152, 56, "LM", "b g", "end"), mon = g_l(210, 60, 322, 164, "b") + g_l(206, 152, 296, 54, "y dash") + g_l(238, 166, 330, 66, "y") + g_dot(249, 105, "", 4.500) + g_dot(270, 131, "g") + g_t(326, 160, "IS", "b a", "start") + g_t(334, 62, "LM′", "b g", "end");
  return { h: 258, body: cadre(0, "Plus de G") + bud + cadre(176, "Plus de M⁰") + mon + g_box(12, 208, 148, 44, ["Y ↑ et i ↑", "éviction de I"], "a") + g_box(188, 208, 148, 44, ["Y ↑ et i ↓", "I est encouragé"], "g") };
});
const EVx = (y) => 40 + ((y - 1500) / 1400) * 286, EVy = (i) => 232 - ((i - 3) / 6.2) * 196;
g_fig("eviction", "L’effet d’éviction, mesuré", "**À regarder :** sans hausse du taux, G + 100 donnerait `5 × 100 = 500` de revenu en plus. Comme le taux passe de 6 % à 7,11 %, on ne gagne que 222. (Données du TD 1.)", () => ({
  h: 276, body: g_axes(40, 24, 330, 232, "Revenu Y", "Taux i") + g_l(EVx(1500), EVy(8), EVx(2700), EVy(3.2), "b dash") + g_l(EVx(1780), EVy(8.88), EVx(2860), EVy(4.56), "b") + g_l(EVx(1500), EVy(3.5), EVx(2560), EVy(8.8), "y") + g_t(EVx(1500) + 12, EVy(8) - 4, "IS", "h a", "start") + g_t(EVx(2860), EVy(4.56) - 14, "IS′", "h a", "end") + g_t(EVx(2560) + 6, EVy(8.8) + 6, "LM", "h g", "start") +
    g_l(EVx(2000), EVy(6), EVx(2500), EVy(6), "dash") + g_dot(EVx(2000), EVy(6)) + g_dot(EVx(2222), EVy(7.11), "a") + g_dot(EVx(2500), EVy(6), "r") + g_l(EVx(2000), EVy(6), EVx(2000), 232, "dash fin") + g_l(EVx(2222), EVy(7.11), EVx(2222), 232, "dash fin") + g_l(EVx(2500), EVy(6), EVx(2500), 232, "dash fin") + g_t(EVx(2000) - 5, 248, "2 000", "s") + g_t(EVx(2222), 248, "2 222", "b a") + g_t(EVx(2500), 248, "2 500", "s r") + g_t(35, EVy(6) + 4, "6 %", "s", "end") + g_t(35, EVy(7.11) + 4, "7,1", "s", "end") + g_t(EVx(2500) + 9, EVy(6) + 4, "sans éviction", "s r", "start")
}));

/* ---------- INTRO, séance 1 ---------- */
g_fig("cycle", "Le cycle et ses étapes", "**À regarder :** au-dessus de la tendance, l’économie s’emballe (haute conjoncture). En dessous, elle tourne au ralenti (basse conjoncture).", () => ({
  h: 278, body: g_r(152, 32, 110, 204, "zone") + g_axes(26, 28, 336, 236, "Temps", "Production", 34) + g_l(32, 178, 332, 78, "dash") + g_t(330, 70, "tendance", "s", "end") + g_p("M32 138 C58 150 76 208 112 208 C136 208 138 166 152 138 C168 106 176 52 206 52 C234 52 244 88 262 101 C286 118 304 148 330 140", "b") + g_dot(112, 208, "r") + g_dot(206, 52, "g") + g_t(112, 227, "creux", "b r") + g_t(206, 43, "pic", "b g") + g_t(32, 206, "récession", "s", "start") + g_t(142, 198, "reprise", "s", "start") + g_t(172, 116, "essor", "s", "start") + g_t(174, 74, "surchauffe", "s", "end") + g_t(242, 70, "crise", "s", "start") + g_t(296, 166, "repli", "s") + g_t(212, 252, "haute conjoncture", "b a") + g_t(80, 252, "basse conjoncture", "b") 
}));
g_fig("cycles4", "Quatre cycles, quatre durées", "**À regarder :** l’ordre. Ki, Ju, Ku, Ko : du plus court au plus long. La partie claire va de la durée minimale à la durée maximale.", () => {
  let o = ""; [["Kitchin", 3, 5, "stocks, prix"], ["Juglar", 7, 11, "affaires"], ["Kuznets", 15, 25, "taux de croissance"], ["Kondratiev", 45, 70, "innovations"]].forEach((c, i) => { const y = 6 + i * 50, k = 2.95; o += g_t(2, y + 15, c[0], "b", "start") + g_t(2, y + 31, c[3], "s", "start") + g_r(116, y + 3, c[2] * k, 24, "zone g", 7) + g_r(116, y + 3, c[1] * k, 24, "col g", 7) + (c[2] > 40 ? g_t(116 + 45 * k / 2, y + 20, "45 à 70 ans", "b noir") : g_t(124 + c[2] * k, y + 20, c[1] + " à " + c[2] + " ans", "b", "start")); });
  return { h: 204, body: o };
});
g_fig("kondra", "Trois vagues d’innovations, et peut-être une quatrième", "**À regarder :** chaque grappe d’innovations lance une vague plus haute que la précédente (idée de Schumpeter). Le cours laisse la 4ᵉ ouverte : nouveau cycle, ou fin des cycles ?".replace("4ᵉ", "4e"), () => {
  const X = (a) => 12 + (a - 1780) * 1.38, yr = [1780, 1842, 1897, 1942, 2008];
  return { h: 252, body: yr.map((a) => g_l(X(a), 26, X(a), 172, "dash fin")).join("") + g_l(8, 172, 334, 172, "ax") + g_p("M" + X(1780) + " 166 C" + X(1798) + " 134 " + X(1806) + " 116 " + X(1820) + " 116 S" + X(1836) + " 136 " + X(1842) + " 136 S" + X(1858) + " 88 " + X(1870) + " 88 S" + X(1890) + " 108 " + X(1897) + " 108 S" + X(1920) + " 56 " + X(1929) + " 56 S" + X(1938) + " 122 " + X(1942) + " 122", "b") + g_p("M" + X(1942) + " 122 C" + X(1952) + " 122 " + X(1980) + " 78 " + X(2006) + " 34", "b dash") +
    g_t(X(1820), 106, "v. 1820", "s") + g_t(X(1870), 78, "v. 1870", "s") + g_t(X(1929) - 4, 46, "1929", "s") + yr.map((a, i) => g_t(X(a), 189, a, "b", i === 0 ? "start" : i === 4 ? "end" : "middle")).join("") + [[1811, ["vapeur,", "charbon,", "textile"], "1"], [1869.5, ["chemin", "de fer"], "2"], [1919.5, ["électricité,", "auto,", "chimie"], "3"], [1976, ["informatique,", "télécoms"], "4 ?"]].map((v) => v[1].map((l, i) => g_t(X(v[0]), 208 + i * 14, l, "s")).join("") + g_t(X(v[0]), 20, v[2], "h g")).join("") };
});

/* ---------- INTRO, séance 2 ---------- */
g_fig("hyper", "La spirale de l’hyperinflation", "**À regarder :** la boucle rouge. Plus la monnaie perd sa valeur, plus il en faut pour acheter la même chose. En Allemagne, les prix ont doublé toutes les 48 heures.", () => ({
  h: 244, body: g_box(4, 6, 156, 48, ["Trop peu à vendre", "demande > offre"]) + g_box(180, 6, 156, 48, ["Trop de billets", "plus de lien avec l’or"]) + g_a([[82, 54], [140, 86]]) + g_a([[258, 54], [200, 86]]) + g_box(96, 88, 148, 38, ["Les prix montent"], "r") + g_a([[170, 126], [170, 150]], "r") + g_box(76, 152, 188, 38, ["Le mark ne vaut plus rien"], "r") + g_a([[76, 171], [36, 171], [36, 107], [94, 107]], "r") + '<text transform="rotate(-90 26 140)" x="26" y="140" class="s r" text-anchor="middle">en boucle</text>' + g_a([[170, 190], [170, 210]]) + g_t(170, 230, "Classes moyennes ruinées, État dirigiste", "b")
}));
g_fig("intens", "Produire deux fois plus : deux chemins", "**À regarder :** le nombre de carrés. À gauche il a fallu doubler les ouvriers et les machines ; à droite les mêmes produisent deux fois plus.", () => {
  const f = (x, y, n, c) => Array.from({ length: n }, (_, i) => g_r(x + (i % 3) * 26, y + Math.floor(i / 3) * 26, 21, 21, "bx " + c, 5)).join("");
  return { h: 222, body: g_t(170, 16, "Au départ : 3 facteurs, production de 3", "b") + f(132, 26, 3, "") + g_a([[126, 44], [84, 72]]) + g_a([[214, 44], [256, 72]]) + g_t(82, 92, "Extensive", "h a") + f(44, 104, 6, "a") + g_t(82, 178, "plus de L, plus de K", "s") + g_t(258, 92, "Intensive", "h g") + f(220, 104, 3, "g") + g_t(258, 148, "mêmes facteurs,", "s") + g_t(258, 163, "chacun produit × 2", "s") + g_t(258, 178, "plus de A", "s") + g_t(82, 206, "production : 6", "b") + g_t(258, 206, "production : 6", "b") };
});
g_fig("taylor", "Taylor : couper le travail deux fois", "**À regarder :** la ligne de séparation du milieu. Au-dessus, ceux qui pensent ; en dessous, ceux qui exécutent chacun un seul geste.", () => ({
  h: 206, body: g_box(70, 6, 200, 46, ["Ingénieurs", "conçoivent le travail"], "g") + g_a([[170, 52], [170, 94]]) + g_t(178, 78, "division verticale", "b g", "start") + [["visser", 4], ["souder", 89], ["peindre", 174], ["contrôler", 259]].map((o) => g_box(o[1], 96, 77, 52, ["Ouvrier", o[0]], "a")).join("") + g_l(8, 166, 332, 166, "b") + g_l(8, 160, 8, 172, "b") + g_l(332, 160, 332, 172, "b") + g_t(170, 188, "division horizontale : un geste par ouvrier", "b a")
}));

/* ---------- INTRO, séance 3 ---------- */
g_fig("bulle", "Une bulle spéculative", "**À regarder :** l’écart entre les deux courbes. On achète parce que le prix monte, plus parce que l’entreprise gagne de l’argent. Le jour où chacun veut vendre, le prix retombe d’un coup.", () => ({
  h: 246, body: g_axes(30, 28, 334, 214, "Temps", "Valeur") + '<path class="zone g" d="M80 172 C150 152 196 108 226 48 L226 150 C180 156 120 164 80 172 z"/>' + g_p("M40 180 C120 168 190 154 318 134", "b") + g_p("M40 184 C130 170 196 116 226 48 C232 76 236 156 246 176 C262 192 290 176 318 178", "y") + g_dot(226, 48, "r") + g_t(222, 40, "24 octobre 1929", "b r", "end") + g_t(320, 126, "profits réels", "b a", "end") + g_t(150, 92, "cours des", "b g", "end") + g_t(150, 107, "actions", "b g", "end") + g_t(200, 134, "bulle", "h g") + g_t(300, 196, "krach", "b r")
}));
g_fig("subprimes", "Subprimes : le piège qui se referme", "**À regarder :** la boucle rouge. Les saisies font baisser les prix, donc la maison ne vaut plus le prêt, donc encore plus de ménages arrêtent de payer.", () => {
  const c = g_chain([["Prêts à des ménages fragiles", "taux bas les premières années", "a"], ["Tout le monde achète", "bulle immobilière", ""], ["Le taux devient variable", "la FED passe de 1 % à 5 %", "g"], ["Défauts de paiement en masse", "", "r"], ["Les banques vendent les maisons", "", "r"], ["Les prix s’effondrent", "", "r"]], 4, 4, 278);
  return { h: c.h, body: c.out + g_a([[282, c.h - 20], [318, c.h - 20], [318, c.h - 120], [284, c.h - 120]], "r") + '<text transform="rotate(-90 332 ' + (c.h - 70) + ')" x="332" y="' + (c.h - 70) + '" class="s r" text-anchor="middle">en boucle</text>' };
});
g_fig("c1973", "1973 : inflation et chômage en même temps", "**À regarder :** une seule cause, deux dégâts. Relancer la demande aggrave les prix, freiner la demande aggrave le chômage : les anciens remèdes ne marchent plus.", () => ({
  h: 216, body: g_box(74, 4, 192, 46, ["Choc pétrolier", "baril : 3 $ en 1973, 15 $ en 1974"], "g") + g_a([[170, 50], [170, 70]]) + g_box(74, 72, 192, 34, ["Produire coûte plus cher"]) + g_a([[118, 106], [80, 132]]) + g_a([[222, 106], [260, 132]]) + g_box(4, 134, 156, 46, ["Les prix montent", "inflation"], "r") + g_box(180, 134, 156, 46, ["Les profits baissent", "chômage"], "r") + g_t(170, 206, "Les deux à la fois : la stagflation", "h")
}));

/* ---------- INTRO, séance 4 ---------- */
g_fig("financement", "D’où vient l’argent d’une entreprise", "**À regarder :** les couleurs. En vert, les fonds propres : rien à rembourser. En doré, l’endettement : il faut rembourser.", () => ({
  h: 268, body: g_box(110, 4, 120, 32, ["Financement"], "a") + g_a([[130, 36], [44, 62]]) + g_a([[200, 36], [226, 62]]) + g_box(4, 64, 82, 44, ["Interne", "l’entreprise"]) + g_box(130, 64, 206, 44, ["Externe", "l’argent des autres"]) + g_a([[190, 108], [150, 134]]) + g_a([[276, 108], [296, 134]]) + g_box(96, 136, 150, 44, ["Direct", "marchés financiers"]) + g_box(256, 136, 80, 44, ["Indirect", "banques"]) + g_a([[44, 108], [44, 206]], "v") + g_a([[122, 180], [122, 206]], "v") + g_a([[192, 180], [204, 206]], "y") + g_a([[296, 180], [296, 206]], "y") + g_box(2, 208, 84, 34, ["Bénéfices"], "v") + g_box(92, 208, 62, 34, ["Actions"], "v") + g_box(160, 208, 90, 34, ["Obligations"], "g") + g_box(256, 208, 80, 34, ["Crédits"], "g") + g_t(78, 262, "fonds propres", "b v") + g_t(248, 262, "endettement", "b g")
}));
g_fig("finance", "Deux routes pour l’argent", "**À regarder :** qui est au milieu. Par la route directe, l’entreprise se finance sur le marché. Par la route indirecte, une banque s’intercale.", () => ({
  h: 206, body: g_box(2, 78, 92, 50, ["Épargnants", "ont trop"], "v") + g_box(246, 78, 92, 50, ["Emprunteurs", "ont besoin"], "a") + g_a([[48, 78], [48, 27], [104, 27]], "b") + g_box(106, 6, 128, 42, ["Marché", "actions, obligations"], "a") + g_a([[234, 27], [292, 27], [292, 76]], "b") + g_t(170, 68, "directe : USA, Royaume-Uni", "b a") + g_a([[48, 128], [48, 179], [104, 179]], "y") + g_box(106, 158, 128, 42, ["Banque", "dépôts, puis crédits"], "g") + g_a([[234, 179], [292, 179], [292, 130]], "y") + g_t(170, 148, "indirecte : France, Japon", "b g") + g_t(170, 107, "(années 1970-1980)", "s")
}));

/* ---------- INTRO, séance 5 ---------- */
g_fig("carre", "Le carré magique de Kaldor", "**À regarder :** la surface pleine. Plus elle remplit le carré, mieux va l’économie. Tirer sur un coin en fait souvent rentrer un autre. (Exemple inventé.)", () => ({
  h: 286, body: '<polygon class="ln v dash" points="170,40 280,146 170,252 60,146"/><polygon class="zone" points="170,86 224,146 170,214 122,146"/><polygon class="ln b" points="170,86 224,146 170,214 122,146"/>' + g_a([[170, 146], [170, 32]], "ax") + g_a([[170, 146], [170, 260]], "ax") + g_a([[170, 146], [288, 146]], "ax") + g_a([[170, 146], [52, 146]], "ax") + g_t(170, 12, "Croissance", "b") + g_t(170, 26, "taux de croissance", "s") + g_t(170, 274, "Stabilité des prix : taux d’inflation", "b") + g_t(2, 106, "Plein emploi", "b", "start") + g_t(2, 121, "taux de", "s", "start") + g_t(2, 135, "chômage", "s", "start") + g_t(338, 106, "Équilibre", "b", "end") + g_t(338, 121, "extérieur", "b", "end") + g_t(338, 135, "solde/PIB", "s", "end") + g_t(262, 86, "idéal", "s v", "start") + g_t(150, 166, "réel", "b a")
}));
g_fig("stopgo", "Stop & Go : freiner, puis relancer", "**À regarder :** la politique va toujours à contre-courant. On freine quand l’économie s’emballe, on relance quand elle cale : la vague s’aplatit.", () => ({
  h: 226, body: g_axes(16, 24, 336, 196, "Temps", "Activité") + g_l(20, 112, 330, 112, "dash fin") + g_p("M20 112 C54 26 94 26 128 112 S202 198 236 112 S304 30 330 62", "ax dash") + g_p("M20 112 C54 74 94 74 128 112 S202 150 236 112 S304 76 330 90", "b") + g_a([[74, 48], [74, 78]], "r") + g_t(96, 40, "STOP : rigueur", "b r", "start") + g_a([[182, 176], [182, 146]], "v") + g_t(160, 182, "GO : relance", "b v", "end") + g_t(268, 38, "sans État", "s") + g_t(288, 130, "avec", "b a")
}));

/* ---------- INTRO, séance 6 ---------- */
g_fig("ricardo", "Ricardo : tout le monde y gagne", "**À regarder :** le total. Pour 2 lots de vin et 2 lots de drap, il fallait 390 personnes ; en se spécialisant, 360 suffisent. (Tableau de ta séance 6, en personnes par an.)", () => {
  const c = (x, y, s, k) => g_box(x, y, 104, 34, [s], k);
  return { h: 262, body: g_t(166, 16, "Vin", "h") + g_t(282, 16, "Drap", "h") + g_t(2, 46, "Portugal", "b", "start") + c(114, 24, "80", "v") + c(230, 24, "90", "") + g_t(2, 88, "Angleterre", "b", "start") + c(114, 66, "120", "") + c(230, 66, "100", "g") + g_t(170, 122, "Le Portugal est meilleur partout, mais surtout en vin.", "s") + g_t(170, 137, "L’Angleterre est moins bonne partout, mais moins en drap.", "s") +
    g_box(2, 150, 160, 46, ["Portugal : vin", "2 × 80 = 160"], "v") + g_box(178, 150, 160, 46, ["Angleterre : drap", "2 × 100 = 200"], "g") + g_box(2, 214, 160, 42, ["Avant : 390", "80 + 90 + 120 + 100"]) + g_box(178, 214, 160, 42, ["Après : 360", "160 + 200"], "a") + g_a([[162, 235], [177, 235]]) };
});
g_fig("vertueux", "Le cercle vertueux des échanges", "**À regarder :** le maillon « économies d’échelle ». Produire plus fait baisser le coût de chaque unité, ce qui aide à vendre encore plus.", () => ({
  h: 244, body: g_box(100, 4, 140, 38, ["Croissance"], "a") + g_box(212, 80, 124, 48, ["Échanges ↑", "marchés plus grands"]) + g_box(180, 184, 156, 48, ["Économies d’échelle", "coût par unité ↓"], "g") + g_box(4, 184, 152, 48, ["Prix compétitifs"]) + g_box(4, 80, 124, 48, ["Exportations ↑"], "v") + g_a([[240, 23], [274, 40], [274, 78]]) + g_a([[274, 128], [262, 182]]) + g_a([[180, 208], [158, 208]]) + g_a([[76, 184], [66, 130]]) + g_a([[66, 80], [66, 40], [98, 23]])
}));
g_fig("escalier", "S’unir par étapes, de la plus simple à la plus forte", "**À regarder :** chaque marche garde la précédente et ajoute quelque chose. La zone euro en est à la 5e marche.", () => {
  const l = [["1 · Zone de libre-échange", "plus de droits de douane entre membres", ""], ["2 · Union douanière", "+ même tarif envers les autres pays", ""], ["3 · Marché commun", "+ capitaux et travailleurs circulent", ""], ["4 · Union économique", "+ politiques communes", ""], ["5 · Union économique et monétaire", "+ une seule monnaie", "g"], ["6 · Union économique totale", "+ tout en commun", ""]];
  return { h: 6 * 50 + 2, body: l.map((e, i) => g_box(2 + i * 9, 2 + (5 - i) * 50, 336 - i * 9 - (0), 44, [e[0], e[1]], e[2])).join("") };
});

/* ---------- INTRO, séance 7 ---------- */
g_fig("goldpoints", "Étalon-or : le déficit se corrige tout seul", "**À regarder :** on revient au point de départ sans que personne ne décide rien. Pour un excédent, tout s’inverse : l’or entre, les prix montent.", () => {
  const c = g_chain([["Déficit commercial", "", "r"], ["Le pays paie en or : l’or sort"], ["Moins de monnaie en circulation"], ["Les prix baissent"], ["Les exportations repartent", "", "v"], ["Le déficit disparaît", "", "v"]], 34, 4, 302);
  return { h: c.h, body: c.out + g_a([[34, c.h - 20], [12, c.h - 20], [12, 20], [32, 20]], "dash") };
});
g_fig("nmoins1", "Le principe de N − 1", "**À regarder :** 5 monnaies, mais seulement 4 taux à défendre. Le pays au centre n’en défend aucun : il est libre, les autres subissent.", () => ({
  h: 236, body: [[62, 40, "France"], [278, 40, "Allemagne"], [62, 186, "Royaume-Uni"], [278, 186, "Japon"]].map((p) => g_l(170, 113, p[0], p[1], "b")).join("") + [[62, 40, "Franc"], [278, 40, "Mark"], [62, 186, "Livre"], [278, 186, "Yen"]].map((p) => g_box(p[0] - 52, p[1] - 19, 104, 38, [p[2]], "a")).join("") + '<circle class="bx g" cx="170" cy="113" r="42"/>' + g_t(170, 110, "Dollar", "h") + g_t(170, 126, "libre", "s") + g_t(170, 230, "N = 5 monnaies, N − 1 = 4 taux de change", "b")
}));
g_fig("jcurve", "Après une dévaluation : la courbe en J", "**À regarder :** le creux. Au début, les importations coûtent plus cher et le solde plonge. Ensuite les exportations, devenues moins chères, augmentent. (Dessinée sur ta diapo, sans son nom.)", () => ({
  h: 232, body: g_a([[36, 208], [36, 26]], "ax") + g_t(30, 18, "Solde commercial", "b", "start") + g_a([[36, 120], [334, 120]], "ax") + g_t(334, 137, "Temps", "b", "end") + g_t(29, 125, "0", "b", "end") + g_r(92, 120, 100, 72, "zone r") + g_p("M50 120 L92 120 C110 120 110 186 142 186 C176 186 184 140 196 120 C216 84 256 48 312 40", "b") + g_dot(92, 120, "g") + g_t(92, 108, "dévaluation", "b g") + g_t(142, 206, "ça empire d’abord", "b r") + g_t(334, 104, "puis ça va mieux", "b v", "end")
}));
g_fig("serpent", "Le SME : un couloir autour du cours pivot", "**À regarder :** les deux points. Quand une monnaie touche le bord, la banque centrale achète ou vend des devises pour la ramener dans le couloir.", () => ({
  h: 206, body: g_r(4, 52, 332, 104, "zone") + g_l(4, 52, 336, 52, "r") + g_l(4, 156, 336, 156, "v") + g_l(4, 104, 336, 104, "dash") + g_t(172, 98, "cours pivot, en ECU", "s", "start") + g_p("M8 128 C36 84 56 54 86 54 C130 54 158 150 212 154 C254 156 286 96 332 74", "b") + g_dot(86, 53, "r") + g_dot(212, 155, "v") + g_t(334, 43, "+ 2,25 %", "b r", "end") + g_t(334, 173, "− 2,25 %", "b v", "end") + g_t(86, 40, "trop chère : on vend", "s") + g_t(212, 176, "trop faible : on achète", "s").replace('x="212"', 'x="186"') + g_t(170, 200, "Espagne et Portugal : ± 6 %", "s")
}));
g_fig("smi", "Fixe ou flottant : 140 ans d’un coup d’œil", "**À regarder :** l’alternance. En bleu les périodes de changes fixes, en doré le désordre ou le flottement.", () => {
  const l = [["1880-1914", "Étalon-or", "a"], ["1922-1929", "Étalon de change-or (Gênes)", "a"], ["1929-1944", "Zones monétaires rivales", "g"], ["1944-1971", "Bretton Woods : 35 $ = 1 once d’or", "a"], ["1971-1976", "Tunnel de ± 2,25 %, puis désordre", "g"], ["Depuis 1976", "Changes flottants (Jamaïque)", "g"], ["1999", "Euro : une seule monnaie", "a"]];
  return { h: l.length * 40, body: g_l(92, 16, 92, l.length * 40 - 24, "fin") + l.map((r, i) => { const y = 2 + i * 40; return g_t(80, y + 21, r[0], "b", "end") + g_dot(92, y + 16, r[2]) + g_box(104, y, 234, 33, [r[1]], r[2]); }).join("") };
});

/* ---------- INTRO, dissertation ---------- */
g_fig("entonnoir", "L’introduction : un entonnoir", "**À regarder :** on part large et on resserre jusqu’à la question. Le plan vient après la question, jamais avant.", () => ({
  h: 206, body: [["1 · Accroche", "un fait, une date"], ["2 · Définitions"], ["3 · Contexte"], ["4 · Problématique"], ["5 · Annonce du plan"]].map((r, i) => g_box(2 + i * 24, 2 + i * 40, 336 - i * 48, 34, [r[0]], i === 3 ? "g" : i === 4 ? "a" : "")).join("")
}));

const figHtml = (f) => { const d = f.draw(); return '<figure class="fig" id="fig-' + f.id + '"><div class="ti">' + md(f.title) + '</div><svg viewBox="0 0 340 ' + Math.ceil(d.h) + '" role="img" aria-label="' + g_e(plain(f.title + ". " + f.cap)).replace(/"/g, "") + '">' + d.body + "</svg><figcaption>" + md(f.cap) + "</figcaption></figure>"; };
