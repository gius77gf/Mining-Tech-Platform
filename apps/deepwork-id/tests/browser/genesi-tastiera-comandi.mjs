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
   E DAL 16/12 (stesso giro di domande, per chi usa un lettore di schermo): le immagini grandi di Home, 2D e 3D — la
   pianta, la scena, la curva granulometrica — hanno un nome, e il marchio, che sta accanto al titolo, gli è nascosto.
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
  ["apps/genesi/nuvola-poc.html", '<button type="button" class="btn" id="carica">Carica 3D</button><input type="file" id="file" accept=".ply,.xyz,.xyzrgb,.xyzn,.txt,.csv,.pts,.asc,.las,.laz,.obj,.glb,.gltf" style="display:none">',
    '<label class="btn" id="carica">Carica 3D<input type="file" id="file" accept=".ply,.xyz,.xyzrgb,.xyzn,.txt,.csv,.pts,.asc,.las,.laz,.obj,.glb,.gltf" style="display:none"></label>'],
  ["apps/genesi/genesi.html", '<div class="card" data-go="design" role="button" tabindex="0">', '<div class="card" data-go="design">'],
  ["apps/genesi/genesi.html", '<div class="card sim" data-go="sim" role="button" tabindex="0">', '<div class="card sim" data-go="sim">'],
  /* le righe della scheda del Progetto 2D che si aprivano solo col clic */
  ["apps/genesi/genesi.html", `+'" role="button" tabindex="0" aria-expanded="'+(SVOPEN.has(r.lab)?'true':'false')+'">`, `+'">`],
  /* il numero del foro nella tabella senza un nome: premuto da tastiera, la tabella si ridisegna e il fuoco si perde */
  ["apps/genesi/genesi.html", `class="ft-num" id="ft-num-'+r.i+'" data-sel=`, `class="ft-num" data-sel=`],
  ["apps/genesi/genesi.html", `'<button type="button" id="ft-ord-'+c+'" data-ord="'`, `'<button type="button" data-ord="'`],
  /* la tela della foto nella «Misura dalla foto» senza un nome */
  ["apps/genesi/genesi.html", `<canvas id="fotoCan" role="img" aria-label="Foto del cumulo con la scala e i blocchi tracciati: il risultato, in parole, è scritto qui sotto." style=`, `<canvas id="fotoCan" style=`],
  /* le sezioni a fisarmonica che dicono «aperta/chiusa» solo con la freccia */
  ["apps/genesi/genesi.html", "dici(); b.addEventListener('click', ()=>{ b.parentElement.classList.toggle('closed'); dici(); }); });", "b.addEventListener('click', ()=>{ b.parentElement.classList.toggle('closed'); }); });"],
  /* la vista del visore senza un nome */
  ["apps/genesi/nuvola-poc.html", `<canvas id="c" role="img" aria-label="Vista 3D della nuvola o della mesh caricata, col riquadro del ritaglio: i numeri sono nel pannello.">`, `<canvas id="c">`],
  /* la pianta 2D senza un nome per chi usa un lettore di schermo */
  ["apps/genesi/genesi.html", `<canvas id="d2-canvas" width="960" height="600" role="img" aria-label="Pianta della volata: i fori e la sequenza di sparo. Gli stessi dati, in parole, sono nella tabella dei fori.">`, `<canvas id="d2-canvas" width="960" height="600">`],
  /* i tasti della scena che ascoltavano su ogni schermo, e Spazio che non premeva il bottone col fuoco */
  ["apps/genesi/genesi.html", `  if(!document.body.classList.contains('scr-sim')) return;\n  if(e.code==='Space' && e.target.closest && e.target.closest('button,a[href],[role="button"],summary')) return;\n`, ""],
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
/* la seconda domanda, che prende anche i gestori messi con addEventListener: chi mostra la MANINA del mouse (e non la
   eredita dal genitore) deve stare dentro un comando raggiungibile col Tab */
