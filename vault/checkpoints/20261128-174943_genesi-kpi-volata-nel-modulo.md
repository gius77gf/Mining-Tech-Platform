# Checkpoint — 2026-11-28T17:49:43Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Task completato
**Genesi — i numeri della volata salgono nel modulo (fetta di B3).** `computeKPI()` della pagina (135 righe) è ora
`kpiVolata(progetto, { esplosivo, roccia, sito })` in `apps/genesi/genesi-data.js`; nella pagina resta una riga.
Formule non toccate: corpo di prima contro funzione nuova su 20.000 progetti a caso, zero differenze (e la prima
fixture non esercitava mai il limite di norma: corretta guardando il conto dei rami toccati).
Due guardie per chi chiama senza catalogo (prima: `ppv` e `fly` NaN con `flyCalcolabile` vera): senza legge di
sito vale la stima dalla litologia; `stimaGittata` senza UCS risponde «non calcolabile» (`FLY_SENZA_UCS`).
`run-kpi` 3281 → 3283; controprova 18 su 18; undici prove di sorgente riancorate; tre iniezioni di
`genesi-foro-per-foro` portate dalla pagina al modulo. Modulo di Genesi 238/238, condivisi 412/412.
In coda a `docs/RICERCA_CONTINUA_GENESI.md`: la metà sul mondo sull'indice di uniformità di Cunningham — TUTTA di
seconda mano (nessun testo primario letto), dichiarata tale: candidati, non fonte.

## Verifiche
- giro `node`: 47 comandi a posto, 0 caduti (4552 asserzioni). ⚠️ Al primo lancio è caduto `numeri-nei-documenti`:
  avevo aggiunto due voci aperte alla roadmap senza metterle nell'indice «Le voci APERTE, per nome». Corretto.
- browser, sull'albero di lavoro: `genesi-foro-per-foro` 214/0 e controprova (72/72 iniezioni, 122 rossi voluti),
  `genesi-documenti-che-escono` 101/0, `genesi-numeri-tranquilli` 40/0, `genesi-campi-assenti` 64/0,
  `genesi-recettore-assente` 19/0, `genesi-locale` 32/0, `genesi-csv-fori-disegnati` 4/0,
  `genesi-foglio-in-cava` 55/0, `genesi-colonna-progetto` 71/0.
- ⏳ I 58 banchi di Genesi sulla copia del committato NON sono ancora stati rifatti dopo `e1f1368f`: vanno lanciati
  DA SOLI dopo l'unità qui sotto (coprono `6363e85a`, `c9ee59c8`, questo commit e il prossimo).

## Hash
Il commit di questa unità è quello che contiene questo file. Commit precedente: `c9ee59c8`.

## Misurato e NON ancora corretto (prossima unità, K5)
Con una volata salvata con la carica scritta a mano (`kgAuto:false`) e UN valore illeggibile, la pagina all'apertura
dice «finché manca, i numeri che dipendono da lui restano "non calcolabile"» e poi (sonda `scratchpad/k5/sonda.mjs`):
- **diametro `null`** → CSV della scheda e foglio stampano **«6 / 28 / 93 cm»**, «calcolata (Kuz-Ram / Rosin-Rammler)»
  (sano: 13 / 28 / 50). `14·B/diam` va a infinito e il clamp lo chiude sul minimo 0,7.
- **borraggio `null`** → foglio «Non calcolabile — . », CSV con la ragione vuota.
- **sottoperforazione `null`** → «12 / 28 / 53 cm» dichiarati calcolati (contata zero da un `||0`).
- ⚠️ Con la carica AUTOMATICA il difetto non esce: la carica stessa diventa illeggibile e spegne tutto (la ragione
  però nomina «la carica per foro», non il campo che manca davvero). E con sub `null` la carica automatica viene
  52 kg invece di 58 (`caricaForoDaGeometria` conta la sub zero): è un secondo difetto, da misurare a parte.

## Prossimo passo atomico
K5 — l'indice di uniformità in un posto solo. Pronto in `scratchpad/kpi/`: `patchK5.py` (modulo:
`INDICE_SENZA_CONTO` + `indiceUniformita`, usata da `kpiVolata` e da `buildSim` nella pagina; `fragChe` porta la
ragione) e `patchK5b.py` (prove: run-kpi 3283 → 3284). Sulla copia `finto7`: identità con le due copie vecchie
(`abkpi5.mjs`: 0 differenze non attese su 20.000; `absim.mjs`: 0 su 50.000), controprova 14 su 14 (`controK5.py`).
Da fare: (1) promuovere la sonda a banco `apps/deepwork-id/tests/browser/genesi-indice-uniformita.mjs` con la sua
controprova, registrarlo in `tutti.mjs`; (2) applicare le due patch all'albero; (3) numeri (`numeri.py`), spuntare
la voce di roadmap «l'indice di uniformità: tre ingressi che non si leggono» e toglierla dall'indice delle voci
aperte; (4) giro `node`, banchi, commit; (5) i 58 banchi DA SOLI su `wt61`.

## Blocchi
Nessuno nuovo. «Un prezzo non scritto costa zero» è una voce aperta da misurare: tocca un numero di soldi.
