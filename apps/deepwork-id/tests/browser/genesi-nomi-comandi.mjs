/* OGNI COMANDO DI GENESI HA UN NOME A PAROLE (15/12).
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-nomi-comandi.mjs [--porta=8949]
     node genesi-nomi-comandi.mjs --controprova   (rimette i difetti: DEVE fallire)

   PERCHÉ ESISTE. Il 15/12 una sonda sui comandi visibili ha trovato, in una pagina che i banchi avevano già
   attraversato centinaia di volte, tre famiglie di comandi SENZA NOME per chi usa un lettore di schermo:
   · le tendine «Esplosivo» e «Innesco» del Progetto 2D stavano in un <label> che conteneva anche il bottone ⓘ —
     e un'etichetta senza `for` si lega al PRIMO controllo che contiene, cioè al bottone. La tendina restava senza
     nome, e toccare la parola «Esplosivo» apriva l'approfondimento invece della tendina (misurato);
   · diciannove bottoni fatti solo di un simbolo (↩ ↪ 👁 🔓 ✕ ? ▶ ⓘ) con il solo `title`, che non è un nome;
   · gli otto campi del pannello dei parametri del 3D (etichetta ACCANTO, senza `for`) e i tre campi «reale» della
     Riconciliazione (in una griglia di testo).
   Nessuno di questi dava un errore, una prova rossa o una riga sbagliata da leggere.

   LA DOMANDA, per ogni comando VISIBILE (bottone, collegamento, tendina, campo) su nove superfici — Progetto 2D,
   3D, pannello dei parametri del 3D e le cinque finestre (foto, riconciliazione, Sentinella, onda del foro,
   legge di sito): il suo nome, calcolato come lo calcola un lettore di schermo nell'ordine che conta
   (aria-label, aria-labelledby, etichetta legata, testo del bottone, title, segnaposto), contiene almeno due lettere?
   «2D» e «3D» della barra in basso sono nomi veri e sono dichiarati per nome.
   E la seconda, che il nome da solo non vede: toccare la parola «Esplosivo» porta alla TENDINA.

   ⚠️ Il nome si calcola qui, non lo chiede al browser: Chromium lo sa (albero dell'accessibilità), ma Playwright lo
   espone solo da `ariaSnapshot`, che è una stringa da riparsare. La regola scritta qui è quella del lettore per i
   casi che Genesi usa; un comando con un ruolo diverso andrebbe aggiunto alla lista dei selettori. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8949;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".glb": "model/gltf-binary", ".obj": "text/plain", ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE, uno per famiglia (pagina): l'etichetta legata al bottone, il simbolo senza nome, il campo
   con l'etichetta accanto senza `for`, il campo nella griglia di testo. */
const DIFETTI = [
  ['<label class="dc-f dc-wide" for="dEspl">', '<label class="dc-f dc-wide">'],
  /* 18/12 — riancorata: dopo l'`aria-label` adesso c'è `aria-keyshortcuts`, quindi il pezzo non finisce più col `>` */
  ['title="Annulla l\'ultima modifica (Ctrl+Z)" disabled aria-label="Annulla l\'ultima modifica (Ctrl+Z)" aria-keyshortcuts=', 'title="Annulla l\'ultima modifica (Ctrl+Z)" disabled aria-keyshortcuts='],
  ['<label for="pProf">', '<label>'],
  ['<input id="ric-fly" class="ric-in" aria-label="Gittata flyrock reale, in m"', '<input id="ric-fly" class="ric-in"'],
  /* e il visore della nuvola: i cursori del ritaglio, che compaiono solo con una nuvola caricata */
  ['<input type="range" id="zmax" aria-label="Altezza massima del ritaglio" ', '<input type="range" id="zmax" ', "apps/genesi/nuvola-poc.html"],
  /* e un elemento nascosto che si vede lo stesso (15/12: «Porta nell'organizzazione» sul dispositivo) */
  ['[hidden]{display:none!important}', '[hidden]{}'],
];

