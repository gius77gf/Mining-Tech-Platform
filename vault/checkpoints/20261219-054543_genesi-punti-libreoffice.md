# Checkpoint — Genesi: i punti del topografo salvati da LibreOffice

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 0b1ebe91

## Completato
- `campioni/csv-da-libreoffice/`: `punti_origine_utf8.csv` (scritto da noi) → LibreOffice it-IT → `punti_puntoevirgola.csv`
  e `punti_virgola.csv` (scritti da LibreOffice, punto decimale in tutt'e due). `genera.sh`: tolto il primo `rm -rf "$T"`
  che chiudeva lo script prima della parte nuova; `sito_windows1252.csv` rigenerato identico (md5).
- run-pointcloud 73 → 74; col lettore di ieri (96016bd0) gli stessi file danno 2 punti su 3 e il numero del punto come
  est. Contatori 4.026, asserzioni 4.945.
- `docs/STATO_PRODOTTO.md`: un paragrafo per il fondatore su che cosa è cambiato oggi nel visore.
- Giro 52 in corso (pid 19238), alla passata ~80 su 395.

## Prossimo passo atomico
A giro 52 finito: leggerlo; applicare `scratchpad/dopo-giro/banco.cjs` (il PNEZD senza nomi senza «Precisione», la
superficie di CloudCompare) a `genesi-visore-precisione`, lanciare sana e controprova, aggiornare ATTESE nei documenti
se cambia il conto delle esecuzioni (no: le esecuzioni restano due), committare.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
