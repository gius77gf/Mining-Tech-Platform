# Checkpoint — 2026-12-09T20:44:51Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
e2accf0a — genesi: la misura dalla foto conta i blocchi tagliati dal bordo

## Cosa è stato completato
- `bloccoSulBordo` nel modulo + riga «N blocchi tagliati dal bordo … per difetto» nei risultati della finestra.
- Scatti guardati: Approfondimento (✕ 44×44 toccabile), «Carica consigliata (regola)» a 320 (si legge intera).
- run-kpi 3365/0, banco genesi-foto-tocco 42/42 (controprova 38 KO), giro node 47/0.

## Prossimo passo atomico
`tutti.mjs --solo=genesi-foto,genesi-misura-foto` sulla copia di e2accf0a. Poi: rileggere la riga P2.1 di
docs/GENESI_ROADMAP_COMPETITOR.md e aggiornarla con quello che la misura dalla foto sa fare adesso (Tocco, più foto,
blocchi sul bordo, report) e con i limiti dichiarati (taratura, fini → decisione 90; bozza → decisione 78).

## Blocchi
Decisioni aperte: 33, 66, 78, 89, 90, 34 (LAZ), 76, 77, sezione 6 item 7.
