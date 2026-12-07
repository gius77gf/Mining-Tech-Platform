# Checkpoint — 2026-12-07T03:57:08Z

## Tipo
unit-complete (controllo senza difetti)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
46d7cf28

## Completato
- Signature-hole con un'onda da 10.000 campioni (5 s a 0,5 ms) su 24 fori, a 320 px: entra in 93 ms, la finestra
  dice «Onda composita prevista: i 24 fori sommati coi loro ritardi · 5.568 ms», nessun errore. «Esporta composito»
  scarica `genesi_composito_onda_lunga_24fori_42ms.csv`: 11.136 righe da 2 colonne lette dal modulo csv di Python,
  passo 0,5 ms, massimo 4,8885 = il PPV composito mostrato. «×1,00» spiegato rileggendo `sommaRitardata` (somma
  semplice, corretta): con quell'onda il picco cade prima del secondo foro e i contributi dopo si annullano in parte.

## Prossimo passo atomico
Controllare le risposte del fondatore. Se nessuna: rifare la CI in casa solo dopo commit di prodotto; altrimenti
ricerca di supporto alla **decisione 38** (sottoperforazione illeggibile contata zero dalla carica automatica: che cosa
fanno i programmi concorrenti quando manca la sottoperforazione), solo mondo, verificando la fonte primaria.

## Blocchi
Nessuno. Decisioni aperte: 33, 38, 65, 66, 80–89, 34 (LAZ).
