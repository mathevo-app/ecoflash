/* ============ ÉcoFlash — noyau : outils, écriture des textes et des formules, stockage, statistiques ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const NB = "\u00a0", FINE = "\u202f";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- formules : une petite composition « façon LaTeX » (lettres en italique mathématique, vraies fractions) ----------
   Écriture attendue dans le contenu : k = ΔY/ΔI = 1/(1 − c) · C₀ ou C~0~ · M^T · Yd · mots entiers laissés droits. */
const MX_MOTS = /^(PIB|PNB|TVA|VA|TR|IS|LM|BC|de|du|en|au|la|le|un|si|et|ou|x)$/;
const MX_BAS = "₀₁₂₃₄₅₆₇₈₉", MX_HAUT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const mxI = (c) => ("YV".includes(c) ? '<i class="y">' : "TPFWMNU".includes(c) ? '<i class="t">' : "CIXKSZEHJ".includes(c) ? '<i class="c">' : "<i>") + c + "</i>";
function mxJetons(s) {
  const out = []; let i = 0; const n = s.length;
  const lettre = (c) => /[A-Za-zÀ-ÖØ-öø-ÿŒœΑ-Ωα-ω]/.test(c);
  while (i < n) {
    const r = s.slice(i); let m;
    if ((m = r.match(/^\s+/))) { out.push({ k: "esp" }); i += m[0].length; continue; }
    if ((m = r.match(/^\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:,\d+)?|^\d+(?:,\d+)?/))) { out.push({ k: "at", h: '<span class="n">' + m[0].replace(/[ \u00a0\u202f]/g, FINE) + "</span>" }); i += m[0].length; continue; }
    if ((m = r.match(/^[A-Za-zÀ-ÖØ-öø-ÿŒœΑ-Ωα-ω]+(?:[’'][A-Za-zÀ-ÖØ-öø-ÿ]+)*/)) && lettre(s[i])) {
      let w = m[0]; i += w.length;
      if (w.length > 1 && /^Σ/.test(w)) { out.push({ k: "at", h: '<span class="n">Σ</span>' }); w = w.slice(1); }
      const mot = MX_MOTS.test(w) || w.length > 3 || /[À-ÿŒœ’']/.test(w) || (w.length === 3 && !/^Δ/.test(w));
      if (mot) { out.push({ k: "mot", h: '<span class="w">' + esc(w) + "</span>" }); }
      else if (/^(Yd|Md|Ms|Mt)$/.test(w)) out.push({ k: "at", h: mxI(w[0]) + "<sub><i>" + w[1] + "</i></sub>" });
      else {
        let d = "";
        for (const c of w) { if (c === "Δ" || c === "Π" || c === "Σ") { d += '<span class="n">' + c + "</span>"; if (c === "Δ") continue; } else d += mxI(c); out.push({ k: "at", h: d }); d = ""; }
        if (d) out.push({ k: "at", h: d });
      }
      continue;
    }
    if ((m = r.match(/^~([^~]+)~/)) || (m = r.match(/^_([A-Za-z0-9]{1,3})/))) { mxIndice(out, "sub", m[1]); i += m[0].length; continue; }
    if ((m = r.match(/^\^([A-Za-z0-9αβ*])/))) { mxIndice(out, "sup", m[1]); i += m[0].length; continue; }
    if (MX_BAS.includes(s[i])) { let d = ""; while (i < n && MX_BAS.includes(s[i])) d += MX_BAS.indexOf(s[i++]); mxIndice(out, "sub", d); continue; }
    if (MX_HAUT.includes(s[i])) { let d = ""; while (i < n && MX_HAUT.includes(s[i])) d += MX_HAUT.indexOf(s[i++]); mxIndice(out, "sup", d); continue; }
    const c = s[i++];
    if (c === "*" || c === "’" || c === "'") { mxIndice(out, "sup", c === "*" ? "*" : "′"); continue; }
    if ("([".includes(c)) out.push({ k: "ouv", c });
    else if (")]".includes(c)) out.push({ k: "fer", c });
    else if (c === "|") out.push({ k: "bar" });
    else if (c === "/") out.push({ k: "div" });
    else if (c === "⇒" || c === "→") out.push({ k: "op", h: FLECHE });
    else if (c === "%" || c === "€" || c === "$" || c === "," || c === "…" || c === ".") out.push({ k: "pt", h: esc(c) });
    else out.push({ k: "op", h: '<span class="o">' + esc(c) + "</span>" });
  }
  return out;
}
function mxIndice(out, tag, txt) {
  const t = esc(txt).replace(/[A-Za-zα-ω]+/g, (w) => (w.length > 1 ? '<span class="w">' + w + "</span>" : "<i>" + w + "</i>"));
  const p = out[out.length - 1];
  if (p && (p.k === "at" || p.k === "mot")) p.h += "<" + tag + ">" + t + "</" + tag + ">"; else out.push({ k: "at", h: "<" + tag + ">" + t + "</" + tag + ">" });
}
/* regroupe les jetons : parenthèses, puis fractions a/b (sans barre oblique) */
function mxGroupe(J, pos, fin) {
  const items = [];
  while (pos.i < J.length) {
    const t = J[pos.i];
    if (t.k === "fer") { if (fin) { pos.i++; return items; } items.push({ k: "op", h: t.c }); pos.i++; continue; }
    if (t.k === "bar") { if (fin === "|") { pos.i++; return items; } pos.i++; const g = mxGroupe(J, pos, "|"); items.push({ k: "grp", o: "|", f: "|", g }); continue; }
    if (t.k === "ouv") { pos.i++; const g = mxGroupe(J, pos, ")"); items.push({ k: "grp", o: t.c, f: t.c === "(" ? ")" : "]", g }); continue; }
    items.push(t); pos.i++;
  }
  return items;
}
const mxTexte = (h) => h.replace(/<[^>]*>/g, ""), mxRel = (it) => it.k === "op" && /^(=|≈|&lt;|&gt;|≤|≥|≠)$/.test(mxTexte(it.h));
const mxBloc = (it) => it && (it.k === "at" || it.k === "mot" || it.k === "grp" || it.k === "frac");
function mxRendu(items) {
  /* fractions : numérateur = blocs collés juste avant « / », dénominateur = blocs collés juste après */
  for (let i = 0; i < items.length; i++) {
    if (items[i].k !== "div") continue;
    let a = i - 1; while (a >= 0 && items[a].k === "esp") a--;
    let b = i + 1; while (b < items.length && items[b].k === "esp") b++;
    if (!mxBloc(items[a]) || !mxBloc(items[b])) continue;
    let a0 = a; const motA = items[a].k === "mot";
    while (a0 > 0 && (mxBloc(items[a0 - 1]) || (motA && items[a0 - 1].k === "esp" && items[a0 - 2] && items[a0 - 2].k === "mot"))) a0--;
    let b1 = b; const motB = items[b].k === "mot";
    while (b1 < items.length - 1 && (mxBloc(items[b1 + 1]) || (motB && items[b1 + 1].k === "esp" && items[b1 + 2] && items[b1 + 2].k === "mot"))) b1++;
    const nu = mxNu(items.slice(a0, a + 1)), de = mxNu(items.slice(b, b1 + 1));
    items.splice(a0, b1 - a0 + 1, { k: "frac", nu, de }); i = a0;
  }
  /* « Y = 3 500 − 25 000i » : on coupe avant un signe, jamais après ; un membre de gauche court reste collé au signe = */
  const r = items.findIndex(mxRel), h = items.map((it) => (it.k === "esp" ? " " : mxUn(it))), colle = r > 0 && mxTexte(h.slice(0, r).join("")).length <= 8 ? r : -1;
  return h.map((x, i) => (items[i].k === "esp" ? (i < colle || (i && items[i - 1].k === "op") ? NB : " ") : x)).join("");
}
function mxUn(it) {
    if (it.k === "frac") return '<span class="fr"><span>' + mxRendu(it.nu) + "</span><span>" + mxRendu(it.de) + "</span></span>";
    if (it.k === "grp") {
      const g = it.g.slice(), h = mxRendu(g), seul = g.filter((x) => x.k !== "esp");
      if (it.o === "[" && seul.length === 1 && seul[0].k === "frac") return h; /* [a/b] · … : les crochets ne servent plus */
      const c = h.includes('class="fr"') ? '<span class="p g">' : '<span class="p">';
      return c + it.o + "</span>" + h + c + it.f + "</span>";
    }
    if (it.k === "div") return '<span class="o">/</span>';
    return it.h;
}
function mxNu(l) { l = l.filter((x, i) => !(x.k === "esp" && (i === 0 || i === l.length - 1))); return l.length === 1 && l[0].k === "grp" && l[0].o !== "|" ? l[0].g : l; }
const FLECHE = '<svg class="ar" viewBox="0 0 18 10" aria-hidden="true"><path d="M1 5h15M11.5 1 16 5l-4.500 4"/></svg>';
function mx(s, cls = "") {
  const brut = s.replace(/[~^]/g, "").replace(/\s+/g, " ").trim();
  return '<span class="mx ' + cls + (cls ? (brut.length > 32 ? " long" : "") : brut.length < 17 ? " court" : "") + '" role="math" aria-label="' + esc(brut) + '">' + mxRendu(mxGroupe(mxJetons(s.trim()), { i: 0 })) + "</span>";
}

/* ---------- textes : espaces insécables à la française, exposants, balisage léger ---------- */
function typo(s) {
  return s.replace(/ ([?!:;»%€$])/g, NB + "$1").replace(/« /g, "«" + NB).replace(/(\d) (?=\d{3}(?!\d))/g, "$1" + FINE)
    .replace(/(\d) (?=(?:Md€|M€|ans|ans?\b|mg|kg|h\b|pb|points?\b|mois|jours?\b|minutes?\b|pays\b))/g, "$1" + NB).replace(/\b([A-Za-z]) ([=<>≈≤≥]) /g, "$1" + NB + "$2" + NB)
    .replace(/\b([Ss]éances?|[Cc]hap\.|[Pp]artie|[Qq]uestion|[Ss]ujet|TD) (\d)/g, "$1" + NB + "$2").replace(/\(([A-Za-z]{1,2}) ([−+]) ([A-Za-z]{1,2})\)/g, "($1" + NB + "$2" + NB + "$3)").replace(/Stop & Go/g, "Stop" + NB + "&" + NB + "Go").replace(/(^|[ (])([+×÷−=≈]) (?=[\dA-Za-zÀ-ÿ(])/g, "$1$2" + NB)
    .replace(/\*\*([A-Za-zΔ][^ *]{0,3}[ \u00a0][=≈][ \u00a0][^*]{1,20})\*\*/g, (m, f) => "**" + f.replace(/ /g, NB) + "**");
}
const ordinaux = (s) => s.replace(/(^|[^\w&#;])(1)(er|re)(?![\wÀ-ÿ])/g, "$1$2<sup>$3</sup>").replace(/(^|[^\w&#;.,])(\d{1,2}|[IVX]{1,5})(e|es)(?![\wÀ-ÿ’'])/g, "$1$2<sup>$3</sup>");
const indices = (s) => s.replace(/~([^~]+)~/g, "<sub>$1</sub>").replace(/\^([A-Za-z0-9])/g, "<sup>$1</sup>").replace(/(^|[^\wÀ-ÿ])([A-Za-zΔ])_([A-Za-z0-9]{1,3})(?![\w])/g, "$1$2<sub>$3</sub>")
  .replace(/[₀-₉]+/g, (m) => "<sub>" + Array.from(m).map((c) => MX_BAS.indexOf(c)).join("") + "</sub>").replace(/[⁰¹²³⁴-⁹]+/g, (m) => "<sup>" + Array.from(m).map((c) => MX_HAUT.indexOf(c)).join("") + "</sup>");
function md(s) {
  const garde = []; const mets = (h) => { garde.push(h); return "\u0001" + (garde.length - 1) + "\u0001"; };
  s = String(s).replace(/`([^`]+)`/g, (m, f) => mets(mx(f)));
  s = esc(typo(s));
  s = s.replace(/(^|[^\wÀ-ÿ*])([YiICMSGXZ])\*(?=[\s,.;:)\]»·\u00a0]|$)/g, (m, a, v) => a + mets(v + "<sup>*</sup>"));
  s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>").replace(/==([^=]+)==/g, "<mark>$1</mark>");
  s = ordinaux(indices(s)).replace(/\s?[⇒→]\s?/g, " " + FLECHE + " ");
  s = s.replace(/(^|[^A-Za-zÀ-ÿœ-])([A-Za-zÀ-ÿœ]+-(?:t-)?(?:ils?|elles?|on|ce))(?![A-Za-zÀ-ÿœ-])/g, '$1<span class="nb">$2</span>');
  return s.replace(/\u0001(\d+)\u0001/g, (m, i) => garde[+i]);
}
const plain = (s) => typo(String(s).replace(/==/g, "").replace(/[`*~^]/g, "").replace(/([A-Za-zΔ])_([A-Za-z0-9])/g, "$1$2"));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fr = (n, d = 0) => { const x = Math.abs(n) < 0.5 * Math.pow(10, -d) ? 0 : n; return Number(x).toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }).replace("-", "−"); };
/* nombre sans zéros inutiles : 0,8 · 2,5 · 8 */
const fn = (x, d = 2) => fr(+(+x).toFixed(d), 0) === fr(+(+x).toFixed(d), d).replace(/,0+$/, "") ? fr(x) : fr(x, d).replace(/(,\d*?)0+$/, "$1");
const pl = (n, mot, plur) => n + NB + (n > 1 ? plur || mot + "s" : mot);
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "'").replace(/[\u00a0\u202f]/g, " ").replace(/œ/g, "oe");
function hid(str) { let h = 5381; for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }

/* ---------- pictogrammes ---------- */
const IC = {
  home: '<path d="M4 10.500 12 4l8 6.500V20h-5.500v-5.500h-5V20H4z"/>',
  trend: '<path d="M4 4v16h16"/><path d="m7.500 15 3.500-4 3 2.500 4.500-6"/>',
  globe: '<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c2.600 2.400 3.800 5.200 3.800 8.500s-1.200 6.100-3.800 8.500c-2.600-2.400-3.800-5.200-3.800-8.500S9.400 5.900 12 3.500z"/>',
  bolt: '<path d="M13 3 5 13.500h6L10 21l8.500-11H12z"/>',
  target: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4"/>',
  timer: '<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 1.500M9.500 2.500h5"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M8.500 7.500h7M8.500 12h1.500M14 12h1.500M8.500 16h1.500M14 16h1.500"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="m20 20-4.200-4.200"/>',
  back: '<path d="M19 12H5.500M11.500 6l-6 6 6 6"/>',
  chev: '<path d="m9.500 6 6 6-6 6"/>',
  down: '<path d="m6 9.500 6 6 6-6"/>',
  check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  flame: '<path d="M12 3.200c.9 3.200 5.300 5.200 5.300 10.100a5.300 5.300 0 0 1-10.600 0c0-2 .9-3.400 2.100-4.500.1 1.700.9 2.800 2 3 .3-3.400-.7-5.400 1.200-8.600z"/>',
  cards: '<rect x="3.500" y="7.500" width="13" height="12" rx="2.500"/><path d="M7.500 7.500v-1A2.500 2.500 0 0 1 10 4h8.500A2.500 2.500 0 0 1 21 6.500V15a2.500 2.500 0 0 1-2.500 2.500H17"/>',
  list: '<path d="M9.500 6.500H20M9.500 12H20M9.500 17.500H20"/><path d="m3.500 6.500 1 1 2-2M3.500 12l1 1 2-2M3.500 17.500l1 1 2-2"/>',
  quiz: '<circle cx="12" cy="12" r="8.500"/><path d="M9.600 9.600a2.500 2.500 0 1 1 3.400 2.300c-.6.300-.9.800-.9 1.400M12 16.600v.1"/>',
  doc: '<path d="M6.500 3.500h7l4 4v13h-11z"/><path d="M13.500 3.500v4h4M9 12h6M9 15.500h6"/>',
  book: '<path d="M12 6.500C10 5 7 4.500 4 4.800v13.400c3-.3 6 .2 8 1.800 2-1.600 5-2.100 8-1.800V4.800c-3-.3-6 .2-8 1.700z"/><path d="M12 6.500V20"/>',
  info: '<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5.500M12 7.800v.1"/>',
  warn: '<path d="M12 4 3 19.500h18z"/><path d="M12 10v4.500M12 17.300v.1"/>',
  bulb: '<path d="M9 17.500h6M10 20.500h4M12 3.500a5.500 5.500 0 0 0-3.200 10c.7.500 1.200 1.300 1.200 2.200v.3h4v-.3c0-.9.500-1.700 1.200-2.200A5.500 5.500 0 0 0 12 3.500z"/>',
  coins: '<ellipse cx="9.500" cy="7" rx="6" ry="2.800"/><path d="M3.500 7v5c0 1.500 2.700 2.800 6 2.800M15.500 7v2M3.500 12v4.500c0 1.500 2.700 2.800 6 2.800"/><ellipse cx="15" cy="13" rx="5.500" ry="2.600"/><path d="M9.500 13v4.500c0 1.400 2.500 2.600 5.500 2.600s5.500-1.200 5.500-2.600V13"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  sigma: '<path d="M18 5.500H6.500l6 6.500-6 6.500H18"/>',
  refresh: '<path d="M20 11.500A8 8 0 0 0 5.600 7.400M4 4v4h4M4 12.500a8 8 0 0 0 14.400 4.100M20 20v-4h-4"/>',
  clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',
  lock: '<rect x="5.500" y="10.500" width="13" height="9.500" rx="2.500"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/>',
  cal: '<rect x="4" y="5.500" width="16" height="14.500" rx="2.500"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>',
  gear: '<circle cx="12" cy="12" r="2.800"/><path d="M18.700 14.700a1.500 1.500 0 0 0 .3 1.700l.1.100a1.800 1.800 0 1 1-2.600 2.600l-.1-.1a1.500 1.500 0 0 0-1.700-.3 1.500 1.500 0 0 0-.9 1.400v.1a1.800 1.800 0 0 1-3.600 0V20a1.500 1.500 0 0 0-1-1.300 1.500 1.500 0 0 0-1.600.3l-.1.100A1.800 1.800 0 1 1 4.900 16.500l.1-.1a1.500 1.500 0 0 0 .3-1.700 1.500 1.500 0 0 0-1.400-.9h-.1a1.800 1.800 0 0 1 0-3.600H4a1.500 1.500 0 0 0 1.300-1 1.500 1.500 0 0 0-.3-1.600l-.1-.1a1.800 1.800 0 1 1 2.600-2.600l.1.100a1.500 1.500 0 0 0 1.700.3h.1a1.500 1.500 0 0 0 .9-1.400v-.1a1.800 1.800 0 0 1 3.600 0V4a1.500 1.500 0 0 0 .9 1.400 1.500 1.500 0 0 0 1.700-.3l.1-.1a1.800 1.800 0 1 1 2.600 2.600l-.1.100a1.500 1.500 0 0 0-.3 1.700v.1a1.500 1.500 0 0 0 1.400.9h.1a1.800 1.800 0 0 1 0 3.600H20a1.500 1.500 0 0 0-1.300.8z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>',
  moon: '<path d="M19.500 14A8 8 0 0 1 10 4.500a8 8 0 1 0 9.500 9.500z"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  copy: '<rect x="8.500" y="8.500" width="11.500" height="11.500" rx="2.500"/><path d="M15.500 8.500V6.500A2.500 2.500 0 0 0 13 4H6.500A2.500 2.500 0 0 0 4 6.500V13a2.500 2.500 0 0 0 2.500 2.500h2"/>',
  skip: '<path d="m6 6 7 6-7 6zM17.500 6v12"/>'
};
const ic = (n, c = "") => '<svg class="ic ' + c + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || "") + "</svg>";

/* ---------- index du contenu ----------
   L'identifiant d'une carte, d'un QCM ou d'une ligne « à savoir » vient du texte de la question.
   Si la question est reformulée, `was` garde l'ancien texte : la progression déjà faite reste attachée à la même carte. */
const THM = {}; const SUB = {}; const CARD = {}; const QUES = {};
SUBJECTS.forEach((s) => (SUB[s.id] = s));
THEMES.forEach((t) => {
  THM[t.id] = t; t.title = typo(t.title);
  t.cards.forEach((c) => { c.id = t.id + ":" + hid(c.was || c.q); CARD[c.id] = { c, t }; });
  t.quiz.forEach((q) => { q.id = t.id + ":" + hid(q.was || q.q); QUES[q.id] = { q, t }; });
  t.todo = t.todo.map((x) => (typeof x === "string" ? { id: t.id + ":" + hid(x), x } : { id: t.id + ":" + hid(x.was || x.x), x: x.x }));
});
const themesOf = (scope) => scope === "all" ? THEMES : SUB[scope] ? THEMES.filter((t) => t.subject === scope) : THM[scope] ? [THM[scope]] : [];

/* ---------- stockage (même clé qu'à la première version : ne pas la changer) ---------- */
const KEY = "ecoflash.v1";
const DAY = 86400000;
let S;
function defaults() { return { cards: {}, quiz: {}, chk: {}, read: {}, days: {}, exam: "2027-01-04", goal: 20, best: {}, look: "auto", calm: false, survol: false, last: null }; }
function lire(txt) {
  const o = JSON.parse(txt); if (!o || typeof o !== "object") throw new Error("vide");
  const d = Object.assign(defaults(), o);
  ["cards", "quiz", "chk", "read", "days", "best"].forEach((k) => { if (!d[k] || typeof d[k] !== "object" || Array.isArray(d[k])) d[k] = {}; });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.exam)) d.exam = defaults().exam;
  if (!(d.goal > 0)) d.goal = 20;
  return d;
}
function loadS() { try { const r = localStorage.getItem(KEY); if (r) return lire(r); } catch (e) { /* stockage indisponible ou abîmé */ } return defaults(); }
let saveT;
function flush() { clearTimeout(saveT); saveT = 0; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* stockage indisponible */ } }
function save() { clearTimeout(saveT); saveT = setTimeout(flush, 120); }
addEventListener("pagehide", () => { if (saveT) flush(); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && saveT) flush(); });
S = loadS();

