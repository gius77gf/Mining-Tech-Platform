# Checkpoint — Genesi: il modello che si apre sdraiato lo dice; decisione 86 aggiornata

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 34aad5b5

## Completato
- Giro 53 (su 34aad5b5) fermato a ~24 passate: questa unità cambia il visore, va rilanciato. Fermati il suo server orfano
  e un banco orfano (`genesi-maglia-assente`, figlio del giro, riparentato a init) per PID.
- `pointcloud.js` `ordineDaControllare(pos, { conNomi, gltf })`: frase glTF («la coordinata Y vale circa … il glTF tiene
  l'alto su Y… riesportalo con Y in alto»), e la frase coi nomi dice «e qui si vede coricato».
- `nuvola-poc.html` `placeMesh`: `_alto` dal baricentro vero (`offset`), passato ad `afterPlace`; la riga si chiama
  «Assi» (resta «Colonne» solo per la frase sulle colonne senza nomi).
- Banco `genesi-visore-precisione`: 12 asserzioni; sezione 4 (mesh.obj di CloudCompare e utm.glb di Open3D coricati e
  detti; utm.obj di Open3D e utm-nel-nodo.glb di trimesh dritti e zitti); attesa del riquadro anche su «Triangoli»;
  iniezione nuova ad assi scambiati; l'iniezione sul modulo ristretta alla sola frase senza nomi (prima spegneva tutta
  la funzione e mascherava la domanda sui modelli). Sana 12/0, controprova 10/10 iniezioni, 9/9 righe, uscita 0.
- Ricerca (agente haiku) sul mondo: «Up Axis» in ReCap [letto], Blender/Global Mapper [seconda mano], glTF +Y [letto da
  me alla fonte]. Delta fatto qui. Scritta prima come decisione 117, poi trovata già nella 86 (aggiunta del 05/12: i due caricatori
  con regole opposte): la 117 è tolta e la 86 ha l'aggiunta del 19/12.

## Prossimo passo atomico
Lanciare il giro 54 (`tutti.mjs --solo=genesi-`) su questo commit e leggerlo; nel frattempo: «Fronte 3D»
(`genesi.html` `loadFrontMeshObject`) — un OBJ georeferenziato con Z in alto riceve oggi l'avviso generico «quote fuori
da 5–20 m»: verificare con `campioni/mesh-da-open3d/utm.obj` che cosa dice, e se i valori bastano a dirlo con la frase
dell'asse (senza cambiare la regola: è la 86).

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–116 attendono il fondatore.
