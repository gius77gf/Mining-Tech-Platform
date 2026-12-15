# Checkpoint — 2026-12-15T19:20:52Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
cba1832c (il commit di questa unità contiene anche questo file)

## Completato
- `foglioReportVolata` (modulo): Geometria e Carica & sequenza scrivono i parametri di progetto con `cifreFedeli`
  (3,25 × 3,75 non è più «3,3 × 3,8»); valori tondi invariati. Riga in alto del 3D idem.
- Prova node nel test del foglio + controprova; iniezioni riancorate in genesi-indice-uniformita e genesi-numeri-tranquilli
  (banchi + controprove verdi su copia). Giro 47/47.

## Prossimo passo atomico
Dopo il commit: `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-foglio,genesi-report,genesi-piano` (filtro
sul nome del file) per i banchi che aprono il foglio stampabile, sulla copia del committato; leggere `--solo` col
denominatore (quante passate ha lasciato fuori). Poi: lo stesso censimento a due decimali sui file CSV/XML/DXF di Genesi
(piano di carico, scheda volata, piano d'innesco) — nel censimento di oggi non sono comparsi, ma con quale formato scrivono?

## Blocchi
Nessuno.
