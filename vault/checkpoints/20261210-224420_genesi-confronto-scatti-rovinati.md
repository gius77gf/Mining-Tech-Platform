# Checkpoint — 2026-12-10T22:44:20Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente 3edd6e70)

## Completato
- Confronto A/B: uno scatto senza `kpi` è uno slot vuoto (lettore `scatto` del modulo, `scattoSano`, con la copia
  `.illeggibile` prima di riscriverlo); le celle «Impostazione» ed «Esplosivo» passano da `_rEsc` e dicono «—» se
  mancano (prima «undefined undefined», e il nome dell'esplosivo entrava senza escape).
- run-kpi 3386 (una prova nuova sullo scatto senza kpi; fixture dello slot B resa realistica con `kpi: {}`).
- `genesi-dati-rovinati` 7/7 (controprova 7), `genesi-nomi-ostili` 6/6 (controprova 5). Vicini 5/8/57/41 a zero KO.
- Giro `node` 47/0.

## Prossimo passo atomico
Il giro del browser `registro6` (pid 24855): controllare se è finito; se sì, leggerlo con `leggi-giro.mjs`; se no,
rimettere l'attesa con un limite più lungo. Poi lanciare sul committato (worktree, DW_RADICE) i banchi cambiati dopo
eac0884f non ancora verificati lì: genesi-approfondimento-esc, genesi-nomi-ostili, genesi-dati-rovinati.
Decisioni 33, 34, 66, 76, 77, 78, 89–94 restano intoccate.

## Blocchi
Nessuno.
