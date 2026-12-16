/* ============ ÉcoFlash — noyau : outils, stockage, statistiques ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sub = (s) => s.replace(/~([^~]+)~/g, "<sub>$1</sub>").replace(/\^([A-Za-z0-9])/g, "<sup>$1</sup>").replace(/\b([A-Za-zΔ])_([A-Za-z0-9]{1,3})\b/g, "$1<sub>$2</sub>");
const fm = (s) => sub(esc(s));
function md(s) {
  const keep = [];
  s = esc(s).replace(/`([^`]+)`/g, (m, f) => { keep.push('<span class="f">' + sub(f) + "</span>"); return "\u0001" + (keep.length - 1) + "\u0001"; });
  s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>").replace(/==([^=]+)==/g, "<mark>$1</mark>");
  s = sub(s);
  return s.replace(/\u0001(\d+)\u0001/g, (m, i) => keep[+i]);
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fr = (n, d = 0) => Number(n).toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const plain = (s) => String(s).replace(/[`*~^=]/g, "");
function hid(str) { let h = 5381; for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }

const IC = {
  home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.8V20h13V9.8"/>',
  trend: '<path d="M4 4v16h16"/><path d="m7.5 14.5 3.5-4 3 3 4.5-6"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>',
  zap: '<path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
  timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.5M9.5 2.5h5"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h1.5M14 12h1.5M8.5 16h1.5M14 16h1.5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  back: '<path d="M19 12H5.5M11.5 6 5.5 12l6 6"/>',
  chev: '<path d="m9 5.5 6.5 6.5L9 18.5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  flame: '<path d="M12 3.2c.9 3.2 5.3 5.2 5.3 10.1a5.3 5.3 0 0 1-10.6 0c0-2 .9-3.4 2.1-4.5.1 1.7.9 2.8 2 3 .3-3.4-.7-5.4 1.2-8.6z"/>',
  cards: '<rect x="3.5" y="7.5" width="13" height="12" rx="2.5"/><path d="M7.5 7.5v-1A2.5 2.5 0 0 1 10 4h8.5A2.5 2.5 0 0 1 21 6.5V15a2.5 2.5 0 0 1-2.5 2.5H17"/>',
  list: '<path d="M9 6.5h11M9 12h11M9 17.5h11"/><path d="m3.5 6.5 1 1 2-2M3.5 12l1 1 2-2M3.5 17.5l1 1 2-2"/>',
  quiz: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.4M12 16.6v.1"/>',
  doc: '<path d="M6.5 3.5h7l4 4v13h-11z"/><path d="M13.5 3.5v4h4M9 12h6M9 15.5h6"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.1"/>',
  warn: '<path d="M12 4 3 19.5h18z"/><path d="M12 10v4.5M12 17.3v.1"/>',
  bulb: '<path d="M9 17.5h6M10 20.5h4M12 3.5a5.5 5.5 0 0 0-3.2 10c.7.5 1.2 1.3 1.2 2.2v.3h4v-.3c0-.9.5-1.7 1.2-2.2A5.5 5.5 0 0 0 12 3.5z"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  sigma: '<path d="M18 5.5H6.5l6 6.5-6 6.5H18"/>',
  refresh: '<path d="M20 11.5A8 8 0 0 0 5.6 7.4M4 4v4h4M4 12.5a8 8 0 0 0 14.4 4.1M20 20v-4h-4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  lock: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  hash: '<path d="M9 4 7.5 20M16.5 4 15 20M4.5 9h16M3.5 15h16"/>'
};
const ic = (n, c = "") => '<svg class="ic ' + c + '" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + "</svg>";

/* ---------- index du contenu ---------- */
const THM = {}; const SUB = {}; const CARD = {}; const QUES = {};
SUBJECTS.forEach((s) => (SUB[s.id] = s));
THEMES.forEach((t) => {
  THM[t.id] = t;
  t.cards.forEach((c) => { c.id = t.id + ":" + hid(c.q); CARD[c.id] = { c, t }; });
  t.quiz.forEach((q) => { q.id = t.id + ":" + hid(q.q); QUES[q.id] = { q, t }; });
  t.todo = t.todo.map((x) => ({ id: t.id + ":" + hid(x), x }));
});
const themesOf = (scope) => scope === "all" ? THEMES : SUB[scope] ? THEMES.filter((t) => t.subject === scope) : THM[scope] ? [THM[scope]] : [];

/* ---------- stockage ---------- */
const KEY = "ecoflash.v1";
const DAY = 86400000;
let S;
function defaults() { return { cards: {}, quiz: {}, chk: {}, read: {}, days: {}, exam: "2027-01-04", goal: 20, best: {} }; }
function loadS() { try { const r = localStorage.getItem(KEY); if (r) return Object.assign(defaults(), JSON.parse(r)); } catch (e) { /* stockage indisponible */ } return defaults(); }
let saveT;
function save() { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignoré */ } }, 120); }
S = loadS();

