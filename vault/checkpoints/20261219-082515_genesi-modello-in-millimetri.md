# Checkpoint — Genesi: il modello in millimetri non passa per un rilievo in UTM

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 63d7ffbd

## Completato
- `pointcloud.js` `misuraDaControllare(lunghezza)`: oltre 10 km la frase con millimetri e centimetri.
- `nuvola-poc.html`: `misuraFile` (calcolato in cima ad `afterPlace`), riga «Unità», e `georef`/`_georef` falsi quando
  c'è; `genesi.html` `loadFrontMeshObject`: rifiuto con la stessa frase, accanto a quello «sotto il metro».
- Campione `mesh-da-trimesh/fronte-mm.obj` (trimesh `apply_scale(1000)`), `verita.json` con la chiave `mm`.
- run-pointcloud 76/0; controprova in worktree. Contatori 4.027 → 4.028, 4.946 → 4.947, condivisi 567 → 568.
- Giro 56 (pid 25699, su 63d7ffbd) in corso: i banchi `genesi-*` non si toccano finché non li ha passati.
- Misurati senza difetto: i file di punti di Excel con tabulazione e virgola decimale; le celle tranquille dei documenti
  di Genesi (sono zeri veri: conteggi, il primo ritardo, un foro svuotato apposta dallo scenario).

## Prossimo passo atomico
A giro 56 finito (o dopo che ha passato `genesi-fronte-importato` e `genesi-visore-precisione`): aggiungere ai due banchi
il caso `fronte-mm.obj` (rifiuto con l'unità nel Fronte 3D; riga «Unità» e niente «metri reali» nel visore), con
un'iniezione ciascuno; sana e controprova; commit.

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–116 attendono il fondatore.
