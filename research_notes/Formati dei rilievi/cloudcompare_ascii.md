# Come CloudCompare scrive e legge le nuvole in testo (.txt/.asc/.xyz/.pts/.csv)

*Raccolto l'11/12 per Genesi (visore nuvola). Solo la metà sul mondo; il delta sul nostro codice lo fa chi ha il
codice in mano. Fonte: sorgente di CloudCompare, ramo master, letto l'11/12.*

Fonti lette:
- `libs/qCC_io/src/AsciiFilter.cpp` — https://raw.githubusercontent.com/CloudCompare/CloudCompare/master/libs/qCC_io/src/AsciiFilter.cpp
- `libs/qCC_io/src/AsciiSaveDlg.cpp`, `libs/qCC_io/include/AsciiOpenDlg.h`, `AsciiOpenDlg.cpp` (letto fino a ~40k caratteri su 53k)
- wiki FILE_I/O (non dice nulla su intestazioni, separatori o colori)

## Scrittura

| domanda | risposta | stato |
|---|---|---|
| ordine delle colonne | X Y Z, poi colori, poi campi scalari, poi normali (sempre ultime) | **letto** (`if (writeNorms) { … N.x … }` in coda) |
| colori prima dei campi scalari? | sì per difetto (`static bool s_saveSFBeforeColor = false;`), opzione nel dialogo | **letto** |
| riga d'intestazione | spenta per difetto (`s_saveColumnsNamesHeader = false`); se accesa: `//` + nomi uniti dal separatore, es. `//X,Y,Z,R,G,B,Nx,Ny,Nz` | **letto** |
| nomi usati | X, Y, Z, Nx, Ny, Nz, R, G, B, A (colori interi), Rf, Gf, Bf, Af (colori in virgola mobile), nomi dei campi scalari | **letto** |
| riga col numero dei punti | spenta per difetto | **letto** |
| separatori | spazio (difetto), `;`, `,`, tab | **letto** (`s_outputSeparatorIndex = 0`) |
| separatore decimale | punto, sempre | **dedotto** (`QString::number` senza locale) |
| colori | interi 0-255 per difetto; opzione in virgola mobile 0-1 | **letto**; il valore predefinito della casella non trovato (file .ui non letto) |
| precisione | coordinate 8 decimali, campi scalari 6, normali 6 | **letto** |

## Lettura (dialogo d'apertura)

- È intestazione solo una riga che comincia con `//` (il `#` è commentato nel codice). **letto**
- I nomi si confrontano in maiuscolo: X se comincia con «X»; R se è «R» o contiene «RED» (idem GREEN, BLUE);
  Nx se comincia con «NX» o contiene «NORM» e «X»; «INTENSITY» o «SCALAR» diventa campo scalare. **letto**
- Colonne senza nome riconosciuto: indovinate dai valori (le prime tre X Y Z; valori 0-255 possono diventare R G B). **letto (riassunto)**

## Che cosa ne segue (deduzione, non letta)

Un file di CloudCompare salvato con le impostazioni di partenza, **senza colori ma con le normali**, ha righe
`x y z nx ny nz` **senza intestazione**: tre numeri fra -1 e 1 dove un lettore ingenuo si aspetta il colore.

# Il .pts di Leica (11/12)

Fonti lette: PDAL `io/PtsReader.cpp` (https://raw.githubusercontent.com/PDAL/PDAL/master/io/PtsReader.cpp) e la
pagina `readers.pts` di PDAL; la descrizione di Paul Bourke non raggiunta (503); documentazione Leica non trovata.

| domanda | risposta | stato |
|---|---|---|
| prima riga | il numero dei punti («Very first line is point count») | **letto** (PDAL) |
| colonne | 3 = X Y Z; 4 = X Y Z Intensità; 7 = X Y Z Intensità R G B; altro → errore | **letto** (PDAL, dal numero di campi della prima riga di punti) |
| intensità | da -2048 a 2047 («we map to 0 4095») | **letto** (PDAL) |
| colori | letti come numeri senza scala; 0…255 implicito, non dichiarato | **dedotto** |
| più scansioni in un file, ognuna col suo conteggio | PDAL legge un solo conteggio e ignora il resto | **letto** (comportamento di PDAL), formato **non trovato** |
| CloudCompare | `.pts` è un'estensione del lettore ASCII generico: niente regole proprie | **letto** |
