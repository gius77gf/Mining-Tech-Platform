# Checkpoint — il lettore dei numeri condiviso accetta «70,5 71 72»: misurato, correzione provata, NON fatta

## Tipo
unit-complete (difetto misurato e scritto; correzione bloccata dalla protezione della sessione)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base 1f114a6c)

## Che cosa è stato fatto
- Misurato premendo nella tabella dei fori di Genesi: incollata una colonna da Excel («70,5\n71\n72») nella carica
  del foro 1, il campo diventa «70,5 71 72» e il foro prende 70,57172 kg (toast «carica 70,57 kg», un passo da
  annullare). La causa è `numeroScritto` di `shared/deepwork-id-client/dw-shell.js`: `NUM_RIPULISCI` toglie tutti
  gli spazi prima di leggere.
- Correzione provata in `scratchpad/num/prova.mjs` (15 casi): spazio interno ammesso solo fra gruppi di tre cifre.
- La scrittura in `shared/` è stata NEGATA dalla protezione automatica (fuori dal perimetro «solo Genesi»): il
  file è intatto. Non riscritta in Genesi (sarebbe la copia locale). Scritta in roadmap con la regola esatta.
- Ricerca in sottofondo lanciata: tastiera e appunti nella tabella dei fori dei programmi di riferimento.

## Stato roadmap
Riga «Difetto vero nel lettore dei numeri CONDIVISO» nella voce del 10/12. Decisioni intatte.

## Prossimo passo atomico
Quando la ricerca su tastiera e appunti torna: leggerla (solo la metà sul mondo), e fare il delta partendo dal
meccanismo — chi decide che cosa fa Invio, le frecce, l'incolla di più righe nella tabella dei fori
(`#ft-corpo`, `applicaValoreForo`). Se il mondo incolla una colonna su più fori, è una scelta di prodotto: va in
docs/DECISIONI_WEEKEND.md, non costruita. Nel frattempo: seconde passate su Genesi, la Riconciliazione con la
volata da 180 fori (CSV e storico) a 390 px.

## Blocchi
La correzione del lettore dei numeri vuole il permesso di toccare `shared/`.
