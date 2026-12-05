# Checkpoint — 2026-12-05T04:05:44Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
cf759776 — Genesi visore: i punti sul bordo della nuvola restano nel ritaglio e nel file

## Completato
- I nove LAS di laspy aperti nel visore: conti giusti. Il ritaglio «tutto» perdeva i punti sul bordo (116/120) e
  li perdeva anche dal file esportato: tolleranza in `insideCrop`. Banco `genesi-visore-las.mjs` (12 prove,
  controprova OK). 559 esecuzioni, 258 file; giro node 4670.

## Prossimo passo atomico
I campioni PLY di plyfile (`campioni/ply-da-plyfile`) nel visore, allo stesso modo: «Elementi» e ritaglio contro
la verità del generatore, e un file esportato aperto. Se si leggono già giusti, aggiungerli a
`genesi-visore-las.mjs` (rinominandone l'intestazione) invece di scrivere un banco nuovo.

## Blocchi
Decisioni del fondatore: 66 (gradini DIN, sicurezza), 80–86 e le precedenti; LAZ (34).
