/* ============ ÉcoFlash — routage et vues (accueil, matière, thème) ============ */
const VIEWS = {};
const ACT = {};
const UI = { listQ: "", focusCard: null, ancre: null };
let ROUTE = (location.hash || "").slice(1) || "home";
let AFFICHE = "";
const DEFIL = {}; // position de lecture par page, rendue quand on revient en arrière

function parseRoute() { const parts = decodeURIComponent(ROUTE).split("-"); return { name: parts[0], args: parts.slice(1), raw: ROUTE }; }
function go(r, revenir) {
  DEFIL[ROUTE] = window.scrollY; ROUTE = r;
  try { if ((location.hash || "").slice(1) !== r) location.hash = r; } catch (e) { /* pas de hash dans ce cadre */ }
  render(revenir);
}
const numOf = (t) => (t.num.match(/\d+/) || [t.sig || t.num[0]])[0];
const court = (t) => SUB[t.subject].short + " · " + t.num;

/* ---------- menus ---------- */
const NAV = [["home", "home", "Accueil"], ["macro", "trend", "Macroéconomie 1", "--enc"], ["intro", "globe", "Intro éco", "--gold"], "Réviser", ["session", "bolt", "Séance du jour"], ["exam", "timer", "Examen blanc"], ["play-quiz-all-err", "target", "Mes erreurs"],
  "Retrouver", ["figs-macro", "sigma", "Schémas"], ["formulas", "calc", "Formules"], ["keys-intro", "cal", "Dates et frise"], ["lexique", "book", "Lexique"], "Manipuler", ["lab-islm", "sliders", "Courbes IS-LM"], ["lab-mult", "coins", "Multiplicateur"]];
