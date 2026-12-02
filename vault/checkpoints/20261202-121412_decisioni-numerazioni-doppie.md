# Checkpoint — 20261202-121412 (UTC, da date -u)

## Tipo
unit-complete (solo documenti)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
bbad1da4

## Completato
Misurando caselle e righe per estendere il controllo della «porta d'ingresso», trovato un difetto più grave del
conto: in docs/DECISIONI_WEEKEND.md le CASELLE numerate (blocchi datati in alto) e le SEZIONI «## N.» usano gli
stessi numeri per domande diverse — 26 numeri (il 15 e dal 19 al 43), contati con uno script che confronta il titolo
della casella con quello della sezione. Esempio: «33» = casella Sentinella (valore senza data) e sezione Genesi
(cariche diverse e gittata). Rinumerare romperebbe i riferimenti in commit e checkpoint: aggiunto in cima un avviso e
la regola «decisione N = sezione ## N. e riga N della tabella; le caselle si citano col titolo».
numeri-nei-documenti 43/0.

## Prossimo passo atomico
Il controllo della porta d'ingresso (numeri-nei-documenti.mjs) potrebbe pretendere che nessun numero nuovo collida:
una casella «**N.**» nuova con N già usato da una sezione «## N.» con un altro titolo → cade. Misurare prima sui 26
attuali (vanno dichiarati come lascito per data, non a elenco) e provare la controprova nei due versi.

## Blocchi
Decisioni del fondatore; LAZ (decisione 34); merge PR #345 senza OK.
