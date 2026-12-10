# Checkpoint — 2026-12-10T19:32:38Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente 0b29d3e7)

## Completato
- Storico della Riconciliazione di Genesi: una riconciliazione senza nome si chiama «20/08/2026 alle 10:19» (non
  «2026-08-20 10:19»); i timbri vecchi con la Z (prima di bb8b8815) si leggono nell'ora locale; un valore reale scritto
  e non capito come numero si mostra fra «» invece di «—».
- `nomeRiconciliazione(r)` e `realeScritto(v, dec)` in `genesi-data.js` (import di `timbroLocale` da dw-shell);
  1 prova in `run-kpi` (3381, verde in UTC e in Europe/Rome); controprova su worktree: ognuno dei due difetti cade.
- Banco `genesi-riconciliazione-storico.mjs` (porta 9903): 5/5, controprova 3 cadute, registrato (616 esecuzioni,
  285 file).
- Vicini 10 / 109 / 42 a zero KO. Giro `node` 47/0, 4739 asserzioni; numeri nei documenti 45/0.

## Prossimo passo atomico
Stessa finestra, il file: premere «Esporta» della Riconciliazione con lo stesso storico (timbro vecchio con la Z,
«boh» nella gittata) e aprire il CSV: la colonna del timbro dice l'istante in un modo che un foglio di calcolo legge?
il «boh» esce come testo o come cella vuota? Prima leggere `csvRiconciliazione` in genesi-data.js e il banco
`genesi-documenti-che-escono` (sezione della riconciliazione) per non rifare una domanda già fatta.
Decisioni 33, 34, 66, 76, 77, 78, 89–93 restano intoccate.

## Blocchi
Nessuno.
