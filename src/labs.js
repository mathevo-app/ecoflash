/* ============ ÉcoFlash — atelier (multiplicateurs, IS-LM), formulaire, dates clés, recherche ============ */

/* ---------- MULTIPLICATEURS ---------- */
VIEWS.lab = (args) => (args[0] === "islm" ? labIslm() : labMult());

function multCalc(m) {
  const { c, t, m: mp, d, mode } = m;
  const r = Math.max(0, c * (1 - t) - mp);
  const first = mode === "inv" ? d : mode === "tax" ? c * d : (1 - c) * d;
  const total = first / (1 - r);
  return { r, first, total, rounds: Array.from({ length: 10 }, (_, n) => first * Math.pow(r, n)),
    kI: 1 / (1 - c), kO: 1 / (1 - c + mp), kG: 1 / (1 - c * (1 - t)), kT: -c / (1 - c * (1 - t)), kB: (1 - c) / (1 - c * (1 - t)) };
}
function labMult() {
  const m = UI.mult || (UI.mult = { c: 0.8, t: 0, m: 0, d: 1000, mode: "inv" });
  const sl = (k, label, min, max, step, fmt, hint) => '<div class="sl"><div class="sh"><span>' + md(label) + '</span><span class="v" id="v-' + k + '">' + fmt(m[k]) + '</span></div><input type="range" data-lab="mult" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + m[k] + '" aria-label="' + label + '"><small>' + hint + "</small></div>";
  const mode = (v, l) => '<button class="pick ' + (m.mode === v ? "on" : "") + '" data-act="mmode" data-v="' + v + '">' + l + "</button>";
  const html = top("<b>Multiplicateurs</b>", "macro") + '<div class="eyebrow">Atelier · Macroéconomie 1</div><h1 class="h1 md">Multiplicateurs <em>keynésiens</em></h1><p class="lede">Bouge les curseurs. Chaque barre est un tour de dépense : une part du revenu est épargnée, une part part en impôts, une part part en importations. Ce qui reste relance la production.</p>' +
    '<div class="lab"><div class="card"><div class="h3">Choc</div><div class="opts2" style="margin-bottom:22px">' + mode("inv", "Hausse de I, G ou X") + mode("tax", "Baisse d’impôts") + mode("bal", "Budget équilibré") + "</div>" +
    sl("c", "Propension à consommer c", 0.4, 0.95, 0.01, (v) => fr(v, 2), "Part du revenu supplémentaire qui est consommée.") +
    sl("t", "Taux d’imposition t", 0, 0.4, 0.01, (v) => fr(v, 2), "Part du revenu prélevée par l’État.") +
    sl("m", "Propension à importer m", 0, 0.3, 0.01, (v) => fr(v, 2), "Part du revenu supplémentaire dépensée en biens étrangers.") +
    sl("d", "Montant du choc", 100, 2000, 100, (v) => fr(v), "ΔI, ΔG, ΔX ou baisse de T₀ selon le mode.") + '</div><div><div class="kpis" id="mk"></div><div class="chart" id="mchart"></div><div class="note" id="mnote"></div></div></div>';
  return { html, cls: "s-macro", mount: drawMult };
}
ACT.mmode = (el) => { UI.mult.mode = el.dataset.v; $$("[data-act=mmode]").forEach((b) => b.classList.toggle("on", b === el)); drawMult(); };
function drawMult() {
  const m = UI.mult; const o = multCalc(m);
  const kpi = (cls, l, v, s) => '<div class="kpi ' + cls + '"><small>' + l + "</small><b>" + v + "</b><span>" + s + "</span></div>";
  const names = { inv: "ΔY = k·ΔI", tax: "ΔY = −k_T·ΔT", bal: "ΔY de budget équilibré" };
  $("#mk").innerHTML = kpi("hl", "Hausse du revenu ΔY", "+" + fr(o.total), names[m.mode]) + kpi("", "Multiplicateur du choc", fr(o.total / m.d, 2), "ΔY / montant") + kpi("", "k = 1/(1−c)", fr(o.kI, 2), "économie fermée, sans impôt") +
    kpi("", "k ouvert = 1/(s+m)", fr(o.kO, 2), "avec importations") + kpi("", "k_G", fr(o.kG, 2), "1/(1−c(1−t))") + kpi("", "k_T", fr(o.kT, 2), "−c/(1−c(1−t))") + kpi("", "Budget équilibré", fr(o.kB, 2), "(1−c)/(1−c(1−t))");
  const W = 600, H = 270, L = 44, R = 12, T = 30, B = 40, n = 10, bw = (W - L - R) / n; const mx = Math.max(o.first, 1);
  let bars = "", labs = "";
  o.rounds.forEach((v, i) => {
    const h = (H - T - B) * (v / mx); const x = L + i * bw + bw * 0.16; const y = H - B - h;
    bars += '<rect class="' + (i === 0 ? "first" : "") + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (bw * 0.68).toFixed(1) + '" height="' + Math.max(0, h).toFixed(1) + '" rx="5"/>';
    labs += '<text x="' + (x + bw * 0.34).toFixed(1) + '" y="' + (y - 7).toFixed(1) + '" text-anchor="middle">' + fr(v) + "</text><text x=\"" + (x + bw * 0.34).toFixed(1) + '" y="' + (H - B + 18) + '" text-anchor="middle">' + (i + 1) + "</text>";
  });
  let grid = ""; for (let k = 0; k <= 4; k++) { const yy = T + (H - T - B) * k / 4; grid += '<line class="gr" x1="' + L + '" x2="' + (W - R) + '" y1="' + yy + '" y2="' + yy + '"/><text x="' + (L - 8) + '" y="' + (yy + 4) + '" text-anchor="end">' + fr(mx * (1 - k / 4)) + "</text>"; }
  $("#mchart").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Hausse du revenu à chaque tour de dépense">' + grid + '<line class="ax" x1="' + L + '" x2="' + (W - R) + '" y1="' + (H - B) + '" y2="' + (H - B) + '"/><g class="bars">' + bars + "</g>" + labs +
    '<text x="' + (W / 2) + '" y="' + (H - 6) + '" text-anchor="middle">Tour de dépense</text></svg><div class="legend"><span><i style="background:var(--gold)"></i>1er tour : le choc initial</span><span><i style="background:var(--blue)"></i>Tours suivants : consommation induite</span></div>';
  const cum = o.rounds.reduce((a, b) => a + b, 0);
  $("#mnote").innerHTML = "À chaque tour, le revenu supplémentaire est multiplié par <b>c(1 − t) − m = " + fr(o.r, 2) + "</b>. Après 10 tours : <b>" + fr(cum) + "</b>, sur <b>" + fr(o.total) + "</b> au total. " +
    (m.mode === "tax" ? "Une baisse d’impôt passe d’abord par le revenu disponible : seul c × la baisse est dépensé au 1er tour, d’où |k_T| < k_G." : m.mode === "bal" ? "Haavelmo : G monte de ΔG (effet direct) et T monte de ΔT, ce qui retire c·ΔT à la demande. Net : (1 − c)·ΔG au 1er tour." : "Plus c est grand et plus m et t sont petits, plus le multiplicateur est fort.");
}

