# Checkpoint — 2026-12-15T14:13:14Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
a3e5e76b

## Completato
- `schedaForo3D`: «tempo di sparo non noto» invece di «0 ms», il trattino senza unità.
- Due controprove (timing-nominale, import-esplosivo-innesco) contano le iniezioni distinte: niente più «⛔» a ogni giro.

## Stato roadmap
Seconde passate su Genesi.

## Prossimo passo atomico
Le altre righe «controprova» di Genesi che stampano un ⛔ pur uscendo 0: lanciare TUTTE le controprove Genesi con
`node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-` è troppo lungo (2 h); invece `grep -l "⛔" ` sui log
delle controprove del prossimo giro completo con `leggi-giro`, oppure un giro mirato sui banchi che stampano «⛔» in una
riga di riepilogo della controprova (`grep -n 'CONTROPROVA) console.log(.*⛔' genesi-*.mjs`).

## Blocchi
Decisioni aperte del fondatore: 99, 98, 92, 81, 65/49/50/46/87/43, 34.
