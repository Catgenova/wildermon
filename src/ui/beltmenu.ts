import type { ActionDef, Target } from '../game/actions';
import type { Game } from '../game/game';
import { JOB_GOES_MOST } from '../game/mending';
import type { MenuItem } from './contextmenu';

/**
 * A job over a kind that does not stack (`ActionDef.allOfKind`), with more than one of the kind carried: "One", and
 * "All (N)" goes, N those carried to `JOB_GOES_MOST`. Null with one, for the plain entry.
 */
export function allOfKindEntry(g: Game, def: ActionDef, target: Target, kind: string): MenuItem | null {
  const all = Math.min(JOB_GOES_MOST, g.inventory.count(kind));
  if (!def.allOfKind || all < 2) return null;
  return {
    label: def.label,
    children: [
      { label: 'One', onSelect: () => g.requestAction(def, target) },
      { label: `All (${all})`, onSelect: () => g.requestAction(def, target, all) },
    ],
  };
}

/** The handfuls a job is offered in. */
export const COUNTS = [5, 10, 25, 50];

/**
 * Whether a job can sensibly be asked for by the handful. Anything with a
 * timer on it can: it stops of its own accord the moment it cannot go on, so
 * a count that runs out of ground simply says how far it got. A job offered
 * one-or-all already has its own way of saying how many.
 */
export const countable = (def: ActionDef): boolean => !def.instant && !def.quantity;

/**
 * One job in a menu. Clicking the row does it the way it has always been
 * done; the arrow beside it opens the handfuls — five, ten, twenty-five,
 * fifty — and a counted job counts itself down and puts the work away.
 */
export function jobEntry(g: Game, def: ActionDef, target: Target, reason: string | null, label: string): MenuItem {
  const go = (goes?: number): void => g.requestAction(def, target, goes);
  if (reason || !countable(def)) return { label, hint: reason ?? undefined, disabled: !!reason, onSelect: () => go() };
  return {
    label,
    onSelect: () => go(),
    children: [
      { label: 'Once', onSelect: () => go(1) },
      ...COUNTS.map((n) => ({ label: `${n} times`, onSelect: () => go(n) })),
    ],
  };
}
