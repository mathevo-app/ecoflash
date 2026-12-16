/* ============ ÉcoFlash — flashcards, QCM, séance, examen blanc ============ */
let PL = null;   // flashcards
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
const sessionSteps = (n) => '<div class="sessionstep"><span class="chip ' + (n === 1 ? "on" : "") + '">1 · Flashcards</span><span class="chip ' + (n === 2 ? "on" : "") + '">2 · QCM</span></div>';

/* ---------- vues ---------- */
VIEWS.play = (args) => {
  const kind = args[0], scope = args[1] || "all", opt = args[2];
  const back = THM[scope] ? "t-" + scope + "-" + (kind === "cards" ? "cards" : "quiz") : SUB[scope] ? scope : "home";
  if (kind === "cards") {
    const mode = opt === "all" ? "all" : "due";
    PL = { scope, mode, queue: cardQueue(scope, mode), i: 0, flipped: false, busy: false, res: { know: 0, almost: 0, no: 0 }, wrong: [], re: {}, back, ses: null };
    return { html: top("<b>Flashcards</b>", back) + '<div id="player"></div>', cls: clsFor(scope), mount: drawCards };
  }
  let ids = themesOf(scope).flatMap((t) => t.quiz).filter((q) => opt !== "err" || (S.quiz[q.id] && !S.quiz[q.id].last)).map((q) => q.id);
  ids = shuffle(ids); if (THM[scope] === undefined) ids = ids.slice(0, opt === "err" ? 30 : 20);
  startQuiz(ids, { back, scope, title: opt === "err" ? "Mes erreurs" : "QCM" });
  return { html: top("<b>" + (opt === "err" ? "Mes erreurs" : "QCM") + "</b>", back) + '<div id="player"></div>', cls: clsFor(scope), mount: drawQuiz };
};

VIEWS.session = (args) => {
  const scope = args[0] || "all"; const plan = sessionPlan(scope);
  SES = { scope, plan };
  PL = { scope, mode: "session", queue: plan.cards.slice(), i: 0, flipped: false, busy: false, res: { know: 0, almost: 0, no: 0 }, wrong: [], re: {}, back: scope === "all" ? "home" : scope, ses: true };
  QZ = null;
  return { html: top("<b>Séance du jour</b>", PL.back) + '<div id="player"></div>', cls: clsFor(scope), mount() { if (PL.queue.length) drawCards(); else sessionQuiz(); } };
};

