import { FISH } from './fishing';
import type { Game } from './game';
import type { FurnitureDef } from './furniture';
import { METALS } from './metal';
import { FIRE_COST } from './campfire';
import { billWords, DEED_DECAY, rarityChance } from './items';
import { CHOOSE_AT, PATH_LIST, PATH_PICK_BY_ID, PATH_TIER_AT, PATHS, type PathId } from './meditation';
import { KNACK_CAP, KNACK_ODDS, TITLE_STEPS } from './titles';
import { FURNITURE_BY_ID } from './furniture';
import { ENCHANTMENTS } from './enchant';
import { GOAL_HOW } from './journalhow';
import { ISLAND_GOALS, TRADE_GOALS, WILDERMON_GOALS_C } from './journal-c';
import { capital, fill, listed } from './words';
import { REACH_FORCE } from './wind';
import { FIRST_WILDERMON, STANDING_A, WILDERMON_A } from './journal-a';
import { CRAFTS_B, LAND_B, WATER_B } from './journal-b';
import { eachOf, eachTest, type Parts, upTo } from './journal-parts';

/**
 * A journal of goals. There is a great deal to do on this island and nothing
 * anywhere that says so; the journal is that list. Nothing is required and
 * nothing is rewarded — a goal is only a thing somebody thought worth doing,
 * ticked off the moment you have done it and ticked off for good thereafter.
 */
export interface Goal {
  id: string;
  text: string;
  /** How it is done, for the ones that are not obvious. */
  hint?: string;
  /**
   * The same thing said to somebody who has never played, in as many words as
   * it takes.
   *
   * `hint` is a note in a list, read by somebody who already knows what they
   * are looking at. This is an instruction, read by somebody who came ashore
   * ninety seconds ago and does not yet know that right-click is how anything
   * happens. Only the goals a new arrival meets first have one, because after
   * the first chapter the question has stopped being "what now".
   */
  how?: string;
  met: (g: Game) => boolean;
  /** For a goal of several parts: how many are done, of how many (`journal-parts.ts`). */
  parts?: Parts;
}

export interface Chapter {
  name: string;
  goals: Goal[];
}

const skill = (id: string, at: number) => (g: Game): boolean => g.skills.get(id) >= at;
const did = (key: string, n = 1) => (g: Game): boolean => (g.tally[key] ?? 0) >= n;

/*
 * A line that quotes a recipe names the number -- `{recipe.make_brush.wool:w}`
 * -- and `recipes.ts` puts it in when its table is whole, as it does for an
 * item's description. Importing the recipes here would start them from
 * whichever script loads the journal first, ahead of the game they lean on.
 * The piece table is read when a line is read, for the same reason.
 */
/** Put a table's numbers into every goal that names them. */
export function describeGoals(values: object): void {
  for (const c of JOURNAL) {
    for (const g of c.goals) {
      if (g.text.includes('{')) g.text = fill(g.text, values);
      if (g.hint?.includes('{')) g.hint = fill(g.hint, values);
      if (g.how?.includes('{')) g.how = fill(g.how, values);
    }
  }
}
/** Where a path is walked to its end: the last tier of one moved onto tiers, the highest step of one still on its steps. */
const pathEnd = (way: PathId): number =>
  (PATHS[way].moved ? PATH_TIER_AT[PATH_TIER_AT.length - 1] : Math.max(...PATHS[way].steps.map((s) => s.at)));
/** The tier a pick is at, or nought. */
const PATH_PICK_TIER = (id: string): number => PATH_PICK_BY_ID.get(id)?.tier ?? 0;
/** Each end, and the paths walked to it: "99 on Knowledge, 70 on Love and Power". */
const PATH_ENDS = [...new Set(PATH_LIST.map((p) => pathEnd(p.id)))].sort((a, b) => b - a)
  .map((end) => `${end} on ${listed(PATH_LIST.filter((p) => pathEnd(p.id) === end).map((p) => p.name))}`);
