/* ============================================================
   ⛔ UN'INIEZIONE CHE NON TROVA PIÙ IL SUO PEZZO SPEGNE UNA CONTROPROVA
      IN SILENZIO.
   ------------------------------------------------------------
   Perché esiste. Un banco del browser prova di saper fallire rimettendo il
   difetto nel file che serve: cerca una stringa di codice e la sostituisce con
   la versione rotta. Ma quella stringa cita il codice **testualmente**, e il
   codice si muove — di solito perché è **migliorato**. Quando la stringa non
   combacia più non succede niente di visibile: la pagina servita resta SANA, la
   controprova gira su un prodotto sano e non trova niente, e il banco dichiara
   «non distingue». È la terza delle cinque cause di «non distingue» censite in
   CLAUDE.md: non si tocca né la prova né il codice, si guarda l'INIEZIONE.

   Misurato l'08/08: **174 iniezioni in 20 banchi, TRE scadute**, e tutte e tre
   per lo stesso motivo buono — una decisione spostata in una funzione condivisa
   (`provenienzaPpv`, `_ppvBaseHtml`) e le unità avvolte in `<span class="u">`.
   Il costo di non accorgersene: tre controprove che dicevano «non distingue» da
   giorni, dentro registri da cinquemila righe.

   ⚠️ QUESTO CONTROLLO NON APRE UN BROWSER e non serve un server: guarda le
   stringhe e i file. Gira in `npm test`, cioè **prima** del commit, mentre il
   giro del browser che se ne accorgerebbe dura sei ore.

   ⚠️ DUE FORME DI TABELLA, e la prima stesura ne conosceva UNA. La solita è
   `[cerca, sostituisci]`; `scudo-disegni.mjs` mette il FILE davanti —
   `[file, cerca, sostituisci]`. Leggendo tutto come la prima, il nome del file
   finiva nel posto della stringa da cercare: **tre allarmi falsi**, tutti nello
   stesso banco. Un difetto identico in più righe vicine è il modo in cui si
   riconosce di stare guardando il righello.
   ============================================================ */
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { senzaCommenti } from "./tokenizza.mjs";

const QUI = dirname(fileURLToPath(import.meta.url));
const BANCHI = join(QUI, "browser");
const R = join(QUI, "..", "..", "..");

/* I file che un banco può servire trasformati. Elenco DERIVATO dal disco per le
   app (una app nuova entra da sola), più il core e i moduli condivisi. */
/* ⛔ 19/09, dalla verifica prima di committare un banco su shared/dw-app-ui.css:
   il `.css` non c'era in nessuna delle tre raccolte, quindi un'iniezione che
   morde un foglio di stile veniva dichiarata «scaduta» per sempre — non
   perché il codice si fosse mosso, ma perché il righello non guardava quel
   tipo di file. Lo stesso difetto di famiglia già preso su `.js`/`.html`:
   un'estensione mancante nel filtro è indistinguibile, da fuori, da un
   codice davvero sparito. */
const SORGENTI = [];
for (const p of ["index.html", "sw.js"]) SORGENTI.push(p);
for (const f of readdirSync(join(R, "shared"))) if (f.endsWith(".js") || f.endsWith(".css")) SORGENTI.push("shared/" + f);
for (const f of readdirSync(join(R, "shared", "deepwork-id-client"))) {
  if (f.endsWith(".js")) SORGENTI.push("shared/deepwork-id-client/" + f);
}
for (const app of readdirSync(join(R, "apps"), { withFileTypes: true })) {
  if (!app.isDirectory()) continue;
  for (const f of readdirSync(join(R, "apps", app.name))) {
    if (f.endsWith(".html") || f.endsWith(".js") || f.endsWith(".css")) SORGENTI.push(`apps/${app.name}/${f}`);
  }
}
const testi = SORGENTI.map((p) => {
  try { return readFileSync(join(R, p), "utf8"); } catch { return ""; }
});

/* ⛔ I BANCHI LA CUI TABELLA NON SI LEGGE DA FERMI, dichiarati per nome con la
   ragione — e l'elenco è **sorvegliato**: se uno di questi diventa leggibile,
   o se ne compare uno nuovo, il controllo cade. È la disciplina di
   `sonda-vuoto`: un'eccezione che non serve più è un'eccezione che nasconde. */
