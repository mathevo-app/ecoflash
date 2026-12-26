/* ============ ÉcoFlash — ateliers (multiplicateur, IS-LM), formules, dates, lexique, réglages, recherche ============ */
VIEWS.lab = (args) => (args[0] === "islm" ? labIslm() : labMult());
const ouvreTd = (id, i) => '<button class="lien" data-act="versTd" data-t="' + id + '" data-i="' + i + '">Voir le TD corrigé' + ic("chev") + "</button>";
ACT.versTd = (el) => { UI.ancre = "td-" + el.dataset.i; go("t-" + el.dataset.t + "-exos"); };
const curseur = (lab, k, label, min, max, step, v, fmt, aide) => '<div class="sl"><label class="h" for="r-' + k + '"><span>' + md(label) + '</span><output id="v-' + k + '">' + fmt(v) + '</output></label><input type="range" id="r-' + k + '" data-lab="' + lab + '" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + v + '"><small>' + md(aide) + "</small></div>";

/* ---------- MULTIPLICATEUR ---------- */
const M_FMT = { c: (v) => fr(v, 2), t: (v) => fr(v, 2), m: (v) => fr(v, 2), d: (v) => fr(v) };
const M_CAS = [["Exemple du cours", { c: 0.8, t: 0, m: 0, d: 1000, mode: "inv" }], ["TD Bêta, économie fermée", { c: 0.7, t: 0, m: 0, d: 100, mode: "inv" }], ["TD Bêta, économie ouverte", { c: 0.7, t: 0, m: 0.18, d: 100, mode: "inv" }], ["Avec impôts, G + 100", { c: 0.8, t: 0.25, m: 0, d: 100, mode: "inv" }], ["Baisse d’impôt de 100", { c: 0.8, t: 0.25, m: 0, d: 100, mode: "tax" }], ["Haavelmo : G et T + 100", { c: 0.8, t: 0.25, m: 0, d: 100, mode: "bal" }]];
function multCalc(o) {
  const { c, t, m, d, mode } = o; const r = c * (1 - t) - m; /* part de chaque euro qui revient en demande nationale */
  const first = mode === "inv" ? d : mode === "tax" ? c * d : (1 - c) * d;
  return { r, first, total: first / (1 - r), rounds: Array.from({ length: 10 }, (_, n) => first * Math.pow(r, n)),
    kI: 1 / (1 - c), kO: 1 / (1 - c + m), kG: 1 / (1 - c * (1 - t)), kT: -c / (1 - c * (1 - t)), kB: (1 - c) / (1 - c * (1 - t)) };
}
function labMult() {
  const m = UI.mult || (UI.mult = Object.assign({}, M_CAS[0][1]));
  const mode = (v, l) => '<button class="pick ' + (m.mode === v ? "on" : "") + '" data-act="mmode" data-v="' + v + '">' + l + "</button>";
  const html = top("<b>Multiplicateur</b>", "macro") + '<header class="band">' + rosace("m2") + '<div class="lab">Atelier · Chap. 2</div><h1>Suis 1 € tour après tour</h1><p class="sub">Une dépense devient un revenu, qui est en partie redépensé, et ainsi de suite. Bouge les curseurs et regarde la relance s’essouffler.</p></header><div class="page" style="padding-top:16px"><div class="defil">' +
    M_CAS.map((c, i) => '<button class="pick" data-act="mcas" data-i="' + i + '">' + c[0] + "</button>").join("") + '</div><div class="lab" style="margin-top:10px"><div><div class="ecran"><div class="graphe" id="mg"></div><div class="rk" id="mk"></div></div>' +
    '<div class="corps" id="mx" style="margin-top:20px"></div></div><div><h2 class="tt" style="margin-top:8px">Le choc</h2><div class="opt2">' + mode("inv", "I, G ou X augmente") + mode("tax", "Baisse d’impôt") + mode("bal", "G et T, même montant") + "</div>" +
    curseur("mult", "c", "Propension à consommer `c`", 0.4, 0.95, 0.01, m.c, M_FMT.c, "Sur 1 € disponible en plus, la part dépensée.") + curseur("mult", "t", "Taux d’imposition `t`", 0, 0.4, 0.01, m.t, M_FMT.t, "Sur 1 € gagné en plus, la part prise par l’État.") +
    curseur("mult", "m", "Propension à importer `m`", 0, 0.6, 0.01, m.m, M_FMT.m, "Sur 1 € gagné en plus, la part dépensée en produits étrangers.") + curseur("mult", "d", "Montant du choc", 100, 2000, 100, m.d, M_FMT.d, "Hausse de I, G ou X, ou baisse d’impôt.") + ouvreTd("m2", 1) + "</div></div></div>";
  return { html, cls: "s-macro", mount: () => { drawMult(); }, titre: "Multiplicateur" };
}
ACT.mmode = (el) => { UI.mult.mode = el.dataset.v; syncMult(); };
ACT.mcas = (el) => { UI.mult = Object.assign({}, M_CAS[+el.dataset.i][1]); syncMult(); };
function syncMult() { const m = UI.mult; $$("[data-act=mmode]").forEach((b) => b.classList.toggle("on", b.dataset.v === m.mode)); ["c", "t", "m", "d"].forEach((k) => { const r = $("#r-" + k); if (r) { r.value = m[k]; $("#v-" + k).textContent = M_FMT[k](m[k]); } }); drawMult(); }
function drawMult() {
  const m = UI.mult, o = multCalc(m), n2 = (x) => fn(x);
  $$("[data-act=mcas]").forEach((b, i) => b.classList.toggle("on", ["c", "t", "m", "d", "mode"].every((k) => M_CAS[i][1][k] === m[k])));
  const W = 360, H = 172, B = 34, T = 24, bw = W / 10, mx1 = Math.max(o.first, 1);
  $("#mg").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Revenu créé à chaque tour">' + o.rounds.map((v, i) => { const h = Math.max(0, ((H - B - T) * v) / mx1), x = i * bw; return '<rect class="' + (i ? "b2" : "b1") + '" x="' + (x + 4) + '" y="' + (H - B - h).toFixed(1) + '" width="' + (bw - 8) + '" height="' + Math.max(1.5, h).toFixed(1) + '" rx="5"/><text class="g-t" style="font-size:11.500px" x="' + (x + bw / 2) + '" y="' + (H - B - h - 6).toFixed(1) + '" text-anchor="middle">' + fr(v, Math.abs(v) < 10 ? 1 : 0) + '</text><text class="g-t" x="' + (x + bw / 2) + '" y="' + (H - B + 16) + '" text-anchor="middle">' + (i + 1) + "</text>"; }).join("") + '<text class="g-t" x="' + W / 2 + '" y="' + (H - 3) + '" text-anchor="middle">Tour de dépense : revenu créé à chaque tour</text></svg>';
  const cum = o.rounds.reduce((a, b) => a + b, 0);
  $("#mk").innerHTML = "<div><b>+" + fr(o.total) + "</b>de revenu au total</div><div><b>× " + n2(o.total / m.d) + "</b>effet du choc</div><div><b>" + fr((100 * cum) / o.total) + NB + "%</b>fait en 10 tours</div>";
  const p = [["Redépensé ici", Math.max(0, o.r), "pa"], ["Épargné", (1 - m.c) * (1 - m.t), "pb"], ["Impôts", m.t, "pd"], ["Importé", m.m, "pc1"]];
  const s = p.reduce((a, x) => a + x[1], 0) || 1, calc = m.t || m.m ? "1 − " + n2(m.c) + (m.t ? " × (1 − " + n2(m.t) + ")" : "") + (m.m ? " + " + n2(m.m) : "") : "1 − " + n2(m.c);
  const phrase = { inv: "Le choc entre en entier dans la demande au 1er tour.", tax: "Une baisse d’impôt passe d’abord par le portefeuille des ménages : ils en épargnent une part, donc seuls " + fr(o.first) + " sur " + fr(m.d) + " sont dépensés au 1er tour. C’est pour ça que `|k_T| < k_G`.", bal: "L’État dépense " + fr(m.d) + " et reprend " + fr(m.d) + " en impôt. Les ménages auraient dépensé seulement " + fr(m.c * m.d) + " de cette somme : la demande monte quand même de " + fr(o.first) + "." }[m.mode];
  $("#mx").innerHTML = '<div><h3 class="tt" style="margin-top:0">Où part 1 € de revenu en plus</h3><div class="parts">' + p.map((x) => '<i class="' + x[2] + '" style="width:' + (100 * x[1]) / s + '%">' + (x[1] / s > 0.1 ? n2(x[1]) : "") + "</i>").join("") + '</div><div class="partl">' + p.map((x) => '<span><i class="' + x[2] + '"></i>' + x[0] + " : " + n2(x[1]) + NB + "€</span>").join("") + "</div></div>" +
    "<p>" + md("Seule la part **redépensée ici** relance un nouveau tour. Tout le reste est une fuite. " + phrase + (o.r < 0 ? " Ici les importations dépassent la consommation nationale : le multiplicateur passe **sous 1**, comme dans un petit pays très ouvert." : "")) + "</p>" +
    '<div class="bl fml"><div class="l">Le calcul</div>' + mx("k = 1/(" + calc + ") = 1/" + n2(1 - o.r) + " = " + n2(1 / (1 - o.r)), "big") + '<div class="nt">' + md(m.mode === "inv" ? "`ΔY = " + n2(1 / (1 - o.r)) + " × " + fr(m.d) + " = " + fr(o.total) + "`" : m.mode === "tax" ? "`ΔY = " + n2(1 / (1 - o.r)) + " × (" + n2(m.c) + " × " + fr(m.d) + ") = " + fr(o.total) + "`" : "`ΔY = " + n2(1 / (1 - o.r)) + " × ((1 − " + n2(m.c) + ") × " + fr(m.d) + ") = " + fr(o.total) + "`") + "</div></div>" +
    tableau({ head: ["Les multiplicateurs, avec tes curseurs", "Valeur"], rows: [["`1/(1 − c)`, sans impôt ni commerce", n2(o.kI)], ["`1/(s + m)`, économie ouverte", n2(o.kO)], ["`k_G`, dépense publique", n2(o.kG)], ["`k_T`, impôt", n2(o.kT)], ["Budget équilibré", n2(o.kB)]] }).replace(" empile", "");
}