/* ---------- IS-LM ---------- */
const ISLM_TD = {
  td1: { c: 0.8, C0: 100, I0: 600, G: 0, b: 5000, M0: 1200, kap: 0.5, h: 10000, L0: 800 },
  td2: { c: 0.8, C0: 120, I0: 480, G: 0, b: 4000, M0: 1270, kap: 0.5, h: 10000, L0: 800 }
};
function islmSolve(p) {
  const k = 1 / (1 - p.c); const A = p.C0 + p.I0 + p.G;
  const Y = k * (A - p.b * (p.L0 - p.M0) / p.h) / (1 + k * p.b * p.kap / p.h); const i = (p.kap * Y + p.L0 - p.M0) / p.h;
  return { k, A, Y, i, I: p.I0 - p.b * i, C: p.c * Y + p.C0 };
}
function labIslm() {
  const st = UI.islm || (UI.islm = { p: Object.assign({}, ISLM_TD.td1), ref: Object.assign({}, ISLM_TD.td1) });
  const p = st.p;
  const sl = (k, label, min, max, step, fmt, hint) => '<div class="sl"><div class="sh"><span>' + md(label) + '</span><span class="v" id="v-' + k + '">' + fmt(p[k]) + '</span></div><input type="range" data-lab="islm" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + p[k] + '" aria-label="' + label + '"><small>' + hint + "</small></div>";
  const html = top("<b>IS-LM</b>", "macro") + '<div class="eyebrow">Atelier · Macroéconomie 1</div><h1 class="h1 md">IS-LM <em>interactif</em></h1><p class="lede">Les courbes pleines sont ta situation, les pointillés sont la référence. Les données de départ sont celles de ton TD n°1 : équilibre à Y = 2 000 et i = 6 %.</p>' +
    '<div class="row" style="margin-bottom:18px"><button class="btn sm" data-act="islmset" data-v="td1">TD 1</button><button class="btn sm" data-act="islmset" data-v="td2">TD 2</button><span class="sp"></span><button class="btn sm ghost" data-act="islmfix">Fixer comme référence</button><button class="btn sm ghost" data-act="islmreset">' + ic("refresh") + " Revenir à la référence</button></div>" +
    '<div class="row" style="margin-bottom:18px"><span class="chip">Scénarios</span><button class="btn sm" data-act="islmpol" data-v="fisc">Relance budgétaire +200</button><button class="btn sm" data-act="islmpol" data-v="mon">Relance monétaire +200</button><button class="btn sm" data-act="islmpol" data-v="mix">Policy mix</button><button class="btn sm" data-act="islmpol" data-v="trap">Trappe à liquidités</button></div>' +
    '<div class="lab"><div class="card"><div class="h3">Marché des biens (IS)</div>' + sl("c", "Propension à consommer c", 0.5, 0.9, 0.01, (v) => fr(v, 2), "Fixe le multiplicateur k = 1/(1−c).") + sl("I0", "Investissement autonome I₀", 300, 900, 10, fr, "Translate IS.") + sl("G", "Dépenses publiques G", 0, 500, 10, fr, "Translate IS.") + sl("b", "Sensibilité de I au taux b", 2000, 9000, 100, fr, "Plus b est grand, plus IS est plate.") +
    '<div class="h3" style="margin-top:24px">Marché monétaire (LM)</div>' + sl("M0", "Offre de monnaie M⁰", 800, 2000, 10, fr, "Translate LM.") + sl("kap", "Demande de transaction κ (M^T = κY)", 0.3, 0.8, 0.01, (v) => fr(v, 2), "Plus κ est grand, plus LM est raide.") + sl("h", "Sensibilité de la spéculation h", 4000, 40000, 500, fr, "Plus h est grand, plus LM est plate (trappe).") +
    '</div><div><div class="kpis" id="ik"></div><div class="chart" id="ichart"></div><div class="note" id="inote"></div></div></div>';
  return { html, cls: "s-macro", mount: drawIslm };
}
function drawIslm() {
  const st = UI.islm; const p = st.p, r = st.ref; const a = islmSolve(r), b = islmSolve(p);
  const W = 640, H = 400, L = 56, Rr = 20, T = 20, B = 46, YM = 4500, IM = 0.14;
  const X = (y) => L + (y / YM) * (W - L - Rr), Yp = (i) => T + (1 - i / IM) * (H - T - B);
  const curve = (fn) => { let d = "", on = false, last = null; for (let y = 0; y <= YM; y += 15) { const i = fn(y); if (i < 0 || i > IM) { continue; } d += (on ? "L" : "M") + X(y).toFixed(1) + "," + Yp(i).toFixed(1); on = true; last = [X(y), Yp(i)]; } return { d, last }; };
  const isF = (q) => (y) => ((q.C0 + q.I0 + q.G) - y * (1 - q.c)) / q.b;
  const lmF = (q) => (y) => (q.kap * y + q.L0 - q.M0) / q.h;
  let g = ""; for (let y = 0; y <= 4000; y += 1000) g += '<line class="gr" x1="' + X(y) + '" x2="' + X(y) + '" y1="' + T + '" y2="' + (H - B) + '"/><text x="' + X(y) + '" y="' + (H - B + 18) + '" text-anchor="middle">' + fr(y) + "</text>";
  for (let i = 0; i <= 0.14; i += 0.02) g += '<line class="gr" x1="' + L + '" x2="' + (W - Rr) + '" y1="' + Yp(i) + '" y2="' + Yp(i) + '"/><text x="' + (L - 8) + '" y="' + (Yp(i) + 4) + '" text-anchor="end">' + Math.round(i * 100) + " %</text>";
  const c0is = curve(isF(r)), c0lm = curve(lmF(r)), c1is = curve(isF(p)), c1lm = curve(lmF(p));
  const lab = (c, t, dx, dy) => (c.last ? '<text x="' + (c.last[0] + dx) + '" y="' + (c.last[1] + dy) + '" style="fill:' + (t === "IS" ? "var(--blue2)" : "var(--gold)") + ';font:700 15px var(--fb)">' + t + "</text>" : "");
  const inb = b.i >= 0 && b.i <= IM && b.Y >= 0 && b.Y <= YM; const ina = a.i >= 0 && a.i <= IM && a.Y >= 0 && a.Y <= YM;
  let eq = "";
  if (ina) eq += '<circle cx="' + X(a.Y) + '" cy="' + Yp(a.i) + '" r="6" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3" opacity=".6"/>';
  if (inb) eq += '<line class="guide" x1="' + X(b.Y) + '" x2="' + X(b.Y) + '" y1="' + Yp(b.i) + '" y2="' + (H - B) + '"/><line class="guide" x1="' + L + '" x2="' + X(b.Y) + '" y1="' + Yp(b.i) + '" y2="' + Yp(b.i) + '"/><circle class="pulse" cx="' + X(b.Y) + '" cy="' + Yp(b.i) + '" r="7"/><circle class="eq" cx="' + X(b.Y) + '" cy="' + Yp(b.i) + '" r="6"/>' +
    '<text x="' + (X(b.Y) + 12) + '" y="' + (Yp(b.i) - 10) + '" style="fill:#fff;font:600 12px var(--fm)">Y* = ' + fr(b.Y) + "</text>";
  $("#ichart").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Courbes IS et LM">' + g + '<line class="ax" x1="' + L + '" x2="' + (W - Rr) + '" y1="' + (H - B) + '" y2="' + (H - B) + '"/><line class="ax" x1="' + L + '" x2="' + L + '" y1="' + T + '" y2="' + (H - B) + '"/>' +
    '<path class="is ghost" d="' + c0is.d + '"/><path class="lm ghost" d="' + c0lm.d + '"/><path class="is" d="' + c1is.d + '"/><path class="lm" d="' + c1lm.d + '"/>' + lab(c1is, "IS", 6, 14) + lab(c1lm, "LM", -26, 4) + eq +
    '<text x="' + (W / 2) + '" y="' + (H - 6) + '" text-anchor="middle">Revenu Y</text><text x="14" y="' + (H / 2) + '" transform="rotate(-90 14 ' + H / 2 + ')" text-anchor="middle">Taux d’intérêt i</text></svg>' +
    '<div class="legend"><span><i style="background:var(--blue)"></i>IS</span><span><i style="background:var(--gold)"></i>LM</span><span><i style="background:rgba(255,255,255,.4)"></i>pointillés : référence</span></div>';
  const dY = b.Y - a.Y, di = b.i - a.i; const sg = (v, d) => (v > 0 ? "+" : v < 0 ? "−" : "") + fr(Math.abs(v), d);
  const kpi = (cls, l, v, s) => '<div class="kpi ' + cls + '"><small>' + l + "</small><b>" + v + "</b><span>" + s + "</span></div>";
  $("#ik").innerHTML = kpi("hl", "Revenu d’équilibre Y*", fr(b.Y), Math.abs(dY) > 0.5 ? sg(dY, 0) + " vs référence" : "= référence") + kpi("hl", "Taux d’équilibre i*", fr(b.i * 100, 2) + " %", Math.abs(di) > 0.00005 ? sg(di * 100, 2) + " pt" : "= référence") + kpi("", "Investissement I*", fr(b.I), "I₀ − b·i*") + kpi("", "Consommation C*", fr(b.C), "cY* + C₀") + kpi("", "Multiplicateur k", fr(b.k, 2), "1/(1−c)");
  const A1 = p.C0 + p.I0 + p.G, A0 = r.C0 + r.I0 + r.G; const L1 = [];
  if (Math.abs(A1 - A0) > 0.5) L1.push(A1 > A0 ? "Les dépenses autonomes augmentent : <b>IS se déplace vers la droite</b>." : "Les dépenses autonomes baissent : <b>IS se déplace vers la gauche</b>.");
  if (p.c !== r.c) L1.push("c passe de " + fr(r.c, 2) + " à " + fr(p.c, 2) + " : k passe de " + fr(a.k, 2) + " à " + fr(b.k, 2) + ", <b>IS pivote</b>.");
  if (p.b !== r.b) L1.push(p.b > r.b ? "L’investissement réagit plus au taux : <b>IS devient plus plate</b>." : "L’investissement réagit moins au taux : <b>IS devient plus raide</b>.");
  if (p.M0 !== r.M0) L1.push(p.M0 > r.M0 ? "L’offre de monnaie augmente : <b>LM se déplace vers la droite</b>." : "L’offre de monnaie baisse : <b>LM se déplace vers la gauche</b>.");
  if (p.kap !== r.kap) L1.push(p.kap > r.kap ? "La demande de transaction est plus sensible au revenu : <b>LM devient plus raide</b>." : "<b>LM devient plus plate</b> (demande de transaction moins sensible au revenu).");
  if (p.h !== r.h) L1.push(p.h > r.h ? "La spéculation est plus sensible au taux : <b>LM devient plus plate</b>. À l’extrême, c’est la trappe à liquidités : la monnaie n’a plus d’effet sur i." : "La spéculation est moins sensible au taux : <b>LM devient plus raide</b>.");
  if (A1 > A0 && di > 0.0004) L1.push("<b>Effet d’éviction</b> : le taux monte de " + fr(di * 100, 2) + " pt, l’investissement recule de " + fr(a.I - b.I) + " et limite le gain : ΔY = " + sg(dY, 0) + " au lieu de " + sg(a.k * (A1 - A0), 0) + " sans éviction.");
  if (!L1.length) L1.push("Aucun changement par rapport à la référence. Bouge un curseur ou choisis un scénario.");
  if (!inb) L1.push("<b>Hors du cadre du graphique</b> : l’équilibre sort des échelles (i < 0 ou i > 14 %).");
  $("#inote").innerHTML = L1.join("<br>");
}
const ISLM_KEYS = ["c", "I0", "G", "b", "M0", "kap", "h"];
function islmSync() { const p = UI.islm.p; ISLM_KEYS.forEach((k) => { const i = $('[data-lab=islm][data-k="' + k + '"]'); if (i) { i.value = p[k]; const v = $("#v-" + k); if (v) v.textContent = k === "c" || k === "kap" ? fr(p[k], 2) : fr(p[k]); } }); drawIslm(); }
ACT.islmset = (el) => { const q = Object.assign({}, ISLM_TD[el.dataset.v]); UI.islm = { p: q, ref: Object.assign({}, q) }; islmSync(); };
ACT.islmfix = () => { UI.islm.ref = Object.assign({}, UI.islm.p); drawIslm(); toast("Référence mise à jour"); };
ACT.islmreset = () => { UI.islm.p = Object.assign({}, UI.islm.ref); islmSync(); };
ACT.islmpol = (el) => {
  const p = Object.assign({}, UI.islm.ref); const v = el.dataset.v;
  if (v === "fisc" || v === "mix") p.G = Math.min(500, p.G + 200);
  if (v === "mon" || v === "mix") p.M0 = Math.min(2000, p.M0 + 200);
  if (v === "trap") p.h = 40000;
  UI.islm.p = p; islmSync();
};

