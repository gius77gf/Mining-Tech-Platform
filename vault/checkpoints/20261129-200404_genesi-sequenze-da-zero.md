# Checkpoint — 2026-11-29T20:04:04Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
5b31e468

## Completato
**Ogni sequenza parte da 0 ms** (decisione del fondatore, estende la 41): V-cut e box partivano da 10,5 e 52,5 ms perché
il centro cade fra due fori o fra due file. In sequenzaSuMaglia lo scalamento vale per tutte le sequenze; prova nuova
«ogni sequenza parte da 0 ms» (riga, diagonale, V-cut, box × sx/dx, più un ritardo a mano che resta) con controprova
(cade se lo scalamento torna solo sulla diagonale; modulo ripristinato dalla copia). run-kpi 3308, totale 3.810, giro 4605.
Il giro completo dei banchi di Genesi sta girando su 5b31e468 (prima di questa unità): i tempi di V-cut e box nel browser
andranno riverificati coi banchi mirati dopo questo commit.

## Verifiche
- giro-node 47/0 letto prima del commit; run-kpi 3308/0; numeri-nei-documenti 43/0.

## Prossimo passo atomico
1. Leggere il giro completo su 5b31e468 con leggi-giro.mjs quando finisce.
2. Banchi mirati sui tempi (piano d'innesco, scheda, MIC, sequenza, 3D) sul commit di questa unità.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