/* ---------- IS-LM ----------
   LM complète, comme dans les deux TD : palier au taux plancher (trappe), partie croissante, puis verticale
   quand la demande de spéculation est tombée à zéro (i = L0/h). */
const ISLM_TD = {
  td1: { c: 0.8, C0: 100, I0: 600, G: 0, b: 5000, M0: 1200, kap: 0.5, h: 10000, L0: 800, f: 0.03 },
  td2: { c: 0.8, C0: 120, I0: 480, G: 0, b: 4000, M0: 1270, kap: 0.5, h: 10000, L0: 800, f: 0.02 }
};
const IL_FMT = { c: (v) => fr(v, 2), kap: (v) => fr(v, 2), I0: (v) => fr(v), G: (v) => fr(v), b: (v) => fr(v), M0: (v) => fr(v), h: (v) => fr(v) };
function islmSolve(p) {
  const k = 1 / (1 - p.c), A = p.C0 + p.I0 + p.G, haut = p.L0 / p.h; let zone = "normale";
  let Y = (k * (A - (p.b * (p.L0 - p.M0)) / p.h)) / (1 + (k * p.b * p.kap) / p.h), i = (p.kap * Y + p.L0 - p.M0) / p.h;
  if (i < p.f - 1e-9) { zone = "trappe"; i = p.f; Y = k * (A - p.b * i); } else if (i > haut + 1e-9) { zone = "classique"; Y = p.M0 / p.kap; i = (A - Y / k) / p.b; }
  return { k, A, Y, i, zone, I: p.I0 - p.b * i, C: p.c * Y + p.C0, MT: p.kap * Y, MS: p.M0 - p.kap * Y };
}
const IL_CAS = {
  fisc: ["Budget : G + 100", "td1", { G: 100 }, "L’État dépense 100 de plus."],
  mon: ["Monnaie : M⁰ + 100", "td1", { M0: 1300 }, "La banque centrale ajoute 100 de monnaie."],
  mix: ["Les deux ensemble", "td1", { G: 100, M0: 1450 }, "G + 100, et juste assez de monnaie (+ 250) pour que le taux ne bouge pas."],
  peur: ["Les entreprises ont peur", "td1", { I0: 500 }, "L’investissement autonome chute de 100."],
  trap: ["Trappe : M⁰ + 200", "trappe", { M0: 1400 }, "Taux déjà au plancher (3 %) : la banque centrale ajoute 200 de monnaie."],
  td2: ["TD 2, question II", "td2", { I0: 600, M0: 1400, h: 12000 }, "Les trois chocs du TD 2 en même temps."]
};
function ilRef(n) { return n === "trappe" ? Object.assign({}, ISLM_TD.td1, { I0: 300 }) : Object.assign({}, ISLM_TD[n]); }
function labIslm() {
  const st = UI.islm || (UI.islm = { p: ilRef("td1"), ref: ilRef("td1"), cas: "", td: "td1" }); const p = st.p;
  const sl = (k, l, a, b, s, x) => curseur("islm", k, l, a, b, s, p[k], IL_FMT[k], x);
  const html = top("<b>Courbes IS-LM</b>", "macro") + '<header class="band">' + rosace("m4") + '<div class="lab">Atelier · Chap. 4</div><h1>Bouge IS, bouge LM</h1><p class="sub">Trait plein : ta situation. Pointillés : le point de départ, avec les chiffres de tes TD. Lis à chaque fois ce que deviennent Y et i.</p></header><div class="page" style="padding-top:16px">' +
    '<div class="defil"><button class="pick" data-act="ildep" data-v="td1">Départ TD 1</button><button class="pick" data-act="ildep" data-v="td2">Départ TD 2</button>' + Object.keys(IL_CAS).map((k) => '<button class="pick" data-act="ilcas" data-v="' + k + '">' + md(IL_CAS[k][0]) + "</button>").join("") + "</div>" +
    '<div class="lab" style="margin-top:10px"><div><div class="ecran"><div class="graphe" id="ig"></div><div class="rk" id="ik"></div></div><div class="corps" id="ix" style="margin-top:20px"></div></div>' +
    '<div><h2 class="tt" style="margin-top:8px">Marché des biens (IS)</h2>' + sl("G", "Dépenses publiques `G`", 0, 500, 10, "Plus de G : IS part vers la droite.") + sl("I0", "Investissement autonome `I₀`", 200, 900, 10, "Ce que les entreprises investissent quel que soit le taux.") + sl("c", "Propension à consommer `c`", 0.5, 0.9, 0.01, "Fixe le multiplicateur : `k = 1/(1 − c)`.") + sl("b", "Réaction de l’investissement au taux `b`", 2000, 9000, 100, "Plus b est grand, plus IS est plate.") +
    '<h2 class="tt">Marché de la monnaie (LM)</h2>' + sl("M0", "Offre de monnaie `M⁰`", 800, 2000, 10, "Fixée par la banque centrale. Plus de monnaie : LM part vers la droite.") + sl("kap", "Besoin de monnaie pour payer `κ`", 0.3, 0.8, 0.01, "`M^T = κY`. Plus κ est grand, plus LM est raide.") + sl("h", "Réaction de la spéculation au taux `h`", 4000, 40000, 500, "`M^S = 800 − h·i`. Plus h est grand, plus LM est plate.") +
    '<div class="row" style="margin-top:16px"><button class="btn t" data-act="ilfixe">Prendre comme départ</button><button class="btn t v" data-act="ilretour">' + ic("refresh") + "Revenir au départ</button></div>" + ouvreTd("m4", 0) + "</div></div></div>";
  return { html, cls: "s-macro", mount: () => { drawIslm(); }, titre: "Courbes IS-LM" };
}
function drawIslm() {
  const st = UI.islm, p = st.p, r = st.ref, a = islmSolve(r), b = islmSolve(p); const W = 360, H = 268, L = 40, D = 10, T = 22, B = 40, YM = 4000, IM = 0.14;
  const X = (y) => L + (y / YM) * (W - L - D), V = (i) => T + (1 - i / IM) * (H - T - B), pt = (y, i) => X(y).toFixed(1) + " " + V(i).toFixed(1);
  $$("[data-act=ilcas]").forEach((e) => e.classList.toggle("on", e.dataset.v === st.cas)); $$("[data-act=ildep]").forEach((e) => e.classList.toggle("on", !st.cas && e.dataset.v === st.td && JSON.stringify(p) === JSON.stringify(ISLM_TD[e.dataset.v])));
  const isF = (q) => { const k = 1 / (1 - q.c), A = q.C0 + q.I0 + q.G; let y0 = 0, i0 = A / q.b; if (i0 > IM) { i0 = IM; y0 = k * (A - q.b * IM); } let y1 = k * A, i1 = 0; if (y1 > YM) { y1 = YM; i1 = (A - YM / k) / q.b; } return { d: "M" + pt(y0, i0) + "L" + pt(y1, i1), fin: [X(y1), V(i1)] }; };
  const lmF = (q) => { const y0 = Math.max(0, (q.M0 - q.L0) / q.kap), y1 = Math.max(y0, (q.M0 - q.L0 + q.h * q.f) / q.kap), yc = q.M0 / q.kap, hc = q.L0 / q.h; const l = [[y0, q.f], [Math.min(y1, YM), q.f]]; const coupe = (y) => (q.kap * y + q.L0 - q.M0) / q.h; let fin;
    if (hc >= IM) { const y = (q.M0 - q.L0 + q.h * IM) / q.kap; fin = y <= YM ? [y, IM] : [YM, coupe(YM)]; l.push(fin); } else if (yc > YM) { fin = [YM, coupe(YM)]; l.push(fin); } else { l.push([yc, hc]); fin = [yc, IM]; l.push(fin); }
    return { d: "M" + l.map((x) => pt(x[0], x[1])).join("L"), fin: [X(fin[0]), V(fin[1])], y0, y1, yc, hc }; };
  let g = ""; for (let y = 0; y <= YM; y += 1000) g += '<line class="g-gr" x1="' + X(y) + '" x2="' + X(y) + '" y1="' + T + '" y2="' + (H - B) + '"/><text class="g-t" x="' + X(y) + '" y="' + (H - B + 16) + '" text-anchor="' + (y === YM ? "end" : "middle") + '">' + fr(y) + "</text>";
  for (let i = 0; i <= 14; i += 2) g += '<line class="g-gr" x1="' + L + '" x2="' + (W - D) + '" y1="' + V(i / 100) + '" y2="' + V(i / 100) + '"/>' + (i % 4 === 0 ? '<text class="g-t" x="' + (L - 6) + '" y="' + (V(i / 100) + 4) + '" text-anchor="end">' + i + NB + "%</text>" : "");
  const i0 = isF(r), l0 = lmF(r), i1 = isF(p), l1 = lmF(p); const bouge = Math.abs(a.Y - b.Y) > 0.5 || Math.abs(a.i - b.i) > 1e-5; const change = i0.d !== i1.d || l0.d !== l1.d;
  const dans = (q) => q.i >= 0 && q.i <= IM && q.Y >= 0 && q.Y <= YM; let e = "";
  if (change && dans(a)) e += '<circle class="g-pr" cx="' + X(a.Y) + '" cy="' + V(a.i) + '" r="5.500"/>';
  if (dans(b)) e += '<path class="g-gd" d="M' + pt(b.Y, 0) + "L" + pt(b.Y, b.i) + "L" + pt(0, b.i) + '" fill="none"/><circle class="g-pt" cx="' + X(b.Y) + '" cy="' + V(b.i) + '" r="7"/>';
  const lab = (c, t, x, y) => '<text class="' + c + '" x="' + clamp(x, L + 14, W - 22) + '" y="' + clamp(y, T + 4, H - B - 6) + '" text-anchor="middle">' + t + "</text>";
  $("#ig").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="IS et LM se croisent à Y = ' + fr(b.Y) + " et i = " + fr(b.i * 100, 2) + ' %">' + g + '<path class="g-ax" fill="none" d="M' + pt(0, IM) + "L" + pt(0, 0) + "L" + pt(YM, 0) + '"/><text class="g-b" x="4" y="13">Taux i</text><text class="g-b" x="' + (W - D) + '" y="' + (H - 5) + '" text-anchor="end">Revenu Y</text>' +
    (change ? '<path class="c-is c-ref" d="' + i0.d + '"/><path class="c-lm c-ref" d="' + l0.d + '"/>' : "") + '<path class="c-lm" d="' + l1.d + '"/><path class="c-is" d="' + i1.d + '"/>' + lab("t-is", "IS", i1.fin[0] - 4, i1.fin[1] - 16) + lab("t-lm", "LM", l1.fin[0] - 16, l1.fin[1] + 14) + e + "</svg>";
  const dY = b.Y - a.Y, di = (b.i - a.i) * 100, sg = (v, d) => (v > 0 ? "+" : "") + fr(v, d), ec = (v, d, u) => (Math.abs(v) > 0.5 * Math.pow(10, -d) ? '<span class="' + (v > 0 ? "up" : "dn") + '">' + sg(v, d) + (u || "") + "</span>" : "inchangé");
  $("#ik").innerHTML = "<div>Revenu Y<b>" + fr(b.Y) + "</b>" + (change ? ec(dY, 0) : "équilibre") + "</div><div>Taux i<b>" + fr(b.i * 100, 2) + NB + "%</b>" + (change ? ec(di, 2, " pt") : "équilibre") + "</div><div>Investi I<b>" + fr(b.I) + "</b>" + (change ? ec(b.I - a.I, 0) : "I₀ − b·i") + "</div><div>Consommé C<b>" + fr(b.C) + "</b>" + (change ? ec(b.C - a.C, 0) : "cY + C₀") + "</div>";
  const A1 = p.C0 + p.I0 + p.G, A0 = r.C0 + r.I0 + r.G, lignes = [];
  if (Math.abs(A1 - A0) > 0.5) lignes.push([A1 > A0 ? "IS part vers la droite" : "IS part vers la gauche", "les dépenses qui ne dépendent pas du revenu " + (A1 > A0 ? "augmentent" : "baissent") + " de " + fr(Math.abs(A1 - A0))]);
  if (p.c !== r.c) lignes.push(["IS pivote", "le multiplicateur passe de " + fr(a.k, 2) + " à " + fr(b.k, 2)]);
  if (p.b !== r.b) lignes.push([p.b > r.b ? "IS devient plus plate" : "IS devient plus raide", p.b > r.b ? "l’investissement réagit plus au taux" : "l’investissement réagit moins au taux"]);
  if (p.M0 !== r.M0) lignes.push([p.M0 > r.M0 ? "LM part vers la droite" : "LM part vers la gauche", "la banque centrale " + (p.M0 > r.M0 ? "ajoute" : "retire") + " " + fr(Math.abs(p.M0 - r.M0)) + " de monnaie"]);
  if (p.kap !== r.kap) lignes.push([p.kap > r.kap ? "LM devient plus raide" : "LM devient plus plate", p.kap > r.kap ? "il faut plus de monnaie pour payer" : "il faut moins de monnaie pour payer"]);
  if (p.h !== r.h) lignes.push([p.h > r.h ? "LM devient plus plate" : "LM devient plus raide", p.h > r.h ? "la spéculation réagit plus au taux" : "la spéculation réagit moins au taux"]);
  if (lignes.length) { lignes.push(["Le revenu " + (dY > 0.5 ? "monte" : dY < -0.5 ? "baisse" : "ne bouge pas"), fr(a.Y) + " → " + fr(b.Y), dY > 0.5 ? "v" : dY < -0.5 ? "r" : "c"]); lignes.push(["Le taux " + (di > 0.004 ? "monte" : di < -0.004 ? "baisse" : "ne bouge pas"), fr(a.i * 100, 2) + " % → " + fr(b.i * 100, 2) + " %", "c"]); }
  const evict = A1 > A0 && di > 0.004, sans = a.k * (A1 - A0); const notes = [];
  if (evict) notes.push(CO("tip", "**Effet d’éviction.** Le taux monte de " + fr(di, 2) + " point, donc l’investissement privé réagit : sans cette hausse, le revenu aurait gagné " + fr(sans) + " (`k × ΔA`) au lieu de " + fr(dY) + "."));
  if (A1 > A0 && Math.abs(di) <= 0.004 && dY > 0.5) notes.push(CO("tip", "**Pas d’éviction.** Le taux ne bouge pas : le multiplicateur joue à plein, `ΔY = " + fr(a.k, 0) + " × " + fr(A1 - A0) + " = " + fr(dY) + "`."));
  if (b.zone === "trappe") notes.push(CO("trap", "**Trappe à liquidités.** Le taux est au plancher (" + fr(p.f * 100) + " %). Toute monnaie en plus est gardée sans faire baisser i : la politique monétaire ne marche plus. Seul le budget peut relancer : essaie G."));
  if (b.zone === "classique") notes.push(CO("trap", "**Zone verticale de LM.** Au-dessus de " + fn((100 * p.L0) / p.h, 1) + " %, plus personne ne garde de monnaie pour spéculer : les " + fr(p.M0) + " servent déjà tous à payer. Y ne peut pas dépasser `M⁰/κ = " + fr(p.M0 / p.kap) + "` : une relance budgétaire ne fait plus que monter le taux."));
  if (!dans(b)) notes.push(CO("warn", "L’équilibre sort du cadre du graphique (Y au-delà de 4 000 ou i au-delà de 14 %)."));
  const eq = (q) => { const k = 1 / (1 - q.c), A = q.C0 + q.I0 + q.G; return ["`Y = " + fr(k * A, (k * A) % 1 > 0.05 && (k * A) % 1 < 0.95 ? 1 : 0) + " − " + fr(k * q.b) + "i`", "`Y = " + fr((q.M0 - q.L0) / q.kap) + " + " + fr(q.h / q.kap) + "i`"]; }; const [eis, elm] = eq(p);
  $("#ix").innerHTML = (st.cas ? "<p><b>" + md(IL_CAS[st.cas][3]) + "</b></p>" : "") + (lignes.length ? blk(CH("Ce qui se passe", lignes)) : "<p>" + md("Pour l’instant, rien n’a bougé. Choisis un scénario en haut ou déplace un curseur : les pointillés garderont le point de départ.") + "</p>") + notes.map(blk).join("") +
    blk(TB(["Courbe", "Équation actuelle"], [["IS", eis], ["LM, partie croissante", elm + " (i entre " + fn(p.f * 100) + " % et " + fn((100 * p.L0) / p.h, 1) + " %)"], ["Monnaie", "`M^T = " + fr(b.MT) + "` pour payer, `M^S = " + fr(b.MS) + "` gardée pour spéculer"]]));
}
const ISLM_KEYS = ["c", "I0", "G", "b", "M0", "kap", "h"];
function islmSync() { const p = UI.islm.p; ISLM_KEYS.forEach((k) => { const i = $("#r-" + k); if (i) { i.value = p[k]; $("#v-" + k).textContent = IL_FMT[k](p[k]); } }); drawIslm(); }
ACT.ildep = (el) => { const v = el.dataset.v; UI.islm = { p: ilRef(v), ref: ilRef(v), cas: "", td: v }; islmSync(); };
ACT.ilcas = (el) => { const v = el.dataset.v, c = IL_CAS[v]; UI.islm = { ref: ilRef(c[1]), p: Object.assign(ilRef(c[1]), c[2]), cas: v, td: c[1] }; islmSync(); };
ACT.ilfixe = () => { UI.islm.ref = Object.assign({}, UI.islm.p); UI.islm.cas = ""; drawIslm(); toast("Nouveau point de départ"); };
ACT.ilretour = () => { UI.islm.p = Object.assign({}, UI.islm.ref); UI.islm.cas = ""; islmSync(); };

