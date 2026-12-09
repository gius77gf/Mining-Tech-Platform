# Checkpoint — 2026-12-09T23:19:24Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
0baf9cf1 — genesi: a schermo un numero non va più a capo senza la sua unità

## Completato
- legaUnita (genesi-data.js) esportata, tag-safe, con kg/foro e ms/m; la pagina la usa sui riquadri dell'obiettivo e
  del confronto spalla, con .nu{white-space:nowrap}. run-kpi 3366 (+1).
- Banco nuovo genesi-unita-schermo.mjs (porta 9824): 13 prove, controprova 3 KO. Registrato (591 esecuzioni, 273 file).
- Giro completo di Genesi sulla copia di 15445c25 letto con leggi-giro: 229 a posto, 2 KO — entrambi «Togli» del
  banco del Tocco, aggiunto DOPO quel commit (banco più nuovo della copia). Nessuna riga «non ho guardato».
- Scatti guardati: scheda del foro e rientro XML a 320/1366, nessun difetto.

## Prossimo passo atomico
1. Leggere scratchpad/giro-mirato.log (tutti.mjs --solo=genesi-foto,genesi-colonna,genesi-unita,genesi-obiettivo,
   genesi-pannello sulla copia di 0baf9cf1, pid in scratchpad/giro-mirato.pid) con leggi-giro: deve uscire 19/0 e
   confermare che i 2 KO del giro lungo erano la copia vecchia.
2. Estendere la sonda delle unità a capo (genesi-unita-schermo) ad altri stati: finestra Riconciliazione, Legge di
   sito, Home con volate salvate, KPI del 3D a fine sparo.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90.
