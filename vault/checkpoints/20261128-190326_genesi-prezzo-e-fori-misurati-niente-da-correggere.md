# Checkpoint — 2026-11-28T19:03:26Z

## Tipo
unit-complete (due misure che CHIUDONO due sospetti senza toccare il prodotto)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Task completato
1. **«Un prezzo non scritto costa zero»: misurato nel browser, non si raggiunge dalla pagina.** Svuotando il campo
   del prezzo la pagina rimette il valore di prima (`guardiaVuoto`); una volata salvata col prezzo rovinato o senza
   prezzi si apre con quelli di partenza, visibili nei campi. Lo zero esce solo a chi chiama `costoVolata` da node.
   La voce di roadmap è chiusa CON la smentita scritta accanto (l'avevo aperta vedendola solo da node); tolta
   dall'indice delle voci aperte; allineato il commento della prova «a tappeto». Nessuna decisione per il fondatore.
2. **Il tappeto sui FORI: nessun difetto raggiungibile.** Rovinando un valore di un foro (carica, profondità,
   borraggio, diametro, inclinazione, ritardo, posizione) da node escono un `misuraGeom2D` che solleva (posizione
   illeggibile) e un diagramma dei tempi tutto a `NaN` (ritardo «abc») — ma la pagina non passa mai fori così:
   entrano da `foriDaDesign`, che li scarta e li conta (22 righe di prova in `run-kpi`), e i ritardi li scrive
   `computeSeq2D`. Un valore PROPRIO illeggibile ricade sul progetto per disegno (F1), contato all'apertura.
   Sonda: `scratchpad/assenze/tappeto-fori.mjs`. Niente toccato.

## Verifiche
- giro `node`: 47 comandi a posto, 0 caduti (4555).
- browser: sonda `scratchpad/prezzo/sonda.mjs` (cinque stati, CSV e foglio aperti).

## Hash
Il commit di questa unità è quello che contiene questo file. Precedenti: `54c6345b` (canarino delle 18:45),
`352d6199`.

## Prossimo passo atomico
1. **Seconde passate, schermate guardate** (punto 4 del piano): scatti a 390 e 320 px delle schermate di Genesi che
   oggi hanno cambiato testo — la riconciliazione e il riquadro della granulometria nel 3D con il borraggio
   illeggibile (ora devono dire PERCHÉ: «il borraggio non è un numero leggibile…») — e GUARDARLI: la frase è lunga,
   va visto che non esca dal riquadro (`fuori-schermo`, `line-clamp`).
2. Da uno scatto del 28/11 mattina: a 390 px l'etichetta «5 m» della scala della scena 3D sta sotto la barra di
   navigazione — da MISURARE (`getBoundingClientRect` dei due, più hit-test col `pointer-events` forzato).
3. La ragione sbagliata della carica automatica (diametro/borraggio illeggibili → «reimposta la carica per foro»).
4. B3: `computeSeq2D`, `_legendaRighe`, `badge`, `capienzaFrase` (`genesi-estraibili.mjs --elenco`),
   con `chi-cita.mjs` prima di spostare.

## Blocchi
Nessuno nuovo. Ferme al fondatore le decisioni 28, 33, 34, 35, 36, 37, 38.
