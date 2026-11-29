# Checkpoint — 2026-11-29T15:07:17Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
3e2fbcac

## Completato
**Giro completo dei banchi di Genesi dopo le nove parti dell'estetica dello sparo.** `tutti.mjs --solo=genesi-` su
3e2fbcac: **174 banchi a posto, 0 da guardare**, durato 1h28 (13:29–14:57Z). `leggi-giro`: 358 passate lette (177
controprove, 49 riepiloghi, 154 sane), **0 KO veri**, 887 KO voluti tenuti fuori. Il contenitore si è riavviato a metà:
il giro è sopravvissuto (era `setsid`), si era persa solo l'attesa, ricreata sul PID.

`leggi-giro` elencava fra le righe «non ho guardato» due righe `ok` del banco `genesi-sparo-cumulo-polvere`: la sua
espressione `salt(at|o)` legge «salto» come «saltato», e lì «salto» era lo scalino di trama fra due blocchi (parola a
due sensi, la famiglia già scritta in CLAUDE.md). Riformulate in «scalino», con un commento accanto. Verificato: lo
stesso banco passato da `leggi-giro` → «nessuna riga: nessun banco ha dichiarato di non aver guardato qualcosa».

Misurato e NON toccato: il cumulo disegnato cresce al passo con i sassi atterrati (a 1,8 s: 46 % del volume, 51 % dei
sassi; a 2,4 s 93 / 97,5): il ritardo è la crescita di 0,7 s per cella, voluta.

## Verifiche
- giro-node 47/0; banco sano 19/0, controprova OK.

## Prossimo passo atomico
Estetica dello sparo: le parti oggettive misurabili sono chiuse (cumulo, piede, sassi, solidi, parete). Restano solo
scelte di gusto (i getti «a pillola» = fisica del getto, non si toccano; la nuvola a 16 s copre ancora tutto = tempi e vite
della polvere, non si toccano). Proposta: mostrare al fondatore il riassunto delle nove parti e chiedergli se l'estetica
dello sparo è come la vuole o se c'è un momento preciso che non gli piace — senza indicazione, passare all'estetica del 2D
(la pianta dei fori), misurando prima con gli scatti a 390 e 1366 px.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
