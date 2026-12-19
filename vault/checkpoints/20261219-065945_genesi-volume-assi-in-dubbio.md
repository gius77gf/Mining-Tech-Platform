# Checkpoint — Genesi: il volume con gli assi sbagliati lo dice

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su be7dc1a9

## Completato
- `nuvola-poc.html`: `assiInDubbio` (la frase di `ordineDaControllare`, da `placeCloud` e `placeMesh`); la riga
  del volume aggiunge «gli assi del file non sono quelli di un rilievo (riga «Assi»/«Colonne»): questo non è il volume
  del cumulo»; il record porta `calcolo.assiInDubbio`.
- `genesi-data.js` `rigaRilievoSalvato`: con `assiInDubbio === true` la Home lo ripete.
- Prove: run-kpi 3490/0 (+2 asserzioni), run-pointcloud 74/0 (regex aggiornata); banco `genesi-visore-precisione`
  13/0, controprova 12/12 iniezioni, 10/10 righe, uscita 0. Scatto guardato (`mesh_testo.ply`): la frase è la prima
  delle avvertenze della riga del volume.
- Decisione 116: una riga (la stessa scelta vale qui).

## Prossimo passo atomico
Lanciare il giro 54 (`tutti.mjs --solo=genesi-`) su questo commit e leggerlo con `leggi-giro.mjs`.

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–116 attendono il fondatore.
