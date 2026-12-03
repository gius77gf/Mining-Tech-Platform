# Checkpoint — 2026-11-29T21:28:02Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
f67cd056

## Completato
**Il punto cieco di `genesi-estraibili` è curato.** Per decidere che cosa è una «variabile del modulo», il censimento
guardava il rientro (al più quattro spazi), e sbagliava in due versi:
- perdeva i nomi dopo il primo in `let a=[], b=…`: 41 nomi;
- contava per globali 667 locali delle funzioni.

In tutto contava 761 nomi dove sono 136. Adesso `variabiliDelModulo` legge la profondità delle parentesi sul codice
vero (`mascheraCodice` di `tokenizza.mjs`). Prima di misurare si interroga su sette punti di decisione e, se ne sbaglia
uno, si ferma con uscita 2. Controprova: rimesse le due forme vecchie (solo il primo nome; nessun controllo di
profondità), cade su tre punti e su uno.

Effetti sulla misura (il codice non è cambiato):
- estraibili senza rifare lo stato: 59 → 94 su 166;
- la colonna «più di dieci» scende da 46 a 4;
- `cancelAudio` e `mdlSet` escono dalla colonna «com'è»: leggono davvero `schedNodes` e `mdlHandles`;
- la seconda domanda riconosce shader, tela e tendina ricevuti come argomento (`sbuffoComePalla`, `polvereAPunti`,
  `_legendaDisegna`, `selMostra`);
- aperte a mano e pure davvero: `_dxfBilancioHtml`, `_borraggioTroppoLungo` e `badge`.

Le righe stampate sulla colonna «com'è» ora sono derivate da due elenchi (`APERTE_A_MANO`, `PURE_29_11`). La tabella in
`docs/DEVELOPMENT.md` è aggiornata.

## Verifiche
- La misura si interroga da sola (7/7 punti di decisione); controprova su due iniezioni.
- numeri-nei-documenti: 43/0.
- giro-node letto prima del commit (vedi messaggio di commit).

## Prossimo passo atomico
1. Leggere il giro mirato dei banchi del 3D e dei tempi (log in `<scratch>/est/giro-mirati.log`, waiter bvbdg0t5m).
2. Modalità di sparo, unità successiva: rifotografare le 4 modalità (`genesi-scatti-sparo.mjs --sequenza=…`) a
   0,55 / 0,85 / 1,8 / 16 s, cercando i difetti del disegno rimasti.
3. Fuori dal 3D: le tre funzioni pure (`_dxfBilancioHtml`, `_borraggioTroppoLungo`, `badge`) possono salire nel modulo
   con le loro prove.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
