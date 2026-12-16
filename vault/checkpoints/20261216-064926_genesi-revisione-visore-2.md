# Checkpoint — seconda revisione del visore: cinque correzioni

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log`)

## Completato
- `nuvola-poc.html`: GLB superato ignorato; `fermaLettore()` su una lettura superata; ritaglio revocato dopo 60 s.
- `nuvola-lettore.js`: pos/col ceduti come Float64Array.
- `genesi.html`: tre scaricamenti revocati dopo 60 s.
- `genesi-sw.js`: il lavoratore eredita l'origine (rete/cache) della pagina che lo crea.
- Banchi verdi: visore-lettore/gltf/las/ritaglio/senza-rete/rilievo, aggiornamento, documenti-che-escono.

## Prossimo passo atomico
Quando `giro-genesi-26` finisce (pid `$S/forzati/giro26.pid`): leggerlo, poi aggiungere a `genesi-visore-lettore` la
prova del lavoratore fermato (grande poi piccola .xyz: la piccola arriva prima della fine della grande) e del GLB
superato, e a `genesi-aggiornamento` (o un banco suo) quella del lavoratore servito dalla cache con la pagina in cache.

## Blocchi
Nessuno.
