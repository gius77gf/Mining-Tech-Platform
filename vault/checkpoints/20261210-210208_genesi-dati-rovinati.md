# Checkpoint — 2026-12-10T21:02:08Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente eac0884f)

## Completato
- Dati del browser rovinati in Genesi: le righe che non sono oggetti si lasciano fuori nel lettore del modulo (prima la
  Home diceva «4 salvate» e si fermava); una riconciliazione senza `prev`/`real` non ferma più finestra né export;
  prima di scrivere sopra un contenuto che il lettore non accetta, il testo grezzo va in `<chiave>.illeggibile`
  (prima il primo salvataggio lo cancellava per sempre). La lettura «rovinato → vuoto» NON è toccata (scelta scritta).
- Decisione **94** aperta: che cosa dire nella Home quando i dati non si leggono (aggiunta anche alla guida).
- run-kpi: un blocco asincrono (17 aspettate) + 1 asserzione sull'export monco; tre difetti su copia, cadono tutti.
- Banco `genesi-dati-rovinati.mjs` (porta 9913): 4/4, controprova 4 (3/3 iniezioni). 622 esecuzioni, 287 file.
- Ricontati i comandi senza banco: 108 bottoni, 9 non nominati, nessuno scoperto davvero.
- Giro `node` 47/0, 4744. Il giro del browser `registro6` (pid 24855, su eac0884f) è ancora in corso.

## Prossimo passo atomico
Quando finisce il pid 24855: leggere `registro6.log` con `leggi-giro.mjs` (prima «non ho guardato», poi i KO). Poi
lanciare i quattro banchi nati dopo eac0884f non coperti da quel giro? No: `genesi-dati-rovinati` è nuovo, va lanciato
a mano con la sua controprova sul committato. Intanto: la chiave `genesiSent` (valori del modulo per Sentinella) è
l'unica scritta fuori dalla porta: verificare che un suo contenuto rovinato non fermi la finestra «Volata per
Sentinella».
Decisioni 33, 34, 66, 76, 77, 78, 89–94 restano intoccate.

## Blocchi
Nessuno.