const conManina = (sel) => {
  const R = sel ? document.querySelector(sel) : document.body; let guardati = 0; const fuori = [];
  for (const e of R.querySelectorAll("*")) {
    const rc = e.getBoundingClientRect(); if (rc.width < 2 || rc.height < 2) continue;
    const c = getComputedStyle(e); if (c.visibility === "hidden" || c.cursor !== "pointer") continue;
    if (e.parentElement && getComputedStyle(e.parentElement).cursor === "pointer") continue;
    guardati++;
    let a = e, dentro = false;
    while (a && a !== document.body) { if (a.matches("a[href],button,input,select,textarea,summary,label") || (a.tabIndex >= 0 && a.hasAttribute("tabindex"))) { dentro = true; break; } a = a.parentElement; }
    if (e.querySelector("input,button,select")) dentro = true;
    if (!dentro) fuori.push(`${e.tagName}${e.id ? "#" + e.id : ""}.${String(e.className).split(" ")[0]} «${(e.innerText || "").trim().replace(/\s+/g, " ").slice(0, 28)}»`);
  }
  return { guardati, fuori };
};
/* ⚠️ DICHIARATO: la barra del tempo del 3D si trascina col mouse e non si raggiunge col Tab — da tastiera la governano
   ← e → (un ritardo fra fori per volta) e R, provati da `genesi-tasti-3d`. */
const DICHIARATI = ["DIV#track."];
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

