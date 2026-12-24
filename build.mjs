// Assemble src/ en un seul fichier index.html autonome (CSS, JS et contenu inclus).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const src = (f) => fs.readFileSync(path.join(root, "src", f), "utf8");
const data = ["data-prelude.js", "data-macro-1.js", "data-macro-2.js", "data-intro-1.js", "data-intro-2.js", "data-intro-3.js", "data-intro-synth.js", "figures.js"].map(src).join("\n");
const app = ["core.js", "views.js", "players.js", "labs.js", "main.js"].map(src).join("\n");
const js = '(function () {\n"use strict";\n' + data + "\n" + app + "\n})();";
const out = src("template.html").replace("/*CSS*/", () => src("style.css")).replace("/*JS*/", () => js);
fs.writeFileSync(path.join(root, "index.html"), out);
fs.mkdirSync(path.join(root, "public"), { recursive: true });
fs.writeFileSync(path.join(root, "public", "index.html"), out); // dossier servi par Cloudflare
console.log("index.html :", Math.round(out.length / 1024), "Ko");