/* ---------- FORMULES ---------- */
VIEWS.formulas = () => {
  const g = THEMES.map((t) => ({ t, fs: t.fiche.filter((b) => b.t === "f") })).filter((x) => x.fs.length);
  const html = top("<b>Formules</b>", "home") + '<header class="band">' + rosace("macro") + '<h1>Toutes les formules</h1><p class="sub">Relis, cache, réécris de mémoire. Chaque lettre est traduite.</p></header><div class="page" style="max-width:780px"><input class="champ" id="fq" type="search" placeholder="Filtrer : multiplicateur, IS, solde" autocomplete="off" aria-label="Filtrer les formules">' +
    g.map((x) => '<section class="fg s-' + x.t.subject + '"><h2 class="tt">' + court(x.t) + " · " + esc(x.t.title) + "</h2>" + x.fs.map((b) => '<div class="fo" data-s="' + esc(norm(plain(b.label + " " + b.f + " " + (b.note || "") + " " + (b.leg || []).map((l) => l[1]).join(" ")))) + '"><b>' + md(b.label) + "</b>" + mx(b.f, "big") + (b.note ? "<small>" + md(b.note) + "</small>" : "") + (b.leg ? "<small>" + b.leg.map((l) => mx(l[0]) + " : " + md(l[1])).join(" · ") + "</small>" : "") + "</div>").join("") + "</section>").join("") + '<div class="vide" id="fv" hidden>Aucune formule ne correspond.</div></div>';
  return { html, cls: "s-macro", titre: "Formules", mount() { const i = $("#fq"); i.addEventListener("input", () => { const q = norm(i.value).trim(); let n = 0; $$(".fo").forEach((r) => { const ok = !q || q.split(/\s+/).every((m) => r.dataset.s.includes(m)); r.hidden = !ok; n += ok; }); $$(".fg").forEach((s) => (s.hidden = !$$(".fo", s).some((r) => !r.hidden))); $("#fv").hidden = n > 0; }); } };
};

