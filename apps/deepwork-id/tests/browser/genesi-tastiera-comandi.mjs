/* GENESI — OGNI COMANDO CHE SI CLICCA SI RAGGIUNGE ANCHE CON LA TASTIERA (16/12).
     node genesi-tastiera-comandi.mjs [--porta=9412]
     node genesi-tastiera-comandi.mjs --controprova   (le due forme vecchie rimesse: DEVE cadere)

   PERCHÉ ESISTE. Il 16/12, girando il visore del rilievo col solo tasto Tab, il bottone «Carica 3D» non arrivava mai:
   era un <label> che avvolgeva il campo del file nascosto, e un <label> non entra nell'ordine del Tab. Chi lavora da
   tastiera non poteva aprire un file. Cercando la stessa forma in Genesi sono uscite le due schede della Home
   («Progetto 2D», «Simulazione 3D»): <div> col gestore del click e nient'altro. Corretti tutti e tre lo stesso giorno.
   LE DOMANDE:
     · su Home, 2D e 3D di Genesi, e sul visore vuoto e con una nuvola caricata: nessun elemento VISIBILE che si clicca
       (gestore `onclick`, attributo `onclick`, `role="button"`, un <label> che contiene un campo file) resta fuori
       dall'ordine del Tab — e si stampa quanti se ne sono guardati, perché «zero» su zero non dice niente;
     · le due schede della Home si raggiungono col Tab e si aprono con Invio e con Spazio, sullo stesso schermo che apre
       il click;
     · nel visore il Tab arriva a «Carica 3D», e Invio apre la scelta del file.
   ⚠️ IL LIMITE, dichiarato: un gestore messo con `addEventListener('click')` non si vede da fuori, quindi un <div>
   cliccabile così sfugge alla prima domanda. Le finestre (modali) e i menu a tendina non sono aperti qui. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9412;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json",
  ".glb": "model/gltf-binary", ".wasm": "application/wasm" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — le due forme vecchie */
const DIFETTI = [
  ["apps/genesi/nuvola-poc.html", '<button type="button" class="btn" id="carica">Carica 3D</button><input type="file" id="file" accept=".ply,.xyz,.txt,.csv,.pts,.asc,.las,.laz,.obj,.glb,.gltf" style="display:none">',
    '<label class="btn" id="carica">Carica 3D<input type="file" id="file" accept=".ply,.xyz,.txt,.csv,.pts,.asc,.las,.laz,.obj,.glb,.gltf" style="display:none"></label>'],
  ["apps/genesi/genesi.html", '<div class="card" data-go="design" role="button" tabindex="0">', '<div class="card" data-go="design">'],
  ["apps/genesi/genesi.html", '<div class="card sim" data-go="sim" role="button" tabindex="0">', '<div class="card sim" data-go="sim">'],
];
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
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream", "cache-control": "no-store" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-tastiera-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-tastiera-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--no-proxy-server"] });
let ok = 0, ko = 0; const nonMisurati = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
/* gli elementi visibili che si cliccano e che il Tab non raggiunge */
const fuoriDalTab = () => {
  let guardati = 0; const fuori = [];
  for (const e of document.querySelectorAll("body *")) {
    const rc = e.getBoundingClientRect(); if (rc.width < 2 || rc.height < 2) continue;
    if (getComputedStyle(e).visibility === "hidden") continue;
    const cliccabile = typeof e.onclick === "function" || e.hasAttribute("onclick") || e.getAttribute("role") === "button"
      || (e.tagName === "LABEL" && !!e.querySelector("input[type=file]"));
    if (!cliccabile) continue;
    if (e.matches("input,select,textarea,button") && e.disabled) continue;
    guardati++;
    const nativo = e.matches("a[href],button,input:not([type=hidden]),select,textarea,summary");
    if (e.tabIndex >= 0 && (nativo || e.hasAttribute("tabindex"))) continue;
    fuori.push(`${e.tagName}${e.id ? "#" + e.id : ""}.${String(e.className).split(" ")[0]} «${(e.innerText || "").trim().replace(/\s+/g, " ").slice(0, 30)}»`);
  }
  return { guardati, fuori };
};
const schermi = (pg) => pg.evaluate(() => document.body.className.split(" ").filter((c) => c.startsWith("scr-")).join(","));

