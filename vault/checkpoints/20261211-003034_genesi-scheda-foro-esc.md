# Checkpoint — Genesi: Esc abbandona anche nella scheda del foro

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base 3100c0dd)

## Che cosa è stato fatto
Misurato premendo sulla scheda del foro sopra la tela (16 fori, 1280 px): i campi x, spalla, ritardo, carica,
profondità, inclinazione (e borraggio e diametro quando il valore è ammesso) tenevano il valore scritto dopo Esc, e
uscendo lo applicavano — «7» nella x spostava il foro a 7 m, con un passo da annullare in più.
- Pagina: `_escRimette(e)` — Esc su un campo di testo che porta il suo `value` scritto e che è cambiato lo rimette
  a `defaultValue`, tiene il fuoco e sceglie il testo. La usano `#ft-corpo` (che prima aveva l'ascoltatore suo) e
  `#d2-insp` (la scheda del foro e quella della selezione). Rimisurato: 8 campi su 8 tornano, nessun passo nasce.
- Banco `genesi-tabella-tasti`: due righe sulla scheda (la x e la carica, scelto il foro dalla sua riga della
  tabella), 8 prove; l'iniezione ora spegne `_escRimette` e cadono le quattro righe mirate. iniezioni-fresche ok.
- Vicini a 0 KO: scheda-foro-numeri, selezione-multipla, finestre-esc, scheda-al-foro, foro-per-foro, indietro.

## Stato roadmap
Riga nella voce del 10/12 e nel piano (punto 8). Decisioni intatte.

## Prossimo passo atomico
Seconde passate su Genesi: gli altri campi di testo della pagina che si confermano col `change` — il pannello dei
parametri del Progetto 2D (spalla, interasse, carica…) e quelli del 3D. Misurare premendo se Esc dopo aver scritto
lascia il valore e uscendo lo applica; se sì, la stessa funzione `_escRimette` sui loro contenitori, e una riga al
banco. Attenzione: quei campi possono essere riempiti da programma (`gsv`), quindi `hasAttribute('value')` potrebbe
mancare — misurare prima `defaultValue` di tre campi.

## Blocchi
Nessuno. Alla prossima accensione della routine (00:45 UTC): canarino prima di tutto.
