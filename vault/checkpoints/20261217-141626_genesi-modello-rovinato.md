# Checkpoint — 2026-12-17T14:16:26Z

## Tipo
unit-complete (prodotto: frase del modello 3D illeggibile)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
bca45d28 (l'hash di questa unità è quello del commit che contiene questo file)

## Completato
- `pointcloud.js`: `MODELLO_NON_LETTO`, `MODELLO_ROVINATO`; `nuvola-poc.html` avvolge `GLTFLoader.parse` e usa la frase
  anche nella callback d'errore; `genesi.html` NON toccato (un'iniezione di `genesi-import-esplosivo-innesco` ne cita la
  riga, e il giro 37 non l'ha ancora eseguito): la prova pretende che la sua frase sia identica a `MODELLO_NON_LETTO`.
- `run-pointcloud` 55/0 (+1, controprova in worktree).
- Prove 4.002, asserzioni 4909, condiviso 556/556.

## ⚠️ In sospeso — DUE banchi da aggiornare dopo che il giro 37 li ha eseguiti
1. `genesi-visore-lettore.mjs` → `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/banchi/genesi-visore-lettore.nuovo.mjs` (9/0, controprova OK);
2. `genesi-visore-gltf.mjs` → `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/banchi/genesi-visore-gltf.nuovo.mjs` (17/0, controprova 12 KO).
Se lo scratchpad è sparito: le modifiche sono descritte nelle righe di roadmap del 17/12 su questi due banchi.

## Prossimo passo atomico
`grep -n "dice in italiano perché un modello glTF\|legge una nuvola grande" /tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/forzati/giro-genesi-37.log`: quando
entrambe le passate sane E le loro controprove compaiono, copiare le due versioni nuove, rilanciare i due banchi nei due
versi, commit. Poi giro 38.

## Blocchi
Decisioni 44, 67, 88, 105, 107, 108, 109 in attesa del fondatore.
