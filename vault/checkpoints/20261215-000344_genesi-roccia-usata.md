# Checkpoint — 2026-12-15T00:03:44Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
f7f7acbf — genesi: il foglio e la scheda dicono la roccia che il conto ha usato

## Completato
- `rocciaUsata` / `testoRocciaUsata` nel modulo: il foglio stampabile non scrive più «UCS 0 MPa» / «UCS — MPa»
  accanto a previsioni fatte coi 100 MPa della litologia, la scheda non scrive più «fratturazione null».
  `fattoreRoccia` legge lo stesso risultato. Nessun numero cambia. +1 prova (3.952), giro node 47/0 (4828).
- Sonda dei campi svuotati sulla scheda (carica, profondità, borraggio, diametro, sottoperforazione, distanza,
  ritardi, inclinazione, spalla, UCS): le righe che restano con un numero non dipendono dal campo svuotato.
- `giro-genesi-8` (su 06bb9f5e) interrotto dal riavvio del contenitore alla passata 130/306: passate 1–129
  lette, 0 KO veri, 0 righe «non ho guardato».

## Prossimo passo atomico
1. Stessa famiglia, una riga: in `genesi.html` la riga «Curva KCO (Swebrec)» scrive `roccia '+D2.frat+'`
   (→ «roccia null» con la fratturazione assente): usare `_rkT.frat` (già definito in cima alla stessa funzione,
   verificare lo scope) + prova di sorgente + controprova.
2. Rilanciare il giro del browser con `node tutti.mjs --solo=genesi- --da=130` sul commit nuovo (copia del
   committato), leggerlo con `leggi-giro.mjs`.
3. Portare avanti la cartella viva (`git fetch` + `git merge --ff-only FETCH_HEAD`): è ferma a cb88f70d.

## Blocchi
Decisioni del fondatore aperte: 98, 81, 65/49/50/46/87/43, 34.
