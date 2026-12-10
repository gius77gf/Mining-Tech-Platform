# Checkpoint — genesi, isocrone senza pezzetti staccati

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
0fb0a728

## Completato
- `senzaFrammenti` nel modulo (prove in run-kpi, 3371/0): a 390 px nessun pezzo di isocrona sotto i 12 px (erano 25
  a 10 ms), a 1366 lunghezze identiche al pixel. Domanda aggiunta a `genesi-isocrone-etichette` (26/26, controprova
  12 KO). Giro node 47/47 (4714).
- Ricerca di fianco (`research_notes/Etichette delle isocrone in pianta/mondo.md`): convenzioni USGS/Esri coerenti con
  la scelta fatta; nessuna fonte aperta sui concorrenti per le collisioni etichetta-foro. Niente da cambiare.

## Prossimo passo atomico
Ripassare gli altri strati della pianta 2D che nessun banco guarda a 390 px con la stessa domanda «che cosa copre che
cosa»: la mappa del relief (`dlRel`), l'energia (`dlEne`) e la rete d'innesco (`dlInn`) — accenderli uno per volta a
390 e 1366, guardare lo scatto e, per le scritte sulla tela, intercettare `fillText`/`roundRect` come fa
`genesi-isocrone-etichette` per contare quelle che coprono un foro.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90, 91. `/ca-contro.log` resta da togliere a mano.
