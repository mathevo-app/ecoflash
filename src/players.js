/* ============ ÉcoFlash — cartes, QCM, séance, examen blanc ============ */
let PL = null;   // cartes
let QZ = null;   // QCM
let SES = null;  // séance

const clsFor = (scope) => (THM[scope] ? "s-" + THM[scope].subject : SUB[scope] ? "s-" + scope : "");
function stopTimers() { if (QZ && QZ.timer) { clearInterval(QZ.timer); QZ.timer = null; } }

function sessionPlan(scope) {
  let cards = cardQueue(scope, "due", 16);
  if (cards.length < 10) cards = cards.concat(weakestCards(scope, 10 - cards.length).filter((id) => !cards.includes(id)));
  const quiz = quizPool(scope, 6);
  return { cards, quiz, min: Math.max(2, Math.round(cards.length * 0.4 + quiz.length * 0.6)) };
}
const etapes = (n) => '<div class="etapes"><span class="' + (n === 1 ? "on" : "ok") + '">1. Cartes</span><span class="' + (n === 2 ? "on" : "") + '">2. Questions</span></div>';

/* ---------- pages ---------- */
VIEWS.play = (args) => {
  const kind = args[0], scope = args[1] || "all", opt = args[2];
  const back = THM[scope] ? "t-" + scope + "-" + (kind === "cards" ? "cards" : "quiz") : SUB[scope] ? scope : "home";
  if (kind === "cards") {
    const mode = opt === "all" ? "all" : "due";
    PL = { scope, mode, queue: cardQueue(scope, mode), i: 0, flipped: false, busy: false, res: { know: 0, almost: 0, no: 0 }, wrong: [], re: {}, back, ses: null };
    return { html: top("<b>Cartes</b>", back) + '<div id="player"></div>', cls: clsFor(scope), mount: () => { drawCards(); }, jeu: true, titre: "Cartes" };
  }
  let ids = themesOf(scope).flatMap((t) => t.quiz).filter((q) => opt !== "err" || (S.quiz[q.id] && !S.quiz[q.id].last)).map((q) => q.id);
  ids = shuffle(ids); if (THM[scope] === undefined) ids = ids.slice(0, opt === "err" ? 30 : 20);
  startQuiz(ids, { back, scope, title: opt === "err" ? "Mes erreurs" : "QCM" });
  return { html: top("<b>" + (opt === "err" ? "Mes erreurs" : "QCM") + "</b>", back) + '<div id="player"></div>', cls: clsFor(scope), mount: () => { drawQuiz(); }, jeu: true, titre: opt === "err" ? "Mes erreurs" : "QCM" };
};

VIEWS.session = (args) => {
  const scope = args[0] || "all"; const plan = sessionPlan(scope);
  SES = { scope, plan };
  PL = { scope, mode: "session", queue: plan.cards.slice(), i: 0, flipped: false, busy: false, res: { know: 0, almost: 0, no: 0 }, wrong: [], re: {}, back: scope === "all" ? "home" : scope, ses: true };
  QZ = null;
  return { html: top("<b>Séance du jour</b>", PL.back) + '<div id="player"></div>', cls: clsFor(scope), mount() { if (PL.queue.length) drawCards(); else sessionQuiz(); }, jeu: true, titre: "Séance du jour" };
};

