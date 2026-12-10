# Checkpoint — 2026-12-10T19:52:49Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente 1313f006)

## Completato
- Signature-hole di Genesi: il tracciato del composito (`_sigSpark`) non prende più un campione ogni `st`
  (aliasing: picco disegnato 85–90% del vero, onda più lenta inventata, deriva finta in fondo) ma il minimo e il
  massimo di ogni fetta (`puntiMinMax` nel modulo). Picco 100% su tre onde; scatti a 390 e 1366 guardati.
- run-kpi 3383; controprova su worktree (passo fisso rimesso): cade. Vicino signature-hole-file 7/7.
  Giro `node` 47/0, 4741 asserzioni; numeri nei documenti 45/0.

## Prossimo passo atomico
Seconda passata su Genesi: la tabella della legge di sito con un file del sismografo VERO e largo (CSV con 12
colonne, intestazioni in inglese, separatore virgola, 200 righe) — premere «Importa referti», guardare la proposta
di mappatura delle colonne (`_sitoMappaColonne`) e la tabella di anteprima a 390 px; prima leggere il banco
`genesi-legge-sito-referto` e le prove di `_sitoMappaColonne` in run-kpi per non rifare domande già fatte.
Decisioni 33, 34, 66, 76, 77, 78, 89–93 restano intoccate.

## Blocchi
Nessuno.
