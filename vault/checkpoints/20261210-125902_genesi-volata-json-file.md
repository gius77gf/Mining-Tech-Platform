# Checkpoint — 2026-12-10T12:59:02Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
f6418039 — Genesi: il .volata.json dichiara le file della scena che porta

## Completato
Premuti i sei bottoni dei file con 180 fori (sonda in scratchpad `foto/s32.mjs`): piano di carico CSV (182
righe), DXF (180 CIRCLE), XML d'innesco (180 `<Hole>`), scheda CSV, report (88 kB): tutti con 180 fori, zero
«NaN»/«undefined». Il `.volata.json` (bottone «Esporta» del 3D) descrive la scena e portava 12 fori, ma
`geometria.file` era letto da `D2.file` (progetto aperto): `file:6` con tutti i fori sulla fila 1. Ora
`_fileScena` = fila massima dei fori che escono; il toast dice «la scena del 3D / del progetto 2D, N fori su M
file». `genesi-documenti-che-escono` 109/109 (sezione 4quater + messaggio in 4ter), controprova 19/19, 33 KO.

## Verifiche
giro-node 47/47; foro-per-foro 214/214; iniezioni-fresche pulito.

## Prossimo passo atomico
1. Leggere il giro del browser su 3a7b1ed8 (pid 3703, `giro-genesi/registro2.log` nello scratchpad) quando
   finisce, con `leggi-giro.mjs`; attesa la controprova di `genesi-scheda-foro-numeri` caduta per ragione nota.
2. Giro mirato su HEAD: `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-import,genesi-innesco-xml,genesi-piano-innesco,genesi-frasi-limite,genesi-foro-per-foro,genesi-tempo-foro,genesi-scheda-foro,genesi-tabella,genesi-documenti`.
3. Unità dopo: la stessa domanda «che cosa descrive questo file?» sugli altri cinque file — il report e il piano
   di carico leggono il progetto 2D (`D2`): verificare che nessuno mescoli scena 3D e progetto 2D (es. la MIC o
   la carica del report presa da `P` mentre i fori vengono da `D2`).

## Blocchi
Nessuno. Decisioni 33, 34, 66, 76, 77, 78, 89, 90, 91 intoccate. `/ca-contro.log` alla radice del disco va tolto a mano.
