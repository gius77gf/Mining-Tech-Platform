/* I CASI con cui il visore di Genesi scrive il SUO ritaglio .xyz (`testoRitaglio`, in apps/genesi/pointcloud.js), per
   farlo leggere a programmi di altri. Qui ci sono solo gli INGRESSI; li usano `scrivi.mjs` (che ne fa i file) e la prova
   in `run-pointcloud.mjs` (che da questi stessi ingressi ricava che cosa un altro programma deve aver letto).
   NON VA IN npm test: sono i dati di una prova. */
const griglia = (n, f) => { const pos = [], col = []; for (let i = 0; i < n; i++) { const p = f(i); pos.push(p[0], p[1], p[2]); col.push(p[3], p[4], p[5]); } return { pos, col }; };
const a = griglia(20, (i) => [(i % 5) * 2.25, Math.floor(i / 5) * 1.75, 3 + (i % 7) * 0.125, (i * 13 % 256) / 255, (i * 29 % 256) / 255, (i * 47 % 256) / 255]);
export const CASI = {
  /* un ritaglio da drone: coordinate UTM (riportate dall'origine del visore), col colore del file */
  colore_utm: { pos: a.pos, col: a.col, opz: { offset: { x: 512345.125, y: 5043210.5, z: 300 } } },
  /* la stessa nuvola senza colore: solo X Y Z */
  senza_colore_utm: { pos: a.pos, col: null, opz: { offset: { x: 512345.125, y: 5043210.5, z: 300 } } },
  /* i vertici di una superficie, coordinate piccole, ripetuti (devono uscire una volta sola) */
  superficie: { pos: [0, 0, 0, 1, 0, 0.5, 0, 0, 0, 1, 1, 1, 1, 0, 0.5], col: null, opz: { superficie: true } },
};
