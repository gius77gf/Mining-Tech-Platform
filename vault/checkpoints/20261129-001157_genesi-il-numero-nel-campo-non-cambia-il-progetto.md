# Checkpoint — Genesi: il numero mostrato in un campo non cambia il progetto

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
1b82b646 (il commit di questa unità è quello che contiene questo file)

## Che cosa è stato completato
⛔ Il difetto più serio della giornata, sui dati sani. Visto in uno scatto dei
«Parametri volata» (seconda passata, 320 px), poi misurato dal percorso vero:
una volata salvata con la carica a 112,5 kg si apriva col campo «113» (scritto
con zero decimali); ogni modifica di un qualunque parametro rilegge tutti i
campi, quindi cambiando il ritardo tra file la carica del progetto diventava
113 kg e l'esplosivo totale passava da 2.700 a 2.712. Stessa strada per la
profondità («12,25» → 12,3), la distanza del recettore, l'esplosivo totale
scritto a mano (2.710 → 2.712) e il pannello del 3D.

Cura nella radice: `gsv` scrive il campo con le cifre che servono a rileggerlo
uguale — `decimaliFedeli(v, dec, max)` nel modulo (almeno le cifre di prima,
fino a tre decimali). Una sola eccezione dichiarata: l'esplosivo totale, che la
pagina calcola e non rilegge come dato.

La seconda passata sui «Parametri volata» per il resto era pulita: nessun
valore tagliato, nessuna etichetta tagliata, niente fuori dallo schermo a 430,
360 e 320 px (108 campi, 74 etichette).

## Verifiche
- prima/dopo sullo schermo (`<scratchpad>/k21/carica.mjs`);
- `run-kpi.mjs` 3298 passati, 0 falliti (+1: 5.000 numeri fino a tre decimali,
  nessuno cambia fra scritto e riletto);
- banco NUOVO `genesi-campo-riletto.mjs`: 10 asserzioni (si apre, si tocca un
  ALTRO campo, si rilegge il progetto); due controprove — 1 iniezione su 1 e 5
  righe mirate su 5; `=derivato` 1 su 1 e 1 su 1; registrato in `tutti.mjs`;
- GIRO LARGO prima del commit, perché `gsv` scrive tutti i campi decimali: 28
  banchi di Genesi sull'albero di lavoro, tutti a uscita 0;
  `iniezioni-fresche` 936 su 936;
- `giro-node.mjs`: 47 comandi a posto, 0 caduti, 4575 asserzioni;
- numeri: 3.800 prove senza rete, 493 esecuzioni nel browser da 226 file,
  `genesi-data.js` 249 su 249, condivisi 423 su 423.

## Passata di conferma in corso
Su una copia di `1b82b646` (worktree `wt68`, 65 banchi): 60 fatti, 0 non a
zero al momento di questo checkpoint. Va LETTA: `<scratchpad>/wt68-esito.txt`.

## Prossimo passo atomico
1. Alle 00:45Z circa: `ReadNotifications` e canarino per primo.
2. Leggere l'esito di `wt68`; poi passata su una copia del commit di questa
   unità (`wt69`, 66 banchi `genesi-*.mjs` attesi a uscita 0) — questa conta
   più delle altre, perché la modifica tocca chi scrive ogni campo.
3. Stessa famiglia, da misurare: la SCHEDA DEL FORO e la tabella scrivono i
   valori propri con `perCampo(…, 2)`: un valore proprio con tre decimali
   (arriva da un file) viene riletto arrotondato? E `$('dUcs').value=D2.ucs`
   e gli altri campi scritti senza `gsv`: c'è qualche scrittura che perde
   cifre? (`grep -n "\.value=D2\.\|\.value = D2\." apps/genesi/genesi.html`).
4. Poi B3 (`genesi-estraibili.mjs --dimmi` fra le 49).

## Blocchi
Nessuno tecnico. Fermi al fondatore: decisioni 28, 33, 34, 35, 36, 37, 38 in
`docs/DECISIONI_WEEKEND.md`; e la voce aperta su «Numero fori» nel pannello 3D.