const colpiti = new Set();
const srv = createServer((q, s) => {
  let p = join(R, decodeURIComponent(q.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (CONTROPROVA) {
    /* ogni difetto si applica al SUO file: la pagina di Genesi se non ne dichiara un altro */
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
const SEGNO = join(R, "__genesi-nomi-comandi-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-nomi-comandi-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) {
    console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`);
    process.exit(2);
  }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });

let ok = 0, ko = 0, prove = 0;
const dice = (c, t, x) => {
  prove++;
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 400))}` : ""}`); }
};

/* una volata di 18 fori salvata, così il Progetto 2D e il 3D hanno tutto quello che mostrano */
const BASE = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel", roccia: "calcare",
  frat: "media", bagnato: false, presplit: false, sequenza: "diagonale", perRow: 6, file: 3, recNorma: "din-sens", recFreq: 25, recDist: 400 };
const NOMI_VERI = new Set(["2D", "3D"]);   // la barra in basso: lettera e cifra sono il nome

const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
const err = []; pg.on("pageerror", (e) => err.push(e.message));
await pg.addInitScript((d) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify([{ id: "vX", nome: "x", data: "2026-07-12", sintesi: "", design: d }])); }, BASE);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const scadenza = Date.now() + 25000;
while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < scadenza) await pg.waitForTimeout(400);
await pg.evaluate(() => { const l = document.getElementById("loginBtn"); if (l) l.click(); const c = document.getElementById("consensoOk"); if (c) { document.getElementById("disclaimerChk").checked = true; c.classList.remove("disabled"); c.click(); } });
await pg.waitForTimeout(400);
await pg.evaluate(() => { const it = document.querySelector('.hg-item[data-id="vX"]'); const btn = it && it.querySelector('button[data-act="apri"]'); if (btn) btn.click(); });
await pg.waitForTimeout(1500);

const senzaNome = (dove) => pg.evaluate(([dove, veri]) => {
  const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 1 && r.height > 1 && cs.visibility !== "hidden" && cs.display !== "none"; };
  const fuori = []; let n = 0;
  /* ⏱️ 15/12 — un comando con `hidden` che si vede lo stesso: non dovrebbe esserci, e un lettore di schermo lo salta */
  for (const e of document.querySelectorAll("[hidden]")) if (getComputedStyle(e).display !== "none") fuori.push(e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + " «nascosto ma visualizzato»");
  for (const e of document.querySelectorAll('button, [role="button"], a[href], select, textarea, input:not([type="hidden"]):not([type="file"])')) {
    if (!vis(e)) continue; n++;
    const aria = (e.getAttribute("aria-label") || "").trim();
    const lb = e.getAttribute("aria-labelledby");
    const lbt = lb ? lb.split(/\s+/).map((id) => (document.getElementById(id) || {}).textContent || "").join(" ").trim() : "";
    const lab = e.labels && e.labels.length ? [...e.labels].map((l) => l.textContent).join(" ").trim() : "";
    const campo = e.tagName === "SELECT" || e.tagName === "INPUT" || e.tagName === "TEXTAREA";
    const txt = campo ? "" : (e.textContent || "").replace(/\s+/g, " ").trim();
    const nome = aria || lbt || lab || txt || (e.getAttribute("title") || "").trim() || (e.getAttribute("placeholder") || "").trim();
    if (!/[A-Za-zÀ-ÿ]{2}/.test(nome) && !veri.includes(nome))
      fuori.push(e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + " «" + nome.slice(0, 16) + "»");
  }
  return { dove, n, fuori };
}, [dove, [...NOMI_VERI]]);

const misure = [];
misure.push(await senzaNome("Progetto 2D"));

/* la seconda domanda: la parola «Esplosivo» porta alla tendina, non all'approfondimento */
const legame = await pg.evaluate(() => { const s = document.getElementById("dEspl"); return { etichette: s ? s.labels.length : -1 }; });
const parola = pg.locator("#dEspl").locator("xpath=..").locator("span").first();
await parola.scrollIntoViewIfNeeded();
const box = await parola.boundingBox();
if (box) { await pg.mouse.click(box.x + 6, box.y + box.height / 2); await pg.waitForTimeout(400); }
const dopo = await pg.evaluate(() => ({ attivo: document.activeElement && document.activeElement.id, info: (document.getElementById("esplInfo") || { style: {} }).style.display }));
await pg.evaluate(() => { const x = document.getElementById("esplInfo"); if (x) x.style.display = "none"; });

await pg.click("#d2-cta").catch(() => {}); await pg.waitForTimeout(3500);
misure.push(await senzaNome("3D"));
await pg.click("#btnParams").catch(() => {}); await pg.waitForTimeout(700);
misure.push(await senzaNome("3D · parametri"));
for (const id of ["fotoOpen", "riconOpen", "sentOpen", "sigOpen", "sitoOpen"]) {
  await pg.evaluate((id) => { const x = document.getElementById(id); if (x) x.click(); }, id); await pg.waitForTimeout(800);
  misure.push(await senzaNome("finestra " + id));
  await pg.keyboard.press("Escape"); await pg.waitForTimeout(300);
}

/* il visore della nuvola, con una nuvola piccola caricata: i suoi comandi compaiono solo dopo */
{ const pv = await b.newPage({ viewport: { width: 390, height: 844 } });
  pv.on("pageerror", (e) => err.push("visore: " + e.message));
  await pv.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "domcontentloaded" }); await pv.waitForTimeout(1500);
  let righe = ""; let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 2000; i++) righe += (rnd() * 20).toFixed(3) + " " + (rnd() * 10).toFixed(3) + " " + (rnd() * 12).toFixed(3) + "\n";
  await pv.setInputFiles("#file", { name: "prova.xyz", mimeType: "text/plain", buffer: Buffer.from(righe) });
  await pv.waitForTimeout(2500);
  const r = await pv.evaluate((veri) => {
    const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 1 && r.height > 1 && cs.visibility !== "hidden" && cs.display !== "none"; };
    const fuori = []; let n = 0;
    for (const e of document.querySelectorAll('button, [role="button"], a[href], select, textarea, input:not([type="hidden"]):not([type="file"])')) {
      if (!vis(e)) continue; n++;
      const aria = (e.getAttribute("aria-label") || "").trim();
      const lab = e.labels && e.labels.length ? [...e.labels].map((l) => l.textContent).join(" ").trim() : "";
      const campo = /SELECT|INPUT|TEXTAREA/.test(e.tagName);
      const txt = campo ? "" : (e.textContent || "").replace(/\s+/g, " ").trim();
      const nome = aria || lab || txt || (e.getAttribute("title") || "").trim() || (e.getAttribute("placeholder") || "").trim();
      if (!/[A-Za-zÀ-ÿ]{2}/.test(nome) && !veri.includes(nome)) fuori.push(e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + " «" + nome.slice(0, 16) + "»");
    }
    return { dove: "visore della nuvola", n, fuori };
  }, [...NOMI_VERI]);
  misure.push(r); await pv.close(); }

console.log(`\n════════ Genesi: ogni comando ha un nome a parole${CONTROPROVA ? " · controprova" : ""} ════════`);
dice(err.length === 0, "la pagina non solleva errori", err.slice(0, 2));
const guardati = misure.reduce((a, m) => a + m.n, 0);
console.log(`  [denominatore] ${misure.length} superfici, ${guardati} comandi visibili guardati (${misure.map((m) => m.dove + " " + m.n).join(" · ")})`);
dice(misure.length === 9 && misure.every((m) => m.n >= 8), "ogni superficie è stata raggiunta e ha mostrato i suoi comandi (almeno 8 ciascuna)",
  misure.map((m) => m.dove + ":" + m.n).join(", "));
for (const m of misure) dice(m.fuori.length === 0, `${m.dove}: nessun comando senza un nome a parole (${m.n} guardati)`, m.fuori.join(" | "));
dice(legame.etichette === 1, `⛔ la tendina «Esplosivo» ha la sua etichetta (letto: ${legame.etichette})`, legame);
dice(!!box && dopo.attivo === "dEspl" && dopo.info !== "flex", `⛔ toccare la parola «Esplosivo» porta alla tendina, non apre l'approfondimento (letto: ${JSON.stringify(dopo)})`, dopo);

if (CONTROPROVA) {
  dice(colpiti.size === DIFETTI.length, `l'iniezione ha trovato e sostituito il suo testo nella pagina servita (${colpiti.size}/${DIFETTI.length})`, [...colpiti]);
}

console.log(`\n════════ RIEPILOGO ════════\n  ${ok} passati, ${ko} falliti · ${prove} prove`);
await b.close();
srv.close();
/* in controprova il banco gira il verdetto: riuscita = tutte le iniezioni hanno trovato il loro pezzo E almeno una
   prova è caduta (il giro giudica `codice === 0`) */
if (CONTROPROVA) {
  const riuscita = colpiti.size === DIFETTI.length && ko > 0;
  console.log(riuscita ? `✔ CONTROPROVA OK: col difetto rimesso il banco cade (${ko} prove)`
    : `✗ CONTROPROVA FALLITA: ${colpiti.size !== DIFETTI.length ? "un'iniezione non ha trovato il suo pezzo" : "col difetto rimesso non cade nessuna prova — il banco non distingue"}`);
  process.exitCode = riuscita ? 0 : 3;
} else process.exitCode = ko > 0 ? 1 : 0;