function menus() {
  $("#nav").innerHTML = NAV.map((n) => (typeof n === "string" ? '<div class="t">' + n + "</div>" : '<a href="#' + n[0] + '" data-go="' + n[0] + '" data-nav="' + n[0].split("-")[0] + (n[0].startsWith("play") ? "err" : n[0].startsWith("lab") ? n[0].slice(3) : "") + '"' + (n[3] ? ' style="--navc:var(' + n[3] + ')"' : "") + ">" + ic(n[1]) + n[2] + "</a>")).join("");
  $("#bottom").innerHTML = [["home", "home", "Accueil"], ["macro", "trend", "Macro", "--blue2"], ["intro", "globe", "Intro éco", "--gold"], ["session", "bolt", "Séance"], ["exam", "timer", "Examen"]].map((n) => '<a href="#' + n[0] + '" data-go="' + n[0] + '" data-nav="' + n[0] + '"' + (n[3] ? ' style="--navc:var(' + n[3] + ')"' : "") + ">" + ic(n[1]) + n[2] + "</a>").join("");
}
function majNav(r) {
  let on = r.name;
  if (r.name === "t") on = THM[r.args[0]] ? THM[r.args[0]].subject : "home";
  else if (r.name === "play") { const sc = r.args[1]; on = r.args[2] === "err" ? "playerr" : THM[sc] ? THM[sc].subject : SUB[sc] ? sc : "session"; }
  else if (r.name === "lab") on = "lab" + (r.args[0] === "islm" ? "-islm" : "-mult");
  else if (r.name === "examrun") on = "exam";
  $$("[data-nav]").forEach((a) => { const oui = a.dataset.nav === on; a.classList.toggle("on", oui); if (oui) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
}
function top(titre, retour) {
  const d = daysToExam(), s = streak(), acc = !titre;
  return '<div class="top' + (retour ? " retour" : "") + '">' + (retour ? '<button class="ib" data-back="' + retour + '" aria-label="Retour">' + ic("back") + "</button>" : "") +
    (acc ? '<a class="brand" href="#home" data-go="home"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 30.500 14 23l7.500 4.500L31 16" stroke-linecap="round" stroke-linejoin="round"/><circle cx="34" cy="11.500" r="4.200" fill="#f4b41a" stroke="none"/></svg>ÉcoFlash</a>' : '<div class="ou">' + titre + "</div>") + '<div class="sp"></div>' +
    (s ? '<span class="jb ser" title="' + pl(s, "jour") + ' d’affilée avec au moins une réponse">' + ic("flame") + s + "</span>" : "") +
    (!acc && d >= 0 ? '<button class="jb" data-go="reglages" title="Partiels : changer la date">' + (d === 0 ? "Jour J" : "J−" + d) + "</button>" : "") +
    '<button class="ib" data-act="search" aria-label="Chercher">' + ic("search") + "</button>" + '<button class="ib" data-go="reglages" aria-label="Réglages">' + ic("gear") + "</button></div>";
}

/* ---------- affichage d'une page ---------- */
let NETTOIE = null;
function render(revenir) {
  stopTimers(); if (NETTOIE) { NETTOIE(); NETTOIE = null; } fermeFeuille();
  const r = parseRoute();
  const out = (VIEWS[r.name] || VIEWS.home)(r.args) || VIEWS.home([]);
  const main = $("#main"); const meme = AFFICHE === r.raw;
  document.body.classList.toggle("jeu", !!out.jeu); $("#lu").hidden = true;
  main.innerHTML = '<div class="view ' + (out.cls || "") + '">' + out.html + "</div>";
  document.title = (out.titre ? out.titre + " · " : "") + "ÉcoFlash";
  if (!meme) window.scrollTo(0, revenir ? DEFIL[r.raw] || 0 : 0);
  AFFICHE = r.raw;
  if (out.mount) NETTOIE = out.mount() || null;
  animer(main); majNav(r);
  if (UI.ancre) { const a = document.getElementById(UI.ancre); UI.ancre = null; if (a) { const s = a.closest(".sec"); if (s) s.classList.add("open"); a.scrollIntoView({ block: "center" }); a.classList.add("repere"); } }
  UI.focusCard = null;
}

/* ---------- blocs de fiche ---------- */
const etiq = (icone, txt) => '<div class="l">' + ic(icone) + txt + "</div>";
function tableau(b) {
  const L = (c) => plain(c).length, autres = Math.max(...b.rows.map((r) => Math.max(...r.slice(1).map(L))));
  /* sur téléphone, un tableau aux cellules longues s'empile ; si seule la première colonne est longue, il reste un tableau */
  const long = autres > 24 || (b.rows.some((r) => L(r[0]) > 24) && (autres > 12 || b.head.length > 3)); const tit = b.head.some((h) => h);
  const deux = b.head.length === 2, etq = (h) => plain(h) + (/[?…]$/.test(h) ? " " : NB + ": ");
  return '<div class="tblw"><table class="tbl' + (long ? " empile" : "") + (deux ? " deuxc" : "") + (b.head[1] ? "" : " seul") + '">' + (tit ? "<thead><tr>" + b.head.map((h) => "<th>" + md(h) + "</th>").join("") + "</tr></thead>" : "") + "<tbody>" +
    b.rows.map((r) => "<tr>" + r.map((c, i) => "<td" + (long && i && !deux && b.head[i] ? ' data-l="' + esc(etq(b.head[i])) + '"' : "") + ">" + md(!i || deux || /\?$/.test(b.head[i]) ? maj1(c) : c) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";
}
const maj1 = (s) => String(s).replace(/^(\*{0,2})(à(?= )|[a-zà-ÿœ](?=[a-zà-ÿœ’]))/, (m, a, c) => a + c.toUpperCase());
function blk(b) {
  switch (b.t) {
    case "fig": { const f = FIGMAP[b.id]; return f ? figHtml(f) : ""; }
    case "p": return "<p>" + md(b.x) + "</p>";
    case "ul": return "<ul>" + b.i.map((x) => "<li>" + md(x) + "</li>").join("") + "</ul>";
    case "def": return '<div class="bl def" id="d-' + slug(b.term) + '">' + etiq("book", "Définition") + '<div class="q">' + md(b.term) + "</div><div>" + md(b.x) + "</div>" + (b.c ? '<div class="clair"><b>En clair :</b> ' + md(b.c) + "</div>" : "") + "</div>";
    case "f": return '<div class="bl fml" id="f-' + slug(b.label) + '"><div class="l">' + md(b.label) + "</div>" + mx(b.f, "big") + (b.note ? '<div class="nt">' + md(b.note) + "</div>" : "") + (b.leg ? '<dl class="leg">' + b.leg.map((l) => "<dt>" + mx(l[0]) + "</dt><dd>" + md(l[1]) + "</dd>").join("") + "</dl>" : "") + "</div>";
    case "tb": return tableau(b);
    case "cmp": return '<div class="cmp">' + [b.l, b.r].map((s) => "<div><h3>" + md(s.title) + '</h3><ul class="lst">' + s.items.map((x) => "<li>" + md(x) + "</li>").join("") + "</ul></div>").join("") + "</div>";
    case "tl": return '<div class="tl">' + b.items.map((it) => '<div><div class="d">' + md(it.d) + '</div><div class="h">' + md(it.h) + "</div>" + (it.p ? '<div class="x">' + md(it.p) + "</div>" : "") + "</div>").join("") + "</div>";
    case "ch": return '<div class="chn">' + (b.title ? '<div class="ti">' + md(b.title) + "</div>" : "") + "<ol>" + b.steps.map((s) => (typeof s === "string" ? [s] : s)).map((s) => '<li class="' + (s[2] || "") + '">' + md(s[0]) + (s[1] ? "<small>" + md(s[1]) + "</small>" : "") + "</li>").join("") + "</ol>" + (b.note ? '<div class="nt">' + md(b.note) + "</div>" : "") + "</div>";
    case "ex": return '<div class="bl exm">' + etiq("coins", "Exemple" + (b.title ? " : " + md(b.title) : "")) + (Array.isArray(b.x) ? '<div class="corps">' + b.x.map(blk).join("") + "</div>" : "<div>" + md(b.x) + "</div>") + "</div>";
    case "src": return '<div class="bl srcv">' + etiq("quiz", "À vérifier avec le prof") + md(b.x) + "</div>";
    case "co": { const k = { tip: ["bulb", "À retenir"], trap: ["warn", "Le piège"], warn: ["info", "Attention"] }[b.kind]; return '<div class="bl ' + b.kind + '">' + etiq(k[0], k[1]) + md(b.x) + "</div>"; }
  }
  return "";
}
const slug = (s) => norm(plain(s)).replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 40);

/* ---------- lexique : premier emploi d'un mot technique dans chaque partie, souligné et cliquable ---------- */
let LEXRE = null; const LEXI = {};
function lexPrepare() {
  const alt = []; LEXIQUE.forEach((m, i) => { m.f.split("|").forEach((f) => alt.push([f, i])); LEXI[slug(m.m)] = m; });
  alt.sort((a, b) => b[0].length - a[0].length);
  LEXRE = { re: new RegExp("(^|[^A-Za-zÀ-ÿœŒ0-9-])(" + alt.map((a) => "(?:" + a[0] + ")").join("|") + ")(?![A-Za-zÀ-ÿœŒ0-9-])", "i"), alt: alt.map((a) => [new RegExp("^(?:" + a[0] + ")$", "i"), a[1]]) };
}
function motsLexique(racine, vus = new Set(), max = 99) {
  if (!LEXRE) lexPrepare();
  const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.nodeValue.trim().length < 3 || n.parentElement.closest(".mx,.lx,button,a,h2,h3,.q,svg,.srcv,.fml > .l,th") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  const l = []; while (w.nextNode()) l.push(w.currentNode);
  let nb = 0;
  for (let n of l) {
    let garde = 0, dep = 0;
    while (n && nb < max && garde++ < 12) {
      const m = n.nodeValue.slice(dep).match(LEXRE.re); if (!m) break;
      const mot = m[2], pos = dep + m.index + m[1].length; const a = LEXRE.alt.find((x) => x[0].test(mot));
      if (!a || vus.has(a[1])) { dep = pos + mot.length; continue; }
      vus.add(a[1]); nb++;
      const suite = n.splitText(pos); const reste = suite.splitText(mot.length);
      const b = document.createElement("span"); b.className = "lx"; b.tabIndex = 0; b.setAttribute("role", "button"); b.setAttribute("aria-label", mot + " : voir la définition"); b.dataset.act = "lx"; b.dataset.i = a[1]; b.textContent = mot; suite.replaceWith(b); n = reste; dep = 0;
    }
  }
}
function motHtml(m) { return "<p>" + md(m.x) + "</p>" + (m.e ? '<div class="bl exm">' + etiq("coins", "Exemple") + md(m.e) + "</div>" : ""); }
let AVANT = null;
ACT.lx = (el, e) => { e.stopPropagation(); const m = LEXIQUE[+el.dataset.i]; AVANT = el; $("#feuillec").innerHTML = '<button class="ib fer" data-act="lxf" aria-label="Fermer">' + ic("x") + "</button><h2>" + md(m.m) + "</h2>" + motHtml(m) + '<div class="row" style="margin-top:14px"><button class="lien" data-act="lxvoir" data-i="' + el.dataset.i + '">Voir dans le lexique ' + ic("chev") + "</button></div>"; $("#feuille").classList.add("on"); const f = $("#feuillec .fer"); if (f) f.focus({ preventScroll: true }); };
function fermeFeuille() { const f = $("#feuille"); if (f && f.classList.contains("on")) { f.classList.remove("on"); if (AVANT && AVANT.isConnected) AVANT.focus({ preventScroll: true }); AVANT = null; } }
ACT.lxf = fermeFeuille;
ACT.lxvoir = (el) => { UI.ancre = "mot-" + el.dataset.i; go("lexique"); };

/* ---------- ACCUEIL ---------- */
const dateLongue = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }).replace(/\b1 /, "1er ");
function raison(t, x) {
  const rate = t.quiz.filter((q) => S.quiz[q.id] && !S.quiz[q.id].last).length;
  if (!x.read && !x.cs && !x.qs && !x.todo) return "Pas encore commencé";
  if (rate) return pl(rate, "question") + " à refaire";
  if (x.due) return pl(x.due, "carte") + " à revoir";
  if (!x.read) return "Fiche à lire";
  if (x.cs < x.ctot) return pl(x.ctot - x.cs, "carte") + " jamais vues".slice(0, x.ctot - x.cs > 1 ? 12 : 11);
  if (x.qs < x.qtot) return pl(x.qtot - x.qs, "question") + " à découvrir";
  return x.pct + " % maîtrisé";
}
const ONGLET = { fiche: "fiche", todo: "à savoir", cards: "cartes", quiz: "QCM", exos: "exercices" };
function carteMatiere(s) {
  const st = scopeStats(s.id);
  return '<button class="mat s-' + s.id + '" data-go="' + s.id + '">' + rosace(s.id) + "<h2>" + esc(s.name) + '</h2><div class="pc">' + st.pct + NB + "%</div><p>" + esc(s.blurb) + "</p>" + bar(st.pct) + '<div class="d">' + pl(st.lus, "fiche lue", "fiches lues") + " sur " + st.themes + " · " + st.cm + "/" + st.ctot + " cartes sues</div></button>";
}
const outil = (o) => '<button class="ou1" data-go="' + o[0] + '">' + ic(o[1]) + "<div><b>" + o[2] + "</b></div><span>" + o[3] + "</span></button>";
VIEWS.home = () => {
  const j = daysToExam(), plan = sessionPlan("all"), act = actOf(today()), but = S.goal, jours = lastDays(7), mx7 = Math.max(but, ...jours.map((d) => d.v)), s = streak();
  const sem = jours.map((d, i) => '<div class="' + (d.v >= but ? "a ok " : d.v ? "a " : "") + (i === 6 ? "auj" : "") + '" title="' + pl(d.v, "réponse") + '"><i style="height:' + Math.max(5, Math.round((32 * d.v) / mx7)) + 'px"></i>' + "DLMMJVS"[d.j] + "</div>").join("");
  const prio = SUBJECTS.flatMap((m) => themesOf(m.id).map((t) => ({ t, x: themeStats(t) })).sort((a, b) => a.x.pct - b.x.pct).slice(0, 2));
  const err = THEMES.flatMap((t) => t.quiz).filter((q) => S.quiz[q.id] && !S.quiz[q.id].last).length;
  const der = S.last && S.last.r ? parse2(S.last.r) : null;
  const n = plan.cards.length + plan.quiz.length;
  const html = top() + '<header class="band accueil">' + rosace("home") +
    (j > 1 ? '<div class="jours"><b>J−' + j + "</b><span>avant les partiels<br>du " + dateLongue(S.exam) + "</span></div>" : j === 1 ? '<div class="jours"><b>Demain</b></div>' : j === 0 ? '<div class="jours"><b>Jour J</b><span>relis l’essentiel,<br>puis ferme tout</span></div>' : '<h1>Les partiels sont passés.</h1><p class="sub">Change la date dans les réglages pour la prochaine session.</p>') +
    '<p class="plan">' + (n ? "Aujourd’hui : " + [plan.cards.length ? pl(plan.cards.length, "carte") : "", plan.quiz.length ? pl(plan.quiz.length, "question") : ""].filter(Boolean).join(" et ") + ", environ " + plan.min + NB + "min." : "Rien à revoir maintenant : teste-toi avec un examen blanc.") + "</p>" +
    '<div class="row"><button class="btn l or" data-go="' + (n ? "session" : "exam") + '">' + (n ? "Commencer la séance" : "Examen blanc") + "</button>" + (n ? '<button class="btn l" data-go="exam">Examen blanc</button>' : "") + "</div></header>" +
    '<section class="jourbar"><div><div class="t">' + (act >= but ? "Objectif du jour atteint : " + pl(act, "réponse") : pl(act, "réponse") + " sur " + but + " aujourd’hui") + '</div><div style="margin-top:9px">' + bar((100 * act) / but, act >= but ? "ok" : "") + '</div></div><div class="sem" role="img" aria-label="Réponses des 7 derniers jours">' + sem + "</div>" + (s > 1 ? '<div class="mu petit">' + pl(s, "jour") + " d’affilée</div>" : "") + "</section>" +
    (der ? '<div class="liste" style="border:0"><button class="li s-' + der.t.subject + '" data-go="' + S.last.r + '"><span class="ico">' + ic("book") + "</span><span><b>Reprendre : " + esc(der.t.title) + "</b><small>" + court(der.t) + ", " + ONGLET[der.o] + "</small></span>" + ic("chev") + "</button></div>" : "") +
    '<div class="mats">' + SUBJECTS.map(carteMatiere).join("") + "</div>" +
    '<h2 class="tt">À travailler d’abord</h2><div class="liste deux">' + prio.map((o) => '<button class="li s-' + o.t.subject + '" data-go="t-' + o.t.id + '">' + rosp(o.t.id, o.x.pct, 46, numOf(o.t)) + "<span><b>" + esc(o.t.title) + "</b><small>" + court(o.t) + " · " + raison(o.t, o.x) + "</small></span>" + ic("chev") + "</button>").join("") + "</div>" +
    '<h2 class="tt">Réviser autrement</h2><div class="outils">' + [["figs-macro", "sigma", "Schémas", "Chaque mécanisme en un dessin"], ["lexique", "book", "Lexique", LEXIQUE.length + " mots expliqués simplement"], ["keys-intro", "cal", "Dates et frise", "À connaître par cœur, avec mode test"], ["formulas", "calc", "Formules", "Avec le sens de chaque lettre"], ["lab-islm", "sliders", "Courbes IS-LM", "Bouge IS et LM, lis l’effet"], ["lab-mult", "coins", "Multiplicateur", "Suis 1 € tour après tour"], ["play-quiz-all-err", "target", "Mes erreurs", err ? pl(err, "question") + " à refaire" : "Aucune pour l’instant"], ["verifier", "quiz", "À vérifier", "Points du cours à confirmer"]].map(outil).join("") + "</div>" +
    '<div class="manque">' + ic("info") + "<div><b>Ce qui manque encore :</b> en Macro, le chapitre 5 et les diapos des chapitres 1 et 4 ; en Intro éco, la séance 8. Dès que les PDF sont dans ton dossier Économie, on peut les ajouter.</div></div>";
  return { html };
};
function parse2(r) { const p = r.split("-"); const t = THM[p[1]]; return p[0] === "t" && t ? { t, o: ONGLET[p[2]] ? p[2] : "fiche" } : null; }

/* ---------- MATIÈRE ---------- */
function vueMatiere(id) {
  const s = SUB[id], st = scopeStats(id), m = MANQUE[id];
  const lignes = s.themes.map((tid) => {
    const t = THM[tid], x = themeStats(t);
    return '<button class="ch1" data-go="t-' + t.id + '">' + rosp(t.id, x.pct, 64, numOf(t)) + "<div><h2>" + esc(t.title) + "</h2><p>" + md(t.tag) + '</p><div class="av">' + (x.read ? '<span class="f">' + ic("check") + "fiche lue</span>" : "") + "<span>" + x.cm + "/" + x.ctot + " cartes</span><span>" + x.qc + "/" + x.qtot + " QCM</span>" + (x.due ? '<span class="r">' + x.due + " à revoir</span>" : "") + "</div></div></button>";
  }).join("");
  const outils = id === "macro" ? [["figs-macro", "sigma", "Schémas", "Tous ceux de la matière"], ["lab-islm", "sliders", "Courbes IS-LM", "Données de tes deux TD"], ["lab-mult", "coins", "Multiplicateur", "k, k_G, k_T et Haavelmo"], ["formulas", "calc", "Formules", "Une page à relire"]] : [["figs-intro", "sigma", "Schémas", "Tous ceux de la matière"], ["keys-intro", "cal", "Dates et frise", "Avec mode test"], ["t-i8-exos", "doc", "Sujets types", "9 dissertations préparées"], ["t-i10-exos", "list", "Synthèses", "9 questions qui croisent les séances"]];
  const html = top("<b>" + s.short + "</b>", "home") + '<header class="band">' + rosace(id) + "<h1>" + esc(s.name) + '</h1><p class="sub">' + esc(s.who) + "<br>" + s.nb + " · " + st.pct + NB + '% maîtrisé</p><div class="row"><button class="btn p" data-go="play-cards-' + id + '">' + ic("cards") + "Cartes" + (st.due ? " · " + st.due + " à revoir" : "") + '</button><button class="btn" data-go="play-quiz-' + id + '">' + ic("quiz") + 'QCM</button><button class="btn" data-go="session-' + id + '">' + ic("bolt") + "Séance</button></div></header>" +
    '<div class="deux" style="margin-top:6px">' + lignes + "</div>" + '<div class="manque">' + ic("lock") + "<div><b>" + m.num + (m.title === m.num ? "" : " · " + m.title) + ".</b> " + m.x + "</div></div>" +
    '<h2 class="tt">Pour cette matière</h2><div class="outils q">' + outils.map((o) => outil([o[0], o[1], o[2], md(o[3])])).join("") + "</div>";
  return { html, cls: "s-" + id, titre: s.short };
}
VIEWS.macro = () => vueMatiere("macro");
VIEWS.intro = () => vueMatiere("intro");

/* ---------- THÈME ---------- */
VIEWS.t = (args) => {
  const t = THM[args[0]]; if (!t) return VIEWS.home();
  const o = ONGLET[args[1]] ? args[1] : "fiche", x = themeStats(t);
  const tabs = [["fiche", "Fiche", "doc", ""], ["todo", "À savoir", "list", x.todo + "/" + x.ttot], ["cards", "Cartes", "cards", t.cards.length], ["quiz", "QCM", "quiz", t.quiz.length]];
  if (t.exos && t.exos.length) tabs.push(["exos", t.exosLabel || "TD", "calc", t.exos.length]);
  const b = { fiche: tabFiche, todo: tabTodo, cards: tabCards, quiz: tabQuiz, exos: tabExos }[o](t, x);
  if (!S.last || S.last.r !== "t-" + t.id + "-" + o) { S.last = { r: "t-" + t.id + "-" + o, d: Date.now() }; save(); }
  const html = top("<span>" + SUB[t.subject].short + " · </span>" + t.num, t.subject) + '<header class="band">' + rosace(t.id) + '<div class="lab">' + (x.pct ? x.pct + NB + "% maîtrisé" : "Pas encore commencé") + "</div><h1>" + esc(t.title) + '</h1><p class="sub">' + md(t.tag) + "</p></header>" +
    '<div class="tabs" role="tablist">' + tabs.map((tb) => '<button class="tab ' + (tb[0] === o ? "on" : "") + '" role="tab" aria-selected="' + (tb[0] === o) + '" data-go="t-' + t.id + "-" + tb[0] + '">' + ic(tb[2]) + tb[1] + (tb[3] !== "" ? '<span class="n">' + tb[3] + "</span>" : "") + "</button>").join("") + '</div><div class="page">' + b.html + "</div>";
  return { html, cls: "s-" + t.subject, mount: b.mount, titre: t.num + ", " + t.title };
};

/* ---------- fiche ---------- */
function sections(t) { const l = []; let c = null; t.fiche.forEach((b) => { if (b.t === "h") { c = { h: b, b: [] }; l.push(c); } else { if (!c) { c = { h: null, b: [] }; l.push(c); } c.b.push(b); } }); return l; }
function tabFiche(t, x) {
  const secs = sections(t); const nom = secs.filter((s) => s.h);
  const li = nom.map((s, i) => '<li><button data-act="saut" data-i="' + i + '">' + md(s.h.x) + "</button></li>").join("");
  let n = 0;
  const corps = secs.map((s) => {
    if (!s.h) return '<div class="corps">' + s.b.map(blk).join("") + "</div>";
    const id = "s" + n++;
    return '<section class="sec" id="' + id + '"><div class="tete" data-act="plie"><h2>' + md(s.h.x) + "</h2>" + (s.h.k ? '<p class="cle">' + md(s.h.k) + "</p>" : "") + '</div><div class="corps">' + s.b.map(blk).join("") + "</div></section>";
  }).join("");
  const suiv = SUB[t.subject].themes[SUB[t.subject].themes.indexOf(t.id) + 1];
  const html = '<div class="fichew"><div class="' + (S.survol ? "survol" : "") + '" id="fiche">' +
    (t.ess ? '<div class="ess"><div class="l">' + ic("bulb") + 'L’essentiel en 20 secondes</div><p class="une">' + md(t.ess.une) + "</p><ul>" + t.ess.pts.map((p) => "<li>" + md(p) + "</li>").join("") + "</ul></div>" : "") +
    '<div class="mode"><div class="seg" role="group" aria-label="Façon de lire"><button class="' + (S.survol ? "" : "on") + '" data-act="survol" data-v="0">Tout lire</button><button class="' + (S.survol ? "on" : "") + '" data-act="survol" data-v="1">Survoler</button></div></div>' +
    '<details class="som"><summary>' + ic("list") + "Dans cette fiche : " + pl(nom.length, "partie") + ic("down") + "</summary><ol>" + li + "</ol></details>" + corps +
    '<div class="bas"><h2>' + (x.read ? "Fiche lue. On passe au test" + NB + "?" : "Tu saurais l’expliquer sans regarder" + NB + "?") + '</h2><div class="row"><button class="btn ' + (x.read ? "v" : "p") + '" data-act="read" data-id="' + t.id + '">' + ic("check") + (x.read ? "Marquée comme lue" : "Oui, fiche lue") + '</button><button class="btn" data-go="play-cards-' + t.id + '">Réviser les cartes</button><button class="btn" data-go="play-quiz-' + t.id + '">Faire le QCM</button></div>' + (suiv ? '<button class="lien" style="margin-top:10px" data-go="t-' + suiv + '">Suite : ' + esc(THM[suiv].title) + ic("chev") + "</button>" : "") + "</div></div>" +
    '<aside class="rail"><div class="t">Dans cette fiche</div><ol>' + li + "</ol></aside></div>";
  return { html, mount: monteFiche };
}
function monteFiche() {
  $$("#fiche .ess").forEach((e) => motsLexique(e, new Set(), 3)); $$("#fiche .sec .corps").forEach((c) => motsLexique(c));
  const lu = $("#lu"); lu.hidden = false; const f = $("#fiche"), secs = $$("#fiche .sec"), rb = $$(".rail button"); let prevu = 0;
  const maj = () => {
    prevu = 0; const r = f.getBoundingClientRect(), h = innerHeight; lu.style.setProperty("--l", clamp((h * 0.6 - r.top) / Math.max(1, r.height), 0, 1).toFixed(3));
    let k = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < 190) k = i; }); rb.forEach((b, i) => b.classList.toggle("on", i === k));
  };
  const suivi = () => { if (!prevu) prevu = requestAnimationFrame(maj); };
  addEventListener("scroll", suivi, { passive: true }); maj();
  return () => { removeEventListener("scroll", suivi); cancelAnimationFrame(prevu); };
}
ACT.saut = (el) => { const s = document.getElementById("s" + el.dataset.i); if (!s) return; s.classList.add("open"); const d = el.closest("details"); if (d) d.open = false; s.scrollIntoView({ behavior: calme() ? "auto" : "smooth", block: "start" }); };
ACT.plie = (el) => { if ($("#fiche").classList.contains("survol")) el.parentElement.classList.toggle("open"); };
ACT.survol = (el) => { S.survol = el.dataset.v === "1"; save(); $("#fiche").classList.toggle("survol", S.survol); $$(".sec.open").forEach((s) => s.classList.remove("open")); $$("[data-act=survol]").forEach((b) => b.classList.toggle("on", b === el)); };
ACT.read = (el) => { const id = el.dataset.id; if (S.read[id]) delete S.read[id]; else S.read[id] = true; save(); const y = scrollY; render(); scrollTo(0, y); if (S.read[id]) toast("Fiche marquée comme lue"); };

