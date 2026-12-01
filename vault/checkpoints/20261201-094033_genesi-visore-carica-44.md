# Checkpoint — 2026-12-01T09:40:33Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
vedi il commit che porta questo file (parte da 74e8ec76)

## Completato
- Seconda passata sul visore della nuvola (`apps/genesi/nuvola-poc.html`) a 390 e 320 px come telefono:
  meta viewport presente, niente fuori schermo, nessun errore. Unico difetto: «Carica 3D» alto 39 px → ora i
  bottoni del visore hanno `min-height:44px` (flex centrato). Rimisurato: 0 comandi sotto i 44.
- Verificata la frase «Il LAZ va prima riesportato in LAS/PLY»: è vera (il LAZ aspetta la decisione 34;
  ⚠️ il checkpoint delle 07:22 scriveva «LAZ chiuso»: era impreciso, è chiuso solo ciò che non dipende dalla 34).
- Prova run-kpi +1 (3332) con controprova. Banchi del visore verdi: genesi-visore-rilievo 19/19,
  genesi-home-rilievi 12/12, quota-base-reale 12/12.
- Numeri: 3.834 prove.

## Prossimo passo atomico
Il visore con una nuvola CARICATA (i comandi del ritaglio, «Esporta ritaglio», i cursori) a 390 px: caricare
un campione di `apps/deepwork-id/tests/campioni*` (cercare dove stanno i LAS/PLY di prova) e misurare
bersagli e sporgenze come sopra.

## Blocchi
Nessuno. Decisioni aperte 42–50.
