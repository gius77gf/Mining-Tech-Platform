# Checkpoint — 2026-12-10T20:25:03Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente 6323f960)

## Completato
- `genesi-finestre-esc.mjs`: provata anche la guardia della misura dalla foto (blocco a metà → Esc non chiude;
  dopo Invio Esc chiude). 11/11; `--controprova` 7 cadute, `--controprova=guardie` 3 cadute (3/3 iniezioni).
- Giro `node` 47/0.

## Prossimo passo atomico
Seconda passata su Genesi: la tastiera dentro le sei finestre `.gmodal` — Tab dall'ultimo elemento esce dalla
finestra verso la pagina sotto? (il condiviso chiude il giro del Tab solo per `#modal`). Misurare con Tab ripetuto
su riconModal e sitoModal: `document.activeElement` resta dentro la finestra? Se esce, stessa forma del giro del
condiviso, e domanda aggiunta a `genesi-finestre-esc`.
Decisioni 33, 34, 66, 76, 77, 78, 89–93 restano intoccate.

## Blocchi
Nessuno.
