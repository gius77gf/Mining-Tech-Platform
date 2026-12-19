# Checkpoint — 2026-12-19T15:55:36Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit) — sopra 6bddcabe (canarino del ciclo delle 15:47)

## Completato
Il caso migliore del «🪄 Tocco»: per ogni grano delle 21 foto vere (ImageGrains 2.0) si provano tutte le tolleranze
che «Più largo»/«Più stretto» sanno dare (scala letta da `_FOTO_TOL` della pagina) e si tiene la migliore contro il
contorno a mano. IoU ≥ 0,8 nel 9% dei 2.603 grani (2% al primo tocco), 22% sui grani ≥ 2000 px, spesso dopo 3–5
pressioni; x50 dei migliori in mediana 0,97 del vero (5 foto su 21 sotto 0,9). Limite superiore. Aggiunto come blocco
«CASO MIGLIORE» a `apps/deepwork-id/tests/misura-tocco-foto-vere.mjs` (sulle tre foto: 18%, 61 su 134 grandi, x50
1,03); decisione 118 (DECISIONI_WEEKEND), STATO_PRODOTTO, RICERCA_CONTINUA_GENESI aggiornati. Nessuna pagina, modulo o
banco di Genesi toccato: il giro 58 (pid 19864, su efccc54d) è ancora in corsa.

## Prossimo passo atomico
Leggere il giro 58 (pid 19864, su efccc54d) a fine corsa con
`node apps/deepwork-id/tests/browser/leggi-giro.mjs $S/forzati/giro-genesi-58.log` (sezione 1 prima dei KO); se 0 KO
veri, riga di roadmap + checkpoint. Poi seconde passate su Genesi (righe aperte di RICERCA_CONTINUA_GENESI.md).

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–118 attendono il fondatore.
