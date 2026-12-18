/* GENESI — QUANDO IL TELEFONO TOGLIE LA SCHEDA GRAFICA, LO SI DICE (16/12).
     node genesi-scheda-grafica-tolta.mjs [--porta=9478]
     node genesi-scheda-grafica-tolta.mjs --controprova   (gli avvisi tolti: DEVE cadere)
     node genesi-scheda-grafica-tolta.mjs --controprova --difetto=4   (la frase nella riga degli errori: cadono tre righe)
     node genesi-scheda-grafica-tolta.mjs --controprova --difetto=5,6,7   (la frase in fondo al pannello: cade la riga del telefono)

   PERCHÉ ESISTE. Un telefono può togliere la scheda grafica a una pagina (memoria stretta, un'altra app pesante, lo
   schermo spento). three.js la riprende da sé quando torna, e la scena è di nuovo quella di prima — misurato il 16/12.
   Ma nel frattempo la scena di Genesi era BIANCA senza una parola, e se il telefono non la restituisce resta bianca per
   sempre. Trovato leggendo il giro del browser del 16/12, dove SwiftShader sotto carico aveva perso il contesto.
   LE DOMANDE (la perdita si provoca con l'estensione WEBGL_lose_context, che fa la stessa cosa del telefono):
     · nella scena 3D di Genesi, tolta la scheda: la scena si svuota (se no non c'è niente da misurare: NON MISURATO),
       l'avviso compare e SI VEDE — nessun elemento gli si dipinge sopra;
     · e la volata, se correva, si ferma, e la barra del tempo dice «scena ferma» finché la scheda non torna — l'avviso
       se ne va dopo qualche secondo, la condizione può durare;
     · restituita: l'avviso dice che è ripartita, e la scena è di nuovo disegnata (i pixel, non l'impressione);
     · nel visore del rilievo, con una nuvola aperta: la frase compare nella riga degli errori e se ne va al ritorno;
     · nessun errore di pagina (gli avvisi del driver grafico sulla console non contano: sono suoi). */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9478;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json",
  ".glb": "model/gltf-binary", ".wasm": "application/wasm" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] — gli ascolti spenti (l'evento che non arriva mai) */
const TUTTI = [
  ["apps/genesi/genesi.html", "renderer.domElement.addEventListener('webglcontextlost',", "renderer.domElement.addEventListener('webglcontextlost-spento',"],
  ["apps/genesi/genesi.html", "renderer.domElement.addEventListener('webglcontextrestored',", "renderer.domElement.addEventListener('webglcontextrestored-spento',"],
  ["apps/genesi/nuvola-poc.html", "$('c').addEventListener('webglcontextlost',", "$('c').addEventListener('webglcontextlost-spento',"],
  /* la frase rimessa nella riga degli errori, che il caricamento di un file svuota */
  ["apps/genesi/nuvola-poc.html", "$('schedaTolta').textContent=SCHEDA_TOLTA; $('schedaTolta').hidden=false;", "$('schedaTolta').textContent=SCHEDA_TOLTA; $('schedaTolta').hidden=false; $('err').textContent=SCHEDA_TOLTA; $('schedaTolta').hidden=true;"],
  /* 5-7 insieme: la frase rimessa IN FONDO AL PANNELLO, dove stava prima del 16/12 — sul telefono sotto la parte visibile */
  ["apps/genesi/nuvola-poc.html", `<div id="schedaTolta" role="alert" hidden></div>\n`, ""],
  ["apps/genesi/nuvola-poc.html", `  <div id="err"></div>\n`, `  <div id="err"></div>\n  <div id="schedaTolta" role="alert" hidden></div>\n`],
  ["apps/genesi/nuvola-poc.html", "#schedaTolta{ position:fixed;", "#schedaTolta{ position:static;"],
  /* 8, SOLO con `--difetto=8`: il visore che disegna anche a scheda persa. Fuori dal gruppo di tutti perché senza di lei
     il caso del telefono qui sopra fa un errore di pagina una volta su due (misurato il 18/12): metterla nel gruppo
     farebbe la controprova intera vera o falsa a seconda del caso. */
  ["apps/genesi/nuvola-poc.html", "if (_gl.isContextLost()) return; ", ""],
];
/* `--difetto=4`: il solo quarto (la frase rimessa nella riga degli errori), che con gli ascolti spenti non si eserciterebbe */
const SOLO = ((process.argv.find((a) => a.startsWith("--difetto=")) || "").split("=")[1] || "").split(",").map(Number).filter(Boolean);
const DIFETTI = SOLO.length ? SOLO.map((k) => TUTTI[k - 1]) : TUTTI.slice(0, 7);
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
const SEGNO = join(R, "__genesi-scheda-tolta-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-scheda-tolta-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium",
  args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--no-proxy-server"] });
let ok = 0, ko = 0; const nonMisurati = [], cadute = [];
const dice = (c, t, x) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; cadute.push({ t, x: String(x ?? "") }); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 300))}` : ""}`); }
};
/* quanto di un riquadro è (quasi) bianco: lo scatto si legge in una pagina a parte, pixel per pixel */
const lettore = await b.newPage();
const quantoBianco = async (pg, clip) => {
  const png = await pg.screenshot({ clip });
  return lettore.evaluate(async (u) => {
    const im = new Image(); im.src = u; await im.decode();
    const c = document.createElement("canvas"); c.width = im.width; c.height = im.height;
    const x = c.getContext("2d"); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data;
    let b = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 245 && d[i + 1] > 245 && d[i + 2] > 245) b++;
    return b / (d.length / 4);
  }, "data:image/png;base64," + png.toString("base64"));
};
/* toglie o restituisce la scheda grafica alla tela più grande della pagina */
const scheda = (pg, cosa) => pg.evaluate((cosa) => {
  const c = [...document.querySelectorAll("canvas")].sort((a, b) => b.width * b.height - a.width * a.height)[0];
  const g = c.getContext("webgl2") || c.getContext("webgl"); window.__lc = window.__lc || g.getExtension("WEBGL_lose_context");
  window.__lc[cosa]();
}, cosa);
const siVede = (pg, sel) => pg.evaluate((sel) => {
  const e = document.querySelector(sel); if (!e) return "non c'è";
  const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || getComputedStyle(e).visibility === "hidden" || getComputedStyle(e).opacity === "0") return "non visibile";
  /* chi si dipinge SOPRA al centro della frase: si chiede all'hit-test, con l'elemento reso toccabile per un attimo */
  const pe = e.style.pointerEvents; e.style.pointerEvents = "auto";
  const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  e.style.pointerEvents = pe;
  return t && (t === e || e.contains(t)) ? "sì" : "coperta da " + (t ? t.tagName + "#" + t.id + "." + String(t.className).split(" ")[0] : "niente");
}, sel);

