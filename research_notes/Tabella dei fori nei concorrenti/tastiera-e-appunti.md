
## Tastiera e appunti nella tabella dei fori (ricerca dell'11/12)

Legenda marche: [letto] = pagina aperta e passaggio letto; [seconda mano] = solo da snippet di ricerca o pagina non caricata; [dedotto] = inferenza; «non trovato» = nessuna fonte utile (query indicate).

Abbreviazioni URL usate nella tabella:
- M_KEY = https://help.maptek.com/blastlogic/2025/topics/quick-reference/keyboard-shortcuts.htm
- M_HOLE = https://help.maptek.com/blastlogic/2025/topics/menus-and-tools/home/hole.htm
- M_DATA = https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/home/data.htm
- K_KEY = https://brentbuffham.github.io/kirra-docs/reference/keyboard-shortcuts.html
- K_EDIT = https://brentbuffham.github.io/kirra-docs/blast-design/editing-holes.html
- K_IDX = https://brentbuffham.github.io/kirra-docs/
- DM_EDIT = https://docs.dataminesoftware.com/StudioCore/TableEditor/Table_Editor/DmEditMenuBar.htm
- DM_BF = https://docs.dataminesoftware.com/DataBlast/Pro/2.9/F-Measure-Module/Enter-Backfill-Data.htm
- BI_EXP = https://support.blastiq.com/hc/en-us/articles/360000467927-Export-Information-from-Table-View (403 alla lettura: solo snippet)
- BI_HOLE = https://support.blastiq.com/hc/en-us/articles/360042881694-Hole-Table (403 alla lettura: solo snippet)

