# Checkpoint — 2026-11-29T18:12:27Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
7b74fc7a

## Completato
Nuova direttiva del fondatore (29/11): «concentrati soprattutto sulle varie modalità di sparo e su come si comporta il
fronte in base alle modalità selezionate… inoltre l'inclinazione del foro va verso l'interno del fronte, quando dovrebbe
andare all'esterno».
**Inclinazione corretta nel 3D**: `g.rotation.x=-θ` → `+θ` (vista raggi-X); `g.userData.lungo`; getter
`scena3d.fori3d{n, inclinati, versoFaccia, dentroBanco, avanti[]}`. Prima: 24/24 dentro il banco, −2,266 m a 12°;
ora 24/24 verso la faccia, +2,266 m. Pianta 2D e DXF erano già giusti (verificato sulla trasformazione `my2` e sul
DXF `my − avanti`). Banco nuovo `genesi-inclinazione-3d.mjs` (4 prove, porta 9027, controprova OK), registrato in
`tutti.mjs`. Conti: banchi 532, file 245, giro node 4602 (documenti aggiornati, `numeri-nei-documenti` 43/0).
Prima di questa unità: banchi mirati 3D sulla decima parte (7b74fc7a) **26/26**.

## Verifiche
- giro-node 47/0 (letto PRIMA del commit); banco sano 4/0, controprova OK; scatto raggi-X laterale
  `<scratch>/est/inclinazione-cfr.png`.

## Prossimo passo atomico
LE MODALITÀ DI SPARO E IL FRONTE (direttiva). 1) Elencare le sequenze selezionabili (`D2.sequenza`: diagonale, a V,
fila per fila, …) e le direzioni; 2) per OGNUNA scatti a tempo fermo (0,35 / 0,9 / 1,8 / 3,5 s, drone e da terra) con lo
strumento `genesi-scatti-sparo.mjs` + un'opzione `--sequenza=`; 3) guardare: ordine in cui i pannelli del fronte
partono e si muovono, direzione dei sassi, forma del cumulo, lampi, coerenza col piano di tiro 2D; 4) misurare ogni
sospetto prima di correggerlo. Le formule fisiche NON si toccano: solo il disegno.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
