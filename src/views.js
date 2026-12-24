/* ============ ÉcoFlash — routage et vues (accueil, matière, thème) ============ */
const VIEWS = {};
const ACT = {};
const UI = { listQ: "", focusCard: null, anchor: null };
let ROUTE = (location.hash || "").slice(1) || "home";
let MOUNTED_RAW = "";

function parseRoute() { const parts = ROUTE.split("-"); return { name: parts[0], args: parts.slice(1), raw: ROUTE }; }
function go(r) {
  ROUTE = r;
  try { if ((location.hash || "").slice(1) !== r) location.hash = r; } catch (e) { /* pas de hash dans ce cadre */ }
  render();
}
const numOf = (t) => ((t.num.match(/\d+/) || [""])[0] ? pad(t.num.match(/\d+/)[0]) : "§");

function top(crumb, back) {
  const d = daysToExam();
  const ex = d >= 0
    ? '<label class="chip btnlike" title="Date des partiels (modifiable)">' + ic("clock") + "<span>J−" + d + '</span><span class="long"> · partiels</span><input type="date" id="examdate" value="' + S.exam + '" aria-label="Date des partiels"></label>'
    : '<label class="chip btnlike">' + ic("clock") + '<span>Partiels passés</span><input type="date" id="examdate" value="' + S.exam + '" aria-label="Date des partiels"></label>';
  return '<div class="top">' + (back ? '<button class="iconbtn" data-go="' + back + '" aria-label="Retour">' + ic("back") + "</button>" : "") +
    (crumb ? '<div class="crumb">' + crumb + "</div>" : '<div class="brand" style="padding:0;font-size:26px"><i>Éco</i>Flash</div>') +
    '<div class="grow"></div><span class="chip hot" title="Jours d’affilée avec de l’activité">' + ic("flame") + streak() + "</span>" + ex +
    '<button class="iconbtn" data-act="search" aria-label="Rechercher">' + ic("search") + "</button></div>";
}

function render() {
  stopTimers();
  const r = parseRoute();
  const v = VIEWS[r.name] || VIEWS.home;
  const out = v(r.args) || VIEWS.home([]);
  const main = $("#main");
  const same = MOUNTED_RAW === r.raw;
  main.innerHTML = '<div class="view ' + (out.cls || "") + '">' + out.html + "</div>";
  if (!same) window.scrollTo(0, 0);
  MOUNTED_RAW = r.raw;
  if (out.mount) out.mount();
  animateRings(main);
  const tab = $(".tab.on", main); if (tab) tab.parentElement.scrollLeft = tab.offsetLeft - tab.parentElement.offsetLeft - 40;
  updateNav(r, out);
  if (UI.anchor) { const a = document.getElementById(UI.anchor); UI.anchor = null; if (a) a.scrollIntoView({ block: "center" }); }
  UI.focusCard = null;
}

function updateNav(r, out) {
  let on = r.name;
  if (r.name === "t") on = THM[r.args[0]] ? THM[r.args[0]].subject : "home";
  else if (r.name === "play") { const sc = r.args[1]; on = THM[sc] ? THM[sc].subject : SUB[sc] ? sc : "session"; }
  else if (r.name === "lab" || r.name === "formulas") on = "macro";
  else if (r.name === "keys" || r.name === "figs") on = r.args[0] || "home";
  else if (r.name === "examrun") on = "exam";
  $$("[data-nav]").forEach((a) => a.classList.toggle("on", a.dataset.nav === on));
}

