# Checkpoint — i numeri per Sentinella nel modulo

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- Il corpo di `_sentDati` (il conto, non la preparazione dello stato) → `datiPerSentinella(d, geom, kpi, sito, mic)`
  nel modulo. La pagina tiene `genMaglia2D`/`computeSeq2D` e passa i valori nello stesso ordine; non importa più
  `normaConFrequenza`.
- +3 prove (3427) e la prova sulla distanza del recettore riscritta per chiedere alla funzione. Controprove 6/6.
- Banchi sulla copia: foro per foro 0, numeri tranquilli 40, frasi dei ponti 6, dati rovinati 7, maglia assente 40,
  documenti che escono 109. giro-node 47/0, 4810 asserzioni. Numeri: 3.935, condivisi 511/511, genesi-data 329/329.

## Prossimo passo atomico
`muckShape` (forma del cumulo: legge `D2`, `CAL`, chiama `selEsplosivo`, `rockFactorA`) — guardare se scrive su `D2`
o sul DOM; se è un conto puro, passarle esplosivo, fattore di roccia e calibrazione. In alternativa `flyrockInv`
(legge `D2`, `selEsplosivo`, `selRoccia`).

## Blocchi
- Decisione 98 (deviazione dei fori), rosa 65/49/50/46/87/43, 34 (gltfpack): nessuna risposta.
