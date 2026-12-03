/* GENESI — LA HOME: OGNI VOLATA SALVATA HA UN NOME CHE SI LEGGE.
     node genesi-home-volate.mjs [--porta=8995]
     node genesi-home-volate.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 28/11 da una seconda passata sulla Home, con sei volate salvate di forme diverse (scatti guardati a 430
   e 320 px, poi misurati):
     · i nomi lunghi erano tagliati su UNA riga con i puntini — «Gradone 3 lato strada provinciale — second…» —
       senza un modo di leggerne la fine. Due volate dello stesso gradone diventavano la stessa riga, accanto al
       bottone che elimina;
     · una volata col nome vuoto usciva come una riga SENZA NOME: «senza data · » e tre bottoni;
     · la riga sotto finiva con un separatore appeso al niente.
   La domanda «si legge tutto?» si fa al browser: `scrollHeight`/`scrollWidth` del nome contro la sua scatola (se
   il testo non ci sta, quei due numeri lo dicono), non contando i caratteri.

   ⚠️ LA PRECONDIZIONE: se la Home non mostra le sei righe attese il banco lo dichiara fra i NON MISURATI e non
   esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: un nome più lungo di due righe resta tagliato (lo dice il `title`, e il nome
   intero si legge aprendo la volata) — qui si provano nomi che in due righe ci stanno. E l'altezza dell'elenco
   (172 px, meno di due righe visibili) è una scelta di disegno che questo banco non giudica. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8995;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const MODULO = "apps/genesi/genesi-data.js", PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `.hg-item .t b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;color:var(--tx);font-weight:600;overflow:hidden;overflow-wrap:anywhere}`,
    `.hg-item .t b{display:block;color:var(--tx);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`],
  [PAGINA, `' title="'+_rEsc(_rv.nome)+'">'`, `'>'`],
  [MODULO, `  return { nome: nome || 'Volata senza nome', senzaNome: !nome,`, `  return { nome: nome, senzaNome: false,`],
  [MODULO, `sintesi].filter(Boolean).join(' · ') };`, `sintesi].join(' · ') };`],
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
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});
await new Promise((r, x) => { srv.once("error", x); srv.listen(PORTA, r); });
/* il contrassegno col proprio pid, riletto DAL SERVER */
const SEGNO = join(R, "__genesi-home-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-home-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };
const LUNGO = "Gradone 3 lato strada provinciale — seconda volata di luglio dopo il fermo", SENZA_SPAZI = "SenzaSpaziNelNomeLunghissimoCheNonPuoAndareACapoDaSolo_2026_07_22";
const VOLATE = [
  { id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori · 1.392 kg", design: D },
  { id: "v2", nome: LUNGO, data: "2026-07-18", sintesi: "36 fori · 2.088 kg · presplit", design: { ...D, file: 3 } },
  { id: "v3", nome: SENZA_SPAZI, data: "2026-07-22", sintesi: "12 fori", design: { ...D, file: 1 } },
  { id: "v4", nome: "", data: "2026-13-45", sintesi: "", design: D },
  { id: "v5", nome: "Senza data", sintesi: "24 fori", design: D },
  { id: "v6", nome: "Data non vera", data: "2026-02-30", sintesi: "24 fori", design: D },
];

console.log(`\n════════ Genesi: le volate salvate nella Home${CONTROPROVA ? " · controprova" : ""} ════════`);

const pg = await b.newPage({ viewport: { width: 430, height: 900 } });
const errori = []; pg.on("pageerror", (e) => errori.push(e.message));
await pg.addInitScript((vv) => { localStorage.setItem("genesiDisclaimerV1", "1"); localStorage.setItem("genesiVolate", JSON.stringify(vv)); }, VOLATE);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.getElementById("loginBtn") || document.querySelector(".hg-item"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(900);
await pg.evaluate(() => {
  const l = document.getElementById("loginBtn"); if (l) l.click();
  const c = document.getElementById("consensoOk");
  if (c) { document.getElementById("disclaimerChk").checked = true; c.classList.remove("disabled"); c.click(); }
});
const pronta = await pg.waitForFunction(() => document.querySelectorAll("#hgVolate .hg-item[data-id]").length === 6, null, { timeout: 12000 }).then(() => true).catch(() => false);
if (!pronta) nonMisurati.push("la Home non mostra le sei volate salvate (ne mostra " + (await pg.evaluate(() => document.querySelectorAll("#hgVolate .hg-item[data-id]").length)) + ")");

if (pronta) for (const w of [430, 320]) {
  await pg.setViewportSize({ width: w, height: 900 }); await pg.waitForTimeout(350);
  const r = await pg.evaluate(() => {
    const lista = document.getElementById("hgVolate"), lr = lista.getBoundingClientRect(), o = {};
    for (const it of lista.querySelectorAll(".hg-item[data-id]")) {
      it.scrollIntoView({ block: "nearest" });
      const n = it.querySelector(".t b"), s = it.querySelector(".t small"), q = it.getBoundingClientRect();
      /* il testo del nome sta TUTTO nella sua scatola? lo dicono le due misure di scorrimento, e il rettangolo del testo vero */
      const rg = document.createRange(); rg.selectNodeContents(n); const tr = rg.getBoundingClientRect(), nr = n.getBoundingClientRect();
      o[it.dataset.id] = { nome: n.textContent, title: n.getAttribute("title"), sotto: s.textContent, righeNome: Math.round(nr.height / parseFloat(getComputedStyle(n).lineHeight || 16)),
        tuttoDentro: n.scrollHeight <= n.clientHeight + 1 && n.scrollWidth <= n.clientWidth + 1 && tr.right <= nr.right + 1 && tr.bottom <= nr.bottom + 1,
        misure: n.scrollWidth + ">" + n.clientWidth + " · " + n.scrollHeight + ">" + n.clientHeight, dentroLista: q.left >= lr.left - 1 && q.right <= lr.right + 1,
        bottoni: [...it.querySelectorAll("button")].map((bt) => { const k = bt.getBoundingClientRect(); return Math.round(k.width) + "×" + Math.round(k.height); }) };
    }
    return { righe: o, testo: lista.innerText, corpo: document.documentElement.scrollWidth + "/" + innerWidth };
  });
  const v = r.righe;
  dice(errori.length === 0 && Object.keys(v).length === 6 && !/\b(null|undefined|NaN|Invalid Date)\b/.test(r.testo) && r.corpo === w + "/" + w,
    `a ${w} px: nessun errore di pagina, sei righe, nessuna parola del codice, la pagina non scorre di lato`, JSON.stringify([errori[0], Object.keys(v).length, r.corpo]));
  dice(v.v2.tuttoDentro && v.v2.nome === LUNGO && v.v3.tuttoDentro && v.v3.nome === SENZA_SPAZI,
    `⛔ a ${w} px i due nomi lunghi si leggono INTERI (anche quello senza spazi), su più righe (prima: una riga coi puntini, «…— second…»)`, JSON.stringify([v.v2.misure, v.v3.misure]), "nome-lungo");
  dice(v.v2.title === LUNGO && v.v1.title === "Fronte Nord", `a ${w} px il nome intero sta anche nel \`title\` della riga`, JSON.stringify([v.v2.title, v.v1.title]), "title");
  dice(v.v4.nome === "Volata senza nome" && v.v4.sotto === "senza data",
    `⛔ a ${w} px la volata col nome vuoto ha un nome dichiarato («Volata senza nome») e sotto solo «senza data», senza separatori appesi (prima: nessun nome, e «senza data · »)`, JSON.stringify([v.v4.nome, v.v4.sotto]), "senza-nome");
  dice(v.v1.sotto === "12/07/2026 · 24 fori · 1.392 kg" && v.v5.sotto === "senza data · 24 fori" && v.v6.sotto === "senza data · 24 fori" && v.v1.nome === "Fronte Nord",
    `a ${w} px le righe piene sono quelle di prima, e una data che non esiste (30 febbraio) resta «senza data»`, JSON.stringify([v.v1.sotto, v.v5.sotto, v.v6.sotto]));
  dice(Object.values(v).every((x) => x.dentroLista && x.bottoni.length === 3 && x.bottoni.every((k) => { const [a, c] = k.split("×").map(Number); return a >= 44 && c >= 44; })),
    `a ${w} px ogni riga sta nell'elenco e i suoi tre comandi restano da almeno 44×44`, JSON.stringify(Object.fromEntries(Object.entries(v).map(([k, x]) => [k, [x.dentroLista, x.bottoni.join(" ")]]))));
}

const ATTESE = 12;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(", ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato volate salvate nella Home di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (6 per larghezza × 2)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["nome-lungo", "title", "senza-nome"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
