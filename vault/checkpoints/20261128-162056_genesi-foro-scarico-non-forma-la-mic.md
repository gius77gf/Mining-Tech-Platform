# Checkpoint — 2026-11-28T16:20:56Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
d2386861 — il lavoro è nel commit che contiene questo file.

## Cosa è stato completato
**Genesi — un foro scarico non «forma» la MIC.** (solo `apps/genesi/genesi-data.js` e le prove)
- `_finestreDiCarica` dà a ogni finestra anche `carichi` (i fori con carica > 0) accanto a `dentro`;
  `finestraDellaMic` nomina i carichi, dice i LORO tempi, conta i gruppi sui carichi e porta `scarichi`;
  `_indiciNellaMic` (cerchi e fondo arancio) lavora sui carichi; `fraseFinestraMic` dice «Nessun foro è carico.» a
  MIC zero e «…parte anche un foro scarico, che non conta» quando ce n'è uno nella finestra.
- Il NUMERO della MIC non è cambiato: 6.000 volate a caso prima contro dopo, 0 differenze (`Object.is`); senza
  scarichi la descrizione è identica (0 su 2.765); con scarichi prima 723 nominavano uno scarico e 625 lo
  cerchiavano, dopo 0 e 0 (`scratchpad/kpi/ab.mjs`).
- Prove in `run-kpi` dentro la prova esistente sulla frase (il totale resta 3279): 12 difetti rimessi, 12 visti.
- Due iniezioni di banco riancorate (`genesi-foglio-pianta`, `genesi-pianta-schermo`).

## Verifica
- giro `node` con tutto in indice: **47 comandi a posto, 0 caduti, 4548 asserzioni**.
- nel browser, sull'albero: `genesi-foglio-pianta` 87/0 (controprova OK, 263/45), `genesi-pianta-schermo` 148/0
  (controprova dei dettagli OK), `genesi-numeri-tranquilli` 40/0, `genesi-documenti-che-escono` 101/0.
- uno scatto guardato: un terzo foro, scarico, portato nella finestra dei fori 6 e 7 — non è cerchiato, e il
  messaggio dice «Nella stessa finestra parte anche un foro scarico, che non conta».
- ⏱️ Dopo questo commit: giro di conferma sui 58 banchi su una copia del committato
  (`scratchpad/giro60-banchi.txt`). Conferma insieme questo commit e il precedente (`d2386861`), il cui giro di
  conferma non è stato lanciato da solo per non tenere fermo il browser due volte: se cade qualcosa, si bisecca.

## Numeri tracciati (invariati)
3.781 prove senza rete · giro node 4548 su 47 comandi · condivisi 409 su 409 · `genesi-data.js` 235/235 ·
pagina 161 funzioni · 475 esecuzioni nel browser da 218 file.

## Prossimo passo atomico
1. Leggere `scratchpad/giro60-banchi.txt` (58 banchi, attesi a 0).
2. **K2 — la stima della gittata, PRONTA in `scratchpad/kpi/finto4`** (patch nell'ordine: `patchK2.py`, `patchK2b.py`,
   `patchK2c.py`, `patchK2d.py`; scritte contro lo stato di QUESTO commit — `finto4` = `d2386861` + le patch M + K2,
   quindi sull'albero si applicano solo le quattro K2). `flyrockEst` sale come `stimaGittata(progetto, { esplosivo,
   roccia })`; identica al corpo di prima su 20.000 progetti a caso (`abfly.mjs`); prova nuova (`run-kpi` → 3280)
   controprovata 13 su 13 — due difetti NON erano visti alla prima stesura (lo sgombero nel ramo senza spalla, e
   l'esponente del face burst, che nei casi scelti non governava mai): aggiunti i due casi. `genesi-campi-assenti`
   riancorato sul modulo (`SPALLA` è un nome della pagina: nell'iniezione il 3 è scritto per esteso). Da fare:
   applicare (`cmp` con `finto4`), `iniezioni-fresche`, nel browser `genesi-campi-assenti` (+controprova),
   `genesi-recettore-assente`, `genesi-numeri-tranquilli`, `genesi-foglio-in-cava`, numeri (3.782, 4549, 410, 236),
   roadmap, checkpoint, commit.
3. Poi: i 24 import inutili della pagina (`scratchpad/kpi/inutili.mjs`); «5 m» sotto la navigazione a 390 px;
   `computeKPI` (B3).

## Blocchi (fermi al fondatore, non toccare)
Decisioni 28, 33, 34, 35, 36, 37 in `docs/DECISIONI_WEEKEND.md`; 32 rimandata. Id del foro nel piano CSV
(condiviso, fuori mandato). Riattivazione del workflow del canarino su `main`: solo via PR e solo se autorizzata.
