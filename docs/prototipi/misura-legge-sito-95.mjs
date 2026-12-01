/* Misura per la decisione 53 (01/12): quante volate nuove superano la riga «95%» della legge di sito, con la formula di oggi
   (K95 = media + 1,645 × scarto) e con quella della statistica (t di Student, e t con la leva del punto). Dati sintetici
   (K 800, pendenza 1,5, scarto 0,45 in scala log), 4000 prove per numero di referti. Lancio: node docs/prototipi/misura-legge-sito-95.mjs */
import { sitoFit } from "../../apps/genesi/genesi-data.js";
const T = {1:6.314,2:2.920,3:2.353,4:2.132,5:2.015,6:1.943,8:1.860,10:1.812,13:1.771,18:1.734,28:1.701,48:1.677};
let seme=12345; const r=()=>{ seme=(seme*1103515245+12345)%2147483648; return seme/2147483648; };
const g=()=>Math.sqrt(-2*Math.log(Math.max(1e-9,r())))*Math.cos(2*Math.PI*r());
const nuovo=()=>{ const d=100+r()*500, w=20+r()*80; return {d,w,sd:d/Math.sqrt(w)}; };
for (const n of [3,4,5,6,8,10,15,20,30,50]) {
  let prove=0, oltreOggi=0, oltreT=0, oltrePiena=0, scartate=0;
  for (let k=0;k<4000;k++){
    const P=[]; for(let i=0;i<n;i++){ const p=nuovo(); P.push({d:p.d,w:p.w,ppv:800*p.sd**-1.5*Math.exp(0.45*g())}); }
    const f=sitoFit(P); if(f.errore){ scartate++; continue; } prove++;
    const x=P.map(p=>Math.log(p.d/Math.sqrt(p.w))), mx=x.reduce((a,b)=>a+b)/n, sxx=x.reduce((a,b)=>a+(b-mx)**2,0);
    const q=nuovo(), x0=Math.log(q.sd), vero=800*q.sd**-1.5*Math.exp(0.45*g()), ln=Math.log(vero);
    const media=f.lnK+f.pend*x0, t=T[n-2]||1.645, lev=Math.sqrt(1+1/n+(x0-mx)**2/sxx);
    if(ln>media+1.645*f.s) oltreOggi++; if(ln>media+t*f.s) oltreT++; if(ln>media+t*f.s*lev) oltrePiena++;
  }
  const pc=v=>(100*v/prove).toFixed(1)+'%';
  console.log(`n=${String(n).padStart(2)}: oltre la riga «95%» di oggi ${pc(oltreOggi)} · con t ${pc(oltreT)} · con t e leva ${pc(oltrePiena)}  (atteso 5%; ${scartate} leggi rifiutate su 4000)`);
}
