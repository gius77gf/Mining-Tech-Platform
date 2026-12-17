# Checkpoint — banco dei margini dei pannelli sul 3D

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log -1`; precedente 611a2b85, canarino)

## Completato
- Banco nuovo `genesi-pannelli-margini.mjs` (porta 9691): guida «?» e pannello ⚙ a 320/360/390, mai sotto 8 px da un
  bordo, centrati quando larghi ≥ 85 %. 7 prove; controprova 1 KO. Registrato in `tutti.mjs`. Sostituisce l'idea di
  allargare `genesi-guida-rapida` (non serve più toccarlo).
- Guardata la finestra «Approfondimento» a 320 px: centrata (18/18).
- Contatori: esecuzioni 722, file di banco 332, asserzioni del giro node 4905.

## Prossimo passo atomico
Leggere giro-genesi-34 quando il pid 15998 muore (attesa buz5q8oil); poi lanciare il giro 35 su HEAD con tutti i
banchi nuovi di oggi (tendine-intere, rilievo-righe, pannelli-margini) e le modifiche al prodotto dopo 09fab27e.

## Blocchi
Decisioni 88 e 109 aspettano il fondatore.
