/**
 * A goal of several parts says each part done in the chat: "Journal: harvest every crop: 2 of 9."
 *
 * Asked for: a line when part of a goal is done, not only when the whole is. What is done when the journal is first
 * read is not news, and neither is anything that lands in the settling seconds after (a skill sheet, a creature list);
 * a part counted again, or a count that falls and rises back, says nothing; the whole goal still has its own line.
 *
 *   npx esbuild supabase/test/goalparts.ts --bundle --platform=node --format=esm \
 *     --outfile=node_modules/.cache/goalparts.mjs && node node_modules/.cache/goalparts.mjs
 */
import { Game } from '../../src/game/game';
import { ALL_GOALS } from '../../src/game/journal';
import { check, finish } from './harness';

const g = Game.create(3642, 64);
const goal = ALL_GOALS.find((x) => x.id === 'fourbrews')!;
const lines = (): string[] => g.log.map((e) => e.text).filter((t) => t.startsWith('Journal: brew'));
const look = (at: number): void => {
  g.time = at;
  (g as unknown as { checkJournal(): void }).checkJournal();
};

check('the brews goal has four parts', goal.parts?.(g)[1] === 4, String(goal.parts?.(g)));

g.tally['brew:ale'] = 1;
look(0);
check('a part done when the journal is first read: no line', lines().length === 0, lines().join(' | '));
g.tally['brew:cider'] = 1;
look(5);
check('a part done while the journal settles: no line', lines().length === 0, lines().join(' | '));

g.tally['brew:mead'] = 1;
look(30);
check('a part done after: one line', lines().length === 1, lines().join(' | '));
check('it says how many of how many', lines()[0] === `Journal: ${goal.text.toLowerCase()}: 3 of 4.`, lines()[0]);

g.tally['brew:mead'] = 2;
look(40);
check('the same part again: no line', lines().length === 1, lines().join(' | '));

g.tally['brew:grape_wine'] = 1;
look(50);
check('the last part: the goal ticks', g.ticked.has('fourbrews'));
check('and says it once, as the goal', lines().length === 2 && !lines()[1].includes('4 of 4'), lines().join(' | '));

// A count that can fall: the most seen is what is told, not every rise back to it.
const five = ALL_GOALS.find((x) => x.id === 'fivetrades')!;
const fiveLines = (): string[] => g.log.map((e) => e.text).filter((t) => t.startsWith('Journal: reach 30 in five'));
check('five skills at 30 has five parts', five.parts?.(g)[1] === 5, String(five.parts?.(g)));
const skills = ['mining', 'carpentry', 'farming'];
for (const s of skills) g.skills.values.set(s, 30);
look(60);
check('a rise in a falling count: one line', fiveLines().length === 1 && fiveLines()[0].endsWith('3 of 5.'), fiveLines().join(' | '));
g.skills.values.set('farming', 10);
look(70);
g.skills.values.set('farming', 30);
look(80);
check('falling and rising back to it: no line', fiveLines().length === 1, fiveLines().join(' | '));

// Every goal with parts reads them on a fresh game without throwing, and none says more done than there are.
const bad = ALL_GOALS.filter((x) => {
  if (!x.parts) return false;
  try {
    const [n, of] = x.parts(Game.create(3642, 64));
    return !(n >= 0 && n <= of && of > 0);
  } catch {
    return true;
  }
});
check('every goal with parts reads them', bad.length === 0, bad.map((x) => x.id).join(', '));

finish('goal parts are told in the chat');
