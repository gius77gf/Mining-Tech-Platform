# Checkpoint — 20261202-114325 (UTC, da date -u)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
8afcc1b7

## Completato
Scatto del foglio della volata a 390 px dopo le modifiche del 02/12, guardato: inclinazione lunga e riquadro
«Cava e fronte» si impaginano bene; difetto vero trovato: «DIN residenziale @ 25» su una riga e «Hz» da solo su
quella dopo. Ora «@ 25 Hz» è legato da spazi che non vanno a capo (_normaUnita), SOLO nell'HTML del foglio: il CSV
resta senza (prova che lo pretende). Rifatto lo scatto: «@ 25 Hz» unito.
Prove: run-kpi 3341/0 (attese aggiornate + prova sul CSV), controprova → cade; iniezione del banco
genesi-foglio-in-cava riancorata (iniezioni-fresche 1036/1036), banco 57/0 e controprova 27 cadute uscita 0;
genesi-documenti-che-escono 102/0; giro node 47/0.

## Prossimo passo atomico
Lo stesso «numero staccato dall'unità» può esserci in altre righe lunghe del foglio a 390 px (es. «116 kg
(finestra 8 ms)», «K≈1.906/β≈1,55»): misurarlo invece di guardarlo — nel foglio della dimostrazione a 390 px,
per ogni nodo di testo della colonna valori, cercare con un Range le righe che iniziano con un'unità
(mm/s, Hz, ms, kg, m, cm, dB) staccata dal suo numero.

## Blocchi
Decisioni 42–72 del fondatore; LAZ (decisione 34); merge PR #345 senza OK.
