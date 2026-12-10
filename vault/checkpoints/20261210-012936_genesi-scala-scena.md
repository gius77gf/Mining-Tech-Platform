# Checkpoint — 2026-12-10T01:29:36Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
8c09c3ae — genesi: la scritta della scala della scena 3D ha un fondo suo

## Completato
- Scritta della scala (hudScala span) con fondo var(--panel): 11,6:1 (era 1,2–1,6 anche contando l'ombra).
- genesi-nome-sulla-scena: 13 prove; righello corretto (spegne solo le lettere, misura il rettangolo del testo).
- Censimento dei testi senza fondo sopra la scena: nome e scala erano gli unici due, entrambi curati.

## Prossimo passo atomico
1. `tutti.mjs --solo=genesi-nome,genesi-hud` sulla copia dell'ultimo commit.
2. Lo stesso censimento (testo foglia con antenati tutti trasparenti sopra un canvas) sulla pianta 2D: le scritte
   del canvas sono disegnate nella tela (non DOM), ma le etichette DOM sopra la pianta vanno guardate.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90.
