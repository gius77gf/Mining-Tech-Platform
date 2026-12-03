# Checkpoint — 2026-11-29T12:25:26Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
f934d6b1

## Completato
**Estetica dello sparo, settima parte: i sassi stanno sulla superficie del cumulo.** Misura sul disegnato (matrici
delle istanze contro `pileGeo` nella cella): sepolti 96 % Piena / 99 % Base col deposito di prima, 91 % dopo la quinta
parte, **0 / 2400** ora. In `renderSim` il blocco del cumulo è spostato PRIMA dei sassi (serve `hgtDisp` di questo
fotogramma); il sasso a terra sta a `max(c.rest, hgtDisp[c.cella]) + 0,42·scl`; `c.cella` scritta dal deposito; con il
livello del cumulo spento torna a `c.rest`. Getter `scena3d`: `cumulo.sassiATerra / sassiSepolti`.

Scartato con la misura: opacità dei getti 0,42 → 0,25 → 0,15, le «pillole» restano (forma = fisica del getto).
Banco `genesi-sparo-cumulo-polvere`: **17** prove, controprova **14** iniezioni / 13 righe; sola iniezione sassi 16/1.
La controprova ha preso un'iniezione SCADUTA (la riga del deposito con `c.cella`): ancora aggiornata in `a` e in `b`.

La conferma `tutti.mjs --solo=genesi-` su f934d6b1 è stata di nuovo fermata (28 passate su 174) per poter toccare il
banco: va rilanciata dopo questo commit e lasciata finire.

## Verifiche
- giro-node 47/0 (iniezioni-fresche compresa); sintassi 34/0; run-kpi 3305/0;
- banco provato su copia contro il vero: sano 17/0, controprova OK 14/14, sola iniezione sassi 16/1;
- scatti: `<scratch>/est/p20/` (da terra a 3,5 s, laterale a 16 s, telefono Base a 16 s).

## Prossimo passo atomico
1. `tutti.mjs --solo=genesi-` in background e NON toccare nessun `genesi-*.mjs` finché non finisce (174 passate);
   leggere USCITE delle controprove; i vicini più esposti al riordino di `renderSim`: mediana-nel-3d, timeline,
   xray, qualita-non-ferma.
2. Mandare al fondatore il prima/dopo dei sassi (p17/d3-pc-c0-t03500 contro p20/e17-pc-c0-t03500).
3. Estetica, ottava parte: sassi sul pendio che sporgono a valle (il centro sta sull'altezza della cella; misurare la
   distanza fra il fondo del sasso e la superficie ai bordi prima di decidere).

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