/* ---------- CARTES ---------- */
const BTN_VOIR = '<button class="btn p l" data-act="flip">Voir la réponse</button>';
function drawCards() {
  const box = $("#player"); if (!box) return;
  if (!PL.queue.length) {
    box.innerHTML = '<div class="res"><h2>Rien à revoir pour le moment</h2><p>Les prochaines cartes reviendront au bon moment. Tu peux quand même toutes les parcourir.</p><div class="row"><button class="btn p" data-go="play-cards-' + PL.scope + '-all">Tout parcourir</button><button class="btn" data-back="' + PL.back + '">Retour</button></div></div>';
    return;
  }
  if (PL.i >= PL.queue.length) return endCards();
  const { c, t } = CARD[PL.queue[PL.i]];
  PL.flipped = false; PL.busy = false;
  const pct = Math.round((100 * PL.i) / PL.queue.length);
  box.innerHTML = '<div class="jeuw s-' + t.subject + '">' + (PL.ses ? etapes(1) : "") +
    '<div class="prog"><div class="bar"><i style="width:' + pct + '%"></i></div>' + (PL.i + 1) + " / " + PL.queue.length + "</div>" +
    '<div class="fcw entre" id="fcw"><div class="tampon k">Je sais</div><div class="tampon n">Pas encore</div>' +
    '<div class="fc" id="fc"><div class="fcin">' +
    '<div class="face front">' + rosace(t.id) + '<div class="o">' + court(t) + '</div><div class="m"><div class="q">' + md(c.q) + '</div></div><div class="h">Réponds dans ta tête avant de retourner</div></div>' +
    '<div class="face back" aria-hidden="true"><div class="o">Réponse</div><div class="m"><div><div class="qr">' + md(c.q) + '</div><div class="a">' + md(c.a) + '</div></div></div><div class="h tel">Glisse à droite si tu savais, à gauche sinon</div></div>' +
    '</div></div></div><div id="acts" class="acts">' + BTN_VOIR + "</div></div>";
  bindDeck();
}
const ACTS_HTML = '<button class="btn no" data-act="ans" data-r="no">Pas encore<small>revient tout de suite</small></button><button class="btn al" data-act="ans" data-r="almost">Presque<small>revient demain</small></button><button class="btn ye" data-act="ans" data-r="know">Je sais<small>revient plus tard</small></button>';
function flipCard() {
  if (PL.busy || !$("#fc")) return;
  PL.flipped = !PL.flipped; $("#fc").classList.toggle("flip", PL.flipped);
  $(".face.back").setAttribute("aria-hidden", !PL.flipped); $(".face.front").setAttribute("aria-hidden", PL.flipped);
  const a = $("#acts"); a.className = "acts" + (PL.flipped ? " trois" : ""); a.innerHTML = PL.flipped ? ACTS_HTML : BTN_VOIR;
}
function ansCard(res) {
  if (!PL || PL.busy || !PL.flipped) return; PL.busy = true;
  const id = PL.queue[PL.i]; const w = $("#fcw");
  w.classList.remove("entre"); w.style.transition = ""; w.classList.add(res === "no" ? "partn" : "partk");
  answerCard(id, res); PL.res[res]++; if (res !== "know" && !PL.wrong.includes(id)) PL.wrong.push(id);
  if (res === "no" && (PL.re[id] || 0) < 2) { PL.re[id] = (PL.re[id] || 0) + 1; PL.queue.splice(Math.min(PL.queue.length, PL.i + 4), 0, id); }
  buzz();
  const pl0 = PL; setTimeout(() => { if (PL !== pl0) return; PL.i++; drawCards(); }, calme() ? 60 : 240);
}
function bindDeck() {
  const w = $("#fcw"); if (!w) return;
  let sx = 0, sy = 0, dx = 0, drag = false, bouge = false;
  const kb = $(".tampon.k", w), nb = $(".tampon.n", w);
  const zero = () => { w.style.transform = ""; kb.style.opacity = 0; nb.style.opacity = 0; };
  w.addEventListener("pointerdown", (e) => { if (PL.busy || e.button > 0) return; drag = true; bouge = false; sx = e.clientX; sy = e.clientY; dx = 0; w.style.transition = "none"; });
  w.addEventListener("pointermove", (e) => {
    if (!drag) return; dx = e.clientX - sx; if (Math.abs(dx) > 9 || Math.abs(e.clientY - sy) > 9) { if (!bouge) { try { w.setPointerCapture(e.pointerId); } catch (x) { /* ignoré */ } } bouge = true; } if (!bouge || !PL.flipped) return;
    w.style.transform = "translateX(" + dx + "px) rotate(" + dx / 30 + "deg)"; kb.style.opacity = clamp(dx / 110, 0, 1); nb.style.opacity = clamp(-dx / 110, 0, 1);
  });
  const fin = () => {
    if (!drag) return; drag = false; w.style.transition = "transform .25s cubic-bezier(.2,.8,.2,1)";
    if (!bouge) { flipCard(); return; }
    if (PL.flipped && Math.abs(dx) > 100) { ansCard(dx > 0 ? "know" : "no"); return; }
    zero();
  };
  w.addEventListener("pointerup", fin);
  w.addEventListener("pointercancel", () => { drag = false; w.style.transition = ""; zero(); }); /* l'écran défile : ne pas retourner la carte */
}
ACT.flip = () => flipCard();
ACT.ans = (el) => ansCard(el.dataset.r);

