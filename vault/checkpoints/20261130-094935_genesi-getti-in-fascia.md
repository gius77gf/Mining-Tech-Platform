# Checkpoint — 2026-11-30T09:49:35Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit dell'unità
a0858dbc (prima: 97df503f)

## Completato
**I getti dai colletti si fondono in una fascia.** Trovato fotografando una volata più grande (3 file da 20, fori a 15°)
e poi confermato sulla volata d'esempio: da terra, a 0,85 s, sopra il fronte c'era una fila di «pillole» color crema
tutte uguali col cielo in mezzo (scatti in `<scratch>/est/perle2/`, maschere `m-con.png` / `m-d6.png`).
- Causa: deriva laterale delle particelle ±0,8 m/s → colonne larghe circa 2 m con i fori a 3,5.
- Il banco lo dava per chiuso dal 29/11 perché misurava il QUADRATINO della particella (`largoM ≥ interasse`): il disco
  sfumato se ne vede meno della metà. Due righelli miei sono stati scartati prima di quello buono (unione degli
  intervalli; proiezione su una dimensione; soglia fissa al 25%): la domanda che regge sono le **valli profonde** riga
  per riga di quota, sotto il 60% del picco più basso dei due vicini.
- Correzione: deriva ±3 m/s (sorteggi, salita, vite e misure invariati). Getter `__genesi.getti`. A 0,9 s valli per fila:
  riga 2|6 → 0|0, diagonale 2 e 1 → 0 e 0.
- Banco `genesi-sparo-cumulo-polvere`: la riga «pillole» chiede valli = 0; iniezione della deriva vecchia; 23/0,
  controprova OK (21/21 iniezioni, 19/19 righe).
- `genesi-scatti-sparo.mjs --d=campo:valore` per fotografare qualunque progetto; campo sconosciuto → uscita 2.

## Verifiche
- giro-node 47/0 letto prima del commit; numeri-nei-documenti verde (il banco resta a 23 asserzioni).
- Giro mirato sulla copia di a0858dbc, 13 banchi del 3D (`tutti.mjs --solo=…`): 23 banchi a posto, 0 da guardare,
  nessuna riga «non ho guardato».
- Scatti dopo la correzione, quattro modalità, PC e telefono: `<scratch>/est/getti-dopo/g.png`.

## Prossimo passo atomico
1. Decisioni 42 e 43 aspettano il fondatore (docs/DECISIONI_WEEKEND.md).
2. Seconda passata sullo sparo nella volata grande (`genesi-scatti-sparo.mjs <out> --d=file:3,perRow:20 --incl=15`):
   a 1,8 s, da terra, molti sassi in volo alti sopra il fronte. È la balistica (non si tocca): misurare solo se la
   quota dei sassi è coerente col getto e con la volata piccola, senza cambiare formule.

## Blocchi
Decisioni 28, 33–40, 42, 43 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
