import type { BookKind } from './bookdrops';
import { MIND_GAIN, tryGain } from './learn';
import { madeBy } from './signing';
import type { ActionDef, Target } from './actions';
import type { Game } from './game';
import { pressStamp } from './relicuse';
import { GEAR_RECIPES } from './wildgear';
import {
  BUCKET_LITRES, describeFrom, describeWith, itemDef, litresOf, lyeAshFor, LYE_DIFFICULTY, TAN_LYE, makersMark, markOf, overParts, partsMark, rareInputSaid, rarityTally, rollRarityFrom, RARITY_ODDS, RARITY_WORD,
  serveOf, type Item,
} from './items';
import { campfireFood, describeGoals } from './journal';
import { cookedDishes } from './journal-b';
import { fill, listed, listedOr } from './words';
import { CARVED_FIGURE, figureRefusal, HANG_FROM, HEDGE_WHERE, mountWords } from './gardendefs';
import { FURNITURE, LIQUID_NAME, ONE_ALTAR, VESSELS } from './furniture';
import { litresAtHand, litreSources, takeLitres } from './placeables';
import { trellisWallWords } from './building';
import { SUBTILES } from './crates';
import { castWhole, INGOT_LUMPS, ingotOf, METAL_BY_LUMP, MOULD_BY_MAKES, MOULD_SKILL, MOULDS, SMITH_TOOL } from './metal';
import { FIT_TOOL, MORTAR_TOOL, SEW_TOOL } from './jobtools';
import { FISH } from './fishing';
import { DEEP_WATER, RIGGING_CLOSER, RIGGING_PACE, RIGGING_SET } from './sailing';
import { BOIL_IN, boilCount, boilCountPlain, boiledDye, boilRefusal, BOIL_LITRES, DYE_BOIL_TIME, DYE_BOIL_WIND, DYE_SKILL, isBoilStuff } from './dyes';
import { DYE_BUCKET, DYESTUFFS, dyeRecipeId } from './dyestuffs';
import { HERBS, WOUND_KINDS } from './wounds';
import { TRAPS } from './trapdefs';
import { BELL_HEARD_BASE, BELL_HEARD_PER_QL, BELL_HEARD_TOP_QL, BELL_ROPE, bellHeard, isLayUp, LEAD_PACE, LEAD_ROPE, ROPE_INPUTS, ROPE_SHARE_BOAT, ROPE_SHARE_TRAP, ROPE_WALK, ROPE_WALK_QL, ropeBlend, ropeFailUnits, ROPEMAKING, TWINE_MADE } from './ropework';
import { BREWS } from './brewing';
import { isMaterialKind, matOf, OBSIDIAN, type MaterialKind } from './materials';
import { TREE_DEFS } from '../world/tiles';
import { CLASSES } from './classes';
import { CIRCLET_STONES } from './gems';
import { SKILL_DEFS } from './skills';
import { gatedFor } from './skillgates';
import { CANDLE_DRAWN } from './light';
import { ENCHANTERS_PLINTH, ENCHANTING, ENCHANTMENT_LIST, PAPER_PRESS, PLINTH_NAME, SCROLL_DIFFICULTY, SCROLL_HARM, SCROLL_SHEETS, scrollOf } from './enchant';
import { DAMAGE_MAX } from './limits';
import { FIRE_STEEL, FIRE_STEEL_RECIPE, SULFUR, VOLCANO } from './volcano';
import { REGIONS } from '../world/regions';
import { chartRegion } from '../world/chart';
import { damageDrawn, failDamagedSaid, failLitres, failLitresSaid } from './faildamage';
import { BUTTER_CHURN, BUTTER_PATS, CHURN_BUTTER, WHEY_BUCKET } from './dairy';
import { CAULDRON_SERVINGS, CAULDRON_STATION, NAMEPLATE, PLUSH, plushRefusal } from './adorndefs';

/** What working a thing out with your hands teaches the head. */
export const CRAFT_HEAD = MIND_GAIN;

/**
 * How many tiles a craft reaches for what goes into it.
 *
 * Asked for: "When crafting, allow the ingredients to be used from any
 * container within 3 tiles." Measured the way every job's reach is, tile to
 * tile along each side, so it is the square seven tiles across with you in
 * the middle of it. The island reads the same number, as `craft_reach()`.
 */
export const CRAFT_REACH = 3;

/**
 * One stack a craft may spend: in the pack, in a bag on your back, or in a
 * store within `CRAFT_REACH`. `Game.craftStock` lists them in the order a
 * craft spends them.
 */
export interface CraftStock {
  item: Item;
  /** Whether it is on you, in the pack or a bag, rather than in a store you are standing near. */
  carried: boolean;
  /** The store it is in, by name, when it is not carried: "Wagon (pine)". */
  store?: string;
  /** Use up `n` of it; false when there are not that many. */
  spend(n: number): boolean;
  /** The list it lies in, for a vessel drawn off a litre at a time (`litreSources`). */
  list?: Item[];
  /** Said when it changes in place. */
  touched?: () => void;
}

const lower = (id: string): string => itemDef(id).name.toLowerCase();
const plural = (id: string, n: number): string => (n === 1 ? lower(id) : `${lower(id)}${itemDef(id).stackable && !lower(id).endsWith('s') ? 's' : ''}`);
/** "a" or "an", off the name rather than the id: an anvil, a big axle. */
const article = (id: string): string => (/^[aeiou]/.test(lower(id)) ? 'an ' : 'a ');

/**
 * Everything the player can make from what they carry and what is stored
 * within reach. A recipe is a tool (kept, and carried) plus materials (used
 * up) that become a result. Each recipe is also an item action, so it shows on
 * the material's menu as well as in the crafting window.
 */
export type RecipeCategory = 'Woodwork' | 'Furniture' | 'Stonework' | 'Clay & thatch' | 'Cloth' | 'Alchemy' | 'Writing' | 'Cooking' | 'Smelting' | 'Glassblowing'
  | 'Jewellery' | 'Mending' | 'Enchanting';
/** A place a recipe has to be worked at, beyond what is carried. */
export type Station = 'campfire' | 'oven' | 'smelter' | 'spindle' | 'loom' | 'anvil' | typeof PAPER_PRESS | typeof ENCHANTERS_PLINTH | typeof BUTTER_CHURN | typeof CAULDRON_STATION;
/** What a station is called where a recipe says it wants one. The island's `station_name` is generated from this. */
export const STATION_NAME: Record<Station, string> = { campfire: 'lit campfire', oven: 'lit oven', smelter: 'hot smelter', spindle: 'spindle', loom: 'loom', anvil: 'anvil', paper_press: 'paper press',
  [ENCHANTERS_PLINTH]: PLINTH_NAME, [BUTTER_CHURN]: 'butter churn', [CAULDRON_STATION]: 'lit cauldron hearth' };

export interface RecipeInput {
  item: string;
  count?: number;
  /**
   * Litres of a liquid rather than a whole thing: `item` is the full vessel of
   * it (a Bucket of water for water), and the litres come out of any vessel of
   * it carried or in the stores within reach, or any barrel, well or fountain
   * of it within reach (`litreSources`). The bucket stays, empty at its last
   * litre. The island's `recipe_input.litres`.
   */
  litres?: number;
}

export interface Recipe {
  id: string;
  category: RecipeCategory;
  /**
   * Shut until its book is read: a Recipe (Cooking) off a goblin's or an orc's carcass, a Formula (Enchanting) off an
   * ogre's or a dragon's (`BOOK_DROPS`), read and used up (`recipebook.ts`; which one by `bookOf`). Listed, greyed and
   * padlocked in the crafting window until then. The island's `locked_recipes` and `recipe_book`.
   */
  locked?: boolean;
  /** What its recipe is called, where the thing it makes does not say it: "Cherry preserves" (`recipeTitle`). */
  title?: string;
  /** Item id made. */
  result: string;
  /** Units of the result per craft. */
  count?: number;
  /** Materials used up per craft; the first is the one shown in the item menu label. */
  inputs: RecipeInput[];
  /** Tool that must be carried but is not used up. */
  tool?: string;
  /** Something that must be standing nearby, such as a lit fire to cook on. */
  station?: Station;
  /**
   * Worked only standing on a settlement of yours -- one you founded or one
   * you are a citizen of -- as an altar is. The island keeps the same flag,
   * as `recipe.deed`, and refuses in the same words (`DEED_ONLY`).
   */
  deed?: boolean;
  /**
   * Worked only standing on this island, by its key in `REGIONS`: fire-tempered steel at a smelter on Volcano Isle
   * (`volcano.ts`). The island keeps it as `recipe.isle`, the island's index, and refuses in the same words (`isleSays`).
   */
  isle?: string;
  skill: string;
  /** Menu label on the material, such as "Saw into planks". */
  label: string;
  /**
   * One short line under the name in the crafting book, for a recipe whose
   * result is not the thing anybody is actually after -- and, because the
   * book searches it along with everything else on the row, the words that
   * find it. A mould is the case: nobody wants an axle mould, they want the
   * axle, and "big axle" turned up nothing at all.
   */
  note?: string;
  verb: string;
  baseTime: number;
  stamina: number;
  /** When set, a skill check can fail. */
  difficulty?: number;
  /**
   * On the list a Mason's or a Tailor's Nothing Wasted spares a failed go's
   * damage on (`spare:<recipe>`), by the trade: the recipes that lost every
   * input on a fail, before every failed go damaged its inputs instead
   * (`faildamage.ts`). Nothing else reads it.
   */
  spareOnFail?: boolean;
  /**
   * The product's quality comes from what went into it rather than from the
   * worker's hands. Mixing two fine lumps gives fine metal; skill only decides
   * how little of that quality is lost in the pouring.
   */
  qlFromInputs?: boolean;
  /**
   * The product is made of something, and takes it from the first input that
   * carries a material of this kind: a plank crate is of the wood its planks
   * were, a fitted sword of the metal of its blade. One craft draws on one
   * material; you cannot nail an oak plank to a pine one and call it a chest.
   */
  material?: MaterialKind;
  /** The one wood it may be made from, for the things that are that fussy. */
  wood?: string;
  /**
   * A fixed qualifier stamped on the product instead of the material it was
   * made from: the herb on a healing cover, which is what tells five covers
   * apart when they are all one item.
   */
  extra?: string;
  /** Things handed back when it succeeds, such as the bucket the lye was in. A failed go uses nothing up, so hands nothing back. */
  returns?: Array<[string, number]>;
  done: string;
  fail?: string;
  /**
   * A perk that has to be held to make it at all, by its key (a Cook's Broth
   * and Distil). Everybody sees it in the crafting window; only a trade that
   * has learned it may make it, and `RECIPE_PERK_SAYS` is what the others are
   * told.
   */
  perk?: string;
  /**
   * The trade a book is written on (an Artisan's Trade Book), which the writer
   * has to have `TRADE_BOOK_AT` of. The island reads it off the recipe's id.
   */
  writes?: string;
  /**
   * Set going rather than made: what a go makes is sealed in its vessel (`ferment.ts`) and opened for the result once
   * `seconds` have passed. The island's `ferment_recipes`.
   */
  ferment?: Ferment;
  /**
   * The share of what it comes out at taken from the QL of the rope and thick
   * rope that go into it, by their mass, the rest from the hands as before: a
   * boat's or a trap's (`ropework.ts`). The island's `recipe.rope_share`.
   */
  ropeShare?: number;
}

/**
 * A ferment or an ageing (`Recipe.ferment`): how long it works, the vessel it is sealed in, and whether it is set going
 * only in a cellar.
 */
export interface Ferment {
  /** Game seconds from sealing to ready (`world()` for a span said in real minutes). */
  seconds: number;
  /** One of the recipe's inputs, used up when it is sealed and handed back when it is opened. */
  vessel: string;
  /** Set going only standing in a cellar (a storey under the ground). */
  cellar?: boolean;
}

/** What a ferment that wants a cellar says anywhere else. The island says the same. */
export const FERMENT_CELLAR_SAYS = 'Need: a cellar.';
/** Whether a recipe's ferment may be set going where the player stands: anywhere, or in a cellar for one that wants it. */
export const fermentPlaceOk = (r: Pick<Recipe, 'ferment'>, g: Game): boolean => !r.ferment?.cellar || (g.player.level ?? 0) < 0;

/**
 * Parts not beaten out at an anvil that still carry their maker's mark into
 * what they are built into: a yoke's pace into the cart or wagon it goes on
 * (a Tailor's Saddler). The island's `perform_craft` reads the same list.
 */
export const MARKED_PARTS: ReadonlySet<string> = new Set(['yoke']);

/** What a Tailor's Lye Saver says when the vessel's liquid is left in it. The island says the same. */
export const VESSEL_KEPT = 'Lye Saver: lye kept.';

/** What somebody without the perk a recipe wants is told, by the perk's key. The island says the same. */
export const RECIPE_PERK_SAYS: Record<string, string> = {
  broth: 'Need perk: Broth (Cook).',
  distil: 'Need perk: Distil (Cook).',
  tent: 'Need perk: Tent (Tailor).',
  herb_tea: 'Need perk: Herb Tea (Naturalist).',
  salve: 'Need perk: Salve (Naturalist).',
  tincture: 'Need perk: Tincture (Naturalist).',
  smoke_fish: 'Need perk: Smoke Fish (Fisher).',
  fish_pond: 'Need perk: Fish Pond (Fisher).',
  repair_kit: 'Need perk: Repair Kit (Mender).',
  sealant: 'Need perk: Sealant (Mender).',
  circlet: 'Need perk: Circlet (Artisan).',
  amphora: 'Need perk: Amphora (Artisan).',
  potters_wheel: 'Need perk: Potter\'s Wheel (Artisan).',
  trade_book: 'Need perk: Trade Book (Artisan).',
};

/**
 * A dish: food that is eaten a serving at a time, rather than drunk out of the
 * vessel it came in (a bucket of spirit off a still). What an Artisan's Deep
 * Pot makes a serving more of. The island's `is_dish`.
 */
export const isDish = (id: string): boolean => itemDef(id).category === 'food' && !itemDef(id).charges;

/** What a failed focus says when an Artisan's Keep the Stone spares the stone its damage. The island says the same. */
export const STONE_KEPT = 'Keep the Stone: gem undamaged.';

