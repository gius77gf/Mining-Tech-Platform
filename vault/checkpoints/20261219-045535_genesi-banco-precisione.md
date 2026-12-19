# Checkpoint — Genesi: banco nuovo `genesi-visore-precisione`

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 2df913df

## Completato
- `apps/deepwork-id/tests/browser/genesi-visore-precisione.mjs` (porta 9528): 8 asserzioni — PLY in testo di
  CloudCompare contro binario (riga del volume; `passoFile` nel record `genesiNuvole`; «Esporta ritaglio»: nota e prima
  riga del file), i quattro file di `campioni/punti-topografo` (tre letti giusti: 400 punti, «199,5 × 10,0 × 179,0 m»,
  nessuno scartato; il PNEZD senza nomi mostra «Colonne»), errori di pagina. Controprova: sei iniezioni (due nella
  pagina, quattro nel modulo), 6/6 righe mirate, uscita 0.
- `campioni/punti-topografo/` (genera.py, quattro file, verita.json) — scritti da noi secondo la forma PNEZD di Autodesk
  (dichiarato nel generatore: nessun altro programma li ha scritti).
- `tutti.mjs`: due righe (sana e controprova) → 751 esecuzioni, 342 file di banco; DEVELOPMENT, STATO, ROADMAP.
- Il giro 51 (su 96016bd0) gira ancora e non lo vede: è un file nuovo, fuori dal suo elenco.

## Prossimo passo atomico
Quando il giro 51 finisce: leggerlo con `leggi-giro.mjs`, scrivere il suo esito; poi rilanciare `--solo=genesi-` su HEAD
(con il banco nuovo e i cambi del lettore) come giro 52.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
