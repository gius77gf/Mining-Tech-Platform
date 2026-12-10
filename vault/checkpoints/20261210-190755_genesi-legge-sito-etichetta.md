# Checkpoint — 2026-12-10T19:07:55Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente f4d24660)

## Completato
- Legge di sito di Genesi con 40 referti: la scritta «limite N mm/s» del diagramma non ha più il posto fisso in alto
  a sinistra (dove i referti con la PPV alta e la retta al 95° la coprivano: 2 pallini + 2 rette a 390 px, 1 + 1 a
  1366). Sceglie fra quattro posti quello con meno ostacoli.
- `postoMenoAffollato(candidati, {cerchi, poligoni})` in `genesi-data.js` (accanto a `rettangoloRuotato` e
  `poligonoSovrapposto`), 1 prova in `run-kpi` (3380). Copertura genesi-data 304/304, condivisi 478/478.
- Banco `genesi-legge-sito-etichetta.mjs` (porta 9885): 7/7; controprova 4 cadute. Registrato in `tutti.mjs` (614).
- Tolta la classe d'aggancio `sito-lim` (la prendeva `classi-orfane`): il banco riconosce la scritta da colore e testo.
- Giro `node` 47/0, 4737 asserzioni; numeri nei documenti 45/0.

## Prossimo passo atomico
Stesso diagramma, seconda domanda: la scritta «questa volata» (in alto accanto alla linea verticale) può finire
sui pallini quando la volata in corso cade a distanza scalata corta. Costruire il caso (volata salvata con MIC
calcolabile e SD ~12, 40 referti), misurare con getBBox come nel banco nuovo; se tocca, farle scegliere il posto
con `postoMenoAffollato` (in alto o in basso accanto alla linea) e aggiungere la domanda al banco.
Decisioni 33, 34, 66, 76, 77, 78, 89–93 restano intoccate.

## Blocchi
Nessuno.
