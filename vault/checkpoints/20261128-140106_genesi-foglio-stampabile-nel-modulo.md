# Checkpoint — 2026-11-28T14:01:06Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
dcbcde5b — il lavoro è nel commit che contiene questo file.

## Cosa è stato completato
**Genesi — il foglio stampabile lo compone il modulo (fetta di B3).**
- `foglioReportVolata(progetto, daPagina)` in `apps/genesi/genesi-data.js`: le duecento righe dell'`onclick` di
  `btn-report`, entrate com'erano tranne TRE (l'ora, `micDaMostrare()`/`ppvSite()`, la larghezza), che ora arrivano
  in `daPagina = { k, E, I, R, mic, sito, larghezza, campo, generato }`. La pagina raccoglie, chiede il documento,
  lo apre e lo stampa. `perCampo` importato nel modulo da `dw-shell.js`.
- Identità nel browser: il documento aperto prima e dopo è lo stesso carattere per carattere in NOVE casi
  (`scratchpad/foglio/fogliodue.mjs`, tolta la riga «Generato il»).
- Prova nuova in `run-kpi` (3277 → 3278), che legge il foglio per sezioni; controprovata: 27 difetti rimessi uno
  per volta, 27 visti (`scratchpad/foglio/contro.py`).
- Dieci prove di sorgente riancorate su `_corpoFoglioReport()`; due guardie negative portate a guardare anche il
  modulo. Banchi: `genesi-foglio-pianta` (sei difetti PAGINA → MODULO), `genesi-foglio-in-cava` e
  `genesi-report-misfire` (il difetto si rimette dove il pezzo sta).
- `documenti-dimostrazione`: 190 documenti, 48 di Genesi.
- `chi-cita.mjs`: la domanda ROVESCIATA (ogni stringa dei file di prova cercata nel corpo, presa con la scansione di
  `tokenizza.mjs`): sul foglio 82 citazioni in 29 file dove la domanda diritta ne vedeva 12 in 3.

## Verifica
- giro `node` sull'albero con tutto in indice: **47 comandi a posto, 0 caduti, 4545 asserzioni**, numeri dei
  documenti a posto.
- sulla copia di prova, identica byte per byte ai file di prodotto e di prova cambiati (`cmp`): `genesi-foglio-pianta`
  87/0 (controprova OK, 263/45 come prima del trasloco), `genesi-foglio-in-cava` 55/0 (13 difetti su 13),
  `genesi-report-misfire` 7/0 (1/1), `genesi-documenti-che-escono` 101/0 (16/16), `genesi-numeri-tranquilli` 40/0
  (9/9), `genesi-recettore-assente` 19/0, `genesi-foro-per-foro` (rosso voluto in controprova),
  `genesi-maglia-assente` 40/0, `genesi-esito-detonazione`, `genesi-csv-fori-disegnati` (7/7),
  `genesi-campi-assenti` 64/0.
- ⏱️ Il giro di conferma sui 56 banchi su una copia del committato parte DOPO questo commit
  (`scratchpad/giro57.log`, `giro57-banchi.txt`): leggerlo fino in fondo.
- Il commit precedente (`dcbcde5b`) è confermato: giro 47/0, 4544; banchi 55 su 56 a uscita 0 e UNO caduto,
  `genesi-timeline-play-scrub` (11/2) — vedi sotto.

## ⚠️ Un banco che accusa a macchina carica: `genesi-timeline-play-scrub`
Nel giro di conferma di `dcbcde5b` ha dato 2 KO («iniziare a trascinare la barra mette in pausa», letto
`pronto`/▶; «il tempo è a metà», letto 0%). Rilanciato DA SOLO tre volte sulla stessa copia: 13/0, 13/0, 13/0.
In quel momento giravano insieme il giro di conferma, undici banchi sulla copia di prova e `nomi-liberi` (colpa
mia: tre verifiche pesanti in contemporanea). Quindi non è un difetto accertato del prodotto — ma **non è nemmeno
chiuso**: lo stato letto è `pronto` a 0%, cioè il tempo è tornato a ZERO durante il trascinamento, non «è finita
la volata». Va misurato con la CPU rallentata (CDP `Emulation.setCPUThrottlingRate`): o il banco deve dichiarare
la sua precondizione (NON MISURATO invece di KO), o su un telefono lento qualcosa azzera davvero la linea del
tempo mentre la si usa.
⚠️ Regola pratica che ne esce: i banchi sulla copia di prova NON si lanciano mentre gira il giro di conferma.

## Numeri tracciati (dopo questo commit)
3.780 prove senza rete (3278 + 330 + 83 + 40 + 9 + 8 + 7 + 3 + 22) · giro node 4545 su 47 comandi ·
condivisi 408 su 408 · `genesi-data.js` 234/234 · pagina 162 funzioni · 471 esecuzioni nel browser.

## Prossimo passo atomico
1. Leggere il giro di conferma di questo commit (`scratchpad/giro57-banchi.txt`: 56 banchi, attesi tutti a 0).
2. **`genesi-timeline-play-scrub` a CPU rallentata**: scrivere in scratchpad una sonda che apre Genesi, imposta
   `Emulation.setCPUThrottlingRate` a 4 e a 6 (via `context.newCDPSession(page)`), rifà i passi del banco
   (Play → pausa → Play → trascina la barra a metà) e registra a ogni passo `simT`, `tstate`, e CHI azzera `simT`
   (in `apps/genesi/genesi.html` lo stato si scrive alle righe ~2991 e ~3003: cercare gli assegnamenti `simT=0`).
   Se il tempo torna a zero da solo → difetto di prodotto da correggere (misura prima, poi cura, poi il banco lo
   tiene chiuso a CPU rallentata); se è solo il banco che corre più della pagina → precondizione dichiarata e
   NON MISURATO.
3. Poi B3: `computeKPI` e chi gli sta intorno (`micDaMostrare`, `flyrockEst`) sono ciò che foglio e scheda
   ricevono come argomento — prima `chi-cita` (tutte e quattro le domande) sul corpo di `computeKPI`.

## Blocchi (fermi al fondatore, non toccare)
Decisioni 28, 33, 34, 35, 36, 37 in `docs/DECISIONI_WEEKEND.md`; 32 rimandata. Id del foro nel piano CSV
(condiviso, fuori mandato). Riattivazione del workflow del canarino su `main`: solo via PR e solo se autorizzata.
