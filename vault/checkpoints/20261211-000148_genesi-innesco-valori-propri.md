# Checkpoint — Genesi: i file della tabella con 180 fori, e il giro dei valori propri nell'XML

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base f5595e52)

## Che cosa è stato fatto
- Pianta da 180 fori (30 × 6) con quattro valori propri scritti nella tabella (carica 70,5; profondità 10,25;
  borraggio 2,35; carica 0). Premuti i bottoni veri, aperti i file:
  · `genesi_piano_carico.csv`: 180 righe in ordine di numero, valori come scritti, lo zero «0» (non vuoto), una
    sola cella vuota (il relief del primo foro, che non ha un foro prima);
  · `genesi_piano_innesco.xml`: i quattro valori ci sono; reimportato, tornano identici sugli stessi fori, e il file
    riesportato è uguale byte per byte. Niente da correggere.
- Ma il giro coi valori propri non lo provava nessun banco: `genesi-piano-innesco.mjs` ha una terza parte (16 fori
  del suo progetto, quattro valori scritti nella tabella, export, pagina nuova coi default, import, confronto dei
  valori sui fori e delle terne profondità/carica/borraggio nel file riesportato). 22 prove, 0 KO. Controprova:
  iniezione nuova (`if(_pf.riportati){…}` tolto: il lettore li legge e li butta) — cadono le due prove nuove, in
  tutto 5. iniezioni-fresche a posto.

## Stato roadmap
Riga nella voce del 10/12 e nel piano (punto 8). Decisioni intatte.

## Prossimo passo atomico
Seconde passate su Genesi: il DXF esportato con 180 fori e valori propri (profondità 10,25 su un foro): il livello
FORI_3D disegna quel foro più lungo degli altri? Premere `btn-dxf` (cercare l'id vero), aprire il file, leggere la
quota del fondo di quel foro contro un foro col valore del progetto. Prima guardare in `genesi-dxf-*` che cosa è
già chiesto sui valori per foro.

## Blocchi
Nessuno. Alla prossima accensione della routine (00:45 UTC): canarino prima di tutto.
