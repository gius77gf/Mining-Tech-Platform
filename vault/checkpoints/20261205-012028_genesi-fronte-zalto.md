# Checkpoint — 2026-12-05T01:20:28Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
5111b452 — Genesi 3D: il fronte con Z in alto non si spaccia più per importato; decisione 86

## Completato
- Campione `fronte-zalto.obj` (trimesh). Genesi lo leggeva coricato con 12 quote forzate a 5 m e diceva
  «importato». Ora conta le quote forzate e lo dice. Decisione 86 sull'asse (contatori 74/57).
- Banco genesi-fronte-importato 8/8, controprova OK (4 cadute). Giro node 47/0.

## Prossimo passo atomico
Seconda passata sul visore della nuvola di punti (LAS): `campioni/las-da-laspy` esiste. Verificare che ogni campione
LAS di laspy (formati di punto 0–3, 6–8, se ci sono) si apra nel visore della pagina (non solo in pointcloud.js),
guardando lo scatto e il conteggio dei punti mostrato contro quello del generatore.

## Blocchi
Decisioni del fondatore: 66 (gradini DIN, sicurezza), 80–86 e le precedenti; LAZ (34).