if (pronta) {
  /* 1. la manina, schermo per schermo */
  for (const s of ["home", "design", "sim"]) {
    await pg.click(`#bottomnav button[data-scr="${s}"]`).catch(() => {}); await pg.waitForTimeout(800);
    const r = await pg.evaluate(conManina, null);
    const veri = r.fuori.filter((x) => !DICHIARATI.some((d) => x.startsWith(d)));
    dice(veri.length === 0 && r.guardati > 0, `Genesi · ${s}: ${r.guardati} elementi con la manina del mouse, nessuno fuori dal Tab${r.fuori.length > veri.length ? ` (dichiarata: la barra del tempo, governata da ← →)` : ""}`, veri.join(" · ") || "zero elementi guardati");
  }
  /* 1b. le immagini (grafici, tele, il marchio): ognuna ha un nome per chi usa un lettore di schermo, o gli è nascosta */
  const senzaNome = [];
  let immagini = 0;
  for (const s of ["home", "design", "sim"]) {
    await pg.click(`#bottomnav button[data-scr="${s}"]`).catch(() => {}); await pg.waitForTimeout(900);
    const r = await pg.evaluate(() => { const o = []; let n = 0;
      for (const e of document.querySelectorAll("svg, canvas")) { const q = e.getBoundingClientRect(); if (q.width < 60 || q.height < 40 || getComputedStyle(e).visibility === "hidden") continue;
        if (e.parentElement && e.parentElement.closest("svg")) continue; n++;
        let a = e, nascosta = false; while (a) { if (a.getAttribute && a.getAttribute("aria-hidden") === "true") { nascosta = true; break; } a = a.parentElement; }
        const nome = (e.getAttribute("aria-label") || "").trim() || (e.querySelector && e.querySelector(":scope > title") ? e.querySelector(":scope > title").textContent.trim() : "");
        if (!nascosta && !(nome.length >= 10 && e.getAttribute("role") === "img")) o.push(`${e.tagName}${e.id ? "#" + e.id : ""} ${Math.round(q.width)}×${Math.round(q.height)}`); }
      return { n, o }; });
    immagini += r.n; for (const x of r.o) senzaNome.push(s + ": " + x);
  }
  dice(immagini >= 4 && senzaNome.length === 0, `le ${immagini} immagini di Home, 2D e 3D (grafici, tele, marchio) hanno un nome per chi usa un lettore di schermo, o gli sono nascoste`, senzaNome.join(" · ") || `immagini guardate: ${immagini}`);
  /* 1c. le sezioni a fisarmonica del Progetto 2D dicono se sono aperte, e lo cambiano con Invio; la barra ha un nome */
  await pg.click('#bottomnav button[data-scr="design"]'); await pg.waitForTimeout(700);
  const fis = await pg.evaluate(() => [...document.querySelectorAll(".dc-sec-h")].filter((b) => b.offsetParent).map((b) => ({ t: b.textContent.trim().slice(0, 18), aria: b.getAttribute("aria-expanded"), aperta: !b.parentElement.classList.contains("closed") })));
  const storte = fis.filter((x) => x.aria !== String(x.aperta));
  const chiusa = await pg.evaluate(() => { const b = [...document.querySelectorAll(".dc-sec-h")].find((x) => x.offsetParent && x.parentElement.classList.contains("closed")); if (!b) return null; b.focus(); return b.textContent.trim().slice(0, 18); });
  if (chiusa) { await pg.keyboard.press("Enter"); await pg.waitForTimeout(200); }
  const dopoInvio = await pg.evaluate(() => { const b = document.activeElement; return b && b.classList.contains("dc-sec-h") ? { aria: b.getAttribute("aria-expanded"), aperta: !b.parentElement.classList.contains("closed") } : null; });
  if (chiusa) { await pg.keyboard.press("Enter"); await pg.waitForTimeout(200); }
  const nav = await pg.evaluate(() => document.getElementById("bottomnav").getAttribute("aria-label"));
  dice(fis.length >= 6 && storte.length === 0 && dopoInvio && dopoInvio.aria === "true" && dopoInvio.aperta && !!nav,
    `⛔ le ${fis.length} sezioni a fisarmonica del Progetto 2D dicono se sono aperte (aria-expanded), Invio su «${chiusa}» la apre e lo dice; la barra in basso si chiama «${nav}»`, JSON.stringify({ storte, dopoInvio, nav }));
  /* 2. le righe della scheda del Progetto 2D */
  await pg.click('#bottomnav button[data-scr="design"]'); await pg.waitForTimeout(800);
  const nRighe = await pg.evaluate(() => document.querySelectorAll("#d2-scheda .sv-row").length);
  const viste = new Set();
  for (let i = 0; i < 260 && viste.size < nRighe; i++) { await pg.keyboard.press("Tab"); const l = await pg.evaluate(() => document.activeElement && document.activeElement.classList.contains("sv-row") ? document.activeElement.dataset.lab : null); if (l) viste.add(l); }
  dice(nRighe > 0 && viste.size === nRighe, `⛔ le ${nRighe} righe della scheda del Progetto 2D si raggiungono tutte col Tab (${viste.size})`, `${viste.size} su ${nRighe}`);
  await pg.focus("#d2-scheda .sv-row").catch(() => {});
  const riga = () => pg.evaluate(() => { const r = document.querySelector("#d2-scheda .sv-row"); return { fuoco: document.activeElement === r, aperta: r.classList.contains("open"), aria: r.getAttribute("aria-expanded"), why: getComputedStyle(r.querySelector(".sv-why")).display }; });
  const r0 = await riga(); await pg.keyboard.press("Enter"); await pg.waitForTimeout(200);
  const r1 = await riga(); await pg.keyboard.press(" "); await pg.waitForTimeout(200);
  const r2 = await riga();
  dice(r0.fuoco && !r0.aperta && r1.aperta && r1.aria === "true" && r1.why === "block" && !r2.aperta && r2.aria === "false",
    `⛔ Invio apre la spiegazione di una riga (e lo dice: aria-expanded), Spazio la richiude`, JSON.stringify([r0, r1, r2]));
  /* 3. Spazio: nel Progetto 2D non fa partire la volata nascosta; nel 3D, sul bottone di una camera, preme la camera */
  const play = () => pg.evaluate(() => document.getElementById("play").textContent);
  const fermo = await play();
  const bott = await pg.evaluate(() => { const b = [...document.querySelectorAll("#scr-design button")].find((x) => x.offsetParent && x.id === "d2-mat"); return b ? b.id : null; });
  if (bott) { await pg.focus("#" + bott); await pg.keyboard.press(" "); await pg.waitForTimeout(400); }
  const dopo2D = await play();
  await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
  dice(bott && fermo === "▶" && dopo2D === "▶", `⛔ nel Progetto 2D Spazio su un bottone non fa partire la volata nascosta (${fermo} → ${dopo2D})`, `bottone: ${bott}`);
  await pg.click('#bottomnav button[data-scr="sim"]'); await pg.waitForTimeout(900);
  await pg.evaluate(() => { if (document.getElementById("play").textContent !== "▶") document.getElementById("play").click(); });
  const camere = () => pg.evaluate(() => [...document.querySelectorAll("[data-cam]")].findIndex((x) => x.classList.contains("on")));
  await pg.evaluate(() => document.querySelector('[data-cam="0"]').click()); await pg.waitForTimeout(300);
  await pg.focus('[data-cam="2"]'); const c0 = await camere(); await pg.keyboard.press(" "); await pg.waitForTimeout(500);
  const c1 = await camere(), p1 = await play();
  dice(c0 === 0 && c1 === 2 && p1 === "▶", `⛔ nel 3D Spazio sul bottone «camera 3» preme la camera e non avvia la volata (camera ${c0 + 1} → ${c1 + 1}, «${p1}»)`, JSON.stringify({ c0, c1, p1 }));
  /* 4. le finestre */
  await pg.click('#bottomnav button[data-scr="design"]'); await pg.waitForTimeout(800);
  const esiti = [];
  for (const [apri, m] of [["cmpShow", "cmpModal"], ["riconOpen", "riconModal"], ["sigOpen", "sigModal"], ["fotoOpen", "fotoModal"], ["sitoOpen", "sitoModal"], ["sentOpen", "sentModal"]]) {
    const aperta = await pg.evaluate(([a, mm]) => { const e = document.getElementById(a); if (!e) return false; e.click(); return getComputedStyle(document.getElementById(mm)).display !== "none"; }, [apri, m]);
    await pg.waitForTimeout(600);
    const r = aperta ? await pg.evaluate(conManina, "#" + m) : { guardati: 0, fuori: ["non aperta"] };
    /* e le immagini dentro la finestra (la tela della foto): un nome, o nascoste ai lettori */
    if (aperta) for (const x of await pg.evaluate((mm) => [...document.getElementById(mm).querySelectorAll("svg, canvas, img")].filter((e) => { const q = e.getBoundingClientRect(); return q.width >= 60 && q.height >= 40 && !(e.parentElement && e.parentElement.closest("svg")) && !e.closest('[aria-hidden="true"]') && !(e.getAttribute("aria-label") || e.getAttribute("alt") || "").trim(); }).map((e) => "immagine senza nome " + e.tagName + "#" + e.id), m)) r.fuori.push(x);
    esiti.push(`${m} ${r.guardati}${r.fuori.length ? " ✗ " + r.fuori.join(", ") : ""}`);
    await pg.keyboard.press("Escape"); await pg.waitForTimeout(300);
    await pg.evaluate((mm) => { document.getElementById(mm).style.display = "none"; }, m);
  }
  dice(esiti.every((x) => !x.includes("✗") && !/ 0$/.test(x)), `le sei finestre del Progetto 2D: nessun elemento con la manina fuori dal Tab, nessuna immagine senza nome (${esiti.join(" · ")})`, esiti.join(" · "));
  /* 5. la tabella dei fori: da tastiera si sceglie un foro (Invio sul suo numero) e se ne aggiungono altri (Maiusc+Invio),
     e il fuoco resta sul numero premuto — la tabella si ridisegna, e prima il fuoco finiva sul corpo della pagina */
  const tabella = await pg.evaluate(() => { const b = [...document.querySelectorAll("button,summary")].find((x) => /tabella dei fori/i.test(x.textContent) && x.offsetParent); if (!b) return false; if (document.getElementById("ft-sec").classList.contains("closed")) b.click(); return true; });
  await pg.waitForTimeout(600);
  const numeri = await pg.evaluate(() => [...document.querySelectorAll(".ft-r")].filter((x) => x.offsetParent).length);
  if (!tabella || numeri < 10) nonMisurati.push(`la tabella dei fori non si è aperta (righe visibili: ${numeri})`);
  else {
    const premi = async (k, tasto) => {
      await pg.evaluate((k) => [...document.querySelectorAll(".ft-r")].filter((x) => x.offsetParent)[k].querySelector(".ft-num").focus(), k);
      await pg.keyboard.press(tasto); await pg.waitForTimeout(500);
      return pg.evaluate(() => ({ sel: window.__genesi.D2.sel, multi: window.__genesi.D2.selMulti.length, fuoco: document.activeElement.classList.contains("ft-num") ? document.activeElement.textContent.trim().match(/^\d+/)[0] : (document.activeElement.id || document.activeElement.tagName) }));
    };
    const a1 = await premi(3, "Enter"), n3 = await pg.evaluate(() => [...document.querySelectorAll(".ft-r")].filter((x) => x.offsetParent)[3].querySelector(".ft-num").textContent.trim().match(/^\d+/)[0]);
    const a2 = await premi(7, "Shift+Enter");
    dice(a1.sel >= 0 && a1.fuoco === n3 && a2.multi === 1 && /^\d+$/.test(a2.fuoco),
      `⛔ nella tabella dei fori Invio sul numero sceglie il foro (e il fuoco resta lì: ${a1.fuoco}), Maiusc+Invio lo aggiunge ai scelti (${a2.multi})`, JSON.stringify([a1, a2]));
    await pg.evaluate(() => document.querySelector("[data-ord]").focus());
    await pg.keyboard.press("Enter"); await pg.waitForTimeout(500);
    const ord = await pg.evaluate(() => document.activeElement.dataset ? document.activeElement.dataset.ord || document.activeElement.tagName : "?");
    dice(ord === "n", `e Invio sull'intestazione che ordina lascia il fuoco sull'intestazione (${ord})`, ord);
  }
}

