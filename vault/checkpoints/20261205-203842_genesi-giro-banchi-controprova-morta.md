# Checkpoint — 2026-12-05T20:38:42Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
aa0da86d — banco(genesi): la pagina che muore nella controprova dei documenti è un KO, non un crollo

## Completato
- Giro completo dei banchi di Genesi (`tutti.mjs --solo=genesi-`) sulla copia di `6d406fc9`: 1h39,
  **206 a posto, 1 da guardare**, 0 KO nelle passate sane, 0 righe «non ho guardato» (letto con
  `leggi-giro.mjs`, sezione 0: nessun commit sulle superfici dopo il giro).
- L'unica caduta: `maglia assente · controprova dei documenti`. Il rosso voluto c'era, ma la scheda
  del browser moriva su «d2-cta» e il banco crollava senza verdetto. Causa misurata con una sonda:
  senza `_senzaPianta`, `buildSim` riceve spalla nulla → velocità non finite → foglio del deposito
  enorme → «Target crashed». Il prodotto è al riparo (la spalla entra nella scena solo dopo la
  guardia; il «3D» della barra non ricostruisce).
- Il banco ora conta la morte come KO, dichiara non misurato il resto della sezione e arriva in
  fondo: controprova dei documenti uscita 0, passata sana 40/40. Giro node 47/47.

## Nota (non fatto, di proposito)
- Una seconda guardia dentro `buildSim` (spalla/interasse non finiti → non simulare) sarebbe difesa in
  profondità: non aggiunta perché oggi l'unica via che porta D2.B in scena è già guardata, e toccare
  `buildSim` non serve a chiudere un difetto vero. Se un giorno nasce una seconda via (es. un import che
  scrive SPALLA da un file), quella guardia va messa lì.

## Stato roadmap
Invariato: per-foro F1–F6 ✅, DXF ✅, LAZ fermo (decisione 34), seconde passate in corso.

## Prossimo passo atomico
Controllare se il fondatore ha risposto a una decisione (`git log --format='%an %s' -5 -- docs/DECISIONI_WEEKEND.md`).
Se no: seconda passata sulle schermate di Genesi a 320 px — Home rilievi e visore nuvola
(`nuvola-poc.html`) — con scatti GUARDATI fetta per fetta e una sonda per ogni sospetto, dopo i
cambi del 03–05/12 (triangoli nella Home, etichetta «Triangoli» nel visore).

## Blocchi
Decisioni 33, 65, 66, 80–86 e LAZ (34) in attesa del fondatore.