/* ---------- FLASHCARDS ---------- */
function drawCards() {
  const box = $("#player"); if (!box) return;
  if (!PL.queue.length) {
    box.innerHTML = '<div class="empty card"><div class="eyebrow">Tout est à jour</div><h2 class="h2">Rien à revoir pour le moment</h2><p class="mut">Les prochaines cartes reviennent selon ton rythme. Tu peux quand même tout parcourir.</p><div class="row" style="justify-content:center"><button class="btn primary" data-go="play-cards-' + PL.scope + '-all">Tout parcourir</button><button class="btn" data-go="' + PL.back + '">Retour</button></div></div>';
    return;
  }
  if (PL.i >= PL.queue.length) return endCards();
  const { c, t } = CARD[PL.queue[PL.i]];
  PL.flipped = false; PL.busy = false;
  const pct = Math.round(100 * PL.i / PL.queue.length);
  box.innerHTML = '<div class="deckwrap">' + (PL.ses ? sessionSteps(1) : "") +
    '<div class="deckhead"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (PL.i + 1) + " / " + PL.queue.length + "</span></div>" +
    '<div class="fcw enter s-' + t.subject + '" id="fcw"><div class="fcbadge k">Je sais</div><div class="fcbadge n">Pas encore</div>' +
    '<div class="fc" id="fc"><div class="fcin">' +
    '<div class="face front"><div class="tag"><i></i>' + SUB[t.subject].short + " · " + t.num + '</div><div class="body"><div class="q">' + md(c.q) + '</div></div><div class="hint"><span>Réponds dans ta tête, puis retourne</span><span><kbd>Espace</kbd></span></div></div>' +
    '<div class="face back"><div class="tag"><i></i>Réponse</div><div class="body"><div class="a">' + md(c.a) + '</div></div><div class="hint"><span>Glisse à droite : je sais · à gauche : pas encore</span><span><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd></span></div></div>' +
    '</div></div></div><div id="acts" class="fcflip"><button class="btn lg" data-act="flip">Retourner la carte</button></div></div>';
  bindDeck();
}
const ACTS_HTML = '<button class="btn no" data-act="ans" data-r="no">Pas encore<small>à revoir bientôt</small></button><button class="btn almost" data-act="ans" data-r="almost">Presque<small>demain</small></button><button class="btn know" data-act="ans" data-r="know">Je sais<small>plus tard</small></button>';
function flipCard() {
  if (PL.busy || !$("#fc")) return;
  PL.flipped = !PL.flipped; $("#fc").classList.toggle("flip", PL.flipped);
  const a = $("#acts"); a.className = PL.flipped ? "fcactions" : "fcflip";
  a.innerHTML = PL.flipped ? ACTS_HTML : '<button class="btn lg" data-act="flip">Retourner la carte</button>';
}
function ansCard(res) {
  if (!PL || PL.busy || !PL.flipped) return; PL.busy = true;
  const id = PL.queue[PL.i]; const w = $("#fcw");
  w.classList.remove("enter"); w.style.transition = ""; w.classList.add(res === "no" ? "leave-n" : "leave-k");
  answerCard(id, res); PL.res[res]++; if (res !== "know" && !PL.wrong.includes(id)) PL.wrong.push(id);
  if (res === "no" && (PL.re[id] || 0) < 2) { PL.re[id] = (PL.re[id] || 0) + 1; PL.queue.splice(Math.min(PL.queue.length, PL.i + 4), 0, id); }
  buzz();
  setTimeout(() => { PL.i++; drawCards(); }, 270);
}
function bindDeck() {
  const w = $("#fcw"); if (!w) return;
  let sx = 0, dx = 0, drag = false, moved = false;
  const kb = $(".fcbadge.k", w), nb = $(".fcbadge.n", w);
  w.addEventListener("pointerdown", (e) => { if (PL.busy) return; drag = true; moved = false; sx = e.clientX; dx = 0; w.style.transition = "none"; try { w.setPointerCapture(e.pointerId); } catch (x) { /* ignoré */ } });
  w.addEventListener("pointermove", (e) => {
    if (!drag) return; dx = e.clientX - sx; if (Math.abs(dx) > 9) moved = true; if (!moved || !PL.flipped) return;
    w.style.transform = "translateX(" + dx + "px) rotate(" + dx / 24 + "deg)"; kb.style.opacity = clamp(dx / 110, 0, 1); nb.style.opacity = clamp(-dx / 110, 0, 1);
  });
  const end = () => {
    if (!drag) return; drag = false; w.style.transition = "transform .3s cubic-bezier(.2,.8,.2,1)";
    if (!moved) { flipCard(); return; }
    if (PL.flipped && Math.abs(dx) > 100) { ansCard(dx > 0 ? "know" : "no"); return; }
    w.style.transform = ""; kb.style.opacity = 0; nb.style.opacity = 0;
  };
  w.addEventListener("pointerup", end); w.addEventListener("pointercancel", end);
}
ACT.flip = () => flipCard();
ACT.ans = (el) => ansCard(el.dataset.r);

function endCards() {
  const box = $("#player"); const n = PL.res.know + PL.res.almost + PL.res.no;
  const pct = n ? Math.round(100 * PL.res.know / n) : 0;
  const nextQ = PL.ses && SES && SES.plan.quiz.length;
  box.innerHTML = '<div class="deckwrap res card enter">' + (PL.ses ? sessionSteps(1) : "") + ring(pct, 150, 12, pct + "%", "sus") +
    '<div class="big">' + (pct >= 80 ? "Solide." : pct >= 50 ? "Ça rentre." : "On y retourne.") + '</div><p class="mut">' + PL.res.know + " je sais · " + PL.res.almost + " presque · " + PL.res.no + " pas encore. Les cartes ratées reviennent plus vite.</p>" +
    '<div class="row" style="justify-content:center;margin-top:18px">' +
    (nextQ ? '<button class="btn primary lg" data-act="sesnext">Passer aux QCM ' + ic("chev") + "</button>" :
      PL.ses ? '<button class="btn primary lg" data-go="home">Terminer</button>' :
        '<button class="btn primary" data-go="play-quiz-' + PL.scope + '">' + ic("quiz") + " Passer au QCM</button>") +
    (PL.wrong.length && !PL.ses ? '<button class="btn" data-act="redocards">Refaire les ' + PL.wrong.length + " à revoir</button>" : "") +
    (!PL.ses ? '<button class="btn ghost" data-go="' + PL.back + '">Retour</button>' : "") + "</div></div>";
  animateRings(box);
}
ACT.redocards = () => { PL.queue = shuffle(PL.wrong); PL.wrong = []; PL.i = 0; PL.res = { know: 0, almost: 0, no: 0 }; PL.re = {}; drawCards(); };
ACT.sesnext = () => sessionQuiz();

