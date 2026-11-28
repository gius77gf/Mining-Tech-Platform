# Checkpoint — Genesi: le righe della scheda che parlano di ritardi

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
28122e09 (il commit di questa unità è quello che contiene questo file)

## Passata di conferma sul commit precedente
Tutti i 61 banchi `genesi-*.mjs`, da soli, su una copia di `28122e09`
(worktree `wt63`): **61 a uscita 0**. Copre anche `fa376ba7`.

## Che cosa è stato completato
Era la voce aperta «tre righe della scheda usano ancora un ritardo di ripiego».
Rimisurato sullo schermo PRIMA di toccare (volata salvata → «Apri», sei casi):
- ritardo tra file illeggibile, due file: «Timing inter-fila 14,0 ms/m — buono»
  (col ritardo tra FORI al suo posto), «Forma cumulo 28,0 ms/m · sovra-throw»,
  «Scatter 0,8 ms — ~2% del ritardo inter-foro», sotto una MIC «non calcolabile»;
- una parola nel campo: «baricentro ruotato di ~NaN°»;
- tutti e due vuoti: «Forma cumulo 0,0 ms/m · serrato/compatto»;
- e una contraddizione sui dati SANI: col ritardo tra file a zero la sequenza
  spara a due volte il ritardo tra fori, «Forma cumulo» diceva 28,0 ms/m e
  «Timing inter-fila» 14,0.

Cura:
- modulo `apps/genesi/genesi-data.js`: `ritardiDellaScheda(D2)` (chiede a
  `ritardiDellaSequenza`) e `scatterDellaVolata(D2)` (lo scatter con la sua
  ragione; `scatterMs` è la stessa risposta); `_fraseRitardi` condivisa con la MIC;
- pagina `apps/genesi/genesi.html`: `muckShape` e la scheda non hanno più i
  loro ripieghi (`ritardoFila||ritardo`, `ritardoFila||ritardo*2`, `ritardo||42`).

## Verifiche
- identità col codice di prima: 0 differenze su 30.000 casi coi dati leggibili
  (25 rami attraversati);
- `run-kpi.mjs` 3289 passati, 0 falliti (+1); controprova 10 su 10;
- banco `genesi-ritardo-illeggibile.mjs` 18 → 28 asserzioni; controprova: 8
  iniezioni su 8 agganciate, 12 righe mirate su 12 cadute;
- banco `genesi-rigidita-timing-null.mjs` riancorato e corretto (pretendeva il
  ripiego con `ritardoFila = null`, che è un campo SCRITTO e illeggibile): 16
  asserzioni, controprova a posto;
- banco `genesi-muckshape-decking-null.mjs`: un'iniezione scaduta per questa
  modifica (presa da `iniezioni-fresche`, 911 su 912) riancorata → 912 su 912;
  12 su 12 e controprova a posto;
- altri nove banchi vicini sull'albero di lavoro: tutti a uscita 0;
- `giro-node.mjs`: 47 comandi a posto, 0 caduti, 4561 asserzioni;
- numeri: 3.791 prove senza rete, `genesi-data.js` 243 su 243, condivisi 417 su 417.

## Stato roadmap
Chiusa la voce. Aperta (e nell'indice) «nel 3D l'angolo del lancio e «Simula»
usano ancora ritardi di ripiego» — letta nel sorgente, NON ancora misurata.

## Prossimo passo atomico
1. Passata di conferma su una copia nuova del commit (`wt64`, 61 banchi).
2. Voce aperta sul 3D: misurare PRIMA sullo schermo che cosa fa «Simula questa
   volata» su una volata salvata col ritardo vuoto (parte? con quali tempi? lo
   dice?), e che cosa vale l'angolo del lancio (`buildSim`, `_thetaS`). Poi
   decidere la cura partendo da `ritardiDellaScheda`.
3. Poi: la ragione sbagliata della carica automatica («reimposta la carica»
   quando manca diametro o borraggio); poi B3 (`chi-cita.mjs` prima).

## Blocchi
Nessuno tecnico. Fermi al fondatore: decisioni 28, 33, 34, 35, 36, 37, 38 in
`docs/DECISIONI_WEEKEND.md`.
