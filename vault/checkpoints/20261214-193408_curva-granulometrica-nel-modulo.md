# Checkpoint — la curva granulometrica nel modulo

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- `_fragCurveSVG` (curva «% passante» del pannello 3D e del confronto con le misure) spostata parola per parola in
  `genesi-data.js`, accanto a `x50DaMisure`; la pagina la importa. Non leggeva niente della pagina: il censimento la
  dava «legge P» per un `P(x)` scritto in un commento (difetto del righello, vedi sotto).
- +5 prove in run-kpi (3413) sulla geometria: tacche x20/x50/x80 sulla curva, curva monotona e nel riquadro, asse
  logaritmico (1-10-100 cm equidistanti), curve sovrapposte e legenda, campione rettangolo. Controprove 6/6 (la prima
  stesura non distingueva l'asse lineare: aggiunta la domanda sulla griglia).
- Riancorata a `genesi-data.js` l'iniezione del campione di legenda in `genesi-pannello-3d` (la prendeva
  `iniezioni-fresche`). Banchi sulla copia: pannello 3D 48/0 e controprova 9/9 iniezioni · 7/7 mirate; mediana nel 3D
  19, misura dalla foto 26, misure del cumulo 8, ritardo illeggibile 36.
- Numeri: 3.921 prove, 4796 asserzioni, condivisi 507/507, genesi-data 325/325, cantiere 104 su 182.
- Committata dalla worktree `simperf/wt` (il giro del browser gira ancora sulla sua copia di b79b1454).

## Prossimo passo atomico
Correggere il righello `genesi-estraibili.mjs`: cerca i nomi nel corpo GREZZO (commenti e stringhe compresi). Patch
pronta in `scratchpad/simperf/applica3.py <radice>` (funzione `codiceVivo` col ciclo per INDICE — lo spread `[...t]`
sbaglia dopo un'emoji astrale — e quattro domande che lo interrogano). Misurato sulla pagina viva di prima: 21
funzioni cambiano riga, 105 → 106 estraibili. Applicarla sulla worktree, rimisurare la tabella di DEVELOPMENT, fare la
controprova (rimettere `f.corpo` e lo spread), commit.

## Blocchi
- Decisione 98 (deviazione dei fori), rosa 65/49/50/46/87/43, 34 (gltfpack): nessuna risposta.
