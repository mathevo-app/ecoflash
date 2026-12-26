# ÉcoFlash

Application de révision pour deux matières d'économie de L1 : **Macroéconomie 1** (chapitres 1 à 4) et **Introduction à l'analyse économique** (séances 1 à 7, dissertation, questions de synthèse).

En ligne : https://mathevo-app.github.io/ecoflash/

- **13 fiches** : l'essentiel en 20 secondes, puis le détail. Deux façons de lire : « Tout lire » ou « Survoler » (les titres et l'idée de chaque partie)
- **40 schémas**, chacun avec une ligne « À regarder »
- **166 mots expliqués simplement** : soulignés en pointillés dans les fiches, un appui ouvre l'explication
- **288 flashcards** à répétition espacée. Aucune carte n'est programmée après la date des partiels
- **161 QCM** : pour chacun, pourquoi la bonne réponse est juste et où est le piège
- Séance du jour, examen blanc chronométré noté sur 20, TD corrigés pas à pas, sujets de dissertation et questions de synthèse
- Deux ateliers : multiplicateurs, et courbes IS-LM avec les trois zones de LM
- Formules, dates (mode test et frise), points du cours à vérifier avec le prof, recherche (`/`) dans tout le contenu
- Clair et sombre, animations réduites si l'appareil le demande

L'application est un **seul fichier** : ouvrir `index.html` suffit, sans connexion (polices comprises). La progression est enregistrée dans le navigateur ; Réglages permet de la copier d'un appareil à l'autre, les deux progressions sont alors réunies.

## Commandes

```
node build.mjs     # assemble src/ : index.html, sw.js et le dossier public/
node serve.mjs     # aperçu : http://localhost:5178 (et l'adresse Wi-Fi affichée, pour le téléphone)
```

`index.html`, `sw.js` et `public/` sont **générés** : modifier `src/`, puis relancer `node build.mjs`.

## Ne pas perdre la progression

Une carte, un QCM ou une ligne « À savoir » est reconnu par son **texte de départ** (identifiant = thème + empreinte du texte). La clé de stockage est `ecoflash.v1` dans `core.js`.

- Ajouter ou déplacer une ligne dans un thème : sans danger.
- Reformuler une question : garder l'ancien texte dans `was`, sinon ce qui a été révisé est perdu.
  - carte : `K("nouvelle question", "réponse", "ancienne question")`
  - QCM : `Q("nouvelle question", [choix], bonneRéponse, "pourquoi", "piège", "ancienne question")`
  - à savoir : `{ x: "nouveau texte", was: "ancien texte" }`
- Changer une réponse, une explication ou une fiche : sans danger.

## Modifier le contenu

Tout est dans `src/data-*.js`. Les fonctions sont dans `src/data-prelude.js` :

| Fonction | Ce qu'elle affiche |
| --- | --- |
| `H(titre, idée)` | Une partie de fiche, avec son idée en une phrase |
| `DEF(terme, définition du cours, en clair)` | Définition (bleu) |
| `EX(titre, texte ou blocs)` | Exemple concret, chiffré si possible (vert d'eau) |
| `CO("trap" \| "tip" \| "warn", texte)` | Piège (rouge), à retenir, attention |
| `CH(titre, [[étape, détail, ton]], note)` | Enchaînement de cause à effet ; ton `c` cause, `r` problème, `v` résultat |
| `TB(entêtes, lignes)`, `CMP(gauche, droite)`, `TL([...])` | Tableau, comparaison, repères datés |
| `FM(nom, formule, note, [[lettre, sens]])` | Formule avec sa légende ; reprise dans la page Formules |
| `FIG(id)` | Un schéma de `figures.js` |
| `SRC(texte)` | Écart entre le cours et une autre source ; repris dans la page « À vérifier » |
| `X(titre, énoncé, [[question, correction, piège]])` | Exercice corrigé |

Textes : `**gras**`, `*italique*`, `==surligné==`, `` `formule` ``. Dans une formule, `a/b` devient une fraction, `C~0~` ou `C₀` un indice, `M^T` un exposant.

- **Lexique** (`data-lexique.js`) : `W(mot, formes repérées, explication, thème, exemple)`. Les formes sont séparées par `|` ; ne pas mettre de `|` à l'intérieur d'une parenthèse.
- **Dates** (`data-dates.js`) : `[année, texte, thème, importante ?]`.
- **Schémas** (`figures.js`) : largeur 340, axes nommés, légende qui commence par « À regarder ».

## Structure

| Fichier | Rôle |
| --- | --- |
| `src/data-*.js`, `src/figures.js` | Cours, cartes, QCM, TD, lexique, dates, schémas |
| `src/core.js` | Formules, typographie, stockage, répétition espacée, statistiques, rosaces |
| `src/views.js` | Navigation, accueil, matières, thèmes, fiches |
| `src/players.js` | Cartes, QCM, séance, examen blanc |
| `src/labs.js` | Ateliers, formules, schémas, dates, lexique, à vérifier, réglages, recherche |
| `src/main.js`, `src/sw.js` | Démarrage, clavier ; fonctionnement hors ligne du site |
| `src/style.css`, `src/template.html`, `src/polices/` | Habillage, gabarit, polices embarquées (Inter, KaTeX, licences jointes) |

## Direction visuelle

L'idée du billet de banque : aplats francs, bleu pour la Macro et or pour l'Intro, rosaces gravées qui s'encrent avec la progression, page blanche (ou sombre) pour lire. Deux codes de couleur seulement : la **matière** (bandeau, boutons) et le **type d'information** (définition bleue, exemple vert d'eau, piège rouge, correction verte).

## Contenu manquant

- Macroéconomie 1 : diapos du chapitre 5 (offre et demande globales), du chapitre 1 et du chapitre 4. La fiche du chapitre 1 suit les résumés de TD ; la fiche IS-LM s'appuie sur les deux TD et la version classique du modèle.
- Introduction à l'analyse économique : séance 8.

Ces manques sont affichés dans l'application (`MANQUE` dans `data-prelude.js`). La méthode de dissertation, les sujets et les questions de synthèse ne viennent pas du cours : ils sont construits à partir de son contenu.
