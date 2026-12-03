# Checkpoint — 2026-12-01T15:12:45Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
b203b68c

## Completato
- Prototipo «tecnico 2» (`?stile=pro`) nella worktree `scratchpad/prova-estetica`, sulla scorta di
  reports/Estetica professionale scena 3D.md. Patch completa (genesi.html + 5 file three r160 `examples/jsm/lines`,
  stessa build del vendor) in `docs/prototipi/genesi-estetica-tecnico-realistico.patch`; `git apply --check` passa su HEAD.
- Contenuto: NoToneMapping, niente bloom né lampo; roccia desaturata a pari chiarezza, opaca, normal map leggera
  (0,22 sulla faccia: i «riquadri» dei pannelli non si leggono più); curve di livello in shader (1 m / 5 m, fwidth,
  solo superfici non piane); ciglio/piede Line2 2 px, tratteggiati dopo t>0; quote ogni 10 m sul ciglio, righello
  d'altezza a x=Lm+1,4; griglia 5/25 m che sfuma col raggio e con l'angolo di vista; parete nuova abbassata di 0,45 m
  (era la «crepa» vista dal drone); sassi grigi se < 0,5 m/s, viridis 0,18–1 sopra; legenda con unità, in alto su <600 px.
- Iterazioni guardate a scatti (pc 3 camere × 5 istanti, telefono 2 camere): 6 giri di correzioni.
- Decisione 52 aggiornata con il «tecnico 2».

## Prossimo passo atomico
Aspettare il giudizio del fondatore sul «tecnico 2». Se va: applicare la patch su un ramo dell'app, trasformare
`?stile` in un interruttore vero, togliere «tecnico»/«realistico» se scartati, banchi (legenda visibile solo in
tecnico 2, nessun errore di pagina, controprova), e misurare il costo sul telefono (fps prima/dopo).
Restano note: piccolo scalino fra banco e parete all'estremità; righe di griglia vicine visibili sul telefono.

## Blocchi
Decisioni 42–56 al fondatore; PR #345 non si unisce senza il suo OK.
