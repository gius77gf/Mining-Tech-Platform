# Checkpoint — 2026-11-30T11:44:24Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit dell'unità
2f46127a (codice + banco), f882edf7 (numeri del censimento)

## Completato
- **Il drone si alza quanto serve per vedere tutto il fronte.** Misurato con `fronteInQuadro` su volate grandi:
  drone a 55 m fissi → fronte da 105 m visto al 92% (PC) e al 62% (telefono). Ora `applyCamera` allontana il drone
  lungo la stessa direzione finché `quotaFronte()` = 1: 100% ovunque; sulla volata d'esempio la posizione resta
  [31, 55, −52]. «Da terra 50 m» lasciato com'è di proposito (distanza scritta sul bottone, legata al suono): su un
  fronte da 105 m ne mostra il 67% sul PC e il 44% sul telefono — se il fondatore vuole, è una scelta sua.
- Banco `genesi-camere-3d`: 17/0 (+3 righe sul fronte lungo), controprova OK (cadono «telefono» e «drone»).
- ⚠️ Il commit 2f46127a è entrato con `numeri-nei-documenti` rosso: il giro node e il commit erano in una catena
  `&&` dove l'uscita letta era quella di `tail`. Corretto in f882edf7 (164 funzioni, 92 estraibili). Lezione già
  scritta in CLAUDE.md («si legge l'esito prima del passo successivo»): da qui il giro node va in un file e si legge
  la sua ultima riga, poi si committa.
- Le varianti di luce (`LOOKS` golden/dusk) si attivano solo con `?look=` in prova: non sono di chi usa l'app,
  saltate.

## Verifiche
- giro-node 47/0 letto (dopo f882edf7); numeri-nei-documenti 43/0.
- Giro mirato sulla copia di 2f46127a, 8 banchi del 3D: 17 a posto, 0 da guardare.

## Prossimo passo atomico
1. Decisioni 42, 43, 44 aspettano il fondatore.
2. Nella stessa misura: la camera «Laterale» (-34, 9, -16) e il fronte lungo, guardati negli scatti sul telefono
   (`genesi-scatti-sparo.mjs --d=file:1,perRow:30 --viste=tel:390x844 --camere=2`): la quota è 1, ma guardare se il
   fronte lontano diventa una striscia illeggibile.

## Blocchi
Decisioni 28, 33–40, 42, 43, 44 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
