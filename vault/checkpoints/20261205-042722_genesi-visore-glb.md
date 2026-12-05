# Checkpoint — 2026-12-05T04:27:22Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
08c0bd57 — Genesi visore: il GLB sta in piedi (glTF ha Y in alto per specifica)

## Completato
- Visore: GLB girato da Y a Z (specifica glTF). Banco `genesi-visore-las.mjs` 34/34, controprova OK.
- Decisione 86 ampliata: visore (Z) e «Fronte 3D» (Y) hanno convenzioni opposte per l'OBJ.

## Prossimo passo atomico
Il conteggio dei modelli nel visore: la stessa superficie è «Elementi 10.080» in OBJ (vertici sciolti
dall'OBJLoader: 3360 triangoli × 3) e «1.785» in GLB (vertici indicizzati). Contare i TRIANGOLI per le mesh
(`index ? index.count/3 : position.count/3`) e scriverlo con la parola giusta («Triangoli»). Prima si cerca chi legge
`puntiMostrati` dei rilievi salvati (la Home li scrive come «punti»): se una mesh salva vertici come «punti», anche
quello va chiarito.

## Blocchi
Decisioni del fondatore: 66 (gradini DIN, sicurezza), 80–86 e le precedenti; LAZ (34).
