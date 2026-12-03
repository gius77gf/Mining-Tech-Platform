# Checkpoint — 2026-12-01T08:22:07Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
vedi il commit che porta questo file (parte da ce976802)

## Completato
- Seconda passata, Progetto 2D a 390 px, fetta per fetta (scorrendo `#scr-design`, che è il contenitore che
  scorre: la pagina intera è alta quanto lo schermo).
- Difetto: fra 341 e ~410 px «ripeti» (↪) andava a capo da solo, lontano da «annulla» (↩). La nota del 27/11
  lo aveva curato solo sotto i 340 px con una soglia. Ora i due bottoni stanno in `.dt-storia` (flex):
  misurato a 320/340/360/390/405/412/430/560 px, mai separati, nessun elemento fuori schermo.
- Prova run-kpi +1 (3329). Banchi che premono annulla/ripeti tutti verdi: genesi-d2-undo 8/8,
  genesi-pianta-schermo 148/148, genesi-undo-limite 6/6, genesi-colonna-progetto 71/71.
- Le frasi «Maiusc+clic» sul telefono: già coperte dalla decisione 44 (gesto per scegliere più fori).
- Numeri: 3.831 prove, 4629 asserzioni.

## Candidato NON fatto (estetica → prima /deep-research, direttiva 30/11)
Nel Progetto 2D i comandi dei file (Esporta piano di carico, DXF, scheda CSV, report, XML…, figli diretti di
`#scr-design`) sono pillole centrate di larghezze diverse; quelli subito sotto (`#d2-altri`: Riconciliazione,
Signature-hole, Legge di sito, Sentinella) occupano tutta la colonna. Uniformarli è una scelta estetica:
prima una ricerca su come i programmi di progettazione presentano un elenco di esportazioni.

## Prossimo passo atomico
Continuare la seconda passata sulle schermate di Genesi a 390 px: Home (fette sotto «Le tue volate»: Drone &
rilievi 3D, storico), poi la scena 3D col pannello «Parametri» aperto. Per ogni sospetto, una misura prima
della correzione.

## Blocchi
Nessuno. Scena 3D e taratura ferme fino alla decisione 47; righello fino alla 48.
