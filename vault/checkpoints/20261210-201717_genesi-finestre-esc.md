# Checkpoint — 2026-12-10T20:17:17Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente eb5f55e2)

## Completato
- Le sei finestre `.gmodal` di Genesi si chiudono con Esc e col tocco sullo sfondo (premendo il loro «Chiudi»), come
  la finestra del core. Guardie: conferma condivisa sopra → Esc chiude solo lei (ascoltatore in cattura); trascinamento
  dentro→fuori non chiude; blocco a metà nella misura dalla foto → Esc non chiude.
- Banco `genesi-finestre-esc.mjs` (porta 9905): 9/9; `--controprova` cadono 6, `--controprova=guardie` cadono 2.
  Registrato con tre esecuzioni (619, 286 file).
- Verificata e NON toccata: l'andata e ritorno consuntivo di Campo → Genesi regge (separatori nei nomi, apostrofo di
  guardia, celle vuote, decimali).
- Ricerca di fianco sul disegno del composito: nessuna fonte primaria, tutto seconda mano, niente entra.
- Giro `node` 47/0, 4743 asserzioni.

## Prossimo passo atomico
Il caso dichiarato fuori perimetro nel banco nuovo: «con un blocco a metà nella misura dalla foto, Esc non chiude».
Costruirlo con una foto finta (canvas 800×600 dato come file PNG generato nel banco) e tre tocchi sulla tela in modo
«blocco», poi Esc: la finestra resta e il blocco resta a metà; un quarto controllo con Esc dopo Invio (blocco chiuso)
chiude. Guardare come i banchi della foto (`genesi-foto-*.mjs`) caricano l'immagine prima di scriverne uno.
Decisioni 33, 34, 66, 76, 77, 78, 89–93 restano intoccate.

## Blocchi
Nessuno.
