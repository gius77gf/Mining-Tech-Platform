# Checkpoint — 2026-12-15T18:50:09Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
958198ac (il commit di questa unità contiene anche questo file)

## Completato
- `requisitoMinimo` nel modulo di Genesi: un minimo si scrive arrotondato per eccesso al centimetro e il verdetto della
  riga «Flyrock inverso» si dà su quel numero (prima: mostrato al decimale più vicino, giudicato sul vero − 1 cm).
- Due asserzioni sul sorgente aggiornate alla forma nuova (la «sorella» del verdetto sul borraggio).
- Misurato nel browser a 250/300/350/500 m. Contatori: prove 3.968, asserzioni 4848, funzioni 540/540. Giro 47/47.

## Prossimo passo atomico
Cercare nel resto di Genesi altri **requisiti minimi o massimi** mostrati con un arrotondamento al più vicino accanto a un
verdetto (`grep -n "≥ '+\|≤ '+" apps/genesi/genesi.html apps/genesi/genesi-data.js`): per ognuno, il numero mostrato è
quello confrontato? Se no, `requisitoMinimo` (o la sua gemella per i massimi, per difetto) — prima misurando un caso.

## Blocchi
Nessuno.
