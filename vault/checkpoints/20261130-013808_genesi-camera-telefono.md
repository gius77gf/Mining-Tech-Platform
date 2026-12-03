# Checkpoint — 2026-11-30T01:38:08Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
413866cf

## Completato
1. **Giro mirato sul commit 413866cf** (le tre funzioni salite nel modulo): 21 banchi a posto e 1 da guardare. Quello da
   guardare era la controprova di `genesi-dxf-import`, caduta perché tre iniezioni citano righe di `_dxfBilancioHtml`,
   ora nel modulo, mentre il banco le applicava alla sola pagina. Le iniezioni sono riancorate per file
   (`[file, cerca, sostituisci]`): controprova 4/4, sana 37/0.
2. **La camera del 3D sul telefono.** `aperturaCamera(aspetto, base)` e `APERTURA_CAMERA_DEG` (50) stanno in
   `genesi-data.js`. Con lo schermo più alto che largo, l'apertura verticale cresce quanto serve perché quella
   orizzontale resti quella di uno schermo quadrato. La pagina la chiede alla nascita della camera e quando lo schermo
   cambia. Quota del fronte d'esempio visibile:

   | schermo | camera | prima | dopo |
   |---|---|---|---|
   | telefono 390×844 | Da terra | 49% | 100% (apertura 90,5°) |
   | telefono 390×844 | Drone | 69% | 100% |
   | PC | tutte | 100% | 100% (invariato) |

   Prezzo: da terra il fronte è più piccolo nell'inquadratura. Scatti in `<scratch>/est/fov/g.png`.
   - Getter `fronteInQuadro`.
   - Banco `genesi-camere-3d`: 14 prove (+2 sul telefono e sul PC), più una controprova nuova registrata in `tutti.mjs`
     (533 passate). Con l'apertura fissa rimessa cade solo la riga del telefono.
   - `run-kpi`: 3310 (3.812 in tutto), controprova fatta.

## Verifiche
- run-kpi 3310/0; giro-node 47/0 letto prima del commit; numeri-nei-documenti 43/0.
- genesi-camere-3d 14/0 e controprova OK; genesi-dxf-import sana 37/0 e controprova OK.

## Prossimo passo atomico
1. Giro mirato sul commit di questa unità: `genesi-camere-3d`, `genesi-dxf-import`, `genesi-qualita-solo-nel-3d`,
   `genesi-pannello-3d`, `genesi-timeline-play-scrub`, `genesi-sparo-cumulo-polvere`, `genesi-inclinazione-3d`
   (cambia la camera su schermi stretti: guardare i banchi che fotografano o misurano in vista telefono).
2. Dire al fondatore, nel riepilogo, del compromesso della camera sul telefono (si torna indietro con una riga).
3. Modalità di sparo sul telefono, rifotografate con la camera nuova: cercare i difetti rimasti.

## Blocchi
Decisioni 28, 33–40, 42, 43 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
