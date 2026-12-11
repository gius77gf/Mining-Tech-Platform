/* GENESI — LA FOTO DEL CUMULO DA 24 MEGAPIXEL NELLA FINESTRA «MISURA DALLA FOTO» (11/12).
     node genesi-foto-grande.mjs [--porta=9929]
     node genesi-foto-grande.mjs --controprova=tela    (la tela torna a piena risoluzione: cade l'area)
     node genesi-foto-grande.mjs --controprova=tocco   (il tocco letto in pixel della tela ridotta: cadono i blocchi)
   ⚠️ UNA ALLA VOLTA, e non per scrupolo: rimessi insieme i due difetti si ANNULLANO (a piena risoluzione la tela è
   larga quanto la foto, e leggere il tocco sulla tela torna giusto) — misurato: insieme cadeva solo l'area.

   PERCHÉ ESISTE. La finestra disegnava la foto a piena risoluzione: tela larga quanto la foto. Una foto da 24
   megapixel (il formato normale dei telefoni recenti) fa una tela da 24 milioni di pixel, e Safari su iPhone prima
   di iOS 18 ha un tetto di 16.777.216 pixel d'area: oltre, la tela non disegna niente [seconda mano: pqina.nl,
   «Canvas area exceeds the maximum limit»; WebKit bug 230855; un articolo del 2025 riporta il tetto alzato a
   8192×8192 su iOS 18, non confermato dalle note di Apple]. Il commento dell'analisi lo sapeva già e riduceva la
   foto per il conto; la tela da guardare no. Chromium il tetto non ce l'ha, quindi il banco non può vedere la tela
   vuota: misura l'AREA, che è la causa.
   La cura disegna la foto ridotta sotto il tetto, e i punti restano in pixel della FOTO (non della tela): se il
   tocco fosse letto sulla tela ridotta, «🪄 Tocco» cercherebbe il blocco in un altro posto.
   LE DOMANDE, su una foto costruita qui (6000×4000, fondo grigio 100; blocco A 1000×1000 a (1000,1000), blocco B
   1200×1200 a (3800,1200); riferimento di 2000 px dichiarato 100 cm, cioè 0,05 cm per pixel), a 1366×860 col
   mouse e a 390×844 col dito:
     · la tela sta sotto 16.777.216 pixel d'area e tiene le proporzioni della foto;
     · col riferimento e un tocco in A e uno in B, la finestra dice 2 blocchi, il più piccolo ~56,4 cm (A, 50 cm di
       lato) e la x50 fra 56 e 68 — con il tocco letto in pixel della tela ridotta, B cadrebbe sul fondo;
     · nessun errore di pagina.
   ⚠️ Se la finestra non si apre o la foto non si carica, il banco lo dichiara e non esce zero. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CP = (process.argv.find((a) => a.startsWith("--controprova=")) || "").split("=")[1] || "";
if (process.argv.includes("--controprova") || (CP && !["tela", "tocco"].includes(CP))) { console.error("✗ la controprova si sceglie: --controprova=tela oppure --controprova=tocco"); process.exit(2); }
const CONTROPROVA = !!CP;
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9929;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
const TETTO = 16777216, FW = 6000, FH = 4000;

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci], scelti con --controprova= — la tela torna a piena risoluzione
   (cade l'area), oppure il tocco torna a essere letto in pixel della tela (cadono i blocchi: B finisce sul fondo). */
const PAGINA = "apps/genesi/genesi.html";
const TUTTI_I_DIFETTI = {
  tela: [PAGINA, "const s=Math.min(1, Math.sqrt(_FOTO_TELA_MAX/(W*H)));", "const s=1;"],
  tocco: [PAGINA, "const W=_foto.img?_foto.img.naturalWidth:c.width, H=_foto.img?_foto.img.naturalHeight:c.height;", "const W=c.width, H=c.height;"],
};
const DIFETTI = CP ? [TUTTI_I_DIFETTI[CP]] : [];
const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    const perQui = DIFETTI.filter(([file]) => p.endsWith(file));
    if (perQui.length) {
      let t = corpo.toString("utf8");
      for (const [, a, b] of perQui) if (t.includes(a)) { colpiti.add(a); t = t.split(a).join(b); }
      corpo = Buffer.from(t, "utf8");
    }
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-fotogrande-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-fotogrande-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
const num = (s) => Number(String(s).replace(",", "."));

console.log(`\n════════ Genesi: la foto da 24 megapixel nella misura dalla foto${CONTROPROVA ? " · controprova " + CP : ""} ════════`);

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42,
  ritardoFila: 84, recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

