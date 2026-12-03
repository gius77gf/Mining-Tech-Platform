# Checkpoint — 20261202-155200 (UTC, da date -u)

## Tipo
unit-complete (ricerca + delta + decisione, nessun codice)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
93c5c2ed

## Completato
Ricerca «Regole di carica dei fori» (Maptek BlastLogic e Datamine DataBlast letti, Orica di seconda mano). Delta
dal meccanismo: `caricaForoDaGeometria` è chiamata solo per il progetto (D2.kg), i fori con profondità propria tengono
la carica del progetto; un foro senza posto per la carica riceve comunque 0,5 m / 2 kg (con i limiti dei campi
succede solo al bordo 6 m / 6 m / sub 0); «fori bagnati» è una casella per volata. I concorrenti applicano la regola
per foro, portano a zero lo strato variabile, riempiono il fondo oltre una tolleranza, cambiano prodotto nei fori
bagnati → decisione 73 (cambia cariche, MIC e vibrazioni: non fatto da solo). Conti della porta d'ingresso
aggiornati: 61 righe aperte, 44 di Genesi. numeri-nei-documenti 45/0.

## Prossimo passo atomico
Nessuna voce eseguibile senza il fondatore sul progetto foro per foro. Prossima seconda passata: i file che escono
quando i fori hanno valori propri (piano di carico CSV, XML, DXF) aperti da un lettore esterno — per il DXF c'è
ezdxf in scratchpad/venv-ezdxf — su una volata con 3 fori a carica, profondità, diametro e inclinazione propri;
verificare che ogni foro porti i SUOI valori nel file letto da ezdxf (FORI_3D: lunghezza e inclinazione del foro).

## Blocchi
Decisioni del fondatore (73 nuova); LAZ (decisione 34); merge PR #345 senza OK.