/* ---------- QCM ---------- */
function prepQ(id) {
  const { q, t } = QUES[id]; const idx = shuffle([0, 1, 2, 3]);
  return { id, t, q: q.q, c: idx.map((k) => q.c[k]), a: idx.indexOf(q.a), e: q.e };
}
function startQuiz(ids, o) {
  stopTimers();
  QZ = { qs: ids.map(prepQ), ids, i: 0, ans: [], mode: o.mode || "practice", back: o.back || "home", scope: o.scope, ses: !!o.ses, title: o.title || "QCM", deadline: o.limit ? Date.now() + o.limit * 1000 : 0, locked: false, timer: null };
}
function sessionQuiz() {
  const ids = SES ? SES.plan.quiz : [];
  if (!ids.length) { sessionEnd(); return; }
  startQuiz(ids, { back: PL ? PL.back : "home", ses: true, title: "Séance" });
  drawQuiz();
}
function drawQuiz() {
  const box = $("#player"); if (!box) return;
  if (!QZ || !QZ.qs.length) { box.innerHTML = '<div class="empty card"><div class="eyebrow">Rien à faire</div><h2 class="h2">Aucune question dans cette sélection</h2><div class="row" style="justify-content:center"><button class="btn primary" data-go="' + (QZ ? QZ.back : "home") + '">Retour</button></div></div>'; return; }
  if (QZ.i >= QZ.qs.length) return endQuiz();
  const q = QZ.qs[QZ.i]; QZ.locked = false;
  const pct = Math.round(100 * QZ.i / QZ.qs.length);
  box.innerHTML = '<div class="qz s-' + q.t.subject + '">' + (QZ.ses ? sessionSteps(2) : "") +
    '<div class="deckhead"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="cnt">' + (QZ.i + 1) + " / " + QZ.qs.length + "</span>" + (QZ.deadline ? '<span class="timer" id="tm"></span>' : "") + "</div>" +
    '<div class="eyebrow" style="margin:0">' + SUB[q.t.subject].short + " · " + q.t.num + '</div><div class="qq enter">' + md(q.q) + '</div><div class="opts" id="opts">' +
    q.c.map((o, k) => '<button class="opt enter" style="animation-delay:' + k * 55 + 'ms" data-act="pick" data-k="' + k + '"><span class="k">' + "ABCD"[k] + "</span><span>" + md(o) + '</span><span class="st"></span></button>').join("") + '</div><div id="after"></div></div>';
  if (QZ.deadline) { tickExam(); if (!QZ.timer) QZ.timer = setInterval(tickExam, 400); }
}
function pickAns(k) {
  if (!QZ || QZ.locked) return; const q = QZ.qs[QZ.i]; if (!q) return; QZ.locked = true;
  const ok = k === q.a; QZ.ans.push({ id: q.id, k, ok }); answerQuiz(q.id, ok);
  const opts = $$(".opt");
  if (QZ.mode === "exam") {
    opts[k].classList.add("sel"); opts.forEach((o, i) => { if (i !== k) o.classList.add("dim"); }); buzz();
    setTimeout(() => { QZ.i++; drawQuiz(); }, 320); return;
  }
  $("#opts").classList.add("lock");
  opts.forEach((o, i) => { if (i === q.a) { o.classList.add("ok"); $(".st", o).innerHTML = ic("check"); } else if (i === k) { o.classList.add("bad"); $(".st", o).innerHTML = ic("x"); } else o.classList.add("dim"); });
  buzz(ok ? 10 : [20, 40, 20]);
  const last = QZ.i === QZ.qs.length - 1;
  $("#after").innerHTML = '<div class="expl ' + (ok ? "ok" : "ko") + '"><div class="t">' + (ok ? "Exact" : "Pas tout à fait") + "</div>" + md(q.e) + '</div><div class="qfoot"><button class="btn primary" data-act="qnext">' + (last ? "Voir le résultat" : "Question suivante") + " " + ic("chev") + "</button></div>";
  const nx = $('[data-act="qnext"]'); if (nx) nx.focus({ preventScroll: true });
}
ACT.pick = (el) => pickAns(+el.dataset.k);
ACT.qnext = () => { if (!QZ) return; QZ.i++; drawQuiz(); };

