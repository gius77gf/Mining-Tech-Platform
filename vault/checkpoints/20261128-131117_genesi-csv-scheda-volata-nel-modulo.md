# Checkpoint — 2026-11-28T13:11:17Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
cd5d9a76 (canarino del ciclo 28/11 12:45) — il lavoro è nel commit che contiene questo file.

## Cosa è stato completato
**Genesi — il CSV della scheda volata lo compone il modulo (l'ultimo CSV di B3).**
- `csvSchedaVolata(progetto, kpi)` in `apps/genesi/genesi-data.js`: le 148 righe che stavano nell'`onclick` di
  `btn-scheda-csv`, entrate com'erano. La pagina fa `const csv=csvSchedaVolata(D2, k);` e il messaggio di conferma
  conta le righe del file uscito (`righeDiDatoCsv(csv)`). Tolto un `F=flyrockEst()` che nessuno leggeva.
- Identità provata due volte: nel browser il file scaricato prima e dopo è lo stesso carattere per carattere in
  quattro casi (messaggio compreso); da `node`, coi KPI scritti a mano, esce lo stesso file del browser.
- Prova nuova in `run-kpi` (3276 → 3277), controprovata: 15 difetti rimessi uno per volta, 15 visti.
- Otto prove di sorgente riancorate sul CORPO di `csvSchedaVolata` (`_corpoCsvScheda()` in cima a `run-kpi`),
  nessuna più larga. Tre banchi riancorati (`genesi-csv-fori-disegnati`, `genesi-foro-per-foro`,
  `genesi-foglio-pianta`). `documenti-dimostrazione`: 183 documenti, 41 di Genesi.
- `chi-cita.mjs`: due domande in più (stringhe del corpo nominate nelle suite node; funzioni le cui chiamate una
  regex conta) e il «resto del gestore» preso dalla pagina passata come secondo argomento.

## Verifica (sullo stato committato)
- giro `node` sull'albero con tutto in indice: **47 comandi a posto, 0 caduti, 4544 asserzioni**. Il giro ha segnalato
  un numero vecchio in `docs/STATO_PRODOTTO.md` (4543): corretto, e `numeri-nei-documenti` dà 43/0.
- banchi sulla copia di prova, identica byte per byte agli otto file cambiati (`cmp`): `genesi-csv-fori-disegnati`
  (controprova 7/7), `genesi-foro-per-foro` 71/0 (controprova: 72/72 iniezioni, rosso voluto),
  `genesi-foglio-pianta` 87/0 (controprova OK), `genesi-documenti-che-escono` 101/0 (16/16),
  `genesi-numeri-tranquilli` 40/0 (9/9), `genesi-maglia-assente` 40/0, `genesi-recettore-assente` 19/0,
  `genesi-colonna-progetto` 4/0.
- ⏱️ Il giro di conferma sui 56 banchi di Genesi su una copia del committato parte DOPO questo commit: leggerlo
  fino in fondo (`scratchpad/giro56.log`, `giro56-banchi.txt`).
- Il commit precedente (`645c7ecf`) è confermato: giro 47/0, 4543; 56 banchi su 56 a uscita 0.

## Numeri tracciati (dopo questo commit)
3.779 prove senza rete (3277 + 330 + 83 + 40 + 9 + 8 + 7 + 3 + 22) · giro node 4544 su 47 comandi ·
condivisi 407 su 407 · `genesi-data.js` 233/233 · pagina 162 funzioni · 471 esecuzioni nel browser.

## ⛔ Il buco di ventiquattro ore
Fra il commit `645c7ecf` (27/11 12:23Z) e il canarino `cd5d9a76` (28/11 12:50Z) la sessione è stata ferma: riavvii
del processo, otto avvisi di ciclo consegnati tutti insieme. Nessun lavoro in quelle ore. Detto al fondatore in
conversazione il 28/11.

## Prossimo passo atomico
Di B3 resta nella pagina il **FOGLIO stampabile** (`btn-report`, gestore di 233 righe, 103 di codice, riga ~4184 di
`apps/genesi/genesi.html`). Misura già fatta (scratchpad `foglio/`, da rifare se lo scratchpad è sparito —
`node apps/deepwork-id/tests/chi-cita.mjs <corpo> apps/genesi/genesi.html`): dalla pagina il corpo prende
`computeKPI()`, `flyrockEst()`, `selEsplosivo()`, `selInnesco()`, `selRoccia()`, `micDaMostrare()`, `ppvSite()`,
`window.innerWidth`, `_ricCampo` (stato della riconciliazione con Campo) e `new Date().toLocaleString('it-IT')`;
tutto il resto (`measureGeom2D`, `esc`, `gnum`, `gfix`, `_ricPlur`, i tre disegni) è già nel modulo.
Disegno: `foglioReportVolata(progetto, daPagina)` che restituisce l'HTML, con `daPagina = { k, F, E, I, R, mic,
sito, larghezza, campo, generato }`; nella pagina restano `genMaglia2D()`/`computeSeq2D()`, `window.open`,
`document.write`, `print` e i due messaggi. PRIMA di scrivere: (1) `chi-cita` sul corpo, tutte e tre le domande;
(2) lanciare `run-kpi` e `iniezioni-fresche` su una copia col trasloco fatto — sono loro il giudice; (3) identità:
l'HTML scritto nella finestra prima e dopo, carattere per carattere (tolta la riga «Generato il»), in almeno
quattro casi, come fa `scratchpad/scheda/csvdue.mjs` per il CSV; (4) `toLocaleString` gira diverso in Node e nel
browser: la data la passa la pagina, già formattata. Porte per i lanci a mano: 9401 e oltre.

## Blocchi (fermi al fondatore, non toccare)
Decisioni 28, 33, 34 (decoder LAZ: il classificatore ha negato l'esecuzione del pacchetto scaricato), 35, 36, 37 in
`docs/DECISIONI_WEEKEND.md`; 32 rimandata. Id del foro nel piano CSV (condiviso, fuori mandato). Riattivazione del
workflow del canarino su `main`: solo via PR e solo se autorizzata.
