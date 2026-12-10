# Checkpoint — 2026-12-10T14:03:08Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
216f862e — Genesi: il passo fra i fori di una volata importata si legge dalla fila della scena

## Completato
- `passoDellaScena(ritardi, ammessi, ripiego)` nel modulo: mediana delle differenze fra ritardi distinti della fila
  della scena; `fuori` quando il file dichiara un passo che la scena non sa disegnare. L'import la usa per passo e
  direzione, e il messaggio dice il passo non accettato. 3 file a 42/65 ms: prima 25, ora 42.
- Decisione **92** in DECISIONI_WEEKEND (durata dei messaggi lunghi, struttura condivisa): al fondatore.
- Ricerca sul mondo committata (aa0cc409): nessuna fonte dice che cosa fanno gli altri programmi con un ritardo
  Nonel fuori catalogo; IREDES porta il ritardo per detonatore in ms (letto).
- Canarino del ciclo 12:45 (e 09:45, arrivati in ritardo alle 13:33): 55ff3fff.
- Giro mirato del browser su dbd70d44 (`registro3.log`): 46 banchi a posto, 0 da guardare, 0 «non ho guardato».

## Verifiche
giro-node 47/47, asserzioni 4730; run-kpi 3377; `genesi-import-fuori-limite` 14/14 (controprova 6/6, due volte di
fila); `genesi-import-esplosivo-innesco` 12/12 (controprova 4/4).

## Prossimo passo atomico
Seconda passata Genesi sui file che ENTRANO, con la stessa domanda di oggi («che cosa mostra la pagina rispetto al
file?»): l'import del piano XML d'innesco nel 2D con un passo fuori catalogo e con fori senza ritardo — premere
l'import con file scritti apposta (sonda `foto/s33.mjs` come modello) e leggere messaggio e pianta. Prima di
cambiare qualcosa, misurare.

## Blocchi
Nessuno. Decisioni 33, 34, 66, 76, 77, 78, 89, 90, 91, 92 intoccate. `/ca-contro.log` alla radice del disco va tolto a mano.
