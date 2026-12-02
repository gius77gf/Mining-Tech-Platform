# Checkpoint — 20261202-130848 (UTC, da date -u)

## Tipo
correzione di un checkpoint (nessun lavoro nuovo)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
283609d6

## Che cosa corregge
Il checkpoint `*_genesi-banco-unita-a-capo.md` è stato scritto con un heredoc NON quotato: la parola `sec` fra apici
inversi è stata eseguita come comando ed è sparita dal testo. La frase giusta è: «controprova: `sec` senza
`_legaUnita` → 6 coppie a capo, «✔ CONTROPROVA OK», uscita 0». Tutto il resto di quel checkpoint, compreso il
«Prossimo passo atomico» (ricerca sulle parole del fochino e confronto con le etichette di scheda e foglio), vale.
È la regola di CLAUDE.md sui messaggi di commit (`-F`, mai testo interpretato dalla shell) applicata ai checkpoint:
d'ora in poi heredoc quotato e i valori inseriti dopo.