/** The team a wagon will not roll without. */
const wagonTeam = (): number => FURNITURE_BY_ID.get('wagon')?.vehicle?.needs ?? 1;
/** The titles past the first two: master and legendary. */
const MASTER_AT = TITLE_STEPS[2];
/** The last title a trade hands out, and the top of the journal. */
export const LEGEND_AT = TITLE_STEPS[TITLE_STEPS.length - 1];

/** Whether you founded the settlement you stand on: alone it is always yours; on an island a citizen's is somebody else's. */
const founded = (g: Game): boolean => !!g.deed && g.deed.mine !== false;

/** Whether a thing stands inside the border of the settlement you are on. */
const onDeed = (g: Game, at: { x: number; y: number }): boolean =>
  !!g.deed && Math.abs(Math.floor(at.x) - g.deed.x) <= g.deed.radius && Math.abs(Math.floor(at.y) - g.deed.y) <= g.deed.radius;

/**
 * What counts as cooking on a campfire: everything Crafting cooks at one,
 * handed over by `recipes.ts` as it loads (importing the recipes here would
 * start them ahead of the game they lean on). It was four dishes written out,
 * and a stew, a broth or a loaf on the stone ticked nothing.
 */
const CAMPFIRE_FOOD = new Set<string>();
export function campfireFood(ids: Iterable<string>): void {
  for (const id of ids) CAMPFIRE_FOOD.add(id);
}

/** Distinct species you have tamed and still keep. */
const kept = (g: Game): number => new Set(g.creatures.yours().map((c) => c.species)).size;

