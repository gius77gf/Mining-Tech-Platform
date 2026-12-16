# Checkpoint — Genesi: soglia del banco del lettore della nuvola grande

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- `genesi-visore-lettore.mjs`: soglia del blocco più lungo da 1/3 a 60% della lettura in node, con la misura
  scritta accanto (sano 0,19–0,34, difetto 1,36 e ≥1 per costruzione). Era l'unico KO del giro 31 fino a quel
  punto (468 contro 463). Prodotto non toccato. 9/9, controprova cade. giro-node 47/47.

## Prossimo passo atomico
Quando il pid 3267 (giro-genesi-31) muore: `leggi-giro.mjs` sul suo registro. Poi giro-genesi-32 `--solo=genesi-`
su HEAD.
