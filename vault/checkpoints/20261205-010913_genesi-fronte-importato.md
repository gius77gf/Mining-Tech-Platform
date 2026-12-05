# Checkpoint — 2026-12-05T01:09:13Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
c54e77e4 — Genesi 3D: il fronte importato da un file scritto da un altro

## Completato
- Campioni `campioni/mesh-da-trimesh` (trimesh 4.4.0, genera.py + verita.json + fronte.obj/.glb).
- Il GLB senza normali si disegnava nero → normali calcolate in `applyRockMaterial`.
- La frase dell'import ora dice quanti fori usa davvero la simulazione (24 del progetto, non 12).
- Banco `genesi-fronte-importato.mjs` (7 prove, controprova OK), registrato. 557 esecuzioni, 257 file; giro 4669.

## Osservazione per dopo (non lavorata)
L'OBJ non ha un asse verticale imposto: un rilievo esportato con Z in alto (comune in fotogrammetria, coordinate
UTM) verrebbe letto con l'altezza sull'asse sbagliato — `sampleFront` usa sempre Y. Da misurare con un campione
Z-alto scritto da trimesh prima di dire che cosa succede; se serve una scelta (chiedere l'asse, indovinarlo), è
una decisione.

## Prossimo passo atomico
Scrivere con trimesh un campione Z-alto (stessa parete, assi ruotati) e caricarlo: misurare che cosa ricava
Genesi (fori, quote) e guardare lo scatto. Se sbaglia, scrivere la decisione con le strade (rilevamento
automatico dall'estensione del modello, oppure una domanda all'utente) e la misura.

## Blocchi
Decisioni del fondatore: 66 (gradini DIN, sicurezza), 80–85 e le precedenti; LAZ (34).