function mmss(ms) { const s = Math.max(0, Math.ceil(ms / 1000)); return pad(Math.floor(s / 60)) + ":" + pad(s % 60); }
function tickExam() {
  const t = $("#tm"); if (!t || !QZ) return; const left = QZ.deadline - Date.now();
  t.textContent = mmss(left); t.classList.toggle("low", left < 60000);
  if (left <= 0) { stopTimers(); QZ.i = QZ.qs.length; endQuiz(true); }
}

function endQuiz(timeUp) {
  stopTimers();
  const box = $("#player"); const n = QZ.qs.length; const good = QZ.ans.filter((a) => a.ok).length; const pct = Math.round(100 * good / n);
  const wrong = QZ.ans.filter((a) => !a.ok); const unans = n - QZ.ans.length;
  if (QZ.ses) { SES.quizRes = { good, n }; sessionEnd(); return; }
  const note = Math.round(200 * good / n) / 10;
  if (QZ.mode === "exam") { const key = (UI.exc && UI.exc.subj) || "both"; if (!S.best[key] || note > S.best[key]) { S.best[key] = note; save(); } }
  const byTheme = {}; QZ.qs.forEach((q, i) => { const a = QZ.ans[i]; const o = byTheme[q.t.id] || (byTheme[q.t.id] = { ok: 0, n: 0 }); o.n++; if (a && a.ok) o.ok++; });
  const missHtml = wrong.map((a) => { const q = QZ.qs.find((x) => x.id === a.id); return '<div class="missitem"><div class="qm">' + md(q.q) + '</div><div class="am">Ta réponse : ' + md(q.c[a.k]) + "<br>Bonne réponse : <b>" + md(q.c[q.a]) + "</b><br>" + md(q.e) + "</div></div>"; }).join("");
  const themeHtml = QZ.mode === "exam" ? '<div class="tbl-wrap" style="margin-top:22px;text-align:left"><table class="tbl"><thead><tr><th>Thème</th><th>Score</th><th></th></tr></thead><tbody>' + Object.keys(byTheme).map((id) => { const o = byTheme[id]; return '<tr><td>' + esc(SUB[THM[id].subject].short + " · " + THM[id].title) + "</td><td><b>" + o.ok + "/" + o.n + '</b></td><td style="width:34%">' + bar(100 * o.ok / o.n, o.ok / o.n >= 0.7 ? "good" : "") + "</td></tr>"; }).join("") + "</tbody></table></div>" : "";
  box.innerHTML = '<div class="qz res enter"><div class="card">' + ring(pct, 160, 13, QZ.mode === "exam" ? fr(note, 1) : pct + "%", QZ.mode === "exam" ? "sur 20" : good + "/" + n) +
    '<div class="big">' + (timeUp ? "Temps écoulé. " : "") + (pct >= 80 ? "Très solide." : pct >= 60 ? "Bon niveau." : pct >= 40 ? "Presque." : "À retravailler.") + '</div><p class="mut">' + good + " bonnes réponses sur " + n + (unans ? " (" + unans + " sans réponse)" : "") + ".</p>" + themeHtml +
    '<div class="row" style="justify-content:center;margin-top:22px">' + (wrong.length ? '<button class="btn primary" data-act="qredo">Refaire mes ' + wrong.length + " erreurs</button>" : "") + '<button class="btn" data-act="qagain">Recommencer</button><button class="btn ghost" data-go="' + QZ.back + '">Retour</button></div></div>' +
    (wrong.length ? '<div class="miss"><div class="h3">À corriger</div>' + missHtml + "</div>" : "") + "</div>";
  animateRings(box);
}
ACT.qredo = () => { const ids = QZ.ans.filter((a) => !a.ok).map((a) => a.id); startQuiz(shuffle(ids), { back: QZ.back, scope: QZ.scope, title: "Mes erreurs" }); drawQuiz(); };
ACT.qagain = () => { const m = QZ.mode; const ids = shuffle(QZ.ids); startQuiz(ids, { back: QZ.back, scope: QZ.scope, mode: m, limit: m === "exam" ? ids.length * 45 : 0 }); drawQuiz(); };

