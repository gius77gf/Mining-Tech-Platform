# Checkpoint — 2026-12-05T04:17:01Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
6c30565b — Genesi visore: anche i 21 PLY di plyfile nel banco del ritaglio

## Completato
- `genesi-visore-las.mjs` apre 9 LAS (laspy) e 21 PLY (plyfile): 33 prove verdi; la controprova ne fa cadere 26
  (anche i PLY perdevano i bordi nel ritaglio prima della correzione di cf759776).

## Prossimo passo atomico
Il visore accetta anche OBJ e GLB (stessa `#file`): aprirci i campioni di `campioni/mesh-da-trimesh` (fronte.obj,
fronte.glb, fronte-zalto.obj) e guardare che cosa dice («Elementi», dimensioni, ritaglio) e lo scatto — il GLB
senza normali potrebbe uscire nero anche qui, come nel 3D prima di c54e77e4.

## Blocchi
Decisioni del fondatore: 66 (gradini DIN, sicurezza), 80–86 e le precedenti; LAZ (34).
