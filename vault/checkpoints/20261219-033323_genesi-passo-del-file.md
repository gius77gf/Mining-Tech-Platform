# Checkpoint — Genesi: il visore dice quanto finemente il file scrive le coordinate

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su fbe96fbf

## Completato
- `apps/genesi/pointcloud.js`: `passoDelNumero(t)` (10^(esp − decimali) di un numero scritto), `passoFloat32(v)` (lo
  scarto a 32 bit vicino a v), `passoAParole(passo, come)` (null fino a 1 cm compreso; il passo più grosso, l'asse del
  file, il perché — «testo», «float32», «scala» — e il rimedio). `parseXYZ` e `parsePLY` in testo guardano le cifre delle
  prime 2.000 righe (il passo più fine per asse); `parsePLY` binario dal tipo (float → dal valore più lontano, intero →
  1, double → 0); `parseLAS` dalla scala. Restituiscono `passo` e `passoCome`.
- `apps/genesi/nuvola-poc.html`: `afterPlace(…, precisione)` con la riga «Precisione» in arancio; le nuvole passano
  `passoAParole(p.passo, p.passoCome)`, i modelli misurano le posizioni a 32 bit PRIMA dei nodi (getX/getY/getZ, per gli
  attributi intrecciati).
- Misure: Open3D `ply_testo_utm.ply` → [1, 10, 0,001] «passi di 10 m (asse Y)»; trimesh `utm-nei-vertici.glb` → «0,5 m
  (asse Z)»; `utm-nel-nodo.glb` e tutti gli altri campioni (Open3D, plyfile, laspy, nostri) → nessuna riga.
- Prove: run-pointcloud 59 → 64 (+5); due regex vecchie sulla firma di `afterPlace` allargate. `genesi-visore-las` 37 →
  40, controprova 31 KO (le due nuove comprese). Campioni `utm-nel-nodo.glb` e `utm-nei-vertici.glb` col generatore
  esteso (i file vecchi rigenerati identici). Contatori: 4.010 → 4.015 in DEVELOPMENT, STATO, DECISIONI, ROADMAP;
  copertura di `pointcloud.js` 19/19 → 22/22.

## Prossimo passo atomico
Il passo dell'OBJ: `preShiftOBJ`/`puntiOBJ` leggono il testo in doppia precisione, ma un OBJ scritto con poche cifre
(Open3D scrive i vertici a 6 cifre significative? da misurare con `write_triangle_mesh` su una parete in UTM) avrebbe lo
stesso difetto del PLY di Open3D: misurarlo, e se serve guardare le cifre delle prime 2.000 righe `v` come in
`parseXYZ`. Poi le altre seconde passate su Genesi.

## Blocchi
Nessuno. Decisioni 36 (decimali), 44, 67, 88, 105, 107–115 attendono il fondatore.
