/* L'IMPORT DI UNA .volata.json IGNORAVA ESPLOSIVO E INNESCO DICHIARATI NEL
   FILE
   ────────────────────────────────────────────────────────────────────────
   Uso:
     node genesi-import-esplosivo-innesco.mjs [--porta=8960]
     node genesi-import-esplosivo-innesco.mjs --controprova   (rimette il difetto: DEVE fallire)

   PERCHÉ ESISTE. Dal backlog QA su Genesi (18/09), task #17. L'export
   scrive `volata.default.esplosivo` (il nome pieno, es. "ANFO
   insacchettato") e `volata.default.innesco` (la sigla breve, es.
   "Elettr."), ma l'importatore ($('fileIn').onchange) non li rileggeva
   mai: erano gli unici due campi del blocco `default`/`geometria` che
   l'import scartava in silenzio, dopo che spalla/interasse/diametro/
   borraggio erano già stati corretti (uno per volta, in giorni diversi).
   Esplosivo e innesco decidono la resistenza all'acqua (RWS) e lo scatter
   d'innesco (fino a 80 volte più ampio nel Nonel che nell'elettronico), e
   quindi le stime di MIC/PPV: un file che dichiara un esplosivo o un
   innesco diverso da quello corrente li perdeva al giro di andata e
   ritorno, senza nessun avviso.
   Verificato dal vivo: importando un file con esplosivo "ANFO
   insacchettato" (id anfo-bagged) e innesco "Elettr." (id elettronico) su
   un progetto partito con i default (anfo-standard/nonel), D2.esplosivo e
   D2.innesco restavano ai default — ora seguono il file. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 8960;
const CONTROPROVA = process.argv.includes("--controprova");
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* IL DIFETTO DA RIMETTERE, parola per parola come stava prima del 18/09. */
/* (10/12: fra queste due righe e `const ritardi` è entrata la scelta della fila della scena — l'ancora finisce sulla
   seconda riga, che è il difetto per intero) */
const DIFETTO = [
  `    if(def.esplosivo){ const m=ESPL.find(e=>e.nome===def.esplosivo); if(m) D2.esplosivo=m.id; }
    if(def.innesco){ const m=INNESCHI.find(x=>x.short===def.innesco); if(m) D2.innesco=m.id; }
`,
  ``,
];
/* ⏱️ 30/11 — il secondo difetto: un file rovinato faceva dire il messaggio del browser, in inglese */
const DIFETTO_MESH = [
  `}catch(err){ console.warn('mesh del fronte:', err); toast('Lettura mesh fallita: il file non è un modello 3D leggibile (OBJ, GLB o glTF)', 'err'); } };`,
  `}catch(err){ toast('Lettura mesh fallita: '+err.message); } };`,
];
/* ⏱️ 17/12 — il quinto difetto: il «Fronte 3D» torna a non riconoscere il GLB compresso (finiva in «GLB non valido») */
const DIFETTO_GLB = [`      if(_no){ toast('Lettura mesh fallita: '+_no, 'err'); return; }`, ``];
/* lo strato intero dei controlli sul file (30/11): tolto il solo «catch», i controlli fermano lo stesso i file
   rovinati — difesa in profondità — quindi la controprova toglie anche loro, e allora si vede il danno vero */
