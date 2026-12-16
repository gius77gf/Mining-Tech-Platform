/* CON I COLORI FORZATI SI VEDE ANCORA CHE COSA È ACCESO (16/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-colori-forzati.mjs [--porta=9404]
     node genesi-colori-forzati.mjs --controprova   (toglie le regole per i colori forzati: DEVE fallire)

   PERCHÉ ESISTE. Il «contrasto elevato» di Windows (in CSS `forced-colors: active`) sostituisce colori, sfondi, bordi e
   ombre con due o tre colori scelti dall'utente: lo usa chi legge male. In Genesi sette famiglie di comandi dicevano
   «sono acceso / sono quello scelto» SOLO con sfondo, colore e ombra, e con i colori forzati acceso e spento erano
   identici al pixel: la sezione aperta nella barra in basso, lo strumento della pianta, i livelli, la camera del 3D,
   «Modella fronte», i modi della misura dalla foto, la riga scelta della tabella dei fori.
   COME MISURA. Non legge il CSS: fotografa lo STESSO elemento acceso e poi spento, coi colori forzati, e conta i pixel
   che cambiano davvero (luminosità o tinta oltre 80 su 255 — un'ombra scura su nero non conta). Sotto i 150 pixel
   l'elemento acceso non si distingue da quello spento. E per ognuno chiede anche lo stato dichiarato (`aria-pressed`,
   `aria-current`), perché chi non vede lo schermo non ha nessun contorno da guardare.
   ⚠️ I modi della misura dalla foto usano la stessa regola `.btn.on` delle camere del 3D: si provano lì, e la loro
   dichiarazione `aria-pressed` c'era già dal 09/12. La riga della tabella dei fori è una riga, non un bottone: si prova
   il contorno, non uno stato dichiarato. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9404;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: le regole per i colori forzati che non ci sono (la media query non combacia mai) */
const DIFETTI = [
  ["@media (forced-colors:active){\n  #bottomnav button.on", "@media (forced-colors:nessuno){\n  #bottomnav button.on", "apps/genesi/genesi.html"],
];

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    /* ogni difetto si applica al SUO file */
    let t = corpo.toString("utf8"), toccato = false;
    for (const [a, b, f] of DIFETTI) {
      if (!p.endsWith(f || "apps/genesi/genesi.html")) continue;
      if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); toccato = true; }
    }
    if (toccato) corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });

/* ⛔ IL CONTRASSEGNO COL PROPRIO PID: un banco che trova la porta occupata e la RIUSA non fallisce, misura la copia
   di qualcun altro. */
const SEGNO = join(R, "__genesi-colori-forzati-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-colori-forzati-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
let ok = 0, ko = 0, prove = 0;
const nonMisurati = [];
const dice = (c, t, x) => { prove++; if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); } };

const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
const pg = await ctx.newPage();
await pg.emulateMedia({ forcedColors: "active", colorScheme: "dark" });
const err = []; pg.on("pageerror", (e) => err.push(e.message));
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const scadenza = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(300);
await pg.waitForTimeout(500);
const forzati = await pg.evaluate(() => matchMedia("(forced-colors: active)").matches);

/* i pixel di un elemento, letti dal suo scatto: una pagina a parte decodifica il PNG */
const lettore = await ctx.newPage();
const pixel = async (sel) => {
  const el = pg.locator(sel).first();
  await el.scrollIntoViewIfNeeded().catch(() => {});
  const box = await el.boundingBox();
  if (!box || box.width < 4 || box.height < 4) return null;
  const png = await pg.screenshot({ clip: { x: box.x, y: box.y, width: box.width, height: box.height } });
  return lettore.evaluate(async (b64) => { const im = new Image(); im.src = "data:image/png;base64," + b64; await im.decode();
    const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const g = c.getContext("2d"); g.drawImage(im, 0, 0);
    return { w: im.width, h: im.height, d: Array.from(g.getImageData(0, 0, im.width, im.height).data) }; }, png.toString("base64"));
};
/* ⚠️ lo scatto di un elemento che si sposta di mezzo pixel esce un pixel più alto o più largo (il ritaglio arrotonda):
   misurato su «Modella fronte», che quando si accende apre i suoi strumenti sotto. Si confronta l'area comune; una
   differenza di più di due pixel vuol dire che l'elemento ha cambiato forma, e allora non si confronta. */
const diversi = (a, z) => { if (!a || !z || Math.abs(a.w - z.w) > 2 || Math.abs(a.h - z.h) > 2) return -1; let n = 0;
  const W = Math.min(a.w, z.w), H = Math.min(a.h, z.h);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * a.w + x) * 4, k = (y * z.w + x) * 4;
    const m = Math.max(Math.abs(a.d[i] - z.d[k]), Math.abs(a.d[i + 1] - z.d[k + 1]), Math.abs(a.d[i + 2] - z.d[k + 2])); if (m > 80) n++; }
  return n; };