function endCards() {
  const box = $("#player"); const n = PL.res.know + PL.res.almost + PL.res.no; const pct = n ? Math.round((100 * PL.res.know) / n) : 0;
  const suiteQ = PL.ses && SES && SES.plan.quiz.length;
  box.innerHTML = '<div class="jeuw">' + (PL.ses ? etapes(1) : "") + '<div class="res entre">' + rosp(THM[PL.scope] ? PL.scope : "home", pct, 150, pct + NB + "%", "sues") +
    "<h2>" + (pct >= 80 ? "C’est solide." : pct >= 50 ? "Ça rentre." : "On y retourne.") + "</h2><p>" + PL.res.know + " je sais, " + PL.res.almost + " presque, " + PL.res.no + " pas encore. Les cartes ratées reviennent plus vite.</p>" +
    '<div class="row">' + (suiteQ ? '<button class="btn p l" data-act="sesnext">Passer aux ' + pl(suiteQ, "question") + "</button>" : PL.ses ? '<button class="btn p l" data-go="home">Terminer</button>' : '<button class="btn p" data-go="play-quiz-' + PL.scope + '">Faire le QCM</button>') +
    (PL.wrong.length && !PL.ses ? '<button class="btn" data-act="redocards">Refaire ' + (PL.wrong.length > 1 ? "les " + PL.wrong.length + " cartes" : "la carte") + " à revoir</button>" : "") + (!PL.ses ? '<button class="btn v" data-back="' + PL.back + '">Retour</button>' : "") + "</div></div></div>";
  animer(box);
}
ACT.redocards = () => { PL.queue = shuffle(PL.wrong); PL.wrong = []; PL.i = 0; PL.res = { know: 0, almost: 0, no: 0 }; PL.re = {}; drawCards(); };
ACT.sesnext = () => { scrollTo(0, 0); sessionQuiz(); };