/* ---------- FORMULAIRE ---------- */
VIEWS.formulas = () => {
  const groups = themesOf("macro").map((t) => ({ t, fs: t.fiche.filter((b) => b.t === "f") })).filter((g) => g.fs.length);
  const html = top("<b>Formulaire</b>", "macro") + '<div class="eyebrow">Macroéconomie 1</div><h1 class="h1 md">Toutes les <em>formules</em></h1><p class="lede">Une page à relire avant l’examen. Filtre par mot-clé.</p><input class="search" id="fq" placeholder="Filtrer : multiplicateur, IS, solde…" autocomplete="off" style="margin-bottom:22px">' +
    groups.map((g) => '<div class="fgroup"><div class="h3">' + esc(g.t.num + " · " + g.t.title) + "</div>" + g.fs.map((b) => '<div class="frow" data-s="' + esc(norm(b.label + " " + b.f + " " + (b.note || ""))) + '"><div class="fn">' + esc(b.label) + (b.note ? "<small>" + md(b.note) + "</small>" : "") + '</div><div class="fv">' + fm(b.f) + "</div></div>").join("") + "</div>").join("");
  return { html, cls: "s-macro", mount() { const i = $("#fq"); i.addEventListener("input", () => { const q = norm(i.value); $$(".frow").forEach((r) => (r.style.display = !q || r.dataset.s.includes(q) ? "" : "none")); }); } };
};

