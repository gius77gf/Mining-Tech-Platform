# Checkpoint — 20261129-044107 (UTC)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
d6340147 (questo checkpoint entra col commit dell'unità: l'hash è quello in cima a `git log`)

## Completato
**Genesi — un valore fuori limite si rifiuta dicendolo, e nel campo torna quello vero.**
- Digitando davvero nei campi del 2D:
  · decimali: il messaggio era monco («il massimo è : «12» è troppo») →
    `gLeggi` restituisce anche `min`/`max`, e la frase dice «il massimo è 8»;
  · interi (`type="number"`): nessuna guardia — «500» nel diametro restava
    nel campo senza una parola, e l'inclinazione «60» diventava 30 nel
    progetto in silenzio → passano dalla stessa guardia (`guardiaDecimale`),
    riconosciuti DAL CAMPO (`el.type==='number'`), non da un secondo elenco.
- ⚠️ Due passi falsi miei, presi dai controlli prima del commit: (1) un
  elenco `D2_INTERI` scritto a mano cambiava la tabella del cantiere nei
  documenti (`numeri-nei-documenti` l'ha fermato) → tolto, si chiede al
  campo; (2) un commento DENTRO `gLeggi` spostava una funzione di fascia nel
  censimento → portato sopra la funzione. Tabella tornata identica (161
  funzioni; 25/49/21/21/45).
- Banco nuovo `genesi-campi-fuori-limite` (9 asserzioni; controprova 2/2).
  Giro `node`: 47 comandi, 4588 asserzioni. Vicini: 12 su 12, compreso
  `interi-superfici --solo=genesi` (31 su 31).
- Numeri: 512 esecuzioni del browser da 235 file; prove senza rete 3.804.
- Spazzata sul commit 61ec891f: 73 banchi su 73 a zero.

## Stato roadmap
Voce chiusa aggiunta. Aperte e ferme al fondatore: decisioni 28, 33–40.

## Prossimo passo atomico
1. Spazzata dei banchi `genesi-*` sul commit di questa unità (`wt77`, 75 banchi).
2. STESSA DOMANDA NEL PANNELLO DEL 3D: i due interi `pFori` (6–24) e `pIncl`
   (0–30) e i decimali del pannello — un valore fuori limite che cosa fa?
   (digitare davvero; sonda da adattare: `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/k32/interi.mjs`).
3. E nei campi della scheda del foro e della tabella dei fori il messaggio
   col limite c'è già (`applicaValoreForo` passa `L`): verificare con una
   digitazione sola per conferma, non riscrivere.
4. La «Legge di sito» (`#sitoModal`) usata davvero: tre referti a mano.
5. Poi B3: `node apps/deepwork-id/tests/genesi-estraibili.mjs --dimmi`.

## Blocchi
Nessuno tecnico.