export const RECIPES: Recipe[] = [
  // Woodwork
  { id: 'make_planks', category: 'Woodwork', result: 'plank', count: 3, inputs: [{ item: 'log' }], tool: 'saw', skill: 'carpentry', material: 'wood', label: 'Saw into planks', verb: 'sawing', baseTime: 5, stamina: 0.04, done: '' },
  { id: 'make_timbers', category: 'Woodwork', result: 'timber', count: 2, inputs: [{ item: 'log' }], tool: 'saw', skill: 'carpentry', material: 'wood', label: 'Saw into timbers', verb: 'sawing', baseTime: 5, stamina: 0.04, done: '' },
  { id: 'make_shafts', category: 'Woodwork', result: 'shaft', count: 4, inputs: [{ item: 'log' }], tool: 'carving_knife', skill: 'carpentry', material: 'wood', label: 'Carve shafts', verb: 'carving shafts', baseTime: 5, stamina: 0.03, done: '' },
  { id: 'make_mallet', category: 'Woodwork', result: 'mallet', inputs: [{ item: 'log' }], tool: 'carving_knife', skill: 'carpentry', material: 'wood', label: 'Carve a mallet', verb: 'carving a mallet', baseTime: 4, stamina: 0.04, difficulty: 8, done: '' },
  { id: 'make_deed_stake', category: 'Woodwork', result: 'deed_stake', inputs: [{ item: 'shaft' }], tool: 'carving_knife', skill: 'carpentry', material: 'wood', label: 'Carve a settlement stake', verb: 'carving a settlement stake', baseTime: 10, stamina: 0.05, difficulty: 10, done: '' },
  { id: 'make_log_crate', category: 'Woodwork', result: 'crate_log', inputs: [{ item: 'log', count: 3 }], tool: 'mallet', skill: 'carpentry', material: 'wood', label: 'Build log crate', verb: 'building a crate', baseTime: 6, stamina: 0.05, done: 'Place on any spot of a tile.' },
  { id: 'make_plank_crate', category: 'Woodwork', result: 'crate_plank', inputs: [{ item: 'plank', count: 6 }, { item: 'nail', count: 12 }], tool: 'mallet', skill: 'carpentry', material: 'wood', label: 'Build plank crate', verb: 'building a crate', baseTime: 6, stamina: 0.05, done: 'Place on any spot of a tile.' },
  // Stonework
  { id: 'make_stone_brick', category: 'Stonework', result: 'stone_brick', count: 2, inputs: [{ item: 'rock_shards' }], tool: 'chisel', skill: 'stonecutting', label: 'Chisel stone brick', verb: 'chiselling', baseTime: 6, stamina: 0.04, difficulty: 12, done: '' },
  { id: 'make_slate_brick', category: 'Stonework', result: 'slate_brick', count: 2, inputs: [{ item: 'slate_shards' }], tool: 'chisel', skill: 'stonecutting', label: 'Chisel slate brick', verb: 'chiselling', baseTime: 6, stamina: 0.04, difficulty: 12, done: '' },
  { id: 'make_marble_brick', category: 'Stonework', result: 'marble_brick', count: 2, inputs: [{ item: 'marble_shards' }], tool: 'chisel', skill: 'stonecutting', label: 'Chisel marble brick', verb: 'chiselling', baseTime: 6, stamina: 0.04, difficulty: 12, done: '' },
  { id: 'make_sandstone_brick', category: 'Stonework', result: 'sandstone_brick', count: 2, inputs: [{ item: 'sandstone_shards' }], tool: 'chisel', skill: 'stonecutting', label: 'Chisel sandstone brick', verb: 'chiselling', baseTime: 6, stamina: 0.04, difficulty: 12, done: '' },
  { id: 'make_whetstone', category: 'Stonework', result: 'whetstone', inputs: [{ item: 'rock_shards', count: 2 }], tool: 'chisel', skill: 'stonecutting', label: 'Shape a whetstone', verb: 'shaping a whetstone', baseTime: 4, stamina: 0.04, difficulty: 10, done: '' },
  // The two brick-built workshops, carried flat-packed like any other piece.
  { id: 'make_smelter', category: 'Stonework', result: 'smelter', inputs: [{ item: 'stone_brick', count: 48 }, { item: 'mortar', count: 24 }], tool: 'trowel', skill: 'masonry', label: 'Build a smelter', verb: 'building a smelter', baseTime: 20, stamina: 0.07, difficulty: 22, done: 'Set down on your settlement.', spareOnFail: true },
  { id: 'make_kiln', category: 'Stonework', result: 'kiln', inputs: [{ item: 'stone_brick', count: 24 }, { item: 'mortar', count: 8 }], tool: 'trowel', skill: 'masonry', label: 'Build a kiln', verb: 'building a kiln', baseTime: 14, stamina: 0.05, difficulty: 16, done: 'Set down on dry, flat ground.', spareOnFail: true },
  { id: 'make_quern', category: 'Stonework', result: 'quern', inputs: [{ item: 'rock_shards', count: 3 }], tool: 'chisel', skill: 'stonecutting', label: 'Dress a quern', verb: 'dressing a quern', baseTime: 16, stamina: 0.06, difficulty: 24, done: '', spareOnFail: true },
  // Slabs: two shards squared off into one flat stone, for paving.
  // A Telestone (`runestones.ts`): the motes worked into a brick, which takes you to a Runestone.
  { id: 'make_telestone', category: 'Stonework', result: 'telestone', inputs: [{ item: 'earth_mote', count: 5 }, { item: 'stone_brick' }], tool: 'chisel', skill: 'stonecutting', label: 'Cut a Telestone', verb: 'cutting a Telestone', baseTime: 20, stamina: 0.06, difficulty: 30, done: '' },
  { id: 'make_stone_slab', category: 'Stonework', result: 'stone_slab', inputs: [{ item: 'rock_shards', count: 5 }], tool: 'chisel', skill: 'stonecutting', label: 'Cut a stone slab', verb: 'cutting a slab', baseTime: 9, stamina: 0.05, difficulty: 16, done: '' },
  { id: 'make_slate_slab', category: 'Stonework', result: 'slate_slab', inputs: [{ item: 'slate_shards', count: 5 }], tool: 'chisel', skill: 'stonecutting', label: 'Cut a slate slab', verb: 'cutting a slab', baseTime: 9, stamina: 0.05, difficulty: 14, done: '' },
  { id: 'make_marble_slab', category: 'Stonework', result: 'marble_slab', inputs: [{ item: 'marble_shards', count: 5 }], tool: 'chisel', skill: 'stonecutting', label: 'Cut a marble slab', verb: 'cutting a slab', baseTime: 10, stamina: 0.05, difficulty: 20, done: '' },
  { id: 'make_sandstone_slab', category: 'Stonework', result: 'sandstone_slab', inputs: [{ item: 'sandstone_shards', count: 5 }], tool: 'chisel', skill: 'stonecutting', label: 'Cut a sandstone slab', verb: 'cutting a slab', baseTime: 9, stamina: 0.05, difficulty: 15, done: '' },
  { id: 'mix_concrete', category: 'Stonework', result: 'concrete', inputs: [{ item: 'mortar' }, { item: 'ash' }], tool: MORTAR_TOOL, skill: 'masonry', label: 'Mix concrete', verb: 'mixing concrete', baseTime: 4, stamina: 0.03, done: '' },
  { id: 'make_mortar', category: 'Stonework', result: 'mortar', count: 5, inputs: [{ item: 'clay' }, { item: 'sand' }], tool: MORTAR_TOOL, skill: 'masonry', label: 'Mix mortar', verb: 'mixing mortar', baseTime: 4, stamina: 0.03, done: '' },
  // Clay & thatch
  { id: 'make_clay_brick', category: 'Clay & thatch', result: 'unfired_clay_brick', inputs: [{ item: 'clay' }], tool: 'trowel', skill: 'pottery', label: 'Shape clay brick', verb: 'shaping clay', baseTime: 4, stamina: 0.02, difficulty: 6, done: 'Fire in a kiln.' },
  { id: 'make_clay_pot', category: 'Clay & thatch', result: 'unfired_clay_pot', inputs: [{ item: 'clay', count: 2 }], tool: 'trowel', skill: 'pottery', label: 'Shape a pot', verb: 'shaping a pot', baseTime: 4, stamina: 0.03, difficulty: 12, done: 'Fire in a kiln.' },
  { id: 'make_clay_jar', category: 'Clay & thatch', result: 'unfired_clay_jar', inputs: [{ item: 'clay' }], tool: 'trowel', skill: 'pottery', label: 'Shape a jar', verb: 'shaping a jar', baseTime: 7, stamina: 0.02, difficulty: 10, done: 'Fire in a kiln.' },
  { id: 'make_adobe', category: 'Clay & thatch', result: 'adobe', inputs: [{ item: 'clay' }, { item: 'mixed_grass' }], tool: 'trowel', skill: 'pottery', label: 'Make adobe', verb: 'making adobe', baseTime: 4, stamina: 0.02, done: '' },
  { id: 'fit_rake_head', category: 'Woodwork', result: 'rake', inputs: [{ item: 'rake_head' }, { item: 'shaft' }, { item: 'nail', count: 2 }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a shaft', verb: 'fitting a shaft', baseTime: 5, stamina: 0.02, done: '' },
  { id: 'fit_shovel_head', category: 'Woodwork', result: 'shovel', inputs: [{ item: 'shovel_head' }, { item: 'shaft' }, { item: 'nail', count: 2 }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a shaft', verb: 'fitting a shaft', baseTime: 5, stamina: 0.02, done: '' },
  { id: 'fit_hatchet_head', category: 'Woodwork', result: 'hatchet', inputs: [{ item: 'hatchet_head' }, { item: 'shaft' }, { item: 'nail', count: 2 }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a shaft', verb: 'fitting a shaft', baseTime: 5, stamina: 0.02, done: '' },
  { id: 'fit_sickle_blade', category: 'Woodwork', result: 'sickle', inputs: [{ item: 'sickle_blade' }, { item: 'shaft' }, { item: 'nail', count: 2 }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a handle', verb: 'fitting a handle', baseTime: 5, stamina: 0.02, done: '' },
  { id: 'fit_hammer_head', category: 'Woodwork', result: 'hammer', inputs: [{ item: 'hammer_head' }, { item: 'shaft' }, { item: 'nail' }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a hammer shaft', verb: 'fitting a shaft', baseTime: 5, stamina: 0.02, done: '' },
  { id: 'fit_pickaxe_head', category: 'Woodwork', result: 'pickaxe', inputs: [{ item: 'pickaxe_head' }, { item: 'shaft' }, { item: 'nail', count: 2 }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a shaft', verb: 'fitting a shaft', baseTime: 5, stamina: 0.02, done: '' },
  { id: 'fit_knife_blade', category: 'Woodwork', result: 'butchering_knife', inputs: [{ item: 'knife_blade' }, { item: 'shaft' }, { item: 'nail', count: 2 }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a shaft', verb: 'fitting a shaft', baseTime: 5, stamina: 0.02, done: '' },
  { id: 'fit_sword_blade', category: 'Woodwork', result: 'sword', inputs: [{ item: 'sword_blade' }, { item: 'shaft' }, { item: 'nail', count: 2 }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a shaft', verb: 'fitting a shaft', baseTime: 5, stamina: 0.02, done: '' },
  // Fibre is spun on a spindle and woven on a loom; nothing shortcuts either.
  { id: 'make_rug', category: 'Cloth', result: 'rug', inputs: [{ item: 'cloth', count: 4 }, { item: 'yarn', count: 6 }], tool: 'needle', station: 'loom', skill: 'tailoring', label: 'Weave a rug', verb: 'weaving a rug', baseTime: 20, stamina: 0.04, difficulty: 20, done: '', spareOnFail: true },
  { id: 'make_composite_bow', category: 'Cloth', result: 'composite_bow', inputs: [{ item: 'tusk', count: 2 }, { item: 'sinew', count: 4 }, { item: 'shaft', count: 2 }, { item: 'rope', count: 1 }], tool: 'carving_knife', skill: 'bowyery', label: 'Lay up a composite bow', verb: 'laying up a composite bow', baseTime: 30, stamina: 0.06, difficulty: 46, done: '', spareOnFail: true },
  { id: 'make_scale_helm', category: 'Cloth', result: 'scale_helm', inputs: [{ item: 'dragon_scale', count: 3 }, { item: 'leather', count: 2 }, { item: 'ribbon', count: 1 }], tool: 'awl', skill: 'leatherworking', label: 'Rivet a scale helm', verb: 'riveting scale', baseTime: 22, stamina: 0.05, difficulty: 50, done: '', spareOnFail: true },
  { id: 'make_scale_cuirass', category: 'Cloth', result: 'scale_cuirass', inputs: [{ item: 'dragon_scale', count: 8 }, { item: 'leather', count: 5 }, { item: 'ribbon', count: 2 }], tool: 'awl', skill: 'leatherworking', label: 'Rivet a scale cuirass', verb: 'riveting scale', baseTime: 40, stamina: 0.08, difficulty: 58, done: '', spareOnFail: true },
  { id: 'make_scale_shawl', category: 'Cloth', result: 'scale_shawl', inputs: [{ item: 'dragon_scale', count: 5 }, { item: 'leather', count: 3 }, { item: 'ribbon', count: 1 }], tool: 'awl', skill: 'leatherworking', label: 'Rivet a scale shawl', verb: 'riveting scale', baseTime: 30, stamina: 0.06, difficulty: 54, done: '', spareOnFail: true },
  { id: 'make_scale_leggings', category: 'Cloth', result: 'scale_leggings', inputs: [{ item: 'dragon_scale', count: 6 }, { item: 'leather', count: 4 }, { item: 'ribbon', count: 2 }], tool: 'awl', skill: 'leatherworking', label: 'Rivet scale leggings', verb: 'riveting scale', baseTime: 34, stamina: 0.07, difficulty: 56, done: '', spareOnFail: true },
  { id: 'make_scale_boots', category: 'Cloth', result: 'scale_boots', inputs: [{ item: 'dragon_scale', count: 4 }, { item: 'leather', count: 3 }, { item: 'ribbon', count: 1 }], tool: 'awl', skill: 'leatherworking', label: 'Rivet scale boots', verb: 'riveting scale', baseTime: 26, stamina: 0.05, difficulty: 52, done: '', spareOnFail: true },
  { id: 'make_net', category: 'Cloth', result: 'fishing_net', inputs: [{ item: 'yarn', count: 12 }, { item: 'rope', count: 2 }], tool: 'needle', skill: 'ropemaking', label: 'Knot a net', verb: 'knotting a net', baseTime: 22, stamina: 0.05, difficulty: 24, done: '', spareOnFail: true },
  // Off the creel's own bill in `traps.ts`, which is what the help reads, so the two cannot differ.
  { id: 'make_creel', category: 'Cloth', result: 'creel', inputs: TRAPS.creel.bill.map(([item, count]) => ({ item, count })), skill: 'ropemaking', label: 'Weave a creel', verb: 'weaving a creel', baseTime: 16, stamina: 0.04, difficulty: 16, done: '', spareOnFail: true },
  { id: 'make_rope_tool', category: 'Woodwork', result: 'rope_tool', inputs: [{ item: 'plank' }, { item: 'shaft' }], tool: 'carving_knife', skill: 'carpentry', material: 'wood', label: 'Carve a rope tool', verb: 'carving a rope tool', baseTime: 7, stamina: 0.02, difficulty: 6, done: '' },
  { id: 'make_rope', category: 'Cloth', result: 'rope', inputs: [{ item: 'wemp', count: 4 }], tool: 'rope_tool', skill: 'ropemaking', label: 'Lay up a rope', verb: 'laying up a rope', baseTime: 9, stamina: 0.03, difficulty: 10, done: '', spareOnFail: true },
  { id: 'make_thick_rope', category: 'Cloth', result: 'thick_rope', inputs: [{ item: 'rope', count: 3 }], tool: 'rope_tool', skill: 'ropemaking', label: 'Lay up thick rope', verb: 'laying up thick rope', baseTime: 16, stamina: 0.05, difficulty: 28, done: '', spareOnFail: true },
  { id: 'spin_wool', category: 'Cloth', result: 'yarn', count: 2, inputs: [{ item: 'wool', count: 2 }], station: 'spindle', skill: 'tailoring', label: 'Spin into yarn', verb: 'spinning', baseTime: 6, stamina: 0.02, difficulty: 8, done: '', spareOnFail: true },
  { id: 'spin_cotton', category: 'Cloth', result: 'yarn', count: 2, inputs: [{ item: 'cotton', count: 2 }], station: 'spindle', skill: 'tailoring', label: 'Spin into yarn', verb: 'spinning', baseTime: 6, stamina: 0.02, difficulty: 10, done: '', spareOnFail: true },
  { id: 'spin_wemp', category: 'Cloth', result: 'yarn', count: 2, inputs: [{ item: 'wemp', count: 2 }], station: 'spindle', skill: 'tailoring', label: 'Spin into yarn', verb: 'spinning', baseTime: 6, stamina: 0.02, difficulty: 12, done: '', spareOnFail: true },
  { id: 'weave_cloth', category: 'Cloth', result: 'cloth', inputs: [{ item: 'yarn', count: 3 }], station: 'loom', skill: 'tailoring', label: 'Weave cloth', verb: 'weaving', baseTime: 9, stamina: 0.03, difficulty: 12, done: '', spareOnFail: true },
  { id: 'make_brush', category: 'Woodwork', result: 'brush', inputs: [{ item: 'plank' }, { item: 'nail', count: 3 }], tool: 'carving_knife', skill: 'animal_husbandry', material: 'wood', label: 'Set a brush', verb: 'setting a brush', baseTime: 4, stamina: 0.03, difficulty: 8, done: '', spareOnFail: true },
  { id: 'make_needle', category: 'Cloth', result: 'needle', count: 2, inputs: [{ item: 'bone' }], tool: 'carving_knife', skill: 'tailoring', label: 'Carve needles', verb: 'carving needles', baseTime: 6, stamina: 0.02, difficulty: 12, done: '', spareOnFail: true },
  { id: 'make_sack', category: 'Cloth', result: 'sack', inputs: [{ item: 'cloth', count: 2 }], tool: 'needle', skill: 'tailoring', label: 'Stitch a sack', verb: 'stitching a sack', baseTime: 7, stamina: 0.02, difficulty: 10, done: '', spareOnFail: true },
  { id: 'make_satchel', category: 'Cloth', result: 'satchel', inputs: [{ item: 'leather', count: 3 }, { item: 'ribbon', count: 1 }], tool: 'awl', skill: 'leatherworking', label: 'Stitch a satchel', verb: 'stitching a satchel', baseTime: 12, stamina: 0.03, difficulty: 18, done: '', spareOnFail: true },
  { id: 'make_backpack', category: 'Cloth', result: 'backpack', inputs: [{ item: 'leather', count: 6 }, { item: 'ribbon', count: 2 }], tool: 'awl', skill: 'leatherworking', label: 'Stitch a backpack', verb: 'stitching a backpack', baseTime: 18, stamina: 0.05, difficulty: 26, done: '', spareOnFail: true },
  { id: 'make_bandage', category: 'Cloth', result: 'bandage', count: 3, inputs: [{ item: 'cloth' }], tool: 'carving_knife', skill: 'first_aid', label: 'Cut into bandages', verb: 'cutting bandages', baseTime: 6, stamina: 0.02, difficulty: 8, done: '', spareOnFail: true },
  { id: 'make_awl', category: 'Cloth', result: 'awl', inputs: [{ item: 'bone' }], tool: 'carving_knife', skill: 'leatherworking', label: 'Carve an awl', verb: 'carving an awl', baseTime: 6, stamina: 0.02, difficulty: 12, done: '', spareOnFail: true },
  { id: 'make_bow_string', category: 'Cloth', result: 'bow_string', inputs: [{ item: 'yarn', count: 2 }], skill: 'bowyery', label: 'Twist a bowstring', verb: 'twisting a string', baseTime: 6, stamina: 0.02, difficulty: 14, done: '', spareOnFail: true },
  // Cloth armour: sewn from what the loom gives you.
  { id: 'make_wool_cap', category: 'Cloth', result: 'wool_cap', inputs: [{ item: 'cloth', count: 2 }], tool: SEW_TOOL, skill: 'tailoring', label: 'Sew a wool cap', verb: 'sewing a cap', baseTime: 10, stamina: 0.03, difficulty: 14, done: '' },
  { id: 'make_cloth_tunic', category: 'Cloth', result: 'cloth_tunic', inputs: [{ item: 'cloth', count: 4 }], tool: SEW_TOOL, skill: 'tailoring', label: 'Sew a cloth tunic', verb: 'sewing a tunic', baseTime: 14, stamina: 0.04, difficulty: 18, done: '' },
  { id: 'make_cloth_shawl', category: 'Cloth', result: 'cloth_shawl', inputs: [{ item: 'cloth', count: 2 }], tool: SEW_TOOL, skill: 'tailoring', label: 'Sew a cloth shawl', verb: 'sewing a shawl', baseTime: 10, stamina: 0.03, difficulty: 15, done: '' },
  { id: 'make_cloth_trousers', category: 'Cloth', result: 'cloth_trousers', inputs: [{ item: 'cloth', count: 3 }], tool: SEW_TOOL, skill: 'tailoring', label: 'Sew cloth trousers', verb: 'sewing trousers', baseTime: 12, stamina: 0.03, difficulty: 16, done: '' },
  { id: 'make_cloth_shoes', category: 'Cloth', result: 'cloth_shoes', inputs: [{ item: 'cloth', count: 2 }], tool: SEW_TOOL, skill: 'tailoring', label: 'Sew cloth shoes', verb: 'sewing shoes', baseTime: 9, stamina: 0.03, difficulty: 14, done: '' },
  // Leather, cut from hide with a knife.
  { id: 'make_leather_cap', category: 'Cloth', result: 'leather_cap', inputs: [{ item: 'leather', count: 2 }], tool: 'carving_knife', skill: 'leatherworking', label: 'Cut a leather cap', verb: 'working leather', baseTime: 11, stamina: 0.04, difficulty: 16, done: '', spareOnFail: true },
  { id: 'make_leather_jerkin', category: 'Cloth', result: 'leather_jerkin', inputs: [{ item: 'leather', count: 5 }], tool: 'carving_knife', skill: 'leatherworking', label: 'Cut a leather jerkin', verb: 'working leather', baseTime: 16, stamina: 0.05, difficulty: 22, done: '', spareOnFail: true },
  { id: 'make_leather_shawl', category: 'Cloth', result: 'leather_shawl', inputs: [{ item: 'leather', count: 3 }], tool: 'carving_knife', skill: 'leatherworking', label: 'Cut a leather shawl', verb: 'working leather', baseTime: 12, stamina: 0.04, difficulty: 19, done: '', spareOnFail: true },
  { id: 'make_leather_trousers', category: 'Cloth', result: 'leather_trousers', inputs: [{ item: 'leather', count: 4 }], tool: 'carving_knife', skill: 'leatherworking', label: 'Cut leather trousers', verb: 'working leather', baseTime: 14, stamina: 0.05, difficulty: 20, done: '', spareOnFail: true },
  { id: 'make_leather_boots', category: 'Cloth', result: 'leather_boots', inputs: [{ item: 'leather', count: 3 }], tool: 'carving_knife', skill: 'leatherworking', label: 'Cut leather boots', verb: 'working leather', baseTime: 13, stamina: 0.04, difficulty: 18, done: '', spareOnFail: true },
  // Fur, pelts stitched onto leather with an awl.
  { id: 'make_fur_hood', category: 'Cloth', result: 'fur_hood', inputs: [{ item: 'fur', count: 2 }, { item: 'leather', count: 1 }], tool: 'awl', skill: 'leatherworking', label: 'Stitch a fur hood', verb: 'stitching fur', baseTime: 13, stamina: 0.04, difficulty: 22, done: '', spareOnFail: true },
  { id: 'make_fur_vest', category: 'Cloth', result: 'fur_vest', inputs: [{ item: 'fur', count: 4 }, { item: 'leather', count: 3 }], tool: 'awl', skill: 'leatherworking', label: 'Stitch a fur vest', verb: 'stitching fur', baseTime: 18, stamina: 0.05, difficulty: 28, done: '', spareOnFail: true },
  { id: 'make_fur_cloak', category: 'Cloth', result: 'fur_cloak', inputs: [{ item: 'fur', count: 4 }, { item: 'leather', count: 1 }], tool: 'awl', skill: 'leatherworking', label: 'Stitch a fur cloak', verb: 'stitching fur', baseTime: 15, stamina: 0.04, difficulty: 25, done: '', spareOnFail: true },
  { id: 'make_fur_leggings', category: 'Cloth', result: 'fur_leggings', inputs: [{ item: 'fur', count: 3 }, { item: 'leather', count: 2 }], tool: 'awl', skill: 'leatherworking', label: 'Stitch fur leggings', verb: 'stitching fur', baseTime: 16, stamina: 0.05, difficulty: 26, done: '', spareOnFail: true },
  { id: 'make_fur_boots', category: 'Cloth', result: 'fur_boots', inputs: [{ item: 'fur', count: 2 }, { item: 'leather', count: 2 }], tool: 'awl', skill: 'leatherworking', label: 'Stitch fur boots', verb: 'stitching fur', baseTime: 14, stamina: 0.04, difficulty: 24, done: '', spareOnFail: true },
  // Vehicle parts. A wheel is a carpenter's piece; the metal in it is banded on.
  { id: 'make_large_wheel', category: 'Woodwork', result: 'large_wheel', inputs: [{ item: 'plank', count: 4 }, { item: 'shaft', count: 6 }, { item: 'ribbon', count: 1 }, { item: 'nail', count: 12 }], tool: 'mallet', skill: 'carpentry', material: 'wood', label: 'Build a large wheel', verb: 'building a wheel', baseTime: 16, stamina: 0.05, difficulty: 28, done: '', spareOnFail: true },
  { id: 'make_saddle', category: 'Cloth', result: 'saddle', inputs: [{ item: 'leather', count: 6 }, { item: 'plank', count: 2 }, { item: 'ribbon', count: 1 }, { item: 'nail', count: 8 }], tool: 'awl', skill: 'leatherworking', label: 'Stitch a saddle', verb: 'stitching a saddle', baseTime: 18, stamina: 0.05, difficulty: 26, done: '', spareOnFail: true },
  { id: 'make_bridle', category: 'Cloth', result: 'bridle', inputs: [{ item: 'leather', count: 3 }, { item: 'rope', count: 1 }, { item: 'ribbon', count: 1 }], tool: 'awl', skill: 'leatherworking', label: 'Stitch a bridle', verb: 'stitching a bridle', baseTime: 10, stamina: 0.03, difficulty: 18, done: '', spareOnFail: true },
  { id: 'make_yoke', category: 'Cloth', result: 'yoke', inputs: [{ item: 'shaft', count: 1 }, { item: 'leather', count: 2 }, { item: 'nail', count: 4 }], tool: 'awl', skill: 'leatherworking', material: 'wood', label: 'Stitch a yoke', verb: 'stitching a yoke', baseTime: 12, stamina: 0.04, difficulty: 18, done: '', spareOnFail: true },
  // Wildermon gear: a pack, a harness and barding in each of three sizes (`wildgear.ts`).
  ...GEAR_RECIPES,
  { id: 'make_cheese', category: 'Cooking', result: 'cheese', count: 3, inputs: [{ item: 'milk_bucket' }], tool: 'clay_bowl', skill: 'cooking', returns: [[WHEY_BUCKET, 1]], label: 'Press into cheese', verb: 'pressing cheese', baseTime: 14, stamina: 0.03, difficulty: 14, done: 'Whey left in the bucket.', spareOnFail: true },
  // Churned standing at a butter churn (`dairy.ts`), and the bucket comes back.
  { id: CHURN_BUTTER, category: 'Cooking', result: 'butter', count: BUTTER_PATS, inputs: [{ item: 'milk_bucket' }], station: BUTTER_CHURN, skill: 'cooking', returns: [['bucket', 1]], label: 'Churn butter', verb: 'churning butter', baseTime: 12, stamina: 0.04, difficulty: 12, done: '', spareOnFail: true },
  { id: 'make_padlock', category: 'Smelting', result: 'padlock', inputs: [{ item: 'ribbon', count: 2 }, { item: 'nail', count: 4 }], tool: 'hammer', station: 'smelter', skill: 'blacksmithing', material: 'metal', label: 'Forge a padlock', verb: 'forging a padlock', baseTime: 16, stamina: 0.05, difficulty: 28, done: 'Key cut when fitted.', spareOnFail: true },
  { id: 'make_lantern', category: 'Cloth', result: 'lantern', inputs: [{ item: 'ribbon', count: 4 }, { item: 'cloth', count: 2 }, { item: 'shaft' }], tool: 'hammer', skill: 'blacksmithing', label: 'Build a lantern', verb: 'building a lantern', baseTime: 18, stamina: 0.04, difficulty: 24, done: '', spareOnFail: true },
  { id: 'make_torch', category: 'Cloth', result: 'torch', inputs: [{ item: 'shaft' }, { item: 'cloth' }], skill: 'ropemaking', material: 'wood', label: 'Wind a torch', verb: 'winding a torch', baseTime: 5, stamina: 0.02, difficulty: 6, done: '', spareOnFail: true },
  { id: 'make_candle', category: 'Cloth', result: 'candle', count: CANDLE_DRAWN.count, inputs: CANDLE_DRAWN.inputs, skill: 'alchemy', label: 'Draw candles', verb: 'drawing candles', baseTime: 9, stamina: 0.02, difficulty: 10, done: '', spareOnFail: true },
  { id: 'make_work_post', category: 'Woodwork', result: 'work_post', inputs: [{ item: 'plank', count: 2 }, { item: 'shaft', count: 2 }, { item: 'nail', count: 4 }, { item: 'ribbon', count: 1 }], tool: 'mallet', skill: 'carpentry', material: 'wood', label: 'Build a work post', verb: 'building a work post', baseTime: 9, stamina: 0.04, difficulty: 16, done: '' },
  { id: 'make_bucket', category: 'Woodwork', result: 'bucket', inputs: [{ item: 'plank', count: 3 }, { item: 'nail', count: 6 }], tool: 'mallet', skill: 'carpentry', material: 'wood', label: 'Build a bucket', verb: 'building a bucket', baseTime: 7, stamina: 0.03, difficulty: 12, done: '' },
  // Weapons: a head from the anvil and a length of wood to put it on.
  { id: 'fit_short_sword_blade', category: 'Woodwork', result: 'short_sword', inputs: [{ item: 'short_sword_blade' }, { item: 'shaft' }, { item: 'nail', count: 2 }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a grip', verb: 'fitting a grip', baseTime: 6, stamina: 0.03, done: '' },
  { id: 'fit_long_sword_blade', category: 'Woodwork', result: 'long_sword', inputs: [{ item: 'long_sword_blade' }, { item: 'shaft', count: 2 }, { item: 'nail', count: 3 }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a grip', verb: 'fitting a grip', baseTime: 4, stamina: 0.04, done: '' },
  { id: 'fit_axe_head', category: 'Woodwork', result: 'battle_axe', inputs: [{ item: 'axe_head' }, { item: 'shaft', count: 2 }, { item: 'nail', count: 3 }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a haft', verb: 'fitting a haft', baseTime: 4, stamina: 0.04, done: '' },
  { id: 'fit_maul_head', category: 'Woodwork', result: 'maul', inputs: [{ item: 'maul_head' }, { item: 'shaft', count: 2 }, { item: 'nail', count: 4 }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a haft', verb: 'fitting a haft', baseTime: 4, stamina: 0.05, done: '' },
  { id: 'fit_spear_head', category: 'Woodwork', result: 'spear', inputs: [{ item: 'spear_head' }, { item: 'shaft', count: 2 }, { item: 'nail', count: 2 }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a shaft', verb: 'fitting a shaft', baseTime: 6, stamina: 0.03, done: '' },
  { id: 'make_hunting_knife', category: 'Woodwork', result: 'hunting_knife', inputs: [{ item: 'knife_blade' }, { item: 'shaft' }, { item: 'nail' }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a grip', verb: 'fitting a grip', baseTime: 5, stamina: 0.02, done: '' },
  /*
   * And the three handles that were never written down. A blade comes out of
   * a mould and a tool comes off the bench; these three had the first half and
   * not the second, so the saw, the trowel and the carving knife you came
   * ashore with were the only ones there would ever be.
   */
  { id: 'make_carving_knife', category: 'Woodwork', result: 'carving_knife', inputs: [{ item: 'knife_blade' }, { item: 'shaft' }, { item: 'nail' }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a carving grip', verb: 'fitting a grip', baseTime: 5, stamina: 0.02, done: '' },
  { id: 'fit_saw_blade', category: 'Woodwork', result: 'saw', inputs: [{ item: 'saw_blade' }, { item: 'shaft' }, { item: 'nail', count: 2 }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a saw handle', verb: 'fitting a handle', baseTime: 6, stamina: 0.02, done: '' },
  { id: 'fit_trowel_blade', category: 'Woodwork', result: 'trowel', inputs: [{ item: 'trowel_blade' }, { item: 'shaft' }, { item: 'nail' }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a trowel handle', verb: 'fitting a handle', baseTime: 5, stamina: 0.02, done: '' },
  { id: 'make_club', category: 'Woodwork', result: 'club', inputs: [{ item: 'log' }], tool: 'carving_knife', skill: 'carpentry', material: 'wood', label: 'Carve a club', verb: 'carving a club', baseTime: 7, stamina: 0.04, difficulty: 8, done: '' },
  { id: 'make_wooden_shield', category: 'Woodwork', result: 'wooden_shield', inputs: [{ item: 'plank', count: 4 }, { item: 'nail', count: 8 }], tool: 'mallet', skill: 'carpentry', material: 'wood', label: 'Build a wooden shield', verb: 'building a shield', baseTime: 11, stamina: 0.05, difficulty: 16, done: '' },
  { id: 'make_metal_shield', category: 'Woodwork', result: 'metal_shield', inputs: [{ item: 'shield_boss' }, { item: 'plank', count: 3 }, { item: 'nail', count: 8 }], tool: 'mallet', skill: 'carpentry', material: 'metal', label: 'Build a metal shield', verb: 'building a shield', baseTime: 13, stamina: 0.06, difficulty: 20, done: '' },
  // Bows and arrows.
  { id: 'make_short_bow', category: 'Woodwork', result: 'short_bow', inputs: [{ item: 'shaft', count: 2 }, { item: 'bow_string' }], tool: 'carving_knife', skill: 'bowyery', material: 'wood', wood: 'Willow', label: 'Tiller a short bow', verb: 'tillering a bow', baseTime: 12, stamina: 0.04, difficulty: 16, done: '', spareOnFail: true },
  { id: 'make_medium_bow', category: 'Woodwork', result: 'medium_bow', inputs: [{ item: 'shaft', count: 3 }, { item: 'bow_string' }], tool: 'carving_knife', skill: 'bowyery', material: 'wood', wood: 'Birch', label: 'Tiller a medium bow', verb: 'tillering a bow', baseTime: 15, stamina: 0.05, difficulty: 22, done: '', spareOnFail: true },
  { id: 'make_long_bow', category: 'Woodwork', result: 'long_bow', inputs: [{ item: 'shaft', count: 4 }, { item: 'bow_string' }], tool: 'carving_knife', skill: 'bowyery', material: 'wood', wood: 'Oak', label: 'Tiller a long bow', verb: 'tillering a bow', baseTime: 18, stamina: 0.06, difficulty: 30, done: '', spareOnFail: true },
  { id: 'make_javelin', category: 'Woodwork', result: 'javelin', inputs: [{ item: 'shaft', count: 2 }, { item: 'arrow_head', count: 1 }], tool: 'carving_knife', skill: 'fletching', material: 'metal', label: 'Shave a javelin', verb: 'shaving a javelin', baseTime: 7, stamina: 0.03, difficulty: 10, done: '', spareOnFail: true },
  { id: 'fit_throwing_axe', category: 'Woodwork', result: 'throwing_axe', inputs: [{ item: 'hatchet_head' }, { item: 'shaft' }, { item: 'nail' }], tool: FIT_TOOL, skill: 'carpentry', qlFromInputs: true,  material: 'metal', label: 'Fit a short haft', verb: 'fitting a short haft', baseTime: 6, stamina: 0.03, done: '' },
  { id: 'make_arrows', category: 'Woodwork', result: 'arrow', count: 3, inputs: [{ item: 'shaft' }, { item: 'arrow_head', count: 3 }, { item: 'feather', count: 3 }], tool: 'carving_knife', skill: 'fletching', material: 'metal', label: 'Fletch arrows', verb: 'fletching', baseTime: 4, stamina: 0.03, difficulty: 12, done: '', spareOnFail: true },
  { id: 'make_broadhead_arrows', category: 'Woodwork', result: 'broadhead_arrow', count: 3, inputs: [{ item: 'shaft' }, { item: 'arrow_head', count: 6 }, { item: 'feather', count: 3 }], tool: 'carving_knife', skill: 'fletching', material: 'metal', label: 'Fletch broadhead arrows', verb: 'fletching', baseTime: 10, stamina: 0.03, difficulty: 18, done: '', spareOnFail: true },
  { id: 'make_bodkin_arrows', category: 'Woodwork', result: 'bodkin_arrow', count: 3, inputs: [{ item: 'shaft' }, { item: 'arrow_head', count: 3 }, { item: 'feather', count: 3 }], tool: 'carving_knife', skill: 'fletching', material: 'metal', label: 'Fletch bodkin arrows', verb: 'fletching', baseTime: 10, stamina: 0.03, difficulty: 26, done: '', spareOnFail: true },
  { id: 'make_blunt_arrows', category: 'Woodwork', result: 'blunt_arrow', count: 3, inputs: [{ item: 'shaft' }, { item: 'feather', count: 3 }], tool: 'carving_knife', skill: 'fletching', material: 'wood', label: 'Fletch blunt arrows', verb: 'fletching', baseTime: 6, stamina: 0.02, difficulty: 6, done: '', spareOnFail: true },
  // Alchemy: ashes leached in water, and what lye is for.
  // One ash a litre of the bucket's water (`LYE_ASH_PER_LITRE`); a barrel of water is leached in place (`leach_lye`).
  { id: 'make_lye', category: 'Alchemy', result: 'lye_bucket', inputs: [{ item: 'water_bucket' }, { item: 'ash', count: lyeAshFor(BUCKET_LITRES) }], skill: 'alchemy', label: 'Leach into lye', verb: 'making lye', baseTime: 12, stamina: 0.03, difficulty: LYE_DIFFICULTY, done: '', spareOnFail: true },
  { id: 'tan_hide', category: 'Alchemy', result: 'leather', inputs: [{ item: 'hide' }, { item: 'lye_bucket', litres: TAN_LYE }], tool: 'carving_knife', skill: 'leatherworking', label: 'Tan in lye', verb: 'tanning a hide', baseTime: 14, stamina: 0.05, difficulty: 16, done: '', spareOnFail: true },
  // Writing: reed beds into paper, and what is written on it.
  // Pressed standing at a paper press, as cloth is woven at a loom (`enchant.ts`).
  { id: 'make_papyrus', category: 'Writing', result: 'papyrus', count: 3, inputs: [{ item: 'reed', count: 4 }, { item: 'water_bucket', litres: 3 }], station: PAPER_PRESS, skill: 'papyrusmaking', label: 'Press into papyrus', verb: 'pressing papyrus', baseTime: 13, stamina: 0.04, difficulty: 16, done: '', spareOnFail: true },
  { id: 'make_ink', category: 'Writing', result: 'ink', count: 2, inputs: [{ item: 'gland' }, { item: 'ash', count: 2 }, { item: 'water_bucket', litres: 2 }], skill: 'alchemy', label: 'Grind into ink', verb: 'grinding ink', baseTime: 11, stamina: 0.03, difficulty: 20, done: '', spareOnFail: true },
  /*
   * An enchantment scroll, one to each enchantment there is (`enchant.ts`):
   * papyrus and motes, rolled on enchanting. A scroll that fails loses its
   * motes and damages its sheet (`scrollFails`); one that comes off is never
   * better than the sheet it was written on.
   */
  ...ENCHANTMENT_LIST.map((e): Recipe => ({
    // Every one shut until its Formula is read (`bookOf`, `recipebook.ts`).
    id: `make_${e.scroll}`, category: 'Enchanting', locked: true, result: e.scroll,
    inputs: [{ item: 'papyrus', count: SCROLL_SHEETS }, ...e.motes.map(([item, count]) => ({ item, count }))],
    skill: ENCHANTING, label: `Write ${article(e.name)}${e.name} scroll`, verb: 'writing a scroll', baseTime: 12, stamina: 0.03, difficulty: SCROLL_DIFFICULTY,
    note: 'QL at most the papyrus QL',
    done: '',
    fail: `${e.motes.reduce((n, [, k]) => n + k, 0)} motes lost.`,
  })),
  { id: 'make_book', category: 'Writing', result: 'book', inputs: [{ item: 'papyrus', count: 6 }, { item: 'leather', count: 2 }, { item: 'ink' }], tool: 'needle', skill: 'papyrusmaking', label: 'Write and bind a book', verb: 'binding a book', baseTime: 26, stamina: 0.07, difficulty: 28, done: '', spareOnFail: true },
  { id: 'make_thatch', category: 'Clay & thatch', result: 'thatch', inputs: [{ item: 'mixed_grass', count: 2 }], skill: 'carpentry', label: 'Bundle into thatch', verb: 'bundling thatch', baseTime: 3, stamina: 0.02, done: '' },
  { id: 'make_clay_bowl', category: 'Clay & thatch', result: 'unfired_clay_bowl', inputs: [{ item: 'clay' }], tool: 'trowel', skill: 'pottery', label: 'Shape a bowl', verb: 'shaping a bowl', baseTime: 6, stamina: 0.02, difficulty: 8, done: 'Fire in a kiln.' },
  // Cooking. Everything here needs a lit campfire to work at.
  { id: 'cook_meat', category: 'Cooking', result: 'cooked_meat', inputs: [{ item: 'meat' }], station: 'campfire', skill: 'cooking', label: 'Cook over the fire', verb: 'cooking', baseTime: 4, stamina: 0.02, difficulty: 6, done: '', spareOnFail: true },
  { id: 'bake_potato', category: 'Cooking', result: 'baked_potato', inputs: [{ item: 'potato' }], station: 'campfire', skill: 'cooking', label: 'Bake in the embers', verb: 'baking', baseTime: 7, stamina: 0.02, done: '' },
  { id: 'roast_onion', category: 'Cooking', result: 'roast_onion', inputs: [{ item: 'onion' }], station: 'campfire', skill: 'cooking', label: 'Roast over the fire', verb: 'roasting', baseTime: 6, stamina: 0.02, done: '' },
  { id: 'roast_nuts', category: 'Cooking', result: 'roast_nuts', inputs: [{ item: 'nuts' }], station: 'campfire', skill: 'cooking', label: 'Roast the nuts', verb: 'roasting nuts', baseTime: 4, stamina: 0.01, done: '' },
  // A lotus seed head's seeds (`watergarden.ts`), a handful at a time.
  { id: 'roast_lotus_seeds', category: 'Cooking', result: 'roast_lotus_seeds', inputs: [{ item: 'lotus_seed', count: 3 }], station: 'campfire', skill: 'cooking', label: 'Roast lotus seeds', verb: 'roasting lotus seeds', baseTime: 4, stamina: 0.01, done: '' },
  { id: 'make_compote', category: 'Cooking', result: 'berry_compote', inputs: [{ item: 'blueberry', count: 3 }], tool: 'clay_bowl', station: 'campfire', skill: 'cooking', label: 'Stew into compote', verb: 'stewing berries', baseTime: 10, stamina: 0.02, done: '' },
  { id: 'fry_meat', category: 'Cooking', result: 'cooked_meat', count: 2, inputs: [{ item: 'meat', count: 2 }], tool: 'frying_pan', station: 'campfire', skill: 'cooking', label: 'Fry in the pan', verb: 'frying', baseTime: 9, stamina: 0.02, done: '' },
  { id: 'make_pottage', category: 'Cooking', result: 'pottage', count: 2, inputs: [{ item: 'cabbage' }, { item: 'carrot' }, { item: 'wheat' }], tool: 'clay_pot', station: 'campfire', skill: 'cooking', label: 'Simmer a pottage', verb: 'simmering a pottage', baseTime: 14, stamina: 0.03, difficulty: 8, done: '', spareOnFail: true },
  { id: 'make_preserves', category: 'Cooking', result: 'preserves', count: 2, inputs: [{ item: 'strawberry', count: 2 }, { item: 'raspberry', count: 2 }], tool: 'clay_jar', station: 'campfire', skill: 'cooking', label: 'Put up preserves', verb: 'putting up preserves', baseTime: 12, stamina: 0.02, difficulty: 10, done: '', spareOnFail: true },
  { id: 'make_flour', category: 'Cooking', result: 'flour', inputs: [{ item: 'wheat', count: 2 }], tool: 'quern', skill: 'milling', label: 'Grind into flour', verb: 'grinding flour', baseTime: 9, stamina: 0.05, difficulty: 10, done: '', spareOnFail: true },
  { id: 'make_cornmeal', category: 'Cooking', result: 'cornmeal', inputs: [{ item: 'corn', count: 2 }], tool: 'quern', skill: 'milling', label: 'Grind into cornmeal', verb: 'grinding cornmeal', baseTime: 9, stamina: 0.05, difficulty: 12, done: '', spareOnFail: true },
  { id: 'make_dough', category: 'Cooking', result: 'dough', count: 2, inputs: [{ item: 'flour', count: 2 }, { item: 'water_bucket', litres: 2 }], skill: 'cooking', label: 'Work into dough', verb: 'working dough', baseTime: 4, stamina: 0.04, difficulty: 6, done: '', spareOnFail: true },
  { id: 'bake_bread', category: 'Cooking', result: 'bread', inputs: [{ item: 'dough' }], station: 'campfire', skill: 'cooking', label: 'Bake on the stone', verb: 'baking bread', baseTime: 12, stamina: 0.03, difficulty: 10, done: '', spareOnFail: true },
  { id: 'make_porridge', category: 'Cooking', result: 'porridge', count: 2, inputs: [{ item: 'cornmeal' }, { item: 'water_bucket', litres: 2 }], tool: 'clay_bowl', station: 'campfire', skill: 'cooking', label: 'Boil into porridge', verb: 'boiling porridge', baseTime: 10, stamina: 0.03, difficulty: 8, done: '', spareOnFail: true },
  { id: 'make_fishing_rod', category: 'Woodwork', result: 'fishing_rod', inputs: [{ item: 'shaft', count: 2 }, { item: 'bow_string' }, { item: 'ribbon' }], tool: 'carving_knife', skill: 'carpentry', material: 'wood', label: 'Splice a fishing rod', verb: 'splicing a rod', baseTime: 10, stamina: 0.03, difficulty: 14, done: '' },
  { id: 'bake_pastry', category: 'Cooking', result: 'pastry', count: 2, inputs: [{ item: 'dough' }, { item: 'butter', count: 2 }], station: 'campfire', skill: 'cooking', label: 'Bake pastry', verb: 'baking pastry', baseTime: 12, stamina: 0.03, difficulty: 14, done: '', spareOnFail: true },
  { id: 'make_apple_pie', category: 'Cooking', result: 'apple_pie', count: 2, inputs: [{ item: 'dough' }, { item: 'apple', count: 4 }], tool: 'clay_bowl', station: 'campfire', skill: 'cooking', label: 'Bake an apple pie', verb: 'baking a pie', baseTime: 18, stamina: 0.03, difficulty: 20, done: '', spareOnFail: true },
  { id: 'make_cherry_preserves', category: 'Cooking', locked: true, title: 'Cherry preserves', result: 'cherry_preserves', count: 2, inputs: [{ item: 'cherry', count: 12 }], tool: 'clay_bowl', station: 'campfire', skill: 'cooking', label: 'Preserve cherries', verb: 'preserving cherries', baseTime: 14, stamina: 0.03, difficulty: 14, done: '', spareOnFail: true },
  { id: 'press_olives', category: 'Cooking', result: 'olive_oil', count: 2, inputs: [{ item: 'olive', count: 10 }], tool: 'quern', skill: 'milling', label: 'Press into oil', verb: 'pressing olives', baseTime: 16, stamina: 0.05, difficulty: 18, done: '', spareOnFail: true },
  { id: 'make_broth', category: 'Cooking', result: 'broth', count: 2, inputs: [{ item: 'bone', count: 2 }, { item: 'water_bucket', litres: 2 }], tool: 'clay_pot', station: 'campfire', skill: 'cooking', label: 'Boil a broth', verb: 'boiling a broth', baseTime: 12, stamina: 0.03, difficulty: 10, done: '', spareOnFail: true, perk: 'broth' },
  { id: 'make_cottage_pie', category: 'Cooking', locked: true, result: 'cottage_pie', count: 2, inputs: [{ item: 'meat', count: 2 }, { item: 'potato', count: 2 }, { item: 'carrot' }, { item: 'onion' }, { item: 'corn' }, { item: 'flour' }], tool: 'clay_bowl', station: 'campfire', skill: 'cooking', label: 'Bake a cottage pie', verb: 'baking a cottage pie', baseTime: 20, stamina: 0.03, difficulty: 22, done: '', spareOnFail: true },
  { id: 'make_stew', category: 'Cooking', result: 'stew', inputs: [{ item: 'cooked_meat' }, { item: 'potato' }, { item: 'onion' }], tool: 'clay_bowl', station: 'campfire', skill: 'cooking', label: 'Simmer a stew', verb: 'simmering a stew', baseTime: 16, stamina: 0.03, difficulty: 10, done: '', spareOnFail: true },
  // A stone goes into a plain casting with a file. The piece takes the stone's name, the way a chest takes its wood, and the rarer the stone the harder the seating.
  { id: 'set_focus', category: 'Jewellery', result: 'focus', inputs: [{ item: 'gem' }, { item: 'silver_lump' }], tool: 'file', skill: 'jewellery', material: 'gem', label: 'Set a focus', verb: 'setting a focus', baseTime: 14, stamina: 0.04, difficulty: 20, done: '', spareOnFail: true },
  { id: 'set_ring', category: 'Jewellery', result: 'jewelled_ring', inputs: [{ item: 'gem' }, { item: 'ring' }], tool: 'file', skill: 'jewellery', material: 'gem', label: 'Set in a ring', verb: 'setting a stone', baseTime: 10, stamina: 0.03, difficulty: 10, done: '' },
  { id: 'set_pendant', category: 'Jewellery', result: 'jewelled_pendant', inputs: [{ item: 'gem' }, { item: 'pendant' }], tool: 'file', skill: 'jewellery', material: 'gem', label: 'Set in a pendant', verb: 'setting a stone', baseTime: 10, stamina: 0.03, difficulty: 12, done: '' },
  ...[],
];

/**
 * Every mould is fired from sand at a smelter; the table decides the rest.
 *
 * Each one says what it casts and how many of them a filling makes, so a
 * search for the piece finds the mould that is the only way to one. Reported
 * as a hole in the game -- "is there no crafting recipe for Big Axle?" -- and
 * it was never a hole: an axle is cast, and the word "axle" appeared nowhere
 * in the book except in the name of the mould, which nobody thinks to look
 * for. The piece, its count and its metal all come off the mould's own row,
 * so none of this can say something the table does not.
 *
 * Every mould is formed by blacksmithing, whatever it casts: asked, "mould
 * QLs when formed should be based off blacksmithing level". The QL is the
 * smith's (`productQl`, the island's `product_ql`) and never the sand's; what
 * the mould casts is beaten true afterwards by the trade its row names.
 */
const MOULD_RECIPES: Recipe[] = MOULDS.map((m) => ({
  id: `make_${m.id}`,
  category: 'Smelting' as RecipeCategory,
  result: m.id,
  inputs: [{ item: 'sand', count: m.sand }],
  station: 'smelter' as Station,
  tool: SMITH_TOOL,
  skill: MOULD_SKILL,
  label: `Fire ${/^[aeiou]/i.test(m.name) ? 'an' : 'a'} ${m.name.toLowerCase()}`,
  note: `Casts ${(m.per ?? 1) > 1 ? `${m.per} × ` : ''}${lower(m.makes)} from ${m.lumps} × metal lump, poured at a smelter${castWhole(m) ? '' : ', smithed at an anvil'}${
    m.also ? ` with ${m.also.count} × ${lower(m.also.item)}` : ''}`,
  verb: 'firing a mould',
  baseTime: 8 + m.sand,
  stamina: 0.03,
  difficulty: Math.round(m.difficulty * 0.6),
  done: '',
  spareOnFail: true,
}));

const SMELTER_RECIPES: Recipe[] = [
  /*
   * Glass, at a hot smelter and by its own trade. Sand is melted down into
   * lumps; a lump is blown and flattened into the panel a window, a bay and a
   * glasshouse roof are glazed with; sand goes straight to a bottle; and a gem
   * ground into the melt colours a batch of the panes stained glass is laid in.
   * A failed go damages what went in, the gem with the rest, as every
   * failed go does (`faildamage.ts`).
   */
  { id: 'make_glass', category: 'Glassblowing', result: 'glass_lump', count: 2, inputs: [{ item: 'sand', count: 3 }], station: 'smelter', skill: 'glassblowing', label: 'Melt into glass', verb: 'melting glass', baseTime: 12, stamina: 0.03, difficulty: 10, done: '', spareOnFail: true },
  { id: 'make_glass_panel', category: 'Glassblowing', result: 'glass', inputs: [{ item: 'glass_lump' }], station: 'smelter', skill: 'glassblowing', label: 'Blow a glass panel', verb: 'blowing a panel', baseTime: 10, stamina: 0.03, difficulty: 16, done: '', spareOnFail: true },
  { id: 'make_bottle', category: 'Glassblowing', result: 'bottle', inputs: [{ item: 'sand', count: 2 }], station: 'smelter', skill: 'glassblowing', label: 'Blow a bottle', verb: 'blowing a bottle', baseTime: 10, stamina: 0.03, difficulty: 20, done: '', spareOnFail: true },
  { id: 'make_stained_glass', category: 'Glassblowing', result: 'stained_glass_pane', count: 20, inputs: [{ item: 'gem' }, { item: 'sand', count: 4 }], station: 'smelter', skill: 'glassblowing', label: 'Make stained glass', verb: 'making stained glass', baseTime: 16, stamina: 0.04, difficulty: 26, done: '' },
  { id: 'make_bronze', category: 'Smelting', result: 'bronze_lump', count: 4, inputs: [{ item: 'copper_lump', count: 3 }, { item: 'tin_lump', count: 1 }], station: 'smelter', skill: 'smelting', qlFromInputs: true, label: 'Mix bronze', verb: 'mixing an alloy', baseTime: 10, stamina: 0.03, difficulty: 12, done: '', spareOnFail: true },
  { id: 'make_steel', category: 'Smelting', result: 'steel_lump', count: 3, inputs: [{ item: 'iron_lump', count: 3 }, { item: 'coal', count: 1 }], station: 'smelter', skill: 'smelting', qlFromInputs: true, label: 'Make steel', verb: 'making steel', baseTime: 14, stamina: 0.04, difficulty: 20, done: '', spareOnFail: true },
  { id: 'make_brass', category: 'Smelting', result: 'brass_lump', count: 4, inputs: [{ item: 'copper_lump', count: 3 }, { item: 'zinc_lump', count: 1 }], station: 'smelter', skill: 'smelting', qlFromInputs: true, label: 'Mix brass', verb: 'mixing an alloy', baseTime: 10, stamina: 0.03, difficulty: 12, done: '', spareOnFail: true },
  { id: 'make_pewter', category: 'Smelting', result: 'pewter_lump', count: 4, inputs: [{ item: 'tin_lump', count: 3 }, { item: 'lead_lump', count: 1 }], station: 'smelter', skill: 'smelting', qlFromInputs: true, label: 'Mix pewter', verb: 'mixing an alloy', baseTime: 10, stamina: 0.03, difficulty: 10, done: '', spareOnFail: true },
  { id: 'make_electrum', category: 'Smelting', result: 'electrum_lump', count: 4, inputs: [{ item: 'silver_lump', count: 2 }, { item: 'gold_lump', count: 2 }], station: 'smelter', skill: 'smelting', qlFromInputs: true, label: 'Mix electrum', verb: 'mixing an alloy', baseTime: 10, stamina: 0.03, difficulty: 18, done: '', spareOnFail: true },
  // Fire-tempered steel (`volcano.ts`): steel and sulfur, at a smelter on Volcano Isle only.
  { id: FIRE_STEEL_RECIPE, category: 'Smelting', result: `${FIRE_STEEL}_lump`, count: 2, inputs: [{ item: 'steel_lump', count: 2 }, { item: SULFUR, count: 1 }], station: 'smelter', isle: VOLCANO, skill: 'smelting', qlFromInputs: true, label: 'Temper steel with sulfur', verb: 'tempering steel', baseTime: 16, stamina: 0.04, difficulty: 30, done: '', spareOnFail: true },
];

/**
 * The quern presses fruit as well as olives. Asked for: ten of any fruit
 * into a bucket of juice, and twenty apples or pears straight into a bucket
 * of cider with no barrel and no waiting. One bucket, where the barrel
 * would have made three from the same fruit and fifteen litres of water: a
 * quicker cider and a dearer one. The bucket goes in with the fruit and
 * comes out full; a spoiled press hands it back empty.
 */
const FRUITS: string[] = TREE_DEFS.map((t) => t.fruit).filter((f): f is string => !!f);
const PRESS_RECIPES: Recipe[] = [
  ...FRUITS.map((fruit): Recipe => ({
    id: `press_${fruit}_juice`,
    category: 'Cooking' as RecipeCategory,
    result: 'juice_bucket',
    inputs: [{ item: fruit, count: 10 }, { item: 'bucket' }],
    tool: 'quern',
    skill: 'milling',
    label: 'Press into juice',
    verb: 'pressing juice',
    baseTime: 12,
    stamina: 0.04,
    difficulty: 10,
    done: '',
    spareOnFail: true,
  })),
  ...['apple', 'pear'].map((fruit): Recipe => ({
    id: `press_${fruit}_cider`,
    category: 'Cooking' as RecipeCategory,
    result: 'cider_bucket',
    inputs: [{ item: fruit, count: 20 }, { item: 'bucket' }],
    tool: 'quern',
    skill: 'milling',
    label: 'Press into cider',
    verb: 'pressing cider',
    baseTime: 20,
    stamina: 0.05,
    difficulty: 18,
    done: '',
    spareOnFail: true,
  })),
];

/**
 * A Cook's Distil: three buckets of one brew boiled off over a fire into one
 * of spirit, whose knack outlasts the brew's (`knack` on the spirit), and two
 * of the buckets back empty.
 */
export const DISTIL_BUCKETS = 3;
const DISTIL_RECIPES: Recipe[] = BREWS.map((b): Recipe => ({
  id: `distil_${b.id}`,
  category: 'Cooking',
  result: 'spirit_bucket',
  inputs: [{ item: `${b.id}_bucket`, count: DISTIL_BUCKETS }],
  tool: 'clay_pot',
  station: 'campfire',
  skill: 'brewing',
  returns: [['bucket', DISTIL_BUCKETS - 1]],
  label: `Distil ${b.name.toLowerCase()}`,
  verb: 'distilling',
  baseTime: 20,
  stamina: 0.04,
  difficulty: 20,
  done: '',
  spareOnFail: true,
  perk: 'distil',
}));
RECIPES.push(...MOULD_RECIPES, ...SMELTER_RECIPES, ...PRESS_RECIPES, ...DISTIL_RECIPES);

/**
 * The obsidian set (`gear.ts` OBSIDIAN_PIECES): obsidian riveted onto a leather backing at an anvil, platesmithing, with
 * a hammer. Obsidian, and leather, per piece; the difficulty each.
 */
export const OBSIDIAN_ARMOUR: Readonly<Record<string, { obsidian: number; leather: number; difficulty: number; time: number }>> = {
  obsidian_helm: { obsidian: 4, leather: 2, difficulty: 60, time: 24 },
  obsidian_cuirass: { obsidian: 10, leather: 5, difficulty: 70, time: 42 },
  obsidian_shawl: { obsidian: 6, leather: 3, difficulty: 64, time: 32 },
  obsidian_leggings: { obsidian: 8, leather: 4, difficulty: 66, time: 36 },
  obsidian_boots: { obsidian: 5, leather: 3, difficulty: 62, time: 28 },
};
const OBSIDIAN_ARMOUR_RECIPES: Recipe[] = Object.entries(OBSIDIAN_ARMOUR).map(([id, a]) => ({
  id: `make_${id}`, category: 'Smelting' as RecipeCategory, result: id,
  inputs: [{ item: 'obsidian', count: a.obsidian }, { item: 'leather', count: a.leather }],
  tool: SMITH_TOOL, station: 'anvil' as Station, skill: 'platesmithing',
  label: `Rivet ${/s$/.test(id) ? '' : 'an '}${lower(id)}`, verb: 'riveting obsidian', baseTime: a.time, stamina: 0.06, difficulty: a.difficulty, done: '', spareOnFail: true,
}));
/**
 * The tools and weapons knapped whole from obsidian, its edge or point flaked with a chisel, stonecutting: the item made
 * (of `OBSIDIAN`, `materials.ts`), the obsidian it takes, and the haft or grip it is set in. Difficulty and time by the
 * obsidian: `KNAP_DIFFICULTY` and `KNAP_PER` more for each piece.
 */
export const KNAPPED: Readonly<Record<string, { obsidian: number; grip: string; grips?: number }>> = {
  hatchet: { obsidian: 2, grip: 'shaft' },
  pickaxe: { obsidian: 3, grip: 'shaft' },
  shovel: { obsidian: 3, grip: 'shaft' },
  saw: { obsidian: 3, grip: 'plank' },
  carving_knife: { obsidian: 1, grip: 'leather' },
  butchering_knife: { obsidian: 1, grip: 'leather' },
  sickle: { obsidian: 2, grip: 'shaft' },
  hammer: { obsidian: 3, grip: 'shaft' },
  chisel: { obsidian: 1, grip: 'leather' },
  hunting_knife: { obsidian: 1, grip: 'leather' },
  short_sword: { obsidian: 3, grip: 'leather' },
  sword: { obsidian: 4, grip: 'leather' },
  long_sword: { obsidian: 5, grip: 'leather', grips: 2 },
  battle_axe: { obsidian: 4, grip: 'shaft' },
  maul: { obsidian: 5, grip: 'shaft' },
  spear: { obsidian: 2, grip: 'shaft' },
  javelin: { obsidian: 1, grip: 'shaft' },
  throwing_axe: { obsidian: 2, grip: 'shaft' },
};
export const KNAP_DIFFICULTY = 34;
export const KNAP_PER = 6;
export const knapRecipeId = (id: string): string => `knap_obsidian_${id}`;
const KNAP_RECIPES: Recipe[] = Object.entries(KNAPPED).map(([id, k]) => ({
  id: knapRecipeId(id), category: 'Stonework' as RecipeCategory, result: id,
  inputs: [{ item: 'obsidian', count: k.obsidian }, { item: k.grip, count: k.grips ?? 1 }],
  tool: 'chisel', skill: 'stonecutting', extra: OBSIDIAN, title: `Obsidian ${lower(id)}`,
  label: `Knap an obsidian ${lower(id)}`, verb: 'knapping obsidian', baseTime: 6 + KNAP_PER * k.obsidian / 2, stamina: 0.04,
  difficulty: KNAP_DIFFICULTY + KNAP_PER * k.obsidian, done: '', spareOnFail: true,
}));
RECIPES.push(...OBSIDIAN_ARMOUR_RECIPES, ...KNAP_RECIPES);

/** A piece's name in lower case, a lone capital kept: Body A, Body B (`STAND_BODY`). */
const pieceWord = (name: string): string => name.split(' ').map((w) => (/^[A-Z]$/.test(w) ? w : w.toLowerCase())).join(' ');
/** The pieces of furniture, each nailed together by a fine carpenter; a grave is dug by dying, a lair is the island's and a trophy comes out of a lair's hoard: none built. */
const FURNITURE_RECIPES: Recipe[] = FURNITURE.filter((f) => !f.grave && !f.lair && !f.lairChest && !f.trophy && !f.outcrop).map((f) => ({
  id: `make_${f.id}`,
  category: 'Furniture' as RecipeCategory,
  result: f.id,
  inputs: f.bill.map(([item, count]) => ({ item, count })),
  // Blown at a smelter, a piece takes no tool, as glass does (`obsidian.ts`).
  ...(f.tool || f.station !== 'smelter' ? { tool: f.tool ?? 'mallet' } : {}),
  skill: f.skill ?? 'fine_carpentry',
  // A carpenter's piece is of the wood it is built from; a mason's is brick, and a tailor's cloth.
  material: f.material ?? (f.skill === 'masonry' || f.skill === 'tailoring' || f.skill === 'fishing' || f.skill === 'ropemaking' || f.skill === 'pottery' || f.skill === 'forestry' || f.skill === 'stonecutting'
    || f.skill === 'blacksmithing' || f.skill === 'glassblowing' || f.skill === 'jewellery' ? undefined : ('wood' as const)),
  ...(f.deed ? { deed: true } : {}),
  ...(f.perk ? { perk: f.perk } : {}),
  // A woven rug at a loom (`decor.ts`).
  ...(f.station ? { station: f.station } : {}),
  label: `Build ${pieceWord(f.name)}`,
  verb: `building ${/^[aeiou]/i.test(f.name) ? 'an' : 'a'} ${pieceWord(f.name)}`,
  baseTime: f.time,
  stamina: 0.05,
  difficulty: f.difficulty,
  // A boat takes a share of its rope's QL into its own (`ropework.ts`).
  ...(f.boat && f.bill.some(([id]) => ROPE_INPUTS.includes(id)) ? { ropeShare: ROPE_SHARE_BOAT } : {}),
  // A trellis goes against a wall, along the whole of a side of its tile (`vineyard.ts`); a hedge along a side, and a
  // piece fixed to a wall or hung where it is fixed (`garden.ts`); everything else anywhere on a tile.
  done: [f.done, f.vine
    ? `Set down outside a building, against the outer face of a finished ${trellisWallWords()}: takes the ${SUBTILES} spots along that side of its tile.`
    : f.mount ? mountWords(f.mount, trellisWallWords(), listedOr(HANG_FROM.map(lower)))
      : f.hedge ? HEDGE_WHERE
        : 'Set down on any spot of a tile.'].filter(Boolean).join(' '),
}));

RECIPES.push(...FURNITURE_RECIPES);

/*
 * Ropemaking's own makes (`ropework.ts`): twine, sailcloth at a loom, a bell
 * rope, a lead rope and a twine snare; the hammock and the rope walk are
 * pieces above. Ahead of the traps built below, which skip a trap that has a
 * recipe of its own.
 */
RECIPES.push(
  { id: 'make_twine', category: 'Cloth', result: 'twine', count: TWINE_MADE, inputs: [{ item: 'wemp', count: 2 }], tool: 'rope_tool', skill: ROPEMAKING, label: 'Twist twine', verb: 'twisting twine', baseTime: 6, stamina: 0.02, difficulty: 8, done: '', spareOnFail: true },
  { id: 'make_sailcloth', category: 'Cloth', result: 'sailcloth', inputs: [{ item: 'yarn', count: 6 }, { item: 'twine', count: 1 }], station: 'loom', skill: ROPEMAKING, label: 'Weave sailcloth', verb: 'weaving sailcloth', baseTime: 14, stamina: 0.04, difficulty: 20, done: '', spareOnFail: true },
  { id: 'make_bell_rope', category: 'Cloth', result: BELL_ROPE, inputs: [{ item: 'rope', count: 3 }], tool: 'rope_tool', skill: ROPEMAKING, label: 'Braid a bell rope', verb: 'braiding a bell rope', baseTime: 10, stamina: 0.03, difficulty: 16, done: '', spareOnFail: true },
  { id: 'make_lead_rope', category: 'Cloth', result: LEAD_ROPE, inputs: [{ item: 'rope', count: 2 }], skill: ROPEMAKING, label: 'Splice a lead rope', verb: 'splicing a lead rope', baseTime: 6, stamina: 0.02, difficulty: 10, done: '', spareOnFail: true },
  // Sailing's rigging set (`sailing.ts`): laid up here, fitted to a hull where she lies (`sailActions.ts`).
  { id: 'make_rigging_set', category: 'Cloth', result: RIGGING_SET, inputs: [{ item: 'rope', count: 12 }, { item: 'thick_rope', count: 4 }, { item: 'twine', count: 6 }], tool: 'rope_tool', skill: ROPEMAKING, label: 'Lay up a rigging set', verb: 'laying up rigging', baseTime: 40, stamina: 0.06, difficulty: 30, done: '', spareOnFail: true },
  { id: 'make_twine_snare', category: 'Cloth', result: 'twine_snare', inputs: TRAPS.twine_snare.bill.map(([item, count]) => ({ item, count })), skill: ROPEMAKING, label: 'Tie a twine snare', verb: 'tying a snare', baseTime: TRAPS.twine_snare.time, stamina: 0.02, difficulty: TRAPS.twine_snare.difficulty, done: '', spareOnFail: true },
);

/**
 * Every fish goes over the fire the same way; how much comes off it is the
 * only difference, and a sturgeon is ten times a perch.
 */
const FISH_PORTIONS: Record<string, number> = { minnow: 1, perch: 1, trout: 2, pike: 4, sturgeon: 10, cod: 3, halibut: 6, bluefin: 12 };
const FISH_RECIPES: Recipe[] = FISH.map((f) => ({
  id: `cook_${f.id}`,
  category: 'Cooking' as RecipeCategory,
  result: 'cooked_fish',
  count: FISH_PORTIONS[f.id] ?? 1,
  inputs: [{ item: f.id }],
  station: 'campfire' as Station,
  skill: 'cooking',
  label: `Cook the ${f.name.toLowerCase()}`,
  verb: 'cooking fish',
  // what came to thirty seconds (a cod) was asked to take fifteen
  baseTime: 5 + (FISH_PORTIONS[f.id] ?? 1) === 8 ? 4 : 5 + (FISH_PORTIONS[f.id] ?? 1),
  stamina: 0.02,
  done: '',
}));

RECIPES.push(...FISH_RECIPES);

/**
 * A Fisher's Smoke Fish: any fish hung in the smoke of a lit campfire comes
 * off the same fish, keeping its own quality, with the smoker's mark on it to
 * rot slower wherever it is left (`rot:<fish>`, which `groundDecayRate`
 * reads). Worked with fishing rather than cooking, so a Cook's perks on the
 * dishes leave it alone, and made only by a Fisher who has learned it.
 */
const SMOKE_RECIPES: Recipe[] = FISH.map((f) => ({
  id: `smoke_${f.id}`,
  category: 'Cooking' as RecipeCategory,
  result: f.id,
  inputs: [{ item: f.id }],
  station: 'campfire' as Station,
  skill: 'fishing',
  qlFromInputs: true,
  label: `Smoke the ${f.name.toLowerCase()}`,
  verb: 'smoking fish',
  baseTime: 8 + (FISH_PORTIONS[f.id] ?? 1),
  stamina: 0.02,
  done: 'Smoked: rots slower.',
  perk: 'smoke_fish',
}));

RECIPES.push(...SMOKE_RECIPES);

/**
 * A Mender's two, on repair: a kit that takes damage off anything anywhere,
 * and a sealant that stops a thing decaying. Only a Mender who has learned one
 * may make it; anybody may use it.
 */
RECIPES.push(
  {
    id: 'make_repair_kit', category: 'Mending', result: 'repair_kit',
    inputs: [{ item: 'cloth', count: 2 }, { item: 'nail', count: 2 }, { item: 'plank' }], tool: 'hammer', skill: 'repair',
    label: 'Make up a repair kit', verb: 'making up a repair kit', baseTime: 4, stamina: 0.03, difficulty: 20,
    done: '', perk: 'repair_kit',
  },
  {
    id: 'make_sealant', category: 'Mending', result: 'sealant',
    inputs: [{ item: 'tar' }, { item: 'wax' }], skill: 'repair',
    label: 'Mix sealant', verb: 'mixing sealant', baseTime: 6, stamina: 0.02, difficulty: 16,
    done: '', perk: 'sealant',
  },
);

/**
 * An Artisan's three things to make, each only by an Artisan who has learned
 * it: a gold circlet, which takes its stones one at a time off each stone's
 * own menu; an amphora, shaped here and fired in a kiln like any other pot;
 * and a book on a trade, one recipe for each craft trade, written only by
 * somebody who has `TRADE_BOOK_AT` of it. Anybody may wear the first, fill
 * the second and read the third.
 */
export const TRADE_BOOK_AT = 50;
/** The trades a book may be written on: the craft trades' own, one recipe each. */
export const TRADE_BOOK_SKILLS: readonly string[] = CLASSES.filter((c) => c.kind === 'craft').map((c) => c.main);
/** A trade by its name, "Animal husbandry". */
export const skillName = (id: string): string => SKILL_DEFS.find((d) => d.id === id)?.name ?? id;
RECIPES.push(
  {
    id: 'make_circlet', category: 'Jewellery', result: 'circlet',
    inputs: [{ item: 'gold_lump', count: 2 }], tool: 'file', skill: 'jewellery',
    label: 'Draw out a circlet', verb: 'drawing out a circlet', baseTime: 16, stamina: 0.04, difficulty: 24,
    done: `${CIRCLET_STONES} gem settings.`, perk: 'circlet',
  },
  {
    id: 'make_amphora', category: 'Clay & thatch', result: 'unfired_amphora',
    inputs: [{ item: 'clay', count: 4 }], tool: 'trowel', skill: 'pottery',
    label: 'Shape an amphora', verb: 'shaping an amphora', baseTime: 12, stamina: 0.04, difficulty: 18,
    done: 'Fire in a kiln.', perk: 'amphora',
  },
  ...TRADE_BOOK_SKILLS.map((skill): Recipe => ({
    id: `write_trade_book_${skill}`, category: 'Writing', result: 'trade_book',
    inputs: [{ item: 'papyrus', count: 6 }, { item: 'leather', count: 2 }, { item: 'ink', count: 2 }], tool: 'needle', skill: 'papyrusmaking',
    label: `Write a book on ${skillName(skill).toLowerCase()}`, verb: 'writing a book', baseTime: 30, stamina: 0.07, difficulty: 32,
    extra: skillName(skill), writes: skill,
    done: '', spareOnFail: true, perk: 'trade_book',
  })),
);

/**
 * Every dye is boiled the same way: something that grows, a kilo of it by
 * weight for every litre of lye in the bucket, and a long simmer. What comes
 * off is the bucket itself, with as many litres of dye in it as there was lye:
 * one primary, pure, at the boil's QL (`boiledDye`). Nothing boils into any
 * other colour. The count written here is the fewest whole items over the
 * weight with no perk; what a go takes is worked out from the weight under
 * your perks (`needOf`, `boilCount`).
 */
const DYE_RECIPES: Recipe[] = DYESTUFFS.map((d) => ({
  id: dyeRecipeId(d.from),
  category: 'Alchemy' as RecipeCategory,
  result: DYE_BUCKET,
  inputs: [{ item: d.from, count: boilCountPlain(d.from) }, { item: BOIL_IN }],
  skill: DYE_SKILL,
  label: `Boil ${itemDef(d.from).name.toLowerCase()} for ${d.primary} dye`,
  verb: `boiling ${d.primary} dye`,
  baseTime: DYE_BOIL_TIME,
  stamina: DYE_BOIL_WIND,
  difficulty: d.difficulty,
  done: `${BOIL_LITRES} litres of ${d.primary} dye.`,
  spareOnFail: true,
}));

RECIPES.push(...DYE_RECIPES);

/**
 * A healing cover is the herb that suits a wound, bruised into cotton so it
 * will sit on one. The herb is written on the cover, which is what tells five
 * of them apart when they are all one item.
 */
const COVER_RECIPES: Recipe[] = Object.values(WOUND_KINDS).map((k) => ({
  id: `make_cover_${k.herb}`,
  category: 'Alchemy' as RecipeCategory,
  result: 'cover',
  count: 3,
  inputs: [{ item: k.herb, count: 2 }, { item: 'cotton', count: 1 }],
  skill: 'first_aid',
  label: `Work ${k.herb} into a cover`,
  verb: `working a ${k.herb} cover`,
  baseTime: 9,
  stamina: 0.02,
  difficulty: 12,
  extra: k.herb.charAt(0).toUpperCase() + k.herb.slice(1),
  done: `For ${k.name}s.`,
  spareOnFail: true,
}));

RECIPES.push(...COVER_RECIPES);

/**
 * A Naturalist's three remedies, each made of any one of the healing herbs:
 * a tea that puts stamina back, a salve that keeps a dressed wound from going
 * bad, and a tincture that makes their own four trades go in faster. Only a
 * Naturalist who has learned one may make it; anybody may use it.
 */
const REMEDY_RECIPES: Recipe[] = HERBS.flatMap((herb): Recipe[] => [
  {
    id: `brew_tea_${herb}`, category: 'Alchemy', result: 'herb_tea', count: 3,
    inputs: [{ item: herb, count: 2 }, { item: 'water_bucket', litres: 3 }], skill: 'alchemy',
    label: `Steep ${herb} into tea`, verb: 'steeping tea', baseTime: 4, stamina: 0.02, difficulty: 10,
    done: '', spareOnFail: true, perk: 'herb_tea',
  },
  {
    id: `make_salve_${herb}`, category: 'Alchemy', result: 'salve',
    inputs: [{ item: herb, count: 2 }, { item: 'wax' }], skill: 'first_aid',
    label: `Work ${herb} into a salve`, verb: 'working a salve', baseTime: 9, stamina: 0.02, difficulty: 14,
    done: '', spareOnFail: true, perk: 'salve',
  },
  {
    id: `make_tincture_${herb}`, category: 'Alchemy', result: 'tincture',
    inputs: [{ item: herb, count: 3 }], skill: 'alchemy',
    label: `Steep ${herb} into a tincture`, verb: 'steeping a tincture', baseTime: 12, stamina: 0.03, difficulty: 16,
    done: '', spareOnFail: true, perk: 'tincture',
  },
]);

RECIPES.push(...REMEDY_RECIPES);

/**
 * A cooling draught (`lava.ts`): mint, water and an ice mote, against Volcano Isle's heat. Anybody may brew it.
 */
RECIPES.push({
  id: 'brew_cooling_draught', category: 'Alchemy', result: 'cooling_draught', count: 2,
  inputs: [{ item: 'mint', count: 2 }, { item: 'water_bucket', litres: 1 }, { item: 'ice_mote' }], skill: 'alchemy',
  label: 'Brew a cooling draught', verb: 'brewing a draught', baseTime: 10, stamina: 0.02, difficulty: 25,
  done: '', spareOnFail: true,
});

/**
 * The traps that are *built*, out of the same book the game reads them from.
 *
 * Not all of them are. A creel is reed and rope rather than plank and nail,
 * and it has its own recipe further up under ropemaking. It was generated here
 * as well, which gave two recipes one id — and since the map that looks them
 * up keeps whichever it saw last, the hand-written one was dead from the day
 * it was written, and weaving a reed basket trained carpentry and came out
 * made of wood.
 *
 * So anything that already has a recipe of its own keeps it, and the
 * duplicate check below makes sure this cannot happen again quietly.
 */
const TRAP_RECIPES: Recipe[] = Object.values(TRAPS)
  .filter((d) => !RECIPES.some((r) => r.id === `make_${d.id}`))
  .map((d) => ({
    id: `make_${d.id}`,
    category: 'Woodwork' as RecipeCategory,
    result: d.id,
    inputs: d.bill.map(([item, count]) => ({ item, count })),
    tool: d.id === 'deadfall' ? 'mallet' : undefined,
    skill: 'carpentry',
    material: 'wood' as MaterialKind,
    label: `Build a ${d.name.toLowerCase()}`,
    verb: `building a ${d.name.toLowerCase()}`,
    baseTime: d.time,
    stamina: 0.03,
    difficulty: d.difficulty,
    done: '',
  }));

RECIPES.push(...TRAP_RECIPES);

/*
 * A worker nameplate, carved to hang on a wildermon bed (`adorn.ts`, `hang_plate`).
 */
RECIPES.push({
  id: `make_${NAMEPLATE}`, category: 'Woodwork', result: NAMEPLATE, inputs: [{ item: 'plank' }, { item: 'nail', count: 2 }], tool: 'carving_knife', skill: 'carpentry', material: 'wood',
  label: 'Carve a nameplate', verb: 'carving a nameplate', baseTime: 6, stamina: 0.02, difficulty: 6, done: '',
});

/**
 * A pot dish: a cook's recipe over a fire whose go is simmered, boiled or
 * stewed (`Recipe.verb`): a stew, a pottage, a porridge, a broth, a compote.
 */
export const POT_VERBS: readonly string[] = ['simmering', 'boiling', 'stewing'];
export const isPotDish = (r: Recipe): boolean => r.category === 'Cooking' && r.skill === 'cooking' && r.station === 'campfire' && POT_VERBS.includes(r.verb.split(' ')[0]);
/** A pot dish at a lit cauldron hearth (`adorn.ts`): every input × `CAULDRON_SERVINGS`, as many servings × that, in one go's time; the cauldron is the pot. */
export const cauldronOf = (id: string): string => `cauldron_${id}`;
export const POT_DISHES: readonly Recipe[] = RECIPES.filter(isPotDish);
RECIPES.push(...POT_DISHES.map((r): Recipe => {
  const { tool: _tool, ...rest } = r;
  void _tool;
  return {
    ...rest,
    id: cauldronOf(r.id),
    count: (r.count ?? 1) * CAULDRON_SERVINGS,
    inputs: r.inputs.map((i) => (i.litres !== undefined ? { ...i, litres: i.litres * CAULDRON_SERVINGS } : { ...i, count: (i.count ?? 1) * CAULDRON_SERVINGS })),
    station: CAULDRON_STATION,
    label: `${r.label} ×${CAULDRON_SERVINGS}`,
  };
}));
// A trap takes a share of its rope's QL into its own (`ropework.ts`), built or woven.
for (const r of RECIPES) {
  if (Object.prototype.hasOwnProperty.call(TRAPS, r.result) && r.inputs.some((i) => ROPE_INPUTS.includes(i.item))) r.ropeShare = ROPE_SHARE_TRAP;
}

// The deep-water fish, off their own depths (`fishing.ts`), in metres.
for (const f of FISH) if (f.deep) describeFrom(f.id, { depth: (Math.max(f.depth, DEEP_WATER) / 10).toFixed(1) });

// Ropemaking's makes, off their recipes and `ropework.ts`.
describeFrom('twine', {
  made: TWINE_MADE,
  wemp: RECIPES.find((r) => r.id === 'make_twine')!.inputs[0].count,
  uses: listed(RECIPES.filter((r) => r.inputs.some((i) => i.item === 'twine')).map((r) => lower(r.result))),
});
describeFrom(BELL_ROPE, { base: BELL_HEARD_BASE, per: BELL_HEARD_PER_QL, top: bellHeard(BELL_HEARD_TOP_QL), ql: BELL_HEARD_TOP_QL });
describeFrom(LEAD_ROPE, { pace: LEAD_PACE });
describeFrom(RIGGING_SET, { pace: RIGGING_PACE, closer: RIGGING_CLOSER });
describeFrom('twine_snare', { holds: TRAPS.twine_snare.holds });

// What a hammer is for, off the recipes that ask for one, so its text cannot name one that does not.
describeFrom('hammer', {
  uses: listed(RECIPES.filter((r) => r.tool === 'hammer').map((r) => `${article(r.result)}${lower(r.result)}`)),
});

/*
 * A recipe's lines say how many it makes and how many of a thing go in off
 * the recipe itself -- `{count:w}`, `{inputs.rope:w}` -- so "three planks"
 * is the three the saw gives. And every item's text and journal line may
 * name a recipe's numbers the same way: a thick rope is
 * `{recipe.make_thick_rope.rope:W}` ropes laid up again, whatever the bill
 * says that is.
 */
/**
 * What a go says when it comes off: how many of what, its material and its
 * QL, then whatever the recipe adds (`done`, a note on what to do with it).
 * "Made: 3 × plank, pine, QL 23.4." The island's `craft_made_said`.
 */
export const madeSaid = (result: string, n: number, mat: string | undefined, ql: number, note: string): string =>
  `Made: ${n > 1 ? `${n} × ` : ''}${lower(result)}${mat ? `, ${mat.toLowerCase()}` : ''}, QL ${ql.toFixed(1)}.${note ? ` ${note}` : ''}`;

/**
 * What a failed go says first: what failed, and the recipe's own word on it
 * (`fail`) where it has one -- a scroll's, whose motes go and whose sheet is
 * harmed. What a go damaged follows it, as the go finds it (`failDamagedSaid`).
 */
const failSaid = (r: Recipe, own?: string): string => `Failed: ${lower(r.result)}.${own ? ` ${own}` : ''}`;
/** What a Mason's or a Tailor's Nothing Wasted says when it spares a failed go's damage. The island says the same. */
export const SPARED = 'Nothing Wasted: inputs undamaged.';

const inputsOf = (r: Recipe): Record<string, number> => Object.fromEntries(r.inputs.map((i) => [i.item, i.litres ?? i.count ?? 1]));
for (const r of RECIPES) {
  const said = { ...r, count: r.count ?? 1, inputs: inputsOf(r) };
  r.done = fill(r.done, said);
  r.fail = failSaid(r, r.fail && fill(r.fail, said));
}
const RECIPE_SAID = { recipe: Object.fromEntries(RECIPES.map((r) => [r.id, { count: r.count ?? 1, ...inputsOf(r) }])) };
// Beeswax: the three recipes that take it, off their numbers.
{
  const of = (id: string): Recipe => RECIPES.find((r) => r.id === id)!;
  const n = (r: Recipe, item: string): number => r.inputs.find((i) => i.item === item)?.count ?? 1;
  const candle = of('make_candle');
  const salve = of(`make_salve_${HERBS[0]}`);
  const sealant = of('make_sealant');
  describeFrom('wax', {
    candle: `${n(candle, 'wax')} + ${n(candle, 'yarn')} ${itemDef('yarn').name.toLowerCase()} → ${candle.count ?? 1}`,
    salve: `${n(salve, 'wax')} + ${n(salve, HERBS[0])} of one healing herb → ${salve.count ?? 1}`,
    sealant: `${n(sealant, 'wax')} + ${n(sealant, 'tar')} ${itemDef('tar').name.toLowerCase()} → ${sealant.count ?? 1}`,
  });
}
describeWith(RECIPE_SAID);
// What a trowel shapes: every pottery recipe that asks for one, by what it makes.
describeFrom('trowel', { clayShapes: listed(RECIPES.filter((r) => r.tool === 'trowel' && r.skill === 'pottery')
  .map((r) => itemDef(r.result).name.replace(/^Unfired /i, '').toLowerCase())) });
describeGoals(RECIPE_SAID);
// What the journal counts as cooking on a campfire: whatever Crafting cooks at one.
campfireFood(RECIPES.filter((r) => r.station === 'campfire' && r.category === 'Cooking').map((r) => r.result));
cookedDishes(RECIPES.filter((r) => (r.station === 'campfire' || r.station === 'oven') && r.category === 'Cooking').map((r) => r.result));

/** Why a recipe that is worked on a settlement is refused anywhere else; the island says the same (`craft_refusal`). */
export const DEED_ONLY = 'Build only on a settlement of yours.';
/** Whether you stand on a recipe's island (`Recipe.isle`): always, for one kept to none. The island's `craft_refusal`. */
export const onRecipeIsle = (r: Recipe, g: Game): boolean =>
  !r.isle || chartRegion(g.player.x, g.player.y, g.world.w) === REGIONS.findIndex((R) => R.key === r.isle);
/** Its refusal off its island: "Need: lit smelter on Volcano Isle." */
export const isleSays = (r: Recipe): string =>
  `Need: ${r.station ? STATION_NAME[r.station] : 'to be'} on ${REGIONS.find((R) => R.key === r.isle)?.name ?? r.isle}.`;
/** What makes an altar, which a settlement that already has one will not see built on it (`ONE_ALTAR`). */
const ALTARS = new Set(FURNITURE.filter((f) => f.altar).map((f) => f.id));
/** Whether this recipe would be the settlement's second altar, for somebody standing where the player stands. */
const secondAltar = (r: Recipe, g: Game): boolean => ALTARS.has(r.result) && !!g.altarOfDeedAt(g.player.tileX, g.player.tileY);

/*
 * Jewellery was a category from the day the stones came in and never one the
 * window listed, so a ring, a pendant and a focus were set only off the
 * stone's own menu. It is listed now, with the circlet.
 */
export const RECIPE_CATEGORIES: RecipeCategory[] = ['Woodwork', 'Furniture', 'Stonework', 'Clay & thatch', 'Cloth', 'Alchemy', 'Writing', 'Cooking', 'Smelting',
  'Glassblowing', 'Jewellery', 'Mending', 'Enchanting'];
export const stationName = (s: Station): string => STATION_NAME[s];

export interface RecipeStatus {
  /** Tool carried, or no tool needed. */
  tool: boolean;
  /** Standing at the station it needs, or none needed. */
  station: boolean;
  /** Standing on a settlement of yours, or it can be made anywhere. */
  deed: boolean;
  /** It is an altar, and the settlement you stand on has one already (`ONE_ALTAR`). */
  second: boolean;
  /** Each input: how many a go takes, how many are at hand, and how many of those are on you rather than stored nearby. */
  inputs: Array<{ item: string; litres: boolean; need: number; have: number; carried: number }>;
  /** Shut, and its Recipe not read (`recipeUnread`): greyed and padlocked, never ready. */
  unread: boolean;
  /** Under its skill gate (`craftgates.ts`): the refusal, greyed with it as the hint, never ready; or null. */
  gated: string | null;
  /** Everything is at hand for at least one craft. */
  ready: boolean;
  /** How many times it can be made with what is carried and stored within reach. */
  max: number;
  /** What it would come out made of, for the recipes that are made of something. */
  material?: string;
}

/**
 * What a go at this would come out at, and what is holding it back.
 *
 * The rule that decides the quality of everything anybody makes here is
 * written in one function, `productQl`, and said out loud nowhere at all. You
 * find it out by making forty whetstones and noticing. It is two facts:
 *
 *   **Your skill is the ceiling.** Nothing you make is better than your hands,
 *   ever. Not with a perfect tool, not on a lucky day.
 *
 *   **Your tool decides how often you reach it.** A go rolls against the
 *   tool's quality: land it and the piece comes out at your skill, miss and it
 *   comes out at roughly what the tool is worth. So a copper chisel at fifteen
 *   gets you your ceiling about one go in seven and something rough the rest
 *   of the time, and that is the whole reason to better a tool.
 *
 * Which is worth saying in the one window where it bites — a recipe row can
 * say it in six words — rather than leaving it to be discovered by a player
 * who has concluded the game is broken. It was reported as exactly that:
 * "i've made a lot of whetstones and haven't managed anything other than QL 1".
 */
export interface Prospect {
  /** The best it can be: your own hands. */
  ceiling: number;
  /** The share of goes that reach it, which is what the tool is worth. */
  reach: number;
  /** Roughly what a go that falls short comes out at. */
  short: number;
  /** Whether the tool rather than the hands is the thing in the way. */
  toolBound: boolean;
  /** Whether a tool is involved at all. */
  tooled: boolean;
  /** Whether the parts decide it rather than the hands, and there is no roll. */
  fromInputs: boolean;
  /** The share of what the parts are worth that survives the work. */
  keep: number;
  /** Whether every part it is made of is at hand, carried or stored within reach, so there is a number to give. */
  partsInHand: boolean;
}

/** How much of what goes into a recipe comes out the other side of it. */
export const inputKeep = (g: Game, r: Recipe): number => 0.78 + g.skills.get(r.skill) / 460;

export function prospect(r: Recipe, g: Game, stock: readonly CraftStock[] = g.craftStock()): Prospect {
  const ceiling = Math.min(100, Math.max(1, g.skills.get(r.skill)));
  /*
   * A thing made out of its own parts is not rolled for at all: what comes
   * off the bench is what went into it, less whatever the hands lose of it.
   * So the number to show is the parts, not the skill -- and until every part
   * is at hand there is no number to show, only the share.
   */
  if (r.qlFromInputs) {
    const keep = inputKeep(g, r);
    const partsInHand = r.inputs.every((i) => stock.some((s) => s.item.id === i.item));
    return {
      ceiling: partsInHand ? Math.max(1, Math.min(100, inputQl(stock, r) * keep)) : 0,
      reach: 1,
      short: 0,
      toolBound: false,
      tooled: false,
      fromInputs: true,
      keep,
      partsInHand,
    };
  }
  const toolQl = r.tool ? g.toolQl(r.tool) : 0;
  const rolled = { fromInputs: false, keep: 1, partsInHand: false };
  if (!r.tool || toolQl <= 0) return { ceiling, reach: 1, short: ceiling, toolBound: false, tooled: false, ...rolled };
  return {
    ceiling,
    reach: Math.max(0, Math.min(1, toolQl / 100)),
    short: Math.min(ceiling, Math.max(1, toolQl)),
    // A tool is in the way when missing with it costs you something worth
    // having. A tool already better than your hands costs a miss nothing.
    toolBound: toolQl < ceiling * 0.9,
    tooled: true,
    ...rolled,
  };
}

/**
 * How many of an input a go takes from you: the recipe's own count, or fewer
 * for a perk on the recipe (a Carpenter's String Maker), and never under one,
 * as `recipe_need` has it on the island.
 */
export const needOf = (g: Game, r: Recipe, i: { item?: string; count?: number; litres?: number }): number =>
  // A boil's dyestuff by its weight, the fewest whole items over it (`boilCount`); the island's `recipe_need` the same.
  (i.item && isBoilStuff(r.id, i.item) ? boilCount(g, r.id, i.item)
    : Math.max(1, Math.ceil((i.litres ?? i.count ?? 1) * g.perk(`need:${r.id}`, 1))));

/** The liquid a litre input is of, by name: "water". */
export const liquidWord = (vessel: string): string => LIQUID_NAME[VESSELS[vessel].liquid];

/** How an input reads where a recipe lists what it takes: "2 flour", "2 L water". */
export const inputSaid = (i: RecipeInput, n: number): string => (i.litres ? `${n} L ${liquidWord(i.item)}` : `${n} ${plural(i.item, n)}`);

/**
 * Whether a vessel serves as a whole input (a Bucket of water leached into lye,
 * of milk pressed into cheese): only full, since what it becomes is a full
 * bucket of something else. Anything that is not a vessel serves as it is.
 */
const whole = (it: Item): boolean => !VESSELS[it.id] || !itemDef(it.id).charges || litresOf(it) >= (itemDef(it.id).charges ?? 0);

/**
 * What a recipe needs against what is at hand.
 *
 * `stock` is what is at hand, `g.craftStock()` unless it is handed in: the
 * crafting window asks this of every recipe in the book at once, and lists
 * the pack and the stores around you once for the lot rather than once a row.
 */
export function recipeStatus(r: Recipe, g: Game, want?: string, stock: readonly CraftStock[] = g.craftStock(undefined, false, reachFor(g, r))): RecipeStatus {
  const tool = !r.tool || g.inventory.has(r.tool);
  // A ferment that wants a cellar counts its cellar as part of where it is worked.
  const station = (!r.station || g.atStation(r.station)) && fermentPlaceOk(r, g);
  const deed = !r.deed || g.onDeed(g.player.tileX, g.player.tileY);
  // And on its island, for one kept to an island (`Recipe.isle`), counted with the station.
  const onIsle = onRecipeIsle(r, g);
  const second = secondAltar(r, g);
  const material = chooseMaterial(g, r, undefined, want, stock);
  const inputs = r.inputs.map((i) => {
    if (i.litres) {
      const at = litreSources(g, i.item, reachFor(g, r), stock);
      return { item: i.item, litres: true, need: needOf(g, r, i), have: litresAtHand(at), carried: litresAtHand(at.filter((s) => s.carried)) };
    }
    return { item: i.item, litres: false, need: needOf(g, r, i), have: countFor(stock, r, i.item, material), carried: countFor(stock, r, i.item, material, true) };
  });
  const unread = recipeUnread(r, g);
  const gated = recipeGated(r, g);
  const max = tool && station && onIsle && deed && !second && !unread && !gated ? Math.min(...inputs.map((i) => Math.floor(i.have / i.need))) : 0;
  return { tool, station: station && onIsle, deed, second, unread, gated, inputs, ready: max >= 1, max, material };
}

/**
 * How many of an item are at hand for a craft. Once a material has been
 * settled on, only stock of that material counts towards the inputs that
 * carry one — the nails in an oak chest are still whatever metal the nails
 * are, but every plank in it has to be oak.
 *
 * `onYou` counts only what is carried, for saying how much of it is.
 */
function countFor(stock: readonly CraftStock[], r: Recipe, id: string, mat: string | undefined, onYou = false): number {
  let matching = 0;
  let all = 0;
  // An input that could be of this material has to be of the chosen one; one
  // that never is — the nails in an oak chest — counts whatever it is. Which
  // of those an input is, is asked of everything at hand, carried or not.
  let strict = false;
  // Lumps of a metal count its ingots too, each as its lumps (a Smith's
  // Ingots); the island breaks into one for what the go takes.
  const lumpOf = METAL_BY_LUMP.get(id);
  const bar = lumpOf ? ingotOf(lumpOf) : undefined;
  for (const s of stock) {
    const it = s.item;
    const per = it.id === id ? 1 : it.id === bar ? INGOT_LUMPS : 0;
    if (!per || !whole(it)) continue;
    if (mat && isMaterialKind(it.extra, r.material as MaterialKind)) strict = true;
    if (onYou && !s.carried) continue;
    all += it.count * per;
    if (mat && it.extra === mat) matching += it.count * per;
  }
  return strict ? matching : all;
}

/**
 * How far a recipe reaches into your stores: as far as any craft, as far as a
 * Smith's Forge Reach takes work at the smelter for a recipe made there, as
 * far as a Cook's Pantry Reach takes cooking, and as far as a Tailor's
 * Workshop Reach takes tailoring, leatherworking and ropemaking.
 */
export const reachFor = (g: Game, r: Recipe): number =>
  (r.station === 'smelter' ? g.forgeReach()
    : r.skill === 'cooking' ? Math.max(CRAFT_REACH, Math.floor(g.perk('reach:cook', CRAFT_REACH)))
      : TAILOR_SKILLS.has(r.skill) ? Math.max(CRAFT_REACH, Math.floor(g.perk('reach:tailor', CRAFT_REACH)))
        : CRAFT_REACH);

/** The trades a Tailor's Workshop Reach takes further: the island's `tailor_work`. */
export const TAILOR_SKILLS: ReadonlySet<string> = new Set(['tailoring', 'leatherworking', 'ropemaking']);

/** Whether this input has to be of the settled material rather than anything. */
const strictInput = (stock: readonly CraftStock[], r: Recipe, id: string): boolean =>
  !!r.material && stock.some(({ item: it }) => it.id === id && isMaterialKind(it.extra, r.material as MaterialKind));

/**
 * The materials of its kind a craft could be made of, off what is at hand:
 * the woods among the planks for a chest. The first input that has stock of
 * the kind decides, the way `chooseMaterial` reads it; a recipe that names
 * its wood offers nothing to choose.
 */
export function materialChoices(g: Game, r: Recipe, stock: readonly CraftStock[] = g.craftStock(undefined, false, reachFor(g, r))): string[] {
  if (!r.material || r.wood) return [];
  for (const i of r.inputs) {
    const stacks = stock.filter(({ item: it }) => it.id === i.item && isMaterialKind(it.extra, r.material as MaterialKind));
    if (stacks.length) return [...new Set(stacks.map((s) => s.item.extra as string))].sort();
  }
  return [];
}

/**
 * Which material this craft will be made of: whatever was clicked if it will
 * serve, then whatever the crafting window was set to if any of it is at
 * hand, and otherwise whichever there is most of. A recipe that names its
 * wood takes that and nothing else.
 */
export function chooseMaterial(g: Game, r: Recipe, preferUid?: number, want?: string, stock: readonly CraftStock[] = g.craftStock(preferUid, false, reachFor(g, r))): string | undefined {
  if (!r.material) return undefined;
  if (r.wood) return r.wood;
  for (const i of r.inputs) {
    const stacks = stock.filter(({ item: it }) => it.id === i.item && isMaterialKind(it.extra, r.material as MaterialKind)).map((s) => s.item);
    if (!stacks.length) continue;
    const clicked = stacks.find((it) => it.uid === preferUid);
    if (clicked) return clicked.extra;
    if (want && stacks.some((it) => it.extra === want)) return want;
    const need = needOf(g, r, i);
    const held = new Map<string, number>();
    for (const st of stacks) held.set(st.extra as string, (held.get(st.extra as string) ?? 0) + st.count);
    let best: string | undefined;
    let bestN = -1;
    for (const [name, n] of held) if (n >= need && n > bestN) [bestN, best] = [n, name];
    if (best) return best;
    // Nothing named covers it. Plain stock from before the woods were told
    // apart still will, so let that through rather than blocking on it.
    const plain = stock.filter(({ item: it }) => it.id === i.item && !it.extra).reduce((n, s) => n + s.item.count, 0);
    return plain >= need ? undefined : [...held.keys()][0];
  }
  return undefined;
}

/** What a recipe's own Recipe is called: its `title`, or the name of what it makes. "Cottage pie". */
export const recipeTitle = (r: Recipe): string => r.title ?? itemDef(r.result).name;
/**
 * What a shut recipe is opened by: a Formula for an enchantment scroll, a Recipe for anything else. The island's
 * `recipe_book`.
 */
export type { BookKind };
export const bookOf = (r: Pick<Recipe, 'category'>): BookKind => (r.category === 'Enchanting' ? 'formula' : 'recipe');
/** Every recipe shut until its book is read (of one kind, or of both), in the order they are listed. The island's `locked_recipes`. */
export const lockedRecipes = (book?: BookKind): Recipe[] => RECIPES.filter((r) => r.locked && (!book || bookOf(r) === book));
/** A shut recipe you have not read the book of. */
export const recipeUnread = (r: Recipe, g: Game): boolean => !!r.locked && !g.knowsRecipe(r.id);
/** What a shut recipe unread says, as the island's `craft_refusal`: "Need recipe: Cottage pie.", "Need formula: Emberbrand scroll." */
export const needRecipeSays = (r: Recipe): string => `Need ${bookOf(r)}: ${recipeTitle(r)}.`;

/**
 * A ferment set going (`Recipe.ferment`, `ferment.ts`): the vessel it is sealed in, named for what it will be
 * (`recipeTitle` in `extra`), its `charges` the game time it is ready at.
 */
export const SEALED_ITEM = 'sealed_vessel';
/** The ferment recipes, in book order: what a sealed vessel's `extra` is looked up among. The island's `ferment_recipes`. */
export const fermentRecipes = (): Recipe[] => RECIPES.filter((r) => r.ferment);
/** Time left as the island's `clock_left` says it: whole minutes, or seconds under one. */
export const fermentLeftSaid = (seconds: number): string => {
  const s = Math.max(0, seconds);
  return Math.floor(s / 60) >= 1 ? `${Math.floor(s / 60)}m` : `${Math.round(s)}s`;
};

/** Seal what a ferment go made (`Recipe.ferment`): one sealed vessel at its QL and rarity, ready `seconds` from now. */
export function sealFerment(g: Game, r: Recipe, ql: number, rare: number | undefined): Item {
  const f = r.ferment!;
  const it = g.inventory.add(SEALED_ITEM, { ql, extra: recipeTitle(r), ...(rare ? { rare } : {}) });
  it.charges = Math.ceil(g.time + f.seconds);
  g.events.emit('inventory');
  g.logMsg(`Sealed: ${recipeTitle(r).toLowerCase()}. Ready in ${fermentLeftSaid(f.seconds)}.`, 'event');
  return it;
}

/** A recipe under its skill gate for somebody (`craftgates.ts`): "Apple pie: needs cooking 20; have 4.0.", or null. The island's `recipe_gate_refusal`. */
export const recipeGated = (r: Pick<Recipe, 'id'>, g: Pick<Game, 'skills'>): string | null => gatedFor('recipe', r.id, (skill) => g.skills.get(skill));

/** Why a recipe cannot be made right now, or null. */
export function recipeReason(r: Recipe, g: Game, preferUid?: number, stock: readonly CraftStock[] = g.craftStock(preferUid, false, reachFor(g, r))): string | null {
  if (r.perk && g.perk(r.perk, 0) <= 0) return RECIPE_PERK_SAYS[r.perk] ?? 'Need a perk.';
  // And a shut one, until its Recipe is read (`recipebook.ts`); a perk it also wants is said first.
  if (recipeUnread(r, g)) return needRecipeSays(r);
  // A book on a trade is written only by somebody who knows enough of it.
  if (r.writes && g.skills.get(r.writes) < TRADE_BOOK_AT) {
    return `Need ${skillName(r.writes).toLowerCase()} ${TRADE_BOOK_AT}.`;
  }
  // Its skill gate (`craftgates.ts`), after what is known and before what is at hand, as the island's `craft_refusal`
  // asks it: "Apple pie: needs cooking 20; have 4.0."
  const gated = recipeGated(r, g);
  if (gated) return gated;
  if (r.tool && !g.inventory.has(r.tool)) return `Need ${article(r.tool)}${lower(r.tool)}.`;
  if (r.station && !g.atStation(r.station)) return `Need: ${STATION_NAME[r.station]}.`;
  if (!onRecipeIsle(r, g)) return isleSays(r);
  if (!fermentPlaceOk(r, g)) return FERMENT_CELLAR_SAYS;
  if (r.deed && !g.onDeed(g.player.tileX, g.player.tileY)) return DEED_ONLY;
  if (secondAltar(r, g)) return ONE_ALTAR;
  const mat = chooseMaterial(g, r, preferUid, undefined, stock);
  if (r.wood) {
    const i = r.inputs[0];
    const need = needOf(g, r, i);
    if (countFor(stock, r, i.item, r.wood) < need) return `Need ${need} ${plural(i.item, need)} of ${r.wood.toLowerCase()} only.`;
  }
  const list = r.inputs.length > 1 ? ` (${r.inputs.map((x) => inputSaid(x, needOf(g, r, x))).join(', ')})` : '';
  for (const i of r.inputs) {
    const need = needOf(g, r, i);
    // Litres of a liquid, out of any vessel or barrel of it at hand (`litreSources`).
    if (i.litres) {
      if (litresAtHand(litreSources(g, i.item, reachFor(g, r), stock)) < need) return `Need ${inputSaid(i, need)}${list}.`;
      continue;
    }
    // A boil says the weight it takes and the weight there is (`boilRefusal`).
    const short = isBoilStuff(r.id, i.item) ? boilRefusal(g, r.id, i.item, countFor(stock, r, i.item, mat)) : null;
    if (short) return short;
    if (countFor(stock, r, i.item, mat) < need) {
      const of = mat && strictInput(stock, r, i.item) ? ` of ${mat.toLowerCase()}` : '';
      return `Need ${need} ${plural(i.item, need)}${of}${list}.`;
    }
  }
  return null;
}

/** Human readable list of what a recipe needs: "clay bowl · 1 cooked meat · 1 potato". */
export function recipeNeeds(r: Recipe): string {
  const parts = r.inputs.map((i) => inputSaid(i, i.litres ?? i.count ?? 1));
  return (r.tool ? [lower(r.tool), ...parts] : parts).join(' · ');
}

/**
 * The quality of what a recipe is about to consume, weighted by how much of
 * each of it goes in -- by mass, not by the count.
 *
 * It used to weigh by the count, which is the same answer for every recipe
 * that had ever asked: the five alloys take lumps, and the lumps of a given
 * alloy all weigh the same, so three of one and one of another divides the
 * same way whichever unit you use. It is a different answer the moment a
 * recipe takes things of different sizes -- a pickaxe head, a shaft and two
 * nails -- where counting makes a nail worth as much as the head, and the two
 * nails between them worth more. Two hundredths of a kilogram of iron do not
 * decide what a pickaxe is.
 *
 * Each input is read off the stack a go would spend first -- the clicked one
 * where it is one of them, and otherwise the first `drawFor` reaches -- so the
 * number the window gives is the number the bench makes.
 */
/** The QL of the rope and thick rope a go would spend, by mass, off the stacks it spends first; null with none at hand. The island's `rope_blend`. */
function ropeQl(stock: readonly CraftStock[], r: Recipe, preferUid?: number, mat?: string): number | null {
  let total = 0;
  let mass = 0;
  for (const i of r.inputs) {
    if (!ROPE_INPUTS.includes(i.item)) continue;
    const stack = drawFor(stock, i.item, i.count ?? 1, preferUid, mat)?.[0]?.item ?? stock.find((s) => s.item.id === i.item)?.item;
    if (!stack) continue;
    const share = itemDef(i.item).weight * (i.count ?? 1);
    total += stack.ql * share;
    mass += share;
  }
  return mass ? total / mass : null;
}

/** What a rope walk within reach adds to a lay-up's QL. The island's `rope_walk_ql`. */
export const ropeWalkQl = (g: Game, recipe: string): number => (isLayUp(recipe) && g.furnitureNear(ROPE_WALK) !== undefined ? ROPE_WALK_QL : 0);

function inputQl(stock: readonly CraftStock[], r: Recipe, preferUid?: number, mat?: string): number {
  let total = 0;
  let mass = 0;
  for (const i of r.inputs) {
    if (i.litres) continue;
    const stack = drawFor(stock, i.item, i.count ?? 1, preferUid, mat)?.[0]?.item
      ?? stock.find((s) => s.item.id === i.item)?.item;
    if (!stack) continue;
    const share = itemDef(i.item).weight * (i.count ?? 1);
    total += stack.ql * share;
    mass += share;
  }
  return mass ? total / mass : 1;
}

/**
 * The stacks `n` units of an item would be spent from, in the order they are
 * spent: the clicked stack first, and then the rest as `Game.craftStock` lists
 * them -- the pack, the bags, the stores nearest first. Once a material has
 * been settled on, only stock of that material is drawn from for the inputs
 * that have enough of it, which is what stops a chest being half oak and half
 * pine. Null when there is not enough of it at all.
 */
function drawFor(stock: readonly CraftStock[], id: string, n: number, preferUid?: number, mat?: string, strict = false): CraftStock[] | null {
  const pool = stock.filter((s) => s.item.id === id && whole(s.item) && (!mat || s.item.extra === mat));
  const enough = pool.reduce((sum, s) => sum + s.item.count, 0) >= n;
  if (strict && !enough) return null;
  const from = enough ? pool : stock.filter((s) => s.item.id === id && whole(s.item));
  if (from.reduce((sum, s) => sum + s.item.count, 0) < n) return null;
  // A stable sort: the clicked stack to the front, everything else where it was.
  return [...from].sort((a, b) => Number(b.item.uid === preferUid) - Number(a.item.uid === preferUid));
}

/**
 * Use up `n` units of an item from the stacks `drawFor` names, and count what
 * was taken into `tally` by its rarity where one is handed in: what a craft's
 * rare ingredients put on the chance of a rare one is the units actually used
 * (`rarityBands`).
 */
function consumeAcross(stock: readonly CraftStock[], id: string, n: number, preferUid?: number, mat?: string, strict = false, tally?: number[]): boolean {
  const from = drawFor(stock, id, n, preferUid, mat, strict);
  if (!from) return false;
  let left = n;
  for (const s of from) {
    if (left <= 0) break;
    const take = Math.min(left, s.item.count);
    const step = s.item.rare ?? 0;
    if (take > 0 && s.spend(take)) {
      left -= take;
      if (tally) tally[step] = (tally[step] ?? 0) + take;
    }
  }
  return left === 0;
}

/**
 * A scroll that did not come off: its motes are used up, and the sheet of
 * papyrus a go would have spent first takes `SCROLL_HARM` damage as one of its
 * pile -- the pile's damage up by that over its sheets -- or, where that takes
 * the sheet to `DAMAGE_MAX`, is used up. Which of the two, for the words. The
 * island's `scroll_fails` does the same to the same sheet.
 */
function scrollFails(stock: readonly CraftStock[], r: Recipe, preferUid: number): 'harmed' | 'used' | 'none' {
  for (const i of r.inputs) if (i.item !== 'papyrus') consumeAcross(stock, i.item, i.count ?? 1, preferUid);
  const s = drawFor(stock, 'papyrus', SCROLL_SHEETS, preferUid)?.[0];
  if (!s) return 'none';
  if (s.item.dmg + SCROLL_HARM >= DAMAGE_MAX) {
    s.spend(1);
    return 'used';
  }
  s.item.dmg += SCROLL_HARM / s.item.count;
  return 'harmed';
}

/** What a failed scroll did to its sheet, in the words the island says too (`scroll_harm_said`). */
export const scrollHarmSaid = (harm: 'harmed' | 'used' | 'none'): string =>
  (harm === 'used' ? `Papyrus: ${SCROLL_HARM} damage, used up.`
    : harm === 'harmed' ? `Papyrus: ${SCROLL_HARM} damage.` : '');

/**
 * What a run of goes ran out of, by the target it is aimed at: the thing its
 * stack was and the material, once a go has used up that stack and none of the
 * same thing in the same material is left in reach. The island writes the same
 * into the job's target (`ranOut`, `craft_carry_on`).
 */
const RAN_OUT = new WeakMap<Target, { item: string; material: string }>();

/** A run stopped for want of its material: "Need 1 log of pine." The island's `craft_ran_out`. */
export const ranOutSaid = (need: number, item: string, material: string): string =>
  `Need ${need} ${plural(item, need)} of ${material.toLowerCase()}.`;

export function recipeAction(r: Recipe): ActionDef {
  const materials = r.inputs.map((i) => i.item);
  const toolQl = (g: Game): number => (r.tool ? g.toolQl(r.tool) : 0);
  /**
   * Whether another one can still be made.
   *
   * This used to count down a number carried *inside the target* — `t.count`,
   * decremented on every go — which is the mechanism a stack-mover uses, where
   * the number means "how many of this pile" and the island reads it off the
   * target. A craft's number never meant that. It meant *how many goes*, which
   * is `goes`, which travels through `rpc_act`'s `p_times` and which the craft
   * window never sent: so the island was asked for one craft with a meaningless
   * 19 tied to it, and made one.
   *
   * With `goes` doing the counting, all this has to answer is whether the
   * bench can go round again. A recipe is no longer a `quantity` action, and
   * the toolbelt will offer it by the handful like every other job.
   */
  const more = (t: Target, g: Game): boolean =>
    t.kind === 'item' && recipeReason(r, g, t.uid) === null;
  /**
   * Keep a run of goes going on the next pile of the same thing, once a go has
   * used up the pile it was started on.
   *
   * A run is aimed at one stack, and a job whose stack has gone has nothing
   * left to do (`applies`). That was right while every pile of a thing sat in
   * the pack as one stack. With the stores beside you counted in, twenty goes
   * asked for off two logs in the pack and a crate of them would stop at the
   * second, with the crate untouched. So the job moves on to the next pile of
   * the same thing, of the same wood or metal: the pile the next go would have
   * reached for anyway.
   */
  const carryOn = (t: Extract<Target, { kind: 'item' }>, g: Game, was: Item | undefined, mat: string | undefined): void => {
    if (!was || g.craftItem(t.uid, reachFor(g, r))) return;
    const next = g.craftStock(undefined, false, reachFor(g, r)).find((s) => s.item.id === was.id && (!mat || s.item.extra === mat));
    if (next) t.uid = next.item.uid;
    // None of that wood or metal left: the run stops at the next go (`ranOut`), rather than going on in another.
    else if (mat) RAN_OUT.set(t, { item: was.id, material: mat });
  };
  /** Why a run that has used up the last of its material stops: the island's `craft_ran_out`. */
  const ranOut = (t: Target, g: Game): string | null => {
    const o = RAN_OUT.get(t);
    if (!o || t.kind !== 'item' || g.craftItem(t.uid, reachFor(g, r))) return null;
    const i = r.inputs.find((x) => x.item === o.item);
    return ranOutSaid(i ? needOf(g, r, i) : 1, o.item, o.material);
  };
  return {
    id: r.id,
    label: r.label,
    verb: r.verb,
    skill: r.skill,
    tool: r.tool,
    stamina: r.stamina,
    baseTime: r.baseTime,
    difficulty: r.difficulty,
    repeat: true,
    // Aimed at a stack of one of its materials, wherever a craft may reach it:
    // the pack, a bag on your back, or a store within `CRAFT_REACH`.
    // Or a run that has used up the last of its material, which `check` stops in its words.
    applies: (t, g) => t.kind === 'item' && (ranOut(t, g) !== null || materials.includes(g.craftItem(t.uid, reachFor(g, r))?.id ?? '')),
    // A carved figure is of a kind seen in the field guide, chosen at the bench (`garden.ts`; the island's `craft_ran_out`).
    check: (t, g) => ranOut(t, g)
      ?? (r.result === CARVED_FIGURE ? figureRefusal((k) => g.guide.has(k, 'seen'), (t as { species?: string }).species) : null)
      // And a plush of a kind tamed, chosen at the needle (`adorn.ts`; the island's `craft_ran_out`).
      ?? (r.result === PLUSH ? plushRefusal((k) => g.guide.has(k, 'tamed'), (t as { species?: string }).species) : null)
      ?? recipeReason(r, g, t.kind === 'item' ? t.uid : undefined),
    // Counted with the stack it was started on, which may be one the settings would not have picked.
    maxRepeat: (t, g) => recipeStatus(r, g, undefined, g.craftStock(t.kind === 'item' ? t.uid : undefined, false, reachFor(g, r))).max,
    perform: (t, g) => {
      if (t.kind !== 'item') return;
      // Everything this go may spend, listed once: the pack, then the bags,
      // then the stores within reach, nearest first -- and the stack it was
      // started on, whatever the settings say about rare stock.
      const stock = g.craftStock(t.uid, false, reachFor(g, r));
      const was = stock.find((s) => s.item.uid === t.uid)?.item;
      // An oven holds its heat evenly: what would burn over a fire comes out right.
      const oven = r.station === 'campfire' ? g.hotOvenNear() : r.station === 'oven' ? g.litOvenNear() : undefined;
      const ease = g.mindEase() + (oven ? 10 : 0);
      // What it is being made of decides how stubborn the work is: oak and
      // the deep metals fight the hands that shape them.
      const mat = chooseMaterial(g, r, t.uid, undefined, stock);
      // Worked out before anything is used up, since using things up changes
      // the answer.
      const strict = new Map(r.inputs.map((i) => [i.item, strictInput(stock, r, i.item)]));
      const hard = (r.difficulty ?? 0) + matOf(mat).difficulty;
      // Surer for a perk on the recipe (a Mason's Sure Chisel, a Tailor's Sure Needle).
      if (r.difficulty !== undefined && !g.sureCheck(r.id, r.skill, hard, toolQl(g), ease)) {
        // The term that cost the go most, as the island's `perform_craft` reads it (`fail_why(mat)`).
        const why = g.failWhy(matOf(mat).difficulty);
        // A scroll that fails loses its motes and damages the sheet it was being written on (`scrollFails`).
        if (scrollOf(r.result)) {
          const harm = scrollFails(stock, r, t.uid);
          carryOn(t, g, was, mat);
          g.missed();
          g.gainSkill('mind_logic', tryGain(false, CRAFT_HEAD));
          g.logMsg([r.fail && r.fail + why, scrollHarmSaid(harm)].filter(Boolean).join(' '), 'event');
          return more(t, g);
        }
        // Nothing used up: what it would have used is damaged, by its own QL
        // (`faildamage.ts`), off the stacks a go would have spent and in that
        // order -- but not, now and then, for a perk on the recipe (a Mason's
        // or a Tailor's Nothing Wasted), as the island has it.
        const keep = g.perk(`spare:${r.id}`, 0);
        const spared = keep > 0 && g.rand() < keep;
        // And the stone spared, whatever else is damaged, for an Artisan's Keep the Stone.
        const stone = !spared && g.perk(`stone:${r.id}`, 0) > 0 && r.inputs.some((i) => i.item === 'gem');
        const hurt: string[] = [];
        if (!spared) {
          for (const i of r.inputs) {
            if (stone && i.item === 'gem') continue;
            const need = needOf(g, r, i);
            if (i.litres) {
              const from = litreSources(g, i.item, reachFor(g, r), stock);
              if (litresAtHand(from) >= need) hurt.push(failLitresSaid(liquidWord(i.item), need, failLitres(from, need)));
              continue;
            }
            // Above Ropemaking 50 a failed lay-up damages half its fibre, the rest untouched (`ropeFailUnits`).
            const hit = isLayUp(r.id) ? ropeFailUnits(need, g.skills.get(r.skill)) : need;
            hurt.push(...damageDrawn(drawFor(stock, i.item, need, t.uid, mat, strict.get(i.item)) ?? [], hit));
          }
          g.events.emit('inventory');
          carryOn(t, g, was, mat);
        }
        g.missed();
        g.gainSkill('mind_logic', tryGain(false, CRAFT_HEAD));
        g.logMsg(failDamagedSaid((r.fail ?? `Failed: ${lower(r.result)}.`) + why, hurt), 'event');
        if (spared) g.logMsg(SPARED, 'event');
        if (stone) g.logMsg(STONE_KEPT, 'event');
        return more(t, g);
      }
      const fromInputs = r.qlFromInputs ? inputQl(stock, r, t.uid, mat) : 0;
      // The rope in it, by mass, off the stacks a go spends first, for a boat's or a trap's share (`ropework.ts`).
      const rope = r.ropeShare ? ropeQl(stock, r, t.uid, mat) : null;
      // A scroll is never better than the sheet it is written on, read off the sheet a go spends first.
      const sheet = scrollOf(r.result) ? drawFor(stock, 'papyrus', SCROLL_SHEETS, t.uid)?.[0]?.item.ql : undefined;
      // What the parts the anvil beat out carry of their makers' marks, read
      // off the stacks a go spends first, before spending them: a Smith's Keen
      // Edge in a sword blade goes into the sword whoever fits it.
      const parts = itemDef(r.result).stackable ? [] : r.inputs.filter((i) => MOULD_BY_MAKES.has(i.item) || MARKED_PARTS.has(i.item))
        .map((i) => drawFor(stock, i.item, needOf(g, r, i), t.uid, mat, strict.get(i.item))?.[0]?.item)
        .filter((it): it is Item => !!it);
      // A Cook's Frugal Cook: one of the first ingredient that is not a
      // vessel, at the quality of the stack it came off, now and then.
      const spare = r.inputs.find((i) => !VESSELS[i.item] && i.item !== 'bucket');
      const spareQl = spare ? drawFor(stock, spare.item, needOf(g, r, spare), t.uid, mat, strict.get(spare.item))?.[0]?.item.ql : undefined;
      // A Tailor's Lye Saver: now and then the vessel's liquid is not used up,
      // and the full vessel stays as it was rather than coming back empty.
      const keepVessel = g.perk(`lye:${r.id}`, 0);
      const vesselKept = keepVessel > 0 && g.rand() < keepVessel;
      // The pot, the bowl or the jar it is done in, and what its maker put into it: a serving more of
      // a dish for an Artisan's Deep Pot, and what is put up in it keeping longer for their Sealed Jar.
      const vessel = r.tool ? g.inventory.tool(r.tool) : undefined;
      const served = isDish(r.result) ? serveOf(vessel) : 0;
      const keeps = vessel ? markOf(vessel, 'keeps') : 1;
      // What a boil takes of its dyestuff, to say so when it comes off (`boiledDye`).
      const boiled = r.result === DYE_BUCKET ? needOf(g, r, r.inputs[0]) : 0;
      // The units used up, by their rarity, for what rare ones put on the
      // chance of a rare one (`rarityBands`). A bucket of water or lye is the
      // bucket's rarity and the bucket comes back, so it is no ingredient.
      const used = rarityTally();
      for (const i of r.inputs) {
        if (vesselKept && VESSELS[i.item]) continue;
        if (i.litres) {
          if (!takeLitres(litreSources(g, i.item, reachFor(g, r), stock), needOf(g, r, i))) return;
          continue;
        }
        if (!consumeAcross(stock, i.item, needOf(g, r, i), t.uid, mat, strict.get(i.item), VESSELS[i.item] ? undefined : used)) return;
      }
      carryOn(t, g, was, mat);
      /*
       * Two rules, and which one a recipe takes is whether the thing is made
       * out of its parts or made by the hands out of raw stuff.
       *
       * A pickaxe is its head. It was taking the second rule -- a straight
       * roll on carpentry, with the head thrown away -- so an eighty-four
       * quality vein, mined at ninety-three, smelted, poured and forged into
       * a head worth seventy-eight became whatever the roll said, and every
       * step of the metal before it counted for nothing. Reported from the
       * island as a wall: the best anybody could get out of an eighty-four
       * ore was seventy-two, however good their mining.
       *
       * So the seventeen recipes that join a forged part to a handle take the
       * first rule now, the one the alloys have always taken: the parts,
       * weighed by how much of each goes in, and the hands deciding how much
       * of that survives -- 78% of it at no skill and 99.7% at a hundred. The
       * ceiling is the parts; nothing is finer than what it is made of.
       */
      const handed = r.qlFromInputs ? Math.max(1, Math.min(100, fromInputs * inputKeep(g, r))) : g.productQl(r.skill, toolQl(g) + (oven ? oven.ql * 0.3 : 0));
      const rolled = rope === null ? handed : ropeBlend(handed, rope, r.ropeShare ?? 0);
      // And better for a perk on the recipe (a Cook's Fine Fare), and for a Masterwork on the station it is made at
      // (`Game.masterAt`), and a scroll never better than its sheet, whatever made it.
      // And better at a rope walk, for a lay-up (`ROPE_WALK_QL`).
      const better = Math.min(100, rolled * g.perk(`ql:${r.id}`, 1) + (r.station ? g.masterAt(r.station) : 0) + ropeWalkQl(g, r.id));
      const ql = sheet === undefined ? better : Math.min(better, sheet);
      // More, the go a bauble on the trade comes up in the altar of the settlement
      // you work on, and more again for a perk (a Carpenter's Clean Sawing).
      const goes = g.madeAGo(r) + served;
      // A boil fills the one bucket it is done in, so a bauble has no go to add to it (`boiledDye`).
      const count = r.result === DYE_BUCKET ? goes : g.baubleYield(r.result, goes);
      // What the maker's perks put into it, which stays with it (a Carpenter's
      // Deep Drawers, a Smith's Temper Bath, a Cook's Hearty), over what its
      // parts carried. A pile of the same thing marked the same way is one
      // pile, and it goes in with the mark so that it stacks by it.
      const stackable = !!itemDef(r.result).stackable;
      const own = stackable ? makersMark((k, d) => g.perk(k, d), r.result) : overParts(partsMark(parts), makersMark((k, d) => g.perk(k, d), r.result));
      const mark = keeps !== 1 ? { ...(own ?? {}), rot: markOf({ mark: own }, 'rot') * keeps } : own;
      const marked = mark && Object.keys(mark).length ? mark : undefined;
      // Now and again a thing comes off the bench better than the hands that
      // made it had any right to produce, the odds bettered by a perk on the
      // recipe (a Carpenter's Master Joiner) and by the rare things that went
      // into it, each step by its share of the units used (`rarityBands`).
      // Rolled before it goes into the pack, and rare work carries its maker's
      // name, so that it starts a pile of its own: set after, it made the whole
      // pile it went onto rare.
      // And twice the chance of the first step with an ancient stamp carried, which a go comes off (`pressStamp`).
      const rare = rollRarityFrom(g.rand, used, pressStamp(g, g.perk(`rare:${r.id}`, RARITY_ODDS[0])));
      const rareIn = rareInputSaid(used);
      // Set going rather than made: sealed in its vessel, to be opened when ready (`ferment.ts`).
      if (r.ferment) {
        if (rareIn) g.logMsg(rareIn, 'event');
        sealFerment(g, r, ql, rare);
        g.gainSkill('mind_logic', tryGain(true, CRAFT_HEAD));
        return more(t, g);
      }
      const item = g.inventory.add(r.result, {
        count, ql, extra: r.extra ?? mat, ...(stackable && marked ? { mark: marked } : {}), ...(rare ? { rare } : {}),
        // Rare work, and one thing made at the signing QL, carries its maker's name (`signing.ts`).
        maker: madeBy(g.player.name, r.result, ql, rare),
      });
      if (!stackable && marked) item.mark = marked;
      // A boil leaves its dye in the bucket it was boiled in (`dyes.ts`).
      if (r.result === DYE_BUCKET) boiledDye(g, item, r.inputs[0].item, boiled);
      // What the rare ingredients put on the chance, said whether or not it came up.
      if (rareIn) g.logMsg(rareIn, 'event');
      if (rare) {
        g.note(['', 'rare', 'supreme', 'fantastic'][rare]);
        g.logMsg(RARITY_WORD[rare], 'skill');
      }
      g.madeIt(r.result, item.ql, count, rare);
      for (const [id, n] of r.returns ?? []) {
        if (vesselKept && r.inputs.some((i) => VESSELS[i.item]?.empty === id)) continue;
        g.inventory.add(id, { count: n, ql: 20 });
      }
      if (vesselKept) g.logMsg(VESSEL_KEPT, 'event');
      if (spare && g.rand() < g.perk(`keep:${r.id}`, 0)) {
        g.inventory.add(spare.item, { count: 1, ql: spareQl ?? item.ql });
        g.logMsg(`Frugal Cook: ${article(spare.item)}${lower(spare.item)} kept.`, 'event');
      }
      // Working a thing out with your hands is what sharpens the head.
      g.gainSkill('mind_logic', tryGain(true, CRAFT_HEAD));
      // Saying the count made, where a perk makes more than the recipe's own (a Tailor's Even Thread).
      g.logMsg(madeSaid(r.result, goes, mat, item.ql, r.done), 'event');
      return more(t, g);
    },
  };
}

export const RECIPE_ACTIONS: ActionDef[] = RECIPES.map(recipeAction);
export const RECIPE_BY_ID = new Map(RECIPES.map((r) => [r.id, r]));
/**
 * Recipes renamed, by the id they had: sleeves and plate arms became shawls. What this browser kept under the old
 * id (pinned and recent recipes, the shopping list) is read under the new one (`recipeNow`); the island moved its own.
 */
export const RECIPE_RENAMED: Readonly<Record<string, string>> = {
  make_cloth_sleeves: 'make_cloth_shawl', make_leather_sleeves: 'make_leather_shawl', make_scale_sleeves: 'make_scale_shawl',
  make_chain_sleeves_mould: 'make_chain_shawl_mould', make_plate_arms_mould: 'make_plate_shawl_mould',
};
/** A recipe id as it is now, for one kept under the id it had before a rename (`RECIPE_RENAMED`). */
export const recipeNow = (id: string): string => RECIPE_RENAMED[id] ?? id;