const pad = (n) => String(n).padStart(2, "0");
const dkey = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const today = () => dkey(new Date());
function bump(kind) { const k = today(); const d = S.days[k] || (S.days[k] = { c: 0, q: 0 }); d[kind]++; }
function actOf(k) { const d = S.days[k]; return d ? (d.c || 0) + (d.q || 0) : 0; }
function streak() {
  let n = 0; const d = new Date();
  if (!actOf(dkey(d))) d.setDate(d.getDate() - 1);
  while (actOf(dkey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function lastDays(n) { const out = []; const d = new Date(); d.setDate(d.getDate() - (n - 1)); for (let i = 0; i < n; i++) { out.push({ k: dkey(d), j: d.getDay(), v: actOf(dkey(d)) }); d.setDate(d.getDate() + 1); } return out; }
const examMs = () => new Date(S.exam + "T00:00:00").getTime();
function daysToExam() { const n = new Date(); n.setHours(0, 0, 0, 0); return Math.round((examMs() - n) / DAY); }

/* ---------- répétition espacée (Leitner, intervalles courts) ----------
   Une carte sue revient au plus tard la veille des partiels : rien ne reste programmé après l'examen. */
const INT = [0, 1, 2, 4, 8];
const isMastered = (id) => !!S.cards[id] && S.cards[id].b >= 3;
const isDue = (id) => !!S.cards[id] && S.cards[id].d <= Date.now();
function dueIn(jours) {
  const now = Date.now(); const veille = examMs() - DAY + 6 * 3600000;
  const d = now + jours * DAY;
  return veille > now + DAY && d > veille ? veille : d;
}
function answerCard(id, res) {
  const c = S.cards[id] || { b: 0, d: 0, n: 0, k: 0 };
  c.n++;
  if (res === "no") { c.b = 0; c.d = Date.now() + 10 * 60000; }
  else if (res === "almost") { c.b = Math.max(1, Math.min(c.b, 2)); c.d = dueIn(1); }
  else { c.k++; c.b = c.n === 1 ? 2 : Math.min(4, c.b + 1); c.d = dueIn(INT[c.b]); }
  S.cards[id] = c; bump("c"); save();
}
function answerQuiz(id, ok) {
  const q = S.quiz[id] || { r: 0, w: 0, last: false };
  if (ok) q.r++; else q.w++; q.last = ok; S.quiz[id] = q; bump("q"); save();
}

/* ---------- statistiques ---------- */
function themeStats(t) {
  const part = (l, f) => l.filter(f).length;
  const todo = part(t.todo, (x) => S.chk[x.id]);
  const cm = part(t.cards, (c) => isMastered(c.id)), cs = part(t.cards, (c) => S.cards[c.id]);
  const qc = part(t.quiz, (q) => S.quiz[q.id] && S.quiz[q.id].last), qs = part(t.quiz, (q) => S.quiz[q.id]);
  const due = part(t.cards, (c) => isDue(c.id));
  const pct = Math.round(100 * (todo / t.todo.length + cm / t.cards.length + qc / t.quiz.length) / 3);
  return { todo, ttot: t.todo.length, cm, cs, ctot: t.cards.length, qc, qs, qtot: t.quiz.length, due, pct, read: !!S.read[t.id] };
}
function scopeStats(scope) {
  const ts = themesOf(scope).map(themeStats);
  const sum = (k) => ts.reduce((a, s) => a + s[k], 0);
  return { cm: sum("cm"), cs: sum("cs"), ctot: sum("ctot"), qc: sum("qc"), qs: sum("qs"), qtot: sum("qtot"), todo: sum("todo"), ttot: sum("ttot"), due: sum("due"),
    lus: ts.filter((s) => s.read).length, pct: ts.length ? Math.round(ts.reduce((a, s) => a + s.pct, 0) / ts.length) : 0, themes: ts.length };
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

/* ---------- messages, vibration ---------- */
let toastT;
function toast(msg) { const t = $("#toast"); if (!t) return; t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2200); }
const buzz = (n = 8) => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) { /* ignoré */ } };
const calme = () => S.calm || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

/* ---------- rosaces : la gravure d'un billet de banque, une par chapitre ----------
   Une courbe fermée (trochoïde) par anneau ; `--p` (0 à 100) règle la part « encrée », donc la progression. */
const ROS = {};
function lacet(p, q, r0, r1, pas) { /* p lobes en q tours, entre les rayons r0 et r1 */
  const n = p * (pas || 10); const a = (r0 + r1) / 2, b = (r1 - r0) / 2; const P = [];
  for (let i = 0; i < n; i++) { const t = (i / n) * 2 * Math.PI; const r = a + b * Math.cos(p * t), th = q * t - Math.PI / 2; P.push([100 + r * Math.cos(th), 100 + r * Math.sin(th)]); }
  const f = (x) => x.toFixed(1), mid = (u, v) => f((u[0] + v[0]) / 2) + " " + f((u[1] + v[1]) / 2);
  let d = "M" + mid(P[n - 1], P[0]);
  for (let i = 0; i < n; i++) d += "Q" + f(P[i][0]) + " " + f(P[i][1]) + " " + mid(P[i], P[(i + 1) % n]);
  return d + "z";
}
const ROS_P = { m1: [31, 7], m2: [37, 8], m3: [41, 9], m4: [29, 9], m5: [23, 5], i1: [35, 8], i2: [43, 10], i3: [33, 7], i4: [47, 11], i5: [40, 9], i6: [38, 7], i7: [45, 8], i8: [27, 5], i9: [23, 5], i10: [51, 11], macro: [53, 12], intro: [49, 9], home: [61, 14] };
function rosD(id, fin) {
  const k = id + (fin ? "+" : ""); if (ROS[k]) return ROS[k];
  const [p, q] = ROS_P[id] || [37, 8];
  return (ROS[k] = fin ? [lacet(p, q, 60, 98), lacet(p - 6, q - 2 || 3, 26, 62), lacet(p, q + 3, 78, 90, 8)] : [lacet(p, q, 62, 98, 8)]);
}
/* grande rosace décorative */
const rosace = (id, cls = "") => '<svg class="ros ' + cls + '" viewBox="0 0 200 200" aria-hidden="true">' + rosD(id, true).map((d) => '<path d="' + d + '"/>').join("") + "</svg>";
/* rosace de progression, avec un texte au centre */
function rosp(id, pct, size, txt, small) {
  const d = rosD(id, false).map((x) => '<path d="' + x + '"/>').join("");
  return '<div class="rosp" style="--sz:' + size + 'px" role="img" aria-label="' + Math.round(pct) + ' % maîtrisé"><svg viewBox="0 0 200 200" aria-hidden="true">' + d + '</svg><svg class="encre" data-p="' + clamp(pct, 0, 100) + '" viewBox="0 0 200 200" aria-hidden="true">' + d + '</svg><div class="rtx"><b>' + txt + "</b>" + (small ? "<small>" + small + "</small>" : "") + "</div></div>";
}
const bar = (pct, cls = "") => '<div class="bar ' + cls + '"><i data-w="' + clamp(pct, 0, 100) + '"></i></div>';
function animer(root = document) {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    $$(".encre[data-p]", root).forEach((e) => e.style.setProperty("--p", e.dataset.p));
    $$(".bar > i[data-w]", root).forEach((b) => (b.style.width = b.dataset.w + "%"));
  }));
}
