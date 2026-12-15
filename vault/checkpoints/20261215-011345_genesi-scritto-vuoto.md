# Checkpoint — 2026-12-15T01:13:45Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
93d5bd85 — genesi: la ragione del fattore roccia decide «scritto» con la regola del conto

## Completato
- `fattoreRocciaSenzaConto`: «scritto» = `!_vuotoRoccia` (1.792 combinazioni provate, 29 cambiate tutte col NaN).
  Giro node 47/0.
- Giro del browser: `giro-genesi-9` (su 40addd80) fermato dal secondo riavvio del contenitore alla passata 268:
  passate 130–267 lette, **0 KO veri, 0 righe «non ho guardato»**. Cartella viva portata a a3d95dfc.
  `giro-genesi-10` lanciato su a3d95dfc con `--da=268` (registro `scratchpad/giro-genesi-10.log`).
- Sonde chiuse senza difetti: zeri nella scheda; i quattro ripieghi numerici `||` rimasti nella pagina sono misure
  di disegno; tutti gli 11 bottoni che scaricano un file sono premuti da almeno un banco; le celle «tranquille» dei
  documenti di Genesi sono zeri veri.

## Prossimo passo atomico
1. Leggere `giro-genesi-10` quando finisce. Le passate 1–129 sono state misurate solo su 06bb9f5e, prima dei commit
   di oggi sul modulo: rilanciarle con `--da=1` fino a 129 (o tutto il giro, se il tempo c'è) sul commit nuovo.
2. Portare avanti la cartella viva dopo il giro.

## Blocchi
Decisioni del fondatore aperte: 98, 81, 65/49/50/46/87/43, 34.
