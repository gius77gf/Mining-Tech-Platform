# Checkpoint — Genesi: le celle della tabella dei fori sul telefono

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
d6e185eb (il commit di questa unità è quello che contiene questo file)

## Passata di conferma sul commit di due unità fa
I 63 banchi `genesi-*.mjs`, da soli, su una copia di `d09438a7` (worktree
`wt67`): **63 a uscita 0**. Il commit `d6e185eb` (la Home) è stato guardato da
otto banchi sull'albero di lavoro, non ancora dalla passata intera.

## Che cosa è stato completato
Seconda passata sulla tabella dei fori del 2D (430 e 320 px; virgola, parola,
fuori-limite, cella svuotata; scatto guardato). Quasi tutto a posto e
rimisurato. Un difetto: la cella larga 49 px con 35 utili tagliava l'ultima
cifra di «10,25». Cura CSS sotto i 480 px: margine interno da 6 a 3 px (corpo
sempre 16 px).

## Verifiche
- banco NUOVO `genesi-tabella-celle.mjs`: 12 asserzioni a quattro larghezze;
  controprova 1 iniezione su 1, 1 riga mirata su 1; registrato in `tutti.mjs`;
  il limite dei SEI caratteri («100,25» esce di 6 px) è contato e dichiarato;
- `run-kpi.mjs` 3297 passati, 0 falliti (+1, guardia sul sorgente);
- `genesi-foro-per-foro` 214 su 214 (e la sua controprova: 72 iniezioni su
  72, col rosso voluto — esce 1 per convenzione sua), `genesi-colonna-progetto`
  71 su 71, più altri due: tutti a posto; `iniezioni-fresche` 934 su 934;
- `giro-node.mjs`: 47 comandi a posto, 0 caduti, 4573 asserzioni;
- numeri: 3.799 prove senza rete, 490 esecuzioni nel browser da 225 file.

## Prossimo passo atomico
1. Passata di conferma su una copia del commit di questa unità (`wt68`, 65
   banchi `genesi-*.mjs` attesi a uscita 0: copre anche `d6e185eb`).
2. Seconda passata, stessa forma, sulla SCHEDA DEL FORO (toccare il numero di
   una riga della tabella apre la scheda): scatti a 430 e 320 px, valori con
   la virgola, ingressi illeggibili; poi sui PARAMETRI VOLATA del 2D (le
   sezioni a fisarmonica) cercando testo tagliato e campi che escono.
3. B3, fetta successiva: `genesi-estraibili.mjs --dimmi` fra le 49.

## Blocchi
Nessuno tecnico. Fermi al fondatore: decisioni 28, 33, 34, 35, 36, 37, 38 in
`docs/DECISIONI_WEEKEND.md`; e la voce aperta su «Numero fori» nel pannello 3D.
