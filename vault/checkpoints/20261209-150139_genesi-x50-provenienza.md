# Checkpoint — 2026-12-09T15:01:39Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
00c43445 — genesi: l'x50 misurato sul cumulo entra nella riconciliazione con un bottone

## Cosa è stato completato
- Riconciliazione: riga «x50 misurato sul cumulo: N cm (provenienza)» + bottone «Usalo come x50 reale» quando
  `_measDist` c'è; `rec.real.x50Da = {n, foto}` salvato solo se il campo è ancora il testo entrato dal bottone.
- `descriviX50Da` nel modulo (storico a schermo + CSV colonna in fondo `x50_reale_da`); `_fotoInviate` dice se il
  contenuto di `#meas-in` è ancora quello scritto dalla foto.
- Censimento intestazioni in shared/dw-shell.js aggiornato.
- Banco genesi-misura-foto 26/26, controprova 18 KO; i due difetti nuovi provati anche uno alla volta.

## Verifiche
giro-node 47/0 (4692 asserzioni; 3.860 prove) · numeri nei documenti verdi.

## Prossimo passo atomico
`node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-` sulla copia di 00c43445 (tutti i banchi di Genesi con
le controprove: la riconciliazione e il CSV sono toccati da altri banchi, es. genesi-frasi-limite) e leggere l'USCITA.
Lanciarlo in background con un'attesa sul PID e intanto: scegliere il prossimo cantiere (overlay 3D del rilievo
as-drilled accanto al simulato, dichiarato «non fatto» in docs/GENESI_ROADMAP_COMPETITOR.md).

## Blocchi
Nessuno.
