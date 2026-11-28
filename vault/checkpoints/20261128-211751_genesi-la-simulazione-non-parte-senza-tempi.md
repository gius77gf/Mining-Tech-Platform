# Checkpoint — Genesi: «Simula questa volata» non parte senza i tempi

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
282b906e (il commit di questa unità è quello che contiene questo file)

## Che cosa è stato completato
Era la voce aperta sul 3D. Misurato sullo schermo PRIMA di toccare (volata
salvata → «Apri» → «Simula questa volata», quattro casi, con lo scatto
guardato): col ritardo tra fori o tra file illeggibile la simulazione partiva
lo stesso, con tutti e 24 i fori a 0 ms (`h.tDet||0`) e senza una parola —
sotto l'avviso d'apertura che prometteva «non calcolabile».

Cura:
- modulo: `nonSimulaSenzaTempi(D2)` → la frase da mostrare, o `''`;
- pagina: `simulaVolata2D` ricalcola la sequenza in TESTA e si ferma PRIMA di
  toccare la scena (come già fa per la pianta che non si disegna); l'angolo del
  lancio (`_thetaS` in `buildSim`) chiede i ritardi a `ritardiDellaScheda`
  invece di ricavarli da `ritardo||25` e `ritardoFila||50`.

⚠️ Scelta di comportamento DICHIARATA (in roadmap, e da dire al fondatore):
ho applicato la regola che il prodotto ha già per la pianta («la simulazione
non parte»). Se si preferisce che parta con un avviso, è una riga.

## Verifiche
- sullo schermo dopo la cura: la sana simula identica (ultimo tempo 559,7 ms);
  i tre casi illeggibili restano nel 2D col messaggio che nomina il campo;
- `run-kpi.mjs` 3290 passati, 0 falliti (+1); controprova 9 su 9 (una non era
  vista alla prima: mancava il caso «una fila sola», aggiunto);
- banco `genesi-ritardo-illeggibile.mjs` 28 → 31 asserzioni; controprova 9
  iniezioni su 9, 13 righe mirate su 13;
- nove banchi che premono «Simula» da un progetto, sull'albero di lavoro:
  tutti a uscita 0; `iniezioni-fresche` 913 su 913;
- `giro-node.mjs`: 47 comandi a posto, 0 caduti, 4562 asserzioni;
- numeri: 3.792 prove senza rete, `genesi-data.js` 244 su 244, condivisi 418 su 418.

## Passata di conferma in corso
Su una copia di `282b906e` (worktree `wt64`), lanciata alle 20:59Z: al momento
di questo checkpoint non è finita. Va LETTA prima di fidarsi:
`<scratchpad>/wt64-esito.txt` (61 righe attese a uscita 0, poi `FINE`).

## Stato roadmap
Chiusa la voce sul 3D. Aperta (e nell'indice) «nel 3D la correzione
dell'uniformità divide per un ritardo che può mancare» — letta nel sorgente,
non misurata.

## Prossimo passo atomico
1. Alle 21:45Z circa: `ReadNotifications` e canarino per primo.
2. Leggere l'esito di `wt64`; poi passata su una copia del commit di questa
   unità (`wt65`, 61 banchi).
3. La ragione sbagliata della carica automatica: con diametro o borraggio
   mancanti dice «reimposta la carica». Misurare prima sullo schermo (volata
   salvata con `kgAuto: true` e `diam: null`), poi curare nel modulo.
4. Poi la voce aperta sull'uniformità nel 3D; poi B3 (`chi-cita.mjs` prima).

## Blocchi
Nessuno tecnico. Fermi al fondatore: decisioni 28, 33, 34, 35, 36, 37, 38 in
`docs/DECISIONI_WEEKEND.md`.
