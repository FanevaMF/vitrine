// Captures des démos pour le catalogue du site de l'offre : accueil de chaque démo, bureau (1440 × 900) et mobile
// (390 × 844, densité 2), mouvement réduit (animations coupées, contenu visible), converties en WebP ≤ 150 Ko.
// Chrome est piloté par le protocole DevTools (émulation d'appareil : la fenêtre seule ne descend pas sous ~500 px).
// Prérequis : application construite et servie (`npm run build && npm run start`), Google Chrome installé, Node ≥ 22.
// Usage : npm run captures [-- http://localhost:3000]   (CHROME_PATH pour un autre navigateur Chromium)
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import sharp from "sharp";

const BASE = process.argv[2] ?? "http://localhost:3000";
const CHROME = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = "public/agence/captures";
const MAX_BYTES = 150 * 1024;

/** Accueil de chaque démo (les démos multilingues dans leur langue par défaut). */
const DEMOS = [
  { slug: "plombier-lyon", path: "/demo/plombier-lyon" },
  { slug: "restaurant-marseille", path: "/demo/restaurant-marseille" },
  { slug: "paysagiste-lausanne", path: "/demo/paysagiste-lausanne/fr" },
  { slug: "dentiste-bruxelles", path: "/demo/dentiste-bruxelles/fr" },
  { slug: "tailleur-luxembourg", path: "/demo/tailleur-luxembourg/fr" },
];
const VIEWPORTS = [
  { name: "bureau", width: 1440, height: 900, scale: 1, mobile: false, outWidth: 1280 },
  { name: "mobile", width: 390, height: 844, scale: 2, mobile: true, outWidth: 560 },
];

mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "captures-"));
const chrome = spawn(CHROME, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--no-first-run",
  "--no-default-browser-check",
  "--remote-debugging-port=0",
  `--user-data-dir=${tmp}`,
  "about:blank",
], { stdio: "ignore" });

try {
  // Chrome écrit le port choisi dans DevToolsActivePort.
  const portFile = join(tmp, "DevToolsActivePort");
  for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100);
  const port = readFileSync(portFile, "utf8").split("\n")[0];
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
  const cdp = await connect(target.webSocketDebuggerUrl);
  await cdp.send("Page.enable");
  await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });

  for (const demo of DEMOS) {
    for (const vp of VIEWPORTS) {
      await cdp.send("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: vp.scale, mobile: vp.mobile });
      const loaded = cdp.once("Page.loadEventFired");
      await cdp.send("Page.navigate", { url: `${BASE}${demo.path}` });
      await loaded;
      await sleep(1500); // polices et images du premier écran
      const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
      const png = join(tmp, `${demo.slug}-${vp.name}.png`);
      writeFileSync(png, Buffer.from(data, "base64"));

      const out = join(OUT, `${demo.slug}-${vp.name}.webp`);
      // Qualité dégressive jusqu'à passer sous 150 Ko (contrainte du cahier des charges).
      for (const quality of [80, 72, 64, 56, 48]) {
        await sharp(png).resize({ width: vp.outWidth }).webp({ quality, effort: 6 }).toFile(out);
        if (statSync(out).size <= MAX_BYTES) break;
      }
      const { width, height } = await sharp(out).metadata();
      console.log(`${out} : ${width} × ${height}, ${Math.round(statSync(out).size / 1024)} Ko`);
    }
  }
  cdp.close();
} finally {
  chrome.kill();
  await sleep(300);
  rmSync(tmp, { recursive: true, force: true });
}

/** Client minimal du protocole DevTools (WebSocket natif de Node 22). */
function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    let id = 0;
    const pending = new Map();
    const waiters = new Map();
    ws.onmessage = ({ data }) => {
      const msg = JSON.parse(data);
      if (msg.id && pending.has(msg.id)) {
        const { ok, ko } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) ko(new Error(msg.error.message));
        else ok(msg.result);
      } else if (msg.method && waiters.has(msg.method)) {
        waiters.get(msg.method)(msg.params);
        waiters.delete(msg.method);
      }
    };
    ws.onerror = reject;
    ws.onopen = () =>
      resolve({
        send: (method, params = {}) =>
          new Promise((ok, ko) => {
            pending.set(++id, { ok, ko });
            ws.send(JSON.stringify({ id, method, params }));
          }),
        once: (method) => new Promise((ok) => waiters.set(method, ok)),
        close: () => ws.close(),
      });
  });
}
