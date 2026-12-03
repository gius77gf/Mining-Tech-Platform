# Checkpoint — 2026-12-01T07:55:46Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
vedi il commit che porta questo file (parte da e2df7678)

## Completato
- Censimento dei bottoni di Genesi che nessun banco nomina per id: 10 su 90. Nove sono scorciatoie che aprono
  la scelta di un file (gli input file sono provati dai banchi) o un comando di modalità; il «?» del 3D
  (`btnHelp`) l'ho misurato: la guida si vede e si chiude a 1366, 390 e 320 px (elementFromPoint in quattro
  punti della scheda e sul «Chiudi»).
- Ma la guida diceva solo «mouse: ruota, rotella: zoom» anche sul telefono, e parlava di «scrubber» e «stile
  Blender»: ora due frasi (mouse / «un dito: ruota · due dita: zoom e sposta», la stessa del visore del
  rilievo) scelte da `pointer:coarse`, «barra del tempo», «inclina insieme i fori e il fronte». Misurato nel
  browser (computer: frase del mouse; telefono: frase del dito) e scatto guardato a 320 px.
- Prova run-kpi +1 (3328) con controprova (due difetti rimessi → cade).
- Numeri: 3.830 prove.

## Stato roadmap
Fase 26/11 solo Genesi, punto 4. Decisioni aperte 42–48.

## Prossimo passo atomico
Seconde passate fuori dalla scena: guardare le altre schermate di Genesi sul telefono per testi che parlano
solo al mouse (cercare «clic», «mouse», «rotella», «tasto destro», «Maiusc» nelle frasi visibili; per ognuna
chiedersi se sul telefono esiste il gesto equivalente, e se no se la frase lo dice). Prima di cambiare una
frase che descrive un gesto, verificarlo nel codice (chi ascolta quell'evento).

## Blocchi
Nessuno. Scena 3D e taratura ferme fino alla decisione 47; righello fino alla 48.