console.log(`\n════════ Genesi: quando il telefono toglie la scheda grafica, lo si dice${CONTROPROVA ? " · controprova" : ""} ════════`);
const errori = [];
const pg = await b.newPage({ viewport: { width: 1100, height: 750 } });
pg.on("pageerror", (e) => errori.push("genesi: " + e.message));
await pg.addInitScript(() => { try { localStorage.setItem("genesiDisclaimerV1", "1"); } catch (e) {} });
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
const fine = Date.now() + 30000;
while (await pg.evaluate(() => !!document.getElementById("splash")) && Date.now() < fine) await pg.waitForTimeout(300);
await pg.click('#bottomnav button[data-scr="sim"]'); await pg.waitForTimeout(3000);
/* il riquadro della scena da leggere: il fronte, in mezzo allo schermo, lontano dai pannelli */
const SCENA = { x: 380, y: 300, width: 400, height: 120 };
const prima = await quantoBianco(pg, SCENA);
/* la volata parte, e la scheda si toglie a metà: deve fermarsi, non correre invisibile fino in fondo */
await pg.evaluate(() => { if (document.getElementById("play").textContent !== "❚❚") document.getElementById("play").click(); });
await pg.waitForTimeout(150);
await scheda(pg, "loseContext"); await pg.waitForTimeout(1200);
const statoPerso = await pg.evaluate(() => ({ play: document.getElementById("play").textContent, st: document.getElementById("tstate").textContent, t: Math.round(window.__genesi.simT) }));
const durante = await quantoBianco(pg, SCENA);
const testoPerso = await pg.evaluate(() => document.getElementById("toast").textContent);
const vistoPerso = await siVede(pg, "#toast");
console.log(`  [misura] riquadro della scena bianco: ${(prima * 100).toFixed(0)}% prima, ${(durante * 100).toFixed(0)}% con la scheda tolta`);
if (!(prima < 0.2 && durante > 0.8)) nonMisurati.push(`la perdita della scheda non ha svuotato la scena (bianco ${(prima * 100).toFixed(0)}% → ${(durante * 100).toFixed(0)}%): non c'è niente da misurare`);
else {
  dice(/scheda grafica/.test(testoPerso) && /ricarica la pagina/.test(testoPerso), `⛔ tolta la scheda, Genesi lo dice («${testoPerso.slice(0, 70)}…»)`, testoPerso);
  dice(vistoPerso === "sì", `e l'avviso si vede: nessun elemento gli si dipinge sopra (${vistoPerso})`, vistoPerso);
  dice(statoPerso.play === "▶" && statoPerso.st === "scena ferma", `⛔ e la volata partita si ferma, con la barra del tempo che dice «${statoPerso.st}» finché manca la scheda (fermata a ${statoPerso.t} ms)`, JSON.stringify(statoPerso));
  await pg.waitForTimeout(3000);
  const ancora = await pg.evaluate(() => ({ st: document.getElementById("tstate").textContent, t: Math.round(window.__genesi.simT) }));
  dice(ancora.st === "scena ferma" && ancora.t === statoPerso.t, `e tre secondi dopo (l'avviso può essere sparito) la barra lo dice ancora, e la volata non è andata avanti (${ancora.t} ms)`, JSON.stringify(ancora));
  await scheda(pg, "restoreContext"); await pg.waitForTimeout(2500);
  const dopo = await quantoBianco(pg, SCENA);
  const statoTornato = await pg.evaluate(() => document.getElementById("tstate").textContent);
  if (statoTornato === "scena ferma") { ko++; console.log(`  KO  restituita la scheda, la barra del tempo dice ancora «scena ferma»`); } else { ok++; console.log(`  ok  restituita la scheda, la barra del tempo torna a dire «${statoTornato}»`); }
  const testoTornato = await pg.evaluate(() => document.getElementById("toast").textContent);
  console.log(`  [misura] restituita: bianco ${(dopo * 100).toFixed(0)}%`);
  dice(/ripartita/.test(testoTornato), `⛔ restituita, dice che è ripartita («${testoTornato}»)`, testoTornato);
  dice(dopo < 0.2, `e la scena è di nuovo disegnata: il riquadro bianco è ${(dopo * 100).toFixed(0)}% (prima ${(prima * 100).toFixed(0)}%)`, dopo);
  await pg.evaluate(() => window.__genesi.rebuild()); await pg.waitForTimeout(1500);
  const ricostruita = await quantoBianco(pg, SCENA);
  dice(ricostruita < 0.2, `e una ricostruzione dopo il ritorno disegna ancora (${(ricostruita * 100).toFixed(0)}% bianco)`, ricostruita);
}

