# Checkpoint — 2026-12-05T10:22:26Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
a3b29473 — Genesi 3D: il Modella fronte annulla e ripristina anche da tastiera (provato)

## Completato
- Ctrl+Z / Ctrl+Y del Modella fronte provati in `genesi-modella-fronte-3d.mjs` (14/14; fatto cadere a mano togliendo
  il gestore, ripristinato da copia). Censimento eventi da tastiera/rotella: chiuso.

## Prossimo passo atomico
Censimento dei gesti col dito (`touchstart`/`pointerdown` con `pointerType==='touch'`) nel 3D: la scena ha un
gesto a due dita per lo zoom? Cercare nei gestori di genesi.html e nei banchi (`touchscreen.`, `pointerType:
'touch'`) e coprire il primo gesto che cambia qualcosa senza un banco.

## Blocchi
Decisioni del fondatore: 65, 66 (gradini DIN, sicurezza), 80–86 e le precedenti; LAZ (34).