/* ---------- SCHÉMAS ---------- */
VIEWS.figs = (args) => {
  const sid = SUB[args[0]] ? args[0] : "macro";
  const g = themesOf(sid).map((t) => { const l = t.fiche.filter((b) => b.t === "fig" && FIGMAP[b.id]).map((b) => FIGMAP[b.id]); return l.length ? '<h2 class="tt">' + t.num + " · " + esc(t.title) + '</h2><div class="figs">' + l.map(figHtml).join("") + "</div>" : ""; }).join("");
  return { html: top("<b>Schémas</b>", sid) + '<header class="band">' + rosace(sid) + '<h1>Comprendre en un dessin</h1><p class="sub">Regarde le schéma, cache-le, refais-le de mémoire sur un brouillon.</p></header><div class="page"><div class="seg">' + SUBJECTS.map((s) => '<button class="' + (s.id === sid ? "on" : "") + '" data-go="figs-' + s.id + '">' + s.short + "</button>").join("") + "</div>" + g + "</div>", cls: "s-" + sid, titre: "Schémas" };
};

/* ---------- DATES, CHIFFRES ET FRISE ---------- */
VIEWS.keys = (args) => {
  const sid = SUB[args[0]] ? args[0] : "intro", frise = args[1] === "frise", test = UI.test ? " cache" : "";
  const vue = (v, l, on) => '<button class="' + (on ? "on" : "") + '" data-go="keys-' + v + '">' + l + "</button>";
  const liste = frise ? '<div class="frise">' + DATES.map((e) => '<button class="ev kr' + (e[3] ? " gros" : "") + " s-" + THM[e[2]].subject + '" style="display:grid;border:0;grid-template-columns:48px minmax(0,1fr);gap:32px;--c:' + (THM[e[2]].subject === "macro" ? "var(--blue2)" : "var(--gold)") + '" data-act="keyrev"><span class="an">' + esc(e[0]) + '</span><span style="color:var(--tx)"><span class="rep">' + md(e[1]) + "</span><small>" + court(THM[e[2]]) + "</small></span></button>").join("") + "</div>" :
    themesOf(sid).map((t) => '<h2 class="tt">' + t.num + " · " + esc(t.title) + '</h2><div style="border-top:1px solid var(--ln)">' + t.keys.map((k) => '<button class="kr" data-act="keyrev"><b>' + md(k[0]) + '</b><span class="rep">' + md(k[1]) + "</span></button>").join("") + "</div>").join("");
  return { html: top("<b>" + (frise ? "Frise" : "Dates et chiffres") + "</b>", "home") + '<header class="band">' + rosace(sid) + "<h1>" + (frise ? "La frise" : "À connaître par cœur") + '</h1><p class="sub">' + (frise ? "Toutes les séances sur une seule ligne du temps, pour voir ce qui se passe au même moment." : "Active le mode test : les réponses se floutent, touche une ligne pour vérifier.") + '</p></header><div class="page"><div class="row" style="justify-content:space-between"><div class="seg">' + vue("intro", "Intro éco", !frise && sid === "intro") + vue("macro", "Macro", !frise && sid === "macro") + vue("intro-frise", "Frise", frise) + '</div><button class="btn t" data-act="keymode">' + (UI.test ? "Fin du test" : "Mode test") + '</button></div><div id="keys" class="' + test + '" style="margin-top:14px">' + liste + "</div></div>", cls: "s-" + sid, titre: frise ? "Frise" : "Dates et chiffres" };
};
ACT.keymode = (el) => { UI.test = !UI.test; $("#keys").classList.toggle("cache", UI.test); el.textContent = UI.test ? "Fin du test" : "Mode test"; $$(".kr.vu").forEach((r) => r.classList.remove("vu")); };
ACT.keyrev = (el) => { if (UI.test) el.classList.toggle("vu"); };

