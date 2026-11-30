# Checkpoint — 2026-11-30T13:07:58Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit dell'unità
bdd1cdf0 (prima: f0b3a98f, canarino)

## Completato
- Camera «Laterale» e «Drone» sul fronte lungo (1 fila da 30) guardate sul telefono: fronte intero, il drone lo mostra
  come una striscia sottile (lo schermo verticale è stretto). Nessun difetto.
- **Censimento dei bottoni di Genesi che nessun banco nomina**: 16 su 89 (`btn-dxf-import btnFronte3D btnHelp
  btnHelpClose btnImport d2-mat dEsplInfo dInnInfo diAllinea diRitAuto dtPiede hgEsporta hgImporta riconCampoOrg
  sigImport sitoImport`). Molti sono premuti per altra via (`hgImporta`/`hgEsporta` girano su `fileIn`/`btnExport`).
- **Banco nuovo `genesi-ispettore-foro.mjs`** sui due che cambiano il progetto: «allinea» e «↺ calcolato». 11/0,
  controprova OK (2 righe ⛔ cadute, iniezioni 2/2). Registrato in tutti.mjs: 535 passate, 246 file.

## Verifiche
- giro-node 47/0 letto da file prima del commit; numeri-nei-documenti 43/0.

## Prossimo passo atomico
1. Decisioni 42, 43, 44 aspettano il fondatore.
2. Dal censimento: `dtPiede` (strumento «piede» della pianta) e `riconCampoOrg` — guardare per MECCANISMO se un banco li
   esercita per altra via (cercare `tool==='piede'` e la riconciliazione con Campo nei banchi); se no, banco come questo.

## Blocchi
Decisioni 28, 33–40, 42, 43, 44 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
