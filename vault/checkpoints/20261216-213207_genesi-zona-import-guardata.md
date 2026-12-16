# Checkpoint — 2026-12-16T21:32:07Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
867c5033

## Completato
- Scatto a 390 px della zona import/export del Progetto 2D col riquadro XML pieno: ordinato, niente fuori posto.
- Riquadro XML a 320 px: dentro lo schermo, nessuno scorrimento laterale.
- Service worker: tiene già pointcloud.js, genesi-formato.js e dw-shell.js (la nuova importazione della pagina per
  il Fronte 3D funziona senza rete).
- Decisione 106: aggiunte la ricerca (nessun precedente documentato) e la stima del costo della strada (a).

## Prossimo passo atomico (preciso)
Dopo che giro-genesi-31 ha eseguito genesi-xml-campi-illeggibili (cercare la sua intestazione nel registro con
leggi-giro a fine giro): in `fraseCampiXmlIlleggibili` (genesi-data.js) usare lo spazio che non va a capo
('\u00a0') fra numero e unità, come fa già l'import della volata JSON; aggiornare insieme la prova in run-kpi
(«resta 3,25 m») e la regex del banco genesi-xml-campi-illeggibili (/resta 3,25\s?m/). Prima no: il banco è nel giro.
