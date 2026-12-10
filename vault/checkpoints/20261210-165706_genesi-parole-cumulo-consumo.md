# Checkpoint — 2026-12-10T16:57:06Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
5d3db4a6 — Genesi: «Consumo specifico (powder factor)» anche nel confronto A/B e nel report

## Completato
- a10da4e1: «Cumulo» invece di «Muckpile» nei cinque punti che si leggono (livello del 3D, due spiegazioni della
  scheda). I nomi interni (`CAL.muckpile`) restano.
- 5d3db4a6: «Consumo specifico (powder factor)» (decisione G40 del 17/09) anche nella riga del confronto A/B e nel
  report; le colonne dei CSV restano «Powder factor» (contratto con altri programmi).
- Guardati: pannello dei parametri del 3D a 390 px (due scatti), Home con 50 volate: a posto.
- ebde77cc: le decisioni 92 e 93 nella guida «da dove cominciare».

## In corso
Giro completo del browser su Genesi su 78200fc1 (`registro5.log` nello scratchpad `giro-genesi/`, pid 17777, 256
passate), partito alle ~16:30Z. ⛔ Finché gira NON si toccano i banchi `genesi-*.mjs` (si lanciano dalla cartella
viva).

## Prossimo passo atomico
1. Quando il pid 17777 finisce: `node apps/deepwork-id/tests/browser/leggi-giro.mjs <registro5.log>` (prima «non ho
   guardato», poi i KO). Il giro misura 78200fc1: i commit dopo (Cumulo, Consumo specifico) non sono dentro.
2. Poi aggiornare il nome nei messaggi di `genesi-livelli-3d.mjs` («Muckpile» → «Cumulo», righe 8 e 102) e
   lanciare quel banco + controprova.
3. Intanto (senza toccare banchi): altre parole inglesi a schermo nella scheda — «heave», «oversize», «flyrock»
   sono gergo usato anche in italiano; decidere solo se c'è già una scelta di casa scritta (cercare nei banchi
   «vocabolario» e nei checkpoint), se no lasciare.

## Blocchi
Nessuno. Decisioni 33, 34, 66, 76, 77, 78, 89, 90, 91, 92, 93 intoccate. `/ca-contro.log` alla radice del disco va tolto a mano.
