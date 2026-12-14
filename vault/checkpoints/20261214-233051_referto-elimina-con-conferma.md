# Checkpoint — eliminare un referto della legge di sito chiede conferma

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- La ✕ di un referto nella «Legge di sito» lo eliminava subito. Adesso `chiedi` come per la volata (quale referto, «non
  si può annullare», bottone rosso), ritrovato per contenuto dopo la risposta, messaggio «legge ricalcolata».
- `genesi-legge-sito-referto` +3 (11 prove), controprova 2/2 iniezioni e 3/3 righe mirate. Scatto guardato.
  giro-node 47/0, 4827.
- Censimento dei comandi: 108 bottoni con `id` (7 coperti via campo file, 1 coperto oggi), 27 senza `id`: tutti gli
  attributi `data-*` nominati dai banchi tranne `data-sito-del` (questo), e i 7 titoli di sezione `dc-sec-h`.
- Cartella viva ancora ferma: il giro `giro-genesi-8` lancia i banchi da lì.

## Prossimo passo atomico
Quando `giro-genesi-8` finisce: leggerlo, portare avanti la cartella viva, e rilanciare con `--da=` le passate che il
giro non ha fatto (sul commit nuovo, che ha il banco del consuntivo e il banco dei referti allargato).

## Blocchi
- Decisioni 98, 81, rosa 65/49/50/46/87/43, 34: nessuna risposta.
