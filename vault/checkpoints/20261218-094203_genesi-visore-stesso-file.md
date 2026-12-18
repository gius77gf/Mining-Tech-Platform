# Checkpoint — Genesi: lo stesso file scelto di nuovo nel visore dei rilievi

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit
206fcbdb — Genesi: nel visore dei rilievi lo stesso file scelto di nuovo si riapre

## Completato
- `apps/genesi/nuvola-poc.html`: il campo file del bottone «Carica» si svuota appena letto il file. Prima, scegliere
  di nuovo lo stesso rilievo non faceva niente (il browser avvisa solo se la scelta cambia). I nove campi file di
  `genesi.html` lo facevano già, letti uno per uno.
- Banco nuovo `genesi-visore-stesso-file.mjs` (porta 9515, 5 prove; controprova: 2 KO attesi, uscita 0), registrato in
  `tutti.mjs` con la sua controprova. Vicini riprovati sulla copia: visore-lettore, visore-ritaglio, visore-trascina,
  tutti uscita 0.
- Contatori propagati: 732 esecuzioni, 336 file di banco, 4917 asserzioni. Giro node 47/0, iniezioni fresche
  1327/1327.
- Misura senza modifiche (fatta prima): Canc sulla pianta con 72 fori risponde in 43 ms; nessun ritardo.

## Stato
Il giro 44 (PID 26249, su a326b70b) è ancora vivo alle 09:2xZ; attesa in sottofondo riarmata. Il nuovo banco non è
nel giro 44 (il runner era già caricato): entrerà nel 45.

## Prossimo passo atomico
Quando il giro 44 finisce, leggerlo con `node apps/deepwork-id/tests/browser/leggi-giro.mjs <registro>` (registro in
scratchpad `forzati/giro-genesi-44.log`) e scriverne la riga. Poi altre seconde passate su Genesi.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–113 attendono il fondatore.
