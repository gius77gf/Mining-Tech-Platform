# Checkpoint — 2026-11-28T17:15:01Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Task completato
**Genesi — la pagina non importa più i 24 nomi che non usa.** Tolti dagli `import` di `apps/genesi/genesi.html`
i residui dei traslochi di B3; sette prove che li PRETENDEVANO («la pagina importa tutte e sette») ora pretendono
che «importato» e «usato» diano la stessa risposta nome per nome (`_importScostatiG` in `run-kpi.mjs`), e una
prova nuova lo pretende su tutti gli import della pagina. `run-kpi` 3280 → 3281. Controprova 4 su 4.

## Verifiche
- giro `node`: 47 comandi a posto, 0 caduti (4550 asserzioni); `sintassi-pagine` e `nomi-liberi` dentro il giro.
- browser: `genesi-struttura` 18/0 sull'albero di lavoro (la pagina parte).

## Hash
Il commit di questa unità è quello che contiene questo file. Commit precedente: `6363e85a`.

## Prossimo passo atomico
K4 — `computeKPI` sale nel modulo come `kpiVolata`. Le patch sono in `scratchpad/kpi/`: applicare in ordine
`patchK4.py`, `patchK4b.py`, `patchK4c.py`, `patchK4d.py`, `patchK4e.py`, `patchK4f.py` con la radice
dell'albero come argomento; `cmp` con `scratchpad/kpi/finto6` (pagina, modulo, run-kpi, genesi-foro-per-foro);
numeri con `numeri.py` (3.783 → 3.785, run-kpi 3281 → 3283, giro 4550 → 4552 da confermare; modulo di Genesi
236 → 237 funzioni e i condivisi di conseguenza: lo dice `numeri-nei-documenti`); voce di roadmap in
`roadmapK4.txt` (`roadmap.py`); giro `node`; nel browser `genesi-foro-per-foro` (+`--controprova`),
`genesi-documenti-che-escono`, `genesi-numeri-tranquilli`, `genesi-campi-assenti`, `genesi-recettore-assente`,
`genesi-locale`; commit. Poi i 58 banchi di Genesi DA SOLI su `wt61`.
Se lo scratchpad non c'è più: rifare il trasloco da capo con `node apps/deepwork-id/tests/chi-cita.mjs` sul corpo
di `computeKPI` (righe della pagina da `function computeKPI(){` alla prima graffa a colonna zero).

## Blocchi
Nessuno nuovo.