/* ---------- LEXIQUE ---------- */
VIEWS.lexique = () => {
  let let0 = ""; const l = LEXIQUE.map((m, i) => ({ m, i })).sort((a, b) => norm(a.m.m).localeCompare(norm(b.m.m), "fr"));
  const html = top("<b>Lexique</b>", "home") + '<header class="band">' + rosace("i4") + '<h1>Les mots, en clair</h1><p class="sub">' + LEXIQUE.length + ' mots de tes cours, expliqués simplement. Dans les fiches, ce sont les mots soulignés en pointillés.</p></header><div class="page" style="max-width:760px"><input class="champ" id="lq" type="search" placeholder="Chercher un mot" autocomplete="off" aria-label="Chercher un mot">' +
    l.map(({ m, i }) => { const c = norm(m.m)[0].toUpperCase(), t = c !== let0 ? '<div class="lettre">' + (let0 = c) + "</div>" : ""; return t + '<div class="mot" id="mot-' + i + '" data-s="' + esc(norm(plain(m.m + " " + m.x))) + '"><h3>' + md(m.m) + "</h3><p>" + md(m.x) + "</p>" + (m.e ? '<p class="e">' + md(m.e) + "</p>" : "") + (THM[m.t] ? '<button class="lien" data-go="t-' + m.t + '">' + court(THM[m.t]) + ic("chev") + "</button>" : "") + "</div>"; }).join("") + '<div class="vide" id="lv" hidden>Ce mot n’est pas dans le lexique.</div></div>';
  return { html, titre: "Lexique", mount() { const i = $("#lq"); i.addEventListener("input", () => { const q = norm(i.value).trim(); let n = 0; $$(".mot").forEach((r) => { const ok = !q || r.dataset.s.includes(q); r.hidden = !ok; n += ok; }); $$(".lettre").forEach((e) => (e.hidden = !!q)); $("#lv").hidden = n > 0; }); } };
};