| product | behaviour | what the source says | mark | URL |
|---|---|---|---|---|
| Datamine DataBlast (Table Editor) | Invio / Tab / frecce | Nelle pagine lette (backfill DataBlast Pro 2.9 e menu Modifica del Table Editor) non è descritto il comportamento di Invio, Tab o frecce. | [letto] | DM_BF, DM_EDIT |
| Datamine DataBlast (Table Editor) | Esc | Nessuna descrizione trovata. Query: "Datamine DataBlast blast hole table paste from Excel fill down undo". | non trovato | — |
| Datamine DataBlast (Table Editor) | Incolla blocco da Excel | Ctrl+V: «Paste the data from the clipboard to the selected location.» Non è descritta la forma del blocco né l'incolla su più celle. Che il Table Editor sia lo stesso di DataBlast non è confermato: la pagina dice solo «Manage Datamine Data». | [letto] (la relazione con DataBlast è [dedotto]) | DM_EDIT |
| Datamine DataBlast (Table Editor) | Copia verso Excel | Ctrl+C: «Copy the selected data to the clipboard.» Nessun riferimento a Excel o a un formato. | [letto] | DM_EDIT |
| Datamine DataBlast (Table Editor) | Riempimento (fill) | Ctrl+D «Fill all cells below the selected cell with its value»; Ctrl+R «Fill all cells to the right…»; Fill Su e Fill Sinistra senza scorciatoia. | [letto] | DM_EDIT |
| Datamine DataBlast (Table Editor) | Annulla | Ctrl+Z «Undo the last change»; Ctrl+Y «Redo the last action to have been undone». Non è descritta la profondità della cronologia. Nel backfill: «Revert Changes» scarta i dati appena inseriti senza chiudere la scheda. | [letto] | DM_EDIT, DM_BF |
| Maptek BlastLogic | Invio / Tab / frecce | Invio = «Complete sequence», Esc = «Cancel sequence» nella sezione generale (non legate alla tabella). Tab non elencato. Frecce: rotazione e panoramica della vista 3D. Nessuna scorciatoia per le celle. | [letto] | M_KEY |
| Maptek BlastLogic | Esc | «Cancel sequence» nella sezione generale: riguarda le sequenze di comando, non l'annullamento di una modifica di cella. | [letto] | M_KEY |
| Maptek BlastLogic | Incolla blocco da Excel | Ctrl+V compare nel ribbon Modifica. Né la vista tabellare dei fori né la pagina dati descrivono incolla di più celle o di un blocco. | [letto] | M_KEY, M_HOLE, M_DATA |
| Maptek BlastLogic | Copia verso Excel | Hole Tabular View: «Export to CSV...» e «Export to report» (PDF). Excel non è citato. Ctrl+C compare nel ribbon Modifica. | [letto] | M_HOLE, M_KEY |
| Maptek BlastLogic | Riempimento (fill) | Nessun comando di riempimento nelle scorciatoie. | [letto] | M_KEY |
| Maptek BlastLogic | Annulla | Ctrl+Z «Undo» e Ctrl+Y «Redo» nel ribbon Modifica. Sulla tabella non è descritto l'annullamento. Modifica cella: «click in a cell to edit» (importazione). | [letto] | M_KEY, M_DATA |
| Kirra | Invio / Tab / frecce | Invio completa un trunk o una rampa (strumento mappa, non tabella). Nessuna scorciatoia Tab; nessuna frecce per la tabella. | [letto] | K_KEY |
| Kirra | Esc | Primo Esc annulla il passo e pulisce la selezione (o chiude un disegno KAD); secondo Esc torna a Pointer Select. Riguarda gli strumenti mappa, non le celle. | [letto] | K_KEY |
| Kirra | Incolla blocco da Excel | Nessun Ctrl+V nelle scorciatoie. La pagina di modifica fori non descrive incolla. | [letto] | K_KEY, K_EDIT |
| Kirra | Copia verso Excel | Nessun Ctrl+C nelle scorciatoie. La voce «CSV Export» esiste nell'indice, ma la pagina non è stata letta. | [seconda mano] | K_IDX |
| Kirra | Riempimento / un valore a molti fori | Modifica multipla: selezionare 2 o più fori, tasto destro, si apre Edit Hole per tutta la selezione. I campi con valori diversi sono marcati «_varies (avg: 115)_»; un nuovo valore si applica a tutti i fori selezionati. Non è un riempimento a celle. | [letto] | K_EDIT |
| Kirra | Annulla | Ctrl+Z annulla; Ctrl+Y o Ctrl+Shift+Z ripete. «All editing operations support undo and redo.» Un foro duplicato non si annulla con Ctrl+Z: va cancellato. | [letto] | K_KEY, K_EDIT |
| SHOTPlus (Orica / BlastIQ) | Invio / Tab / frecce | Non trovato. Query: "Orica SHOTPlus hole table paste from Excel keyboard shortcuts undo". | non trovato | — |
| SHOTPlus (Orica / BlastIQ) | Esc | Non trovato. Stessa query. | non trovato | — |
| SHOTPlus (Orica / BlastIQ) | Incolla blocco da Excel | Non trovato. Query: "SHOTPlus BlastIQ hole table export Excel copy paste multiple holes edit". | non trovato | — |
| SHOTPlus (Orica / BlastIQ) | Copia verso Excel | Esportazione dalla tabella: .csv, .xls o .xlsx; colonne visibili; righe selezionate o tutte; solo SHOTPlus Premier; dalla 6.9.3. La pagina non si è caricata (403). | [seconda mano] | BI_EXP |
| SHOTPlus (Orica / BlastIQ) | Riempimento (fill) | Non trovato. | non trovato | — |
| SHOTPlus (Orica / BlastIQ) | Annulla | Non trovato. La pagina «Tools Menu» della knowledge base (snippet) non parla di annullamento. | non trovato | — |
| O-Pitblast | Invio / Tab / frecce | Non trovato. Query: "O-Pitblast hole table editing Excel paste fill undo". | non trovato | — |
| O-Pitblast | Esc | Non trovato. | non trovato | — |
| O-Pitblast | Incolla blocco da Excel | Non trovato. | non trovato | — |
| O-Pitblast | Copia verso Excel | Non trovato. | non trovato | — |
| O-Pitblast | Riempimento (fill) | Non trovato. | non trovato | — |
| O-Pitblast | Annulla | Non trovato. | non trovato | — |
| Hexagon MinePlan Blast | Invio / Tab / frecce | Non trovato. Query: "Hexagon MinePlan Blast hole table copy paste Excel keyboard". I risultati riguardavano Maptek e altri software. | non trovato | — |
| Hexagon MinePlan Blast | Esc | Non trovato. | non trovato | — |
| Hexagon MinePlan Blast | Incolla blocco da Excel | Non trovato. | non trovato | — |
| Hexagon MinePlan Blast | Copia verso Excel | Non trovato. | non trovato | — |
| Hexagon MinePlan Blast | Riempimento (fill) | Non trovato. | non trovato | — |
| Hexagon MinePlan Blast | Annulla | Non trovato. | non trovato | — |
| Austin Powder Paradigm | Invio / Tab / frecce | Non trovato. Query: "Austin Powder Paradigm blast hole table editing paste Excel". | non trovato | — |
| Austin Powder Paradigm | Esc | Non trovato. | non trovato | — |
| Austin Powder Paradigm | Incolla blocco da Excel | Non trovato. | non trovato | — |
| Austin Powder Paradigm | Copia verso Excel | Non trovato. | non trovato | — |
| Austin Powder Paradigm | Riempimento (fill) | Non trovato. | non trovato | — |
| Austin Powder Paradigm | Annulla | Non trovato. | non trovato | — |
| Dyno Nobel DynoConsult | Invio / Tab / frecce | Non trovato. Query: "Dyno Nobel DynoConsult blast design hole table Excel copy paste". I risultati erano documenti generali di progettazione. | non trovato | — |
| Dyno Nobel DynoConsult | Esc | Non trovato. | non trovato | — |
| Dyno Nobel DynoConsult | Incolla blocco da Excel | Non trovato. | non trovato | — |
| Dyno Nobel DynoConsult | Copia verso Excel | Non trovato. | non trovato | — |
| Dyno Nobel DynoConsult | Riempimento (fill) | Non trovato. | non trovato | — |
| Dyno Nobel DynoConsult | Annulla | Non trovato. | non trovato | — |

