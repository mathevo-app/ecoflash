/* ============ ÉcoFlash — démarrage et événements ============ */
document.addEventListener("click", (e) => {
  if (e.target.id === "sr") { closeSearch(); return; }
  const a = e.target.closest("[data-act]");
  if (a && ACT[a.dataset.act]) { e.preventDefault(); ACT[a.dataset.act](a, e); return; }
  const g = e.target.closest("[data-go]");
  if (g) { e.preventDefault(); closeSearch(); go(g.dataset.go); }
});

document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.id === "srq") { srUpdate(); return; }
  if (!t.dataset || !t.dataset.lab) return;
  const k = t.dataset.k, v = parseFloat(t.value);
  const lbl = $("#v-" + k);
  if (t.dataset.lab === "mult") { UI.mult[k] = v; if (lbl) lbl.textContent = k === "d" ? fr(v) : fr(v, 2); drawMult(); }
  else { UI.islm.p[k] = v; if (lbl) lbl.textContent = k === "c" || k === "kap" ? fr(v, 2) : fr(v); drawIslm(); }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "examdate" && e.target.value) { S.exam = e.target.value; save(); render(); }
});

document.addEventListener("keydown", (e) => {
  const sr = $("#sr");
  if (sr && sr.classList.contains("on")) {
    if (e.key === "Escape") { closeSearch(); e.preventDefault(); }
    else if (e.key === "ArrowDown") { srMove(1); e.preventDefault(); }
    else if (e.key === "ArrowUp") { srMove(-1); e.preventDefault(); }
    else if (e.key === "Enter") { srGo(SR.sel); e.preventDefault(); }
    return;
  }
  const tag = (e.target.tagName || "").toLowerCase();
  if (tag === "input" || tag === "textarea") { if (e.key === "Escape") e.target.blur(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "/") { e.preventDefault(); openSearch(); return; }
  const onBtn = tag === "button" || tag === "a";
  if ($("#fc") && PL) {
    if ((e.key === " " || e.key === "Enter") && !onBtn) { e.preventDefault(); flipCard(); }
    else if (PL.flipped) {
      if (e.key === "1" || e.key === "ArrowLeft") ansCard("no");
      else if (e.key === "2" || e.key === "ArrowDown") ansCard("almost");
      else if (e.key === "3" || e.key === "ArrowRight") ansCard("know");
    } else if (e.key === "ArrowUp" || e.key === "ArrowRight") flipCard();
    return;
  }
  if ($("#opts") && QZ) {
    let k = "1234".indexOf(e.key); if (k < 0 && e.key.length === 1) k = "abcd".indexOf(e.key.toLowerCase());
    if (k >= 0) { pickAns(k); return; }
    if ((e.key === "Enter" || e.key === " ") && !onBtn && $('[data-act="qnext"]')) { e.preventDefault(); ACT.qnext(); }
  }
});

window.addEventListener("hashchange", () => {
  const h = (location.hash || "").slice(1) || "home";
  if (h !== ROUTE) { ROUTE = h; render(); }
});

function start(d) {
  if (d && d.route) { ROUTE = d.route; if (d.mult) UI.mult = d.mult; if (d.islm) UI.islm = d.islm; }
  render();
}
try { if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => ({ route: ROUTE, mult: UI.mult, islm: UI.islm })); } catch (e) { /* ignoré */ }
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start); else start((window.claude && window.claude.hot && window.claude.hot.data) || {});
