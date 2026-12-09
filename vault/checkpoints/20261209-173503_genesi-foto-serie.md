# Checkpoint — 2026-12-09T17:35:03Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
b1785c30 — genesi: più foto per la stessa volata

## Cosa è stato completato
- 74faeffb: cache della luminosità per foto + morfologia nel riquadro (tocchi successivi ~27 ms in node; 17–47 ms nel
  browser su 4000×3000).
- b1785c30: `_fotoSerie` (numero foto → misure); «Usa queste misure» aggiunge / sostituisce / chiede; misure a mano
  protette; `descriviX50Da` con `nFoto`.
- Banchi: genesi-foto-tocco 28/28 (controprova 24 KO), genesi-misura-foto 26/26. Giro node 47/0.

## Prossimo passo atomico
`tutti.mjs --solo=genesi-foto,genesi-misura-foto` sulla copia di b1785c30 e leggere l'USCITA. Poi: la finestra della
foto non dice quante foto ci sono già nel confronto mentre si lavora — aggiungere la riga «Nel confronto: N foto,
M blocchi» in `_fotoAggiorna` (si legge da `_fotoSerie` solo se `#meas-in` è ancora `_fotoInviate`).

## Blocchi
Decisioni aperte: 33, 66, 89, 90, 34 (LAZ), sezione 6 item 7.
