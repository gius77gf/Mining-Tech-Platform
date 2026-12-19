# Checkpoint — Genesi: il ritaglio esportato dice gli assi in dubbio

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su b13b49f7

## Completato
- `pointcloud.js` `testoRitaglio(..., { assi })`: con la frase di `ordineDaControllare` la nota aggiunge che X Y Z non
  sono est, nord e quota, nominando la riga («Assi» o «Colonne»). `nuvola-poc.html` passa `assi:assiInDubbio`.
- run-pointcloud 74/0 (asserzioni nuove dentro la prova del passo nel ritaglio); controprova in una worktree
  (`if (false) nota =`): la prova cade. Sonda nel browser: `mesh_testo.ply` → nota coi due avvisi; `binario.ply` → vuota.
- `docs/STATO_PRODOTTO.md`: il paragrafo del 19/12 per il fondatore racconta anche i modelli sdraiati.

## Prossimo passo atomico
Quando il giro 54 (pid 21535, su b13b49f7) ha passato `genesi-visore-precisione` (o è finito): applicare
`scratchpad/assi/banco-export.cjs` in `apps/deepwork-id/tests/browser/` (14 asserzioni, un'iniezione nuova), lanciare
sana e controprova, committare. Poi leggere il giro 54 con `leggi-giro.mjs`.

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–116 attendono il fondatore.
