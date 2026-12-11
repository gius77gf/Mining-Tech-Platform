# Checkpoint — 2026-12-11T14:15:17Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
6bb58ede — Genesi: il visore dice in italiano perché un modello glTF non si apre

## Completato
- Giro dei banchi di Genesi sulla copia di 113ad5aa (stesso prodotto di f8a2b8e7): 296/296 passate, 0 KO veri,
  nessuna riga «non ho guardato» (ripreso con `--da=257` dopo il limite delle due ore).
- Visore nuvola: GLB compresso con Draco o meshopt e .gltf coi dati in un .bin a parte rispondevano col testo d'errore
  di three.js in inglese. Ora `gltfNonLeggibile` (pointcloud.js) legge la ragione dalle estensioni del JSON e il
  messaggio dice come riesportare. Prova pura in run-pointcloud (41), banco `genesi-visore-gltf` 7/0, controprova 3 KO.
- Conti nei documenti: 3.892 prove, 654 esecuzioni, 300 file di banco, giro node 4763, condivisi 489/489
  (pointcloud.js 10/10). giro-node 47/0, numeri-nei-documenti 45/0.

## Prossimo passo atomico
Seconde passate su Genesi. Candidati: (1) il visore con l'OBJ che porta un .mtl o texture a parte (stessa domanda del
.gltf con il .bin: che cosa dice?); (2) il visore con un PLY in formato che `parsePLY` non legge (binary big endian,
facce senza vertici) — misurare il messaggio come oggi. Lanciare il banco `genesi-visore-*` vicino dopo ogni modifica
del visore. In attesa del fondatore: permesso per `numeroScritto` in shared/, decisioni 96 e 97, il file `/ca-contro.log`.

## Blocchi
Nessuno nuovo.
