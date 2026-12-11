# Checkpoint — 2026-12-11T14:40:18Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
7bbb8635 — Genesi: un OBJ senza facce nel visore è una nuvola, non una superficie vuota

## Completato
- Visore nuvola: un OBJ di soli vertici e un OBJ vuoto si aprivano come «mesh · Triangoli 0» ed entravano nella Home.
  Ora `puntiOBJ` conta le facce: senza facce i vertici sono una nuvola (col colore se ogni riga lo porta), l'OBJ vuoto
  si rifiuta (`OBJ_VUOTO`), un modello senza triangoli (anche glTF senza mesh) non si apre né entra nella Home
  (`MESH_VUOTA`, guardia in `placeMesh`). run-pointcloud 42, controprova 4/4; `genesi-visore-gltf` 12/0, controprova 8 KO.
- Banchi vicini sulla copia di 7bbb8635 (genesi-visore-*, home-rilievi, spazio-pieno, locale, quota-base-reale,
  punti-nuvola): 21 a posto, 0 da guardare, nessuna riga «non ho guardato».
- Conti: 3.893 prove, giro node 4764, condivisi 492/492 (pointcloud.js 13/13). giro-node 47/0, numeri 45/0.

## Prossimo passo atomico
Seconde passate su Genesi, visore: (1) un .xyz/.txt con intestazione di colonne in un ordine diverso (es. «X Y Z» con
colonne extra, o separatore «;» con la virgola decimale): che cosa legge `parseXYZ`, e lo dice? (2) un LAS con
punti tutti uguali o dimensioni zero: che cosa dice il volume? Misurare prima con una sonda in scratchpad.
In attesa del fondatore: permesso per `numeroScritto` in shared/, decisioni 96 e 97, il file `/ca-contro.log`.

## Blocchi
Nessuno nuovo.
