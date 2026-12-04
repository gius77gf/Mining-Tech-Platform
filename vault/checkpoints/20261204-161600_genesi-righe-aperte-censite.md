# Checkpoint — 2026-12-04T16:16:00Z

## Tipo
unit-complete (censimento, nessun codice)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
f03960bb

## Completato
Censimento delle righe ancora aperte di docs/RICERCA_CONTINUA_GENESI.md (sezioni dal 28/11 al 03/12), verificate per
meccanismo:
- legate a una decisione o a una scelta di prodotto (non si toccano): volume art. 128 (54), cut-off (63), sequenza
  animata in pianta (74), firme e sorvegliante (71), accettare un avviso con motivazione (scelta di prodotto);
- LAZ: ancora mancante (`grep -nE "LAZ_NON_LETTO|laz-perf" apps/genesi/*.js` → solo il rifiuto in pointcloud.js),
  bloccato dalla decisione 34;
- riconciliazione col perforato aggiornato e soglie 15 %/35 % scelte dal sito (`ad<15?` cablato in genesi-data.js):
  il documento stesso le dà «da proporre, non urgente», cioè sono scelte di prodotto;
- indice di uniformità di Cunningham: il calcolo c'è; resta solo da leggere la fonte primaria per fissare l'edizione e
  l'intervallo di n.

## Prossimo passo atomico
Ricerca sul mondo (agente in background, WebSearch/WebFetch) sull'intervallo dell'indice di uniformità n di
Cunningham 2005 e su Sanchidrián & Ouchterlony 2016, cercando PDF aperti. Poi confrontare con il clamp
`Math.max(0.7, Math.min(2.2, nU))` in `buildSim` e con `indiceUniformita` in genesi-data.js. Se la fonte dà un altro
intervallo, è una formula: va scritta come decisione, non cambiata.

## Blocchi
Decisioni del fondatore: 66 (gradini DIN, sicurezza), 80, 81, 82, 83, 84 e le precedenti; LAZ (34).
