// Run from any directory with Node. One complete match per unordered pair.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const context = vm.createContext({});
context.window = context;
for (const name of ['core.js', 'chars.js']) {
  const file = path.join(__dirname, '..', 'js', name);
  vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
}
context.seed = Number(process.argv[2] ?? 42) >>> 0;
const report = vm.runInContext(`
  const { CHARS, AI, G, EV, startMatch, step } = WX;
  const wins = CHARS.map(() => 0);
  let state, winner, ties = 0, matches = 0;
  Math.random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  let leftAI;
  G.diff = 1;
  EV.on('roundStart', () => { leftAI = new AI(G.F[0], G.diff); });
  EV.on('matchEnd', ({ w }) => { winner = w; });
  for (let i = 0; i < CHARS.length; i++) {
    for (let j = i + 1; j < CHARS.length; j++) {
      state = (seed ^ ((i + 1) * 65537 + j)) >>> 0;
      G.sel = (i + j) % 2 ? [i, j] : [j, i];
      G.frame = G.hitstop = G.flash = G.shake = 0;
      winner = undefined;
      startMatch();
      for (let frame = 0; winner === undefined && frame < 60000; frame++) {
        if (G.phase === 'fight' && !G.cine && !G.hitstop &&
            (!G.slow || (G.frame + 1) % 3 === 0)) leftAI.update();
        step();
      }
      if (winner === undefined) throw Error('Match did not end: ' + G.sel);
      if (winner === -1) ties++;
      else wins[G.sel[winner]]++;
      matches++;
    }
  }
  ({ matches, ties, ranking: CHARS.map((d, i) => ({ id: d.id, name: d.name, wins: wins[i] }))
    .sort((a, b) => b.wins - a.wins) });
`, context);
console.table(report.ranking);
const highest = report.ranking[0].wins;
const lowest = report.ranking.at(-1).wins;
console.log({ seed: context.seed, matches: report.matches, ties: report.ties, highest, lowest,
  ratio: highest / lowest });
