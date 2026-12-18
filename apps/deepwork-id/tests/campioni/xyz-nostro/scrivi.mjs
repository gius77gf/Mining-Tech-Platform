/* Scrive i ritagli .xyz di questa cartella col codice di prodotto (`testoRitaglio`).
     node apps/deepwork-id/tests/campioni/xyz-nostro/scrivi.mjs
   Poi li si fa leggere ad altri programmi (`leggi.py`, qui accanto).
   NON VA IN npm test: RIGENERA i campioni. La prova (in run-pointcloud.mjs) pretende che i file committati siano
   ancora quelli che questo script scriverebbe. */
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { CASI } from "./casi.mjs";
const QUI = dirname(fileURLToPath(import.meta.url));
const pc = await import("../../../../genesi/pointcloud.js");
for (const [nome, c] of Object.entries(CASI)) writeFileSync(join(QUI, nome + ".xyz"), pc.testoRitaglio(c.pos, c.col, c.opz).testo);
console.log(Object.keys(CASI).length + " ritagli scritti da Genesi in " + QUI);
