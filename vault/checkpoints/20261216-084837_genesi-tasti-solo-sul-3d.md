# Checkpoint — 2026-12-16T08:48:37Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è 9e5a01fc, canarino)

## Completato
Tasti della scena 3D limitati allo schermo 3D, Spazio su un comando lo preme; righe della scheda 2D (.sv-row) con
role=button, tabindex, aria-expanded, Invio/Spazio (apriChiudiRiga), :focus-visible. Banco genesi-tastiera-comandi a 17
prove (manina, righe, Spazio, finestre), stabile 5/5, controprova 12 KO e 5/5 iniezioni. genesi-tasti-3d riancorata
(valida su 2d6dd6f3 e su HEAD). Funzioni nella pagina 185.

## Prossimo passo atomico
giro-genesi-26 ha superato genesi-visore-lettore: portare in genesi-visore-lettore.mjs la prova del lavoratore fermato
da scratchpad/fermato/proto.mjs (difetto 3 = togliere `if(_inAttesa.size) fermaLettore();`, ATTESA 300 ms, soglia
(msGrande-ATTESA)/2; misurato 218 ms sano, 1.249 e 1.495 col difetto); controprova --difetto=3; aggiornare
l'intestazione. Poi leggere giro-genesi-26 quando finisce (pid in scratchpad/forzati/giro26.pid).

## Blocchi
Nessuno.