const DIFETTO_CONTROLLI = [
  `    let j; try{ j = JSON.parse(await f.text()); }catch(_){ throw _no('il file non si legge: il testo è rovinato, o non è un .volata.json di Genesi'); }
    if(!j || typeof j !== 'object') throw _no('il file non contiene una volata');
    const v = j.volata || j;                          // busta o legacy nudo
    if(v.fori!=null && !Array.isArray(v.fori)) throw _no('nel file i fori non sono un elenco: il file è rovinato');
    const fori = v.fori||[];
    if(!fori.length) throw _no('nessun foro nel file');
    const _nonFori = fori.filter(x=>!x || typeof x!=='object').length;
    if(_nonFori) throw _no(_ricPlur(_nonFori,'voce','voci')+' dell\\'elenco dei fori '+(_nonFori>1?'non sono fori':'non è un foro')+': il file è rovinato');
`, `    const j = JSON.parse(await f.text());
    const v = j.volata || j;                          // busta o legacy nudo
    const fori = v.fori||[];
    if(!fori.length) throw _no('nessun foro nel file');
`,
];
const DIFETTO_FRASE = [
  `  }catch(err){ if(!(err&&err.nostro)) console.warn('import volata:', err); toast('Import fallito: '+(err&&err.nostro ? err.message : 'il file non ha la forma di una volata di Genesi'), 'err'); }`,
  `  }catch(err){ toast('Import fallito: '+err.message); }`,
];
/* ⏱️ 15/12 — le iniezioni si contano DISTINTE e contro il numero vero (4): la riga diceva «⛔ iniezione riuscita: 4/1 —
   l'ancora non ha combaciato» a ogni controprova riuscita, perché le iniezioni erano diventate quattro e l'atteso era
   rimasto 1 — un allarme che scatta sempre insegna a non leggerlo */
const iniezioniViste = new Set();

const srv = createServer((q, s) => {
  const rotta = decodeURIComponent(q.url.split("?")[0]);
  if (rotta === "/__contrassegno") { s.writeHead(200, { "content-type": "text/plain" }); return s.end(String(process.pid)); }
  let p = join(R, rotta);
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { s.writeHead(404); return s.end("no"); }
  let corpo = readFileSync(p);
  if (p.endsWith("apps/genesi/genesi.html")) {
    let t = corpo.toString("utf8");
    if (CONTROPROVA) {
      if (t.includes(DIFETTO[0])) { t = t.replace(DIFETTO[0], DIFETTO[1]); iniezioniViste.add("DIFETTO"); }
      if (t.includes(DIFETTO_CONTROLLI[0])) { t = t.replace(DIFETTO_CONTROLLI[0], DIFETTO_CONTROLLI[1]); iniezioniViste.add("DIFETTO_CONTROLLI"); }
      if (t.includes(DIFETTO_FRASE[0])) { t = t.replace(DIFETTO_FRASE[0], DIFETTO_FRASE[1]); iniezioniViste.add("DIFETTO_FRASE"); }
      if (t.includes(DIFETTO_MESH[0])) { t = t.replace(DIFETTO_MESH[0], DIFETTO_MESH[1]); iniezioniViste.add("DIFETTO_MESH"); }
      if (t.includes(DIFETTO_GLB[0])) { t = t.replace(DIFETTO_GLB[0], DIFETTO_GLB[1]); iniezioniViste.add("DIFETTO_GLB"); }
    }
    corpo = Buffer.from(t, "utf8");
  }
  s.writeHead(200, { "content-type": TIPI[extname(p)] || "application/octet-stream" });
  s.end(corpo);
});

let porta = 0;
for (let i = 0; i < 12 && !porta; i++) {
  const tentativo = PORTA + i;
  const preso = await new Promise((r) => { srv.once("error", () => r(false)); srv.listen(tentativo, "127.0.0.1", () => r(true)); });
  if (preso) porta = tentativo; else srv.removeAllListeners("error");
}
if (!porta) { console.error(`✗ nessuna porta libera fra ${PORTA} e ${PORTA + 11}: mi fermo invece di misurare la copia di qualcun altro.`); process.exit(2); }
{ const r = await fetch(`http://127.0.0.1:${porta}/__contrassegno`).then((x) => x.text()).catch(() => "");
  if (r !== String(process.pid)) { console.error(`✗ il contrassegno riletto dal server dice «${r}», il mio pid è ${process.pid}: mi fermo.`); process.exit(2); }
  console.log(`porta ${porta} · contrassegno riletto = pid ${process.pid} ✔`); }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const pg = await b.newPage();
const errori = [];
pg.on("pageerror", (e) => errori.push(e.message));
await pg.goto(`http://127.0.0.1:${porta}/apps/genesi/genesi.html?go=lab&demo=1`);
await pg.waitForTimeout(2000);