/* ---------- À VÉRIFIER ---------- */
VIEWS.verifier = () => {
  const l = THEMES.map((t) => ({ t, s: t.fiche.filter((b) => b.t === "src") })).filter((x) => x.s.length);
  return { html: top("<b>À vérifier</b>", "home") + '<header class="band">' + rosace("i3") + '<h1>Points à vérifier avec le prof</h1><p class="sub">Endroits où tes cours se contredisent, ou diffèrent de ce qu’on lit ailleurs. À l’examen, la version du cours compte : demande en cas de doute.</p></header><div class="page" style="max-width:760px">' + l.map((x) => '<h2 class="tt">' + court(x.t) + " · " + esc(x.t.title) + '</h2><div class="corps" style="margin-top:0">' + x.s.map((b) => '<div class="bl srcv">' + md(b.x) + "</div>").join("") + "</div>").join("") + "</div>", titre: "À vérifier" };
};

/* ---------- RÉGLAGES ---------- */
VIEWS.reglages = () => {
  const p = (k, v, l) => '<button class="pick ' + (S[k] === v ? "on" : "") + '" aria-pressed="' + (S[k] === v) + '" data-act="regle" data-k="' + k + '" data-v="' + v + '">' + l + "</button>"; const nc = Object.keys(S.cards).length, nq = Object.keys(S.quiz).length;
  return { html: top("<b>Réglages</b>", "home") + '<div style="max-width:640px"><h1 class="tt" style="margin-top:14px;font-size:28px">Réglages</h1>' +
    '<div class="chp"><div class="l">Date des partiels</div><div class="x">Les cartes sont programmées pour toutes revenir au moins une fois avant ce jour.</div><input class="champ" type="date" id="examdate" value="' + S.exam + '" style="max-width:240px" aria-label="Date des partiels"></div>' +
    '<div class="chp"><div class="l">Objectif du jour</div><div class="opt2">' + [10, 20, 40, 60].map((v) => p("goal", v, v + " réponses")).join("") + "</div></div>" +
    '<div class="chp"><div class="l">Apparence</div><div class="opt2">' + p("look", "auto", "Comme l’appareil") + p("look", "light", "Clair") + p("look", "dark", "Sombre") + "</div></div>" +
    '<div class="chp"><div class="l">Animations</div><div class="opt2">' + p("calm", false, "Normales") + p("calm", true, "Réduites") + "</div></div>" +
    '<div class="chp"><div class="l">Passer ta progression sur un autre appareil</div><div class="x">Elle est enregistrée ici seulement : ' + pl(nc, "carte vue", "cartes vues") + " et " + pl(nq, "question faite", "questions faites") + '. Copie-la sur cet appareil, colle-la sur l’autre : les deux sont réunies, rien n’est perdu.</div><div class="row"><button class="btn" data-act="expo">' + ic("copy") + 'Copier ma progression</button><button class="btn v" data-act="impo">Coller une progression</button></div><div id="impz" hidden style="margin-top:12px"><textarea class="champ" id="impt" aria-label="Progression à coller" placeholder="Colle ici le texte copié sur l’autre appareil"></textarea><div class="row" style="margin-top:10px"><button class="btn p" data-act="impok">Réunir</button></div></div></div>' +
    '<div class="chp"><div class="l">Tout effacer</div><div class="x">Remet les cartes, les QCM et les coches à zéro sur cet appareil. On ne peut pas revenir en arrière.</div><button class="btn no" data-act="raz">Effacer ma progression</button></div>' +
    '<p class="mu petit" style="margin-top:18px">' + THEMES.length + " thèmes, " + Object.keys(CARD).length + " cartes, " + Object.keys(QUES).length + " questions, " + LEXIQUE.length + " mots. Version " + VERSION + ".</p></div>", titre: "Réglages" };
};
function applique() { const n = S.look === "dark" || (S.look !== "light" && matchMedia("(prefers-color-scheme: dark)").matches); const d = document.documentElement; d.dataset.theme = n ? "dark" : "light"; if (S.calm) d.dataset.calme = ""; else delete d.dataset.calme; const m = $('meta[name="theme-color"]'); if (m) m.content = n ? "#141519" : "#ffffff"; }
ACT.regle = (el) => { const v = el.dataset.v; S[el.dataset.k] = v === "true" ? true : v === "false" ? false : isNaN(+v) ? v : +v; save(); applique(); const y = scrollY; render(); scrollTo(0, y); };
ACT.expo = async () => { flush(); const txt = JSON.stringify(S); try { await navigator.clipboard.writeText(txt); toast("Progression copiée"); } catch (e) { $("#impz").hidden = false; const t = $("#impt"); t.value = txt; t.select(); toast("Copie ce texte"); } };
ACT.impo = () => { $("#impz").hidden = false; const t = $("#impt"); t.value = ""; t.focus(); };
/* réunit deux progressions : pour chaque carte ou question, on garde l'historique le plus long */
function fusion(a, b) {
  const plus = (x, y, n) => (!x ? y : !y ? x : n(y) > n(x) ? y : x); const o = Object.assign({}, a);
  o.cards = {}; new Set([...Object.keys(a.cards), ...Object.keys(b.cards)]).forEach((k) => (o.cards[k] = plus(a.cards[k], b.cards[k], (c) => c.n * 1e15 + c.d)));
  o.quiz = {}; new Set([...Object.keys(a.quiz), ...Object.keys(b.quiz)]).forEach((k) => (o.quiz[k] = plus(a.quiz[k], b.quiz[k], (q) => q.r + q.w)));
  o.chk = Object.assign({}, b.chk, a.chk); o.read = Object.assign({}, b.read, a.read);
  o.days = {}; new Set([...Object.keys(a.days), ...Object.keys(b.days)]).forEach((k) => { const x = a.days[k] || { c: 0, q: 0 }, y = b.days[k] || { c: 0, q: 0 }; o.days[k] = { c: Math.max(x.c, y.c), q: Math.max(x.q, y.q) }; });
  o.best = Object.assign({}, b.best); Object.keys(a.best).forEach((k) => (o.best[k] = Math.max(a.best[k], b.best[k] || 0)));
  return o;
}
ACT.impok = () => { let b; try { b = lire($("#impt").value.trim()); if (!/"cards"/.test($("#impt").value)) throw new Error(); } catch (e) { toast("Ce texte n’est pas une progression ÉcoFlash"); return; } S = fusion(S, b); flush(); render(); toast("Progressions réunies"); };
let razT = 0;
ACT.raz = (el) => { if (!razT) { el.textContent = "Appuie encore pour tout effacer"; razT = setTimeout(() => { razT = 0; if (el.isConnected) el.textContent = "Effacer ma progression"; }, 4000); return; } clearTimeout(razT); razT = 0; const g = S; S = Object.assign(defaults(), { exam: g.exam, goal: g.goal, look: g.look, calm: g.calm }); flush(); render(); toast("Progression effacée"); };