const v = await b.newPage({ viewport: { width: 1100, height: 750 } });
v.on("pageerror", (e) => errori.push("visore: " + e.message));
await v.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "load" }); await v.waitForTimeout(1200);
const F = join(tmpdir(), `genesi-scheda-tolta-${process.pid}.xyz`);
writeFileSync(F, Array.from({ length: 400 }, (_, i) => `${(i % 20) * 0.5} ${Math.floor(i / 20) * 0.5} ${(i % 7) * 0.3}`).join("\n"));
await v.setInputFiles("#file", F);
const aperta = await v.waitForFunction(() => /Elementi/.test(document.getElementById("info").innerText), null, { timeout: 20000 }).then(() => true, () => false);
try { unlinkSync(F); } catch (e) {}
if (!aperta) nonMisurati.push("il visore non ha aperto la nuvola di prova in 20 s");
else {
  await scheda(v, "loseContext"); await v.waitForTimeout(800);
  const riga = () => v.evaluate(() => { const e = document.getElementById("schedaTolta"); return e && !e.hidden ? e.textContent : ""; });
  const err1 = await riga();
  const vista = await siVede(v, "#schedaTolta");
  dice(/scheda grafica/.test(err1) && vista === "sì", `⛔ nel visore, tolta la scheda, una riga lo dice e si vede (${vista})`, err1);
  /* un file aperto MENTRE la scheda manca: il caricamento svuota la riga degli errori, e la frase stava lì (misurato) */
  const F2 = join(tmpdir(), `genesi-scheda-tolta-${process.pid}-bis.xyz`);
  writeFileSync(F2, Array.from({ length: 300 }, (_, i) => `${(i % 15) * 0.5} ${Math.floor(i / 15) * 0.5} ${(i % 5) * 0.3}`).join("\n"));
  await v.setInputFiles("#file", F2);
  await v.waitForFunction(() => /Elementi\s*300\b/.test(document.getElementById("info").innerText), null, { timeout: 20000 }).catch(() => {});
  try { unlinkSync(F2); } catch (e) {}
  const err15 = await riga();
  dice(/scheda grafica/.test(err15), `⛔ e un file aperto mentre la scheda manca non cancella la frase (la vista è ancora bianca)`, err15 || "frase sparita");
  await scheda(v, "restoreContext"); await v.waitForTimeout(1500);
  const err2 = await riga();
  const vuoto = await quantoBianco(v, { x: 500, y: 250, width: 400, height: 250 });
  dice(err2 === "", `e restituita, la frase se ne va`, err2);
  dice(vuoto < 0.5, `e la nuvola aperta durante la perdita è disegnata (riquadro bianco ${(vuoto * 100).toFixed(0)}%)`, vuoto);
}
/* la stessa frase a larghezza di telefono, col pannello scorso sul riquadro del file (dove lo porta il caricamento) */
const tel = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
tel.on("pageerror", (e) => errori.push("visore al telefono: " + e.message));
await tel.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "load" }); await tel.waitForTimeout(1200);
const F3 = join(tmpdir(), `genesi-scheda-tolta-${process.pid}-tel.xyz`);
writeFileSync(F3, Array.from({ length: 400 }, (_, i) => `${(i % 20) * 0.5} ${Math.floor(i / 20) * 0.5} ${(i % 7) * 0.3}`).join("\n"));
await tel.setInputFiles("#file", F3);
const telAperta = await tel.waitForFunction(() => /Elementi/.test(document.getElementById("info").innerText), null, { timeout: 20000 }).then(() => true, () => false);
try { unlinkSync(F3); } catch (e) {}
if (!telAperta) nonMisurati.push("al telefono il visore non ha aperto la nuvola di prova in 20 s");
else {
  await scheda(tel, "loseContext"); await tel.waitForTimeout(800);
  const dove = await tel.evaluate(() => { const e = document.getElementById("schedaTolta"); const r = e.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), alta: innerHeight }; });
  const vistaTel = await siVede(tel, "#schedaTolta");
  dice(vistaTel === "sì" && dove.top >= 0 && dove.bottom <= dove.alta, `⛔ al telefono (390 px) la frase sta dentro lo schermo e si vede (${dove.top}–${dove.bottom} px su ${dove.alta}: ${vistaTel})`, JSON.stringify(dove) + " " + vistaTel);
}
/* ⛔ 18/12 — LA FINESTRA FRA LA SCHEDA PERSA E IL SUO ANNUNCIO. Il telefono toglie la scheda subito, l'evento che lo
   dice arriva un compito dopo: un disegno caduto lì compila i materiali nuovi su una scheda che non c'è, e three legge
   il registro con .trim() su null. Il giro 41 l'ha preso una volta sola, dal caso qui sopra; misurato a parte, una
   volta su due. Qui la finestra si TIENE APERTA (l'annuncio fermato prima di tutti) e si apre un file nuovo: senza la
   guardia del visore sono centinaia di errori, uno a ogni fotogramma; con la guardia, zero. */