let ok = 0, ko = 0;
const dice = (c, t, x) => { if (c) { ok++; console.log(`  ok  ${t}`); } else { ko++; console.log(`  KO  ${t}${x !== undefined ? ` -> ${JSON.stringify(x).slice(0, 400)}` : ""}`); } };
dice(errori.length === 0, "la pagina non solleva errori", errori.slice(0, 2));

const prima = await pg.evaluate(() => ({ esplosivo: window.__genesi.D2.esplosivo, innesco: window.__genesi.D2.innesco }));
dice(prima.esplosivo === "anfo-standard" && prima.innesco === "nonel", "precondizione: il progetto parte sui default (anfo-standard/nonel)", prima);

const VOLATA_PROVA = JSON.stringify({
  schemaV: 1, tipo: "volata-deepwork",
  volata: {
    id: "vol_prova", sitoId: null, tipo: "cava", numero: 9, data: "2026-09-18",
    geometria: { spalla_m: 3, interasse_m: 3.5, borraggio_m: 2.2, file: 1 },
    default: { diametro_mm: 102, profondita_m: 10, esplosivo: "ANFO insacchettato", ritardo_ms: 42, innesco: "Elettr." },
    fori: [
      { id: "f1", num: 1, x: 0, prof: 10, diam: 102, kg: 60, esplosivo: "ANFO insacchettato", ritardo: 0, innesco: "Elettr.", sequenza: 1, fila: 1 },
      { id: "f2", num: 2, x: 3.5, prof: 10, diam: 102, kg: 60, esplosivo: "ANFO insacchettato", ritardo: 42, innesco: "Elettr.", sequenza: 2, fila: 1 },
    ],
    connessioni: [],
  },
}, null, 1);

const percorso = join("/tmp", "genesi-import-prova-" + process.pid + ".volata.json");
writeFileSync(percorso, VOLATA_PROVA);
try {
  await pg.setInputFiles("#fileIn", percorso);
  await pg.waitForTimeout(400);
  const dopo = await pg.evaluate(() => ({ esplosivo: window.__genesi.D2.esplosivo, innesco: window.__genesi.D2.innesco }));
  dice(dopo.esplosivo === "anfo-bagged", `⛔ D2.esplosivo segue il file ("ANFO insacchettato" -> anfo-bagged), non i default`, dopo);
  dice(dopo.innesco === "elettronico", `⛔ D2.innesco segue il file ("Elettr." -> elettronico), non i default`, dopo);
  const selEspl = await pg.evaluate(() => document.getElementById("dEspl")?.value ?? null);
  const selInn = await pg.evaluate(() => document.getElementById("dInnSel")?.value ?? null);
  dice(selEspl === "anfo-bagged", "e il select dell'esplosivo nel Progetto 2D si aggiorna di conseguenza", selEspl);
  dice(selInn === "elettronico", "e quello dell'innesco pure", selInn);
} finally { try { unlinkSync(percorso); } catch (e) {} }

