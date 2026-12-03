# Checkpoint — Genesi: nel 3D la precisione dell'innesco e la conta dei fori

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
c6f4e021 (il commit di questa unità è quello che contiene questo file)

## Che cosa è stato completato
1. Era la voce aperta «nel 3D la correzione dell'uniformità divide per un
   ritardo che può mancare». Misurato sullo schermo PRIMA: sequenza «riga per
   riga» col ritardo tra fori illeggibile → la simulazione parte (non lo usa),
   e l'indice di uniformità usciva 1,17 invece di 1,74 (x80 58 cm invece di
   45), perché `_sdT/Math.max(1,rit)` divideva lo scatter per uno.
   Cura (solo pagina, `buildSim`): la quota la dà `scatterDellaVolata`; senza
   il ritardo tra fori è `null`, l'indice resta `null`, la curva è «non
   calcolabile» col nome del campo, la mediana resta.
2. Guardando lo scatto di verifica: il riquadro in alto del 3D diceva
   «12 fori» su una volata da 24 — stampava `P.fori`, i fori PER FILA. Difetto
   presente sui dati SANI con più di una fila. Adesso conta i fori della scena.

## Verifiche
- la quota identica a prima su 4.000 casi coi ritardi leggibili (nella prova);
  sullo schermo «riga» sana dice ancora n 1,74;
- `run-kpi.mjs` 3292 passati, 0 falliti (+1; due asserzioni esistenti che
  fissavano alla lettera la riga di `frag` aggiornate alla forma nuova);
  controprova 6 su 6;
- banco `genesi-ritardo-illeggibile.mjs` 31 → 35 asserzioni; controprova 11
  iniezioni su 11, 15 righe mirate su 15 (e ha stampato la forma di prima sulla
  volata sana: «12 fori · … · sequenza 560 ms»);
- scatto del riquadro della granulometria a 430 px GUARDATO: leggibile;
- tredici banchi che guardano il 3D sull'albero di lavoro, più due
  controprove: tutti a uscita 0; `iniezioni-fresche` 920 su 920;
- `giro-node.mjs`: 47 comandi a posto, 0 caduti, 4565 asserzioni;
- numeri: 3.794 prove senza rete (esportazioni del modulo invariate: 246).

## Passata di conferma in corso
Su una copia di `c6f4e021` (worktree `wt65`, 62 banchi): al momento di questo
checkpoint 36 fatti, 0 non a zero. Va LETTA prima di fidarsi:
`<scratchpad>/wt65-esito.txt` (62 righe a uscita 0, poi `FINE`).

## Stato roadmap
Chiusa la voce sul 3D. Nessuna voce nuova aperta da questa unità.

## Prossimo passo atomico
1. Leggere l'esito di `wt65`; poi passata su una copia del commit di questa
   unità (`wt66`, 62 banchi).
2. B3, prossima fetta: `capienzaFrase(q, soggetto)` (pagina, tre righe, pura:
   usa `gnum`/`gfix`) → modulo. Prima `node apps/deepwork-id/tests/chi-cita.mjs`
   sul suo corpo, poi il trasloco con la prova d'identità.
3. Poi altre seconde passate su Genesi: gli scatti del 3D (pannello Parametri,
   strumento inverso, confronto con le misure) guardati a 430 px.

## Blocchi
Nessuno tecnico. Fermi al fondatore: decisioni 28, 33, 34, 35, 36, 37, 38 in
`docs/DECISIONI_WEEKEND.md`.
