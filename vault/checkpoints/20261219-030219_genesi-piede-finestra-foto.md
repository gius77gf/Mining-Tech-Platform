# Checkpoint — Genesi: la finestra della foto nel banco dei bottoni in vista

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 84b61e83

## Completato
- `genesi-finestre-piede.mjs`: aggiunta la sesta finestra (`fotoOpen` → `fotoModal`). Già a posto alle tre misure;
  ATTESE 36 → 42; sana 42/0, controprova 18/24 con 4 KO sulla foto, controprova `=bordo` presa.
- `genesi-frase-sopra-le-finestre.mjs`: aggiunte foto (`#fotoUsa` senza blocchi) e confronto A/B (`#cmpExport` senza
  A e B); ATTESE 6 → 8; sana 8/0, controprova presa con 7 KO di cui i due nuovi. Resta fuori Sentinella (nessuna frase
  con un gesto solo), dichiarata nell'intestazione.
- Misurato senza farne un banco: la finestra della foto con riferimento e due blocchi tracciati, a 320/360/390/480/1366
  px, ha 3 coppie numero·unità e nessuna va a capo (sonda con la funzione `RIGHE` di `genesi-unita-schermo`, scatto a 320
  guardato). Troppo poche per uno stato in più in quel banco.
- Nessun file di prodotto toccato.

## Prossimo passo atomico
Altre seconde passate su Genesi. Gli altri banchi delle finestre hanno elenchi scritti a mano: guardare se qualcuno
lascia fuori la finestra della foto o il confronto A/B (`genesi-finestre-esc` le ha tutte e sei; `genesi-tasti-sotto-finestra` le ha tutte;
`genesi-unita-schermo` ne guarda 4 (manca foto e Signature-hole), `genesi-nomi-ostili` 3: da leggere se la loro domanda
si pone anche lì). Candidato vecchio: i 19 banchi che entrano nel 3D e leggono solo i
pannelli.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
