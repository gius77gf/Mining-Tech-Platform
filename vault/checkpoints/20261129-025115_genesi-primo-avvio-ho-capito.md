# Checkpoint — 20261129-025115 (UTC)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
847e13b7 (questo checkpoint entra col commit dell'unità: l'hash è quello in cima a `git log`)

## Completato
**⛔ Genesi — al primo avvio «Ho capito» non si poteva premere sui telefoni bassi.**
- Misurato col TOCCO VERO (`touchscreen.tap`, non un click da codice): a
  320×568, 360×600 e 667×375 (orizzontale) il bottone che chiude
  l'avvertenza del primo avvio stava sotto la barra in basso (`#consenso`
  z-index 50, `#bottomnav` 70). Il tocco finiva sulla barra e l'avvertenza
  restava aperta: su quei telefoni non si entrava in Genesi. A 390×664 e sul
  computer funzionava.
- Cura in `apps/genesi/genesi.html`: `#consenso` z-index 90, velo che scorre
  (`overflow-y:auto`) e scheda centrata con `margin:auto` (a 320×568 il
  titolo era a −26 px, dove non si scorre), «Ho capito» 44 px.
- Banco nuovo `genesi-primo-avvio` (16 asserzioni a cinque misure; con i
  difetti rimessi cade alle stesse tre misure del difetto vero: 3/3 iniezioni,
  3/3 righe mirate), registrato in `tutti.mjs`.
- ⚠️ La prima stesura del banco accusava a intermittenza (1 volta su 8, sotto
  carico): toccava la casella mentre la schermata d'accesso stava ancora
  svanendo sopra l'avvertenza. Adesso aspetta che al centro della casella ci
  sia lei (precondizione del tocco), e se resta coperta lo dice per nome.
  Sei giri su sei verdi.
- Giro `node`: 47 comandi, 4584 asserzioni. Vicini: 7 su 7.
- Numeri: 504 esecuzioni del browser da 231 file; prove senza rete 3.804.

## Stato roadmap
Voce chiusa aggiunta (segnata ⛔: è il difetto più serio della giornata).

## Prossimo passo atomico
1. Leggere `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/wt73-esito.txt` (70 banchi su 847e13b7) e lanciare la
   spazzata sul commit di questa unità (`wt74`, 71 banchi).
2. IL CONFRONTO A/B (`#cmpModal`), già misurato in `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/k27/altre.mjs`:
   · a 320×568 i due bottoni sono fuori vista → dargli le classi
     `gmodal`/`gmodal-card`/`gmodal-title`/`gmodal-foot` al posto degli stili
     in linea (eredita il piede fisso; aggiungerlo a `genesi-finestre-piede`);
   · nella tabella: «3×3.5 m» (punto decimale: cercare chi compone
     `kpi.maglia`) e la data dello scatto «2026-11-29 02:28» (→ `gdata`).
3. La STESSA domanda del primo avvio per le altre schermate a tutto schermo:
   `#screen-login`, `#splash` — il bottone d'ingresso si preme a 320×568 e in
   orizzontale? (toccare davvero, come in `genesi-primo-avvio`).
4. Poi B3: `node apps/deepwork-id/tests/genesi-estraibili.mjs --dimmi`.

## Blocchi
Nessuno tecnico.
