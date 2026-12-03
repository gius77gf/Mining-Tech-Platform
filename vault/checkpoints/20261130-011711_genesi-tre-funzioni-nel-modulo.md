# Checkpoint — 2026-11-30T01:17:11Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
d19f1f4f

## Completato
Le tre funzioni pure trovate dal censimento delle estraibili salgono in `apps/genesi/genesi-data.js`:
- `badgeValidatore` (era `badge` dentro `renderScheda2D`; nella scheda resta `const badge=badgeValidatore;`);
- `_dxfBilancioHtml`;
- `_borraggioTroppoLungo` (il modulo ora importa `plurale` da `dw-shell.js`).

Nella pagina sono stati tolti due import rimasti senza chiamante: `verdettoValidatore` e `DXF_FRECCIA_ARCO_M`.

La prova nuova in `run-kpi.mjs` porta il totale a 3309 (3.811 in tutto). Il test G29 controlla adesso che la scheda chiami
`badgeValidatore`. Controprova: tre difetti rimessi uno per uno, e ognuno fa cadere la prova nuova. Questi sono:
- il «non calcolabile» detto «bene»;
- il plurale fisso;
- il nome dell'unità non protetto.

Documenti aggiornati: 3.811 prove, 4606 asserzioni, 431/431 condivisi (`genesi-data.js` 257/257), tabella del cantiere
(163 funzioni, 33 «com'è», 91 su 163).

## Verifiche
- run-kpi 3309/0; giro-node 47/0 letto prima del commit; numeri-nei-documenti 43/0.
- Banchi del browser sulle superfici toccate: da lanciare sul commit (vedi sotto).

## Prossimo passo atomico
1. `node apps/deepwork-id/tests/browser/tutti.mjs` con `--solo=` sui banchi della scheda e del DXF:
   `genesi-dxf-import`, `genesi-foro-per-foro`, `genesi-validatore-stem-sub-null`, `genesi-rigidita-timing-null`,
   `genesi-spalla-diametro-null`, `genesi-muckshape-decking-null`, `genesi-frasi-limite`, `genesi-campi-assenti`,
   `genesi-numeri-tranquilli`, `genesi-parole-del-codice`. Leggere il registro con `leggi-giro.mjs`.
2. Modalità di sparo: scatti sul telefono delle quattro modalità a 0,85 e 6 s.

## Blocchi
Decisioni 28, 33–40, 42, 43 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