console.log(`\n════════ Genesi: ogni comando che si clicca si raggiunge anche con la tastiera${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
pg.on("pageerror", (e) => errori.push("genesi: " + e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "load" });
const pronta = await pg.waitForFunction(() => document.querySelectorAll("#bottomnav button").length >= 3 && typeof document.querySelector("#scr-home .card").onclick === "function", null, { timeout: 15000 }).then(() => true, () => false);
if (!pronta) nonMisurati.push("Genesi non è partita in 15 s (nessun gestore sulle schede della Home)");
else {
  const voci = await pg.evaluate(() => [...document.querySelectorAll("#bottomnav button")].map((x) => x.textContent.trim()));
  let tot = 0;
  for (let i = 0; i < voci.length; i++) {
    await pg.evaluate((k) => document.querySelectorAll("#bottomnav button")[k].click(), i);
    await pg.waitForTimeout(700);
    const r = await pg.evaluate(fuoriDalTab);
    tot += r.guardati;
    dice(r.fuori.length === 0, `Genesi · ${voci[i]}: ${r.guardati} comandi cliccabili visibili, nessuno fuori dal Tab`, r.fuori.join(" · "));
  }
  console.log(`  [misura] ${tot} comandi cliccabili guardati su ${voci.length} schermi`);
  for (const [tasto, nome, carta] of [["Enter", "Invio", "design"], [" ", "Spazio", "sim"]]) {
    await pg.evaluate(() => document.querySelectorAll("#bottomnav button")[0].click());
    await pg.waitForTimeout(500);
    let raggiunta = false;
    for (let i = 0; i < 40 && !raggiunta; i++) { await pg.keyboard.press("Tab"); raggiunta = await pg.evaluate((c) => !!(document.activeElement && document.activeElement.dataset && document.activeElement.dataset.go === c), carta); }
    /* ⚠️ il tasto si preme SOLO se la scheda ha il fuoco: se no Invio cadeva su un altro comando (il collegamento al
       visore) e la pagina se ne andava — la prima controprova è morta così, a metà */
    if (raggiunta) { await pg.keyboard.press(tasto); await pg.waitForTimeout(800); }
    const daTastiera = raggiunta ? await schermi(pg) : "";
    await pg.evaluate(() => document.querySelectorAll("#bottomnav button")[0].click()); await pg.waitForTimeout(500);
    await pg.evaluate((c) => document.querySelector(`#scr-home .card[data-go="${c}"]`).click(), carta); await pg.waitForTimeout(800);
    const colClick = await schermi(pg);
    dice(raggiunta && daTastiera === colClick && daTastiera === "scr-" + carta, `⛔ la scheda «${carta === "design" ? "Progetto 2D" : "Simulazione 3D"}» della Home si raggiunge col Tab e ${nome} apre lo stesso schermo del click (${daTastiera || "nessuno"})`, `raggiunta: ${raggiunta}, tastiera: ${daTastiera}, click: ${colClick}`);
  }
}

const v = await b.newPage({ viewport: { width: 1280, height: 900 } });
v.on("pageerror", (e) => errori.push("visore: " + e.message));
await v.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "load" }); await v.waitForTimeout(1200);
const vuoto = await v.evaluate(fuoriDalTab);
dice(vuoto.fuori.length === 0 && vuoto.guardati > 0, `visore vuoto: ${vuoto.guardati} comandi cliccabili visibili, nessuno fuori dal Tab`, vuoto.fuori.join(" · ") || "zero comandi guardati");
let suCarica = false;
for (let i = 0; i < 6 && !suCarica; i++) { await v.keyboard.press("Tab"); suCarica = await v.evaluate(() => { const e = document.activeElement; return !!e && e !== document.body && e.children.length === 0 && /carica 3d/i.test(e.textContent || ""); }); }
const scelta = suCarica ? await Promise.all([v.waitForEvent("filechooser", { timeout: 3000 }).then(() => true, () => false), v.keyboard.press("Enter")]).then(([x]) => x) : false;
dice(suCarica && scelta, `⛔ nel visore il Tab arriva a «Carica 3D» e Invio apre la scelta del file`, `raggiunto: ${suCarica}, scelta aperta: ${scelta}`);
const F = join(tmpdir(), `genesi-tastiera-${process.pid}.xyz`);
writeFileSync(F, Array.from({ length: 200 }, (_, i) => `${(i % 20) * 0.5} ${Math.floor(i / 20) * 0.5} ${(i % 7) * 0.3}`).join("\n"));
await v.setInputFiles("#file", F);
await v.waitForFunction(() => /Elementi/.test(document.getElementById("info").innerText), null, { timeout: 15000 }).catch(() => {});
try { unlinkSync(F); } catch (e) {}
const carico = await v.evaluate(fuoriDalTab);
dice(carico.fuori.length === 0 && carico.guardati > 0, `visore con una nuvola: ${carico.guardati} comandi cliccabili visibili, nessuno fuori dal Tab`, carico.fuori.join(" · ") || "zero comandi guardati");
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 9;
console.log(`\nRisultato tastiera sui comandi di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* cadono: lo schermo Home (le schede fuori dal Tab), le due schede da tastiera, il visore vuoto, il Tab su «Carica 3D», il visore carico */
  const buona = colpiti.size === DIFETTI.length && ko >= 5 && ok + ko === ATTESE;
  console.log(buona ? `CONTROPROVA: con le forme vecchie cadono ${ko} righe ✔` : `✗ CONTROPROVA FALLITA: attesi almeno 5 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
