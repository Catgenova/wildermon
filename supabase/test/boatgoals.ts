/**
 * The journal's boat goals tick on building the boat, launched or not.
 *
 * Reported: "build a sailing boat didnt complete", with a sailing boat built and carried in the pack. "Build a boat"
 * and "Build a sailing boat" asked only for one standing on the water; they now ask whether you made one (the island's
 * `made:` count, `journal_made`) or have one of yours standing:
 *
 *   * nothing built: neither; a rowing boat made: "Build a boat" and not the sailing one; a sailing boat or a caravel
 *     made: both;
 *   * one of yours standing with nothing made: both; somebody else's standing: neither.
 *
 *   npx esbuild supabase/test/boatgoals.ts --bundle --platform=node --format=esm \
 *     --outfile=node_modules/.cache/boatgoals.mjs && node node_modules/.cache/boatgoals.mjs
 */
import { Game } from '../../src/game/game';
import { ALL_GOALS } from '../../src/game/journal';
import { check, finish } from './harness';

const goal = (id: string) => ALL_GOALS.find((x) => x.id === id)!;
const both = (g: Game): string => `boat ${goal('boat').met(g)}, sail ${goal('sail').met(g)}`;
const fresh = (made: Record<string, number> = {}): Game => {
  const g = Game.create(3641, 64);
  for (const f of [...g.furniture.values()]) g.removeFurniture(f.id);
  Object.assign(g.tally, made);
  return g;
};

check('nothing built: neither goal', both(fresh()) === 'boat false, sail false', both(fresh()));
check('a rowing boat made: Build a boat, not Build a sailing boat', both(fresh({ 'made:rowing_boat': 1 })) === 'boat true, sail false', both(fresh({ 'made:rowing_boat': 1 })));
check('a sailing boat made and carried: both', both(fresh({ 'made:sailing_boat': 1 })) === 'boat true, sail true', both(fresh({ 'made:sailing_boat': 1 })));
check('a caravel made: both', both(fresh({ 'made:caravel': 1 })) === 'boat true, sail true', both(fresh({ 'made:caravel': 1 })));
{
  const g = fresh();
  g.addFurniture('sailing_boat', g.spawn.x + 4, g.spawn.y, 0, 0, 40);
  check('a sailing boat of yours standing, nothing made: both', both(g) === 'boat true, sail true', both(g));
  for (const f of g.furniture.values()) f.mine = false;
  check('somebody else\'s standing: neither', both(g) === 'boat false, sail false', both(g));
}

finish('the boat goals tick on building the boat');