const pad = (n) => String(n).padStart(2, "0");
const dkey = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const today = () => dkey(new Date());
function bump(kind) { const k = today(); const d = S.days[k] || (S.days[k] = { c: 0, q: 0 }); d[kind]++; }
function actOf(k) { const d = S.days[k]; return d ? d.c + d.q : 0; }
function streak() {
  let n = 0; const d = new Date();
  if (!actOf(dkey(d))) d.setDate(d.getDate() - 1);
  while (actOf(dkey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function lastDays(n) { const out = []; const d = new Date(); d.setDate(d.getDate() - (n - 1)); for (let i = 0; i < n; i++) { out.push({ k: dkey(d), v: actOf(dkey(d)) }); d.setDate(d.getDate() + 1); } return out; }
function daysToExam() { const t = new Date(S.exam + "T00:00:00"); const n = new Date(); n.setHours(0, 0, 0, 0); return Math.round((t - n) / DAY); }

/* ---------- répétition espacée (Leitner, intervalles courts pour une échéance proche) ---------- */
const INT = [0, 1, 2, 4, 8];
const cState = (id) => S.cards[id];
const isMastered = (id) => !!S.cards[id] && S.cards[id].b >= 3;
const isDue = (id) => !!S.cards[id] && S.cards[id].d <= Date.now();
function answerCard(id, res) {
  const now = Date.now(); const c = S.cards[id] || { b: 0, d: 0, n: 0, k: 0 };
  c.n++;
  if (res === "no") { c.b = 0; c.d = now + 10 * 60000; }
  else if (res === "almost") { c.b = Math.max(1, Math.min(c.b, 2)); c.d = now + DAY; }
  else { c.k++; c.b = c.n === 1 ? 2 : Math.min(4, c.b + 1); c.d = now + INT[c.b] * DAY; }
  S.cards[id] = c; bump("c"); save();
}
function answerQuiz(id, ok) {
  const q = S.quiz[id] || { r: 0, w: 0, last: false };
  if (ok) q.r++; else q.w++; q.last = ok; S.quiz[id] = q; bump("q"); save();
}

/* ---------- statistiques ---------- */
function themeStats(t) {
  const todo = t.todo.filter((x) => S.chk[x.id]).length;
  const cm = t.cards.filter((c) => isMastered(c.id)).length;
  const cs = t.cards.filter((c) => S.cards[c.id]).length;
  const qc = t.quiz.filter((q) => S.quiz[q.id] && S.quiz[q.id].last).length;
  const qs = t.quiz.filter((q) => S.quiz[q.id]).length;
  const due = t.cards.filter((c) => isDue(c.id)).length;
  const pct = Math.round(100 * (todo / t.todo.length + cm / t.cards.length + qc / t.quiz.length) / 3);
  return { todo, ttot: t.todo.length, cm, cs, ctot: t.cards.length, qc, qs, qtot: t.quiz.length, due, pct, read: !!S.read[t.id] };
}
function scopeStats(scope) {
  const ts = themesOf(scope).map(themeStats);
  const sum = (k) => ts.reduce((a, s) => a + s[k], 0);
  return { cm: sum("cm"), cs: sum("cs"), ctot: sum("ctot"), qc: sum("qc"), qs: sum("qs"), qtot: sum("qtot"), todo: sum("todo"), ttot: sum("ttot"), due: sum("due"),
    pct: ts.length ? Math.round(ts.reduce((a, s) => a + s.pct, 0) / ts.length) : 0, themes: ts.length };
}

/* ---------- construction des files de révision ---------- */
function cardQueue(scope, mode, limit) {
  const all = themesOf(scope).flatMap((t) => t.cards);
  if (mode === "all") return shuffle(all).map((c) => c.id);
  const due = all.filter((c) => isDue(c.id)).sort((a, b) => S.cards[a.id].d - S.cards[b.id].d);
  const fresh = shuffle(all.filter((c) => !S.cards[c.id]));
  let q = due.concat(fresh.slice(0, scope === "all" || SUB[scope] ? 8 : 12));
  if (limit) q = q.slice(0, limit);
  return q.map((c) => c.id);
}
function weakestCards(scope, n) {
  const all = themesOf(scope).flatMap((t) => t.cards).filter((c) => S.cards[c.id]);
  return all.sort((a, b) => S.cards[a.id].b - S.cards[b.id].b || S.cards[a.id].d - S.cards[b.id].d).slice(0, n).map((c) => c.id);
}
function quizPool(scope, n) {
  const all = themesOf(scope).flatMap((t) => t.quiz);
  const missed = shuffle(all.filter((q) => S.quiz[q.id] && !S.quiz[q.id].last));
  const fresh = shuffle(all.filter((q) => !S.quiz[q.id]));
  const rest = shuffle(all.filter((q) => S.quiz[q.id] && S.quiz[q.id].last));
  return missed.concat(fresh, rest).slice(0, n).map((q) => q.id);
}

/* ---------- toast ---------- */
let toastT;
function toast(msg) { const t = $("#toast"); if (!t) return; t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 1900); }
const buzz = (n = 8) => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) { /* ignoré */ } };

/* ---------- anneaux de progression ---------- */
function ring(pct, size, stroke, label, small) {
  const r = (size - stroke) / 2; const C = 2 * Math.PI * r;
  return '<div class="ring" style="width:' + size + "px;height:" + size + 'px"><svg width="' + size + '" height="' + size + '"><circle class="rbg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke + '"/>' +
    '<circle class="rfg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke + '" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" data-to="' + C * (1 - clamp(pct, 0, 100) / 100) + '"/></svg>' +
    '<div class="rtx"><b>' + label + "</b>" + (small ? "<small>" + small + "</small>" : "") + "</div></div>";
}
function animateRings(root = document) {
  requestAnimationFrame(() => requestAnimationFrame(() => $$(".rfg[data-to]", root).forEach((c) => (c.style.strokeDashoffset = c.dataset.to))));
  $$(".bar > i[data-w]", root).forEach((b) => requestAnimationFrame(() => requestAnimationFrame(() => (b.style.width = b.dataset.w + "%"))));
}
const bar = (pct, cls = "") => '<div class="bar ' + cls + '"><i data-w="' + clamp(pct, 0, 100) + '"></i></div>';
