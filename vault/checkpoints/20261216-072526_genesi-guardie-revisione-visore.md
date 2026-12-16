# Checkpoint — 2026-12-16T07:25:26Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è d0cafbdb)

## Completato
Guardia sul sorgente in run-kpi per le correzioni della seconda revisione del visore: richiami GLB che guardano
`superata()`, `fermaLettore()` su una lettura superata, eredità dell'origine per il lavoratore nel service worker
(prima della decisione da dove servirlo), punti ceduti dal lavoratore. Controprova: tolta ciascuna riga, la prova cade
(misurato in node su copia in memoria). Contatori: prove 3.978, giro node 47/47 e 4.865 asserzioni.

## Prossimo passo atomico
Quando `giro-genesi-26` finisce (pid in scratchpad/forzati/giro26.pid): `node apps/deepwork-id/tests/browser/leggi-giro.mjs
scratchpad/forzati/giro-genesi-26.log`. Poi aggiungere a `genesi-visore-lettore.mjs` la prova del lavoratore fermato
(grande poi piccola .xyz: la piccola arriva prima della fine della grande; con `--difetto=3` che toglie
`if(_inAttesa.size) fermaLettore();` la piccola arriva DOPO), e a `genesi-aggiornamento` quella del lavoratore servito
dalla cache con la pagina in cache. Registrare le controprove in tutti.mjs.

## Blocchi
Nessuno.
