# Checkpoint — 2026-11-29T19:48:42Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
c6c91b85

## Completato
**Decisione 41 del fondatore, applicata.** In `genesi-data.js`: `ritardiDellaSequenza` — `usaForo` vale per tutte le
sequenze; `sequenzaSuMaglia` — «riga»: `_inizioFila[r] = {t0, min, max}`, `t = t0 + distanza dal primo foro della fila ×
tHole`, `t0` della fila dopo = fine fila + `tRow`; «diagonale»: dopo l'arrotondamento i `tCalc` scalano del minimo
(`_scala`), i `tMano` restano. In `genesi.html` il ripiego a una fila del 3D usa il ritardo foro anche per la riga.
Misura sui tempi del 3D (`<scratch>/est/ordine.mjs`): riga 0→462 / 546→1008; diagonale dx dal foro a 0; V-cut e box
invariati. Prove: 6 aggiornate, 2 nuove (controprova: ognuna cade col comportamento vecchio, file ripristinato dalla
copia), run-kpi **3307**, conti nei documenti 3.809 e giro 4604. Decisione scritta in DECISIONI_WEEKEND (sezione 41 +
riga d'indice).

## Verifiche
- giro-node 47/0 letto prima del commit; run-kpi 3307/0; sintassi 34/0; numeri-nei-documenti 43/0.

## Prossimo passo atomico
1. Giro COMPLETO dei banchi di Genesi (`tutti.mjs --solo=genesi-`, ~1h30) sul committato: la sequenza tocca 2D, schede,
   MIC, piano d'innesco XML, foglio. Leggere con `leggi-giro.mjs`; un KO su un tempo «riga» può essere una prova
   invecchiata per la decisione: va resa più giusta, non più permissiva.
2. V-cut e box partono da 10,5 e 52,5 ms (il centro sta fra due fori / fra due file): chiedere al fondatore se anche lì il
   primo foro debba essere a 0.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
