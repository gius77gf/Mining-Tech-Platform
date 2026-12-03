/* IL COLORE MEDIO DI UN RETTANGOLO DI UNO SCATTO (03/12).
   ⚠️ NON VA IN npm test: non prova niente, MISURA. Serve a decidere un colore o una luce con un numero invece che a
   occhio (CLAUDE.md: «uno scatto propone, una misura decide»).

   Uso:
     node colore-scatto.mjs <file.png> <x,y,larghezza,altezza> [<x,y,larghezza,altezza> …]
   Stampa per ogni rettangolo la media di rosso, verde e blu (0–255) e la luminanza relativa (Rec. 709, 0–1, sui
   valori sRGB così come sono — è un confronto fra zone dello stesso scatto, non una misura fotometrica).

   ⛔ PERCHÉ ESISTE. Il 03/12 la parete del 3D di Genesi «sembrava scura»: misurata, 92/83/66 contro 172/166/151 del
   piazzale, cioè luminanza ~0,33 contro ~0,65 — e la causa era la luce (il sole alto colpisce la parete di sbieco),
   non il colore della roccia. Lo strumento è nel contenitore senza PIL: legge il PNG con Chromium, su una tela. */
import { readFileSync } from "node:fs";
const [file, ...rett] = process.argv.slice(2);
if (!file || !rett.length || rett.some((r) => r.split(",").length !== 4 || r.split(",").some((v) => !Number.isFinite(+v)))) {
  console.error("uso: node colore-scatto.mjs <file.png> <x,y,larghezza,altezza> [...]"); process.exit(2); }
const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" }); const pg = await b.newPage();
const dati = "data:image/png;base64," + readFileSync(file).toString("base64");
const esito = await pg.evaluate(async ([src, rett]) => {
  const im = new Image(); im.src = src; await im.decode();
  const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const x = c.getContext("2d"); x.drawImage(im, 0, 0);
  return rett.map((r) => { const [a, y, w, h] = r.split(",").map(Number);
    if (a < 0 || y < 0 || w < 1 || h < 1 || a + w > im.width || y + h > im.height) return { r, fuori: true, scatto: [im.width, im.height] };
    const d = x.getImageData(a, y, w, h).data; let R = 0, G = 0, B = 0; const n = d.length / 4;
    for (let i = 0; i < d.length; i += 4) { R += d[i]; G += d[i + 1]; B += d[i + 2]; }
    R /= n; G /= n; B /= n; return { r, rgb: [Math.round(R), Math.round(G), Math.round(B)], luminanza: +((0.2126 * R + 0.7152 * G + 0.0722 * B) / 255).toFixed(3) }; });
}, [dati, rett]);
let fuori = 0;
for (const e of esito) { if (e.fuori) { fuori++; console.log(`⚠️ ${e.r}: fuori dallo scatto (${e.scatto.join("×")}) — NON MISURATO`); } else console.log(`${e.r}: rgb ${e.rgb.join("/")} · luminanza ${e.luminanza}`); }
await b.close(); process.exit(fuori ? 2 : 0);