for (const [nome, W, H, dito] of [["computer 1366×860", 1366, 860, false], ["telefono 390×844", 390, 844, true]]) {
  console.log(`\n  ── ${nome} ──`);
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: dito, hasTouch: dito });
  const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1");
    localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Prova", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
  await pg.route("https://www.gstatic.com/**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 20000 }).catch(() => {});
  await pg.evaluate(() => { const a = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (a) a.click(); });
  await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
  await pg.waitForFunction(() => document.body.className.includes("scr-sim"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(1500);
  if (W < 760) { await pg.evaluate(() => { const x = document.getElementById("btnParams"); if (x) x.click(); }); await pg.waitForTimeout(500); }
  await pg.evaluate(() => { const o = document.getElementById("fotoOpen"); if (o) { o.scrollIntoView(); o.click(); } });
  await pg.waitForTimeout(300);
  const aperta = await pg.evaluate(() => { const m = document.getElementById("fotoModal"); return !!m && getComputedStyle(m).display !== "none"; });
  if (!aperta) { nonMisurati.push(`${nome}: la finestra «Misura dalla foto» non si è aperta`); await ctx.close(); continue; }
  const jpg = await pg.evaluate(([FW, FH]) => { const c = document.createElement("canvas"); c.width = FW; c.height = FH; const x = c.getContext("2d");
    x.fillStyle = "rgb(100,100,100)"; x.fillRect(0, 0, FW, FH);
    x.fillStyle = "rgb(200,200,200)"; x.fillRect(1000, 1000, 1000, 1000);                    // A
    x.fillStyle = "rgb(190,190,190)"; x.fillRect(3800, 1200, 1200, 1200);                    // B
    x.fillStyle = "rgb(255,171,0)"; x.fillRect(1000, 3400, 2000, 40);                        // il riferimento
    return c.toDataURL("image/jpeg", 0.85).split(",")[1]; }, [FW, FH]);
  await pg.setInputFiles("#fotoFile", { name: "cumulo.jpg", mimeType: "image/jpeg", buffer: Buffer.from(jpg, "base64") });
  await pg.waitForFunction(() => { const c = document.getElementById("fotoCan"); return c.width > 1000; }, null, { timeout: 15000 }).catch(() => {});
  const tela = await pg.evaluate(() => { const c = document.getElementById("fotoCan"); return { w: c.width, h: c.height }; });
  if (!(tela.w > 1000)) { nonMisurati.push(`${nome}: la foto non si è caricata nella finestra (tela ${tela.w}×${tela.h})`); await ctx.close(); continue; }
  dice(tela.w * tela.h <= TETTO && Math.abs(tela.w / tela.h - FW / FH) < 0.002,
    `⛔ la tela della foto sta sotto il tetto d'area di Safari su iPhone (${TETTO.toLocaleString("it-IT")} px) e tiene le proporzioni`, `${tela.w}×${tela.h} = ${tela.w * tela.h}`);
  /* i punti in pixel della FOTO, portati sullo schermo dal rettangolo vero della tela */
  const tocca = async (x, y) => {
    const r = await pg.evaluate(() => { const c = document.getElementById("fotoCan"); c.scrollIntoView({ block: "center" }); const q = c.getBoundingClientRect(); return { l: q.left, t: q.top, w: q.width, h: q.height }; });
    const px = r.l + x / FW * r.w, py = r.t + y / FH * r.h;
    if (dito) await pg.touchscreen.tap(px, py); else await pg.mouse.click(px, py);
    await pg.waitForTimeout(150);
  };
  const premi = (id) => pg.evaluate((x) => { const e = document.getElementById(x); if (e) e.click(); }, id);
  await premi("fotoModoScala"); await pg.fill("#fotoCm", "100", { timeout: 2000 }).catch(() => {});
  await tocca(1000, 3420); await tocca(3000, 3420);
  await premi("fotoModoTocco"); await tocca(1500, 1500); await tocca(4400, 1800);
  const res = await pg.evaluate(() => document.getElementById("fotoRes").innerText.replace(/\s+/g, " "));
  const nBl = (res.match(/blocchi tracciati: (\d+)/) || [])[1];
  const piccolo = num((res.match(/il più piccolo tracciato ([\d,]+) cm/) || [])[1]);
  const x50 = num((res.match(/x50 dalla foto ([\d,]+) cm/) || [])[1]);
  dice(nBl === "2" && piccolo > 54.5 && piccolo < 58.5 && x50 >= 54.5 && x50 <= 70,
    `⛔ col riferimento, un tocco in A e uno in B: 2 blocchi, il più piccolo ~56,4 cm e la x50 fra i due — i tocchi cadono sui blocchi veri`, res);
  dice(errori.length === 0, `nessun errore di pagina`, errori.join(" · "));
  await ctx.close();
}
await b.close(); srv.close();

const ATTESE = 6;
console.log(`\nRisultato foto grande di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (3 per schermo × 2)`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const n of nonMisurati) console.log("   · " + n); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && ko === 2 && !nonMisurati.length;
  console.log(buona ? `CONTROPROVA (${CP}): il difetto rimesso fa cadere la sua riga sui due schermi ✔`
    : `✗ CONTROPROVA FALLITA (${CP}): attesi 2 KO (${CP === "tela" ? "l'area" : "i blocchi"}, sui due schermi), trovati ${ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
