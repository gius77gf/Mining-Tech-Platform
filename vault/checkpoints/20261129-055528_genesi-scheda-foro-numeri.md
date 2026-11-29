# Checkpoint — 2026-11-29T05:55:28Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
2bea3426

## Completato
**Genesi — la scheda del foro: ritardo, posizione e spalla scritti a mano.**

Misurato dal percorso vero (volata salvata → Apri → clic su un foro della pianta → tasti veri nei campi):
- ritardo **svuotato** e confermato → il foro andava a **0 ms «messo a mano»**;
- ritardo «**1.250**» → **1,3 ms**; «1e3» → 1000 ms; «9999999» → accettato (il campo dichiara max 20000);
- dopo «42,5» il campo mostrava «42.5»;
- posizione **svuotata** → foro a **x 0,00 m**; «1e3» → mille metri, anche sulla spalla.

Cura in `apps/genesi/genesi.html` (solo i tre gestori dentro `renderInspector`): `gEsito` +
`messaggioNumero`; il ritardo coi limiti letti dal campo stesso (`min`/`max`), le coordinate con
`migliaia:false` (in metri di volata «1.250» resta 1,25 m: comportamento invariato). Campo del ritardo
scritto con `perCampo`. NON toccati: sequenza, MIC, formule.

Banco nuovo `genesi-scheda-foro-numeri.mjs` (porta 9013): 12 prove; sul vero non curato 4 su 12;
controprova 4 iniezioni su 4, 7 righe mirate su 7. Registrato in `tutti.mjs` con la controprova.
Iniezione di `genesi-input-relativo` riancorata (citava la riga cambiata): 977 su 977.

**Giro di conferma wt78 su `ac259ce5`: 75 su 76** — l'unico caduto era un'ACCUSA FALSA del banco
`genesi-pannello-3d-limiti`: a macchina carica «Qualità ridotta a Base per fluidità» copriva la frase del
rifiuto (scena e campo giusti). Il banco ora registra tutte le frasi (`window.__toasts`); provato nei due
versi facendo arrivare apposta una frase estranea: vecchio 6 KO su 9, nuovo 9 su 9; controprova 3/3, 2/2.

## Verifiche
- copia pulita: sintassi-pagine 34/0, run-kpi 3302/0, run-stile 330/0, classi-orfane 2/0, censimento pagina invariato (162);
- vicini sul vero: foro-per-foro 214/0, input-relativo 8/0, undo-limite 6/0, strati 7/0, documenti-che-escono 101/0,
  guida-allineamento 8/0, drag-annulla 7/0, pannello-3d-limiti 9/0;
- numeri-nei-documenti 43/0 (518 banchi), iniezioni-fresche 977/977, giro node 47 comandi a posto (4591).

## Numeri
3.804 prove senza rete (invariato) · giro 4591 · 518 esecuzioni nel browser da 238 file.

## Prossimo passo atomico
1. Giro di conferma `wt79` sul commit di questa unità (78 banchi): leggerne l'esito.
2. **MISURARE (non ancora fatto): il regolatore della qualità parla fuori dal 3D?** `fpsTick(dt)` è chiamato
   in fondo a `loop()` SENZA la condizione `scr-sim`: quindi a macchina lenta «Qualità ridotta a … per
   fluidità» e il `rebuild()` della scena possono arrivare sul progetto 2D o sulla Home, e la frase può
   coprire quella di un rifiuto. Misura: aprire il progetto 2D con la CPU rallentata (CDP
   `Emulation.setCPUThrottlingRate`, come fa `genesi-qualita-non-ferma.mjs`), registrare le frasi per 10 s.
   Se esce: contare gli fps solo quando il 3D è a schermo; banco con controprova (porta 9014).
3. Poi il resto del censimento dei lettori deboli: `#modal-campo` di «Obiettivo x50» e «Confronta»
   (`const xt=+String(v).replace(',','.')`, due punti) e `_measUpdate`.
4. Poi «Signature-hole» (`#sigModal`) e B3.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
