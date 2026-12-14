# Checkpoint — la tabella foro per foro contro il consuntivo nel modulo

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- `_riconForiHtml` (pagina) → `riconForiHtml(holes, righe)` nel modulo, parola per parola; la pagina tiene il legame
  in una riga e non importa più `confrontoPerForo` né `sintesiConfrontoPerForo` (non li usa più). Aggiornato il
  commento di `deviazioneForiDaCsv` che indicava `simulaPerforazione` «della pagina».
- +4 prove in run-kpi (3417) sul TESTO della tabella; controprove 6/6. Banchi sulla copia: sintesi della
  riconciliazione 5/0, esito detonazione uscita 0, frasi limite 42/0. giro-node 47/0, 4800 asserzioni.
- Numeri: 3.925 prove, condivisi 508/508, genesi-data 326/326.
- Il giro del browser ripreso con `--da=219` su f821de54 sta girando (`scratchpad/giro-genesi-7.log`): finora 0 KO.

## Prossimo passo atomico
Quando il giro `giro-genesi-7` finisce: leggerlo con `leggi-giro.mjs` (prima «non ho guardato»), scrivere l'esito
nella roadmap. Poi il prossimo candidato da `genesi-estraibili.mjs --elenco` fra le «una o due» che compongono testo
che esce: `_riconCampoHtml` (legge `_ricCampo`, `GDB`; chiama `computeKPI`) — da valutare se il `GDB` si può passare.

## Blocchi
- Decisione 98 (deviazione dei fori), rosa 65/49/50/46/87/43, 34 (gltfpack): nessuna risposta.
