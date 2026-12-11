# Spostare l'oggetto selezionato con le frecce (nudge): ricerca sul mondo

Solo la metà sul mondo: nessun codice locale letto o giudicato.

Legenda marche: [letto] = pagina aperta e passaggio letto · [seconda mano] = solo da snippet di ricerca o pagina non caricata · [dedotto] = inferenza · «non trovato» = query tentate indicate sotto.

## Tabella

| prodotto | frecce spostano? | passo | modificatore | griglia/aggancio | annulla | marca | URL |
|---|---|---|---|---|---|---|---|
| **Kirra** (blast design) | No: la pagina tasti non cita le frecce; lo spostamento è il tool Move, trascinando con il mouse | non documentato | Shift, S, Alt in 3D (per selezione e tool); nessun modificatore di passo | non documentato; S è self-snap per i punti KAD trascinati | Ctrl+Z: «Every Modify tool's change is one Ctrl+Z step» (vale per tutti i tool Modify) | [letto] | https://brentbuffham.github.io/kirra-docs/reference/keyboard-shortcuts.html ; https://brentbuffham.github.io/kirra-docs/kad/modify-tools.html |
| **Maptek BlastLogic** | No: «Arrow keys are not used to move objects». Le frecce ruotano o panoramicano la vista (coarse), Shift+frecce è fine | n/d | Shift per fine rotate/pan | non documentato | Ctrl+Z (undo), Ctrl+Y (redo) | [letto] | https://help.maptek.com/blastlogic/2025/topics/quick-reference/keyboard-shortcuts.htm |
| **Datamine DataBlast** | non trovato | non trovato | non trovato | non trovato | non trovato | non trovato | nessun URL DataBlast aperto; vedi nota sotto |
| *(vicino, non DataBlast)* **Datamine Studio OP**, comando move-blasthole-toe | No: trascinamento con mouse vicino alla punta del foro; comando digitato «mbr» o «mbt» (la pagina è incoerente sul codice) | n/d | n/d | «Rings snap to the closest drill hole automatically» | non descritto | [letto] | https://docs.dataminesoftware.com/StudioOP/Latest/command_help/move-blast-hole-toe.htm |
| **Orica SHOTPlus** | non trovato | non trovato | non trovato | non trovato | non trovato | non trovato | nessun URL letto (solo snippet su Ctrl+F «Find» in https://support.blastiq.com/hc/en-us/articles/360044008394-Handy-hints-and-tips-for-using-SHOTPlus , [seconda mano]) |
| **Hexagon MinePlan Blast** | non trovato | non trovato | non trovato | non trovato | non trovato | non trovato | nessun URL utile letto (blog 4.3 solo, nessun tasto) |
| **O-Pitblast** (Orica) | non trovato | non trovato | non trovato | non trovato | non trovato | non trovato | nessun URL letto |
| **AutoCAD (LT)** | Sì: Ctrl+frecce «to nudge selected objects in orthogonal increments» | Snap off: 2 px per volta (dipende dallo zoom); Snap on: passo di snap | Ctrl è il comando; nessun Shift documentato | Snap influenza distanza e direzione; con Snap off 2 px; «Dragging disregards all snap settings» | non documentato | [letto] | https://help.autodesk.com/cloudhelp/2018/ENU/AutoCAD-LT/files/GUID-11AB8C73-D35A-45DF-A7AE-4D03313DDACA.htm |
| **QCAD** | Sì: «Each press of an arrow key moves the selection by one drawing unit» | 1 unità di disegno, configurabile nelle preferenze | Shift e Alt con fattori configurabili (valori di default non scritti) | non documentato | Sì: «each movement in the same direction accounts for one undo step» | [letto] | https://www.qcad.org/en/tutorials/editing/ (redirect da https://qcad.ch/en/tutorial-1-6-editing/) |
| **LibreCAD** | No (non documentato): nel forum è una richiesta di funzione; nessuna conferma di implementazione | non trovato | non trovato | non trovato | non trovato | [letto] (come «non documentato») | https://forum.librecad.org/Object-Moving-With-Arrow-Keys-tp5711949.html |
| **Inkscape** | Sì, da snippet: «Arrow keys move by» (default 2 px); Shift ×10; Alt passo a schermo | 2 px default, configurabile in Preferenze > Comportamento > Passi | Shift ×10, Alt più piccolo | non verificato; segnalati arrotondamenti dei mm (es. 1 mm → 0,794 mm) | non trovato | [seconda mano] | pagine keys091/keys092 HTTP 403; wiki.inkscape.org/wiki/Keys HTTP 404; snippet da https://inkscape.org/forums/questions/bug-with-arrow-keys-move-by-mm e https://gitlab.com/inkscape/inkscape/-/work_items/5308 |
| **draw.io (diagrams.net)** | Sì: «Move the selected shapes by the grid size» (Shift+frecce, default) | grid size (passo esatto, «may not snap to the guides») | Alt+frecce se `shiftArrowSelect` è attivo (Extras > Configuration) | sì: il passo è la griglia; con Grid attiva lo snap avviene solo col trascinamento | non descritto | [letto] | https://www.drawio.com/docs/reference/shortcuts/keyboard-navigation/ |
| **Figma** | Sì: «You can use your arrow keys to nudge the position of your layers» | Small nudge 1 pt (default); Big nudge 10 pt (default); configurabile in Preferences > Nudge amount | Big nudge (Shift+frecce per la forum, [seconda mano]; l'articolo ufficiale non nomina il tasto) | non documentato | non documentato nell'articolo | [letto] | https://help.figma.com/hc/en-us/articles/4404575206295 |
| **Excalidraw** | non verificato | non trovato | non trovato | non trovato | non trovato | non trovato | docs.excalidraw.com: redirect, poi HTTP 404 su https://plus.excalidraw.com/docs/sdk/excalidraw/keyboard-shortcuts . Nessuna fonte letta |
| **BricsCAD** (extra, non AutoCAD) | Sì: Ctrl+frecce = X/Y; Shift+frecce su/giù = Z | «based on the adaptive grid snap resolution»; si cambia con lo zoom | Ctrl (X/Y), Shift (Z) | adaptive grid snap; nessuna impostazione separata descritta | non descritto | [letto] | https://help.bricsys.com/en-us/document/bricscad/drawing-accurately/nudge |
| **LightBurn** (extra) | Sì: «Arrow keys move the current selection» | non numerico | Shift = passi grandi; Ctrl/⌘ = passi piccoli | non documentato | non documentato | [letto] | https://docs.lightburnsoftware.com/Hotkeys |

## Query tentate per le righe «non trovato»

- DataBlast: «Datamine DataBlast keyboard shortcut move hole arrow keys» (la pagina DataBlast trovata riguarda solo la navigazione del ribbon con Alt e le frecce; https://docs.dataminesoftware.com/DataBlast/Pro/2.12/C-User-Interface/Menus.htm).
- SHOTPlus: «Orica SHOTPlus keyboard shortcuts move selected hole arrow keys» (risultati: solo suggerimenti e Find, nessun tasto di spostamento).
- MinePlan Blast: «Hexagon MinePlan Blast move holes keyboard arrow keys» (nessun tasto di spostamento; Vulcan «Move Holes» e «Translate Holes» esistono ma sono prodotto Maptek Vulcan, non letti nel corpo: https://help.maptek.com/vulcan/2026/topics/Drill_and_Blast/Edit/DrillandBlast_MoveHole.htm, pagina Translate troncata).
- O-Pitblast: «O-Pitblast keyboard shortcuts move blast hole arrow keys» (nessun risultato O-Pitblast).
- Excalidraw: «Excalidraw arrow keys move selected element shift step pixels» (nessuna fonte ufficiale letta; la memoria del modello dice 1 px / 5 px con Shift, ma non è verificato e non è scritto come dato).

## Cosa non si è trovato

1. **Datamine DataBlast, Orica SHOTPlus, Hexagon MinePlan Blast, O-Pitblast**: nessun tasto documentato per spostare un foro con le frecce. Non è una prova che non esista: le pagine ufficiali di quei prodotti non sono state aperte. Per le prime tre le ricerche hanno restituito solo menu o pagine di altri prodotti.
2. **Excalidraw**: le pagine ufficiali di scorciatoie non si sono caricate (redirect e 404). Il valore «1 px / 5 px con Shift» è solo memoria del modello, non verificato.
3. **Undo dei nudge** nella maggior parte dei prodotti: documentato solo per QCAD (un nudge nella stessa direzione = un passo di annulla), Kirra (ogni modifica del tool Modify = un Ctrl+Z) e BlastLogic (Ctrl+Z generico). Per Figma, draw.io, AutoCAD, BricsCAD, LightBurn non è scritto; non si sa se le frecce successive si fondono in un solo annulla.
4. **Passo esatto di Figma con Shift**: l'articolo ufficiale non nomina il tasto del big nudge; Shift+frecce viene dal forum Figma [seconda mano].
5. **Inkscape**: le pagine ufficiali delle scorciatoie hanno risposto 403 o 404; le informazioni vengono da snippet e da segnalazioni di bug, quindi sono [seconda mano].
6. **LibreCAD**: la presenza del nudge nella versione 2.2.2 alpha è citata in uno snippet, ma la pagina del forum letta è una richiesta di funzione. Nessuna conferma di rilascio stabile.
7. **Kirra**: la pagina «Move» del Modify toolbar e lo snap per il tool Move non descrivono passi o griglia; la griglia per lo spostamento non risulta documentata.

Nota sulle query: ogni «non trovato» è stato cercato con le query indicate sopra; nessuna riga è stata inventata.
