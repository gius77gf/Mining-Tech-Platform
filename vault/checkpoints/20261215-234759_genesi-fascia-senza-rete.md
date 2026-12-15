# Checkpoint — 2026-12-15T23:47:59Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
2c7734d8 (il commit di questa unità contiene anche questo file)

## Completato
- Fascia «sei senza rete» in Genesi solo nel modo organizzazione (`dwUiAggancia({ alone: '.hg-item', senzaRete: GDB.mode
  === 'live' })`): sul dispositivo diceva «non viene salvato» mentre salvava (misurato prima e dopo). Prova node.
- Contrasto: Genesi 344 testi, 0 sotto soglia; esclusione di Genesi dal contrasto non-testo dichiarata nel banco.
- Censimento: 7 banchi trasversali scritti per le «sei app verticali» non nominano Genesi (grafici-tacche, modali,
  navigazione, note-stato, salvataggio-muto, scarica-tutto, senza-rete). senza-rete rifatto su Genesi (difetto sopra).

## Prossimo passo atomico
Rifare su Genesi le domande degli altri banchi «sei app», uno alla volta, a mano: `scarica-tutto` (Genesi dichiara
`GENESI_COLLEZIONI` con 7 collezioni ma non monta `montaScaricaTutto`: c'è un modo di portarsi via TUTTI i dati? se no,
è una scelta di prodotto → DECISIONI), `salvataggio-muto` (nel modo organizzazione una scrittura rifiutata dice qualcosa?
cercare `avvisaSeNonSalva` in Genesi), `navigazione` (le tre voci della barra accendono la schermata giusta).

## Blocchi
Nessuno.
