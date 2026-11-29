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
  let state, winner, ties = 0, matches = 0, fightStart;
  const rounds = [];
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
      for (let frame = 0; winner === undefined && frame < 100000; frame++) {
        const phase = G.phase;
        if (phase === 'fight' && !G.cine && !G.hitstop &&
            (!G.slow || (G.frame + 1) % 5 < 2)) leftAI.update();
        WX.advanceCinematic(1/60); step();
        if (phase === 'intro' && G.phase === 'fight') fightStart = G.frame;
        if (phase === 'fight' && G.phase === 'ko') rounds.push((G.frame - fightStart) / (60 * WX.GAME_SPEED));
      }
      if (winner === undefined) throw Error('Match did not end: ' + G.sel);
      if (winner === -1) ties++;
      else wins[G.sel[winner]]++;
      matches++;
    }
  }
  rounds.sort((a,b) => a - b);
  const middle = Math.floor(rounds.length / 2);
  const median = (rounds[middle] + rounds[Math.floor((rounds.length - 1) / 2)]) / 2;
  ({ matches, ties, median, rounds: rounds.length, ranking: CHARS.map((d, i) => ({ id: d.id, name: d.name, wins: wins[i] }))
    .sort((a, b) => b.wins - a.wins) });
`, context);
console.table(report.ranking);
const highest = report.ranking[0].wins;
const lowest = report.ranking.at(-1).wins;
console.log({ seed: context.seed, matches: report.matches, rounds: report.rounds, medianSeconds: report.median, ties: report.ties, highest, lowest,
  ratio: highest / lowest });
