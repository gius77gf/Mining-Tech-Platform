# Checkpoint — 2026-12-01T16:26:59Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
e96aeacc

## Completato
Prototipo «tecnico 3», patch aggiornata in docs/prototipi:
- camera «Pianta» (data-cam=4, visibile solo in pro): fov 8° da D = max(prof, larg/aspetto)/(2·tan 4°), rotazione
  bloccata, near = D−120 (con 0,1 la profondità perdeva precisione: velo e rumore sul telefono), nebbia spostata;
  `entraPianta`/`escePianta`, ricalcolo al resize;
- N8AO: `beautyRenderTarget.samples = 4` (disegnava senza multicampionamento: bordi seghettati, misurato in pianta);
- cumulo: superficie disegnata sfumata 3×3 e colore che al piede (0,03–0,65 m) prende quello del piazzale
  (`conLivelli(m, rilievo, coloreBase)`) — il bordo a scalini della griglia non si legge più;
- curve di livello che sfumano quando sono più fitte di ~4 px (fwidth); ombre proiettate spente nel pro;
- righello d'altezza tenue dopo lo sparo; spazio minimo fra le quote 6 px;
- decisione 52 aggiornata.

## Prossimo passo atomico
Giudizio del fondatore sul «tecnico 3». Se lo approva: portarlo nell'app dietro un interruttore + banchi + misura
fps sul telefono. Altrimenti, nel prototipo: sezione verticale (piano di taglio) del cumulo, e un'etichetta del tempo
«t = 1,300 s» nella scena per gli scatti esportati.

## Blocchi
Decisioni 42–56 al fondatore; PR #345 non si unisce senza il suo OK.
