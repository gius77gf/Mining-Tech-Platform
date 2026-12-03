# Checkpoint — 2026-11-28T17:02:10Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Task completato
**Genesi — la stima della gittata sale nel modulo (fetta di B3).** `flyrockEst()` della pagina è ora
`stimaGittata(progetto, { esplosivo, roccia })` in `apps/genesi/genesi-data.js`; nella pagina resta una riga che
passa le due scelte di catalogo. Formule non toccate: corpo di prima contro funzione nuova su 20.000 progetti a
caso, zero differenze. Prova nuova in `run-kpi` (3279 → 3280), controprova 13 su 13.

## Verifiche
- giro `node`: 47 comandi a posto, 0 caduti (totale 4549).
- browser, sull'albero di lavoro: `genesi-campi-assenti` 64/0 e controprova (21/21 iniezioni, 29 rossi voluti),
  `genesi-recettore-assente` 19/0, `genesi-numeri-tranquilli` 40/0, `genesi-foglio-in-cava` 55/0,
  `genesi-foro-per-foro` 214/0, `genesi-documenti-che-escono` 101/0.
- ✅ i 58 banchi di Genesi sulla copia di `e1f1368f` (conferma anche `d2386861`): 58 a uscita zero.

## Hash
Il commit di questa unità è quello che contiene questo file (messaggio «Genesi: la stima della gittata sale nel modulo»).
Commit precedente: `e1f1368f`.

## Pronto in scratchpad, NON ancora nell'albero (rifare da qui se lo scratchpad sparisce)
Cartella `scratchpad/kpi/`: le patch sono script Python a sostituzione esatta, da applicare in ordine.
1. **K3 — la pagina non importa i 24 nomi che non usa**: `patchK3.py` (pagina) + `patchK3b.py` (run-kpi: aiuto
   `_importScostatiG`, sette prove «la pagina importa tutte e N» portate a «importato === usato», prova generale).
   Sulla copia: run-kpi 3281/0, controprova 4 su 4. Testo di roadmap: `roadmapK3.txt`.
2. **K4 — `computeKPI` sale nel modulo come `kpiVolata(progetto, { esplosivo, roccia, sito })`**: `patchK4.py`,
   `patchK4b.py`, `patchK4c.py`, `patchK4d.py`, `patchK4e.py`, `patchK4f.py`. Sulla copia: run-kpi 3283/0,
   identità su 20.000 progetti (`abkpi.mjs`), controprova 18 su 18 (`controK4.py`), `iniezioni-fresche` 894/894.
   Testo di roadmap: `roadmapK4.txt` (con due voci aperte trovate strada facendo).

## Prossimo passo atomico
1. Applicare K3 all'albero vero (`python3 patchK3.py <radice>`, `patchK3b.py`), numeri nei documenti
   (3280 → 3281), roadmap, giro `node`, un banco di fumo nel browser (`genesi-struttura`), commit.
2. Applicare K4 (sei patch in ordine), numeri (3283; modulo 237 funzioni; condivisi +1), roadmap, giro `node`,
   nel browser `genesi-foro-per-foro` (+controprova), `genesi-documenti-che-escono`, `genesi-numeri-tranquilli`,
   `genesi-campi-assenti`, `genesi-recettore-assente`, `genesi-locale`, commit.
3. Poi i 58 banchi di Genesi DA SOLI su una worktree nuova (`wt61`).
4. Poi misurare nel browser l'indice di uniformità (diametro illeggibile → «6 / 28 / 93 cm» dichiarati calcolabili;
   borraggio illeggibile → ragione vuota) e il prezzo non scritto che costa zero.

## Blocchi
Nessuno nuovo. Restano ferme al fondatore le decisioni 28, 33, 34, 35, 36, 37 di `docs/DECISIONI_WEEKEND.md`.
`docs/RICERCA_CONTINUA_genesi.md` ha una sezione nuova (indice di uniformità, tutta di seconda mano): non è in
questo commit, va riletta prima.