const attr = (sel, n) => pg.evaluate(([sel, n]) => { const e = document.querySelector(sel); return e ? e.getAttribute(n) : "(manca)"; }, [sel, n]);
const premi = async (sel) => { await pg.evaluate((sel) => { const e = document.querySelector(sel); if (e) e.click(); }, sel); await pg.waitForTimeout(450); };
const SOGLIA = 150;
const caso = async (nome, sel, accendi, spegni, aria) => {
  await accendi(); const on = await pixel(sel); const ariaOn = aria ? await attr(sel, aria[0]) : null;
  await spegni(); const off = await pixel(sel); const ariaOff = aria ? await attr(sel, aria[0]) : null;
  if (!on || !off) { nonMisurati.push(`${nome}: l'elemento ${sel} non è sullo schermo`); console.log(`  NON MISURATO  ${nome}: ${sel} non è sullo schermo`); return; }
  const n = diversi(on, off);
  console.log(`  [misura] ${nome}: ${n} pixel cambiano fra acceso e spento (su ${on.w}×${on.h}${off.w !== on.w || off.h !== on.h ? `, spento ${off.w}×${off.h}` : ""})`);
  dice(n >= SOGLIA, `⛔ ${nome}: coi colori forzati acceso e spento si distinguono (${n} pixel diversi, ne servono ${SOGLIA})`, n);
  if (aria) dice(ariaOn === aria[1] && (ariaOff === aria[2]), `${nome}: lo stato è detto anche a chi non vede (${aria[0]} «${ariaOn}» acceso, «${ariaOff}» spento)`, [ariaOn, ariaOff]);
};

console.log(`\n════════ Genesi: coi colori forzati si vede che cosa è acceso${CONTROPROVA ? " · controprova" : ""} ════════`);
dice(forzati, "la pagina è davvero coi colori forzati (la media query risponde sì)", forzati);

const NAV = (s) => `#bottomnav button[data-scr="${s}"]`;
await caso("la sezione aperta nella barra in basso", NAV("design"), () => premi(NAV("design")), () => premi(NAV("home")), ["aria-current", "page", null]);
await premi(NAV("design"));
await caso("lo strumento della pianta («Fronte»)", "#dtFronte", () => premi("#dtFronte"), () => premi("#dtFori"), ["aria-pressed", "true", "false"]);
await caso("un livello della pianta («Isocrone»)", "#dlIso", async () => { if ((await attr("#dlIso", "aria-pressed")) !== "true") await premi("#dlIso"); },
  () => premi("#dlIso"), ["aria-pressed", "true", "false"]);
/* la riga scelta della tabella dei fori: si apre la tabella e si sceglie un foro dalla pagina */
await pg.evaluate(() => { const a = document.getElementById("ft-apri"); if (a && a.getAttribute("aria-expanded") !== "true") a.click(); });
await pg.waitForTimeout(500);
const righe = await pg.evaluate(() => document.querySelectorAll("#ft-corpo .ft-r").length);
if (!righe) { nonMisurati.push("la tabella dei fori non si è aperta"); console.log("  NON MISURATO  la tabella dei fori non si è aperta"); }
else await caso("la riga scelta della tabella dei fori", '#ft-corpo .ft-r[data-i="2"]',
  async () => { await pg.evaluate(() => { const D = window.__genesi.D2; D.sel = 2; window.__genesi.renderScheda2D(); }); await pg.waitForTimeout(350); },
  async () => { await pg.evaluate(() => { const D = window.__genesi.D2; D.sel = -1; window.__genesi.renderScheda2D(); }); await pg.waitForTimeout(350); }, null);
