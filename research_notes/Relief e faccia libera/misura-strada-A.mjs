// Decisione 75, strada A misurata in scratchpad: quanti fori cambiano colore sulle sequenze vere di Genesi?
// La variante NON entra nel modulo: serve solo a verificare la frase «le volate disegnate bene restano verdi».
const g = await import("/home/user/Mining-Tech-Platform/apps/genesi/genesi-data.js");
const S = 3.5, B = 3.0;
function maglia(perRow, file, sfalsata) {
  const H = [];
  for (let r = 0; r < file; r++) for (let i = 0; i < perRow; i++)
    H.push({ id: `${r}-${i}`, mx: i * S + (sfalsata && r % 2 ? S / 2 : 0), my: (r + 1) * B });
  return H;
}
// la stessa ricerca del modulo, con UN filtro in più: solo i vicini davanti o sulla stessa fila (verso la faccia libera)
function reliefVersoFaccia(H, dtMin) {
  const dMax = 1.5 * Math.max(S, B, g.spaziaturaTipica(H, Math.max(S, B)));
  const soglia = Math.max(1, dtMin);
  return H.map((h) => {
    let best = null;
    for (const k of H) {
      if (k === h) continue;
      if (k.my > h.my + 0.25 * B) continue;               // dietro: non è la roccia che deve spostarsi prima
      const dt = h.tDet - k.tDet; if (dt < soglia) continue;
      const d = Math.hypot(k.mx - h.mx, k.my - h.my); if (d < 0.05 || d > dMax) continue;
      const r = dt / d; if (!best || r < best) best = r;
    }
    return best === null ? null : +best.toFixed(2);
  });
}
// il foro davanti (fila subito davanti, entro 0,6 S di lato) spara DOPO di lui?
function senzaFacciaLibera(H) {
  return H.map((h) => H.some((k) => k.my < h.my - 0.5 * B && k.my > h.my - 1.5 * B && Math.abs(k.mx - h.mx) < 0.6 * S && k.tDet > h.tDet));
}
let tot = 0, cambiati = 0, senza = 0;
for (const [perRow, file, sfal] of [[8, 2, false], [8, 3, false], [8, 2, true], [12, 3, true]])
  for (const seq of ["diagonale", "vcut", "box", "riga"])
    for (const [tH, tR] of [[42, 100], [25, 67], [17, 42]]) {
      const H = maglia(perRow, file, sfal);
      g.sequenzaSuMaglia(H, tH, tR, S, "dx", seq);
      g.reliefSuMaglia(H, S, B, 1);
      const nuovo = reliefVersoFaccia(H, 1), sf = senzaFacciaLibera(H);
      const cls = (r, ff) => g.classeRelief(r, 5, 15, ff);
      let c = 0, s = 0;
      H.forEach((h, i) => { if (cls(h.relief, h.relFuoriFascia) !== cls(nuovo[i], false)) c++; if (sf[i]) s++; });
      tot += H.length; cambiati += c; senza += s;
      if (c || s) console.log(`${perRow}×${file}${sfal ? " sfalsata" : ""} · ${seq} · ${tH}/${tR} ms: ${c} fori cambiano classe, ${s} sparano prima del foro davanti`);
    }
console.log(`\nTOTALE: ${tot} fori guardati, ${cambiati} cambiano classe del relief, ${senza} senza faccia libera`);
