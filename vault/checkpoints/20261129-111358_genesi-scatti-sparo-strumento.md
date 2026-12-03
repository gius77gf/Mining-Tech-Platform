# Checkpoint — 2026-11-29T11:13:58Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
15213f48

## Completato
Lo strumento degli scatti dello sparo in qualità piena e a tempo fermo è passato dallo scratchpad ai test:
`apps/deepwork-id/tests/browser/genesi-scatti-sparo.mjs <uscita> [--radice=] [--porta=] [--tag=] [--viste=] [--tempi=] [--camere=]`.
Dichiarato «NON VA IN npm test» (suite-collegate 3/0, 316 file). Si ferma se la riga del regolatore cambia (provato, uscita 2).
Giro node: 4601 (era 4600: una suite conta i file), documenti aggiornati.

## Prossimo passo atomico
Estetica dello sparo, quinta parte — ombre di contatto: misurare PRIMA se cumulo (`pileMesh`) e sassi (`chunkMeshes`)
proiettano ombra (`castShadow`) e se la luce del sole copre l'area del cumulo allargata (camera d'ombra ±130 m: sì).
Scattare con `genesi-scatti-sparo.mjs --camere=0,1 --tempi=3500,16000`, guardare sotto il cumulo e sotto i sassi a terra.
Se mancano: `castShadow=true` su cumulo e sassi (costo: un passaggio d'ombra in più per i sassi, solo in qualità Piena/Media).
Poi mostrare al fondatore lo stato complessivo dello sparo (scatti a 2×).

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
