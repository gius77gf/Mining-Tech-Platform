# Checkpoint — 2026-12-16T17:57:32Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
60a224ee

## Completato
Genesi, import del piano XML: `fraseCampiXmlIlleggibili` (genesi-data.js) + blocco nella pagina prima del toast,
che spinge le frasi in `_strettiXml` (nessuna riga esistente toccata). Banco genesi-xml-campi-illeggibili (porta
9565) registrato con controprova. run-kpi 3476: prova del modulo + guardia pagina; righello degli import della
pagina (`_usoRe`, in testa a run-kpi) ora riconosce lo spread, con autoprova sulla stessa espressione.
Contatori: prove 3.989, asserzioni 4.884, esecuzioni 698, file di banco 320, condivise 551/551, genesi-data 368/368.

## Stato
giro-genesi-29 in corso su 055e86e5 (pid 17990): leggerlo SOLO con leggi-giro.mjs quando finisce. I tre banchi
nuovi di oggi (fronte-obj-utm, xml-campi-illeggibili) entrano nel giro successivo.

## Prossimo passo atomico
Leggere giro-genesi-29 con leggi-giro.mjs appena finisce (ps -p 17990). Poi lanciare giro-genesi-30 su HEAD con
`--solo=genesi-` per avere i banchi nuovi misurati sul committato. Nel frattempo: seconda passata sulla volata JSON
— i campi «geometria» sono dichiarati se illeggibili; e quelli dell'innesco (ritardo, ritardo fila) nel JSON?
