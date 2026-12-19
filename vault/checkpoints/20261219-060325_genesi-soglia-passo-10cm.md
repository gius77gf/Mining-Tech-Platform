# Checkpoint — Genesi: il passo del file si dice sopra i 10 cm, in un posto solo

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 7b40fb9b

## Completato
- KO vero del giro 52 (su dfc4300a), passata «Genesi: il file del ritaglio dice che cosa contiene»: «e nessuna nota,
  perché il rilievo è intero» — la griglia di prova del banco («9.5», «0.2») riceveva la nota dei 10 cm. Chiuso:
  `passoMassimo` → `p > 0.1`; `testoRitaglio` e `rigaRilievoSalvato` usano `passoMassimo([…])` invece di una loro copia
  della soglia (`> 0.01`).
- Misurato prima: sui campioni di `apps/deepwork-id/tests/campioni` le due soglie danno gli stessi file (i quattro da
  10 m; il PNEZD senza nomi è già zittito da «Colonne»).
- Prove: run-pointcloud 74/0 (asserzioni riscritte: fino a 10 cm compresi niente, sopra sì; LAS con scala 0,5),
  run-kpi 3490/0 (+1 asserzione nella prova della Home). Banchi rilanciati sul disco: `genesi-visore-ritaglio` 9/0 e
  controprova 0, `genesi-visore-precisione` 8/0, `genesi-fronte-importato` 10/0.
- Il giro 52 continua a mostrare quel KO: è vero al SUO commit, non a questo.

## Prossimo passo atomico
A giro 52 finito: leggerlo (il KO del ritaglio e la sua controprova sono attesi e chiusi qui); applicare
`scratchpad/dopo-giro/banco.cjs` a `genesi-visore-precisione`; poi un giro 53 su HEAD.

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–116 attendono il fondatore.
