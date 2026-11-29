# Checkpoint — 2026-11-29T10:38:01Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
f823bb8d

## Richiesta
Fondatore (29/11): «bisogna lavorare sull'estetica delle volate» → scelto «Lo sparo nel 3D». Formule della fisica escluse.

## Completato
**Estetica dello sparo, seconda e terza parte: le particelle e il fronte intatto** (solo `apps/genesi/genesi.html`, solo disegno):
- particelle di polvere: `puntiDiPolvere` + `polvereAPunti` (attributi `aSize`/`aAlpha`, colore per vertice) — i getti usano
  `size`/`dark` che `buildSim` già assegnava e il disegno ignorava; misura che cresce con l'età, dissolvenza a fine vita;
  getti a misura base 2,6 e opacità 0,42; gonna con la sua misura; cortina con tono e misura fissi per particella;
- fronte intatto: `uvDelMondo` (trama dal punto nel mondo) su blocchi e banco; trama della roccia senza cuciture (indice
  modulo `cells`); lampo di detonazione spento a 0 ms (`dt>0`).
- Provati e TOLTI con la misura: bancate periodiche (nessuna cucitura da curare), media delle normali fra blocchi (0,02/255).
- ponte di sola lettura `__genesi.scena3d` esteso: particelle, lampo, trama, fronte, banco.

Banco `genesi-sparo-cumulo-polvere`: **13** prove, controprova **10** iniezioni, 9 righe mirate (dopo aver reso univoca
un'iniezione che rompeva la pagina invece di rimettere il difetto).
Censimento della pagina: **166** funzioni (25 · 50 · 24 · 21 · 46; 59 su 166; 107 resto), aggiornato in DEVELOPMENT.

## Verifiche
- copia pulita: sintassi-pagine 34/0, run-kpi 3305/0, run-stile 330/0, classi-orfane 2/0;
- vicini sul vero: tutti i 10 banchi del 3D verdi (sparo-cumulo-polvere 13/0, qualita-non-ferma 22/0, qualita-solo-nel-3d 5/0,
  pannello-3d 48/0, timeline 13/0, camere 12/0, mediana 19/0, xray 7/0, modella-fronte 13/0, selezione-foro 10/0);
- numeri-nei-documenti 43/0, iniezioni-fresche 995/995, giro node 47 a posto;
- giro del runner `tutti.mjs --solo=genesi-` su `e03d65e7` (prima di questo blocco): **172 banchi a posto, 0 da guardare**.

## Numeri
3.807 prove senza rete · giro 4600 · 530 esecuzioni nel browser da 244 file · pagina 166 funzioni.

## Prossimo passo atomico
Estetica dello sparo, quarta parte — da scegliere guardando gli scatti in qualità piena (`<scratch>/est/piena.mjs`):
1. i **sassi in volo** sono tre icosaedri grigi dello stesso tono per famiglia: dare a ogni sasso un tono suo (colore per
   istanza su `InstancedMesh`, `setColorAt`) dal litotipo ± 10 %, e una scala non uniforme per sasso (già c'è `c.scl`);
2. il **piazzale** è uniforme e chiaro: valutare un'ombra di contatto sotto il cumulo (solo disegno);
3. portare lo strumento degli scatti in qualità piena da scratchpad a `tests/browser/` (serve a ogni passo dell'estetica).
Mostrare al fondatore prima/dopo a ogni parte.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
