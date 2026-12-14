# Checkpoint — il banco del consuntivo letto dall'organizzazione

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- Censimento dei 108 bottoni con `id` di Genesi contro i banchi: 8 mai nominati, 7 coperti attraverso il loro campo
  file. Nuovo banco `genesi-consuntivo-da-organizzazione` (9 prove, quattro strade di `GDB.pianoCampo`) con controprova
  (2 difetti, 2 KO). Registrato in `tutti.mjs`: 664 esecuzioni, 305 file. giro-node 47/0, 4827.
- La cartella viva NON è stata portata avanti: il giro del browser `giro-genesi-8` (su 06bb9f5e) lancia i banchi da lì.

## Prossimo passo atomico
Quando `giro-genesi-8` finisce: leggerlo con `leggi-giro.mjs`; portare avanti la cartella viva (`git fetch` +
`git merge --ff-only`); se il giro si è fermato al limite delle 2 ore, riprendere con `--da=` sul commit nuovo (che
include anche questo banco). Poi: rifare il censimento dei bottoni SENZA `id` (onclick inline) contro i banchi.

## Blocchi
- Decisioni 98, 81, rosa 65/49/50/46/87/43, 34: nessuna risposta.
