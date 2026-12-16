# Checkpoint — Genesi: i due import CSV dicono quali righe hanno lasciato fuori

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- `apps/genesi/genesi-data.js`: `deviazioneForiDaCsv` e `_riconParseCampo` restituiscono `persi`
  ([{nome:'riga N', ragione}], N = riga del file da `nRighe` di `leggiCsv`); `_ragioneCella` nuova
  («manca X» / «X non si legge («…»)»); `_riconRiassuntoCampo` porta `persi`; `riconCampoHtml` usa
  `frasePersi` (shared, solo importata) e tiene la frase vecchia per riassunti senza `persi`.
- `apps/genesi/genesi.html`: import di `frasePersi`; nel pannello del rilievo di deviazione una riga sotto il
  conto (il conto resta: è gancio di `genesi-rilievo-deviazione`).
- Prove: run-kpi +1 (3483), una aggiornata; controprova in worktree: 2 cadute. Banco genesi-rilievo-deviazione
  6/6 (controprova 3 cadute; il giro 31 l'aveva già eseguito prima della modifica). Scatto a 390 px guardato.
- Contatori: prove 3.997, asserzioni giro node 4898, condivisi 552/552 (genesi-data 369/369).
- `shared/` non toccato.

## Prossimo passo atomico
Leggere giro-genesi-31 con `leggi-giro.mjs` quando il pid muore (attesa in background già lanciata). Poi
giro-genesi-32 `--solo=genesi-` su HEAD. Poi lo spazio che non va a capo in `fraseCampiXmlIlleggibili`
(prova run-kpi «resta 3,25 m» e regex del banco genesi-xml-campi-illeggibili insieme, solo dopo che il giro 31
l'ha eseguito — l'ha già eseguito se è oltre la riga 9565 del suo tutti).