/* ---------- à savoir ---------- */
function todoHtml(t) {
  const n = t.todo.filter((q) => S.chk[q.id]).length;
  return '<div class="nums" style="margin-bottom:10px"><div><b>' + n + "/" + t.todo.length + "</b>acquis</div></div>" + bar((100 * n) / t.todo.length, "ok") +
    '<div class="todos">' + t.todo.map((q) => '<button class="todo ' + (S.chk[q.id] ? "on" : "") + '" role="checkbox" aria-checked="' + !!S.chk[q.id] + '" data-act="chk" data-id="' + q.id + '" data-t="' + t.id + '"><span class="bx">' + ic("check") + '</span><span class="tx">' + md(q.x) + "</span></button>").join("") + "</div>";
}
function tabTodo(t) { return { html: '<p class="mu" style="margin-bottom:16px">Ce que l’examen peut te demander. Coche une ligne quand tu sais le faire sans regarder la fiche.</p><div id="todow">' + todoHtml(t) + "</div>" }; }
ACT.chk = (el) => {
  const id = el.dataset.id, t = THM[el.dataset.t]; if (S.chk[id]) delete S.chk[id]; else S.chk[id] = true; save(); buzz();
  el.classList.toggle("on", !!S.chk[id]); el.setAttribute("aria-checked", !!S.chk[id]); const n = t.todo.filter((q) => S.chk[q.id]).length;
  $("#todow .nums b").textContent = n + "/" + t.todo.length; $("#todow .bar i").style.width = (100 * n) / t.todo.length + "%"; if (n === t.todo.length) toast("Tout est coché pour ce thème");
};