/* ---------- TOUS LES SCHÉMAS ---------- */
VIEWS.figs = (args) => {
  const sid = SUB[args[0]] ? args[0] : "macro";
  const seg = '<div class="row" style="margin-bottom:20px"><div class="seg">' + SUBJECTS.map((s) => '<button class="' + (s.id === sid ? "on" : "") + '" data-go="figs-' + s.id + '">' + s.short + "</button>").join("") + "</div></div>";
  const groups = themesOf(sid).map((t) => { const fs = FIGS.filter((f) => f.th === t.id); return fs.length ? '<div class="h3" style="margin-top:28px">' + esc(t.num + " · " + t.title) + '</div><div class="figgrid">' + fs.map(figHtml).join("") + "</div>" : ""; }).join("");
  const html = top("<b>Schémas</b>", sid) + '<div class="eyebrow">' + esc(SUB[sid].name) + '</div><h1 class="h1 md">Comprendre <em>en un dessin</em></h1><p class="lede">Lis le schéma, cache-le, redessine-le de mémoire sur un brouillon.</p>' + seg + groups;
  return { html, cls: "s-" + sid };
};

/* ---------- DATES ET CHIFFRES ---------- */
VIEWS.keys = (args) => {
  const sid = SUB[args[0]] ? args[0] : "intro"; const s = SUB[sid];
  const html = top("<b>" + (sid === "intro" ? "Dates et chiffres" : "Formules clés") + "</b>", sid) + '<div class="eyebrow">' + esc(s.name) + '</div><h1 class="h1 md">' + (sid === "intro" ? "Dates, durées et <em>noms</em>" : "L’essentiel en <em>une page</em>") + '</h1><p class="lede">Tout ce qui se récite. Active le mode test pour masquer les réponses et touche une ligne pour la révéler.</p>' +
    '<div class="row" style="margin-bottom:18px"><div class="seg"><button class="on" data-act="keymode" data-v="show">Tout voir</button><button data-act="keymode" data-v="hide">Mode test</button></div></div><div class="stack" id="keys">' +
    themesOf(sid).map((t) => '<div class="keybox"><h4>' + esc(t.num + " · " + t.title) + "</h4>" + t.keys.map((k) => '<div class="keyrow" data-act="keyrev"><div class="kk">' + md(k[0]) + '</div><div class="kv">' + md(k[1]) + "</div></div>").join("") + "</div>").join("") + "</div>";
  return { html, cls: "s-" + sid };
};
ACT.keymode = (el) => { $$("[data-act=keymode]").forEach((b) => b.classList.toggle("on", b === el)); $("#keys").classList.toggle("hide", el.dataset.v === "hide"); $$(".keyrow").forEach((r) => r.classList.remove("rev")); };
ACT.keyrev = (el) => el.classList.toggle("rev");

