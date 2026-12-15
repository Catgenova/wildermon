/**
 * "Brew ale, cider, mead and wine" ticks on wine of cherries or of grapes.
 *
 * Reported: the goal did not tick when wine was made. Wine brewed of grapes is counted as `brew:grape_wine` and the
 * goal asked only for `brew:wine`, wine of cherries. Either counts now: ale, cider, mead and either wine tick it; three
 * of them do not.
 *
 *   npx esbuild supabase/test/brewgoal.ts --bundle --platform=node --format=esm \
 *     --outfile=node_modules/.cache/brewgoal.mjs && node node_modules/.cache/brewgoal.mjs
 */
import { Game } from '../../src/game/game';
import { ALL_GOALS } from '../../src/game/journal';
import { check, finish } from './harness';

const goal = ALL_GOALS.find((x) => x.id === 'fourbrews')!;
const met = (brews: string[]): boolean => {
  const g = Game.create(3642, 64);
  for (const b of brews) g.tally[`brew:${b}`] = 1;
  return goal.met(g);
};
check('ale, cider, mead and wine of cherries: met', met(['ale', 'cider', 'mead', 'wine']));
check('ale, cider, mead and wine of grapes: met', met(['ale', 'cider', 'mead', 'grape_wine']));
check('ale, cider and mead: not', !met(['ale', 'cider', 'mead']));
check('ale, cider and both wines: not', !met(['ale', 'cider', 'wine', 'grape_wine']));
finish('the four brews goal ticks on either wine');