const NON_LEGGIBILI = [];
/* ⛔ E L'ELENCO È VUOTO DALL'08/08, PERCHÉ L'UNICA ECCEZIONE È DIVENTATA IL
   POSTO DOVE IL DIFETTO VIVEVA. `scudo-documenti.mjs` era dichiarato non
   leggibile «perché la tabella si costruisce da variabili del banco
   (`MODULO`)»: ragione vera, eccezione onesta — e in quel buco, l'unico che
   questo controllo non guardava, si erano scadute **sei iniezioni su
   ventisei**. Il banco stampava «✔ CONTROPROVA OK» perché le venti rimaste
   bastavano a farlo cadere, quindi il rosso c'era e sembrava tutto a posto:
   la forma peggiore, un controllo che passa avendo guardato meno di quello
   che crede.
   Le sei erano scadute per la ragione di sempre — il codice si era MOSSO
   perché era migliorato: quattro export saliti da `index.html` al modulo
   accanto alle funzioni che decidono le stesse cose a schermo, un
   `LAV.find(...)` scritto a mano diventato `etichettaResponsabile`, e le
   parentesi dei parametri delle funzioni freccia.
   La cura non è dichiarare meglio l'eccezione: è **toglierla**. Le variabili
   che la tabella usa sono costanti di stringa dichiarate nel banco stesso —
   `const PAGINA = "…", MODULO = "…"` — quindi si leggono e si passano
   all'`eval` come preambolo. ⚠️ Si guarda solo la parte di sorgente PRIMA
   della tabella: dopo ci sono le stringhe da iniettare, che possono contenere
   qualunque cosa somigli a un'assegnazione. */
const costantiDi = (src, finoA) => {
  const preambolo = [];
  /* ⚠️ E anche `join("apps", "scudo", "index.html")`: `scudo-verifica-periodica`
     compone così il percorso della pagina, e senza questo ramo la sua tabella
     restava illeggibile — cioè un'eccezione da dichiarare al posto di una riga
     di regex. `join` è quello importato qui sopra: l'`eval` ce l'ha in vista. */
  for (const m of src.slice(0, finoA).matchAll(/\b([A-Z_][A-Z0-9_]*)\s*=\s*(join\([^)]*\)|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g)) {
    preambolo.push(`const ${m[1]} = ${m[2]};`);
  }
  return preambolo.join("\n");
};

/* ⛔ E IL 09/08 QUESTO CONTROLLO È CADUTO NELLA FAMIGLIA CHE ESISTE PER
   PRENDERE: CERCAVA **UN NOME SOLO**. La riga qui sotto diceva
   `src.search(/const DIFETTI\s*=\s*\[/)`, cioè guardava le tabelle che si
   chiamano esattamente `DIFETTI` e si aprono con una quadra. Fuori restavano
   `DIFETTO`, `DIFETTI_MODULO`, `DIFETTI_PAGINA`, `DIFETTI_FLOTTA`,
   `DIFETTI_MOTORE`, `DIFETTO_MODULO`, `INIEZIONI`, `COME_LIVE`, e ogni tabella
   scritta come oggetto (`DIFETTI = {` per rotta). Il conto: **215 iniezioni in
   23 banchi** dichiarate, contro le **296 in 35** che ci sono — cioè una su
   quattro non era guardata da nessuno, e il file stampava «zero scadute» con la
   faccia della verità.
   È alla lettera la regola scritta in CLAUDE.md l'08/08 — *«un censimento che
   cerca UN nome risponde "non c'è" con la stessa faccia con cui direbbe la
   verità»* — applicata al controllo che quel giorno stesso era nato per
   togliere un'eccezione. Un'eccezione dichiarata l'avrei riletta; un nome
   scritto dentro una regex no.
   ⚠️ Il costo, misurato prima di allargare (mai «stringo e vedo»): sono entrate
   **81 iniezioni** e **TRE erano scadute**, tutte per la ragione buona di
   sempre — il codice si è mosso perché è migliorato:
   · `campo-foglio-turno · COME_LIVE`, l'avviso passato a una funzione
     condivisa: costava **TRE KO fantasma** nel giro del 08/08, cioè un cantiere
     su difetti che non esistevano;
   · `scudo-frasi-da-uno · DIFETTI_PAGINA`, la frase dell'export cresciuta di un
     ramo in mezzo;
   · `scudo-verifica-periodica · INIEZIONI`, che ha perfino cambiato **file**:
     il CSV del personale è salito nel modulo dati.
   Zero falsi allarmi. Il timore di «allargare fa rumore» era ragionevole e la
   misura l'ha smentito, come già per `nomi-liberi`.

   IL VOCABOLARIO, e perché è un vocabolario e non una forma. Provata prima la
   strada senza nomi — «è una tabella d'iniezione se è una lista di coppie di
   stringhe» — e dà **nove allarmi di cui sette falsi**: `COMBINAZIONI` di
   `note-stato` sono classi CSS, `PLURALI` e `PAROLE` sono parole, `GIRI` e
   `LISTE` sono selettori. Sono tutte liste di coppie di stringhe, e nessuna
   cita il codice. Quindi il nome resta il criterio — ma **il denominatore si
   dichiara**: le tabelle di coppie che il vocabolario NON prende si contano e
   si stampano, così una quarta convenzione di nome compare come un numero
   invece che come silenzio. È la lezione delle righe «non ho guardato». */
const VOCABOLARIO = /^(DIFETT|INIEZION|COME_LIVE|GUARDIE|TUTTI$)/;   // TUTTI dal 15/12: genesi-finestre-esc aveva un pezzo scaduto dal 10/12   // GUARDIE dal 02/09: core-date-illeggibili aveva un pezzo scaduto che nessuno guardava

