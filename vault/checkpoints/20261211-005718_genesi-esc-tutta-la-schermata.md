# Checkpoint — Genesi: Esc abbandona la modifica su tutta la schermata del progetto

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base 70d1ab94, canarino del ciclo delle 00:45)

## Che cosa è stato fatto
Il passo del checkpoint precedente: i campi del pannello dei parametri. Misurato premendo: «7» nella spalla, Esc,
uscita → la spalla diventava 7 m (il pannello applica al `change`, non mentre si scrive). E lì `defaultValue` è
quello dell'HTML, non quello mostrato (carica: 58 a schermo, 60 nell'HTML), quindi la regola di prima avrebbe
rimesso un numero sbagliato.
- `_escRimette` riscritta: il valore «com'era» si fissa al primo `beforeinput` dopo l'ultima conferma, si dimentica
  a ogni `change`; Esc lo rimette (fuoco tenuto, testo scelto). Registrata UNA volta, in cattura, su `#scr-design`
  (tabella, scheda del foro e della selezione, parametri); tolte le due registrazioni per contenitore.
- Rimisurato: tabella (Esc torna 58), scheda del foro (8 campi su 8), parametri (spalla, carica, borraggio).
- `genesi-tabella-tasti`: 10 prove (in più: il pannello dei parametri; «confermato, riscritto, Esc torna al
  confermato»); le righe di Ctrl+Z e della cella intatta confrontano prima/dopo per non cadere a cascata.
  Controprova: `_escRimette` spenta, cadono le sei righe mirate.
- Vicini a 0 KO: approfondimento-esc, finestre-esc, struttura, tasti-3d, campi-allineati, campi-assenti,
  campi-fuori-limite, campo-riletto, scheda-foro-numeri, selezione-multipla, foro-per-foro, ritardo-illeggibile.

## Stato roadmap
Riga nella voce del 10/12 e nel piano (punto 8). Decisioni intatte.

## Prossimo passo atomico
Seconde passate su Genesi: le altre schermate con campi che si confermano all'uscita — la Legge di sito (referti),
la Riconciliazione (valori reali), il pannello «Parametri» del 3D. Misurare premendo Esc dopo aver scritto: se
lasciano il valore e uscendo lo applicano, registrare `_escRimette` anche sui loro contenitori (sono `.gmodal`:
attenzione, lì Esc CHIUDE la finestra — decidere misurando che cosa succede oggi al valore scritto quando la
finestra si chiude con Esc; se si salva, è il difetto).

## Blocchi
Nessuno.