/* ---------- cartes ---------- */
const boite = (c) => { const st = S.cards[c.id]; return st ? "m" + (st.b >= 3 ? 4 : st.b === 2 ? 3 : st.b === 1 ? 2 : 1) : ""; };
function listeCartes(t, q) {
  const nq = norm(q);
  return t.cards.filter((c) => !nq || norm(plain(c.q + " " + c.a)).includes(nq)).map((c) => '<button class="cl ' + (UI.focusCard === c.id ? "open" : "") + '" data-act="clopen" id="cl-' + c.id.replace(":", "_") + '"><span class="pt ' + boite(c) + '"></span><span><span class="q">' + md(c.q) + '</span><span class="a">' + md(c.a) + "</span></span>" + ic("down") + "</button>").join("") || '<div class="vide">Aucune carte ne correspond.</div>';
}
function tabCards(t, x) {
  const aFaire = cardQueue(t.id, "due").length;
  if (UI.focusCard) UI.ancre = "cl-" + UI.focusCard.replace(":", "_");
  const html = '<div class="nums"><div><b>' + aFaire + "</b>à faire maintenant</div><div><b>" + x.cm + "/" + x.ctot + "</b>sues</div><div><b>" + (x.ctot - x.cs) + "</b>jamais vues</div></div>" +
    '<div class="row"><button class="btn p" data-go="play-cards-' + t.id + '">' + ic("cards") + "Réviser" + (aFaire ? " " + pl(aFaire, "carte") : "") + '</button><button class="btn" data-go="play-cards-' + t.id + '-all">Toutes, mélangées</button></div>' +
    '<input class="champ" id="clq" type="search" placeholder="Filtrer les cartes" value="' + esc(UI.listQ) + '" autocomplete="off" aria-label="Filtrer les cartes" style="margin-top:22px"><div class="lgd"><span><i class="pt"></i>jamais vue</span><span><i class="pt m1"></i>pas encore</span><span><i class="pt m2"></i>presque</span><span><i class="pt m3"></i>en bonne voie</span><span><i class="pt m4"></i>sue</span></div><div id="cl" style="border-top:1px solid var(--ln)">' + listeCartes(t, UI.listQ) + "</div>";
  return { html, mount() { const i = $("#clq"); i.addEventListener("input", () => { UI.listQ = i.value; $("#cl").innerHTML = listeCartes(t, i.value); }); return () => (UI.listQ = ""); } };
}
ACT.clopen = (el) => el.classList.toggle("open");

