# Checkpoint — Genesi: il fronte per Sentinella nel banco dei nomi ostili

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su c0c9ffee

## Completato
- `genesi-nomi-ostili.mjs`: `genesiSent.fronte` ostile in `localStorage`; a volata aperta si apre `#sentModal` e si
  pretende: niente eseguito, nessun `.xssB`, `#sent-fronte.value` identico al nome scritto. Iniezione di controprova:
  `value="'+_rEsc(fronte)+'"` → `value="'+fronte+'"`. ATTESE 6 → 7; sana 7/0; controprova 6 KO, 5/5 iniezioni; con la
  sola iniezione nuova cade solo la riga di Sentinella.
- Letto, non misurato: onda (`sigRender`), colonne del CSV dei referti (`_rEsc(_sitoCsv.intest[i])`), toast
  (`textContent` in `shared/dw-app-ui.js`) — nessun punto senza escape.
- Nessun file di prodotto toccato.

## Prossimo passo atomico
Altre seconde passate su Genesi. Restano da guardare con la stessa lente gli elenchi a mano degli altri banchi delle
finestre (`genesi-unita-schermo` esclude la Signature-hole di proposito e la foto ha 3 coppie: chiuso); poi il
candidato vecchio dei 19 banchi che entrano nel 3D e leggono solo i pannelli.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
