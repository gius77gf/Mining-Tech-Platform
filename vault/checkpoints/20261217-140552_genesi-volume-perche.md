# Checkpoint — 2026-12-17T14:05:52Z

## Tipo
unit-complete (prodotto: frasi del visore dei rilievi)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
40cbf298 (l'hash di questa unità è quello del commit che contiene questo file)

## Completato
- `pointcloud.js`: le frasi di `volumeCumulo` portano `daDire` (helper `_detto`), tetto `CELLE_MASSIME` esportato,
  frase dell'area con celle servite / massimo / rimedio; `nuvola-poc.html` le mostra (generica per errori estranei) e
  scrive «più del 99%» invece di «il 100%» quando qualche cella ha punti.
- `run-pointcloud` 54/0 (prova nuova + vecchia aggiornata a «almeno 30 punti»); controprova a due difetti in worktree.
- Prove 4.001, asserzioni 4908, condiviso 554/554; contatori propagati.

## ⚠️ Ancora in sospeso
Il banco `genesi-visore-lettore.mjs` (frase «nessun punto letto»): aggiornarlo quando il giro 37 l'avrà eseguito —
versione pronta in `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/banchi/genesi-visore-lettore.nuovo.mjs` (dettagli nel checkpoint 20261217-135006).

## Prossimo passo atomico
Controllare il giro 37 (`grep -n "legge una nuvola grande" $S/forzati/giro-genesi-37.log`); se passato, applicare il
banco. Intanto: le altre frasi del visore che arrivano da `err.message` — il GLB/glTF (`gltfNonLeggibile`, e il
ripiego di three.js nel callback d'errore di `GLTFLoader.parse`): provare un .glb rovinato a 390 px e leggere che cosa
esce.

## Blocchi
Decisioni 44, 67, 88, 105, 107, 108, 109 in attesa del fondatore.
