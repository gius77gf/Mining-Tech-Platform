# Checkpoint — 2026-12-17T14:28:56Z

## Tipo
unit-complete (banco)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
48beaccb (l'hash di questa unità è quello del commit che contiene questo file)

## Completato
- `genesi-visore-gltf.mjs` esteso: `rotto.glb`, `rotto.gltf`, sesto difetto (l'involucro di `GLTFLoader.parse` tolto).
  Applicato DOPO che il giro 37 l'aveva eseguito (registro: 15/0 e controprova ✔). Ora 17/0, controprova 12/17 KO.

## Ancora in sospeso
`genesi-visore-lettore.mjs` (passata 161 circa nell'ordine del giro): versione pronta in
`/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/banchi/genesi-visore-lettore.nuovo.mjs`.

## Prossimo passo atomico
Quando il registro del giro 37 contiene «visore che legge fuori dalla pagina · controprova» e «la lettura superata non
torna sullo schermo · controprova», applicare la versione nuova di `genesi-visore-lettore`, rilanciarlo nei tre modi
(sano, --controprova, --controprova --difetto=2,3), commit. Intanto: altre seconde passate sul visore.

## Blocchi
Decisioni 44, 67, 88, 105, 107, 108, 109 in attesa del fondatore.
