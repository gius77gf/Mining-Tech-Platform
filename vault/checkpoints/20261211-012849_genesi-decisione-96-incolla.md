# Checkpoint — la ricerca su tastiera e appunti, e la decisione 96 (incollare una colonna nella tabella)

## Tipo
unit-complete (ricerca letta + candidato di prodotto scritto in DECISIONI, niente costruito)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base 124664c0)

## Che cosa è stato fatto
- Ricerca in sottofondo (solo la metà sul mondo), committata in
  `research_notes/Tabella dei fori nei concorrenti/tastiera-e-appunti.md`: 8 prodotti × 6 comportamenti, 16 righe
  [letto]. Solo l'editor di tabelle di Datamine documenta incolla (Ctrl+V), copia e «riempi in giù» (Ctrl+D);
  BlastLogic e Kirra hanno Invio/Esc legati agli strumenti di mappa, non alle celle; Kirra modifica più fori dalla
  selezione (Genesi lo fa già); SHOTPlus/BlastIQ solo esportazione (pagine 403). Fonti riguardate a campione.
- Delta dal meccanismo: in Genesi la tabella si modifica una cella alla volta (`applicaValoreForo` dal `change` di
  `#ft-corpo`), nessun incolla su più fori né «riempi in giù». Aggiungerli è una scelta di prodotto: **decisione 96**
  in docs/DECISIONI_WEEKEND.md con tre strade, niente costruito. Il difetto dell'incolla che guasta il numero è
  separato (lettore condiviso, roadmap, serve il permesso per `shared/`).

## Stato roadmap
Decisioni aperte: 33, 34, 66, 76, 77, 78, 89–96 intatte.

## Prossimo passo atomico
Seconde passate su Genesi: la Riconciliazione con la volata da 180 fori a 390 px — aprire la finestra, scrivere i
valori reali coi decimali e uno «boh», salvare, premere «Esporta», aprire il CSV; guardare gli scatti. Prima
leggere `genesi-riconciliazione-storico`, `genesi-riconciliazione-oversize` e `genesi-riconciliazione-sintesi` per
non rifare domande già fatte.

## Blocchi
La correzione del lettore dei numeri vuole il permesso di toccare `shared/`.