/* ---------- blocs de fiche ---------- */
function blk(b, i) {
  switch (b.t) {
    case "fig": return figHtml(b.f);
    case "h": return '<h3 class="fh" id="sec-' + i + '">' + md(b.x) + "</h3>";
    case "p": return "<p>" + md(b.x) + "</p>";
    case "ul": return "<ul>" + b.i.map((x) => "<li>" + md(x) + "</li>").join("") + "</ul>";
    case "def": return '<div class="def"><div class="t">' + esc(b.term) + "</div>" + md(b.x) + "</div>";
    case "f": return '<div class="formula"><div class="lb">' + esc(b.label) + '</div><div class="fx">' + fm(b.f) + "</div>" + (b.note ? '<div class="nt">' + md(b.note) + "</div>" : "") + "</div>";
    case "tb": return '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + b.head.map((h) => "<th>" + md(h) + "</th>").join("") + "</tr></thead><tbody>" +
      b.rows.map((r) => "<tr>" + r.map((c) => "<td>" + md(c) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";
    case "cmp": return '<div class="cmp">' + [b.l, b.r].map((s) => "<div><h4>" + md(s.title) + "</h4><ul>" + s.items.map((x) => "<li>" + md(x) + "</li>").join("") + "</ul></div>").join("") + "</div>";
    case "tl": return '<div class="tl">' + b.items.map((it) => '<div><div class="d">' + esc(it.d) + '</div><div><div class="h">' + md(it.h) + "</div>" + (it.p ? '<div class="p">' + md(it.p) + "</div>" : "") + "</div></div>").join("") + "</div>";
    case "co": return '<div class="callout ' + b.kind + '">' + ic(b.kind === "warn" ? "info" : b.kind === "trap" ? "warn" : "bulb") + "<div>" + md(b.x) + "</div></div>";
  }
  return "";
}

/* ---------- ACCUEIL ---------- */
VIEWS.home = () => {
  const g = scopeStats("all"); const plan = sessionPlan("all");
  const ov = Math.round(((g.ctot ? g.cm / g.ctot : 0) * 50) + ((g.qtot ? g.qc / g.qtot : 0) * 50));
  const act = actOf(today()); const goal = S.goal;
  const days = lastDays(7); const mx = Math.max(goal, ...days.map((d) => d.v));
  const dayNames = ["D", "L", "M", "M", "J", "V", "S"];
  const week = days.map((d, i) => '<i class="' + (d.v >= goal ? "on " : "") + (i === 6 ? "today" : "") + '" style="height:' + Math.max(6, Math.round(44 * d.v / mx)) + 'px" title="' + d.k + " : " + d.v + ' réponses"></i>').join("");
  const subj = SUBJECTS.map((s) => {
    const st = scopeStats(s.id);
    return '<button class="card subj s-' + s.id + '" data-go="' + s.id + '"><div class="subjtop"><div><div class="eyebrow">' + (s.id === "macro" ? "Macro · 4 chapitres" : "Intro · 7 séances + dissertation et synthèse") + '</div><h3 class="stitle">' + esc(s.name) + "</h3></div>" + ring(st.pct, 64, 6, st.pct + "%") + "</div>" +
      '<div class="sub">' + esc(s.blurb) + '</div><div class="meta"><div class="stat"><b>' + st.themes + "</b><small>thèmes</small></div><div class=\"stat\"><b>" + st.cm + "/" + st.ctot + "</b><small>cartes maîtrisées</small></div><div class=\"stat\"><b>" + st.qc + "/" + st.qtot + "</b><small>QCM réussis</small></div></div></button>";
  }).join("");
  const order = THEMES.map((t) => ({ t, s: themeStats(t) })).sort((a, b) => a.s.pct - b.s.pct).slice(0, 4);
  const weak = order.map((o) => '<button class="weak s-' + o.t.subject + '" data-go="t-' + o.t.id + '"><span class="dot"></span><div><b>' + esc(o.t.title) + '</b><div class="mut" style="font-size:13px">' + SUB[o.t.subject].short + " · " + o.t.num + '</div></div><span class="pct">' + o.s.pct + "%</span></button>").join("");
  const tools = [
    ["session", "zap", "Séance du jour", "Cartes dues + QCM ciblés"],
    ["exam", "timer", "Examen blanc", "QCM chronométré noté sur 20"],
    ["formulas", "sigma", "Formulaire", "Toutes les formules de Macro"],
    ["lab-islm", "sliders", "Atelier IS-LM", "Déplace les courbes, vois l’équilibre"],
    ["lab-mult", "calc", "Multiplicateurs", "Sliders et tours de relance"],
    ["figs-macro", "trend", "Schémas", "Les notions en dessins"],
    ["keys-intro", "hash", "Dates et chiffres", "Intro éco : à connaître par cœur"],
    ["keys-macro", "hash", "Formules clés", "Macro : l’essentiel en une page"],
    ["play-quiz-all-err", "target", "Mes erreurs", "Refaire les QCM ratés"]
  ].map((t) => '<button class="card tool" data-go="' + t[0] + '">' + ic(t[1]) + "<b>" + t[2] + "</b><span>" + t[3] + "</span></button>").join("");
  const html = top() +
    '<div class="hero"><div class="card main-cta"><div class="eyebrow">Séance du jour</div><div class="count">' + plan.min + "<small>minutes</small></div>" +
    '<p class="lede" style="margin-top:14px">' + (plan.cards.length + plan.quiz.length === 0 ? "Tout est à jour. Lance un examen blanc pour tester ton niveau." : plan.cards.length + " flashcards, puis " + plan.quiz.length + " QCM choisis sur tes points faibles.") + '</p>' +
    '<div class="row"><button class="btn primary lg" data-go="session">Lancer la séance ' + ic("chev") + '</button><button class="btn ghost" data-go="exam">Examen blanc</button></div></div>' +
    '<div class="card goalcard">' + ring(Math.min(100, 100 * act / goal), 120, 10, act, "sur " + goal) + '<div><div style="font-weight:800">Objectif du jour</div><div class="mut" style="font-size:13.5px">réponses aujourd’hui · niveau global ' + ov + '%</div></div><div class="week">' + week + "</div></div></div>" +
    '<div class="grid2">' + subj + "</div>" +
    '<div class="sectionhead"><h2>À travailler en priorité</h2></div><div class="stack" style="gap:8px">' + weak + "</div>" +
    '<div class="sectionhead"><h2>Outils</h2></div><div class="tools">' + tools + "</div>" +
    '<div class="note" style="margin-top:30px">Contenu tiré de tes PDF de cours et de TD : Macro 1 chapitres 1 à 4 (le chapitre 5 n’est pas dans tes fichiers) et Intro à l’analyse économique séances 1 à 7. Ta progression est enregistrée sur cet appareil.</div>';
  return { html };
};

/* ---------- MATIÈRE ---------- */
function subjectView(id) {
  const s = SUB[id]; const st = scopeStats(id);
  const themes = s.themes.map((tid) => {
    const t = THM[tid]; const x = themeStats(t);
    return '<button class="theme" data-go="t-' + t.id + '"><div class="num">' + numOf(t) + '</div><div><div class="ttl">' + esc(t.title) + (x.read ? ' <span class="read">' + ic("check") + "</span>" : "") + '</div><div class="tg">' + esc(t.tag) + "</div>" +
      '<div class="mb"><div><small>À savoir</small>' + bar(100 * x.todo / x.ttot) + "</div><div><small>Cartes</small>" + bar(100 * x.cm / x.ctot) + "</div><div><small>QCM</small>" + bar(100 * x.qc / x.qtot) + '</div></div></div><div class="pc">' + x.pct + "<small>%</small></div></button>";
  }).join("");
  const lock = id === "macro" ? '<div class="theme locked"><div class="num">05</div><div><div class="ttl">Offre globale et demande globale ' + ic("lock") + '</div><div class="tg">Équilibre de moyen terme · les diapos du chapitre 5 ne sont pas dans tes fichiers</div></div></div>' : "";
  const labs = id === "macro" ? '<div class="sectionhead"><h2>Atelier</h2></div><div class="tools">' +
    [["figs-macro", "trend", "Schémas", "Tout en dessins"], ["lab-islm", "sliders", "IS-LM interactif", "Sliders, courbes, équilibre"], ["lab-mult", "calc", "Multiplicateurs", "k, kG, kT, Haavelmo"], ["formulas", "sigma", "Formulaire", "Toutes les formules"], ["keys-macro", "hash", "Formules clés", "Mode test"]]
      .map((t) => '<button class="card tool" data-go="' + t[0] + '">' + ic(t[1]) + "<b>" + t[2] + "</b><span>" + t[3] + "</span></button>").join("") + "</div>" :
    '<div class="sectionhead"><h2>À connaître par cœur</h2></div><div class="tools"><button class="card tool" data-go="figs-intro">' + ic("trend") + "<b>Schémas</b><span>Les mécanismes en dessins</span></button>" + '<button class="card tool" data-go="keys-intro">' + ic("hash") + "<b>Dates et chiffres</b><span>Toutes les dates, durées et noms, en mode test</span></button></div>";
  const html = top("<b>" + s.short + "</b>", "home") +
    '<div class="shead"><div><div class="eyebrow">' + (id === "macro" ? "Macroéconomie · 4 chapitres" : "Introduction · 7 séances + méthode et synthèse") + '</div><h1 class="h1">' + esc(s.name).replace(/(\S+)$/, "<em>$1</em>") + '</h1><p class="lede" style="margin-bottom:0">' + esc(s.who) + "</p></div>" + ring(st.pct, 112, 9, st.pct + "%", "maîtrise") + "</div>" +
    '<div class="row" style="margin-bottom:26px"><button class="btn primary" data-go="play-cards-' + id + '">' + ic("cards") + " Flashcards" + (st.due ? " · " + st.due + " à revoir" : "") + '</button><button class="btn" data-go="play-quiz-' + id + '">' + ic("quiz") + " QCM de la matière</button><button class=\"btn ghost\" data-go=\"session-" + id + '">' + ic("zap") + " Séance rapide</button></div>" +
    '<div class="themes">' + themes + lock + "</div>" + labs;
  return { html, cls: "s-" + id };
}
VIEWS.macro = () => subjectView("macro");
VIEWS.intro = () => subjectView("intro");

/* ---------- THÈME ---------- */
VIEWS.t = (args) => {
  const t = THM[args[0]]; if (!t) return VIEWS.home();
  const tab = args[1] || "fiche"; const x = themeStats(t); const s = SUB[t.subject];
  const tabs = [["fiche", "Fiche", "doc", ""], ["todo", "À savoir", "list", x.todo + "/" + x.ttot], ["cards", "Cartes", "cards", t.cards.length], ["quiz", "QCM", "quiz", t.quiz.length]];
  if (t.exos && t.exos.length) tabs.push(["exos", t.exosLabel || "TD corrigés", "sigma", t.exos.length]);
  const tabHtml = '<div class="tabs" role="tablist">' + tabs.map((tb) => '<button class="tab ' + (tb[0] === tab ? "on" : "") + '" role="tab" data-go="t-' + t.id + "-" + tb[0] + '">' + ic(tb[2]) + "<span>" + tb[1] + "</span>" + (tb[3] !== "" ? '<span class="n">' + tb[3] + "</span>" : "") + "</button>").join("") + "</div>";
  const body = { fiche: tabFiche, todo: tabTodo, cards: tabCards, quiz: tabQuiz, exos: tabExos }[tab] || tabFiche;
  const b = body(t, x);
  const html = top("<span>" + s.short + "</span>" + ic("chev") + "<b>" + t.num + "</b>", t.subject) +
    '<div class="eyebrow">' + esc(t.num) + '</div><h1 class="h1 md">' + esc(t.title) + '</h1><p class="lede">' + esc(t.tag) + "</p>" + tabHtml + b.html;
  return { html, cls: "s-" + t.subject, mount: b.mount };
};

function tabFiche(t, x) {
  const heads = t.fiche.map((b, i) => (b.t === "h" ? '<button class="chip btnlike" data-act="jump" data-id="sec-' + i + '">' + esc(plain(b.x)) + "</button>" : "")).join("");
  const next = t.subject === "macro" ? "" : "";
  return { html: '<div class="toc row" style="gap:8px;margin-bottom:6px">' + heads + '</div><div class="fiche">' + t.fiche.map(blk).join("") + "</div>" +
    '<div class="donebar"><button class="btn ' + (x.read ? "know" : "primary") + '" data-act="read" data-id="' + t.id + '">' + ic("check") + (x.read ? " Fiche lue" : " Marquer la fiche comme lue") + '</button><span class="sp"></span><button class="btn" data-go="t-' + t.id + '-todo">Checklist ' + ic("chev") + '</button><button class="btn" data-go="t-' + t.id + '-cards">Flashcards ' + ic("chev") + "</button></div>" + next };
}

function todoHtml(t) {
  const n = t.todo.filter((q) => S.chk[q.id]).length;
  return '<div class="row" style="margin-bottom:16px"><div style="flex:1;min-width:200px"><div class="row" style="justify-content:space-between;margin-bottom:8px"><b>Ce que tu dois savoir faire</b><span class="mut" style="font:700 13px var(--fm)">' + n + "/" + t.todo.length + "</span></div>" + bar(100 * n / t.todo.length, "good") + "</div></div>" +
    '<div class="todos">' + t.todo.map((q) => '<button class="todo ' + (S.chk[q.id] ? "on" : "") + '" data-act="chk" data-id="' + q.id + '" data-t="' + t.id + '"><span class="box">' + ic("check") + '</span><span class="tx">' + esc(q.x) + "</span></button>").join("") + "</div>";
}
function tabTodo(t) {
  return { html: '<div id="todowrap">' + todoHtml(t) + '</div><p class="mut" style="margin-top:18px">Coche chaque ligne quand tu peux le faire sans regarder la fiche. Si tu hésites, ouvre les flashcards du thème.</p>' };
}
ACT.chk = (el) => {
  const id = el.dataset.id; S.chk[id] = !S.chk[id]; if (!S.chk[id]) delete S.chk[id]; save();
  const t = THM[el.dataset.t]; $("#todowrap").innerHTML = todoHtml(t); animateRings($("#todowrap"));
  if (t.todo.every((q) => S.chk[q.id])) { toast("Checklist complète"); buzz(20); }
};
ACT.read = (el) => { const id = el.dataset.id; S.read[id] = !S.read[id]; if (!S.read[id]) delete S.read[id]; save(); render(); if (S.read[id]) toast("Fiche marquée comme lue"); };
ACT.jump = (el) => { const a = document.getElementById(el.dataset.id); if (a) a.scrollIntoView({ behavior: "smooth", block: "start" }); };

function clItems(t, q) {
  const nq = norm(q);
  return t.cards.filter((c) => !nq || norm(plain(c.q + " " + c.a)).includes(nq)).map((c) => {
    const st = S.cards[c.id]; const m = st ? "m" + (st.b >= 3 ? 4 : st.b === 2 ? 3 : st.b === 1 ? 2 : 1) : "";
    const open = UI.focusCard === c.id;
    return '<button class="cl ' + (open ? "open" : "") + '" data-act="clopen" id="cl-' + c.id.replace(":", "_") + '"><span class="mset ' + m + '"></span><div><div class="ql">' + md(c.q) + '</div><div class="al">' + md(c.a) + "</div></div></button>";
  }).join("") || '<div class="empty mut">Aucune notion ne correspond.</div>';
}
function tabCards(t, x) {
  const due = cardQueue(t.id, "due").length;
  if (UI.focusCard) UI.anchor = "cl-" + UI.focusCard.replace(":", "_");
  const html = '<div class="grid3" style="margin-bottom:18px"><div class="kpi hl"><small>À revoir</small><b>' + due + "</b><span>dues ou nouvelles</span></div><div class=\"kpi\"><small>Maîtrisées</small><b>" + x.cm + "/" + x.ctot + "</b><span>boîte 3 ou plus</span></div><div class=\"kpi\"><small>Déjà vues</small><b>" + x.cs + "/" + x.ctot + "</b><span>au moins une fois</span></div></div>" +
    '<div class="row" style="margin-bottom:22px"><button class="btn primary" data-go="play-cards-' + t.id + '">' + ic("cards") + " Réviser" + (due ? " (" + due + ")" : "") + '</button><button class="btn" data-go="play-cards-' + t.id + '-all">Tout parcourir, mélangé</button></div>' +
    '<input class="search" id="clq" placeholder="Filtrer les notions de ce thème…" value="' + esc(UI.listQ) + '" autocomplete="off" style="margin-bottom:12px"><div class="cardlist" id="cl" data-t="' + t.id + '">' + clItems(t, UI.listQ) + "</div>";
  return { html, mount() { const i = $("#clq"); i.addEventListener("input", () => { UI.listQ = i.value; $("#cl").innerHTML = clItems(t, i.value); }); } };
}
ACT.clopen = (el) => { el.classList.toggle("open"); UI.focusCard = null; };

function tabQuiz(t, x) {
  const all = t.quiz.map((q) => S.quiz[q.id]).filter(Boolean);
  const r = all.reduce((a, q) => a + q.r, 0), w = all.reduce((a, q) => a + q.w, 0);
  const err = t.quiz.filter((q) => S.quiz[q.id] && !S.quiz[q.id].last).length;
  const html = '<div class="grid3" style="margin-bottom:18px"><div class="kpi hl"><small>Questions</small><b>' + t.quiz.length + "</b><span>dans ce thème</span></div><div class=\"kpi\"><small>Réussies</small><b>" + x.qc + "/" + x.qtot + '</b><span>à la dernière tentative</span></div><div class="kpi"><small>Précision</small><b>' + (r + w ? Math.round(100 * r / (r + w)) + "%" : "—") + "</b><span>" + (r + w) + " réponses</span></div></div>" +
    '<div class="row"><button class="btn primary" data-go="play-quiz-' + t.id + '">' + ic("quiz") + " Lancer le QCM</button>" + (err ? '<button class="btn" data-go="play-quiz-' + t.id + '-err">Refaire mes erreurs (' + err + ")</button>" : "") + "</div>" +
    '<p class="mut" style="margin-top:20px">Chaque réponse est expliquée. Les questions ratées reviennent en priorité dans la séance du jour.</p>';
  return { html };
}

function tabExos(t) {
  const html = '<div class="row" style="margin-bottom:16px"><p class="mut" style="margin:0;flex:1">Cherche d’abord sur papier, puis ouvre chaque étape.</p><button class="btn sm" data-act="stepall">Tout ouvrir / fermer</button></div><div class="exos">' +
    t.exos.map((e) => '<div class="card exo"><h2 class="h2">' + md(e.title) + '</h2><p class="enonce">' + md(e.intro) + "</p>" + e.steps.map((st) => '<div class="step"><button data-act="step"><span>' + md(st[0]) + "</span>" + ic("chev") + '</button><div class="sol">' + md(st[1]) + "</div></div>").join("") + "</div>").join("") + "</div>";
  return { html };
}
ACT.step = (el) => el.parentElement.classList.toggle("open");
ACT.stepall = () => { const s = $$(".step"); const open = s.some((x) => !x.classList.contains("open")); s.forEach((x) => x.classList.toggle("open", open)); };