const v = await b.newPage({ viewport: { width: 1280, height: 900 } });
v.on("pageerror", (e) => errori.push("visore: " + e.message));
/* ⚠️ l'ascolto della scelta del file si accende SUBITO: accendendolo solo al momento di premere Invio, il browser
   poteva aprire la scelta prima che Playwright la intercettasse — una volta su quattro, misurato, con la macchina carica */
const scelte = []; v.on("filechooser", (fc) => scelte.push(fc));
await v.goto(`http://127.0.0.1:${PORTA}/apps/genesi/nuvola-poc.html`, { waitUntil: "load" }); await v.waitForTimeout(1200);
/* ⚠️ LA PRECONDIZIONE: il programma del visore è un modulo che importa three.js, e con la macchina carica (un giro che
   gira accanto) non è ancora partito dopo 1,2 s — allora «Carica 3D» non ha il suo gestore e Invio non apre niente.
   Misurato: una volta su tre. Si aspetta il gestore (sul bottone vero o, nella controprova, sul campo); se non arriva,
   NON MISURATO invece di un'accusa. */
const visorePronto = await v.waitForFunction(() => { const c = document.getElementById("carica"), f = document.getElementById("file");
  return (c && typeof c.onclick === "function") || (c && c.tagName === "LABEL" && f && !!document.getElementById("info")); }, null, { timeout: 20000 }).then(() => true, () => false);
