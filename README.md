# ÉcoFlash

Application de révision pour deux matières d'économie de L1 : **Macroéconomie 1** (chapitres 1 à 4) et **Introduction à l'analyse économique** (séances 1 à 7).

- Fiches ciblées et checklists par thème
- 227 flashcards à répétition espacée (clavier, glisser, tactile)
- 119 QCM corrigés, séance du jour, examen blanc chronométré noté sur 20
- TD corrigés (multiplicateurs, IS-LM) et deux simulateurs : multiplicateurs et IS-LM
- Formulaire, dates et chiffres en mode test, recherche (`/`)

L'application est un **seul fichier** : ouvrir `index.html` suffit, y compris hors-ligne. La progression est enregistrée dans le navigateur (localStorage).

## Modifier le contenu

Tout le contenu est dans `src/data-*.js`. Les helpers (`K` carte, `Q` QCM, `X` exercice, `addTheme`) sont dans `src/data-prelude.js`.

```
node build.mjs     # assemble src/ en index.html
node serve.mjs     # aperçu : http://localhost:5178 (et l'adresse Wi-Fi affichée, pour le téléphone)
```

Markup des textes : `**gras**`, `*italique*`, `` `formule` `` avec `~indice~` et `^exposant^`, `==surligné==`.

## Structure

| Fichier | Rôle |
| --- | --- |
| `src/data-*.js` | Cours, flashcards, QCM, checklists, TD corrigés |
| `src/core.js` | Outils, stockage, répétition espacée, statistiques |
| `src/views.js` | Routage, accueil, matières, thèmes |
| `src/players.js` | Flashcards, QCM, séance, examen blanc |
| `src/labs.js` | Simulateurs, formulaire, dates clés, recherche |
| `src/style.css`, `src/template.html` | Design et gabarit |

## Contenu manquant

Chapitre 5 de Macroéconomie 1 (offre et demande globales) et diapos du chapitre 4 : la fiche IS-LM s'appuie sur les deux TD et la théorie standard.