const fin = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const erroriFin = [];
fin.on("pageerror", (e) => erroriFin.push(e.message));
await fin.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "load" }); await fin.waitForTimeout(800);
const F4 = join(tmpdir(), `genesi-scheda-tolta-${process.pid}-fin1.xyz`), F5 = join(tmpdir(), `genesi-scheda-tolta-${process.pid}-fin2.xyz`);
writeFileSync(F4, Array.from({ length: 400 }, (_, i) => `${(i % 20) * 0.5} ${Math.floor(i / 20) * 0.5} ${(i % 7) * 0.3}`).join("\n"));
writeFileSync(F5, Array.from({ length: 300 }, (_, i) => `${(i % 15) * 0.4} ${Math.floor(i / 15) * 0.4} ${(i % 5) * 0.2}`).join("\n"));
await fin.setInputFiles("#file", F4);
const finAperta = await fin.waitForFunction(() => /Elementi/.test(document.getElementById("info").innerText), null, { timeout: 20000 }).then(() => true, () => false);
if (!finAperta) nonMisurati.push("nella finestra fra scheda persa e annuncio il visore non ha aperto la prima nuvola in 20 s");
else {
  await fin.waitForTimeout(500);
  await fin.evaluate(() => { addEventListener("webglcontextlost", (e) => e.stopImmediatePropagation(), true); });
  await scheda(fin, "loseContext");
  await fin.setInputFiles("#file", F5);
  const secondaAperta = await fin.waitForFunction(() => /\b300\b/.test(document.getElementById("info").innerText.replace(/\./g, "")), null, { timeout: 20000 }).then(() => true, () => false);
  if (!secondaAperta) nonMisurati.push("nella finestra fra scheda persa e annuncio il visore non ha aperto la seconda nuvola in 20 s");
  else {
    await fin.waitForTimeout(1500);
    dice(erroriFin.length === 0, `⛔ con la scheda persa e l'annuncio non ancora arrivato, aprire un file non fa errori di pagina (${erroriFin.length})`, erroriFin.slice(0, 2).join(" · "));
  }
}
for (const f of [F4, F5]) { try { unlinkSync(f); } catch (e) {} }
dice(errori.length === 0, "nessun errore di pagina", errori.join(" · "));
await b.close(); srv.close();

