/* ÉcoFlash — helpers de contenu.
   Écriture des textes : **gras**  *italique*  `formule`  ==surligné==  ⇒ ou → (flèche dessinée).
   Dans une formule : a/b devient une vraie fraction, C₀ ou C~0~ un indice, M^T un exposant. */
const SUBJECTS = [
  { id: "macro", name: "Macroéconomie 1", short: "Macro", who: "L1 MIASHS, premier semestre",
    blurb: "PIB, multiplicateurs, banque centrale, IS-LM", nb: "4 chapitres sur 5", themes: [] },
  { id: "intro", name: "Introduction à l’analyse économique", short: "Intro éco", who: "SPEA12, L1 portail SITE",
    blurb: "Cycles, crises, financement, État, commerce, monnaie", nb: "7 séances, dissertation et synthèse", themes: [] }
];
/* chapitres annoncés mais dont le cours n'est pas encore dans les fichiers */
const MANQUE = {
  macro: { num: "Chap. 5", title: "Offre globale et demande globale", x: "Les diapos du chapitre 5 ne sont pas dans tes fichiers. Celles des chapitres 1 et 4 non plus : ces deux fiches sont faites à partir de tes TD." },
  intro: { num: "Séance 8", title: "Séance 8", x: "Le PDF de la séance 8 n’est pas dans tes fichiers. Il est sur Moodle." }
};
const THEMES = [];
const H   = (x, k) => ({ t: "h", x, k });                          // intertitre + l'idée en une phrase
const P   = (x) => ({ t: "p", x });
const UL  = (...i) => ({ t: "ul", i });
const DEF = (term, x, c) => ({ t: "def", term, x, c });            // définition du cours + c : « en clair »
const FM  = (label, f, note, leg) => ({ t: "f", label, f, note, leg }); // formule + légende [[symbole, sens]]
const TB  = (head, rows) => ({ t: "tb", head, rows });
const CMP = (l, r) => ({ t: "cmp", l, r });
const TL  = (items) => ({ t: "tl", items });
const CO  = (kind, x) => ({ t: "co", kind, x });                   // kind : tip (à retenir) | trap (piège) | warn (attention)
const CH  = (title, steps, note) => ({ t: "ch", title, steps, note }); // chaîne cause → effet : [texte, détail?, ton?]
const EX  = (title, x) => ({ t: "ex", title, x });                 // exemple concret, chiffré si possible (x : texte ou blocs)
const SRC = (x) => ({ t: "src", x });                              // écart entre le cours et une autre source : à vérifier
const FIG = (id) => ({ t: "fig", id });                            // schéma de figures.js
const K   = (q, a, was) => ({ q, a, was });                        // carte ; was = ancien texte de la question si elle est reformulée
const Q   = (q, c, a, e, p, was) => ({ q, c, a, e, p, was });      // QCM : a = index de la bonne réponse, e = pourquoi, p = le piège
const X   = (title, intro, steps) => ({ title, intro, steps });    // exercice corrigé : steps = [[question, correction, piège?]]
function addTheme(t) { THEMES.push(t); SUBJECTS.find((s) => s.id === t.subject).themes.push(t.id); }
