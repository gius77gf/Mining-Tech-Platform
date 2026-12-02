# Checkpoint — 20261202-120632 (UTC, da date -u)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
c963a86a

## Completato
Misurato col Range, parola per parola, sul foglio della volata della dimostrazione (10 fogli × 320/360/390 px,
22.000 parole): 48 volte un numero finiva la riga e la sua unità cominciava quella dopo («133 / dB(L)», «300 / m»,
«8 / ms»). Regola sola in sec(), dove ogni riga del foglio si compone: _legaUnita avvolge numero e unità in
<span class="nu"> con .nu{white-space:nowrap}. Dopo: 0 su 22.107 parole. Testo identico per chi legge e per
innerText dei banchi.
Prove: run-kpi 3341/0 (due asserzioni nuove; gli aiuti sezioni/righeFoglio tolgono gli span di impaginazione),
controprove: sec senza la regola → cade; regex senza la guardia d'inizio parola → cadono 2. Banchi del foglio:
foglio-in-cava 57, documenti-che-escono 102, indice-uniformita 35, report-misfire 7, foglio-pianta 87,
parole-del-codice 60, ritardo-illeggibile 36, campi-assenti 64, recettore-assente 19, maglia-assente 40,
numeri-tranquilli 40 (riga che leggeva l'HTML grezzo corretta; controprova 20 cadute, uscita 0). Giro node 47/0.

## Prossimo passo atomico
Lo stesso righello (scratchpad/foglio/unita-staccate.mjs) sulla scheda a schermo di Genesi (pannello «Scheda» e
modali) a 360/390 px: se ci sono unità staccate anche lì, valutare se la regola va in shared/ (serve a più app?) —
prima cercare in shared/ se esiste già qualcosa del genere (class «u», nowrap sulle unità).

## Blocchi
Decisioni 42–72 del fondatore; LAZ (decisione 34); merge PR #345 senza OK.