/* il pallino dell'esito di ogni riga della scheda: coi colori forzati spariva (era solo colore e alone). Qui si
   confrontano fra loro i pallini di quattro esiti diversi, e ognuno deve avere il suo nome a parole. */
{
  await pg.evaluate(() => { for (const [id, v] of [["dStem", "1"], ["dKg", "120"]]) { const e = document.getElementById(id); e.value = v;
    e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); } });
  await pg.waitForTimeout(900);
  const CLASSI = ["sv-ok", "sv-warn", "sv-bad", "sv-info"];
  const scatti = {};
  for (const c of CLASSI) {
    const sel = `#d2-scheda .sv-row > .sv-dot.${c}`;
    const n = await pg.evaluate((sel) => document.querySelectorAll(sel).length, sel);
    if (!n) { nonMisurati.push(`nessuna riga della scheda con esito ${c}`); continue; }
    /* lo scatto si fa alla riga intera ritagliata sui primi 24 px (il pallino e un po' d'aria), così ha sempre la stessa misura */
    const box = await pg.evaluate((sel) => { const d = document.querySelector(sel); d.closest(".sv-row").scrollIntoView({ block: "center" });
      const r = d.closest(".sv-row").getBoundingClientRect(); return { x: r.x + 2, y: r.y + 2, width: 24, height: 24 }; }, sel);
    await pg.waitForTimeout(150);
    const png = await pg.screenshot({ clip: box });
    scatti[c] = await lettore.evaluate(async (b64) => { const im = new Image(); im.src = "data:image/png;base64," + b64; await im.decode();
      const cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height; const g = cv.getContext("2d"); g.drawImage(im, 0, 0);
      return { w: im.width, h: im.height, d: Array.from(g.getImageData(0, 0, im.width, im.height).data) }; }, png.toString("base64"));
  }
  const coppie = [["sv-ok", "sv-warn"], ["sv-ok", "sv-bad"], ["sv-warn", "sv-bad"], ["sv-ok", "sv-info"]].filter(([a, z]) => scatti[a] && scatti[z]);
  const dif = coppie.map(([a, z]) => [a + "/" + z, diversi(scatti[a], scatti[z])]);
  console.log(`  [misura] pallini della scheda, pixel diversi fra due esiti: ${dif.map(([k, n]) => k + " " + n).join(" · ")}`);
  dice(coppie.length === 4 && dif.every(([, n]) => n >= 20), "⛔ coi colori forzati i pallini di esiti diversi si distinguono fra loro (ognuno ha il suo segno, almeno 20 pixel diversi)", JSON.stringify(dif));
  const nomi = await pg.evaluate(() => { const o = {}; for (const c of ["sv-ok", "sv-warn", "sv-bad", "sv-info"]) { const d = document.querySelector(`#d2-scheda .sv-row > .sv-dot.${c}`); o[c] = d ? [d.getAttribute("role"), d.getAttribute("aria-label")] : null; } return o; });
  dice(nomi["sv-ok"] && nomi["sv-ok"][0] === "img" && nomi["sv-ok"][1] === "nella fascia consigliata" && nomi["sv-warn"][1] === "da guardare" && nomi["sv-bad"][1] === "fuori fascia" && nomi["sv-info"][1] === "solo un'informazione",
    "e ogni pallino dice il suo esito a parole, con le parole della sintesi in cima alla scheda", JSON.stringify(nomi));
}
await premi(NAV("sim")); await pg.waitForTimeout(1500);
await caso("la camera del 3D («Drone»)", '[data-cam="1"]', () => premi('[data-cam="1"]'), () => premi('[data-cam="0"]'), ["aria-pressed", "true", "false"]);
/* ⚠️ «Modella fronte» acceso apre i suoi strumenti sotto, e il bottone cambia larghezza (170 px acceso, 103 spento: la
   colonna si allarga): due scatti di forma diversa non si confrontano. Quindi lo spento si fa togliendo SOLO la classe,
   con gli strumenti ancora aperti — si misura il segno dello stato e nient'altro — e poi lo si chiude davvero, e lì si
   legge lo stato dichiarato. */
await caso("«Modella fronte» nel 3D", "#btnModella", () => premi("#btnModella"),
  () => pg.evaluate(() => { document.getElementById("btnModella").classList.remove("on"); }).then(() => pg.waitForTimeout(250)), null);
await pg.evaluate(() => document.getElementById("btnModella").classList.add("on"));
await premi("#btnModella");
dice((await attr("#btnModella", "aria-pressed")) === "false" && !(await pg.evaluate(() => document.getElementById("btnModella").classList.contains("on"))),
  "«Modella fronte»: chiuso davvero, lo stato detto a chi non vede torna «false»", await attr("#btnModella", "aria-pressed"));
await premi("#btnModella");
dice((await attr("#btnModella", "aria-pressed")) === "true", "«Modella fronte»: riaperto, lo stato detto a chi non vede è «true»", await attr("#btnModella", "aria-pressed"));
await premi("#btnModella");

dice(err.length === 0, "la pagina non solleva errori", err.slice(0, 2));
if (CONTROPROVA) dice(colpiti.size === DIFETTI.length, `l'iniezione ha trovato il suo pezzo (${colpiti.size}/${DIFETTI.length})`, [...colpiti]);
if (nonMisurati.length) console.log(`\n⚠️ NON HO GUARDATO (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);

console.log(`\n════════ RIEPILOGO ════════\n  ${ok} passati, ${ko} falliti · ${prove} prove${nonMisurati.length ? ` · ${nonMisurati.length} non misurati` : ""}`);
await b.close(); srv.close();
if (CONTROPROVA) {
  const riuscita = colpiti.size === DIFETTI.length && ko > 0;
  console.log(riuscita ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : "col difetto rimesso non cade nessuna prova — il banco non distingue"}`);
  process.exitCode = riuscita ? 0 : 3;
} else process.exitCode = (ko > 0 || nonMisurati.length) ? 1 : 0;
