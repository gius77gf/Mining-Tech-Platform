# Checkpoint — 2026-11-28T15:18:59Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
6bb05d4f — il lavoro è nel commit che contiene questo file.

## Cosa è stato completato
**Genesi, schermata 3D — la barra del tempo col dito, e la qualità che si abbassa senza fermare lo sparo.**
- `apps/genesi/genesi.html`: `#track` con `touch-action:none` e area di tocco allargata (`#track::before`, +9 px sopra
  e sotto; sotto i 480 px 18 sopra); la fine del trascinamento ascoltata su `pointerup`, `pointercancel` e
  `lostpointercapture` (`fineScrub`); in `fpsTick` il tempo e la riproduzione sopravvivono a `rebuild()`.
- Misure PRIMA della cura: col dito 6 trascinamenti su 6 falliti (`pointercancel`); col regolatore, sparo a 0 ms
  «pronto» fermo a 12–17 s e di nuovo a 20–25 s. DOPO: 6 su 6 arrivano, il tempo prosegue (3000 → 6100 ms, «in corsa»).
- Il disegno non cambia: pannello fotografato prima e dopo, identico byte per byte a 390 e 900 px.
- Banchi nuovi, registrati in `tutti.mjs` con la controprova: `genesi-linea-tempo-dito.mjs` (39 prove; sul commit di
  prima 30 cadute; 5 difetti su 5) e `genesi-qualita-non-ferma.mjs` (22 prove; sul commit di prima 8 cadute; 2 su 2).
- `genesi-timeline-play-scrub.mjs`: annotata l'intestazione («nessun segno di un bug» valeva per il mouse).

## Verifica
- giro `node` con tutto in indice: **47 comandi a posto, 0 caduti, 4547 asserzioni**; il giro ha segnalato il 4545
  rimasto in due documenti: corretto, `numeri-nei-documenti` 43/0.
- i due banchi nuovi verdi sulla copia di prova, la cui pagina è identica (`cmp`) a quella committata; le controprove
  a uscita 0.
- Il commit precedente (`6bb05d4f`, il foglio stampabile) è confermato: 56 banchi di Genesi su 56 a uscita 0.
- ⏱️ Dopo questo commit: giro di conferma sui 58 banchi di Genesi su una copia del committato
  (`scratchpad/giro58-banchi.txt`), DA SOLO — niente altri banchi mentre gira.

## Numeri tracciati (dopo questo commit)
3.780 prove senza rete · giro node 4547 su 47 comandi · condivisi 408 su 408 · `genesi-data.js` 234/234 ·
pagina 162 funzioni · **475 esecuzioni nel browser da 218 file**.

## Prossimo passo atomico
1. Leggere `scratchpad/giro58-banchi.txt` (58 banchi, attesi tutti a 0).
2. **K1 è PRONTA in una copia di prova** (`scratchpad/kpi/`: `patch.py`, `patch2.py`, `patch3.py`, `patch4.py`,
   `contro.py`): `micDaMostrare` sale nel modulo come `micDaMostrareDi(progetto)`; `computeMIC()` sparisce (la chiamava
   solo lei); sei import inutili tolti dalla pagina; prova nuova (`run-kpi` 3278 → 3279) controprovata 13 su 14 (il
   quattordicesimo è una doppia protezione dichiarata); `genesi-recettore-assente` riancorato. Le patch sono scritte
   contro `6bb05d4f` e toccano altre righe della pagina: riapplicarle su una copia FRESCA del commit nuovo
   (`git checkout-index -a -f --prefix=…`), rilanciare `run-kpi`, `iniezioni-fresche`, `sintassi-pagine`, poi nel
   browser `genesi-recettore-assente` (+controprova), `genesi-foglio-pianta`, `genesi-numeri-tranquilli`,
   `genesi-documenti-che-escono`, `genesi-pianta-schermo`. La pagina passa a 161 funzioni (numero tracciato).
   Se lo scratchpad è sparito: il disegno è tutto in questo paragrafo e nel corpo di `micDaMostrare` in pagina.
3. Trovato esplorando K1, da misurare nel browser: con TUTTI i fori scarichi la MIC è 0 kg e la frase dice «La MIC la
   forma il foro 1, che parte da solo. Altri 15 gruppi arrivano alla stessa carica» — una frase su una MIC di zero.
   I cerchi sullo schermo e il disegno delle cariche tacciono già a zero; la frase no.
4. Visto in uno scatto, da misurare: a 390 px la scritta «5 m» della scala della scena 3D sta sotto la barra di
   navigazione.
5. Poi `flyrockEst` e `computeKPI` (B3), con `chi-cita` — tutte e quattro le domande — prima di spostare.

## Blocchi (fermi al fondatore, non toccare)
Decisioni 28, 33, 34, 35, 36, 37 in `docs/DECISIONI_WEEKEND.md`; 32 rimandata. Id del foro nel piano CSV
(condiviso, fuori mandato). Riattivazione del workflow del canarino su `main`: solo via PR e solo se autorizzata.