/* ⛔ QUATTRO FORME DI TABELLA, non due, e la quarta è la più onesta delle
   altre. Oltre a `[cerca, sostituisci]` e alle due col percorso in testa o in
   coda, ci sono `[cerca, sostituisci, 1]` (il numero di occorrenze attese) e la
   forma a OGGETTO — `{ file, perche, da, a }` di `graf-scala` e
   `scudo-verifica-periodica` — dove la stringa da cercare ha un **nome**, `da`,
   e non va indovinata affatto. Quando c'è, si legge quella. */
const stringhe = (a) => a.filter((x) => typeof x === "string");
/* Ogni coppia esce come `{parti, file}`: `file` è il bersaglio DICHIARATO,
   quando c'è — il campo `file` della forma a oggetto, oppure la CHIAVE di
   `DIFETTI = { "apps/x/index.html": […] }`, che è la rotta servita. */
const coppieDi = (v, chiave) => {
  if (v && typeof v === "object" && !Array.isArray(v) && typeof v.da === "string") {
    return [{ parti: [v.da, String(v.a ?? "")], file: v.file || chiave }];
  }
  if (Array.isArray(v)) {
    if (v.every((x) => typeof x === "string" || typeof x === "number") && stringhe(v).length >= 2) {
      return [{ parti: stringhe(v), file: chiave }];
    }
    if (v.length && v.every((x) => x && typeof x === "object")) {
      const out = [];
      for (const x of v) { const c = coppieDi(x, chiave); if (!c) return null; out.push(...c); }
      return out;
    }
    return null;
  }
  if (v && typeof v === "object") {   // `DIFETTI = { "rotta": [ [cerca, sost], … ] }`
    const out = [];
    for (const k of Object.keys(v)) { const c = coppieDi(v[k], k); if (!c) return null; out.push(...c); }
    return out;
  }
  return null;
};

let totali = 0, conFile = 0, senzaFile = 0;
const banchiConTerzo = new Set();
/* dove si chiude la parentesi aperta in `i` (indice del carattere DOPO la chiusa), saltando stringhe, template e commenti;
   -1 se non si chiude. Basta per le tabelle dei banchi: niente regex letterali con parentesi dentro. */
