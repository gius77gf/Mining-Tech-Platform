# Checkpoint — 2026-11-30T07:44:26Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
0aa632e5

## Completato
- `sitoImportaConferma`: `val` passa da `parseFloat(...replace(',','.'))` a `numIt` (shared).
  - «1.200,5» → 1200,5 m (prima 1,2);
  - «3,2abc» → riga non valida (prima 3,2).
- Banco `genesi-frasi-limite`:
  - +1 prova: messaggio della conferma e distanza «1.201 m» nell'elenco;
  - +1 iniezione;
  - sana 37/0, controprova 11/11.
- Altre copie `replace(',','.')` in Genesi censite e lasciate:
  - due campi a mano dell'obiettivo x50 (`+` rifiuta lo sporco);
  - `numOf` dell'XML;
  - l'ordinamento dei tempi;
  - il riconoscimento dell'intestazione.

## Verifiche
- frasi-limite 37/0 e controprova OK; giro-node 47/0 letto prima del commit.

## Prossimo passo atomico
1. Decisioni 42 e 43 aspettano il fondatore.
2. Stessa domanda sugli altri due CSV che entrano: signature-hole (`sigFile`, tempo e ampiezza) e consuntivo da Campo
   (`riconCampoFile`). Per ognuno: con che cosa legge i numeri? Provare «1.200,5» e «3,2abc».

## Blocchi
Decisioni 28, 33–40, 42, 43 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
