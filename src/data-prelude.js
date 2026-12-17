/* ÉcoFlash — helpers de contenu.
   Markup des textes : **gras**  *italique*  `formule` (avec ~indice~ et ^exposant^)  ==surligné==  */
const SUBJECTS = [
  { id: "macro", name: "Macroéconomie 1", short: "Macro", who: "P. Musso · L1 MIASHS · Université Côte d’Azur",
    blurb: "Circuit, multiplicateurs, banque centrale, IS-LM", themes: [] },
  { id: "intro", name: "Introduction à l’analyse économique", short: "Intro éco", who: "SPEA12 · L1 portail SITE",
    blurb: "Cycles, croissance, crises, financement, politiques, commerce, monnaie, dissertation", themes: [] }
];
const THEMES = [];
const H   = (x) => ({ t: "h", x });
const P   = (x) => ({ t: "p", x });
const UL  = (...i) => ({ t: "ul", i });
const DEF = (term, x) => ({ t: "def", term, x });
const FM  = (label, f, note) => ({ t: "f", label, f, note });
const TB  = (head, rows) => ({ t: "tb", head, rows });
const CMP = (l, r) => ({ t: "cmp", l, r });
const TL  = (items) => ({ t: "tl", items });
const CO  = (kind, x) => ({ t: "co", kind, x });          // kind: tip | warn | trap
const K   = (q, a) => ({ q, a });                          // flashcard
const Q   = (q, c, a, e) => ({ q, c, a, e });              // QCM : a = index de la bonne réponse
const X   = (title, intro, steps) => ({ title, intro, steps }); // exercice corrigé : steps = [[question, correction]]
function addTheme(t) { THEMES.push(t); SUBJECTS.find((s) => s.id === t.subject).themes.push(t.id); }
