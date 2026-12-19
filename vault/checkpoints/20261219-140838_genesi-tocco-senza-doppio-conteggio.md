# Checkpoint — Genesi: il Tocco non conta più due volte i blocchi già tracciati

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 582dd377

## Completato
- Difetto trovato simulando la pagina sulle foto vere: una proposta del Tocco entrava nei blocchi già tenuti, 19,9%
  dell'area contata due volte (29,6% con «Più largo»). Corretto con `mascheraDaPoligoni` (riga per riga, identica a
  `puntoNelPoligono`, 8 ms con 367 blocchi) e `regioneDaTocco({ escludi })`, passati da `_fotoProponi`. Dopo: 0,0%.
- Prove: run-kpi 3491 → 3493 (totale 4.031); banco genesi-foto-tocco 47 → 51; misura «tocchi in fila». Controprove
  una per volta (pagina senza escludi, blocco che si rifà escluso, modulo senza escludi): tutte cadono.
- Decisione 118 aggiornata (la scelta resta: il Tocco prende spesso un pezzo solo).

## Prossimo passo atomico
Lanciare il giro dei banchi di Genesi (`tutti.mjs --solo=genesi-`) sul commit nuovo, perché pagina e modulo sono
cambiati; finché gira, niente modifiche a pagine o banchi di Genesi, e leggerlo con `leggi-giro.mjs`.

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–118 attendono il fondatore.