/* ---------- RECHERCHE ---------- */
let SIDX = null; let SR = { res: [], sel: 0 };
function buildIdx() {
  SIDX = [];
  THEMES.forEach((t) => {
    t.cards.forEach((c) => SIDX.push({ k: "Carte", t, title: plain(c.q), desc: plain(c.a), go: "t-" + t.id + "-cards", card: c.id, hay: norm(plain(c.q + " " + c.a)) }));
    t.keys.forEach((kv) => SIDX.push({ k: "À retenir", t, title: plain(kv[0]), desc: plain(kv[1]), go: "keys-" + t.subject, hay: norm(plain(kv[0] + " " + kv[1])) }));
    t.fiche.forEach((b) => {
      if (b.t === "def") SIDX.push({ k: "Définition", t, title: b.term, desc: plain(b.x), go: "t-" + t.id, hay: norm(b.term + " " + plain(b.x)) });
      if (b.t === "f") SIDX.push({ k: "Formule", t, title: b.label, desc: b.f, go: t.subject === "macro" ? "formulas" : "t-" + t.id, hay: norm(b.label + " " + b.f) });
    });
  });
}
function srUpdate() {
  const q = norm($("#srq").value).trim(); const box = $("#srl");
  if (!q) { SR.res = []; box.innerHTML = '<div class="srempty">Tape un mot : « multiplicateur », « Kondratiev », « trappe »…</div>'; return; }
  const tok = q.split(/\s+/);
  SR.res = SIDX.filter((x) => tok.every((tk) => x.hay.includes(tk))).sort((a, b) => (norm(a.title).includes(q) ? 0 : 1) - (norm(b.title).includes(q) ? 0 : 1)).slice(0, 30); SR.sel = 0;
  box.innerHTML = SR.res.length ? SR.res.map((x, i) => '<button class="srit s-' + x.t.subject + (i === 0 ? " on" : "") + '" data-act="srgo" data-i="' + i + '"><span class="k">' + x.k + " · " + SUB[x.t.subject].short + " · " + x.t.num + '</span><span class="t">' + esc(x.title) + '</span><span class="d">' + esc(x.desc) + "</span></button>").join("") : '<div class="srempty">Rien trouvé pour « ' + esc($("#srq").value) + " ».</div>";
}
function openSearch() { if (!SIDX) buildIdx(); const s = $("#sr"); s.classList.add("on"); const i = $("#srq"); i.value = ""; srUpdate(); setTimeout(() => i.focus(), 30); }
function closeSearch() { const s = $("#sr"); if (s) s.classList.remove("on"); }
ACT.search = () => openSearch();
ACT.srgo = (el) => srGo(+el.dataset.i);
function srGo(i) { const x = SR.res[i]; if (!x) return; closeSearch(); if (x.card) { UI.focusCard = x.card; UI.listQ = ""; } go(x.go); }
function srMove(d) { if (!SR.res.length) return; SR.sel = (SR.sel + d + SR.res.length) % SR.res.length; $$(".srit").forEach((e, i) => e.classList.toggle("on", i === SR.sel)); const e = $$(".srit")[SR.sel]; if (e) e.scrollIntoView({ block: "nearest" }); }
