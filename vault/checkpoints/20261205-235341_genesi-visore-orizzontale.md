# Checkpoint — 2026-12-05T23:53:42Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
c3dcdf42 — Genesi visore nuvola: col telefono in orizzontale il pannello scorre al riepilogo

## Completato
- Progetto 2D in orizzontale: già coperto da `genesi-niente-sotto-la-barra` (667×375); la pagina scorre, niente
  da fare.
- Visore nuvola in orizzontale: pannello di lato (giusto), modello inquadrato a destra; ma il pannello basso non
  scorreva al riepilogo dopo il caricamento. Adesso scorre ogni volta che trabocca.
- `genesi-visore-inquadra.mjs` con l'iPhone 12 in orizzontale: 15/15, controprova 10 KO. Runner sul commit
  (visore, genesi-locale, quota-base-reale): 11 a posto, 0 KO, 0 righe «non ho guardato». Giro node 47/47.

## Prossimo passo atomico
Controllare se il fondatore ha risposto. Se no: giro completo dei banchi di Genesi (`tutti.mjs --solo=genesi-`)
sulla copia del commit, perché oggi il 3D e la Home sono cambiati in molti punti; lanciarlo in background,
leggerlo con `leggi-giro.mjs` (prima le righe «non ho guardato»).

## Blocchi
Decisioni 33, 65, 66, 80–86 e LAZ (34) in attesa del fondatore.
