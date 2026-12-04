# Checkpoint — 2026-12-04T22:15:27Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
ec393ff8 — Genesi 3D: la guida rapida non finisce più sotto la barra in basso

## Completato
- Finestre di Genesi a 430 px guardate (A/B, riconciliazione, signature, legge di sito, Sentinella, Home): nessun
  difetto. L'unità sotto la casella nella riconciliazione è una scelta del 29/11.
- Comandi senza banco (12): quasi tutti rinvii a comandi provati. La guida rapida del 3D a 320×640 aveva il
  «Chiudi» sotto la barra in basso: corretta (max-height + scorrimento) e protetta da `genesi-guida-rapida.mjs`
  (10 prove, controprova OK). 555 esecuzioni, 256 file; giro node 4668, 47/0.

## Prossimo passo atomico
Restano scoperti per banco solo rinvii (hgEsporta→btnExport, hgImporta→fileIn, btnFronte3D→meshIn, dtPiede→
setTool('piede')) e i pulsanti d'importazione che aprono un selettore di file. Prossima seconda passata: il
selettore «Fronte 3D» (`meshIn`), coperto da 1 solo banco. Aprire un OBJ di prova scritto da un altro (trimesh o
Blender non ci sono: cercare un campione pubblico o scriverlo con python puro dichiarandolo) e guardare lo scatto.

## Blocchi
Decisioni del fondatore: 66 (gradini DIN, sicurezza), 80–85 e le precedenti; LAZ (34).
