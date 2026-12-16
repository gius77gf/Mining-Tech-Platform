# Checkpoint — Genesi: l'esito delle righe della scheda a parole e coi colori forzati

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log`)

## Completato
- Il pallino dell'esito delle trenta righe della scheda 2D (`.sv-dot`) era solo colore: nessun nome per un lettore di
  schermo, e coi colori forzati spariva (0 pixel di differenza fra esiti). Ora: nome dal modulo
  (`esitoSchedaAParole` / `ESITO_SCHEDA_PAROLE`, le parole della sintesi della scheda), e coi colori forzati un segno
  ✓ ! ✕ i (stesso blocco `@media (forced-colors:active)`).
- Banco `genesi-colori-forzati` esteso a 16 prove (controprova: cadono anche i pallini, 0 pixel). Prova node nuova
  (3465). Contatori: 3.973 prove, condivisi 545/545, `genesi-data.js` 363/363.
- **Decisione 103** scritta: nel modo normale l'esito resta solo colore; simulata la deuteranopia il verde e il rosso
  diventano gialli-oliva a ΔE 13 (contro 103). Consigliato il segno anche nel modo normale.
- ⚠️ Il giro `giro-genesi-24` (su a002cfc9) era già partito quando ho esteso il banco: nel suo registro un KO di
  `genesi-colori-forzati` sui «pallini» è il banco NUOVO contro il prodotto VECCHIO, non un difetto.

## Prossimo passo atomico
Leggere `giro-genesi-24` quando finisce (`$S/forzati/giro-genesi-24.log`, pid in `$S/forzati/giro.pid`) con
`leggi-giro.mjs`, scartando il KO previsto qui sopra. Poi colori forzati sulle cinque finestre di Genesi e sul visore
della nuvola (`$S/forzati/scatti.mjs`, scatti dentro la finestra: lo scatto di un elemento lungo perde la modalità).

## Blocchi
Nessuno. Decisioni aperte: 103 (nuova), 102, 101, 100, 99, 98, 92, 81, 78, 65…, 34.
