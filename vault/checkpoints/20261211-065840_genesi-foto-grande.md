# Checkpoint — 2026-12-11T06:58:40Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
9806026e

## Completato
**La foto da 24 megapixel nella misura dalla foto di Genesi.** La finestra disegnava la foto a piena risoluzione:
6000×4000 → tela da 24 milioni di pixel, sopra il tetto di 16.777.216 che Safari su iPhone (prima di iOS 18) non
disegna [seconda mano: pqina.nl, WebKit bug 230855]. Corretto in `apps/genesi/genesi.html`: `_FOTO_TELA_MAX`, la
tela da guardare ridotta sotto il tetto con `setTransform` (si continua a disegnare in pixel della foto), e
`_fotoPunto` che legge le misure naturali della foto. Banco nuovo `genesi-foto-grande.mjs` (porta 9929, 6 prove,
computer e telefono col dito) con DUE controprove a parte (`--controprova=tela`, `--controprova=tocco`): insieme
i due difetti si annullano, misurato. Prima della cura il banco cadeva sull'area (6000×4000 = 24.000.000).
Vicini: genesi-misura-foto 26/0, genesi-foto-tocco 47/0, controprove OK. Scatti guardati a 390 e 1366.
Contatori: 642 esecuzioni, 296 file di banco, giro node 4756, tabella delle funzioni della pagina 107/185
(`_fotoPunto` legge `_foto`). giro-node 47/0, numeri-nei-documenti 45/0.

## Prossimo passo atomico
Altre seconde passate su Genesi. Candidati misurabili: (1) il visore nuvola con un file grande (quanti punti prima
che la pagina si blocchi senza una parola? `meshIn` e il visore LAS); (2) la stessa domanda dell'area per le altre
tele che crescono col dato (export immagine della pianta, report stampato). Restano in attesa del fondatore:
permesso per `numeroScritto` in shared/, decisione 96, il file `/ca-contro.log` alla radice del disco.

## Blocchi
Nessuno nuovo.
