# Checkpoint — 2026-12-09T18:11:56Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
729d2e50 — leggi-giro: una passata morta all'avvio si dichiara

## Cosa è stato completato
- 8651cf3b: il regolatore della qualità non conta i fotogrammi con una finestra sopra il 3D (`_finestraSopraLaScena`);
  banco genesi-qualita-solo-nel-3d 6/6; la finestra della foto dice quante foto sono già nel confronto; il banco del
  Tocco legge tutti i messaggi del toast (causa dell'accusa intermittente: «Qualità ridotta» sopra «già tracciato»).
- 729d2e50: `leggi-giro` elenca le passate morte con un errore di Node (es. EADDRINUSE) fra le cose non guardate.
- Giro su copia di 8651cf3b (foto, Tocco, qualità): 6 a posto, 0 da guardare. Giro node 47/0.

## Prossimo passo atomico
⚠️ Non lanciare a mano un banco mentre il giro lo sta lanciando (stessa porta → EADDRINUSE). Prossimo: rilanciare
il giro completo di Genesi (`tutti.mjs --solo=genesi-`, ~1h50) in background sulla copia di 729d2e50, e intanto
scegliere la prossima unità di Genesi.

## Blocchi
Decisioni aperte: 33, 66, 89, 90, 34 (LAZ), sezione 6 item 7.
