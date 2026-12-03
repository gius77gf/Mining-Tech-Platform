# Checkpoint — 2026-11-29T08:06:47Z

## Tipo
unit-complete (coda dell'unità sulle controprove)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
9b9cce24

## Completato
Giro delle controprove di Genesi finito (`<scratch>/wt80-contro.txt`, su `af112c8a`): **80 controprove — 56 uscivano
0, 24 uscivano 1, nessuna 3, nessuna non misurata.** Le 24: i 22 della famiglia `exitCode = ko > 0 ? 1 : 0`,
`genesi-campi-assenti` e `genesi-recettore-assente` (curato in questa coda: controprova 0 «16 prove cadute», sana
19/0). Il runner sul committato `9b9cce24`: `tutti.mjs "--solo=input relativo/polare"` → «2 banchi a posto, 0 da
guardare», uscita 0.

## Verifiche
numeri-nei-documenti 43/0, iniezioni-fresche 985/985, date-checkpoint e suite-collegate verdi. Nessun numero
sorvegliato cambia.

## Osservato e non ancora curato (candidati, da misurare)
- scheda «Approfondimento — esplosivo»: il testo dice «il **piu** economico» senza accento (`apps/genesi/esplosivi.json`
  e `genesi.html`): censire gli accenti mancanti nei testi che il cliente legge (solo nei TESTI, non nei nomi dei campi);
- a 320×568 la scheda dell'esplosivo finisce 7 px sotto la barra in basso (solo margine: il testo non è coperto).

## Prossimo passo atomico
1. Lanciare la conferma vera in background e guardare che il file cresca:
   `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi- > <scratch>/giro-genesi.log 2>&1`; leggerla con
   `node apps/deepwork-id/tests/browser/leggi-giro.mjs <scratch>/giro-genesi.log`.
2. Intanto: gli accenti mancanti nei testi di Genesi che il cliente legge — `grep -n "piu \|perche \|puo \|gia \|cosi \|
   e' " apps/genesi/esplosivi.json` e le stringhe (non gli identificatori) di genesi.html; curare, banco o prova che
   legga la scheda renderizzata.
3. Poi B3: le 47 funzioni della pagina che leggono una o due variabili del modulo.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
