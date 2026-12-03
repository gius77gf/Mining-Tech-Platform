# Checkpoint — 2026-11-28T19:25:28Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Task completato
**Genesi — la mediana c'è anche quando la curva no.** Visto GUARDANDO uno scatto a 390 px della riconciliazione con
il borraggio illeggibile: la riga diceva «X50 pezzatura — 28 cm» e l'avviso sotto «La pezzatura prevista non c'è…
lo scostamento non si calcola e nel CSV la cella del previsto resta vuota» — due frasi false (lo scarto si calcolava).
L'avviso stava su `!k.fragCalcolabile` (la curva intera) mentre la schermata usa solo x50; e con le guardie su
diametro e sottoperforazione messe la mattina usciva in più casi di prima.
- pagina (`apps/genesi/genesi.html`): l'avviso della riconciliazione chiede `prev.x50===null` (id `ric-x50-manca`);
- modulo (`csvSchedaVolata`): «Esito frammentazione; x50 calcolata (Kuz-Ram), x20 e x80 non calcolabili» (con la
  virgola: il punto e virgola è il separatore e metteva la cella fra virgolette — l'ha detto il banco);
- modulo (`foglioReportVolata`): «— / 28 / — cm» e poi «x20 e x80 non calcolabili — ragione»;
- quando la mediana non c'è (manca la carica) tutto resta «non calcolabile».
`run-kpi` 3285 → 3286; il tappeto giudica ora la TESTA di una riga diventata «non calcolabile» (più severo).
`genesi-indice-uniformita.mjs`: apre la riconciliazione, scrive 30 cm e legge lo scarto — 35/35; controprova 7/7
iniezioni, 9/9 righe mirate.

## Verifiche
- giro `node`: 47 comandi a posto, 0 caduti (4556); `iniezioni-fresche` 901/901; `documenti-dimostrazione` 196/196.
- browser, albero di lavoro: `genesi-indice-uniformita` 35/0 (+controprova), `genesi-colonna-progetto` 71/0,
  `genesi-campi-assenti` 64/0, `genesi-foglio-in-cava` 55/0, `genesi-documenti-che-escono` 101/0,
  `genesi-numeri-tranquilli` 40/0, `genesi-csv-fori-disegnati` 4/0, `genesi-foro-per-foro` 214/0,
  `genesi-recettore-assente` 19/0.
- ⏳ i 59 banchi di Genesi sulla copia del committato: rifatti per `082f58e9`; dopo ci sono `352d6199` (tre righe
  del foglio) e questo commit (riconciliazione, esito CSV, cella del foglio). DA LANCIARE da soli su `wt62`.

## Hash
Il commit di questa unità è quello che contiene questo file. Precedente: `7fbd3e9d`.

## Prossimo passo atomico
1. `git worktree add --detach <scratchpad>/wt62 HEAD` e i 59 `genesi-*.mjs` uno alla volta con `DW_RADICE`.
2. Mentre girano (solo node o letture): il riquadro «Granulometria prevista» del 3D (`#fragchip`). Nello scatto del
   3D con il borraggio illeggibile il riquadro NON era visibile e il suo testo diceva «n=1.69 · x20 14 · x50 27 ·
   x80 45» — numeri della simulazione di partenza, non del progetto aperto. Capire QUANDO la scena 3D si riallinea al
   progetto 2D (la funzione che scrive `P.holes = D2.holes.map(…)`, vicino a `tDet:h.tDet||0`) e quando il riquadro
   si mostra; poi misurare nel browser: progetto col borraggio illeggibile → 3D → il riquadro dice «non calcolabile»
   con la ragione (`frag.che` porta ora quella dell'indice)?
3. La ragione sbagliata della carica automatica.
4. B3: `computeSeq2D`, `_legendaRighe`, `badge`, `capienzaFrase`.

## Blocchi
Nessuno nuovo. Ferme al fondatore le decisioni 28, 33, 34, 35, 36, 37, 38.
