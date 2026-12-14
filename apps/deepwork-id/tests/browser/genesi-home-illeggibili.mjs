/* GENESI — LA HOME DICE QUANDO LE VOLATE SALVATE NON SI LEGGONO (14/12, decisione 94).
     node genesi-home-illeggibili.mjs [--porta=9949]
     node genesi-home-illeggibili.mjs --controprova   (la Home torna a tacere: DEVE cadere)

   PERCHÉ ESISTE. Con il testo delle volate rovinato nel browser (troncato, o di una forma che Genesi non conosce) la
   Home diceva «Nessuna volata salvata» — cioè presentava come vuoto un dato che c'è. Dal 10/12 la porta ne tiene una
   copia prima di scriverci sopra, in silenzio. La decisione 94, presa dal fondatore il 14/12 («procedi come meglio
   credi»): la Home lo DICE, dice che non è stato cancellato niente, e lascia scaricare il testo così com'è.
   LE DOMANDE:
     · testo troncato: c'è l'avviso, NON c'è «Nessuna volata salvata», e il file scaricato ha il testo com'era;
     · un elenco con due righe che non sono volate: l'avviso dice «2 voci», la volata buona resta in elenco, e il file
       ha il testo;
     · dati sani: nessun avviso;
     · nessun errore di pagina. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9949;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE: [file, cerca, sostituisci] — la Home che non dice niente (com'era prima del 14/12) */
const DIFETTI = [["apps/genesi/genesi.html", "  if(_illFrase && $('hgVolate')){", "  if(false){"]];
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
const SEGNO = join(R, "__genesi-illeggibili-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-illeggibili-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }


const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
console.log(`\n════════ Genesi: la Home dice quando le volate salvate non si leggono${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
async function home(valore, larghezza) {
  const ctx = await b.newContext({ viewport: { width: larghezza, height: 900 }, acceptDownloads: true });
  const pg = await ctx.newPage(); pg.on("pageerror", (e) => errori.push(e.message));
  await pg.addInitScript((v) => { if (sessionStorage.getItem("s")) return; sessionStorage.setItem("s", "1");
    localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", v); }, valore);
  await ctx.route("https://**", (r) => r.abort());
  await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
  await pg.waitForFunction(() => document.getElementById("loginBtn") || document.getElementById("hgVolate"), null, { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(900);
  await pg.evaluate(() => { const l = document.getElementById("loginBtn"); if (l) l.click(); });
  const pronta = await pg.waitForFunction(() => !document.getElementById("splash") && document.getElementById("hgVolate"), null, { timeout: 20000 }).then(() => true, () => false);
  if (!pronta) { await ctx.close(); return null; }
  await pg.waitForTimeout(700);
  const m = await pg.evaluate(() => ({ avviso: (document.getElementById("hgIlleggibili") || {}).textContent || null,
    lista: document.getElementById("hgVolate").textContent }));
  let file = null;
  const bt = await pg.$("#hgIllScarica");
  if (bt) { const [dl] = await Promise.all([pg.waitForEvent("download", { timeout: 5000 }).catch(() => null), bt.click()]); if (dl) file = readFileSync(await dl.path(), "utf8"); }
  await ctx.close();
  return { ...m, file };
}
const ROTTO = '[{"id":"v1","nome":"Fronte A"';
const MISTO = '[{"id":"v1","nome":"Fronte A","data":"2026-07-12","design":{}},null,7]';
const r1 = await home(ROTTO, 390);
if (!r1) nonMisurati.push("la Home col testo troncato non si è aperta");
else {
  dice(/non si riescono a leggere/.test(r1.avviso || "") && /Non è stato cancellato niente/.test(r1.avviso || ""), `⛔ testo troncato: la Home dice che le volate non si leggono e che non è stato cancellato niente`, r1.avviso);
  dice(!/Nessuna volata salvata/.test(r1.lista), `⛔ e non dice «Nessuna volata salvata»`, r1.lista);
  dice(!!r1.file && r1.file.includes(ROTTO), `il file scaricato ha il testo com'era`, r1.file);
}
const r2 = await home(MISTO, 1280);
if (!r2) nonMisurati.push("la Home con le righe rovinate non si è aperta");
else {
  dice(/^⚠ 2 voci delle volate salvate non si riescono a leggere/.test(r2.avviso || "") && /Fronte A/.test(r2.lista), `⛔ due righe che non sono volate: l'avviso dice «2 voci», e la volata buona resta in elenco`, `${r2.avviso} | ${r2.lista.slice(0, 80)}`);
  dice(!!r2.file && r2.file.includes(MISTO), `e il file ha il testo intero`, r2.file);
}
const r3 = await home('[{"id":"v1","nome":"Fronte A","data":"2026-07-12","design":{}}]', 1280);
if (!r3) nonMisurati.push("la Home coi dati sani non si è aperta");
else dice(r3.avviso === null && /Fronte A/.test(r3.lista), `dati sani: nessun avviso`, r3.avviso);
dice(errori.length === 0, `nessun errore di pagina`, errori.join(" · "));
await b.close(); srv.close();
const ATTESE = 7;
console.log(`\nRisultato volate illeggibili nella Home di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  const buona = colpiti.size === DIFETTI.length && ko === 4 && ok + ko === ATTESE;
  console.log(buona ? "CONTROPROVA: con la Home che tace cadono le quattro righe dell'avviso e del file ✔" : `✗ CONTROPROVA FALLITA: attesi 4 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
