# Checkpoint — Genesi: il passo del file anche per l'OBJ (Open3D a sei cifre)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su a9e43e24

## Completato
- `preShiftOBJ` (pointcloud.js): guarda le cifre delle prime 2.000 righe `v` con `passoDelNumero` e restituisce `passo`
  e `passoCome: 'testo'`. Il visore (`placeMesh`) prende per primo quel passo, poi quello a 32 bit.
- Misurato con Open3D 0.20 (`campioni/mesh-da-open3d`, generatore incluso): `utm.obj` → [1, 10, 0,001], «passi di 10 m
  (asse Y)»; nel visore la parete profonda 2 m appare 42,0 × 11,5 × **10,0** m — è il nord che salta fra due multipli
  di 10. `utm.glb` → 0,5 m (e la parete sta sdraiata: Open3D scrive Z in alto dentro un glTF, che per specifica ha Y in
  alto — questione di assi già nota, non toccata).
- Prove: run-pointcloud 64 → 65 (4.015 → 4.016; asserzioni 4.933 → 4.934); la vecchia regex del visore aggiornata.
  `genesi-visore-las` 40 → 42 (OBJ e GLB di Open3D), controprova.

## Prossimo passo atomico
Altre seconde passate su Genesi. Due spunti da questa: (1) il GLB di Open3D sta sdraiato (Z in alto scritto in un
formato Y in alto): il visore non può saperlo dal file, ma il «Fronte 3D» di genesi.html ha già la domanda degli assi
per l'OBJ (`fronte-zalto.obj`) — guardare se il GLB ha la stessa via d'uscita; (2) il «Fronte 3D» della pagina
principale legge anche lui OBJ/GLB: dice il passo del file? (oggi no: `placeMesh` è del visore).

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
