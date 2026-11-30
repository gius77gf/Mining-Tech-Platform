# Checkpoint — 2026-11-30T07:16:23Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
8bf1e4e6

## Completato
- Import `.volata.json`: `_no()` marca le frasi nostre; controlli su `v.fori` (non un elenco; voci non oggetto); la
  rete finale mostra solo frasi nostre e manda gli errori interni in `console.warn`.
- Banco `genesi-import-esplosivo-innesco`: 12 prove, quattro iniezioni (una toglie tutto lo strato dei controlli, perché
  togliendo la sola rete il banco non distingueva: difesa in profondità). Tabella scritta senza `String.raw` e con
  `];` a capo, se no `iniezioni-fresche` non la legge.

## Verifiche
- banco sano 12/0; controprova 4/4; iniezioni-fresche 1009/1009; giro-node 47/0 letto prima del commit.

## Prossimo passo atomico
1. Decisioni 42 e 43: quando il fondatore risponde, applicarle.
2. Lo stesso controllo per gli altri lettori di file con forme strane: piano d'innesco XML con fori senza attributi,
   CSV della legge di sito con righe miste, DXF con entità a metà. Per ognuno: un file strano, la frase che esce.

## Blocchi
Decisioni 28, 33–40, 42, 43 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
