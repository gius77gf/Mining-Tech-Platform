# Checkpoint — 2026-12-16T00:12:52Z

## Tipo
unit-complete (verifica)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
77fd0aaf (il commit di questa unità contiene anche questo file)

## Completato
- Rifatte su Genesi le domande dei banchi «sei app»: senza rete (corretto), scarica tutto (aggiunto), salvataggio muto,
  modali a 320 px, colori di stato della scheda — a posto. Sonde in `unforo/` (modali320.mjs, stati.mjs).

## Prossimo passo atomico
Cambiare famiglia: la stampa del foglio (`window.print` del foglio stampabile) — il foglio composto in una finestra
nuova, a 210 mm: nessuna tabella esce dalla pagina A4? Sonda: comporre il foglio con 30×6 fori (la tabella più lunga),
`page.pdf({format:'A4'})` sul documento del foglio e contare le pagine e le larghezze. C'è già `genesi-foglio-pagine`:
leggerlo prima, per non rifare la sua domanda.

## Blocchi
Nessuno.
