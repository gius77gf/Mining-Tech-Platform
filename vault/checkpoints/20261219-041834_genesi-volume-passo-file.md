# Checkpoint — Genesi: il volume del ritaglio dice quando la griglia è più fine del file

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 96016bd0

## Completato
- `pointcloud.js`: `passoMassimo(passo)` → `{ passo, asse }` o null fino a 1 cm; `passoInMisura(p)` → «10 m», «0,5 m»,
  «3,1 cm»; `passoAParole` le usa (nessuna copia).
- `nuvola-poc.html`: `passoFile` (metri o null) impostato PRIMA di `afterPlace` per la nuvola (è lui che calcola il primo
  volume) e in `placeMesh` per il modello (prima le cifre dell'OBJ, poi i 32 bit); la riga del volume aggiunge la nota
  quando `passoFile > _cella`; il record `genesiNuvole[].calcolo` porta `passoFile`.
- Misure (sonda, 1366 px): `ply_testo_utm.ply` di Open3D → «· il file distingue solo passi di 10 m: la griglia da 1,88 m
  non aggiunge dettaglio», `passoFile: 10`; `xyz_utm.xyz` → niente, `null`. I modelli (OBJ/GLB) non calcolano volume.
- Prove: run-pointcloud 66 → 67 (4.017 → 4.018; asserzioni 4.935 → 4.936; `pointcloud.js` 23 → 25/25, condivisi 565).
- Giro 51 (`--solo=genesi-`, su 96016bd0) in corso dalle 04:16, pid 12982: niente banchi del browser toccati finché gira.

## Prossimo passo atomico
Quando il giro 51 finisce (leggerlo con `leggi-giro.mjs`): aggiungere a `genesi-visore-las` l'asserzione sulla riga del
volume del PLY di Open3D («passi di 10 m: la griglia da … non aggiunge dettaglio») e su `passoFile` nel record, con la
sua iniezione di controprova (`passoFile && passoFile > _cella` → `false`).
Candidato fuori da Genesi, non fatto: Terra stampa nel verbale cella e quota di base dal record; `passoFile` è lì.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
