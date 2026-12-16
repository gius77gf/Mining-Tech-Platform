# Checkpoint — Genesi: il banco delle righe scartate guarda anche l'OBJ senza facce

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- `genesi-visore-scartati.mjs`: caso OBJ senza facce (nuvola) con un vertice rovinato → «Elementi 3», «1 vertice…».
  9/9; controprova 5 cadute. giro-node 47/47 (rilanciato dopo il riavvio del worker, che l'aveva interrotto).
- Il riavvio del worker NON ha fermato giro-genesi-31 (pid 3267 vivo, registro che cresce).

## Prossimo passo atomico
Quando il pid 3267 muore: `node apps/deepwork-id/tests/browser/leggi-giro.mjs <scratchpad>/forzati/giro-genesi-31.log`.
Poi giro-genesi-32 `--solo=genesi-` su HEAD (porta 8823 libera, registro che cresce).
