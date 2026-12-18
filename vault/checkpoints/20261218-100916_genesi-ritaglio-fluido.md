# Checkpoint — Genesi: il cursore del ritaglio nel visore non aspetta il conto dei punti

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit
72e4e88f — Genesi: il cursore del ritaglio nel visore non aspetta il conto dei punti

## Completato
- `apps/genesi/nuvola-poc.html`: `updateCrop(veloce)` — col parametro aggiorna solo scatola, piani e misure; il
  conto dei punti e il volume si fanno 0,2 s dopo l'ultimo passo (`ritaglioMosso` / `contaRitaglioOra`), o in
  `pagehide`. La cella chiama `updateCrop()` senza l'evento. Misura: da 300–550 ms a 0–7 ms per passo con CPU ×4 su
  700.000 punti.
- Banco nuovo `genesi-visore-ritaglio-fluido.mjs` (porta 9516, 7 prove; controprove: tutti 4 KO, `--difetto=1` 1 KO,
  `--difetto=2` 1 KO; `--difetto=0` 3 KO provato a mano). Registrato con quattro righe in `tutti.mjs`.
- Riprovati sulla copia i 21 banchi che aprono il visore e 11 controprove: tutti uscita 0. Scatto a 390 px guardato.
- Contatori: 736 esecuzioni, 337 file di banco, 4918 asserzioni. Giro node 47/0.
- Lezione del banco: la prima iniezione rimetteva `updateCrop` nudo, cioè l'evento nel parametro «veloce» — il
  difetto della cella, non quello del cursore. Ora rimette `()=>updateCrop()`, scritto nel commento.

## Prossimo passo atomico
Il giro 44 è finito (09:5xZ): leggerlo con `node apps/deepwork-id/tests/browser/leggi-giro.mjs` sul registro in
scratchpad `forzati/giro-genesi-44.log`, scriverne la riga e il checkpoint; poi lanciare il giro 45 sull'ultimo commit
(entrano i banchi nuovi stesso-file e ritaglio-fluido). Poi altre seconde passate su Genesi.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–113 attendono il fondatore.
