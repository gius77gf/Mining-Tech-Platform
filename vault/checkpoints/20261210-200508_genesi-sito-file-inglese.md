# Checkpoint — 2026-12-10T20:05:08Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; precedente 34b639b0)

## Completato
- Legge di sito di Genesi, import di un file del sismografo all'inglese (12 colonne, virgole, decimali col punto):
  prima entrava fatto a pezzi (tre-cinque celle incollate, tendine con tre colonne). `_sitoParseCsv` prende le celle
  di `leggiCsv` quando il file non è ambiguo (intestazione, righe lunghe quanto lei, decimali col punto); tutti i
  casi ambigui già provati danno la stessa risposta. `_sitoMappaColonne` riconosce «distance» e «date» (parola
  intera). Premuto «Importa le righe»: 200 referti, periodo 01/05–28/05.
- run-kpi 3384; tre controprove su worktree, ognuna cade. Vicini 42 / 8 / 13. Giro `node` 47/0, 4742.

## Prossimo passo atomico
Seconda passata su Genesi: l'import del consuntivo di Campo nella Riconciliazione («Importa consuntivo da Campo»)
con un file vero di Campo — generarlo dal modulo di Campo (la funzione che compone il CSV del consuntivo, cercarla
per meccanismo: chi scrive i kg caricati foro per foro?) e rileggerlo in Genesi; guardare il riquadro e i numeri
riempiti a 390 px. Prima leggere la destrutturazione di `_riconParseCampo`.
Decisioni 33, 34, 66, 76, 77, 78, 89–93 restano intoccate.

## Blocchi
Nessuno.