/* ---------- QCM ---------- */
function prepQ(id) {
  const { q, t } = QUES[id]; const idx = shuffle(q.c.map((x, i) => i));
  return { id, t, q: q.q, c: idx.map((k) => q.c[k]), a: idx.indexOf(q.a), e: q.e, p: q.p };
}
function startQuiz(ids, o) {
  stopTimers();
  QZ = { qs: ids.map(prepQ), ids, i: 0, ans: [], mode: o.mode || "practice", back: o.back || "home", scope: o.scope, ses: !!o.ses, title: o.title || "QCM", deadline: o.limit ? Date.now() + o.limit * 1000 : 0, locked: false, timer: null, fini: false };
}
function sessionQuiz() {
  const ids = SES ? SES.plan.quiz : [];
  if (!ids.length) { sessionEnd(); return; }
  startQuiz(ids, { back: PL ? PL.back : "home", ses: true, title: "Séance" });
  drawQuiz();
}
function drawQuiz() {
  const box = $("#player"); if (!box) return;
  if (!QZ || !QZ.qs.length) { box.innerHTML = '<div class="res"><h2>' + (QZ && QZ.title === "Mes erreurs" ? "Aucune erreur à refaire" : "Aucune question ici") + "</h2><p>" + (QZ && QZ.title === "Mes erreurs" ? "Toutes les questions déjà vues sont réussies." : "") + '</p><div class="row"><button class="btn p" data-back="' + (QZ ? QZ.back : "home") + '">Retour</button></div></div>'; return; }
  if (QZ.i >= QZ.qs.length || QZ.fini) return endQuiz();
  const q = QZ.qs[QZ.i], ex = QZ.mode === "exam"; QZ.locked = false;
  box.innerHTML = '<div class="jeuw s-' + q.t.subject + '">' + (QZ.ses ? etapes(2) : "") +
    '<div class="prog"><div class="bar"><i style="width:' + Math.round((100 * QZ.i) / QZ.qs.length) + '%"></i></div>' + (QZ.i + 1) + " / " + QZ.qs.length + (QZ.deadline ? '<span class="chrono">' + ic("timer") + '<span id="tm"></span></span>' : "") + "</div>" +
    '<div class="qori">' + court(q.t) + '</div><h2 class="qq entre">' + md(q.q) + '</h2><div class="opts" id="opts">' +
    q.c.map((o, k) => '<button class="opt" data-act="pick" data-k="' + k + '"><span class="k">' + "ABCD"[k] + "</span><span>" + md(o) + '</span><span class="st"></span></button>').join("") + '</div><div id="apres">' + (ex ? '<div class="suite"><button class="btn v" data-act="qpass">' + ic("skip") + "Passer</button></div>" : "") + "</div></div>";
  if (QZ.deadline) { tickExam(); if (!QZ.timer) QZ.timer = setInterval(tickExam, 400); }
}
function pickAns(k) {
  if (!QZ || QZ.locked) return; const q = QZ.qs[QZ.i]; if (!q || k >= q.c.length) return; QZ.locked = true;
  const ok = k === q.a; QZ.ans[QZ.i] = { id: q.id, k, ok }; answerQuiz(q.id, ok);
  const opts = $$(".opt");
  if (QZ.mode === "exam") {
    opts[k].classList.add("sel"); opts.forEach((o, i) => { if (i !== k) o.classList.add("eff"); }); buzz();
    const z = QZ; setTimeout(() => { if (QZ !== z || QZ.fini) return; QZ.i++; drawQuiz(); }, 260); return;
  }
  $("#opts").classList.add("fige");
  opts.forEach((o, i) => { if (i === q.a) { o.classList.add("ok"); $(".st", o).innerHTML = ic("check"); } else if (i === k) { o.classList.add("ko"); $(".st", o).innerHTML = ic("x"); } else o.classList.add("eff"); });
  buzz(ok ? 10 : [20, 40, 20]);
  const der = QZ.i === QZ.qs.length - 1;
  $("#apres").innerHTML = '<div class="verdict ' + (ok ? "ok" : "ko") + '" role="status">' + ic(ok ? "check" : "x") + (ok ? "Exact" : "Pas tout à fait") + '</div><div class="expl"><div class="v"><div class="l">' + ic("bulb") + "Pourquoi</div><div>" + md(q.e) + "</div></div>" + (q.p ? '<div class="w"><div class="l">' + ic("warn") + "Le piège</div><div>" + md(q.p) + "</div></div>" : "") + "</div>" +
    '<div class="suite"><button class="lien" data-go="t-' + q.t.id + '">Relire la fiche</button><button class="btn p" data-act="qnext">' + (der ? "Voir le résultat" : "Question suivante") + "</button></div>";
  motsLexique($("#apres .expl"), new Set(), 4);
  const nx = $('[data-act="qnext"]'); if (nx) nx.focus({ preventScroll: true });
  /* toute l'explication devient visible d'elle-même : on glisse juste ce qu'il faut, sans faire sortir le verdict de l'écran */
  const r = $("#apres").getBoundingClientRect(), dy = Math.min(r.bottom - innerHeight, r.top - 48);
  if (dy > 4) scrollBy({ top: dy, behavior: calme() ? "auto" : "smooth" });
}
ACT.pick = (el) => pickAns(+el.dataset.k);
ACT.qnext = () => { if (!QZ) return; QZ.i++; scrollTo(0, 0); drawQuiz(); };
ACT.qpass = () => { if (!QZ || QZ.locked) return; QZ.ans[QZ.i] = null; QZ.i++; drawQuiz(); };

function mmss(ms) { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ":" + pad(s % 60); }
function tickExam() {
  if (!QZ || QZ.fini) { stopTimers(); return; }
  const t = $("#tm"), left = QZ.deadline - Date.now();
  if (t) { t.textContent = mmss(left); t.parentElement.classList.toggle("bas", left < 60000); }
  if (left <= 0) { stopTimers(); QZ.i = QZ.qs.length; endQuiz(true); }
}

