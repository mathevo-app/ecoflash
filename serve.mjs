// Mini serveur pour ÉcoFlash : aperçu local et accès depuis le téléphone (même Wi-Fi). Aucune dépendance.
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 5178);
http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
  fs.createReadStream(path.join(root, "index.html")).pipe(res);
}).listen(port, "0.0.0.0", () => {
  console.log("ÉcoFlash est en ligne sur ce PC : http://localhost:" + port);
  const ips = Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === "IPv4" && !i.internal).map((i) => i.address);
  console.log("Sur ton téléphone (même Wi-Fi que le PC), ouvre :");
  ips.forEach((ip) => console.log("   http://" + ip + ":" + port));
  console.log("Laisse cette fenêtre ouverte. Ctrl+C pour arrêter.");
});
