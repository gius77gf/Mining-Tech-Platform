# Checkpoint — 2026-11-29T11:01:26Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
0237ff18

## Completato
**Estetica dello sparo, quarta parte: il cumulo non finisce con un muro.** In `buildSim` il foglio del deposito
(`gx0,gx1,gz0,gz1`) era fisso a 8 m ai lati e 18 m davanti; il 2,7–4,7 % dei sassi atterra oltre (fino a 44 m) e `cidx`
li schiacciava sul confine: muro fino a 3 m su 88–94 celle su 120, sassi lontani posati a quella quota (sospesi).
Ora il foglio contiene ogni sasso (+2 m, mai meno di prima). Volume, traiettorie, pendio di riposo e formule invariati;
**cambia la forma del deposito** (mucchietti isolati dove cadono i sassi lontani). Misura: 0 sassi fuori, 0 celle sul bordo.

Provato e SCARTATO: tono per sasso in volo (dispersione dei toni 22,8 → 22,9: nessun effetto).

Banco `genesi-sparo-cumulo-polvere`: **14** prove, controprova **11** iniezioni, 10 righe mirate.

## Verifiche
- copia pulita: sintassi-pagine 34/0, run-kpi 3305/0, run-stile 330/0, classi-orfane 2/0; censimento 166 invariato;
- vicini sul vero: sparo-cumulo-polvere 14/0, mediana-nel-3d 19/0, muckshape-decking-null 12/0, ritardo-illeggibile 35/0,
  struttura 18/0, qualita-non-ferma 22/0, timeline 13/0, pannello-3d 48/0, camere 12/0, modella-fronte 13/0, xray 7/0;
  controprove di sparo-cumulo-polvere, muckshape, mediana: OK;
- numeri-nei-documenti 43/0, iniezioni-fresche 996/996.

## Prossimo passo atomico
1. Portare lo strumento degli scatti in qualità piena da `<scratch>/est/piena.mjs` a
   `apps/deepwork-id/tests/browser/genesi-scatti-sparo.mjs` (non un banco: uno strumento, come `leggi-giro`; controllare
   con `suite-collegate.mjs` se va dichiarato) — CLAUDE.md: gli strumenti di misura vivono nei test.
2. Estetica dello sparo, quinta parte, da scegliere guardando gli scatti: (a) i getti partono già alti sopra il fronte (è la
   velocità del getto: fisica, NON toccare — al massimo dichiararlo); (b) la spina di pesce del cumulo (deposito: non toccare
   senza decisione); (c) il piazzale chiaro e uniforme: ombra di contatto sotto il cumulo e sotto i sassi a terra (solo
   disegno) — misurare prima se le ombre ci sono già (`receiveShadow`/`castShadow` del cumulo e dei sassi).
3. Mostrare al fondatore prima/dopo della quarta parte (vista laterale a fine sparo e drone a 3,5 s).

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