function correction(q, a) {
  return '<div class="rate"><div class="q">' + md(q.q) + "</div>" + (a ? '<p class="m">Ta réponse : ' + md(q.c[a.k]) + "</p>" : '<p>Sans réponse.</p>') + '<p class="b">Bonne réponse : ' + md(q.c[q.a]) + "</p><p>" + md(q.e) + "</p>" + (q.p ? "<p><b>Le piège :</b> " + md(q.p) + "</p>" : "") + "</div>";
}
function endQuiz(tempsFini) {
  stopTimers();
  const box = $("#player"); const n = QZ.qs.length, good = QZ.ans.filter((a) => a && a.ok).length, pct = Math.round((100 * good) / n);
  if (QZ.ses) { SES.quizRes = { good, n, z: QZ }; sessionEnd(); return; }
  if (tempsFini) QZ.temps = true;
  const ex = QZ.mode === "exam", vides = QZ.qs.filter((q, i) => !QZ.ans[i]).length, rates = QZ.qs.map((q, i) => ({ q, a: QZ.ans[i] })).filter((o) => !(o.a && o.a.ok)); const note = Math.round((200 * good) / n) / 10;
  let record = false;
  if (ex && !QZ.fini) { const cle = QZ.scope === "all" ? "both" : QZ.scope; if (S.best[cle] === undefined || note > S.best[cle]) { record = S.best[cle] !== undefined; S.best[cle] = note; save(); } }
  QZ.fini = true;
  const par = {}; QZ.qs.forEach((q, i) => { const o = par[q.t.id] || (par[q.t.id] = { ok: 0, n: 0 }); o.n++; if (QZ.ans[i] && QZ.ans[i].ok) o.ok++; });
  const bilan = ex ? '<div class="bilan"><h3 class="tt" style="margin-top:0">Par thème</h3>' + Object.keys(par).sort((a, b) => par[a].ok / par[a].n - par[b].ok / par[b].n).map((id) => { const o = par[id]; return '<button class="bt" style="width:100%" data-go="t-' + id + '"><span>' + court(THM[id]) + " · " + esc(THM[id].title) + "</span><b>" + o.ok + "/" + o.n + "</b>" + bar((100 * o.ok) / o.n, o.ok / o.n >= 0.7 ? "ok" : "") + "</button>"; }).join("") + "</div>" : "";
  box.innerHTML = '<div class="jeuw ' + clsFor(QZ.scope) + '"><div class="res entre">' + rosp(THM[QZ.scope] || SUB[QZ.scope] ? QZ.scope : "home", pct, 170, ex ? fr(note, note % 1 ? 1 : 0) : pct + NB + "%", ex ? "sur 20" : good + " sur " + n) +
    "<h2>" + (pct >= 80 ? "Très solide." : pct >= 60 ? "Bon niveau." : pct >= 40 ? "Tu y es presque." : "À retravailler.") + "</h2><p>" + (QZ.temps ? "Temps écoulé. " : "") + (record ? "Nouveau record. " : "") + pl(good, "bonne réponse", "bonnes réponses") + " sur " + n + (vides ? ", " + vides + " sans réponse" : "") + ".</p>" +
    '<div class="row">' + (rates.length ? '<button class="btn p" data-act="qredo">Refaire ' + pl(rates.length, "question") + "</button>" : "") + '<button class="btn" data-act="qagain">' + (ex ? "Nouvel examen" : "Recommencer") + '</button><button class="btn v" data-back="' + QZ.back + '">Retour</button></div></div>' + bilan +
    (rates.length ? '<h3 class="tt">À corriger</h3><div>' + rates.map((o) => correction(o.q, o.a)).join("") + "</div>" : "") + "</div>";
  animer(box); scrollTo(0, 0);
}
ACT.qredo = () => { const ids = QZ.qs.filter((q, i) => !(QZ.ans[i] && QZ.ans[i].ok)).map((q) => q.id); startQuiz(shuffle(ids), { back: QZ.back, scope: QZ.scope, title: "Mes erreurs" }); scrollTo(0, 0); drawQuiz(); };
ACT.qagain = () => { if (QZ.mode === "exam") { UI.exc = UI.exc || {}; go("exam"); return; } startQuiz(shuffle(QZ.ids), { back: QZ.back, scope: QZ.scope, title: QZ.title }); scrollTo(0, 0); drawQuiz(); };

/* ---------- fin de séance ---------- */
function sessionEnd() {
  const box = $("#player"); if (!box) return; stopTimers();
  const n = PL.res.know + PL.res.almost + PL.res.no, q = SES.quizRes, act = actOf(today()), s = streak();
  const rates = q ? q.z.qs.map((x, i) => ({ q: x, a: q.z.ans[i] })).filter((o) => !(o.a && o.a.ok)) : [];
  box.innerHTML = '<div class="jeuw"><div class="res entre">' + rosp("home", Math.min(100, (100 * act) / S.goal), 150, act, "sur " + S.goal) + "<h2>Séance terminée.</h2><p>" + pl(n, "carte") + (q ? " et " + q.good + " " + (q.good > 1 ? "questions justes" : "question juste") + " sur " + q.n : "") + ". " + (act >= S.goal ? "Objectif du jour atteint" + (s > 1 ? ", " + s + " jours d’affilée." : ".") : "Encore " + pl(S.goal - act, "réponse") + " pour l’objectif du jour.") + '</p><div class="row"><button class="btn p" data-go="home">Retour à l’accueil</button><button class="btn" data-act="sesagain">Une autre séance</button></div></div>' +
    (rates.length ? '<h3 class="tt">À relire</h3>' + rates.map((o) => correction(o.q, o.a)).join("") : "") + "</div>";
  animer(box); scrollTo(0, 0);
}
ACT.sesagain = () => { AFFICHE = ""; go("session" + (SES && SES.scope !== "all" ? "-" + SES.scope : "")); };

