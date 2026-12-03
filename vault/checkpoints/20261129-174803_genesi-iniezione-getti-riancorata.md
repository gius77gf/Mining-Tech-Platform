# Checkpoint — 2026-11-29T17:48:03Z

## Tipo
unit-complete (correzione)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
f4f25407

## Completato
**f4f25407 è entrato con il giro `node` ROSSO**: `iniezioni-fresche` 1001/1002. Il giro e il `git commit` stavano nella
stessa catena di comandi, e il commit è partito senza che l'esito venisse letto — la trappola già scritta in CLAUDE.md
(«si legge l'esito prima del passo successivo»), ripagata.
Causa: l'iniezione della seconda parte (`getti`) citava `jS[i] = j.size*(0.8+1.8*eta); jA[i] = …`; la decima parte
ha portato 1,8 a 3,2. Nella controprova del banco risultava «17/17 trovate» perché l'iniezione nuova (3,2 → 1,8) gira
PRIMA e ricostruiva il pezzo che quella vecchia cerca: due iniezioni sullo stesso pezzo che si riscrivono a vicenda.
Cura: l'iniezione vecchia è ancorata alla sola trasparenza (`jA[i] = …` → `jA[i] = 1; jS[i] = 1;`), indipendente
dall'altra. Freschezza **1002/1002**; controprova 17/17, 16/16 righe; giro-node 47/0 letto PRIMA di questo commit.

## Prossimo passo atomico
Quello del checkpoint 20261129-174110 (banchi mirati del 3D; immagine al fondatore; nuvola grande da misurare).
Regola pratica per me: il giro `node` si lancia DA SOLO, se ne legge l'ultima riga, e solo dopo si scrive il commit.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
