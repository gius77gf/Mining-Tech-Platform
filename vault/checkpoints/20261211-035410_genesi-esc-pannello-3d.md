# Checkpoint — Genesi: Esc abbandona la modifica anche nel pannello «Parametri» del 3D

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base 07fca530, canarino del ciclo delle 03:45)

## Che cosa è stato fatto
- La Riconciliazione proposta dal checkpoint precedente non rifatta: `genesi-riconciliazione-oversize` (29/11) la
  usa già sul telefono coi tasti, salvataggio, storico e file aperti; i 180 fori non la toccano (è per volata).
- Misurato premendo nel pannello «Parametri» del 3D (`#params`, un `.hud` fuori dalle schermate): «7» nella
  profondità o nella carica, Esc, uscita → `liveApply` rifaceva la scena con quel valore. `_escRimette` è ora
  registrata anche su `#params` (stesso ciclo `for` della schermata del progetto). Rimisurato: tutti i campi tornano.
- `genesi-tabella-tasti`: 11 prove (riga nuova sul pannello del 3D, raggiunto col bottone «Simula» del 2D);
  controprova: cadono le sette righe mirate.
- Vicini a 0 KO: pannello-3d, pannello-3d-limiti, tasti-3d, 3d-valori-assenti, mediana-nel-3d, struttura.

## Stato roadmap
Riga nella voce del 10/12 e nel piano (punto 8). Decisioni aperte: 33, 34, 66, 76, 77, 78, 89–96.

## Prossimo passo atomico
Seconde passate su Genesi: gli altri campi di testo FUORI dalle due superfici coperte — la Home (nome della volata
nel salvataggio?), il visore della nuvola (griglia, quota), gli strumenti del 3D `inv-x50` e `meas-in` (oggi non
applicano niente all'uscita: misurato). Elencarli dal browser (`input[type=text]` visibili fuori da `#scr-design`
e `#params`), e per ognuno chiedere: si applica al `change`? Se sì e Esc non abbandona, stessa registrazione.

## Blocchi
La correzione del lettore dei numeri vuole il permesso di toccare `shared/`.
