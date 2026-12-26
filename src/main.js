/* ============ ÉcoFlash — événements et démarrage ============ */
document.addEventListener("click", (e) => {
  if (e.target.id === "sr") { closeSearch(); return; }
  if (e.target.id === "feuille") { fermeFeuille(); return; }
  const a = e.target.closest("[data-act]");
  if (a && ACT[a.dataset.act]) { if (a.tagName !== "DIV") e.preventDefault(); ACT[a.dataset.act](a, e); return; }
  const g = e.target.closest("[data-go],[data-back]");
  if (g) { if (e.ctrlKey || e.metaKey) return; e.preventDefault(); closeSearch(); if (g.dataset.back) go(g.dataset.back, true); else { if (g.dataset.go === ROUTE) AFFICHE = ""; go(g.dataset.go); } }
});

document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.id === "srq") { srUpdate(); return; }
  if (!t.dataset || !t.dataset.lab) return;
  const k = t.dataset.k, v = parseFloat(t.value), o = $("#v-" + k);
  if (t.dataset.lab === "mult") { UI.mult[k] = v; o.textContent = M_FMT[k](v); drawMult(); }
  else { UI.islm.p[k] = v; UI.islm.cas = ""; o.textContent = IL_FMT[k](v); drawIslm(); }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "examdate" && e.target.value) { S.exam = e.target.value; save(); toast(daysToExam() >= 0 ? "Partiels dans " + pl(daysToExam(), "jour") : "Date enregistrée"); }
});

document.addEventListener("keydown", (e) => {
  if ($("#sr").classList.contains("on")) {
    if (e.key === "Escape") { closeSearch(); e.preventDefault(); }
    else if (e.key === "ArrowDown") { srMove(1); e.preventDefault(); }
    else if (e.key === "ArrowUp") { srMove(-1); e.preventDefault(); }
    else if (e.key === "Enter") { srGo(SR.sel); e.preventDefault(); }
    return;
  }
  if ($("#feuille").classList.contains("on")) { if (e.key === "Escape") { fermeFeuille(); e.preventDefault(); } return; }
  const tag = (e.target.tagName || "").toLowerCase();
  if (tag === "input" || tag === "textarea") { if (e.key === "Escape") e.target.blur(); return; }
  if (e.target.classList && e.target.classList.contains("lx") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); ACT.lx(e.target, e); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "/") { e.preventDefault(); openSearch(); return; }
  const surBtn = tag === "button" || tag === "a" || tag === "summary";
  if ($("#fc") && PL) {
    if ((e.key === " " || e.key === "Enter") && !surBtn) { e.preventDefault(); flipCard(); }
    else if (PL.flipped) {
      if (e.key === "1" || e.key === "ArrowLeft") ansCard("no");
      else if (e.key === "2" || e.key === "ArrowDown") { e.preventDefault(); ansCard("almost"); }
      else if (e.key === "3" || e.key === "ArrowRight") ansCard("know");
    } else if (e.key === "ArrowUp" || e.key === "ArrowRight") { e.preventDefault(); flipCard(); }
    return;
  }
  if ($("#opts") && QZ) {
    let k = "1234".indexOf(e.key); if (k < 0 && e.key.length === 1) k = "abcd".indexOf(e.key.toLowerCase());
    if (k >= 0) { pickAns(k); return; }
    if ((e.key === "Enter" || e.key === " ") && !surBtn && $('[data-act="qnext"]')) { e.preventDefault(); ACT.qnext(); }
  }
});

try { history.scrollRestoration = "manual"; } catch (e) { /* ignoré */ }
window.addEventListener("hashchange", () => {
  const h = (location.hash || "").slice(1) || "home";
  if (h !== ROUTE) { DEFIL[ROUTE] = window.scrollY; ROUTE = h; closeSearch(); render(true); }
});
if (window.matchMedia) { const m = matchMedia("(prefers-color-scheme: dark)"); if (m.addEventListener) m.addEventListener("change", applique); }

function start(d) {
  if (d && d.route) { ROUTE = d.route; if (d.mult) UI.mult = d.mult; if (d.islm) UI.islm = d.islm; }
  applique(); menus(); render();
}
const HOT = window.claude && window.claude.hot;
try { if (HOT && HOT.snapshot) HOT.snapshot(() => ({ route: ROUTE, mult: UI.mult, islm: UI.islm })); } catch (e) { /* ignoré */ }
if (HOT && HOT.ready) HOT.ready(start); else start((HOT && HOT.data) || {});
/* hors ligne : seulement sur le site publié (GitHub Pages ou Cloudflare) ; 127.0.0.1 sert à le tester */
if ("serviceWorker" in navigator && /\.(github\.io|workers\.dev)$|^127\.0\.0\.1$/.test(location.hostname)) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
