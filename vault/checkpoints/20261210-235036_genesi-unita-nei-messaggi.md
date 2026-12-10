# Checkpoint — Genesi: nei messaggi del foro il numero non si separa dalla sua unità

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base 336bd620)

## Che cosa è stato fatto
Guardando lo scatto dopo la correzione della carica coi decimali: il messaggio (toast, `textContent`) andava a capo
fra «(58» e «kg)». Il messaggio è testo, quindi `&nbsp;` non servirebbe: serve U+00A0.
- `capienzaFrase` (genesi-data): «70,5 kg», «circa 58», «10,0 m», «2,2 m», «Ø102 mm» legati con U+00A0.
- `_valForoTx` (pagina): il valore del foro nei messaggi («carica 70,5 kg — … (58 kg)») legato con U+00A0.
- Intestazione della scheda del foro: «dal&nbsp;foro&nbsp;36» (andava a capo fra «dal» e «foro», contro quello che
  il commento del 30/11 prometteva).
- Prove: run-kpi — attese della frase aggiornate, 1 asserzione «nessun numero separato dalla sua unità», 1 sul
  sorgente di `distPrevTx` (su copia con lo spazio normale cade). Banco `genesi-foro-per-foro`: 1 prova nuova sul
  messaggio vero (216 prove), 1 iniezione nuova nei DIFETTI; cinque espressioni che cercavano lo spazio normale
  ora accettano `\s`. Difetto singolo su copia (`DW_RADICE`): cade solo la prova nuova.
- Vicini a 0 KO: foro-per-foro, campi-fuori-limite, foglio-pianta, scheda-al-foro, tabella-celle,
  scheda-foro-numeri, frasi-limite, causa-effetto, unita-schermo, documenti-che-escono. iniezioni-fresche 1175/1175.

## Stato roadmap
Riga aggiunta nella voce del 10/12 e nel piano (punto 8). Decisioni 33, 34, 66, 76, 77, 78, 89–95 intatte.

## Prossimo passo atomico
Seconde passate su Genesi: gli ALTRI messaggi che dicono un numero con la sua unità. Cercare nella pagina le
chiamate `toast(` il cui testo compone `gnum(…)+' kg'`, `+' m'`, `+' ms'`, `+' mm'` con uno spazio normale
(il messaggio è testo: serve U+00A0); provarne tre dal percorso vero a 390 px e guardare lo scatto. Prima di
correggere a tappeto, contare quanti sono e misurare se vanno davvero a capo (non tutti i messaggi sono lunghi).

## Blocchi
Nessuno. Alla prossima accensione della routine (00:45 UTC): canarino prima di tutto.
