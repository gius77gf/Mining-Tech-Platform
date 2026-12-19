# Checkpoint — seconde passate di verifica su Genesi, senza difetti nuovi

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; prima 1314d0e8)

## Completato
- Scatti a 1366 px di Home, Progetto 2D e 3D: nessun difetto; il pannello sinistro del 3D (`#params`) ha
  `overflow:auto`, 598/1290 px, non è tagliato.
- Gesti della pianta: `wheel` con Ctrl e pizzico già provati da `genesi-pianta-schermo.mjs`.
- Overlay 3D del rilievo di deviazione: non c'è, e non si costruisce — la convenzione degli assi del file della sonda
  non è confermata (avviso rosso «Da verificare» nella pagina; decisioni 6/7 e 109).
- Spline DXF coi soli punti di adattamento: scelta di non leggerle scritta nel modulo (la curva non è nel file); non
  riaperta. (Scaricato ezdxf per guardare, NON installato né eseguito, cartella rimossa.)
- `giro-node.mjs --tz`: 94 comandi a posto, 0 caduti.
- Errore di metodo mio, corretto: un'attesa con `pgrep -f` trovava sé stessa; fermata, sostituita con l'attesa sul PID.

## Prossimo passo atomico
Le seconde passate meccaniche su Genesi (bottoni, file, scatti 320/390/1366, gesti, ora italiana) sono sature oggi.
Prossimo: una ricerca in background su una domanda precisa che serva a Genesi e non tocchi decisioni ferme — per
esempio «che cosa scrivono i programmi di volata sul foglio di consegna al fochino quando un foro ha valori propri
(F1–F6)?», solo la metà sul mondo, delta fatto da chi ha il codice sul meccanismo del piano di carico
(`csvPianoCarico`/foglio di caricamento).

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–118 attendono il fondatore.
