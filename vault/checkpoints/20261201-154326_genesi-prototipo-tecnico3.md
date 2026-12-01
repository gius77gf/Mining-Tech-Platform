# Checkpoint — 2026-12-01T15:43:26Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
cfc00b93

## Completato
«Tecnico 3» (`?stile=pro`) nella worktree `scratchpad/prova-estetica`, patch aggiornata in
`docs/prototipi/genesi-estetica-tecnico-realistico.patch` (9 file: genesi.html, 5 file three r160 lines, N8AO 2.1.0
CC0 con `postprocessing-vuoto.js` al posto della dipendenza non usata, licenza). `git apply --check` passa su HEAD.
- Occlusione ambientale N8AOPass (aoRadius 2,2, intensità 2,6, metà risoluzione, Medium/Performance, MSAA 4 nel
  bersaglio del compositore); gammaCorrection da N8AO e niente OutputPass (prima: doppia sRGB, immagine slavata).
- Rilievo procedurale in spazio mondo nello shader (rumore a valori, 3 ottave, stirato in orizzontale), niente
  normal map in UV → niente riquadri; curve di livello invariate.
- Orizzonte: nebbia 0x69655f = colore del cielo all'orizzonte (misurato prima 92 vs 105, dopo 105 vs 105).
- Etichette `sizeAttenuation:false` 17 px + `diradaEtichette()` per priorità (estremità prima) a ogni disegno.
- Banco jitter 0,06 e pannelli worldJitter 0,2 nel pro; primo/ultimo pannello di ogni fila allungati fino alla
  testata (maglia sfalsata: era la tacca vista di lato); tolto il contorno EdgesGeometry del banco (sembrava una fessura).
- Ogni correzione guardata a scatti; la riga dell'orizzonte decisa con la misura dei pixel, non a occhio.

## Prossimo passo atomico
Giudizio del fondatore sul «tecnico 3». Poi, se va: portarlo nell'app dietro un interruttore, banchi (legenda solo
in tecnico, nessun errore, controprova), e MISURA del costo sul telefono (fps con e senza N8AO; se cade sotto
24 fps, N8AO solo in qualità Piena). Altre rifiniture possibili: frecce di spostamento prima→dopo, vista ortografica
in pianta, colore per istante di partenza (come l'esempio Itasca).

## Blocchi
Decisioni 42–56 al fondatore; PR #345 non si unisce senza il suo OK.
