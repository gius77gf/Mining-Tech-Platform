# Checkpoint — 2026-12-07T07:43:40Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
814d5f6d

## Completato
- `interi-superfici` crollava SEMPRE in Campo (`fill` su `#senza-id-1` scaduto a 30 s: la pagina ridisegna la lista
  dopo il primo campo e il nome provvisorio si perde) e quindi non arrivava mai a Genesi. Ora i nomi si ridanno prima di
  ogni campo e un campo sparito durante la prova è dichiarato «ridisegnato, non misurato». Via `tutti.mjs`: passata
  sana e controprova verdi (2 a posto, 0 da guardare); Genesi 10/10 campi interi digitati, Campo 3/4 con il quarto
  dichiarato. Toccato solo il banco (infrastruttura del giro), nessun file di prodotto di Campo.

## Resta, fuori mandato (solo Genesi)
- `tendine-nelle-finestre · controprova`: l'iniezione su `#vf-esito` di Scudo non fa più cadere i 320 px.

## Prossimo passo atomico
Controllare le risposte del fondatore. Poi lanciare il giro completo dei banchi di Genesi sulla copia del commit
(`node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-`, ~1h45, in background) per avere il verdetto con il
visore fra le superfici, e leggerlo con `leggi-giro.mjs`.

## Blocchi
Decisioni aperte: 33, 38, 65, 66, 80–89, 34 (LAZ).
