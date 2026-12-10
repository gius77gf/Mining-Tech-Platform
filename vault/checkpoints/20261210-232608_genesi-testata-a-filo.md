# Checkpoint — Genesi: la riga dei titoli della tabella a filo del bordo, la carica coi suoi decimali

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base d6ca9444)

## Che cosa è stato fatto
Seconda passata sulla pianta con 180 fori (30 × 6) a 390 px, col dito (`hasTouch`):
- 36 tocchi su 12 fori (al centro e a 3 px) scelgono tutti il foro giusto, nessuno ne crea uno; la carica scritta
  nella scheda del foro (`diKg`, «70,5») arriva nella sua cella della tabella (`ft-kg-89`).
- DIFETTO 1, visto nello scatto: la riga dei titoli della tabella (`.ft-h`, sticky) si fermava a 56 px dall'alto
  sul telefono (8 px sullo schermo largo) «per lasciare il marchio» — ma il marchio (`#brand`, `.hud`, z 10) sulla
  schermata del progetto (`#scr-design`, z 30) non si vede: `elementFromPoint` sul marchio risponde la schermata.
  Sopra la testata scorrevano due righe e mezza di numeri. Ora `top:-64px` e `scroll-margin-top:64px` a ogni
  larghezza (tolta la `@media(min-width:561px)`), commento corretto nella pagina.
  Banco `genesi-tabella-testata.mjs`: 3 prove nuove (fascia sopra la testata: tre punti con `elementFromPoint`,
  nessuno dentro `.ft-r`), ATTESE 10 → 13, controprova nuova `--controprova=fascia` (cadono le tre), registrata in
  `tutti.mjs` (633 esecuzioni, 292 file). Le altre due controprove aggiornate (la «testata» ora dichiara anche la
  fascia senza scena). Tutte e quattro le passate escono come devono.
- DIFETTO 2: il messaggio «carica 70,5 kg — non entra: 71 kg in un foro che ne tiene circa 58». `capienzaFrase`
  usava `gnum(q.kg,0)`; ora `gnum(q.kg,2)` (fino a due decimali, come la cella). 3 asserzioni nuove nella prova
  esistente di run-kpi (il conto delle prove resta 3387 / 3.889); su copia con zero decimali la prova cade.
- Vicini: tabella-celle 12, tabella-selezione 8, scheda-al-foro 13, scheda-foro-numeri 12, foro-per-foro 214,
  documenti-che-escono 109 — tutti 0 KO. iniezioni-fresche 1174/1174.

## Stato roadmap
Riga aggiunta nella voce del 10/12 (seconde passate) e nel piano (`docs/GENESI_ROADMAP_COMPETITOR.md`, punto 8).
Decisioni 33, 34, 66, 76, 77, 78, 89–95 intatte.

## Prossimo passo atomico
Seconde passate su Genesi: la pianta con 180 fori INGRANDITA col pizzico. Il banco `genesi-pianta-schermo` prova la
maglia da 20 per fila; rifare in scratchpad (sonda in `scratchpad/denso/sonda.mjs`, da lanciare con cwd nello
scratchpad: gli scatti hanno percorso relativo) la domanda «un tocco sul foro ingrandito sceglie quel foro, e la
cornice no» a 30 per fila × 6 file, a 390 px con `hasTouch`; guardare gli scatti. (Il segno rosso accanto al numero
del foro nella tabella è il ⚠ della carica che non entra, spiegato dalla nota sotto la tabella: niente da fare.)

## Blocchi
Nessuno. Alla prossima accensione della routine (00:45 UTC): canarino prima di tutto.
