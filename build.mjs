// Assemble src/ en un seul fichier index.html autonome (CSS, JS, contenu et polices inclus : rien à télécharger).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const src = (f) => fs.readFileSync(path.join(root, "src", f), "utf8").replace(/\r\n/g, "\n");
const police = (f) => "data:font/woff2;base64," + fs.readFileSync(path.join(root, "src", "polices", f)).toString("base64");

const DATA = ["data-prelude.js", "data-macro-1.js", "data-macro-2.js", "data-intro-1.js", "data-intro-2.js", "data-intro-3.js", "data-intro-synth.js", "data-lexique.js", "data-dates.js", "figures.js"];
const APP = ["core.js", "views.js", "players.js", "labs.js", "main.js"];
const data = DATA.map(src).join("\n"), app = APP.map(src).join("\n");
const css = src("style.css").replace(/url\((inter|katex-main|katex-math)\.woff2\)/g, (m, f) => "url(" + police(f + ".woff2") + ")");
const version = new Date().toISOString().slice(0, 10) + "-" + crypto.createHash("sha1").update(css + data + app + src("template.html")).digest("hex").slice(0, 7);
const js = '(function () {\n"use strict";\nconst VERSION = "' + version + '";\n' + data + "\n" + app + "\n})();";
if (/<\/script/i.test(js)) throw new Error("« </script » dans le code : le fichier serait coupé");
const out = src("template.html").replace("/*CSS*/", () => css).replace("/*JS*/", () => js);

fs.writeFileSync(path.join(root, "index.html"), out);
const sw = src("sw.js").replace("__VERSION__", version);
fs.writeFileSync(path.join(root, "sw.js"), sw);
/* dossier servi par Cloudflare : la page, son manifeste, ses icônes et le fichier du mode hors ligne */
const pub = path.join(root, "public");
fs.mkdirSync(path.join(pub, "icons"), { recursive: true });
fs.writeFileSync(path.join(pub, "index.html"), out);
fs.writeFileSync(path.join(pub, "sw.js"), sw);
fs.copyFileSync(path.join(root, "manifest.webmanifest"), path.join(pub, "manifest.webmanifest"));
for (const f of ["icon-180.png", "icon-192.png", "icon-512.png"]) fs.copyFileSync(path.join(root, "icons", f), path.join(pub, "icons", f));
console.log("index.html :", Math.round(Buffer.byteLength(out) / 1024), "Ko · version", version);
