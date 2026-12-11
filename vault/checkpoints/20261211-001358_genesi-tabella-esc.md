# Checkpoint — Genesi: nella tabella dei fori Esc abbandona la modifica

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base b7136071)

## Che cosa è stato fatto
Seconda passata sulla tabella dei fori da tastiera (ricerca «Tabella dei fori nei concorrenti»: Invio o il clic
altrove confermano, Ctrl+Z annulla tutto). Misurato premendo: Invio conferma, Ctrl+Z fuori dalla cella annulla;
**Esc no** — scritto «99» e premuto Esc il valore restava, e al primo tocco altrove il `change` lo APPLICAVA.
- Pagina: un ascoltatore `keydown` su `#ft-corpo` (accanto a quello del `change`): Esc su una cella cambiata la
  rimette a `defaultValue` (il valore con cui è stata disegnata), sceglie il testo e tiene il fuoco; uscendo il
  `change` non scatta. Esc su una cella non cambiata non fa niente di suo.
- Banco nuovo `genesi-tabella-tasti.mjs` (porta 9921): 6 prove (Invio, Ctrl+Z fuori, Esc che rimette, uscita senza
  99 né passo da annullare, Esc su cella intatta, errori). Controprova: l'ascoltatore spento — cadono le due righe
  mirate e solo quelle (la terza confronta prima/dopo, per non cadere a cascata). Registrato in `tutti.mjs`:
  635 esecuzioni, 293 file. Dentro una cella Ctrl+Z resta del campo (annulla il testo): non toccato.
- Vicini a 0 KO: tabella-celle, tabella-selezione, tabella-testata, finestre-esc, foro-per-foro.

## Stato roadmap
Riga nella voce del 10/12 (seconde passate) e nel piano (punto 8). Decisioni intatte.

## Prossimo passo atomico
Seconde passate su Genesi: la stessa domanda (Esc abbandona) sui campi della SCHEDA DEL FORO sopra la tela
(`diX`, `diY`, `diRit`, `diKg`, `diProf`, `diStem`, `diDiam`, `diIncl`): oggi Esc li lascia col valore scritto e
uscendo si applica? Misurare premendo, e se sì allargare l'ascoltatore (stessa regola, un posto solo: una funzione
che le due superfici chiamano) e aggiungere le righe al banco `genesi-tabella-tasti`.

## Blocchi
Nessuno. Alla prossima accensione della routine (00:45 UTC): canarino prima di tutto.
