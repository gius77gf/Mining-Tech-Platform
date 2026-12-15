# Checkpoint — 2026-12-15T18:10:36Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
4067562c (il commit di questa unità contiene anche questo file)

## Completato
- `fraseTrattiRuotati`/`fraseTrattiScalati` nel modulo di Genesi: il messaggio dice il numero applicato (0,3048 non è
  più «×0,30»), e «al suo centro» con un tratto solo. Pagina aggiornata, prova node, banco del browser esteso (preme i due
  bottoni, legge il toast; controprova sul modulo).
- Contatori: prove 3.966, giro 4846 asserzioni, funzioni condivise 538/538, genesi-data 356/356. Giro node 47/47.

## Censimento da riprendere
Comandi di genesi.html (id di button/select/input) che nessun file in tests/browser nomina: 25. Lista nel comando:
`for id in $(grep -oE '<(button|select|input)[^>]*id="[^"]+"' apps/genesi/genesi.html | grep -oE 'id="[^"]+"' | sed 's/id="//;s/"//' | sort -u); do grep -rqF -- "$id" apps/deepwork-id/tests/browser/ || echo $id; done`
Fatti: dtRuotaGradi (via questo banco). Da guardare: dlSnapPasso (passo dello snap a griglia), btnFronte3D, sigImport,
hgImporta, btn-dxf-import (forse premuti per selettore di classe o via setInputFiles su un input diverso: verificare prima).

## Prossimo passo atomico
Per `dlSnapPasso`: leggere che cosa fa (D2.snapPasso, riga ~9693 della pagina), cercare se un banco lo esercita per
classe; se no, sonda in scratchpad che cambi il passo con lo snap acceso e misuri dove cade un foro aggiunto.

## Blocchi
Nessuno.
