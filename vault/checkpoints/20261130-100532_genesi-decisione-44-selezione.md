# Checkpoint — 2026-11-30T10:05:32Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit dell'unità
65cae410 (prima: 0e22ae4d, canarino)

## Completato
1. **I sassi in volo della volata grande, misurati e lasciati.** Sono i flyrock: `CAL.distacco.flyrockPerForo` = 2 per
   foro, `flyrockVyM_s` 8–15 m/s (calibrazione osservata) → salgono 3–11 m sopra il punto di partenza; con 60 fori
   sono 120. Coerenti con la calibrazione, che non si tocca. Nessun codice.
2. **Riga 3 di RICERCA_CONTINUA_GENESI (stesso metodo sugli altri lettori)**: verificata già chiusa — LAS contro
   laspy (`tests/campioni/las-da-laspy/`), PLY contro plyfile, l'export DXF riletto da ezdxf
   (`dxf-nostro-da-cad.mjs`).
3. **Decisione 44** in docs/DECISIONI_WEEKEND.md (sezione + riga d'indice): la selezione a rettangolo chiede di
   cambiare il gesto del clic sul vuoto (crea un foro, anche col Maiusc: G49). Strade A–D, consiglio A+B
   (Maiusc+trascinamento = rettangolo; bottone «tutta la fila» per il telefono). La riga del documento CAD rimanda lì.

## Verifiche
- giro-node 47/0 letto prima del commit; numeri-nei-documenti 43/0 (porta d'ingresso: 44 sezioni indicizzate).

## Prossimo passo atomico
1. Decisioni 42, 43, 44 aspettano il fondatore.
2. Seconda passata: lo SNAP a punto medio (voce «in parte» G48 di RICERCA_GENESI_CAD, tabella del 30/11). È un'aggiunta
   che non cambia gesti: `estremiDisegno` dà gli estremi; servirebbero i punti medi dei tratti. Prima: provare in
   scratchpad una `puntiMediDisegno(profilo, piede, tratti)` e verificare con `grep` che nessun altro la faccia già.

## Blocchi
Decisioni 28, 33–40, 42, 43, 44 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
