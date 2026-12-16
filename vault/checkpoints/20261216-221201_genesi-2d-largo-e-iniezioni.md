# Checkpoint — 2026-12-16T22:12:01Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
6566a23f

## Completato
1. Progetto 2D largo come il core da 768 px (contenitori a 860, griglia campi a colonne ≥180 px). Scatti 800/1024/1280.
   genesi-colonna-progetto legge la colonna dalla pagina; pianta-schermo 148/0, drag-annulla 7/0, fori-che-si-toccano 6/0.
2. iniezioni-fresche: chiusura della tabella per parentesi (`chiusuraDi`, 5 casi di prova), tabelle vuote e derivate
   riconosciute. Trovate 20 tabelle prima invisibili; una scaduta (genesi-colonna-esiti, mia di stamattina) riparata
   con un aggancio valido sia su 3117fcae sia sul disco; il suo «=== 5» riquadri diventato «>= 5».
   colonna-esiti sana 10/0 e controprova OK; colonna-progetto sana e controprova 53 cadute OK.

## Stato
giro-genesi-31 in corso su 3117fcae: NON include l'allargamento; i due banchi modificati valgono anche per quel commit.
Atteso nel giro 31: genesi-colonna-esiti sana PASSA (col banco aggiornato), la sua controprova MORDE.

## Prossimo passo atomico
Leggere giro-genesi-31 con leggi-giro (~23:35Z). Poi giro-genesi-32 --solo=genesi- su HEAD (prima misura completa del
2D largo). Poi lo spazio che non va a capo in fraseCampiXmlIlleggibili (banco + prova insieme).
