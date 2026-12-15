# Checkpoint — 2026-12-15T01:38:54Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
c880a029 — test: tre controprove di Genesi tornano a saper fallire, e il lettore del giro lo vede

## Completato
- c90faae6: `documenti-dimostrazione` svuota ogni campo di Genesi uno per volta (302 documenti) + la prova della
  cella mozza.
- c880a029: tre controprove cieche riparate (frasi-limite, esito-detonazione, finestre-esc), `iniezioni-fresche` conosce
  `TUTTI`, `leggi-giro` vede le controprove che non sanno fallire. Giro node 47/0.
- Giro del browser: passate 1–129 su 06bb9f5e, 130–267 su 40addd80, 268–308 su a3d95dfc — 0 KO veri nelle passate
  sane; le tre controprove cieche erano gli unici problemi, e sono chiusi qui.

## Prossimo passo atomico
1. Rilanciare il giro di Genesi INTERO sul commit nuovo (`node tutti.mjs --solo=genesi-` dalla cartella viva portata
   avanti; registro `scratchpad/giro-genesi-11.log`), perché le passate 1–129 non hanno mai visto i commit di oggi e
   le tre controprove riparate vanno viste dal runner. Leggerlo con `leggi-giro.mjs` (adesso vede le controprove cieche).
2. Intanto: cercare altri banchi di Genesi con una tabella di difetti a due posti e un'applicazione «solo pagina» il cui
   pezzo vive nel modulo — la stessa domanda posta a TUTTI i banchi, non solo ai tre del giro.

## Blocchi
Decisioni del fondatore aperte: 98, 81, 65/49/50/46/87/43, 34.