/* ⏱️ 30/11 — un file rovinato, uno che contiene solo «null»: la frase è in italiano, e dice che cosa è successo */
/* ⏱️ 17/12 — e il tono è quello d'errore (prima il catch generale scriveva la frase giusta col tono normale) */
for (const [nome, testo] of [["rotto.glb", "non sono un glb"], ["rotto.gltf", "{ x"]]) {
  await pg.evaluate(() => document.querySelectorAll(".toast, .dw-toast, #toast").forEach((e) => { e.textContent = ""; }));
  await pg.setInputFiles("#meshIn", { name: nome, mimeType: "application/octet-stream", buffer: Buffer.from(testo) });
  await pg.waitForTimeout(700);
  const frase = await pg.evaluate(() => [...document.querySelectorAll(".toast, .dw-toast, #toast")].map((e) => e.textContent.trim()).filter(Boolean).join(" | "));
  const tono = await pg.evaluate(() => { const t = document.getElementById("toast"); return t ? t.classList.contains("err") : null; });
  dice(/^Lettura mesh fallita: il file non è un modello 3D leggibile/.test(frase) && !/Unexpected|Invalid|typed array|not valid JSON/.test(frase) && tono === true,
    `⛔ ${nome} nel «Fronte 3D»: la frase dice in italiano che il file non si legge e quali si leggono (letto «${frase.slice(0, 110)}») — prima il messaggio del caricatore, in inglese`, frase);
}
/* ⏱️ 17/12 — un GLB compresso con Draco: la frase del visore (perché, e come riesportare), non «GLB non valido» */
{ let js = Buffer.from(JSON.stringify({ asset: { version: "2.0" }, extensionsRequired: ["KHR_draco_mesh_compression"], extensionsUsed: ["KHR_draco_mesh_compression"] }));
  while (js.length % 4) js = Buffer.concat([js, Buffer.from(" ")]);
  const h = Buffer.alloc(12); h.writeUInt32LE(0x46546C67, 0); h.writeUInt32LE(2, 4); const cj = Buffer.alloc(8); cj.writeUInt32LE(js.length, 0); cj.writeUInt32LE(0x4E4F534A, 4);
  const draco = Buffer.concat([h, cj, js]); draco.writeUInt32LE(draco.length, 8);
  await pg.evaluate(() => document.querySelectorAll(".toast, .dw-toast, #toast").forEach((e) => { e.textContent = ""; }));
  await pg.setInputFiles("#meshIn", { name: "compresso.glb", mimeType: "application/octet-stream", buffer: draco });
  await pg.waitForTimeout(700);
  const frase = await pg.evaluate(() => [...document.querySelectorAll(".toast, .dw-toast, #toast")].map((e) => e.textContent.trim()).filter(Boolean).join(" | "));
  const tono = await pg.evaluate(() => { const t = document.getElementById("toast"); return t ? t.classList.contains("err") : null; });
  dice(/^Lettura mesh fallita: questo modello 3D è compresso con Draco: .*Riesportalo/.test(frase) && tono === true,
    `⛔ un GLB compresso con Draco nel «Fronte 3D» dice perché e come riesportare, col tono d'errore (letto «${frase.slice(0, 110)}») — prima «GLB non valido»`, frase);
}
for (const [nome, testo] of [["rotto.volata.json", "{ non è json"], ["null.volata.json", "null"], ["fori-stringa.volata.json", '{"volata":{"fori":"abc"}}'], ["fori-null.volata.json", '{"volata":{"fori":[null,1,"x"]}}']]) {
  await pg.evaluate(() => document.querySelectorAll(".toast, .dw-toast, #toast").forEach((e) => { e.textContent = ""; }));
  await pg.setInputFiles("#fileIn", { name: nome, mimeType: "application/json", buffer: Buffer.from(testo) });
  await pg.waitForTimeout(500);
  const frase = await pg.evaluate(() => [...document.querySelectorAll(".toast, .dw-toast, #toast")].map((e) => e.textContent.trim()).filter(Boolean).join(" | "));
  dice(/^Import fallito: (il file non (si legge|contiene una volata)|nel file i fori non sono un elenco|3 voci dell'elenco dei fori non sono fori)/.test(frase) && !/JSON at position|Expected|Cannot read|Unexpected|is not a function/.test(frase),
    `⛔ ${nome}: la frase dice in italiano che cosa non va (letto «${frase.slice(0, 110)}») — prima il messaggio del browser, in inglese`, frase);
}

console.log(`\n${ok} ok, ${ko} KO`);
// (15/12) il conto delle iniezioni si dice IN FONDO, quando la pagina è stata servita tutte le volte che serviva
if (CONTROPROVA) console.log(iniezioniViste.size === 5 ? "i 5 difetti sono stati rimessi nella pagina servita" : `⛔ iniezioni riuscite: ${iniezioniViste.size}/5 — un'ancora non ha combaciato`);
if (CONTROPROVA) console.log(ko > 0 ? `CONTROPROVA: i difetti rimessi (${iniezioniViste.size}/5) fanno cadere il banco ✔` : "⛔ CONTROPROVA: il difetto è dentro e il banco NON se ne accorge");
await b.close(); srv.close();
process.exit(CONTROPROVA ? (ko > 0 ? 0 : 1) : (ko > 0 ? 1 : 0));
