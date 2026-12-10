# Checkpoint — 2026-12-10T16:31:53Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
3e28b455 — Genesi: nel confronto A/B una PPV oltre il limite dice «SUPERA» e non va in verde

## Completato
Confronto A/B (5 vs 200 kg, scatto a 390 px): la PPV oltre il limite era scritta in bianco e l'altra colonna verde.
Ora `_cmpSupera` scrive «· SUPERA» (con `esitoPpv`) e `_cmpVerdeSotto` non dà il verde oltre il limite; il CSV
(`csvConfrontoAB`, modulo) ha la riga «Esito PPV». Decisione 93 ampliata col caso del confronto. Banco nuovo
`genesi-confronto-ppv.mjs` (porta 9873, 5 prove, controprova), registrato (612 passate, 283 file); riancorata
un'iniezione di `genesi-foglio-in-cava`.

## Verifiche
giro-node 47/47, asserzioni 4735; run-kpi 3379; vicini a zero KO (confronto-impostazione, unita-schermo,
maglia-assente, finestre-piede, locale, foglio-in-cava).

## Prossimo passo atomico
Stessa domanda («un verdetto di sicurezza dipinto tranquillo?») sulle altre righe del confronto A/B: la gittata
(flyrock) contro la distanza dei recettori e l'airblast non sono nel confronto — verificare che cosa la scheda
dice per loro e se il confronto deve almeno non dare il verde quando la scheda li segna rossi. Prima di cambiare,
misurare con due scatti (uno a 200 kg) che cosa dice la scheda e che cosa il confronto.

## Blocchi
Nessuno. Decisioni 33, 34, 66, 76, 77, 78, 89, 90, 91, 92, 93 intoccate. `/ca-contro.log` alla radice del disco va tolto a mano.