export const JOURNAL: Chapter[] = [
  {
    name: 'Ashore',
    goals: [
      { id: 'tree', text: 'Fell a tree', how: 'Right-click a tree: Cut down. Needs a hatchet (in your starting pack). Every action needs its tool and names it when missing.', met: did('tree') },
      // Planks made, not a carpentry level: a crate or a shaft raised the skill as far, and a slow saw never got there.
      { id: 'plank', text: 'Saw a log into planks', how: 'Crafting (R): Saw into planks. {recipe.make_planks.log} log + saw = {recipe.make_planks.count} planks. Crafting lists every recipe; inputs in green if you have them, red if not.', met: did('made:plank') },
      { id: 'fire', text: 'Light a campfire', hint: `${FIRE_COST} shafts, placed and lit`, how: `Crafting (R): shafts from a log. With ${FIRE_COST} in your pack, right-click the ground: Build campfire; right-click the fire: Light. Add wood to keep it burning.`, met: did('fire') },
      { id: 'cook', text: 'Cook food on a campfire', how: 'Stand next to a lit fire with meat, fish or a potato in your pack: Crafting offers cooking. Some recipes only show next to their station.', met: (g) => [...CAMPFIRE_FOOD].some((id) => (g.tally[`made:${id}`] ?? 0) > 0) },
      { id: 'crate', text: 'Build a crate and place it', how: 'Log crate: {recipe.make_log_crate.log} logs + mallet. Plank crate: {recipe.make_plank_crate.plank} planks + {recipe.make_plank_crate.nail} nails. Right-click the ground to place it. Items on the ground decay; a crate slows decay.', met: did('crate') },
      { id: 'deed', text: 'Plant a stake to found a settlement', how: `Starting pack has a settlement stake. Stand at the centre you want and right-click the ground: Found settlement. Inside its border: decay ×${+DEED_DECAY.toFixed(3)}; only citizens may dig.`, met: (g) => founded(g) },
    ],
  },
  /*
   * Asked for: two goals for new players, a wildermon tamed and set to Work around me. Next after the first chapter
   * rather than in it: that one is the guide's, which stands down once it is done (`ashore`), and a tame is an
   * offering that can be refused any number of times. Taming moved here from the wildermon's chapter, its id kept, so
   * one ticked there stays ticked.
   */
  {
    name: 'First wildermon',
    goals: [
      { id: 'tame', text: 'Tame a wildermon', get hint() { return FIRST_WILDERMON.tameHint(); }, get how() { return FIRST_WILDERMON.tameHow(); }, met: did('tamed') },
      {
        id: 'workaround',
        get text() { return FIRST_WILDERMON.aroundText(); },
        get hint() { return FIRST_WILDERMON.aroundHint(); },
        get how() { return FIRST_WILDERMON.aroundHow(); },
        met: did('around'),
      },
    ],
  },
  {
    name: 'The crafts',
    goals: [
      { id: 'ore', text: 'Mine some ore', met: did('ore') },
      /*
       * Reported: the note "didn't trigger on smelting copper or tin into
       * lumps, but did trigger simultaneously with the note for mixing my
       * first bronze lump". It was hung on the smelting skill passing 2,
       * which is a couple of hours of work and lands nowhere near the thing
       * it is named after. It is the lump itself now: any metal that comes
       * out of ore, which is every one but the five that are mixed.
       */
      /*
       * And then it was the lump, which nothing ever counted: a furnace hands
       * its lumps back on its own clock, to nobody in particular, so neither
       * side ever wrote one down. It is the ore going into the fire now, which
       * is the job, noted by whoever charges the smelter (`smelted`).
       */
      { id: 'smelt', text: 'Smelt ore into a metal lump',
        met: (g) => did('smelted')(g) || METALS.some((m) => m.ore !== null && (g.tally[`made:${m.lump}`] ?? 0) > 0) },
      { id: 'anvil', text: 'Cast an anvil and place it', met: (g) => ours(g.anvils.values()).length > 0 },
      { id: 'smith', text: 'Smith a casting at an anvil', met: did('smithed') },
      { id: 'bronze', text: 'Smelt a bronze lump', hint: 'Copper + tin in a smelter', met: did('made:bronze_lump') },
      { id: 'moon', text: 'Smith a piece of adamantine, glimmersteel, mithril or seryll', met: did('moonmetal') },
      // A pass of yours that leaves a thing there, not anything that good in the pack: a bought one, or one made that good, is not improved.
      { id: 'improve', text: 'Improve an item to quality 50', met: did('improved50') },
      { id: 'improve90', text: 'Improve an item to quality 90', met: did('improved90') },
      { id: 'rare', text: 'Make a rare item', met: did('rare') },
      { id: 'supreme', text: 'Make a supreme item', met: did('supreme') },
      ...CRAFTS_B,
    ],
  },
  {
    name: 'The land',
    goals: [
      { id: 'field', text: 'Till a field and sow seed', met: did('sowed') },
      { id: 'bread', text: 'Bake a loaf of bread', met: did('made:bread') },
      { id: 'orchard', text: 'Plant a fruit tree', met: did('orchard') },
      { id: 'pie', text: 'Bake an apple pie', met: did('made:apple_pie') },
      { id: 'oil', text: 'Press olive oil', met: did('made:olive_oil') },
      { id: 'brew', text: 'Start a brew in a barrel', met: did('brew') },
      // Wine of cherries or of grapes: reported as grape wine brewed and the goal unticked.
      { id: 'fourbrews', text: 'Brew ale, cider, mead and wine', ...eachOf(['brew:ale', 'brew:cider', 'brew:mead', ['brew:wine', 'brew:grape_wine']]) },
      ...LAND_B,
    ],
  },
  {
    name: 'The water',
    goals: [
      { id: 'rod', text: 'Make a fishing rod', met: did('made:fishing_rod') },
      { id: 'perch', text: 'Catch a perch', met: did('fish:perch') },
      // A boat built counts whether it is launched or still in the pack: reported as a sailing boat built and carried, goal unticked.
      { id: 'boat', text: 'Build a boat', met: (g) => built(g, (d) => !!d.boat) },
      { id: 'allfish', text: 'Catch every kind of fish', hint: FISH.map((f) => f.name.toLowerCase()).join(', '), ...eachOf(FISH.map((f) => `fish:${f.id}`)) },
      // Any boat of yours with a sail: a caravel is one too.
      { id: 'sail', text: 'Build a sailing boat', met: (g) => built(g, (d) => !!d.boat?.sail) },
      ...WATER_B,
    ],
  },
  { name: 'The island', goals: ISLAND_GOALS },
  {
    name: 'The wildermon',
    goals: [
      { id: 'work', text: 'Set a wildermon to work on your settlement', met: (g) => g.creatures.working().filter((c) => c.mine !== false).length > 0 },
      { id: 'five', text: 'Keep five species of wildermon at once', ...upTo(5, kept) },
      { id: 'ride', text: 'Saddle a wildermon and ride it', met: did('mounted') },
      // A whole team in its yokes, as the island counts it: the wagon's was read off the creatures in view, and a yoke of anything ticked the cart.
      { id: 'cart', text: 'Hitch a team to a large cart', met: did('team:large_cart') },
      {
        id: 'wagon',
        get text() {
          return `Hitch ${wagonTeam()} wildermon to a wagon`;
        },
        met: did('team:wagon'),
      },
      // Honey taken, as it says: it was ticked by honey sitting in a hive, before anybody took it.
      { id: 'hive', text: 'Take honey from a hive or a skep', met: did('honey') },
      { id: 'post', text: 'Set a wildermon to a work post', met: did('posted') },
      { id: 'worms', text: 'Dig up worms with a shovel', met: did('worms') },
      { id: 'sat', text: 'Sit on a rug and meditate', hint: 'Rug: weave on a loom', met: did('sat') },
      { id: 'path', text: 'Choose a meditation path', hint: `At meditation ${CHOOSE_AT}, on the rug. Undo: Bauble of Regret`, met: (g) => !!g.player.way },
      { id: 'walked', text: `Walk your path to its end: meditation ${listed(PATH_ENDS)}`, met: (g) => !!g.player.way && g.skills.get('meditation') >= pathEnd(g.player.way) },
      {
        id: 'tiered', text: 'Take a pick at every path tier',
        hint: `A technique or discipline at meditation ${PATH_TIER_AT.join(', ')}: Faith window, Path tab (tiered paths)`,
        met: (g) => !!g.player.way && PATHS[g.player.way].moved && PATH_TIER_AT.every((_, i) => g.player.picks.some((id) => id.startsWith(`${g.player.way}_`) && PATH_PICK_TIER(id) === i + 1)),
      },
      {
        id: 'altar',
        text: 'Build an altar',
        // What it takes, off its own bill.
        get hint() {
          return `${capital(billWords(FURNITURE_BY_ID.get('altar')?.bill ?? []))}, on your settlement`;
        },
        met: (g) => ours(g.furniture.values()).some((f) => f.kind === 'altar'),
      },
      { id: 'prayed', text: 'Pray at an altar', met: did('prayed') },
      // A scroll written at the crafting window and put into a weapon (`enchant.ts`): held, not counted, so the island has nothing to note.
      // A melee weapon, as it says: any enchanted thing in the pack did, a ring or a bow among them.
      { id: 'enchanted', text: 'Enchant a melee weapon', hint: 'Formula read, scroll from papyrus and motes, then Enchant on the scroll', met: (g) => g.inventory.items.some((it) => !!it.enchant && ENCHANTMENTS[it.enchant.id]?.on === 'melee') },
      { id: 'goblin', text: 'Kill a goblin', met: did('slew:goblin') },
      { id: 'orc', text: 'Kill an orc', met: did('slew:orc') },
      { id: 'ogre', text: 'Kill an ogre', met: did('slew:ogre') },
      { id: 'dragon', text: 'Kill a dragon', hint: 'Only one on the island', met: did('slew:dragon') },
      { id: 'hoard', text: 'Open a hoard', hint: 'Dig with a treasure map, or butcher a dragon', met: did('hoard') },
      { id: 'scaled', text: 'Wear a full suit of dragon scale armour', ...eachTest(['head', 'chest', 'shawl', 'legs', 'feet'], (g, sl) => !!g.worn(sl as never)?.id.startsWith('scale_')) },
      { id: 'composite', text: 'Make a composite bow', hint: 'Tusk and sinew: orc or ogre', met: did('made:composite_bow') },
      { id: 'bridged', text: 'Build a bridge', hint: 'Plan from one bank to the other', met: did('bridged') },
      { id: 'reach', text: 'Sail a beam reach in a fresh wind', hint: `Wind from the side, force ${REACH_FORCE} or more`, met: did('reach') },
      { id: 'laden', text: 'Sail a sailing boat with its hold more than half full', met: did('laden') },
      { id: 'baited', text: 'Catch a fish with bait on the hook', met: did('baited') },
      { id: 'netted', text: 'Haul in a fishing net', met: did('netted') },
      { id: 'creeled', text: 'Empty a creel', hint: 'Weave from reed, bait, sink in water', met: did('creeled') },
      { id: 'caught', text: 'Catch a wildermon in a trap', hint: 'Baited snare or deadfall, outside your settlement', met: did('caught') },
      { id: 'trapped', text: 'Take a live wildermon out of a trap', met: did('trapped') },
      { id: 'groom', text: 'Brush a wildermon', hint: 'Brush: {recipe.make_brush.plank} plank + {recipe.make_brush.nail} nails', met: did('groom') },
      { id: 'groomfull', text: 'Brush a wildermon until its care is full', hint: 'Brush repeatedly', met: did('groomfull') },
      { id: 'bred', text: 'Breed two wildermon', hint: 'Adult male + female, same species, fed, adjacent', met: did('bred') },
      { id: 'goodblood', text: 'Breed a wildermon with a supreme trait', met: did('goodblood') },
      // Born to a dam of yours, as the line says: a bought or traded one with the trait is not bred.
      { id: 'fantastic_blood', text: 'Breed a wildermon with a fantastic trait', met: did('fantasticblood') },
      { id: 'husbandry', text: 'Reach animal husbandry 50', met: skill('animal_husbandry', 50) },
      ...WILDERMON_A,

      ...WILDERMON_GOALS_C,
    ],
  },
  {
    name: 'Standing',
    goals: [
      /*
       * Walls and storeys you built, as the island counts them. These read
       * every building in view, which keeps no builder, so a neighbour's
       * house finished yours; and a storey was only planned, not built.
       */
      { id: 'house', text: 'Finish four walls of a building', ...upTo(4, (g) => g.tally.walled ?? 0) },
      { id: 'storey', text: 'Build a second storey', met: did('storey') },
      // A settlement you founded: a citizen of somebody else's was handed both of these, and the stake.
      { id: 'deed3', text: 'Raise your settlement to level 3', met: (g) => founded(g) && g.deedLevel >= 3 },
      { id: 'deed5', text: 'Raise your settlement to level 5', met: (g) => founded(g) && g.deedLevel >= 5 },
      // A relic put back together, not a Restoration level, which a bauble or a failed go raised as well.
      { id: 'relic', text: 'Restore an ancient relic from its pieces', met: did('restored') },
      // In a bed you built, as it says: anybody's bed did.
      { id: 'rest', text: 'Sleep in a bed you built', met: did('slept:own') },
      ...STANDING_A,
    ],
  },
  { name: 'People and trade', goals: TRADE_GOALS },
  {
    name: 'A lifetime',
    goals: [
      { id: 'fifty', text: 'Reach 50 in any skill', met: (g) => g.skills.values.size > 0 && [...g.skills.values.values()].some((v) => v >= 50) },
      { id: 'ninety', text: 'Reach 90 in any skill', met: (g) => [...g.skills.values.values()].some((v) => v >= 90) },
      { id: 'fivetrades', text: 'Reach 30 in five skills', ...upTo(5, (g) => [...g.skills.values.values()].filter((v) => v >= 30).length) },
      { id: 'fantastic', text: 'Make a fantastic item', hint: `Chance per item: ${+(rarityChance(3) * 100).toFixed(2)}%`, met: did('fantastic') },
      { id: 'hundred', text: `Reach ${LEGEND_AT} in any skill`, met: (g) => [...g.skills.values.values()].some((v) => v >= LEGEND_AT) },
      { id: 'dressed', text: 'Dress a wound with cloth', met: did('dressed') },
      { id: 'covered', text: 'Dress a wound with the right herb', hint: 'Thyme on a cut, sage on a burn', met: did('covered') },
      { id: 'cleaned', text: 'Scour an infected wound with lye', met: did('cleaned') },
      // It ticks on the dyeing, which is what it counts; boiling the dye alone never did.
      { id: 'dye', text: 'Dye something', hint: 'Boil a dye, then Dye it on the thing', met: did('dyed') },
      // On your settlement, as it says: a dyed banner of yours anywhere did.
      { id: 'colours', text: 'Plant a dyed banner on your settlement', met: (g) => founded(g) && ours(g.furniture.values()).some((f) => f.kind === 'banner' && !!f.dye && onDeed(g, f)) },
      { id: 'title', text: 'Earn a title', hint: `Reach ${TITLE_STEPS[0]} in a skill that has titles`, met: (g) => g.player.titles.length > 0 },
      { id: 'master', text: 'Earn a master title', hint: `Reach ${MASTER_AT} in a skill that has titles`, met: (g) => g.player.titles.some((t) => TITLE_STEPS.some((at) => at >= MASTER_AT && t.endsWith(`:${at}`))) },
      { id: 'knack', text: 'Gain a knack', hint: `Chance per action: ${+(100 / KNACK_ODDS).toFixed(2)}%, in any skill`, met: did('knack') },
      { id: 'knack5', text: `Gain ${KNACK_CAP} knacks in one skill`, ...upTo(KNACK_CAP, (g) => Math.max(0, ...Object.values(g.player.knacks))) },
    ],
  },
];

