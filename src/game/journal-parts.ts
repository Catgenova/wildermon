import type { Game } from './game';

/**
 * The goals that are several things done, each counted once: every crop, every
 * region, four brews. `parts` says how many of them are done and of how many,
 * so the chat can say so as each one is (`Game.checkJournal`) and the Goals
 * page can show it.
 */

/** How many parts are done, of how many. `done` is never more than `of`. */
export type Parts = (g: Game) => readonly [done: number, of: number];

/** A goal's test and its parts, to spread into the goal. */
export interface Parted {
  met: (g: Game) => boolean;
  parts: Parts;
}

/**
 * Done when `count` reaches `of`. `of` may be read late, for a number that
 * comes from a table not yet loaded when the journal is.
 */
export function upTo(of: number | (() => number), count: (g: Game) => number): Parted {
  const whole = typeof of === 'number' ? () => of : of;
  return {
    met: (g) => count(g) >= whole(),
    parts: (g) => {
      const n = whole();
      return [Math.min(count(g), n), n];
    },
  };
}

/** Done when every group is counted; a group is counted by any one of its keys. */
export function eachOf(groups: readonly (string | readonly string[])[]): Parted {
  const sets = groups.map((k) => (typeof k === 'string' ? [k] : k));
  return upTo(sets.length, (g) => sets.filter((ks) => ks.some((k) => (g.tally[k] ?? 0) > 0)).length);
}

/** Done when every test holds. */
export function eachTest<T>(things: readonly T[], test: (g: Game, t: T) => boolean): Parted {
  return upTo(things.length, (g) => things.filter((t) => test(g, t)).length);
}
