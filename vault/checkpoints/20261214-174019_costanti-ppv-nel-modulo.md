# Checkpoint — la scelta delle costanti della PPV prevista nel modulo

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- `ppvSite` + `sitoLegge` (pagina) → `costantiPpv(sito, vp)` (modulo): legge di sito solo attiva e valida, con K95;
  altrimenti litologia. Nessun numero/soglia cambiati. La pagina tiene `ppvSite` in una riga.
- Prova delle quattro strade (+1, 3401 in run-kpi); il test G31 ora pretende il legame con `costantiPpv`.
  Controprove 4/4 su worktree. Banchi verdi (etichetta limite 13, referti 8, recettore assente 19, esito 8, documenti 109).
- Survey delle altre regole ricopiate a mano: plurali (frasi intere, legittime), distanza fra fori (Pitagora, 2 punti),
  `toFixed` (arrotondamenti interni, coordinate di disegno, CSV per macchine): nessuna copia debole oltre a `numeroForo`.
- Numeri: 3.909 prove, 4784 asserzioni, condivisi 505/505, cantiere 105 su 183. giro-node 47/0, numeri 45/0.

## Prossimo passo atomico
Lanciare il giro dei banchi di Genesi nel browser sul commit di oggi (`node tutti.mjs --solo=genesi- > log` in
sottofondo, 2 h al massimo: riprendere con `--da=`), perché oggi sono cambiate pagina e modulo in cinque unità (fronte
3D, jitter, annulla, numero del foro, costanti PPV). Leggerlo con `leggi-giro.mjs`: prima le righe «non ho guardato».

## Blocchi
- Rosa di decisioni al fondatore (65, 49, 50, 46, 87, 43): nessuna risposta.
- 34 (gltfpack).
