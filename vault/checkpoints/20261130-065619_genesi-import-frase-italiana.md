# Checkpoint — 2026-11-30T06:56:19Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
a62c502c

## Completato
- `$('fileIn').onchange` (genesi.html): il parse del JSON ha la sua frase in italiano, e un file che non contiene un
  oggetto («42», «null») si ferma con «il file non contiene una volata» invece di un TypeError in inglese.
- Banco `genesi-import-esplosivo-innesco`: +2 prove (8), seconda iniezione; controprova 2/2, cade su tutt'e due.
- Misura dei file sbagliati sul telefono: `<scratch>/est/importa.mjs` (otto casi, frasi visibili, nessuno sopra).

## Verifiche
- banco sano 8/0; controprova OK; giro-node 47/0 letto prima del commit.

## Prossimo passo atomico
1. Decisioni 42 e 43: quando il fondatore risponde, applicarle.
2. Altri `catch` che mostrano `err.message` all'utente in Genesi: `grep -n "+err.message\|+e.message" apps/genesi/genesi.html`
   — per ognuno, provare un file che lo fa scattare e leggere la frase.

## Blocchi
Decisioni 28, 33–40, 42, 43 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
