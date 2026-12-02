// Misura in scratchpad: quanto sposta la legge di sito togliere le letture sotto la soglia di attivazione.
// Legge vera arbitraria (non dati di nessuno): K=1100, beta=1,6, scarto ln 0,45; carica 60 kg/ritardo;
// distanze 40-900 m log-uniformi; soglia 0,9 mm/s. 2000 ripetizioni per n = 12, 20, 40.
const { sitoFit } = await import("/home/user/Mining-Tech-Platform/apps/genesi/genesi-data.js");
let seme = 12345; const rnd = () => ((seme = (seme * 1103515245 + 12345) >>> 0) / 4294967296);
const gauss = () => { let u = 0, v = 0; while (u === 0) u = rnd(); v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const K = 1100, B = 1.6, SIG = 0.45, W = 60, SOGLIA = 0.9, Z = 1.645;
const vero95 = (sd) => K * Math.exp(Z * SIG) * Math.pow(sd, -B);
for (const n of [12, 20, 40]) for (const dmax of [400, 900]) {
  const r = { tutti: [], tolti: [], frac: [] };
  for (let rip = 0; rip < 2000; rip++) {
    const P = [];
    for (let i = 0; i < n; i++) { const d = Math.exp(Math.log(40) + rnd() * (Math.log(dmax) - Math.log(40))); const sd = d / Math.sqrt(W);
      P.push({ d, w: W, ppv: K * Math.pow(sd, -B) * Math.exp(SIG * gauss()) }); }
    const sotto = P.filter((p) => p.ppv < SOGLIA).length;
    const a = sitoFit(P), b = sitoFit(P.filter((p) => p.ppv >= SOGLIA));
    if (a.errore || b.errore) continue;
    const at = (f, sd) => Math.exp(f.lnK + Z * f.s) * Math.pow(sd, f.pend);
    for (const [k, f] of [["tutti", a], ["tolti", b]]) r[k].push([at(f, 300 / Math.sqrt(W)) / vero95(300 / Math.sqrt(W)), at(f, 600 / Math.sqrt(W)) / vero95(600 / Math.sqrt(W)), -f.pend]);
    r.frac.push(sotto / n);
  }
  const med = (v) => { const s = [...v].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
  const col = (k, j) => med(r[k].map((x) => x[j])).toFixed(2);
  console.log(`n=${n} dist 40-${dmax} m · sotto soglia mediana ${(med(r.frac) * 100).toFixed(0)}% · linea 95% / vera a 300 m: tutti ${col("tutti", 0)} tolti ${col("tolti", 0)} · a 600 m: tutti ${col("tutti", 1)} tolti ${col("tolti", 1)} · beta: tutti ${col("tutti", 2)} tolti ${col("tolti", 2)}`);
}
