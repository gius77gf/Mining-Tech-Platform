# Checkpoint — Genesi: la tastiera nelle finestre provata su cinque finestre

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su adb7f7f1

## Completato
- `genesi-finestre-esc.mjs`: il blocco della tastiera (Tab dentro, fuoco che torna) gira sulle cinque finestre che si
  aprono dalla pianta (`FINESTRE` meno `fotoModal`). Il ritorno del fuoco si misura su un'apertura propria col fuoco
  messo sul primo bottone del piede: in coda al giro del Tab passava per caso (60 Tab riportano al bottone).
  ATTESE 13 → 21; controprova «tastiera» minimo 2 → 10. Sana 21/0; controprove: tastiera 10 KO, tutto 18, guardie 3.
- Misurato a mano (sonda in scratchpad), non nel banco: la foto dal pannello del 3D, a 1366 e 390 px — Tab ci arriva,
  la finestra si apre con Invio, 30 Tab dentro, Esc la chiude e il fuoco torna su `#fotoOpen`. Nel 2D quel bottone è
  dentro `#params` nascosto: un `focus()` lì fallisce, ed è giusto.
- Nessun file di prodotto toccato.

## Prossimo passo atomico
Altre seconde passate su Genesi. Candidato vecchio: i 19 banchi che entrano nel 3D e leggono solo i pannelli (oggi
passano; `aspettaScena3D` se uno cadesse con «preparo la scena…»). Oppure: le finestre `#modal` della struttura condivisa
aperte da Genesi (dieci: tre `chiediValore`, sette `chiedi`) con la tastiera — Tab dentro e fuoco che torna — che è
`shared/dw-app-ui.js`, fuori da Genesi: solo misurare, e se manca qualcosa scriverlo in DECISIONI.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