const ATTESE = 15;
console.log(`\nRisultato scheda grafica tolta in Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* col solo 8 cade la sola riga della finestra (centinaia di errori). Cadono (tutti i difetti): l'avviso alla perdita, la sua visibilità (non c'è), la volata fermata, la barra che lo
     dice ancora, l'avviso al ritorno, la riga del visore, la frase che resta col file aperto. Col solo 4: le ultime due (la riga sua è vuota, e la frase sparisce col file). Restano verdi
     — ed è giusto — la scena ridisegnata e la ricostruzione: le fa three.js, non l'avviso. La frase del visore che «se ne
     va» passa anche lei: non è mai arrivata. */
  /* ⛔ 18/12 (giro 42): col solo 8 le righe cadute erano 1 o 2 a seconda del caso. Senza la guardia anche il caso del
     telefono, più su, fa errori di pagina una volta su due — è lo STESSO difetto, visto da un ordine di eventi che capita
     di rado. Quindi col solo 8 non si conta: si pretende che cada la riga della finestra, e che l'unica altra riga
     ammessa sia quella degli errori di pagina, con errori del solo visore al telefono. */
  const attesi = SOLO.length ? (SOLO.includes(4) ? 3 : 1) : 8;
  const soloOtto = SOLO.length === 1 && SOLO[0] === 8;
  const finestraCaduta = cadute.some((c) => c.t.includes("l'annuncio non ancora arrivato"));
  const altre = cadute.filter((c) => !c.t.includes("l'annuncio non ancora arrivato"));
  const altreAmmesse = altre.every((c) => c.t === "nessun errore di pagina" && c.x.split(" · ").every((e) => e.startsWith("visore al telefono: ")));
  const contoGiusto = soloOtto ? (finestraCaduta && altre.length <= 1 && altreAmmesse) : ko === attesi;
  if (soloOtto) console.log(`col solo 8: la riga della finestra ${finestraCaduta ? "è caduta" : "NON è caduta"}; altre righe cadute ${altre.length} (ammessa solo quella degli errori del telefono: ${altreAmmesse ? "sì" : "no"})`);
  const buona = colpiti.size === DIFETTI.length && contoGiusto && ok + ko === ATTESE;
  console.log(buona ? `CONTROPROVA: coi difetti rimessi cadono le ${ko} righe attese ✔` : `✗ CONTROPROVA FALLITA: attesi ${soloOtto ? "la riga della finestra (più, al massimo, quella degli errori del telefono)" : attesi} KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
