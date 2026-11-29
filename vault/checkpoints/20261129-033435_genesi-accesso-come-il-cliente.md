# Checkpoint — 20261129-033435 (UTC)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
a3c546a6 (questo checkpoint entra col commit dell'unità: l'hash è quello in cima a `git log`)

## Completato
**Genesi — la schermata d'accesso, misurata come la vede il cliente.**
- ⛔ Il righello: su `127.0.0.1`/`localhost` Genesi salta `#screen-login`
  (ramo `dev` in fondo a `genesi.html`), quindi nessun banco l'aveva mai
  aperta. Si apre da `127.0.0.2`: stesso computer, indirizzo non «di
  sviluppo». Vale per OGNI banco che voglia vedere quello che vede il cliente
  all'avvio.
- Misurato col tocco: «Accedi» si preme a tutte le misure. In orizzontale la
  scheda era tagliata in alto (568×320: −61 px) → `#screen-login` ora scorre
  e `.lg-wrap` si centra con `margin:auto`.
- `genesi-primo-avvio` passa dall'accesso: 16 → 25 asserzioni a sei misure
  (controprova 5/5 iniezioni, 4/4 righe mirate; tre giri sani di fila).
- **Decisione 40** scritta in `docs/DECISIONI_WEEKEND.md`: l'accesso fa
  entrare chiunque e «Password dimenticata?» non fa niente. NON toccato.
- Giro `node`: 47 comandi, 4585 asserzioni. Numeri invariati (506
  esecuzioni del browser da 232 file; prove senza rete 3.804).

## Stato roadmap
Voce chiusa aggiunta. Aperte e ferme al fondatore: decisioni 28, 33–40;
«Numero fori» nel pannello 3D; piano CSV Genesi→Campo e riga «Terra» dei
ponti (servono `shared/`, fuori mandato).

## Prossimo passo atomico
1. Leggere `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/wt75-esito.txt` (72 banchi su a3c546a6) e lanciare la
   spazzata sul commit di questa unità (`wt76`).
2. LA BARRA IN BASSO SOPRA I COMANDI: per ogni schermata (Home, 2D, 3D) a
   320×568 e 360×600, scorrere fino in fondo e TOCCARE davvero l'ultimo
   comando: finisce sotto `#bottomnav` (z-index 70)? (Home ha
   `padding-bottom:124px`: verificare 2D e 3D, pannelli compresi.)
3. E la schermata d'avvio `#splash`: quanto dura con la rete lenta, e
   blocca i tocchi? (misurare, non dedurre).
4. Poi B3: `node apps/deepwork-id/tests/genesi-estraibili.mjs --dimmi`.

## Blocchi
Nessuno tecnico.