### Cosa non si è trovato

- **Incolla di un blocco da Excel nella tabella dei fori**: nessun prodotto ha una fonte aperta che lo confermi o lo smentisca. Il solo Ctrl+V descritto è quello generico del Table Editor di Datamine, senza forma del blocco.
- **Tasti Invio / Tab / frecce / Esc dentro una cella**: nelle pagine aperte di Maptek, Kirra e Datamine questi tasti hanno solo significati di strumento mappa o di sezione generale. Nessuna pagina descrive il comportamento di una cella di tabella.
- **Pagine non caricate (403)**: BI_HOLE e BI_EXP (SHOTPlus / BlastIQ). Restano solo gli snippet.
- **Kirra, pagine non lette**: CSV Export e CSV Import (solo titoli nell'indice).
- **Prodotti senza nessuna fonte utile**: O-Pitblast, Hexagon MinePlan Blast, Austin Powder Paradigm, Dyno Nobel DynoConsult. Per DynoConsult lo snippet di SHOTPlus (Orica) è stato attribuito per errore a questo prodotto: non lo si usa.
- **Non cercati separatamente**: Datamine Aegis e Maptek Vulcan (i risultati per BlastLogic non valgono per Vulcan).
- **Risultati scartati**: quelli su FICO Xpress Insight, Oracle, SAP, Airtable e altri, perché sono prodotti diversi e non fanno testo per la tabella dei fori.
- **Dato da rimisurare**: se la cronologia di annullamento di Datamine e Maptek sia a passo singolo o multiplo non è descritto in nessuna pagina letta.
