# Checkpoint — la volata salvata nel modulo, e il giro completo del browser

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- `volSnapshot` (pagina) → `istantaneaVolata(d, nome, kpiDi, utente, adesso, timbro)` nel modulo, parola per parola;
  la pagina tiene `volSnapshot(nome)` in una riga e non importa più `sintesiVolata`.
- +4 prove (3424): id/data/autore, fori coi valori propri e copia indipendente, le 43 chiavi del file fissate per nome,
  la riga per Home. Aggiornate 5 prove che leggevano il sorgente della pagina; due che cercavano il corpo della
  funzione fino alla graffa (sarebbero diventate cieche) ora leggono il modulo e cadono se il corpo non si trova.
  Controprove 5/5 (la prima stesura non vedeva `dev` tolto dal salvataggio: aggiunta la prova sulle 43 chiavi).
- ⚠️ Durante le controprove uno script è morto per un `| head` e ha lasciato il difetto iniettato nella COPIA: ripristinata
  da `mod.sano6.js`, verificata con `diff`. Il file vivo non è mai stato toccato.
- Riancorate le iniezioni di `genesi-autore-volata`, `genesi-documenti-che-escono`, `genesi-maglia-assente`. Banchi sulla
  copia, normali e controprove: autore 0 / cadono 4; documenti 109 / cadono 32 (19/19); maglia assente 40 / cadono 18 e
  19 (documenti, riga della Home KO col difetto); errColl/dev 6 / 2; dir/costi 6 / 2. giro-node 47/0, 4807 asserzioni.
- Giro completo del browser: 1–218 su b79b1454 e 219–306 su f821de54 → 0 KO veri, 0 «non ho guardato».
- Numeri: 3.932 prove, condivisi 510/510, genesi-data 328/328.

## Prossimo passo atomico
Portare avanti la cartella viva (`git fetch` + `git merge --ff-only`). Poi il prossimo candidato da
`genesi-estraibili.mjs --elenco`: `_sentDati` (dati per il ponte verso Sentinella: legge `D2`, chiama `genMaglia2D`,
`computeSeq2D`, `computeKPI`, `ppvSite`, `micDaMostrare`) — prima guardare se `genMaglia2D`/`computeSeq2D` MUTANO `D2`:
se sì non è un trasloco puro. In alternativa `muckShape` (D2, CAL).

## Blocchi
- Decisione 98 (deviazione dei fori), rosa 65/49/50/46/87/43, 34 (gltfpack): nessuna risposta.
