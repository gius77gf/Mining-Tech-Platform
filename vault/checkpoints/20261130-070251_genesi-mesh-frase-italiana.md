# Checkpoint — 2026-11-30T07:02:51Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
c04e9637

## Completato
- `loadFrontMeshFile` / `loadFrontMeshObject`: le frasi di errore sono in italiano e dicono quali file si leggono;
  il messaggio tecnico va in `console.warn`.
- Banco `genesi-import-esplosivo-innesco`: 10 prove, tre iniezioni, controprova 3/3.
- Censimento dei `catch` con `err.message` mostrato: quattro in Genesi; tre corretti oggi, il quarto (XML) riceve già
  frasi italiane dal modulo — verificato con «XML non valido» e «non è un piano Genesi (BlastPlan)».

## Verifiche
- banco sano 10/0; controprova OK; giro-node 47/0 letto prima del commit.

## Prossimo passo atomico
1. Decisioni 42 e 43: quando il fondatore risponde, applicarle.
2. Altri messaggi tecnici possibili: `grep -n "toast(.*e\.message\|toast(.*String(e" apps/genesi/genesi.html` e
   i `.catch(e=>toast(` — provare un caso che li fa scattare.

## Blocchi
Decisioni 28, 33–40, 42, 43 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
