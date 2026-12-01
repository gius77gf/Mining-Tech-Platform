# Checkpoint — 2026-12-01T08:30:43Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
vedi il commit che porta questo file (parte da b77df2d8)

## Completato
- Seconda passata a 390 px: Home pulita; scena 3D col pannello «Parametri» aperto, fetta per fetta.
- Difetto: la tendina dell'esplosivo del pannello 3D (`#pEspl`) era larga 86 px come i campi numerici
  (`.row select`), e si leggeva «ANFO sta» (il `max-width:150px` in linea non serviva: la larghezza era
  fissa). Misurate tutte le 14 voci del catalogo (da 147 a 377 px): farla crescere accanto all'etichetta ne
  lasciava tagliate 12 a 390 px. Ora la riga è `.riga-tendina`: etichetta sopra, tendina a tutta larghezza
  sotto. Tagliate prima 13/10/14 (320/390/1366 px), dopo **4/1/9**. Scatto guardato.
- ⚠️ Limite dichiarato: sul pannello del computer (largo 248 px) le voci lunghe restano tagliate a 220 px;
  la cura vera sarebbe un nome breve per ogni voce del catalogo (contenuto: scelta di prodotto, non fatto).
- Prova run-kpi +1 (3330). Banchi vicini verdi: genesi-approfondimento 23/23, genesi-niente-sotto-la-barra
  13/13, genesi-pannello-3d-limiti 9/9, genesi-colonna-progetto 71/71.
- Numeri: 3.832 prove.

## Prossimo passo atomico
La stessa domanda nella tendina dell'esplosivo del Progetto 2D (si leggeva «ANFO standard (sf…» a 390 px):
misurare le 14 voci nella colonna del 2D prima di toccare. Poi le altre tendine di Genesi (innesco,
sequenza «Diagonale (echelor…»): un censimento con lo stesso misuratore (testo della voce col font del campo
contro larghezza del campo), per voce e per larghezza.

## Blocchi
Nessuno. Scena 3D e taratura ferme fino alla decisione 47; righello fino alla 48.
