# Checkpoint — Genesi: i file del visore letti da altri programmi, e la misura per la decisione 36

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
d5a8daa0 (pubblicato dalla worktree `$S/wt-intest`; la cartella viva è ancora a c17890cd perché il giro 47 gira)

## Completato
- **a62562a7** — il ritaglio .xyz del visore comincia con la riga dei nomi («X Y Z», o «X Y Z Red Green Blue»): il
  lettore di testo di PDAL la pretende (documentazione readers.text, letta). Open3D 0.20 e CloudCompare 2.11 lo leggono
  uguale con e senza (misurato). Campioni `tests/campioni/xyz-nostro/` (casi, scrivi.mjs, leggi.py →
  letto-da-altri.json) e prova in run-pointcloud (57 → 58), controprova 2 KO. Banchi adattati:
  `genesi-visore-ritaglio` (controprova 4 → 5 righe) e `genesi-visore-las`. PDAL NON provato dal vero: da pip non si
  installa, e l'installazione da conda-forge (micromamba) è stata NEGATA dal classificatore — non ritentarla.
- **d5a8daa0** — decisione 36, aggiunta del 18/12: LibreOffice in italiano legge come TESTO i 14 decimali col punto dei
  quattro CSV per le persone, come numeri con la virgola. Codice NON cambiato (la riconciliazione porta una scelta
  scritta «file di scambio: il punto resta»; i decimali erano rimasti una domanda per il fondatore). Consiglio: strada B.
- Il DXF di Genesi aperto da LibreOffice Draw (un secondo lettore, oltre a ezdxf): 9 disegni su 10 si aprono e si
  vedono giusti (fori, piedi inclinati, fronte); il decimo è il disegno vuoto, che la pagina non lascia scaricare
  (genera la maglia prima). Accenti ed euro letti giusti; «^» ed emoji li sbaglia LibreOffice (limite suo). Nessun
  difetto.
- Strumenti installati nel contenitore per queste prove: Open3D (`pip install --target … open3d-cpu`, con
  `apt-get install libegl1 libgl1 libgomp1`), CloudCompare 2.11 (`apt-get install cloudcompare`, da lanciare con
  `QT_QPA_PLATFORM=offscreen` e `-GLOBAL_SHIFT AUTO`). LibreOffice c'era già.

## Giro in corso
Giro 47 su b7005ba0, PID 14669, registro `$S/forzati/giro-genesi-47.log`.

## Prossimo passo atomico
Quando il giro 47 finisce: leggerlo (leggi-giro.mjs), `git merge --ff-only` della cartella viva sul remoto (d5a8daa0 o
successivo), riga del giro in roadmap, checkpoint; poi lanciare il giro 48 se sono entrati file di prodotto (a62562a7 sì).
Nel frattempo, in `$S/wt-intest`: altre seconde passate su Genesi.

## Blocchi
Nessuno. Decisioni 36 (seconda metà), 44, 67, 88, 105, 107–115 attendono il fondatore.
