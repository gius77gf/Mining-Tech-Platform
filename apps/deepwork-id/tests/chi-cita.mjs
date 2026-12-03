/* NON VA IN npm test: è una MISURA — stampa chi cita un pezzo di codice e non fallisce mai (esce 0 anche se trova)
   ════════════════════════════════════════════════════════════════════════════════════════════
   Uso: node apps/deepwork-id/tests/chi-cita.mjs <file con il corpo che si vuole spostare> [<la pagina che lo contiene, o un file col RESTO del gestore>]

   PERCHÉ ESISTE (27/11). Portando nel modulo tre pezzi di Genesi che vivevano nella pagina (fette di
   B3), per tre volte di fila il «contare PRIMA le iniezioni che citano quelle righe» è stato fatto
   cercando QUATTRO o SETTE righe a campione — e ogni volta quella che contava non era nel campione.
   L'ha sempre detto `iniezioni-fresche`, prima del commit; ma una regola che si applica a mano, a
   campione, è una regola che non si applica. Questo fa la domanda su OGNI riga del corpo e su ogni
   suo pezzo fra due virgole, in tutti i file di prova.

   CHE COSA DICE E CHE COSA NO.
     · dice quali file di prova contengono, alla lettera, una riga o un pezzo del corpo: sono le
       iniezioni di controprova e le asserzioni sul sorgente da riancorare DOPO il trasloco;
     · NON dice chi usa, più in là nello stesso gestore, i NOMI che il corpo dichiara (`const X=`):
       quelli li stampa in fondo, da cercare a mano nel resto del gestore. Il 27/11 due messaggi di
       conferma contavano ancora un array traslocato — uno moriva, l'altro (per un omonimo globale)
       diceva «— referti» senza nessun errore.
       ⏱️ 27/11, quarta fetta (il CSV della scheda volata): se si passa un SECONDO file col resto del
       gestore, quella ricerca la fa lui, sul codice senza commenti, e stampa i nomi che vi ricompaiono.

   LE DUE DOMANDE AGGIUNTE ALLA QUARTA FETTA, perché la prima da sola ne aveva lasciate fuori OTTO.
   Le citazioni «alla lettera» prendono le iniezioni dei banchi; ma `run-kpi` guarda il sorgente con
   delle ESPRESSIONI REGOLARI, e una riga citata in una regex è scritta con le sfuggite — alla lettera
   non combacia mai. Sulla scheda volata sono rimaste fuori otto asserzioni, trovate solo lanciando la
   suite sulla copia. Adesso:
     · ogni STRINGA scritta nel corpo (da otto caratteri in su: «Esito MIC» ne ha nove) si cerca nelle suite `node`: è così
       che una regex nomina una riga (`/Esito costo/`, `/\['Esito distanza recettore'/`);
     · ogni FUNZIONE chiamata nel corpo si cerca nella forma con cui una regex ne CONTA le chiamate
       (`costoVolata\s*\(`, `metriPerforati\(`): spostando il corpo quel conto cambia.
   Tutt'e due sono candidati, non verdetti: una stringa nominata può essere una prova di COMPORTAMENTO
   che resta giusta. Si guardano una per una; la suite sulla copia resta il giudice.
   I commenti del corpo si tolgono con `senzaCommenti` (lo stesso di `run-stile`): la prima stesura
   guardava solo come COMINCIA la riga, e le code dei commenti («per sbaglio.») finivano fra i pezzi. */
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { senzaCommenti, classifica, DENTRO } from "./tokenizza.mjs";
const QUI = dirname(fileURLToPath(import.meta.url));
const dove = process.argv[2];
if (!dove) { console.log("uso: node chi-cita.mjs <file con il corpo>"); process.exit(0); }
const corpoIntero = readFileSync(dove, "utf8");
const corpo = senzaCommenti(corpoIntero);      // i pezzi si prendono dal CODICE: le frasi dei commenti non le cita nessuna iniezione
const pezzi = new Set();
for (const riga of corpo.split("\n")) {
  const r = riga.trim();
  /* ⚠️ nessun filtro «sembra codice»: la prima stesura voleva almeno un `=`, `(`, `;` o `:` e saltava la riga
     `['Fori con valori propri',_fpA.fori,_fpB.fori],` — proprio una delle due che un banco citava */
  if (r.length < 12) continue;
  pezzi.add(r);
  for (const q of r.split(/,\s+(?=[a-zA-Z_\[\]'"`]+[:=(\[])/)) if (q.trim().length >= 16) pezzi.add(q.trim());
}
const ordinati = [...pezzi].sort((a, b) => b.length - a.length);
const file = [...readdirSync(QUI).filter((f) => f.endsWith(".mjs")).map((f) => join(QUI, f)), ...readdirSync(join(QUI, "browser")).filter((f) => f.endsWith(".mjs")).map((f) => join(QUI, "browser", f))]
  .filter((f) => !f.endsWith("chi-cita.mjs"));
let citazioni = 0; const chi = new Set();
for (const f of file.sort()) {
  const t = readFileSync(f, "utf8"), visti = [];
  for (const p of ordinati) {
    if (visti.some((v) => v.includes(p))) continue;          // un pezzo dentro una riga già trovata non si ridice
    let i = t.indexOf(p);
    while (i >= 0) { console.log(`${f.slice(QUI.length + 1)}:${t.slice(0, i).split("\n").length} cita «${p.slice(0, 100)}»`); citazioni++; chi.add(f); i = t.indexOf(p, i + p.length); }
    if (t.includes(p)) visti.push(p);
  }
}
/* ── la domanda ROVESCIATA (28/11, quinta fetta: il foglio stampabile). Cercare le righe del corpo nei file di prova
   trova una citazione solo se è una riga INTERA, o un pezzo fra due virgole. Ma un'iniezione cita spesso un
   pezzo qualunque di una riga lunga (il foglio ha righe da mille caratteri): sul foglio la domanda diritta trovava
   12 citazioni in 3 file. Rovesciata — ogni STRINGA scritta in un file di prova, cercata dentro il corpo — non
   dipende da dove la riga è stata tagliata. Si guardano le stringhe (e le regex) da 14 caratteri in su. */
/* ⚠️ Le stringhe si prendono con la SCANSIONE di `tokenizza.mjs` (`classifica`), non con un'espressione regolare:
   la prima stesura le cercava con una regex su tutto il file e perdeva la fase al primo apostrofo di un commento
   — trovava «genesi-data.js» in dieci file e NON le tre iniezioni di `genesi-foglio-pianta` che la domanda diritta
   vedeva. È la lezione della scansione che perdeva la fase, rifatta in piccolo. Con `classifica` ogni tratto
   DENTRO una stringa o una regex è un pezzo; le sfuggite si sciolgono (anche quelle di una regex: `\(` → `(`),
   così entra anche una riga citata da un'asserzione di `run-kpi`. */
const sciogli = (t) => t.replace(/\\([\s\S])/g, (_, c) => (c === "n" ? "\n" : c === "t" ? "\t" : c));
let rovesciate = 0; const chiRov = new Map();
for (const f of file.sort()) {
  const t = readFileSync(f, "utf8"), tipo = classifica(t), viste = new Set();
  for (let a = 0; a < t.length; a++) {
    if (tipo[a] !== DENTRO) continue;
    let b = a; while (b < t.length && tipo[b] === DENTRO) b++;
    /* la scansione dà DENTRO anche al delimitatore che CHIUDE (non a quello che apre): si toglie, se no nessuna stringa combacia */
    const grezza = t.slice(a, /['"`\/]/.test(t[b - 1]) ? b - 1 : b), st = sciogli(grezza); const riga = t.slice(0, a).split("\n").length; a = b;
    if (st.trim().length < 14 || viste.has(st) || !(corpoIntero.includes(st) || corpoIntero.includes(grezza))) continue;
    viste.add(st); rovesciate++;
    /* una stringa che sta solo in un COMMENTO del corpo non è un'iniezione: si dichiara, così l'elenco si legge in fretta
       (sul foglio stampabile «genesi-data.js», citato in un commento, compariva in dieci file) */
    const soloCommento = !(corpo.includes(st) || corpo.includes(grezza));
    chiRov.set(f, [...(chiRov.get(f) || []), `${riga}: «${st.replace(/\n/g, "⏎").slice(0, 90)}»${soloCommento ? "   (solo in un commento del corpo)" : ""}`]);
  }
}
console.log("\n— DOMANDA ROVESCIATA: stringhe dei file di prova che stanno dentro il corpo (iniezioni e ancore da riancorare) —");
for (const [f, righe] of chiRov) { console.log(`${f.slice(QUI.length + 1)} · ${righe.length}`); for (const r of righe) console.log("    " + r); }
console.log(`stringhe dei file di prova trovate nel corpo: ${rovesciate} in ${chiRov.size} file`);
/* ── seconda domanda: le STRINGHE del corpo nominate nelle suite node (è così che una regex cita una riga) */
const suiteNode = file.filter((f) => !f.includes("/browser/"));
const stringhe = [...new Set([...corpo.matchAll(/'((?:[^'\\\n]|\\.){8,})'|"((?:[^"\\\n]|\\.){8,})"/g)].map((m) => m[1] || m[2]))];
let nominate = 0;
console.log("\n— stringhe del corpo nominate nelle suite node (asserzioni sul SORGENTE da guardare una per una) —");
for (const st of stringhe) {
  const dove2 = [];
  for (const f of suiteNode) { const righe = readFileSync(f, "utf8").split("\n"); righe.forEach((r, i) => { if (r.includes(st)) dove2.push(`${f.slice(QUI.length + 1)}:${i + 1}`); }); }
  if (dove2.length) { nominate++; console.log(`«${st.slice(0, 70)}» → ${dove2.slice(0, 6).join(" · ")}${dove2.length > 6 ? ` · e altre ${dove2.length - 6}` : ""}`); }
}
/* ── terza domanda: le FUNZIONI chiamate nel corpo, cercate nella forma con cui una regex ne conta le chiamate */
const chiamate = [...new Set([...corpo.matchAll(/(?<![\w$.])([A-Za-z_$][\w$]*)\s*\(/g)].map((m) => m[1]))].filter((n) => !/^(if|for|while|switch|return|function|catch|typeof|new)$/.test(n));
let contate = 0;
console.log("\n— funzioni del corpo le cui CHIAMATE una regex conta o cerca (spostando il corpo il conto cambia) —");
for (const n of chiamate) {
  const dove3 = [];
  for (const f of suiteNode) { const righe = readFileSync(f, "utf8").split("\n"); righe.forEach((r, i) => { if (r.includes(n + "\\(") || r.includes(n + "\\s*\\(")) dove3.push(`${f.slice(QUI.length + 1)}:${i + 1}`); }); }
  if (dove3.length) { contate++; console.log(`${n}( → ${dove3.slice(0, 8).join(" · ")}${dove3.length > 8 ? ` · e altre ${dove3.length - 8}` : ""}`); }
}
/* ── i nomi dichiarati: `const a=…, _b=…` dichiara DUE nomi, e il secondo non ha la parola `const` davanti */
const nomi = [...new Set([...[...corpo.matchAll(/\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/g)].map((m) => m[1]), ...[...corpo.matchAll(/,\s*([A-Za-z_$][\w$]*)\s*=(?!=)/g)].map((m) => m[1])])];
console.log(`\npezzi cercati: ${pezzi.size} · file letti: ${file.length} · citazioni alla lettera: ${citazioni} in ${chi.size} file · stringhe del corpo: ${stringhe.length}, nominate nelle suite node: ${nominate} · funzioni chiamate: ${chiamate.length}, con le chiamate contate da una regex: ${contate}`);
const resto = process.argv[3];
if (resto) {
  /* ⚠️ il secondo file può essere la PAGINA INTERA: se contiene il corpo alla lettera, il «resto del gestore» si prende
     da lì — dalla fine del corpo alla prima `};` a colonna zero. Un estratto fatto a mano si tronca (il 27/11 il mio
     finiva prima del messaggio di conferma, e `rows` — che lì veniva contata — non risultava). */
  const tutto = readFileSync(resto, "utf8"), k = tutto.indexOf(corpoIntero);
  const fineGestore = k < 0 ? -1 : tutto.indexOf("\n};\n", k + corpoIntero.length);
  const codice = senzaCommenti(k < 0 ? tutto : tutto.slice(k + corpoIntero.length, fineGestore < 0 ? tutto.length : fineGestore));
  console.log(k < 0 ? "(il secondo file NON contiene il corpo alla lettera: lo leggo tutto come «resto»)" : `(il corpo sta nel secondo file: guardo i ${codice.length} caratteri di codice fra la sua fine e la chiusura del gestore)`);
  const usati = nomi.filter((n) => new RegExp("(?<![\\w$.])" + n.replace(/[$]/g, "\\$&") + "(?![\\w$])").test(codice));
  console.log(`nomi dichiarati nel corpo: ${nomi.join(", ") || "nessuno"}\n⛔ di questi, RICOMPAIONO nel resto del gestore (${resto.split("/").pop()}): ${usati.length ? usati.join(", ") : "nessuno"}`);
} else console.log(`nomi dichiarati nel corpo, da cercare nel resto del gestore (passa il file come secondo argomento, o cercali a mano): ${nomi.length ? nomi.join(", ") : "nessuno"}`);
