# Checkpoint — 2026-12-05T22:12:44Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
847dc02c — Genesi 3D: le camere si scelgono anche sul telefono

## Completato
- Sotto i 760 px le camere del 3D erano nascoste dal primo giorno (`#cams{display:none}`, senza ragione
  scritta). Adesso riga di quattro bottoni sotto la barra in alto (posizione misurata in `hudUpdate`),
  etichette intere (decisione 31), senza «Modella fronte» (resta solo su computer, dichiarato), nascosta
  col pannello dei parametri aperto.
- Banco `genesi-camere-telefono.mjs` (20 + controprova 6 KO), registrato; runner sul commit coi banchi 3D
  vicini: 15 a posto. «niente fuori schermo» lanciato sul commit (in corso al momento di questo checkpoint).
- Conti: 571 / 264, giro node 4679.

## Non fatto, dichiarato
- «Modella fronte» sul telefono (trascinare cresta e piede col dito): da progettare a parte.

## Prossimo passo atomico
Leggere l'esito di «niente fuori schermo» (registro in scratchpad/g-fuori.log, prima le righe «non ho
guardato»). Poi: in emulazione telefono aprire «Fronte 3D», «Importa», «Esporta» e il popup di un foro
(toccandone uno nella scena) e misurare che il loro testo e il loro «chiudi» non stiano sotto la barra in
basso o sotto la riga delle camere.

## Blocchi
Decisioni 33, 65, 66, 80–86 e LAZ (34) in attesa del fondatore.
