# Checkpoint — 2026-11-29T19:04:33Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
866a70af

## Completato
**Modalità di sparo, seconda unità: verso della deriva nella diagonale** (deciso col fondatore). In `buildSim`
`_dirSign` (da `D2.dir`, segno sbagliato) è sostituito da `_versoPartenza = sign(xPrimoForo − centro fila)`;
`vx += _versoPartenza*(−vz)*0,18`. Misure (`<scratch>/est/verso.mjs`): diagonale dx 1,79 m/s verso x 40,3 (primo foro),
sx −1,77 verso x 1,8; riga, V-cut, box invariati. Getter `scena3d.deriva`. Banco 22 prove, controprova 19/19.
Prima di questa unità: banchi mirati 3D su 866a70af **28/28**.

⚠️ Il primo tentativo di scrivere questo checkpoint con un heredoc della shell è fallito su un apice inverso non
protetto e ha lasciato un file VUOTO: riscritto con lo strumento di scrittura. È la regola del `-F` per i messaggi di
commit applicata ai checkpoint: un testo con codice dentro non passa dalla shell.

## Verifiche
- giro-node 47/0 letto prima del commit; sintassi 34/0; banco sano 22/0; sola iniezione deriva 21/1.

## Prossimo passo atomico
1. Banchi mirati del 3D sul committato (lista nel checkpoint 20261129-183224 + genesi-inclinazione-3d).
2. Modalità di sparo, terza unità: rifotografare le 4 modalità (`genesi-scatti-sparo.mjs --sequenza=…`) a 0,55 / 0,85 /
   1,8 / 16 s dal drone e da terra, cercando i difetti del disegno rimasti (es. il fronte che a 0,9 s diventa in ogni
   modalità un «muro di sassi»: misurare prima la frazione di sassi ancora nel piano del fronte e la loro velocità).
3. Curare `genesi-estraibili`: perde i nomi dichiarati dopo `new Map()` nella stessa riga.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
