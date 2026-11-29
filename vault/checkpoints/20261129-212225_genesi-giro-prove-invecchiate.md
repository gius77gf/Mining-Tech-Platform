# Checkpoint — 2026-11-29T21:22:25Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
bc15e6f1

## Completato
**Giro completo dei banchi di Genesi su 5b31e468** (1h21, arrivato in fondo): 174 a posto, 2 banchi da guardare,
3 KO veri secondo `leggi-giro`, zero righe «non ho guardato». Tutti e tre erano prove invecchiate dalle unità di oggi,
non difetti del prodotto:
1. `genesi-foro-per-foro`: leggeva `−rotation.x` (segno vecchio, foro verso l'interno del banco) → ora `+rotation.x`.
   Le attese restano le stesse: 20° quel foro, 10° gli altri.
2. `genesi-ritardo-illeggibile`, sezione 6: con la decisione 41 la «riga per riga» usa il ritardo tra fori, quindi
   senza quel ritardo la simulazione NON parte e lo nomina (la prova adesso lo pretende). La prova sull'indice di
   uniformità è spostata su un caso nuovo, che parte davvero senza ritardo: 24 fori coi tempi messi a mano. Lì
   l'indice resta «non calcolabile» e la mediana resta. Le asserzioni salgono da 35 a 36.

## Verifiche
- foro-per-foro: 214/0; controprova 121 cadute, uscita 0.
- ritardo-illeggibile: 36/0; controprova 11/11 iniezioni e 15/15 righe mirate, uscita 0.
- giro-node letto prima del commit (vedi messaggio di commit).

## Prossimo passo atomico
1. Banchi mirati sul committato, sui tempi (piano d'innesco, scheda, MIC, sequenza) e sul 3D: lista nel checkpoint
   20261129-183224, più `genesi-inclinazione-3d`, `genesi-foro-per-foro` e `genesi-ritardo-illeggibile`.
2. Modalità di sparo, unità successiva: rifotografare le 4 modalità (`genesi-scatti-sparo.mjs --sequenza=…`) a
   0,55 / 0,85 / 1,8 / 16 s, cercando i difetti del disegno rimasti.
3. Curare il punto cieco di `genesi-estraibili` (nomi dichiarati dopo il primo nella stessa riga).

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
