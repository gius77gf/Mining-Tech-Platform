# Checkpoint — 2026-11-30T00:50:24Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
229399ac (canarino)

## Completato
- **Decisione 42**: la polvere a fine sparo copre il cumulo. È scritta al posto della domanda, che il riavvio della
  sessione aveva chiuso senza risposta. Raccomandazione: allungare la linea del tempo.
- **Cumulo finale nelle quattro modalità, misurato** (`<scratch>/est/forme.mjs`). Larghezza del cumulo e volume ai lati:

  | modalità | larghezza | volume ai lati |
  |---|---|---|
  | riga | 51 m | 36% |
  | diagonale | 51 m | 36% (baricentro ±1,6 m verso il lato di partenza) |
  | V-cut | 46 m | 27% |
  | box | 55 m | 42% |

  Il box del 3D (`vx += (f.x-_cxB)*0.10`) allarga il cumulo, mentre la scheda del 2D dice «cumulo compatto centrale».
  → **Decisione 43**, con le fonti di seconda mano. Raccomandazione: togliere la spinta laterale del box. Nessun codice
  toccato.
- **Bordo «a lobi» dal drone, misurato e scartato** (`<scratch>/est/lobi.mjs`): 5 lobi in Piena e 3 in Base, sporgenti
  1,5–3,5 m su 50 m di bordo.

## Verifiche
- numeri-nei-documenti 43/0; giro-node letto prima del commit.

## Prossimo passo atomico
1. Portare nel modulo le tre funzioni pure trovate dal censimento (`_dxfBilancioHtml`, `_borraggioTroppoLungo`,
   `badge`), ognuna con le sue prove in `run-kpi.mjs` e la riesportazione per la pagina. Prima: cercare tutti i punti
   che le chiamano.
2. Modalità di sparo: scatti sul telefono (`--viste=tel:390x844`) delle quattro modalità a 0,85 e 6 s.

## Blocchi
Decisioni 28, 33–40, 42, 43 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