/* ---------- fin de séance ---------- */
function sessionEnd() {
  const box = $("#player"); if (!box) return;
  const n = PL.res.know + PL.res.almost + PL.res.no; const q = SES.quizRes;
  box.innerHTML = '<div class="deckwrap res card enter"><div class="eyebrow">Séance terminée</div><div class="big" style="font-size:clamp(34px,6vw,52px)">Bien joué.</div>' +
    '<div class="row" style="justify-content:center;gap:34px;margin:22px 0"><div class="stat"><b>' + n + '</b><small>cartes</small></div><div class="stat"><b>' + (q ? q.good + "/" + q.n : "—") + '</b><small>QCM justes</small></div><div class="stat"><b>' + streak() + '</b><small>jours d’affilée</small></div></div>' +
    '<p class="mut">' + (actOf(today()) >= S.goal ? "Objectif du jour atteint." : "Encore " + Math.max(0, S.goal - actOf(today())) + " réponses pour l’objectif du jour.") + '</p><div class="row" style="justify-content:center;margin-top:18px"><button class="btn primary" data-go="home">Retour à l’accueil</button><button class="btn" data-act="sesagain">Une autre séance</button></div></div>';
}
ACT.sesagain = () => { ROUTE = "x"; go("session" + (SES && SES.scope !== "all" ? "-" + SES.scope : "")); };

/* ---------- EXAMEN BLANC ---------- */
VIEWS.exam = () => {
  const c = UI.exc || (UI.exc = { subj: "both", n: 20, timer: true });
  const pick = (k, v, label) => '<button class="pick ' + (c[k] === v ? "on" : "") + '" data-act="exset" data-k="' + k + '" data-v="' + v + '">' + label + "</button>";
  const pool = themesOf(c.subj === "both" ? "all" : c.subj).reduce((a, t) => a + t.quiz.length, 0);
  const n = Math.min(c.n, pool);
  const best = (k, l) => S.best[k] ? '<div class="stat"><b>' + fr(S.best[k], 1) + '</b><small>meilleure note · ' + l + "</small></div>" : "";
  const html = top("<b>Examen blanc</b>", "home") + '<div class="eyebrow">Mise en situation</div><h1 class="h1">Examen <em>blanc</em></h1><p class="lede">Des QCM mélangés, sans correction pendant l’épreuve, notés sur 20. La correction détaillée et le bilan par thème arrivent à la fin.</p>' +
    '<div class="card stack" style="gap:24px;max-width:680px"><div class="field"><div class="h3" style="margin:0">Matière</div><div class="opts2">' + pick("subj", "both", "Les deux") + pick("subj", "macro", "Macroéconomie 1") + pick("subj", "intro", "Intro éco") + '</div></div>' +
    '<div class="field"><div class="h3" style="margin:0">Questions</div><div class="opts2">' + pick("n", 10, "10") + pick("n", 20, "20") + pick("n", 30, "30") + pick("n", 40, "40") + '</div></div>' +
    '<div class="field"><div class="h3" style="margin:0">Chronomètre</div><div class="opts2">' + pick("timer", true, "45 s par question") + pick("timer", false, "Sans chrono") + '</div></div>' +
    '<div class="row"><button class="btn primary lg" data-act="examgo">Commencer · ' + n + " questions" + (c.timer ? " · " + mmss(n * 45000) : "") + '</button><div class="sp"></div>' + best("both", "les deux") + best("macro", "macro") + best("intro", "intro") + "</div></div>";
  return { html };
};
ACT.exset = (el) => { const v = el.dataset.v; UI.exc[el.dataset.k] = v === "true" ? true : v === "false" ? false : isNaN(+v) ? v : +v; render(); };
ACT.examgo = () => {
  const c = UI.exc; const scope = c.subj === "both" ? "all" : c.subj;
  const ids = shuffle(themesOf(scope).flatMap((t) => t.quiz).map((q) => q.id)).slice(0, c.n);
  startQuiz(ids, { mode: "exam", back: "exam", scope, limit: c.timer ? ids.length * 45 : 0, title: "Examen blanc" });
  go("examrun");
};
VIEWS.examrun = () => {
  if (!QZ || QZ.mode !== "exam") return VIEWS.exam();
  return { html: top("<b>Examen blanc</b>", "exam") + '<div id="player"></div>', mount: drawQuiz };
};
