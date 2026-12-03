# Checkpoint — 20261129-040613 (UTC)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
61ec891f (questo checkpoint entra col commit dell'unità: l'hash è quello in cima a `git log`)

## Completato
**⛔ Genesi — la Riconciliazione salvava un oversize del 125 %.**
- Usata davvero sul telefono (tasti, «Salva», storico, file). Il campo
  «Oversize reale %» era `type="number"`: «12,5» → «125» salvato come
  125 %; «150» e «−3» salvati senza obiezioni. Adesso: campo di testo letto
  con `gEsito` (limite 0–100, `LIMITE_OVERSIZE` nella pagina), fuori limite
  il salvataggio si ferma con `messaggioNumero` e il cursore torna sul campo.
- Unità dei tre campi «Reale» in `<span class="ric-u">` (didascalia: sotto il
  campo sul telefono, accanto sul computer); «Nome/data» usa la riga.
- Banco nuovo `genesi-riconciliazione-oversize` (10 asserzioni digitando
  davvero; controprova 4/4 iniezioni e 4/4 righe mirate: riproduce il «125»).
- Giro `node`: 47 comandi, 4587 asserzioni. Vicini: 10 su 10.
- Numeri: 510 esecuzioni del browser da 234 file; prove senza rete 3.804.

## Stato roadmap
Voce chiusa aggiunta (⛔). Aperte e ferme al fondatore: decisioni 28, 33–40;
«Numero fori» nel pannello 3D; piano CSV Genesi→Campo e riga «Terra» dei
ponti (servono `shared/`, fuori mandato).

## Prossimo passo atomico
1. Leggere `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/wt76-esito.txt` (73 banchi su 61ec891f) e lanciare la
   spazzata sul commit di questa unità (`wt77`, 74 banchi).
2. STESSA FAMIGLIA, A TAPPETO: ogni `<input type="number">` di Genesi che
   accetta un valore con i decimali o ha `min`/`max` che nessuno fa
   rispettare. Comando di partenza:
   `grep -n 'type="number"' apps/genesi/genesi.html` — per ognuno: è
   davvero intero? chi lo legge? un valore fuori limite si salva? (digitare
   davvero «12,5», un numero oltre il massimo, un negativo).
3. La «Legge di sito» (`#sitoModal`) usata davvero: tre referti a mano,
   poi «Esporta referti».
4. Poi B3: `node apps/deepwork-id/tests/genesi-estraibili.mjs --dimmi`.

## Blocchi
Nessuno tecnico.
