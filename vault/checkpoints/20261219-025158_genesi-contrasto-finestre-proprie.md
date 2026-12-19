# Checkpoint — Genesi: il banco del contrasto apre le sei finestre proprie di Genesi

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su c6c767db

## Completato
- `contrasto.mjs --forzate`: un blocco nuovo apre le `.gmodal` di Genesi col loro bottone vero (ricavato dal programma
  della pagina con una regex su `$('X').onclick=()=>{ … $('<id>').style.display='flex' }`), misura solo `#<id> *`,
  richiude; una volta per superficie e larghezza. Sulle altre app `.gmodal` non esiste e il blocco non fa niente.
- Misure: Genesi 430 px 13 → **136** testi, 0 sotto soglia, 6 finestre su 6; 320 px 136, 0 sotto soglia; controprova
  presa anche con i casi condivisi spenti (6 finestre, 125 testi); finestra rotta (`sigOpen` senza `display='flex'`) →
  «5 su 6», `#sigModal` nominata, uscita 1. Scudo prima/dopo identico (32 aperture, 13 testi). Temi chiaro/sole:
  Genesi non li ha, il banco lo dichiara.
- Tocca solo un banco condiviso (`contrasto.mjs`), dichiarato qui: nessun file di prodotto.

## Prossimo passo atomico
Altre seconde passate su Genesi. Candidato scritto: i 19 banchi che entrano nel 3D e leggono solo i pannelli (oggi
passano; `aspettaScena3D` se uno cadesse con «preparo la scena…»).
Chiuso con la lettura, non con un cantiere: `contrasto --modali` (il gesto) apre su Genesi 3 finestre `#modal` su 10
(Obiettivo di pezzatura, Confronta burden, Salva la volata). Le altre 7 sono tutte `chiedi(…)` (tre della foto, il
referto, l'organizzazione, elimina e duplica volata) col corpo fatto solo di `<p>`, `<b>` e testo: le loro classi
(titolo, corpo, bottoni `primary`/`danger`/secondario, anche il terzo bottone di «Aggiungere questa foto») sono le
stesse dei casi che `--forzate` fa comparire e misura. [dedotto dalle classi, non misurato su quelle sette finestre]

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