export function chiusuraDi(src, i) {
  const apre = src[i], chiude = apre === "[" ? "]" : apre === "{" ? "}" : null; if (!chiude) return -1;
  let prof = 0;
  for (let k = i; k < src.length; k++) {
    const c = src[k];
    if (c === "/" && src[k + 1] === "/") { const e = src.indexOf("\n", k); if (e < 0) return -1; k = e; continue; }
    if (c === "/" && src[k + 1] === "*") { const e = src.indexOf("*/", k + 2); if (e < 0) return -1; k = e + 1; continue; }
    if (c === '"' || c === "'" || c === "`") { for (k++; k < src.length && src[k] !== c; k++) if (src[k] === "\\") k++; continue; }
    if (c === "[" || c === "{" || c === "(") prof++;
    else if (c === "]" || c === "}" || c === ")") { prof--; if (prof === 0) return k + 1; }
  }
  return -1;
}
const scadute = [], illeggibili = [], tabelle = [], fuoriVocabolario = [], fuoriPosto = [];
let derivate = 0;   // tabelle fatte di altre tabelle (vedi sotto): contate, non controllate due volte
const testiPer = Object.fromEntries(SORGENTI.map((p, i) => [p, testi[i]]));
const banchiVisti = new Set();
for (const f of readdirSync(BANCHI).filter((x) => x.endsWith(".mjs")).sort()) {
  const src = readFileSync(join(BANCHI, f), "utf8");
  for (const m of src.matchAll(/^const ([A-Z_][A-Z0-9_]*)\s*=\s*([[{])/gm)) {
    const [, nome] = m;
    /* ⛔ 16/12 — LA TABELLA FINISCE DOVE SI CHIUDE LA SUA PARENTESI, non al primo «\n];». Prima si cercava la chiusura
       su una riga a sé, e una tabella chiusa in fondo all'ultima riga (`…"]];`) dava -1 ed era SALTATA IN SILENZIO —
       né controllata né contata fra le illeggibili. Misurato: 20 tabelle col nome giusto in 20 banchi, e dentro una ci
       stava un aggancio davvero scaduto (`genesi-colonna-esiti`, la regola dei riquadri allargata la mattina stessa). */
    const fine = chiusuraDi(src, m.index + m[0].length - 1) - 2;
    if (fine < 0) { if (VOCABOLARIO.test(nome)) illeggibili.push(`${f} · ${nome} (parentesi che non si chiude)`); continue; }
    let val;
    const corpo = src.slice(m.index, fine + 2).replace(/^const [A-Z_][A-Z0-9_]*\s*=\s*/, "");
    /* una tabella VUOTA (`= []`, si riempie mentre il banco gira) non ha niente da controllare da ferma; una DERIVATA
       (`[...DIFETTI_PAGINA.map(…), …]`) è fatta di tabelle che si controllano per conto loro */
    if (/^\[\s*\]$/.test(corpo.trim())) continue;
    try { val = eval(costantiDi(src, m.index) + "\n(" + corpo + ")"); }
    catch { if (/\.\.\.\s*(DIFETT|INIEZION|GUARDIE)\w*/.test(corpo)) { derivate++; continue; }
      if (VOCABOLARIO.test(nome)) illeggibili.push(`${f} · ${nome}`); continue; }
    const coppie = coppieDi(val);
    if (!coppie || !coppie.length) { if (VOCABOLARIO.test(nome)) illeggibili.push(`${f} · ${nome} (forma non riconosciuta)`); continue; }
    if (!VOCABOLARIO.test(nome)) { fuoriVocabolario.push([f, nome, coppie.length]); continue; }
    tabelle.push(`${f} · ${nome}`);
    banchiVisti.add(f);
    for (const d of coppie) {
      /* ⛔ DUE CONVENZIONI, E IL RIGHELLO NE CONOSCEVA UNA SOLA. `scudo-disegni`
         scrive `[file, cerca, sostituisci]`, `scudo-documenti` scrive
         `[cerca, sostituisci, file]` — e il suo commento lo dice, «terzo elemento
         = il file da toccare». Leggendo sempre `d[1]` come la stringa da cercare
         si finiva a controllare la SOSTITUZIONE: sei falsi allarmi, tutti nello
         stesso banco, che è il segno con cui in questa casa si riconosce di stare
         guardando il righello. È la seconda volta per questa identica famiglia:
         la prima è scritta in CLAUDE.md e riguardava lo stesso file.
         La cura è non indovinare la posizione ma **chiedere ai dati**: il file è
         l'elemento che è un percorso di prodotto vero.
         ⚠️ E c'è una terza convenzione, `[nome, cerca, sostituisci]` di
         `salvataggio-offline`, dove nessun elemento è un percorso e il primo è
         una **etichetta in italiano**: prendendo sempre il primo si controllava
         una frase di prosa, che ovviamente «non sta in nessun file» — due falsi
         allarmi. Quello che tutte e tre hanno in comune è che l'iniezione è una
         coppia **adiacente**: quindi con tre elementi rimasti si guarda il
         **penultimo**, non il primo. */
      const norm = (x) => String(x || "").replace(/^\.?\//, "");
      const parti = d.parti.filter((x) => !SORGENTI.includes(norm(x)));
      const cerca = parti.length >= 3 ? parti[parti.length - 2] : parti[0];
      if (typeof cerca !== "string" || !cerca.trim()) continue;
      totali++;
      if (!testi.some((t) => t.includes(cerca))) { scadute.push([f, nome, cerca]); continue; }
      /* ⛔ LA SECONDA DOMANDA, dal 09/08: l'ancora è viva — ma è viva NEL FILE
         CHE IL BANCO SERVE? La prima domanda cerca in qualunque file di
         prodotto, e questo lascia un buco della forma esatta che stamattina è
         costata una controprova muta: `scudo-verifica-periodica` iniettava in
         `apps/scudo/index.html` una riga che nel frattempo era **salita nel
         modulo dati** — se l'avesse cercata a tappeto l'avrebbe trovata lì e
         detto «viva», mentre il banco non la trovava dove sostituiva.
         Si può chiedere solo dove il bersaglio è **dichiarato**: il percorso
         dentro la tupla, il campo `file` della forma a oggetto, o la chiave
         dell'oggetto per rotta. Sono **38 su 296** — quindi è una guardia
         PARZIALE, e il numero si stampa invece di lasciar credere che valga
         per tutte.
         ⚠️ Costo misurato prima di scriverla, come pretende la regola:
         **zero allarmi nuovi** su 38. Non trova niente oggi; chiude una forma
         che oggi non c'è. */
      let file = d.parti.map(norm).find((x) => SORGENTI.includes(x)) || null;
      if (!file && d.file) {
        const c = norm(d.file);
        file = SORGENTI.includes(c) ? c
          : (SORGENTI.filter((p) => p.endsWith("/" + String(d.file))).length === 1
              ? SORGENTI.filter((p) => p.endsWith("/" + String(d.file)))[0] : null);
      }
      if (!file) { senzaFile++; continue; }
      conFile++;
      if (!testiPer[file].includes(cerca)) fuoriPosto.push([f, nome, file, cerca]);
      /* ⛔ E IL FILE DICHIARATO VA ANCHE LETTO DA CHI APPLICA (05/09). Quattro
         banchi su quattro — i documenti di Flotta e di Conti, il libretto, le
         frasi di Flotta — avevano tuple con il terzo elemento (MODULO) e un
         ciclo `for (const [da, a] of DIFETTI)` che applicava tutto alla sola
         PAGINA: l'iniezione era «sul bersaglio» per questo controllo (il
         pezzo esiste nel modulo) e non mordeva mai, e la controprova stampava
         «✔ distingue» grazie alle altre, con la riga «N difetti rimessi
         davvero» rossa in mezzo. Uno è restato rosso per una unità intera.
         Qui si annota il banco che dichiara un file DENTRO una tupla, e più
         sotto si pretende che il suo sorgente legga tre elementi dove applica. */
      if (d.parti.length >= 3 && d.parti.map(norm).some((x) => SORGENTI.includes(x))) banchiConTerzo.add(f);
    }
  }
}
const banchi = banchiVisti.size;
/* chi legge il terzo elemento: un ciclo che destruttura TRE posti —
   `[da, a, f]`, `[cerca, sostituisci, file]`, o `[, cerca, sost]` quando il
   file sta per primo ed è già stato usato per scegliere la tabella.
   ⚠️ La prima stesura accettava anche `applica(t, MODULO)`: era un falso
   verde, perché la chiamata col file c'è anche quando il ciclo dentro legge
   due posti soli — misurato rimettendo `[a, b]` in `flotta-frasi-da-uno`, che
   restava «legge». Si guarda il CICLO, non chi lo chiama. */
const TRE = String.raw`\[\s*(?:\w+\s*)?,\s*\w+\s*,\s*\w+\s*\]`;
const leggeIlTerzo = (src) =>
  new RegExp(String.raw`for \(const ${TRE} of\b`).test(src)                       // [da, a, f] / [, cerca, sost]
  || new RegExp(String.raw`for \(const \[\s*\w+\s*,\s*${TRE}\s*\] of\b`).test(src)   // [i, [da, a, f]] su .entries()
  || /\[2\]/.test(src);                                                           // d[2]: il terzo posto per indice
const nonLeggono = [...banchiConTerzo].filter((f) => !leggeIlTerzo(readFileSync(join(BANCHI, f), "utf8"))).sort();

let male = 0;
const dice = (ok, testo, extra) => {
  console.log(`  ${ok ? "✓" : "✗"} ${testo}${extra ? ": " + extra : ""}`);
  if (!ok) male++;
};

console.log("\n════════ le iniezioni delle controprove sono ancora sul bersaglio? ════════");
/* il righello della chiusura (16/12), sui punti che lo ingannerebbero: la tabella chiusa sull'ultima riga, una «]» dentro
   una stringa, un commento con una parentesi, un template */
{ const prova = (src) => { const i = src.indexOf("["); const k = chiusuraDi(src, i); return k < 0 ? null : src.slice(i, k); };
  const casi = [
    ['const DIFETTI = [["a", "b"]];\nconst X = [1];', '[["a", "b"]]'],
    ['const DIFETTI = [["a]", "b"]];', '[["a]", "b"]]'],
    ['const DIFETTI = [ // un commento con ]\n  ["a", "b"],\n];', '[ // un commento con ]\n  ["a", "b"],\n]'],
    ['const DIFETTI = [[`x ${"]"}`, "b"]];', '[[`x ${"]"}`, "b"]]'],
    ['const DIFETTI = [["a", "b"]', null]];
  const sbagli = casi.filter(([src, atteso]) => prova(src) !== atteso).map(([src]) => src.slice(0, 40));
  dice(sbagli.length === 0, `il righello trova la chiusura vera della tabella (${casi.length - sbagli.length} casi su ${casi.length}, anche chiusa sull'ultima riga)`, sbagli.join(" · ")); }
dice(scadute.length === 0,
  "ogni iniezione trova ancora il suo pezzo nel codice",
  scadute.length ? scadute.map(([f, n, c]) => `\n      ${f} · ${n} cerca ${JSON.stringify(c.slice(0, 90))}`).join("") : "");

dice(nonLeggono.length === 0,
  `e ogni banco che dichiara un file DENTRO una tupla lo legge dove applica (${banchiConTerzo.size - nonLeggono.length} su ${banchiConTerzo.size})`,
  nonLeggono.length ? "dichiarano un file che non leggono: " + nonLeggono.join(", ") : "");
dice(fuoriPosto.length === 0,
  `e quelle che dichiarano il file lo trovano PROPRIO LÌ (${conFile} su ${totali}; ${senzaFile} non dichiarano un file)`,
  fuoriPosto.length ? fuoriPosto.map(([f, n, file, c]) => `\n      ${f} · ${n} → ${file} non contiene ${JSON.stringify(c.slice(0, 80))}`).join("") : "");

/* ⛔ E IL DENOMINATORE, che è la ragione per cui questo controllo non si legge
   come un «zero violazioni» qualunque: quanti soggetti ha guardato davvero.
   ⚠️ Il fondo è a 250 e non a 100 perché dal 09/08 le iniezioni lette sono 296:
   lasciarlo a 100 avrebbe significato che questo controllo poteva tornare a
   guardarne un terzo senza che niente diventasse rosso — la soglia scritta su
   un valore che sale, cioè cieca proprio nel verso che rassicura. */
dice(totali > 250,
  "il controllo ha guardato abbastanza soggetti da voler dire qualcosa",
  `${totali} iniezioni in ${tabelle.length} tabelle di ${banchi} banchi, su ${SORGENTI.length} file di prodotto`);

/* ⛔ LE TABELLE CHE IL VOCABOLARIO NON PRENDE, contate e stampate: sono liste di
   coppie di stringhe che NON citano codice (classi CSS, selettori, parole al
   plurale). Non è un elenco di eccezioni da scusare — è il denominatore, e
   serve a far comparire come NUMERO una quarta convenzione di nome, invece che
   come silenzio. Se un giorno una di queste righe diventasse un'iniezione, il
   conto cambierebbe e si vedrebbe. */
console.log(`      ${fuoriVocabolario.length} tabelle di coppie fuori dal vocabolario (non citano codice di prodotto):`);
for (const [f, n, q] of fuoriVocabolario) console.log(`         ${String(q).padStart(3)} coppie · ${f} · ${n}`);

const attesi = NON_LEGGIBILI.map(([f]) => f).sort().join(",");
dice(illeggibili.sort().join(",") === attesi,
  "l'elenco dei banchi non leggibili da fermi è ancora quello dichiarato",
  `trovati [${illeggibili.join(", ")}], dichiarati [${NON_LEGGIBILI.map(([f]) => f).join(", ")}]`);
for (const [f, perche] of NON_LEGGIBILI) console.log(`      · ${f} — ${perche}`);

/* ⛔ E LA SECONDA POPOLAZIONE, MUTA FINO AL 09/08: LE INIEZIONI **INLINE**.
   Questo file conta le iniezioni che stanno in una TABELLA — 296 — e chi legge
   il suo riepilogo crede che siano tutte. Non lo sono: le suite `node` ne
   contengono altre **31** scritte a mano, `sorgente.replace("pezzo di codice
   vero", "versione rotta")`, senza nessuna tabella intorno. Nessun nome da
   allargare, stavolta: semplicemente **una forma che il censimento non
   guardava**, e quindi un numero che non compariva né fra i buoni né fra i
   cattivi. È la stessa lezione dell'elenco `BROWSER` che copriva due documenti
   su tre — *un numero è sorvegliato solo dove il controllo ARRIVA*.
   ⚠️ E vanno separate in tre, se no il conto accusa i sani: molte agiscono su
   una stringa **costruita nel test stesso** (una pagina finta, un CSS finto),
   e per quelle «non sta in nessun file di prodotto» è la cosa giusta, non un
   difetto. Le tre famiglie:
     · **di prodotto** — l'ago compare in un file vivo: l'iniezione morde;
     · **sintetiche** — l'ago è definito nel test PRIMA della sostituzione:
       legittime, e sono la forma migliore, perché non possono scadere;
     · **orfane** — non sta né di qua né di là: quella è scaduta.
   ⚠️ Il righello ha sbagliato una volta prima di reggere, col segno di sempre:
   confrontava l'ago **grezzo**, e `"      gia.add(firma(r));\n"` porta un a
   capo che il letterale scritto nel test non ha — una sintetica accusata di
   essere orfana. Si confronta l'ago **decodificato e senza margini**. */
const daJs = (s) => s.replace(/\\n/g, "\n").replace(/\\t/g, "\t")
  .replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\\\/g, "\\");
/* ⚠️ E il commento qui sopra ha fatto cadere questo controllo alla prima
   passata, per la ragione già scritta in CLAUDE.md tre volte: l'ESEMPIO d'uso
   che spiega la forma cercata — `.replace("pezzo di codice vero", …)` — è
   sintatticamente identico alla forma vera, e il censimento se l'è contato come
   un'iniezione orfana. Non si riscrive l'esempio per nasconderlo: si toglie il
   commento con `senzaCommenti`, che è lo strumento di casa e serve proprio a
   questo. La regola vale per chiunque scriva un censimento sul codice: **il
   primo falso soggetto è la spiegazione di che cosa si sta cercando.** */
/* Prende il TESTO e i corpi di prodotto, non i percorsi: così la controprova
   qui sotto non deve toccare nessun file. */
export function classificaInline(src, corpi) {
  const out = { prodotto: 0, sintetiche: 0, orfane: [] };
  for (const m of src.matchAll(/\.replace\(\s*(["'])((?:\\.|(?!\1)[^\\]){12,})\1/g)) {
    const ago = daJs(m[2]);
    if (corpi.some((t) => t.includes(ago))) out.prodotto++;
    else if (src.split(m[0])[0].includes(ago.trim())) out.sintetiche++;
    else out.orfane.push(ago);
  }
  return out;
}
const inline = { prodotto: 0, sintetiche: 0, orfane: [] };
for (const f of readdirSync(QUI).filter((n) => n.endsWith(".mjs"))) {
  const r = classificaInline(senzaCommenti(readFileSync(join(QUI, f), "utf8")), testi);
  inline.prodotto += r.prodotto;
  inline.sintetiche += r.sintetiche;
  for (const a of r.orfane) inline.orfane.push([f, a]);
}
dice(inline.orfane.length === 0,
  "nessuna iniezione INLINE cerca un pezzo che non esiste più",
  `${inline.prodotto} mordono il prodotto, ${inline.sintetiche} agiscono su una stringa del test stesso`
  + inline.orfane.map(([f, a]) => `\n      ⛔ ${f} → ${JSON.stringify(a.slice(0, 80))}`).join(""));
dice(inline.prodotto + inline.sintetiche + inline.orfane.length >= 25,
  "e la popolazione inline è quella che mi aspetto di trovare",
  `${inline.prodotto + inline.sintetiche + inline.orfane.length} iniezioni inline in tutto`);
{
  /* ⛔ LA CONTROPROVA DELLE TRE FAMIGLIE, e serve **tutta e tre**: un
     classificatore che rispondesse sempre «sintetica» darebbe zero orfane e
     zero allarmi per sempre, cioè il verde falso perfetto. */
  /* ⛔ E I CASI DI PROVA SI **COSTRUISCONO**, NON SI SCRIVONO: alla prima
     stesura li avevo battuti a mano, e il censimento — che gira anche su
     questo file — se li è contati fra i soggetti veri, arrivando ad accusare
     come orfano il proprio `function SPARITA`. È lo strumento che misura sé
     stesso, e la variante di CLAUDE.md sull'esempio dentro un commento: se il
     caso di prova viene assemblato, il suo `.replace(` non è mai seguito da
     una virgoletta letterale e la scansione non lo vede. Niente eccezioni da
     dichiarare, niente da ricordare. */
  const caso = (ago, prima) => (prima ? `const p = ${JSON.stringify(ago)};\n` : "")
    + `p.replace(${JSON.stringify(ago)}, "rotta")`;
  const corpi = ["function vera(){ return 42; }"];
  const viva = classificaInline(caso("function vera(){ return 42; }", false), corpi);
  const sint = classificaInline(caso("una pagina finta lunga assai", true), corpi);
  const morta = classificaInline(caso("function SPARITA(){ return 42; }", false), corpi);
  dice(viva.prodotto === 1 && viva.orfane.length === 0,
    "controprova: un'iniezione che morde il prodotto è riconosciuta come tale");
  dice(sint.sintetiche === 1 && sint.orfane.length === 0,
    "controprova: una che agisce su una stringa del test NON viene accusata");
  dice(morta.orfane.length === 1 && morta.prodotto === 0 && morta.sintetiche === 0,
    "controprova: una scaduta VIENE vista — se no questo controllo direbbe zero per sempre",
    `orfane trovate: ${JSON.stringify(morta.orfane)}`);
}

/* ⛔ E LA TERZA POPOLAZIONE, MUTA FINO AL 17/12: LE TABELLE **ANONIME** DENTRO UN CICLO. Un banco può scrivere le sue
   iniezioni senza dare un nome alla tabella, `for (const [a, b] of [[cerca, sostituisci], …]) t = t.replace(a, b)`:
   non ha un nome che il vocabolario delle tabelle possa riconoscere, e non è un `.replace(` con una virgoletta subito
   dopo, quindi non la vedeva nessuna delle due domande qui sopra. Misurato il 17/12 cambiando una parola nel visore dei
   rilievi di Genesi («base» → «quota di base»): l'iniezione di `quota-base-reale.mjs` era scaduta, la sua controprova
   avrebbe rimesso un difetto su due, e questo file — con l'ancora vecchia rimessa in una worktree — rispondeva ancora
   «1308 sul bersaglio su 1308, 0 orfane».
   ⚠️ La forma sola NON basta, ed è stato misurato prima di scrivere: prendendo ogni `of [[…]]` di coppie di stringhe
   uscivano 13 «orfane» e nessuna era un'iniezione (nomi di file da provare, funzioni WebGL, selettori CSS). La seconda
   domanda è quella che separa: *il ciclo SOSTITUISCE col primo nome?* (`.replace(a` / `.replaceAll(a` / `.split(a`
   nelle righe dopo la tabella). Con quella: 1 tabella, 2 iniezioni, 0 rumore. Le tabelle di espressioni regolari (che
   non si leggono come stringhe) restano fuori e si contano: quella che c'è oggi conta da sé le sue sostituzioni. */
export function classificaAnonime(src, corpi) {
  const out = { prodotto: 0, sintetiche: 0, orfane: [], tabelle: 0, nonLetterali: 0 };
  for (const m of src.matchAll(/for\s*\(\s*(?:const|let|var)\s*\[\s*(?:\w+\s*,\s*)?(\w+)\s*,\s*\w+\s*\]\s*of\s*\[\s*\[/g)) {
    const k0 = m[0].search(/\bof\s*\[/), i = m.index + k0 + m[0].slice(k0).indexOf("["), c = chiusuraDi(src, i);
    const sostituisce = new RegExp(`\\.(?:replace|replaceAll|split)\\(\\s*${m[1]}\\b`);
    if (c < 0) { if (sostituisce.test(src.slice(i, i + 3000))) { out.nonLetterali++; } continue; }
    if (!sostituisce.test(src.slice(c, c + 600))) continue;
    let arr = null; try { arr = new Function("return " + src.slice(i, c))(); } catch { /* non letterale */ }
    if (!Array.isArray(arr) || !arr.every((x) => Array.isArray(x) && x.length >= 2 && x.every((y) => typeof y === "string"))) { out.nonLetterali++; continue; }
    out.tabelle++;
    for (const coppia of arr) {
      /* la forma a tre, [file, cerca, sostituisci]: l'ago è il secondo se il primo non sta in nessun corpo */
      const ago = coppia.length >= 3 && corpi.every((t) => !t.includes(coppia[0])) ? coppia[1] : coppia[0];
      if (corpi.some((t) => t.includes(ago))) out.prodotto++;
      else if (src.slice(0, m.index).includes(ago.trim())) out.sintetiche++;
      else out.orfane.push(ago);
    }
  }
  return out;
}
const anonime = { prodotto: 0, sintetiche: 0, orfane: [], tabelle: 0, nonLetterali: 0 };
for (const [dir, f] of [...readdirSync(BANCHI).filter((n) => n.endsWith(".mjs")).map((n) => [BANCHI, n]),
  ...readdirSync(QUI).filter((n) => n.endsWith(".mjs")).map((n) => [QUI, n])]) {
  const r = classificaAnonime(senzaCommenti(readFileSync(join(dir, f), "utf8")), testi);
  for (const k of ["prodotto", "sintetiche", "tabelle", "nonLetterali"]) anonime[k] += r[k];
  for (const a of r.orfane) anonime.orfane.push([f, a]);
}
dice(anonime.orfane.length === 0,
  "nessuna iniezione in una tabella ANONIMA dentro un ciclo cerca un pezzo che non esiste più",
  `${anonime.tabelle} tabelle, ${anonime.prodotto} mordono il prodotto, ${anonime.sintetiche} una stringa del test; `
  + `${anonime.nonLetterali} tabelle che sostituiscono ma non si leggono come stringhe (espressioni regolari), contate e non giudicate`
  + anonime.orfane.map(([f, a]) => `\n      ⛔ ${f} → ${JSON.stringify(a.slice(0, 80))}`).join(""));
{ /* la controprova nei due versi, coi casi COSTRUITI (vedi sopra: scritti a mano, il censimento se li conterebbe) */
  const corpi = ["function vera(){ return 42; }"];
  const ciclo = (ago, sost) => "for (const [a, b] of [[" + JSON.stringify(ago) + ", \"rotta\"]]) t = t." + sost + "(a, b);";
  const viva = classificaAnonime(ciclo("function vera(){ return 42; }", "replace"), corpi);
  const morta = classificaAnonime(ciclo("function SPARITA(){ return 42; }", "replace"), corpi);
  const dati = classificaAnonime("for (const [a, b] of [[" + JSON.stringify("function SPARITA(){ return 42; }") + ", \"x\"]]) console.log(a, b);", corpi);
  dice(viva.prodotto === 1 && viva.orfane.length === 0, "controprova: una tabella anonima viva è riconosciuta come tale");
  dice(morta.orfane.length === 1 && morta.prodotto === 0, "controprova: una tabella anonima SCADUTA viene vista",
    `orfane trovate: ${JSON.stringify(morta.orfane)}`);
  dice(dati.tabelle === 0 && dati.orfane.length === 0, "controprova: una tabella di coppie che il ciclo NON sostituisce non è un'iniezione (non accusa i dati)");
}

/* ⛔ LA CONTROPROVA: un'iniezione inventata deve essere vista. Senza, questo
   file direbbe «zero» anche se il confronto fosse rotto — ed è esattamente
   quello che il controllo esiste per impedire agli altri. */
const finta = "questa stringa non sta in nessun file del prodotto, 08/08";
dice(!testi.some((t) => t.includes(finta)),
  "controprova: una stringa inventata NON viene trovata (se no il confronto è rotto)");

console.log(`\nRisultato iniezioni fresche: ${totali - scadute.length} sul bersaglio su ${totali}`
  + `  ·  ${tabelle.length} tabelle in ${banchi} banchi, ${illeggibili.length} non leggibili da fermi (dichiarati)`
  + `  ·  ${conFile} con il file dichiarato e verificato lì, ${senzaFile} senza`
  + `  ·  ${fuoriVocabolario.length} tabelle di coppie fuori dal vocabolario`
  + `  ·  più ${inline.prodotto + inline.sintetiche + inline.orfane.length} iniezioni INLINE `
  + `(${inline.prodotto} sul prodotto, ${inline.sintetiche} su stringhe del test, ${inline.orfane.length} orfane)`
  + `  ·  più ${anonime.prodotto + anonime.sintetiche + anonime.orfane.length} in ${anonime.tabelle} tabelle ANONIME (${anonime.orfane.length} orfane)`);
process.exit(male ? 1 : 0);