/* ---------- EXAMEN BLANC ---------- */
const EXDEF = { subj: "both", n: 20, timer: true };
VIEWS.exam = () => {
  const c = (UI.exc = Object.assign({}, EXDEF, UI.exc));
  const pick = (k, v, label) => '<button class="pick ' + (c[k] === v ? "on" : "") + '" aria-pressed="' + (c[k] === v) + '" data-act="exset" data-k="' + k + '" data-v="' + v + '">' + label + "</button>";
  const pool = themesOf(c.subj === "both" ? "all" : c.subj).reduce((a, t) => a + t.quiz.length, 0), n = Math.min(c.n, pool);
  const notes = [["both", "les deux matières"], ["macro", "Macro"], ["intro", "Intro éco"]].filter((b) => S.best[b[0]] !== undefined).map((b) => "<div><b>" + fr(S.best[b[0]], S.best[b[0]] % 1 ? 1 : 0) + "/20</b>" + b[1] + "</div>").join("");
  const enCours = QZ && QZ.mode === "exam" && !QZ.fini && (!QZ.deadline || QZ.deadline > Date.now());
  const html = top("<b>Examen blanc</b>", "home") + '<header class="band">' + rosace("home") + '<h1>Examen blanc</h1><p class="sub">Des questions mélangées, sans correction pendant l’épreuve. La note sur 20, le bilan par thème et les explications arrivent à la fin.</p></header><div class="page" style="max-width:640px;padding-top:8px">' +
    (enCours ? '<div class="chp"><div class="l">Un examen est en cours</div><div class="x">Question ' + (QZ.i + 1) + " sur " + QZ.qs.length + (QZ.deadline ? ", il reste " + mmss(QZ.deadline - Date.now()) : "") + '.</div><button class="btn p" data-go="examrun">Reprendre l’examen</button></div>' : "") +
    '<div class="chp"><div class="l">Matière</div><div class="opt2">' + pick("subj", "both", "Les deux") + pick("subj", "macro", "Macro") + pick("subj", "intro", "Intro éco") + '</div></div><div class="chp"><div class="l">Nombre de questions</div><div class="opt2">' + [10, 20, 30, 40].map((v) => pick("n", v, v)).join("") + '</div></div><div class="chp"><div class="l">Temps</div><div class="opt2">' + pick("timer", true, "45 s par question") + pick("timer", false, "Sans limite") + "</div></div>" +
    '<div class="row" style="margin-top:22px"><button class="btn p l" data-act="examgo">Commencer : ' + n + " questions" + (c.timer ? " en " + mmss(n * 45000) : "") + "</button></div>" + (notes ? '<h2 class="tt">Tes meilleures notes</h2><div class="nums">' + notes + "</div>" : "") + "</div>";
  return { html, titre: "Examen blanc" };
};
ACT.exset = (el) => { const v = el.dataset.v; UI.exc[el.dataset.k] = v === "true" ? true : v === "false" ? false : isNaN(+v) ? v : +v; const y = scrollY; render(); scrollTo(0, y); };
ACT.examgo = () => {
  const c = UI.exc, scope = c.subj === "both" ? "all" : c.subj;
  const ids = shuffle(themesOf(scope).flatMap((t) => t.quiz).map((q) => q.id)).slice(0, c.n);
  startQuiz(ids, { mode: "exam", back: "exam", scope, limit: c.timer ? ids.length * 45 : 0, title: "Examen blanc" });
  go("examrun");
};
VIEWS.examrun = () => {
  if (!QZ || QZ.mode !== "exam") return VIEWS.exam();
  return { html: top("<b>Examen blanc</b>", "exam") + '<div id="player"></div>', mount: () => { if (QZ.deadline && QZ.deadline <= Date.now() && !QZ.fini) { QZ.i = QZ.qs.length; endQuiz(true); } else drawQuiz(); }, jeu: true, titre: "Examen blanc" };
};
