# Checkpoint — genesi, i limiti delle caselle sono quelli del codice

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
83d2373e

## Completato
- `dKg` 5–200 (era 10–120) e `dRitFila` 8–300 (era 8–200): la pagina rifiutava un valore che usava. Prova in run-kpi
  su tutte e 19 le caselle lette da `valoreCampo` (3368/0; cade col vecchio `max="120"`). `genesi-campi-fuori-limite`
  aggiornato (300), sano 9/9 e controprova OK. Giro node 47/47 (4710).

## Prossimo passo atomico
Il 3D ha lo stesso difetto, misurato: volata dal 2D con 150 kg/foro → «PF 1,34»; un tocco sul vento → «PF 1,07»
(cioè 120 kg), con la casella `pKg` che continua a dire 150. `liveApply` e `readParams` usano
`valoreCampo(..., 10, 120)` e la casella `pKg` ha `min="10" max="120"`. Portare carica del 3D a 5–200 come il 2D (le
due righe e gli attributi), aggiornare `genesi-pannello-3d-limiti` («900» → «il massimo è 200») e i due regex di run-kpi
che pinnano `P.kg = valoreCampo(..., 10, 120)` e `P.kg=valoreCampo(gvv('pKg'), P.kg, 10, 120)`. Banco: un caso in
`genesi-3d-valori-assenti` (volata da 150 kg: il PF non cambia al tocco del vento). Sonda: `s12.mjs` nello scratchpad.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90, 91. `/ca-contro.log` resta da togliere a mano.
