# Checkpoint — 2026-11-28T15:58:28Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
bfd7193b — il lavoro è nel commit che contiene questo file.

## Cosa è stato completato
**Genesi — «che cosa fare di una MIC» sale nel modulo (fetta di B3).**
- `micDaMostrareDi(progetto)` in `apps/genesi/genesi-data.js` (com'era `micDaMostrare()`, con `micFinestra` al posto di
  `computeMIC()`); nella pagina `function micDaMostrare(){ return micDaMostrareDi(D2); }`; `computeMIC()` tolta (la
  chiamava solo lei — decisione del 15/09 rispettata e resa più stretta, annotata nella prova); sei import inutili tolti.
- Prova nuova in `run-kpi` (3278 → 3279), controprovata 13 su 14 (il quattordicesimo è una doppia protezione
  dichiarata). Quattro prove di sorgente riancorate con `_corpoDelModulo("micDaMostrareDi")`.
- `genesi-recettore-assente`: due iniezioni riancorate sul modulo.

## Verifica
- giro `node` con tutto in indice: **47 comandi a posto, 0 caduti, 4548 asserzioni**, numeri dei documenti a posto.
- sulla copia di prova, identica (`cmp`) ai quattro file cambiati: `genesi-recettore-assente` 19/0 (controprova:
  15/15 iniezioni, 16 KO voluti), `genesi-numeri-tranquilli` 40/0, `genesi-foglio-pianta` 87/0,
  `genesi-pianta-schermo` 148/0, `genesi-documenti-che-escono` 101/0, `genesi-foglio-in-cava` 55/0,
  `genesi-campi-assenti` 64/0.
- Il commit precedente (`bfd7193b`) è confermato: 58 banchi di Genesi su 58 a uscita 0, compresi i due nuovi e
  `genesi-timeline-play-scrub` (13/0).
- ⏱️ Dopo questo commit: giro di conferma sui 58 banchi su una copia del committato (`scratchpad/giro59-banchi.txt`).

## Numeri tracciati (dopo questo commit)
3.781 prove senza rete (3279 + 330 + 83 + 40 + 9 + 8 + 7 + 3 + 22) · giro node 4548 su 47 comandi ·
condivisi 409 su 409 · `genesi-data.js` 235/235 · pagina **161** funzioni · 475 esecuzioni nel browser da 218 file.

## Prossimo passo atomico
Due unità sono PRONTE in copia di prova (`scratchpad/kpi/`), verificate con `node`, da portare una per volta:
1. **I fori scarichi e la MIC** (`patchM.py` + `patchM2.py`, `controM.py`, `ab.mjs`). Difetto vero in una cosa scritta
   il 27/11: un foro SCARICO che parte nella finestra della MIC veniva nominato fra quelli che la «formano», veniva
   cerchiato, e la finestra accanto con gli stessi fori carichi contava come «un altro gruppo»; con MIC a zero la
   frase diceva «la forma il foro 1…». Su 6.000 volate a caso: il NUMERO non cambia mai (0 differenze), senza scarichi
   la descrizione è identica (0 su 2.765), con scarichi prima 723 nominavano uno scarico e 625 lo cerchiavano, dopo
   0 e 0. Dodici difetti rimessi, dodici visti. Da fare: applicare sull'albero (`cmp` con `kpi/finto3`), nel browser
   `genesi-foglio-pianta` e `genesi-pianta-schermo` (+ controprove), uno scatto con uno scarico nella finestra,
   `documenti-dimostrazione`, numeri, checkpoint, commit.
2. **K2 — la stima della gittata** (`patchK2.py` + `patchK2b.py`, `abfly.mjs`): `flyrockEst` sale come
   `stimaGittata(progetto, { esplosivo, roccia })`; identica al corpo di prima su 20.000 progetti a caso; quattro prove
   di sorgente già riancorate (3279/0 sulla copia `kpi/finto4`). MANCANO: la prova nuova con controprova, l'iniezione
   di `genesi-campi-assenti` (riga `const _B=(+D2.B>0)?+D2.B:null;`) da portare sul modulo, i banchi nel browser.
Se lo scratchpad è sparito, le due unità si rifanno da questo paragrafo e dalla voce di roadmap.
3. Poi: i 24 import che la pagina non usa (misurati con `scratchpad/kpi/inutili.mjs`: un nome che nel codice compare
   solo nell'`import`); la scritta «5 m» sotto la navigazione a 390 px; `computeKPI` (B3).

## Blocchi (fermi al fondatore, non toccare)
Decisioni 28, 33, 34, 35, 36, 37 in `docs/DECISIONI_WEEKEND.md`; 32 rimandata. Id del foro nel piano CSV
(condiviso, fuori mandato). Riattivazione del workflow del canarino su `main`: solo via PR e solo se autorizzata.