/* ---------- QCM ---------- */
function tabQuiz(t, x) {
  const vus = t.quiz.map((q) => S.quiz[q.id]).filter(Boolean), r = vus.reduce((a, q) => a + q.r, 0), w = vus.reduce((a, q) => a + q.w, 0), err = t.quiz.filter((q) => S.quiz[q.id] && !S.quiz[q.id].last).length;
  return { html: '<div class="nums"><div><b>' + t.quiz.length + "</b>questions</div><div><b>" + x.qc + "/" + x.qtot + "</b>réussies au dernier essai</div>" + (r + w ? "<div><b>" + Math.round((100 * r) / (r + w)) + NB + "%</b>de bonnes réponses</div>" : "") + "</div>" +
    '<div class="row"><button class="btn p l" data-go="play-quiz-' + t.id + '">' + ic("quiz") + "Lancer le QCM</button>" + (err ? '<button class="btn l" data-go="play-quiz-' + t.id + '-err">Refaire ' + pl(err, "erreur") + "</button>" : "") + '</div><p class="mu" style="margin-top:20px;max-width:40em">Après chaque réponse : pourquoi elle est juste, et où était le piège. Les questions ratées reviennent en premier dans la séance du jour.</p>' };
}

/* ---------- exercices corrigés ---------- */
const para = (s) => String(s).split(/\n\n+/).map((p) => "<p>" + md(p) + "</p>").join("");
function tabExos(t) {
  const html = '<div class="row"><p class="mu" style="flex:1 1 240px">Cherche d’abord sur papier, puis ouvre une étape à la fois.</p><button class="btn t" data-act="stepall">Tout ouvrir</button></div>' +
    t.exos.map((e, i) => '<article class="td" id="td-' + i + '"><h2>' + md(e.title) + '</h2><p class="en">' + md(e.intro) + "</p>" + e.steps.map((st) => '<div class="pas"><button data-act="step" aria-expanded="false"><span>' + md(st[0]) + "</span>" + ic("down") + '</button><div class="sol">' + para(st[1]) + (st[2] ? '<div class="pg"><b>Le piège :</b> ' + md(st[2]) + "</div>" : "") + "</div></div>").join("") + "</article>").join("");
  return { html };
}
ACT.step = (el) => { const o = el.parentElement.classList.toggle("open"); el.setAttribute("aria-expanded", o); };
ACT.stepall = (el) => { const l = $$(".pas"), o = l.some((x) => !x.classList.contains("open")); l.forEach((x) => { x.classList.toggle("open", o); $("button", x).setAttribute("aria-expanded", o); }); el.textContent = o ? "Tout fermer" : "Tout ouvrir"; };
