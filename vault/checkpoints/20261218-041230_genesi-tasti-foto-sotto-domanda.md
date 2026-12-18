# Checkpoint — 2026-12-18T04:12:30Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è 3a732bcb)

## Completato
- `apps/genesi/genesi.html`: i tasti della «Misura dalla foto» (Ctrl+Z, +, −, Invio) tacciono quando sopra c'è la
  domanda del core (`#modal.show`). Prima, con «Caricare un'altra foto?» aperta e il fuoco su «Carica un'altra foto»,
  Invio chiudeva di nascosto il blocco in corso dietro e impediva al bottone di confermare; Ctrl+Z toglieva un punto
  del blocco in corso; «+» ingrandiva la foto dietro.
- `genesi-tasti-sotto-finestra.mjs`: 19 prove (erano 15), controprova 10 KO attesi (erano 7), 3/3 difetti rimessi.
- Giro del browser 42 su d9ad443b letto: 366 a posto, 1 da guardare (la controprova `--difetto=8`, già corretta in
  8bfcf98b), 0 KO veri. Riga in roadmap.

## Stato roadmap
Due righe nuove in vault/ROADMAP_SETTIMANA.md, sopra quella di Ctrl+Z sotto le finestre.

## Prossimo passo atomico
Lanciare il giro 43 di Genesi sul commit nuovo (`nohup setsid node apps/deepwork-id/tests/browser/tutti.mjs
--solo=genesi- > $S/forzati/giro-genesi-43.log 2>&1 &`, poi il PID vero dalla riga «Contrassegno riletto dal
server»). Nel frattempo, ancora tastiera: Ctrl+Maiusc+Z e Cmd+Z sul 2D e nella modellazione (mai premuti da un banco),
e Invio/Escape nelle altre finestre del 2D con un campo che ha il fuoco; poi righe aperte di
docs/RICERCA_CONTINUA_GENESI.md.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–112 attendono il fondatore.
