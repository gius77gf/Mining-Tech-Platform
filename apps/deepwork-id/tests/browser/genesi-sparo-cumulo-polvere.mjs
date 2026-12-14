/* GENESI — LO SPARO NEL 3D: IL CUMULO FINISCE DOVE FINISCE LA ROCCIA, LA POLVERE NON HA BORDI.
     node genesi-sparo-cumulo-polvere.mjs [--porta=9019]
     node genesi-sparo-cumulo-polvere.mjs --controprova   (rimette i difetti: DEVE cadere dove dichiara)

   Nato il 29/11 dalla richiesta del fondatore di lavorare sull'estetica delle volate, guardando lo sparo in
   qualità piena e a tempo fermo, da terra e dal drone:
     · dall'alto il cumulo era una LASTRA rettangolare grande quanto la griglia del deposito: le celle dove non era
       caduto niente stavano a quota 0, nello stesso piano del piazzale, e si vedevano a chiazze;
     · il cumulo era a faccette (ombreggiatura piatta su celle da 0,5 m): creste a zigzag, carta stropicciata;
     · ogni sbuffo della nuvola era un pannello: il cumulo e il suolo lo tagliavano di netto, e a fine sparo si
       vedevano tante copie sbiadite del profilo del cumulo.
     · ⏱️ (stessa giornata, seconda parte) i getti di polvere dai colletti erano colonne di puntini identici: il
       simulatore dà a ogni particella una misura sua e ne segna una su otto più scura, e il disegno le ignorava
       (tutte uguali, piene fino all'ultimo istante); la cortina di roccia lungo il fronte erano bolle chiare.
     · ⏱️ (terza parte) il fronte intatto aveva una riga verticale ogni interasse (la trama di ogni blocco scorreva al
       contrario dello spostamento che doveva farla combaciare) e una griglia ogni 8 m su fronte, piazzale e cumulo (la
       trama della roccia non si ripeteva senza cuciture); e a 0 ms, sparo «pronto», il lampo del primo foro era già
       acceso al massimo: un bagliore arancione fra i blocchi; e il banco dietro aveva la testata a strisce verticali.
     · ⏱️ (quarta parte) il cumulo finiva DAVANTI con un muro verticale alto fino a 3 m: il foglio del deposito era
       fisso a 18 m dal fronte e i sassi che atterravano oltre venivano schiacciati sul confine. Qui, a differenza
       delle altre parti, cambia la FORMA del deposito — il volume e le traiettorie no.
     · ⏱️ (quinta parte) il cumulo violava il suo stesso angolo di riposo: tre passate fisse di travaso lasciavano
       il 19 % (Piena), il 22 % (Media) e il 30 % (Base) delle coppie di celle vicine oltre i 37°, fino a 74–79° —
       in qualità Base, sui telefoni, una catena di punte di montagna. Ogni sasso ora versa il suo volume come un
       mucchio a cima tonda che non supera i 37°: stesso volume (3528 m³), stessi punti d'atterraggio, scena
       ricostruita in 112–135 ms in Piena, 34–87 nelle altre (prima 86, 43, 51).
     · ⏱️ (sesta parte) dall'alto il bordo del cumulo era una scala di gradini da mezzo metro, e i mucchietti
       isolati dei sassi lanciati lontano erano quadratini: ogni cella vuota stava a −0,45, quindi il fianco
       cadeva a picco sul confine della cella. Ora la cella vuota accanto al cumulo prosegue il fianco a 37°
       sotto il suolo, e il bordo passa dove il materiale finisce.
     · ⏱️ (settima parte) il 96 % dei sassi (Piena) e il 99 % (Base) finiva sepolto dentro il cumulo: ognuno si
       posava all'altezza del cumulo nell'istante in cui atterrava, e il cumulo gli cresceva sopra. Ora il sasso a
       terra sale col cumulo che gli cresce sotto: la superficie del cumulo è fatta dei suoi sassi.
     · ⏱️ (ottava parte) i sassi erano nuvole di triangoli staccati (60 bordi aperti su 60) e il blocco del banco
       aveva 400 bordi aperti, la riga chiara sullo spigolo nella vista laterale: `jitterGeo` spostava ogni vertice
       per conto suo, e i solidi hanno un vertice per faccia sullo stesso spigolo. Ora si sposta per posizione.
     · ⏱️ (nona parte) la parete nuova era una mimetica a due toni con bordi netti (in Base, senza trama, a tutta
       parete): stava 5 cm davanti al blocco del banco con un rilievo di ±25 cm, e le due superfici si
       attraversavano. Ora si stacca di metà del suo rilievo più quello del blocco, più 2 cm. (Misurato sulla volata
       senza presplit; col presplit il rilievo è ±6 cm e lo stacco segue la stessa formula.)
     · ⏱️ (modalità di sparo) il fronte si gonfiava a LASTRE: ogni pannello traslava in blocco del suo rigonfiamento, e
       fra due fori vicini sparati a 42 ms c'era uno scalino fino a 0,44–0,76 m. Ora lo spostamento è interpolato fra i
       fori vicini della stessa fila: scalino sotto i 6 cm. Inizio, durata e ampiezza del rigonfiamento invariati.
     · ⏱️ (modalità di sparo) nella diagonale i sassi derivavano verso il lato dove lo sparo FINISCE (−1,77 m/s col
       primo foro a destra): il verso veniva da `D2.dir` col segno sbagliato. Ora si ricava dal primo foro (deciso col
       fondatore). Intensità invariata.
     · ⏱️ (decima parte) a 0,9 s i getti dai colletti erano ventiquattro colonne staccate, «pillole» color crema: ogni
       particella cresceva poco con l'età e il batuffolo mediano era largo 2,59 m con i fori a 3,5. Ora cresce fino a
       quattro volte la sua misura (3,71 m a 0,9 s) e i getti vicini si fondono in una fascia coi grumi dei fori.
   Posizioni, tempi e vite della polvere NON sono toccati: cambia come si disegnano.

   ⚠️ Il banco chiede alla SCENA come disegna (`__genesi.scena3d`), non legge i pixel: il 3D in un browser senza
   scheda grafica è lento e approssimato, e un conto sui pixel misurerebbe quello. Gli scatti si guardano a parte.
   ⚠️ LA PRECONDIZIONE: se il 3D non si apre o il cumulo non si forma, lo dichiara e non esce zero.
   ⚠️ FUORI PERIMETRO, DICHIARATO: la forma a spina di pesce del cumulo è il risultato dei punti d'atterraggio,
   non del disegno, e qui non è giudicata; e la pendenza si misura in qualità Piena — le altre due sono state
   misurate a mano il 29/11 (0 e 0 coppie oltre i 37°) e non sono ripetute qui. */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { join, extname } from "node:path";

