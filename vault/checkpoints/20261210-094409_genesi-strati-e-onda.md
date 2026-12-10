# Checkpoint — genesi, strati della pianta e onda della Signature-hole

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
ed4620b5

## Completato
- Strati della pianta (relief, energia, innesco, MIC) a 390 e 1366: nessuna scritta della tela copre un foro (sonda che
  intercetta `fillText`); scatti guardati. Censimento dei campi letti con `||`: tutti difesi a monte.
- Signature-hole: l'onda composita riempie il riquadro (`preserveAspectRatio="none"` + `vector-effect`); prova in
  run-kpi. Banchi vicini 0 KO, giro node 47/47.

## Prossimo passo atomico
Nella Signature-hole la riga «Confronto stima Devine 29,3 mm/s» sta sopra un limite di 15,0 senza nessun segno, mentre
il composito (3,72) è verde: leggere `sigRender` (genesi.html, accanto a `_sigSpark`) per capire che cosa dice
quel confronto e se un numero oltre il limite senza segno è un difetto o una scelta; se tocca un verdetto di
sicurezza (quale previsione conta) va in docs/DECISIONI_WEEKEND.md, non si cambia.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90, 91. `/ca-contro.log` resta da togliere a mano.
