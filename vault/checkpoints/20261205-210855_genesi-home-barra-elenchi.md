# Checkpoint — 2026-12-05T21:08:55Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
bf87b883 — Genesi Home: gli elenchi scorrono con la barra del core, non con quella di sistema

## Completato
- Seconda passata sulla Home a 320 px con rilievi da mesh («N triangoli (superficie)»): righe a posto,
  nome lungo spezzato su due righe dentro il riquadro, nessun traboccamento (corpo 320/320).
- Trovato: gli elenchi «Le tue volate» e «Drone & rilievi 3D» scorrono dentro 172 px con la barra di
  SISTEMA (15 px, grigia) su computer. Adesso hanno la barra del core (9 px, cursore nella tinta di
  Genesi), solo su `.hg-list`.
- Banco nuovo `genesi-home-barra-elenchi.mjs` (6 prove + controprova 4 KO), registrato in `tutti.mjs`;
  lanciato dal runner sulla copia del commit: 2 a posto. Parte SENZA `--hide-scrollbars`, perché ogni
  altro banco misura pagine senza barre.
- Conti: 565 esecuzioni / 261 file di banco, giro node 4676 (47/47).

## Limite dichiarato (non chiuso)
Su Chrome per Android vero la barra è sovrapposta e compare solo scorrendo: a 320 px la quarta riga di
un elenco sta tutta sotto il bordo e niente dice «ce n'è un'altra», se non «N lavorazioni». Una cura
(sfumatura in fondo, o un'altezza che lasci vedere mezza riga) sarebbe un elemento che il core non ha:
se serve, è una scelta da proporre in DECISIONI_WEEKEND, non da fare d'iniziativa.

## Prossimo passo atomico
Seconda passata sul visore nuvola (`apps/genesi/nuvola-poc.html`) a 320 e 430 px con una mesh caricata
(campione `apps/deepwork-id/tests/campioni/mesh-da-trimesh*`): scatti guardati fetta per fetta, poi
una sonda per ogni sospetto (riquadro «Triangoli», barra degli strumenti, ritaglio).

## Blocchi
Decisioni 33, 65, 66, 80–86 e LAZ (34) in attesa del fondatore.