if (!visorePronto) nonMisurati.push("il programma del visore non è partito in 20 s: «Carica 3D» senza gestore");
const vuoto = await v.evaluate(fuoriDalTab);
const telaVisore = await v.evaluate(() => { const c = document.getElementById("c"); return c && c.getAttribute("role") === "img" && (c.getAttribute("aria-label") || "").length >= 10 ? c.getAttribute("aria-label").slice(0, 40) : null; });
dice(!!telaVisore, `e la vista 3D del visore ha un nome per chi usa un lettore di schermo («${telaVisore}…»)`, telaVisore);
dice(vuoto.fuori.length === 0 && vuoto.guardati > 0, `visore vuoto: ${vuoto.guardati} comandi cliccabili visibili, nessuno fuori dal Tab`, vuoto.fuori.join(" · ") || "zero comandi guardati");
let suCarica = false;
for (let i = 0; i < 6 && !suCarica; i++) { await v.keyboard.press("Tab"); suCarica = await v.evaluate(() => { const e = document.activeElement; return !!e && e !== document.body && e.children.length === 0 && /carica 3d/i.test(e.textContent || ""); }); }
let scelta = false;
if (suCarica) { const prima = scelte.length; await v.keyboard.press("Enter"); for (let i = 0; i < 50 && !scelta; i++) { scelta = scelte.length > prima; if (!scelta) await v.waitForTimeout(100); } }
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

const ATTESE = 22;
console.log(`\nRisultato tastiera sui comandi di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese`);
if (nonMisurati.length) { console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): un soggetto non misurato NON è un soggetto a posto.`); for (const x of nonMisurati) console.log("   · " + x); process.exit(2); }
if (CONTROPROVA) {
  console.log(`i ${DIFETTI.length} difetti sono stati rimessi davvero → ${colpiti.size}/${DIFETTI.length}`);
  /* cadono: lo schermo Home (le schede fuori dal Tab), le due schede da tastiera, il visore vuoto, il Tab su «Carica 3D», il visore carico; e dal
     secondo giro la manina su Home e 2D, le righe (raggiunte e aperte), Spazio nel 2D e sulla camera */
  const buona = colpiti.size === DIFETTI.length && ko >= 15 && ok + ko === ATTESE;
  console.log(buona ? `CONTROPROVA: con le forme vecchie cadono ${ko} righe ✔` : `✗ CONTROPROVA FALLITA: attesi almeno 15 KO su ${ATTESE}, trovati ${ko} su ${ok + ko}`);
  process.exit(buona ? 0 : 1);
}
process.exit(ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
