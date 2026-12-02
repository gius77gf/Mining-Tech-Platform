# Checkpoint — 20261202-144651 (UTC, da date -u)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
7672a0af

## Completato
Giro dei banchi di Genesi (`tutti.mjs --solo=genesi- --limite=900`) sulla copia di eb86739f: partito 13:09Z, finito
14:37Z (1h28), ARRIVATO IN FONDO, 186 banchi a posto, 1 da guardare. leggi-giro: 0 righe «non ho guardato», 3 KO
veri, tutti in genesi-piano-dxf (G33). Riprodotti da solo: il banco era rimasto indietro rispetto al livello
FORI_3D aggiunto il 01/12 (contava TUTTI i VERTEX e i SEQEND del file: «28 su 4»), non lo scrittore. Ora conta per
livello, segue la sequenza POLYLINE → VERTEX → SEQEND (il SEQEND non porta il livello, legale in R12) e pretende in
più un asse 3D per foro su FORI_3D (12 polilinee, 24 vertici). Sana 14/0, controprova cade (uscita 0). Giro node 47/0.
⚠️ Lezione: il cambio del 01/12 allo scrittore DXF non era passato da un giro del browser che arrivasse a questo
banco — il giro di allora era stato interrotto. Un giro mai finito non attesta niente sui banchi che non ha raggiunto.

## Prossimo passo atomico
Seconda passata su Genesi: il bottone «Importa DXF» (btn-dxf-import → dxfImportFile) con un DXF scritto da ezdxf che
contenga il livello FORI_3D (i campioni stanno in tests/campioni/dxf-nostro/): rileggere un nostro file con gli assi
3D non deve creare fori doppi né tratti spuri nella pianta. dxfLeggi salta le polilinee di un punto solo; verificare
che cosa fa con quelle di due punti su FORI_3D.

## Blocchi
Decisioni del fondatore; LAZ (decisione 34); merge PR #345 senza OK.
