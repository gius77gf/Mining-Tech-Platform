# Checkpoint — Genesi: il visore legge le nuvole fuori dalla pagina

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log`)

## Completato
- `apps/genesi/nuvola-lettore.js` nuovo: `leggiNuvola(nome, buf)` (la scelta del lettore che faceva la pagina) e, dentro
  un lavoratore, il protocollo «pronto» → { id, nome, buf } → { id, ok, p | messaggio }. Il visore (`leggiFuoriPagina`)
  manda il file solo dopo «pronto» (cedendolo); se il lavoratore non parte legge nella pagina con `leggiNuvola`; se
  muore a metà lo dice. Precaricato dal service worker.
- Misura: 1,5 M punti, blocco più lungo 1,3 s → 0,3 s. Banco `genesi-visore-lettore` (5 prove + controprova),
  registrato. Il primo blocco da 3,2 s era di Playwright (file passato come dati): ora da disco.
- Censimenti: `copertura-funzioni` include il modulo (546/546, 6 moduli); `numeri-nei-documenti` legge «in <parola>
  moduli» e la confronta col conto (controprova su copia: «in cinque» con 6 moduli cade). Prova node 49 nella nuvola.
- DXF da un milione di vertici: 0,8 s all'import, la pianta resta fluida. Niente da fare.
- ⚠️ Per le controprove su copia: `git diff | git apply` NON porta i file nuovi non tracciati, vanno copiati.

## Prossimo passo atomico
Leggere la fine di `giro-genesi-24` (`$S/forzati/giro-genesi-24.log`) con `leggi-giro.mjs`: atteso solo il KO noto
dei «pallini». Poi la lettura dei file grandi nella pagina di Genesi (fronte 3D importato da OBJ/GLB): stessa domanda.

## Blocchi
Nessuno.
