# Checkpoint — Genesi: quanto sbaglia il volume da un file a sei cifre (decisione 116)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 5f014a35

## Completato
- Decisione **116** in `docs/DECISIONI_WEEKEND.md` (a/b/c, consigliata c: «non calcolabile da questo file»), con la misura.
  Nella **107** il terzo caso (la frase del «Fronte 3D» col passo, 391 caratteri, 4,2 s a 390 px).
- La misura (da rifare così, dalla radice del repository):

      node -e 'import("./apps/genesi/pointcloud.js").then(pc=>{const fine=[],g6=[];let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
      for(let i=0;i<40000;i++){const x=r()*60-30,y=r()*60-30,d=Math.hypot(x,y),z=Math.max(0,12-d*0.5)+r()*0.05;
      fine.push(`${(500000+x).toFixed(3)} ${(4500000+y).toFixed(3)} ${(300+z).toFixed(3)}`);
      g6.push(`${+(500000+x).toPrecision(6)} ${+(4500000+y).toPrecision(6)} ${+(300+z).toPrecision(6)}`);}
      const a=pc.parseXYZ(fine.join("\n")),b=pc.parseXYZ(g6.join("\n"));
      for(const c of [0.5,1,2,5,10]) console.log(c,Math.round(pc.volumeCumulo(a.pos,c).volume),Math.round(pc.volumeCumulo(b.pos,c).volume));})'

  Esito: 0,5 → 6.927 / 261; 1 → 7.750 / 1.043; 2 → 8.371 / 2.168; 5 → 10.390 / 6.025; 10 → 14.468 / 14.130 (cono vero
  ~7.238 m³).
- Limite misurato: qui il generatore stampa INTERI arrotondati («4499980»), e `passoDelNumero` dà 1 m invece di 10 — le
  cifre non dicono che l'ultima è un arrotondamento. Open3D e CloudCompare scrivono la notazione esponenziale
  («4.49998e+06») e lì il passo si vede. Scritto, non corretto: indovinare «gli zeri finali sono arrotondamenti» darebbe
  falsi allarmi su ogni coordinata tonda.
- Giro 52 in corso.

## Prossimo passo atomico
A giro 52 finito: leggerlo; applicare `scratchpad/dopo-giro/banco.cjs` a `genesi-visore-precisione`, sana e
controprova, commit.

## Blocchi
Decisione 116 (nuova) e le altre: 36, 44, 67, 88, 105, 107–116 attendono il fondatore.