const R = process.env.DW_RADICE || "/home/user/Mining-Tech-Platform";
const CONTROPROVA = process.argv.includes("--controprova");
const PORTA = Number((process.argv.find((a) => a.startsWith("--porta=")) || "").split("=")[1]) || 9019;
const TIPI = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

/* I DIFETTI DA RIMETTERE: [file, cerca, sostituisci] */
const PAGINA = "apps/genesi/genesi.html";
const DIFETTI = [
  [PAGINA, `pa[(iz*NX+ix)*3+1] = _h>0.02 ? _h : piede(ix, iz); }`, `pa[(iz*NX+ix)*3+1] = _h; }`],
  [PAGINA, `return m>0.02 ? Math.max(-0.45, Math.min(-0.03, m-_md)) : -0.45; };`, `return -0.45; };`],
  [PAGINA, `y = Math.max(c.rest, _hp) + c.scl*0.42;`, `y = c.rest + c.scl*0.42;`],
  /* lo spostamento estratto per ogni vertice, come prima: è esattamente la sequenza vecchia */
  ["apps/genesi/genesi-data.js", `let d = visti.get(k);`, `let d = null;`],
  [PAGINA, `DPT-_staccoParete+maxCz); backWall.rotation.y`, `DPT-0.05+maxCz); backWall.rotation.y`],
  [PAGINA, `jS[i] = j.size*(0.8+3.2*eta);`, `jS[i] = j.size*(0.8+1.8*eta);`],
  /* la colonna stretta di prima: la deriva laterale a ±0,8 m/s */
  [PAGINA, `drift:(rng()-0.5)*6.0,`, `drift:(rng()-0.5)*1.6,`],
  /* il pannello che trasla in blocco del SUO rigonfiamento, come prima */
  [PAGINA, `pa[v+2]=o[v+2]-dLungo(fila, x0+o[v]);`, `pa[v+2]=o[v+2]-dForo[i];`],
  /* la deriva della diagonale col verso di prima: verso il lato dove lo sparo FINISCE */
  [PAGINA, `vx += _versoPartenza*(-vz)*0.18;`, `vx -= _versoPartenza*(-vz)*0.18;`],
  [PAGINA, `const _pileMat = rockMat(shade(lithoTint(),0.82), true);`, `const _pileMat = rockMat(shade(lithoTint(),0.82));`],   // 04/12: riancorata, la riga del materiale è diventata due
  [PAGINA, `    m.onBeforeCompile = sbuffoComePalla;\n`, ``],
  /* ancorata alla sola trasparenza: la misura la decide anche l'iniezione dei «getti che si aprono», e due iniezioni sullo stesso pezzo si riscrivono a vicenda */
  [PAGINA, `jA[i] = Math.min(1, eta*8)*Math.pow(1-eta, 1.2)*_finJ;`, `jA[i] = 1; jS[i] = 1;`],
  /* 03/12 — la parete nuova di prima: grande quanto il fronte e mossa su tutti e tre gli assi (i bordi escono dal blocco) */
  [PAGINA, `const _rientro = 0.6,`, `const _rientro = 0,`],
  [PAGINA, `a[i]=_wXY[i]; a[i+1]=_wXY[i+1];`, ``],
  /* 03/12 — le file sfalsate che non arrivano alle testate, come prima */
  [PAGINA, `_xL = (f.x===_e.min) ?`, `_xL = (false) ?`],
  [PAGINA, `_xR = (f.x===_e.max) ?`, `_xR = (false) ?`],
  /* 03/12 — le bocche dei fori che non ci sono, come prima (il gruppo si costruisce ma non entra nella scena) */
  [PAGINA, `      dynGroup.add(g); m0.userData.bocca = g;`, `      m0.userData.bocca = g;`],
  /* 03/12 — la rete di superficie che non entra nella scena */
  [PAGINA, `          dynGroup.add(pezzi); A.userData.rete = pezzi;`, `          A.userData.rete = pezzi;`],
  /* 03/12 — il fronte senza colature, cappellaccio e piede (la tinta per vertice non si calcola) */
  [PAGINA, `    coloraFronte(pgeo, pos, H);\n`, ``],
  /* 03/12 — la luce frontale che non segue la camera */
  [PAGINA, ` cam.add(headL); cam.add(headL.target); scene.add(cam);`, ``],
  /* 03/12 — la polvere che resta piena fino all'ultimo fotogramma, come prima */
  ["apps/genesi/genesi-data.js", `return s * s * (3 - 2 * s);`, `return 1;`],
  [PAGINA, `    m.onBeforeCompile = polvereAPunti;\n`, ``],
  [PAGINA, `const ix1=(ix+1)%cells, iy1=(iy+1)%cells;`, `const ix1=ix+1, iy1=iy+1;`],
  [PAGINA, `    uvDelMondo(pgeo, pos);\n`, ``],
  /* 04/12 — il cumulo con la trama a strati della parete */
  [PAGINA, `    if(_pileMat.map){ const _txp=rockTextures(false);`, `    if(false){ const _txp=rockTextures(false);`],
  [PAGINA, `const pm = matWorldUV(rockMat(shade(_lt,0.92), true), TEXM, TEXM, 0, 0)`, `const pm = matWorldUV(rockMat(shade(_lt,0.92), true), INTERASSE, f.h, f.x-INTERASSE/2, 0)`],
  [PAGINA, `if(dt>0 && dt<110 && (!bf || f.tDet>bf.tDet)) bf=f;`, `if(dt>=0 && dt<110 && (!bf || f.tDet>bf.tDet)) bf=f;`],
  [PAGINA, `  uvDelMondo(_benchGeo, _benchPos);\n`, ``],
  [PAGINA, `const gx0 = Math.min(-8, Math.floor(_lxMin)-2), gx1 = Math.max(Lm+8, Math.ceil(_lxMax)+2), gz0 = Math.min(-18, Math.floor(_lzMin)-2), gz1 = Math.max(depth+1, Math.ceil(_lzMax)+2);`, `const gx0 = -8, gx1 = Lm+8, gz0 = -18, gz1 = depth+1;`],
  /* il deposito di prima, rimesso PAROLA PER PAROLA (3×3 celle e tre passate di travaso), e il versamento nuovo
     che gira su un elenco vuoto: così la controprova misura il cumulo vecchio, non una variante inventata */
  /* i sassi che cadono da soli: nessuno è isolato, e ognuno versa la sua quota dove atterra (le montagnole) */
  [PAGINA, `const RAGGIO_ISOLATO = 5, VICINI_MIN = 4;`, `const RAGGIO_ISOLATO = 5, VICINI_MIN = 0;`],
  [PAGINA, `  for(const o of order){\n    const c = chunks[o.i];\n    const cadeIn = cidx(c.lx, c.lz), base = versaIn[o.i] >= 0 ? versaIn[o.i] : cadeIn;\n    c.rest = hgt[cadeIn]; c.cella = cadeIn; c.isolato = versaIn[o.i] >= 0;   // si appoggia dove cade; versa in \`base\`\n    const bx = base%NX, bz = (base-bx)/NX;\n`,
    `  for(const o of order){
    const c = chunks[o.i];
    const base = cidx(c.lx, c.lz);
    c.rest = hgt[base]; c.cella = base;                       // si appoggia sulla pila corrente
    // volume distribuito su 3x3 celle
    const add = swellVol/(9*cellArea);
    const bx = base%NX, bz = (base-(base%NX))/NX;
    const touched = new Set();
    for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){
      const ix=bx+dx, iz=bz+dz; if(ix<0||ix>=NX||iz<0||iz>=NZ) continue;
      const id=iz*NX+ix; hgt[id]+=add; touched.add(id);
    }
    // rilassamento sandpile locale (poche passate)
    for(let pass=0;pass<3;pass++){
      for(const id of [...touched]){
        const ix=id%NX, iz=(id-ix)/NX;
        for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
          const jx=ix+dx, jz=iz+dz; if(jx<0||jx>=NX||jz<0||jz>=NZ) continue;
          const jd=jz*NX+jx;
          if(hgt[id]-hgt[jd] > maxDiff){ const m=(hgt[id]-hgt[jd]-maxDiff)/2; hgt[id]-=m; hgt[jd]+=m; touched.add(jd); }
        }
      }
    }
    for(const id of touched) events.push({ t:o.t, idx:id, h:hgt[id] });
  }
  for(const o of []){ const base = 0, bx = 0, bz = 0;
`],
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
const SEGNO = join(R, "__genesi-sparo3d-" + process.pid);
writeFileSync(SEGNO, String(process.pid));
try {
  const eco = await (await fetch(`http://127.0.0.1:${PORTA}/__genesi-sparo3d-${process.pid}`)).text();
  if (eco.trim() !== String(process.pid)) { console.error(`✗ sulla porta ${PORTA} risponde un ALTRO server: misurerei la sua copia.`); process.exit(2); }
} finally { try { unlinkSync(SEGNO); } catch (e) {} }

const { chromium } = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

let ok = 0, ko = 0; const nonMisurati = [], caduti = new Set();
const dice = (c, t, x, segno) => {
  if (c) { ok++; console.log(`  ok  ${t}`); }
  else { ko++; if (segno) caduti.add(segno); console.log(`  KO  ${t}${x !== undefined ? `\n        -> ${JSON.stringify(String(x).slice(0, 420))}` : ""}`); }
};

const D = { B: 3, S: 3.5, diam: 102, prof: 10, kg: 58, kgAuto: false, stem: 2.2, sub: 0.9, esplosivo: "anfo-standard", innesco: "nonel",
  roccia: "calcare", frat: "media", bagnato: false, presplit: false, ucs: 100, eMod: 55, sequenza: "diagonale", ritardo: 42, ritardoFila: 84,
  recNorma: "din-res", recFreq: 25, recDist: 300, perRow: 12, file: 2 };

console.log(`\n════════ Genesi: il cumulo e la polvere dello sparo nel 3D${CONTROPROVA ? " · controprova" : ""} ════════`);

const cx = await b.newContext({ viewport: { width: 1100, height: 760 }, locale: "it-IT" });
const pg = await cx.newPage(); const errori = [], avvisi = []; pg.on("pageerror", (e) => errori.push(e.message)); pg.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") avvisi.push(m.text()); });
await pg.addInitScript((dd) => { localStorage.setItem("genesiDisclaimerV1", "1"); if (!localStorage.getItem("genesiVolate")) localStorage.setItem("genesiVolate", JSON.stringify([{ id: "v1", nome: "Fronte Nord", data: "2026-07-12", sintesi: "24 fori", design: dd }])); }, D);
await pg.route("https://www.gstatic.com/**", (r) => r.abort());
await pg.goto(`http://127.0.0.1:${PORTA}/apps/genesi/genesi.html`, { waitUntil: "domcontentloaded" });
await pg.waitForFunction(() => document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]') && !document.getElementById("splash"), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(500);
await pg.evaluate(() => { const bt = document.querySelector('.hg-item[data-id="v1"] button[data-act="apri"]'); if (bt) bt.click(); });
await pg.waitForFunction(() => document.body.className.includes("scr-design"), null, { timeout: 10000 }).catch(() => {});
await pg.waitForTimeout(2000);
await pg.evaluate(() => { const c = document.getElementById("d2-cta"); if (c) c.click(); });
const su = await pg.waitForFunction(() => document.body.className.includes("scr-sim") && window.__genesi && window.__genesi.scena3d, null, { timeout: 12000 }).then(() => true).catch(() => false);
if (!su) nonMisurati.push("«Simula questa volata» non ha portato al 3D (o la scena non risponde)");
else {
  /* la qualità piena è quella in cui il cumulo ha la sua trama: il banco la chiede, perché in un browser lento la pagina la abbassa */
  await pg.evaluate(() => window.__genesi.setQuality("Piena")); await pg.waitForTimeout(800);
  const a = (ms) => pg.evaluate((t) => { window.__genesi.seek(t); return window.__genesi.scena3d; }, ms);
  const prima = await a(0);
  /* il fronte intatto, prima dello sparo */
  dice(prima.lampo === 0, `⛔ a 0 ms, sparo «pronto», il lampo di detonazione è SPENTO (letto ${prima.lampo}; prima: 46, il bagliore arancione del primo foro sul fronte intatto)`, prima.lampo, "lampo");
  const lampo20 = (await a(20)).lampo;
  dice(lampo20 > 0, `e 20 ms dopo, col primo foro detonato, il lampo c'è (${lampo20}): la correzione non lo ha spento`, lampo20);
  /* «scalino», non «salto»: `leggi-giro` legge «salto» come «saltato» e metteva queste righe fra quelle «non ho guardato» */
  dice(prima.trama.orizzontale < 2 && prima.trama.verticale < 2, `⛔ la trama della roccia si ripete senza cuciture: lo scalino fra l'ultima riga/colonna e la prima vale ${prima.trama.orizzontale} e ${prima.trama.verticale} volte quello fra due vicine (prima: una griglia di righe dritte ogni 8 m su fronte, piazzale e cumulo)`, JSON.stringify(prima.trama), "trama");
  dice(prima.fronte.coppie > 50 && prima.fronte.salti === 0, `⛔ i ${prima.fronte.blocchi} blocchi del fronte, dove si toccano sulla stessa faccia (${prima.fronte.coppie} punti), leggono la stessa trama: nessuno scalino (prima: una riga verticale ogni interasse)`, JSON.stringify(prima.fronte), "fronte");
  dice(prima.fronte.banco > 500 && prima.fronte.bancoFuori === 0, `⛔ il banco dietro il fronte legge la trama del suo punto nel mondo su tutte le facce (${prima.fronte.banco} punti, ${prima.fronte.bancoFuori} fuori) — prima la testata, larga 9 m, riceveva la ripetizione della facciata da 42 m: strisce verticali`, JSON.stringify(prima.fronte), "banco");
  { const so = prima.solidi || {}, ss = so.sassi || [], bn = so.banco || {};
    dice(ss.length === 3 && ss.every((x) => x.spigoli > 0 && x.aperti === 0) && bn.spigoli > 0 && bn.aperti === 0,
      `⛔ i sassi e il blocco del banco sono solidi chiusi: bordi aperti ${ss.map((x) => x.aperti + "/" + x.spigoli).join(", ")} nei tre sassi, ${bn.aperti}/${bn.spigoli} nel banco — prima lo spostamento casuale era estratto per ogni vertice, gli spigoli si aprivano, e i sassi erano nuvole di triangoli staccati (60 aperti su 60)`, JSON.stringify(so), "crepe");
    dice(typeof so.staccoParete === "number" && so.staccoParete > 0,
      `⛔ la parete nuova sta tutta davanti al blocco del banco: stacco minimo ${so.staccoParete} m — prima era a 5 cm con un rilievo di ±25 cm, le due superfici si attraversavano e la parete era una mimetica a due toni`, JSON.stringify(so), "parete"); }
  { const bo = prima.bordi || {}, pw = bo.parete || {}, rows = bo.file || [];
    dice(pw.yMax !== undefined && pw.yMax <= bo.H - 0.3 && pw.xMin >= 0.3 && pw.xMax <= bo.Lm - 0.3,
      `⛔ i bordi della parete nuova stanno dentro il blocco: in alto fino a ${pw.yMax} m su un gradone di ${bo.H}, di lato da ${pw.xMin} a ${pw.xMax} su un fronte di ${bo.Lm} — prima uscivano fino a 25 cm sopra il piano e dalle testate, e disegnavano la riga scura sopra l'ultima fila (fondatore 03/12)`, JSON.stringify(pw), "bordi");
    dice(rows.length >= 2 && rows.every((r) => r.xMin <= 0.01 && r.xMax >= bo.Lm - 0.01),
      `⛔ ogni fila di blocchi arriva a tutt'e due le testate del fronte (0 e ${bo.Lm} m): ${rows.map((r) => r.xMin + "–" + r.xMax).join(", ")} — prima la fila sfalsata lasciava un gradino di mezzo interasse, la fessura verticale della vista laterale`, JSON.stringify(rows), "testate"); }
  { const bz = await pg.evaluate(() => { window.__genesi.seek(0); const a = window.__genesi.bocche; window.__genesi.seek(99999); const z = window.__genesi.bocche; window.__genesi.seek(0); return { a, z }; });
    dice(bz.a.fori > 0 && bz.a.costruite === bz.a.fori && bz.a.visibili >= bz.a.fori - 1 && bz.z.visibili === 0,
      `⛔ le bocche dei fori sul gradone ci sono: ${bz.a.costruite} costruite su ${bz.a.fori} fori, ${bz.a.visibili} in vista a sparo fermo, ${bz.z.visibili} a fine sparo — prima il gradone non mostrava nessun foro (fondatore 03/12)`, JSON.stringify(bz), "bocche");
    dice(bz.a.connettori === bz.a.fori && bz.a.connettoriVisibili >= bz.a.fori - 1 && bz.z.connettoriVisibili === 0,
      `⛔ la rete di superficie Nonel: ${bz.a.connettori} connettori su ${bz.a.fori} fori, ${bz.a.connettoriVisibili} in vista a sparo fermo, ${bz.z.connettoriVisibili} a fine sparo`, JSON.stringify(bz), "rete");
    const tf = await pg.evaluate(() => window.__genesi.tintaFronte);
    dice(tf.pannelli > 0 && tf.conColore === tf.pannelli && tf.quotaScura > 0.03 && tf.quotaScura < 0.6,
      `⛔ il fronte porta le sue firme (colature, cappellaccio, piede): ${tf.conColore} pannelli su ${tf.pannelli} colorati, ${Math.round(tf.quotaScura * 100)} % dei vertici scuriti — né nessuno (parete uniforme) né tutti`, JSON.stringify(tf), "firme");
    const lu = await pg.evaluate(() => window.__genesi.luci), rap = lu.sole / lu.frontale;
    dice(lu.agganciata && rap >= 2 && rap <= 15,
      `⛔ la luce frontale segue la camera e sta nel rapporto dei visualizzatori tecnici (principale/frontale ${rap.toFixed(1)}, fra 2 e 15, ParaView) — senza, la parete vista di fronte esce scura (luminanza ~33 % contro ~45 %)`, JSON.stringify(lu), "frontale"); }
  dice(prima.cumulo.visibile === false, "a 0 ms, prima che cada qualcosa, il cumulo non si vede (era già così: non deve tornare a macchiare il suolo)", JSON.stringify(prima.cumulo));
  { const dv = prima.deriva;
    if (!dv || dv.sequenza !== "diagonale" || !dv.versoPartenza) nonMisurati.push("non c'è una diagonale con un lato di partenza da guardare: " + JSON.stringify(dv));
    else dice(Math.sign(dv.vxMedio) === dv.versoPartenza && Math.abs(dv.vxMedio) > 0.5,
      `⛔ nella diagonale i sassi derivano verso il lato da cui lo sparo parte: deriva media ${dv.vxMedio} m/s, lato di partenza ${dv.versoPartenza > 0 ? "+x" : "−x"} — prima derivavano di 1,77 m/s verso il lato dove lo sparo FINISCE`, JSON.stringify(dv), "deriva"); }
  /* a 0,55 s, nella diagonale, metà fronte si sta gonfiando: due pannelli vicini non devono sfalsarsi */
  { const g = (await a(550)).gonfio;
    if (!g || !(g.coppie > 5)) nonMisurati.push("a 0,55 s non ci sono pannelli vicini che si gonfiano insieme: " + JSON.stringify(g));
    else dice(g.scalinoMax < 0.1, `⛔ il fronte si gonfia come una superficie: fra due pannelli vicini lo scalino sul bordo comune è al massimo ${g.scalinoMax} m (${g.coppie} coppie) — prima ogni pannello traslava in blocco, scalini fino a 0,44–0,76 m: una scala di scatole`, JSON.stringify(g), "gonfio"); }
  const s = await a(3500);
  if (!(s.cumulo.su > 50)) nonMisurati.push("a 3,5 s il cumulo non si è formato: " + JSON.stringify(s.cumulo));
  else {
    dice(s.cumulo.piano === 0 && s.cumulo.sotto > 0, `⛔ a 3,5 s nessun punto del cumulo sta nel piano del piazzale (${s.cumulo.su} punti di roccia, ${s.cumulo.sotto} sotto il suolo, ${s.cumulo.piano} nel piano) — prima le celle vuote stavano a quota 0 e dall'alto si vedeva una lastra rettangolare`, JSON.stringify(s.cumulo), "lastra");
    dice(s.cumulo.faccette === false, "⛔ il cumulo è ombreggiato morbido, non a faccette (prima: creste a zigzag su celle da 0,5 m)", JSON.stringify(s.cumulo), "faccette");
    /* 04/12 — la roccia sciolta senza gli strati della parete (in Piena, dove la trama c'è: in Base vale null) */
    dice(s.cumulo.strati === false, "⛔ il cumulo ha la trama NON stratificata del piazzale, non quella a strati della parete (prima: dalla vista laterale il fianco aveva le bande orizzontali della parete)", JSON.stringify({ strati: s.cumulo.strati }), "strati");
    const pd = s.cumulo.piede || {};
    dice(pd.accanto > 100 && pd.aPicco === 0 && pd.sulFianco >= pd.accanto * 0.95,
      `⛔ il piede del cumulo segue il materiale, non la griglia: delle ${pd.accanto} celle vuote accanto al cumulo ${pd.sulFianco} proseguono il fianco sotto il suolo e ${pd.aPicco} cadono a picco a −0,45 — prima cadevano tutte a picco sul confine della cella, e dall'alto il bordo era una scala di gradini da mezzo metro (i mucchietti isolati, quadratini)`, JSON.stringify(pd), "piede");
    dice(s.cumulo.sassiFuori === 0 && s.cumulo.bordo === 0, `⛔ ogni sasso (${s.cumulo.sassi}) atterra dentro il foglio del deposito, e il cumulo non tocca il bordo (${s.cumulo.bordo} celle) — prima il 2,7 % atterrava oltre i 18 m e il suo volume si ammucchiava sul confine: un muro alto fino a 3 m su 88 celle su 120`, JSON.stringify(s.cumulo), "bordo");
    const f = await a(16000);
    { const pf = f.polvereInScena || {}, pm = (await a((pf.tEnd || 16000) - 4500)).polvereInScena || {};
      dice(pf.nuvola === 0 && pf.getti === 0 && pf.gonna === 0 && pm.nuvola > 0.05,
        `⛔ all'ultimo fotogramma la polvere è sparita (nuvola ${pf.nuvola}, getti ${pf.getti}, gonna ${pf.gonna}) e si vede il cumulo, mentre 4,5 s prima la nuvola c'era ancora (${pm.nuvola}) — prima alla fine era al massimo e copriva la volata (fondatore 03/12)`, JSON.stringify([pf, pm.nuvola]), "polvere-fine"); }
    dice(f.cumulo.piano === 0 && f.cumulo.su >= s.cumulo.su, "e a fine sparo è lo stesso: nessun punto nel piano del piazzale, e il cumulo non si è ristretto", JSON.stringify(f.cumulo), "lastra");
    dice(f.cumulo.coppie > 1000 && f.cumulo.oltreRiposo <= f.cumulo.coppie * 0.005 && f.cumulo.pendenzaMax < 40,
      `⛔ a fine sparo il cumulo rispetta il suo angolo di riposo: ${f.cumulo.oltreRiposo} coppie di celle vicine su ${f.cumulo.coppie} più ripide di 37°, la più ripida a ${f.cumulo.pendenzaMax}° — prima tre passate fisse di travaso lasciavano il 19 % delle coppie oltre (fino a 74–79°): in qualità Base una catena di punte`, JSON.stringify(f.cumulo), "riposo");
    dice(f.cumulo.staccate === 0 && f.cumulo.sassiIsolati > 0,
      `⛔ a fine sparo il cumulo è UN pezzo solo: ${f.cumulo.staccate} montagnole staccate (${f.cumulo.volStaccate} m³), e i ${f.cumulo.sassiIsolati} sassi caduti da soli stanno a terra dove cadono, col loro volume versato nel cumulo — prima ognuno versava la sua quota (1,47 m³ in Piena) dove atterrava: 10 montagnole alte 46 cm, un campo di talpe`, JSON.stringify(f.cumulo), "talpe");
    dice(f.cumulo.sassiATerra > 500 && f.cumulo.sassiSepolti <= f.cumulo.sassiATerra * 0.02,
      `⛔ a fine sparo i sassi stanno SULLA superficie del cumulo: ${f.cumulo.sassiSepolti} sepolti su ${f.cumulo.sassiATerra} a terra — prima ognuno restava all'altezza del cumulo nell'istante in cui atterrava, e il cumulo gli cresceva sopra: il 96 % finiva sepolto e il cumulo sembrava una collina liscia`, JSON.stringify(f.cumulo), "sassi");
  }
  dice(prima.sbuffi.n >= 10 && prima.sbuffi.palle === prima.sbuffi.n, `⛔ tutti gli sbuffi della nuvola (${prima.sbuffi.n}) si disegnano come palle che svaniscono verso il suolo, non come pannelli tagliati dal cumulo`, JSON.stringify(prima.sbuffi), "sbuffi");
  /* le particelle a 0,9 s: i getti sono nel pieno, la cortina scende lungo il fronte */
  const p = (await a(900)).punti;
  if (!p.getti || !(p.getti.n > 20)) nonMisurati.push("a 0,9 s non ci sono getti da guardare: " + JSON.stringify(p.getti));
  else dice(p.getti.perParticella && p.getti.misure[1] - p.getti.misure[0] > 0.5 && p.getti.alfa[0] < 0.5 && p.getti.alfa[1] > 0.5,
    `⛔ i getti di polvere (${p.getti.n} a 0,9 s) hanno misure diverse (${p.getti.misure.join("–")}) e svaniscono con l'età (trasparenza ${p.getti.alfa.join("–")}) — prima tutti uguali e pieni: colonne di puntini`, JSON.stringify(p.getti), "getti");
  /* ⏱️ 30/11 — la domanda di prima («il batuffolo mediano è largo almeno quanto due fori?») misurava il QUADRATINO
     della particella: il disco sfumato se ne vede meno della metà, e la riga passava con le pillole sullo schermo.
     Adesso la pagina dipinge i getti maturi come li somma lo schermo e conta, riga per riga di quota, le valli
     profonde fra due getti (sotto il 60% del picco più basso dei due). */
  const gt = await pg.evaluate(() => { window.__genesi.seek(900); return window.__genesi.getti; });
  if (!gt || !gt.file.length) nonMisurati.push("a 0,9 s non ci sono getti maturi da guardare: " + JSON.stringify(gt));
  else dice(gt.valliMax === 0,
    `⛔ a 0,9 s i getti maturi di ogni fila si fondono in una fascia: valli profonde fra due getti, riga per riga di quota, ${gt.file.map((f) => f.valliMediana).join(" e ")} (mediana per fila) — prima 2 e 1: da terra una fila di «pillole» color crema tutte uguali, col cielo in mezzo`, JSON.stringify(gt), "pillole");
  dice(!!p.gonna && !!p.cortina && p.gonna.perParticella && p.cortina.perParticella, "la gonna basale e la cortina lungo il fronte leggono anche loro misura e tono di ogni particella (la cortina prima: bolle chiare)", JSON.stringify([p.gonna, p.cortina]), "particelle");
  /* la pagina compila davvero gli shader dello sbuffo e delle particelle: un errore di GLSL non solleva niente in JavaScript, dice solo un avviso in console */
  await a(9000); await pg.waitForTimeout(1200);
}
const glsl = avvisi.filter((x) => /shader|GLSL|THREE\.WebGLProgram/i.test(x));
dice(errori.length === 0 && glsl.length === 0, "nessun errore di pagina e nessun errore di compilazione degli shader", (errori[0] || "") + " " + (glsl[0] || ""));

const ATTESE = 31;
if (nonMisurati.length) {
  console.log(`\n⚠️ NON MISURATI (${nonMisurati.length}): ${nonMisurati.join(" · ")}`);
  console.log("   Un soggetto non misurato non è un soggetto a posto: il banco non esce zero.");
}
console.log(`\nRisultato cumulo e polvere dello sparo di Genesi: ${ok} passati, ${ko} falliti  ·  ${ATTESE} asserzioni attese (13 sul fronte intatto, sul banco, sui solidi, sulla parete, sulle testate, sulle bocche dei fori, sulla rete di superficie, sulle firme del fronte e sulla luce frontale, prima dello sparo, 1 sulla deriva della diagonale, 1 sul fronte che si gonfia, 9 sul cumulo e sulla polvere che esce di scena, gli sbuffi, 3 sulle particelle, gli errori)`);
await b.close(); srv.close();

if (CONTROPROVA) {
  const VOLUTI = ["lastra", "faccette", "sbuffi", "getti", "particelle", "lampo", "trama", "fronte", "banco", "bordo", "riposo", "piede", "sassi", "crepe", "parete", "pillole", "gonfio", "deriva", "talpe", "bordi", "testate", "polvere-fine", "bocche", "rete", "firme", "frontale", "strati"];
  const mancati = VOLUTI.filter((x) => !caduti.has(x));
  console.log(`(iniezioni: ${colpiti.size}/${DIFETTI.length} hanno trovato il loro pezzo · righe mirate cadute: ${VOLUTI.length - mancati.length}/${VOLUTI.length}${mancati.length ? " — NON cadute: " + mancati.join(", ") : ""})`);
  const buona = colpiti.size === DIFETTI.length && mancati.length === 0 && !nonMisurati.length && ok + ko === ATTESE;
  console.log(buona ? "✔ CONTROPROVA OK: col difetto rimesso il banco cade dove deve" : "✗ CONTROPROVA FALLITA: il banco non distingue (o non ha misurato tutto)");
  process.exit(buona ? 0 : 3);
}
process.exit(nonMisurati.length || ok + ko !== ATTESE ? 2 : (ko ? 1 : 0));