/* ---------- RECHERCHE ---------- */
let SIDX = null; const SR = { res: [], sel: 0 };
/* tout le texte d'un bloc de fiche, pour chercher aussi dans les paragraphes, listes et tableaux */
function texteBloc(b) {
  const l = []; const v = (x) => { if (typeof x === "string") l.push(x); else if (Array.isArray(x)) x.forEach(v); };
  switch (b.t) { case "ul": v(b.i); break; case "tb": v(b.rows); break; case "cmp": [b.l, b.r].forEach((s) => { v(s.title); v(s.items); }); break; case "tl": b.items.forEach((i) => v([i.d, i.h, i.p || ""])); break; case "ch": v(b.title || ""); b.steps.forEach((s) => v(Array.isArray(s) ? s.slice(0, 2) : s)); v(b.note || ""); break; case "ex": v(b.title || ""); if (Array.isArray(b.x)) b.x.forEach((x) => v(texteBloc(x))); else v(b.x); break; case "def": v([b.term, b.x, b.c || ""]); break; case "f": v([b.label, b.note || ""]); break; default: v(b.x || ""); }
  return l.filter(Boolean).join(". ");
}
function buildIdx() {
  SIDX = []; const add = (k, t, title, desc, go, x) => SIDX.push(Object.assign({ k, t, title: plain(title), desc: plain(desc), go, hay: norm(plain(title + " " + desc)), ht: norm(plain(title)) }, x));
  LEXIQUE.forEach((m, i) => add("Lexique", THM[m.t], m.m, m.x, "lexique", { anc: "mot-" + i, r: 1 }));
  THEMES.forEach((t) => {
    sections(t).filter((s) => s.h).forEach((s, i) => { add("Fiche", t, s.h.x, s.h.k || "", "t-" + t.id, { anc: "s" + i, r: 0 }); const e = SIDX[SIDX.length - 1]; e.txt = plain(s.b.map(texteBloc).join(" · ")); e.hay += " " + norm(e.txt); });
    t.fiche.forEach((b) => { if (b.t === "def") add("Définition", t, b.term, b.x, "t-" + t.id, { anc: "d-" + slug(b.term), r: 0 }); if (b.t === "f") add("Formule", t, b.label, b.f, "t-" + t.id, { anc: "f-" + slug(b.label), r: 1 }); if (b.t === "fig" && FIGMAP[b.id]) add("Schéma", t, FIGMAP[b.id].title, FIGMAP[b.id].cap, "t-" + t.id, { anc: "fig-" + b.id, r: 2 }); });
    t.keys.forEach((kv) => add("À retenir", t, kv[0], kv[1], "keys-" + t.subject, { r: 2 }));
    t.cards.forEach((c) => add("Carte", t, c.q, c.a, "t-" + t.id + "-cards", { card: c.id, r: 3 }));
    (t.exos || []).forEach((e, i) => add(t.exosLabel ? "Sujet" : "TD", t, e.title, e.intro, "t-" + t.id + "-exos", { anc: "td-" + i, r: 2 }));
  });
}
/* si le mot n'est que dans le corps de la fiche, montre le passage où il se trouve */
function extrait(x, tok) {
  const vu = norm(x.title + " " + x.desc); const m = x.txt && tok.find((k) => !vu.includes(k)); if (!m) return x.desc;
  const p = norm(x.txt).indexOf(m); if (p < 0) return x.desc;
  const a = Math.max(0, x.txt.lastIndexOf(" ", Math.max(0, p - 40))); return (a ? "… " : "") + x.txt.slice(a, p + 110).trim() + "…";
}
function srUpdate() {
  const q = norm($("#srq").value).trim(), box = $("#srl");
  if (!q) { SR.res = []; box.innerHTML = '<div class="vide">Un mot, un nom, une date : multiplicateur, Kondratiev, 1971…</div>'; return; }
  const tok = q.split(/\s+/), note = (x) => (x.ht === q ? 0 : x.ht.startsWith(q) ? 1 : x.ht.includes(q) ? 2 : x.txt && !tok.every((k) => norm(x.title + " " + x.desc).includes(k)) ? 3.500 : 3) * 10 + x.r;
  SR.res = SIDX.filter((x) => tok.every((k) => x.hay.includes(k))).sort((a, b) => note(a) - note(b)).slice(0, 40); SR.sel = 0;
  box.innerHTML = SR.res.length ? SR.res.map((x, i) => '<button class="srit s-' + (x.t ? x.t.subject : "") + (i === 0 ? " on" : "") + '" data-act="srgo" data-i="' + i + '"><small>' + x.k + (x.t ? " · " + court(x.t) : "") + "</small><b>" + esc(x.title) + "</b><span>" + esc(extrait(x, tok)) + "</span></button>").join("") : '<div class="vide">Rien pour « ' + esc($("#srq").value) + " ». Essaie un mot plus court.</div>"; box.scrollTop = 0;
}
function openSearch() { if (!SIDX) buildIdx(); fermeFeuille(); $("#sr").classList.add("on"); const i = $("#srq"); i.value = ""; srUpdate(); i.focus(); }
function closeSearch() { $("#sr").classList.remove("on"); }
ACT.search = () => openSearch();
ACT.srferme = () => closeSearch();
ACT.srgo = (el) => srGo(+el.dataset.i);
function srGo(i) { const x = SR.res[i]; if (!x) return; closeSearch(); if (x.card) { UI.focusCard = x.card; UI.listQ = ""; } if (x.anc) UI.ancre = x.anc; AFFICHE = ""; go(x.go); }
function srMove(d) { if (!SR.res.length) return; SR.sel = (SR.sel + d + SR.res.length) % SR.res.length; const l = $$(".srit"); l.forEach((e, i) => e.classList.toggle("on", i === SR.sel)); if (l[SR.sel]) l[SR.sel].scrollIntoView({ block: "nearest" }); }
