# Checkpoint — 2026-12-10T04:06:41Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
ea057b4f — genesi-disegno-a-riposo: la precondizione non scatta più per colpa del difetto

## Completato
- Giro completo di Genesi su 66856e07: 236 a posto, 0 KO veri, 0 righe «non ho guardato».
- Controprova di genesi-disegno-a-riposo: soglia della precondizione 30 → 20 giri/s (misurata sotto il difetto
  stesso); controprova OK, sana 5/5.

## Prossimo passo atomico
1. Ciclo nuovo (03:45 è passato): canarino su vault/ULTIMO_CICLO.md con l'ora vera e l'hash di partenza.
2. Poi `tutti.mjs --solo=genesi-disegno,genesi-unita` sulla copia dell'ultimo commit.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90, 91.
