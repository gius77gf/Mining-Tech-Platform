# Checkpoint — genesi, la finestra del relief non corregge in silenzio

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
72611ef4

## Completato
- `dlRelLo`/`dlRelHi`: guardiaVuoto + guardiaDecimale (nome dichiarato con `data-nome`, letto da `nomeCampoD2`), alto
  sotto il basso rifiutato col perché, spostamento dell'alto detto. Banco nuovo `genesi-finestra-relief` (8 prove,
  controprova 6 KO), registrato: 597 esecuzioni, 276 file. Giro node 47/47 (4709).
- Guardato senza difetti: rotazione dei tratti (vuoto e illeggibile hanno il loro messaggio, 0 riconosciuto).

## Prossimo passo atomico
Le caselle «Carica (kg/foro)» (`dKg`, min 10 max 120) e «Ritardo fila» (`dRitFila`, max 200) dichiarano limiti più
stretti del codice (`valoreCampo(..., 5, 200)` e `(..., 8, 300)`). Misurato: volata salvata con 150 kg/foro → la
scheda usa e scrive «150 kg/foro», ma riscrivere 150 nella casella dà «il massimo è 120». Allineare gli attributi
`min`/`max` delle due caselle ai limiti del codice (5–200, 8–300), NON il contrario (stringere il codice cambierebbe
volate salvate). Banco: una sezione in `genesi-finestra-relief` o un banco «limiti delle caselle = limiti del codice»
che confronta staticamente gli attributi con `valoreCampo` (la sonda python del 10/12 nel messaggio del checkpoint
precedente: 2 discordanze su 28 caselle).

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90, 91. `/ca-contro.log` resta da togliere a mano.