/**
 * Only your own work counts.
 *
 * Reported from the island: "his actions are completing my journal". It was
 * doing exactly that. Everything the island sets down arrives in one set of
 * maps — you have to see a neighbour's boat to sail round it — so a goal
 * written as "is there a boat" was answered by anybody's boat, and a journal
 * that counts a stranger's work is not a journal.
 *
 * `mine !== false` rather than `mine === true`, because absent means the game
 * you play by yourself, where everything on the ground is yours.
 */
/** Whether you have built a piece of a kind: made one (the island's `made:` count, which carrying it keeps), or have one of yours standing. */
const built = (g: Game, kind: (d: FurnitureDef) => boolean): boolean =>
  [...FURNITURE_BY_ID.values()].some((d) => kind(d) && (g.tally[`made:${d.id}`] ?? 0) > 0)
  || ours(g.furniture.values()).some((f) => { const d = FURNITURE_BY_ID.get(f.kind); return !!d && kind(d); });
const ours = <T extends { mine?: boolean }>(xs: Iterable<T>): T[] =>
  [...xs].filter((x) => x.mine !== false);

export const ALL_GOALS: Goal[] = JOURNAL.flatMap((c) => c.goals);
// Every goal opens on how it is done (`journalhow.ts`); the first chapter's have their own, longer, already.
for (const goal of ALL_GOALS) goal.how ??= GOAL_HOW[goal.id];

