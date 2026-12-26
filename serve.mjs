// Mini serveur pour ÉcoFlash : aperçu local et accès depuis le téléphone (même Wi-Fi). Aucune dépendance.
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 5178);
/* seuls ces fichiers sont servis ; toute autre adresse affiche l'application */
const FICHIERS = {
  "/sw.js": "text/javascript; charset=utf-8",
  "/manifest.webmanifest": "application/manifest+json; charset=utf-8",
  "/icons/icon-180.png": "image/png", "/icons/icon-192.png": "image/png", "/icons/icon-512.png": "image/png", "/icons/icon.svg": "image/svg+xml"
};
http.createServer((req, res) => {
  const u = (req.url || "/").split("?")[0], type = FICHIERS[u];
  res.writeHead(200, { "Content-Type": type || "text/html; charset=utf-8", "Cache-Control": "no-store" });
  fs.createReadStream(path.join(root, type ? u : "index.html")).on("error", () => res.end()).pipe(res);
}).listen(port, "0.0.0.0", () => {
  console.log("ÉcoFlash est en ligne sur ce PC : http://localhost:" + port);
  const ips = Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === "IPv4" && !i.internal).map((i) => i.address);
  console.log("Sur ton téléphone (même Wi-Fi que le PC), ouvre :");
  ips.forEach((ip) => console.log("   http://" + ip + ":" + port));
  console.log("Laisse cette fenêtre ouverte. Ctrl+C pour arrêter.");
});
