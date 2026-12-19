# Checkpoint — Genesi: il «Tocco» misurato su foto vere (decisione 118)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`)

## Completato
- Foto vere con contorni a mano: ImageGrains 2.0 (Zenodo 17866827, CC BY 4.0), 21 foto estratte dallo zip remoto.
  Tocco (tol 18, liscia 1, analisi ≤1000 px come la pagina): 2% IoU≥0,8, 75% spezzati, 21% fusi su 2.834 grani.
- Campioni (3 foto + maschere `.lab.gz`, `prepara.mjs`, `zipremoto.py`) e misura `tests/misura-tocco-foto-vere.mjs`.
- `misura-tocco-cumulo.mjs`: chiusa la riga «va rifatto su foto vere». Decisione 118; paragrafo in STATO_PRODOTTO.
- Nessuna modifica a pagine o moduli.

## Prossimo passo atomico
Prototipo in scratchpad di un contorno che segue il BORDO (gradiente) invece della luminosità — per esempio
spartiacque con marcatore dal tocco su gradiente di Sobel della luminosità lisciata — misurato con
`misura-tocco-foto-vere.mjs` sulle 3 foto (e sulle 21 in `$S/tocco-reale/dati/ig2`). Solo misura: se batte nettamente
il 6% va come strada misurata nella decisione 118/111, senza cambiare la pagina prima della scelta del fondatore.

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–118 attendono il fondatore.