/**
 * What to do next, in the order somebody arriving would come to it.
 *
 * The journal is eighty-five goals in eleven chapters, all on screen at once,
 * which is a very good list and a very poor answer to the question anybody
 * actually has in their first hour, which is "what now". A list is not a
 * path: it says everything at the same volume and leaves the reading to you.
 *
 * So the chapters are taken as an order — they were written as one — and this
 * hands back the few undone goals nearest the front, which is the next thing
 * to do and the two behind it. It stops naming things once the first chapter
 * is behind you, because by then the question has changed from "what now" to
 * "what else", and the full list is the right answer to that one.
 */
export function nextGoals(ticked: ReadonlySet<string>, n = 3): Goal[] {
  const out: Goal[] = [];
  for (const chapter of JOURNAL) {
    for (const goal of chapter.goals) {
      if (ticked.has(goal.id)) continue;
      out.push(goal);
      if (out.length >= n) return out;
    }
  }
  return out;
}

/** Which chapter a goal is in, for saying where somebody has got to. */
export const chapterOf = (id: string): string =>
  JOURNAL.find((c) => c.goals.some((g) => g.id === id))?.name ?? '';

/** Whether the first chapter is behind you, which is when the guide stands down. */
export const ashore = (ticked: ReadonlySet<string>): boolean =>
  JOURNAL[0].goals.every((g) => ticked.has(g.id));
export const goalCount = ALL_GOALS.length;
