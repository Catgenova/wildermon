import { PICK_SLACK, PICK_SLACK_TOUCH } from '../../render/pickslack';
import { FIRST_TAME_SAYS } from '../../game/firsttame';
import { IVY_CLIMB, IVY_HANG, LAST_STAGE, MOSS_SPREAD, ROOTS_APART, STAGE_DAYS } from '../../render/growth';
import { NEW_DAYS, newTitle } from '../../game/badges';
import { MONSTER_GROWTH } from '../../render/monster-size';
import { CROSS_CARE, CROSS_CHANCE, CROSS_SKILL, HYBRID_HARDY, HYBRID_WORK, HYBRIDS } from '../../game/hybridlist';
import { FORGET_AFTER, LOADING_AT_ONCE, SLICE_MS } from '../../render/wildermon';
import { ACT_SECS } from '../../render/beasts';
import { NAME_PX } from '../../render/namelabels';
import { KNEES_EASED, KNEES_OUT } from '../../sculpt/anim/clips/seated';
import { BODY_BUDGET_MS } from '../../render/bodybudget';
import { QUALITY } from '../../render/bodies';
import { AURA_FORM_ODDS, COLOUR_FORM_ODDS, FORM_PASS, formGives, formName, SIZE_FORM_ODDS } from '../../game/wildforms';
import { BUILD_COUNTS, MOST_GOES } from '../buildCounts';
import { PLAN_AREA_MOST, PLAN_UNDO_SECONDS } from '../../game/planarea';
import { UPDATE_CHECK_MS } from '../update';
import { STALE_BUILD } from '../../version';
import { JOURNAL_TABS } from './journaltabs';
import { RESPAWN_ARM_MS } from '../respawn';
import {
  BLOWS_LABEL, CAUSE_LABEL, CAUSE_SAID, DEATH_BLOWS, DEATH_BLOWS_SECS, DEATH_TITLE, KILLING_BLOW, RESPAWN_HOLD, THINGS_LABEL, WHEN_LABEL, WHERE_LABEL,
} from '../../game/deathcard';
import { BLOCK_SECS, FLINCH_LIT, FLINCH_SECS, STUMBLE_SECS } from '../../game/fight';
// ---- spellcasting (What's new 593) ----
import { ALL_SPELL_IDS, spellInfo } from '../../render/spells/info';
import { RELEASE_MOTES, RELEASE_SECS } from '../../render/fx/cast';
import { FALL_SECS } from '../../game/fell';
import { CLIMB_RUN, RUNG } from '../../game/ladderclimb';
import { MAP_LEGEND, SETTLEMENT_BORDER_PX, MAP_ZOOM_MIN } from './minimap';
import { FAST_DPR, LOW_POWER_FPS, RENDER_SCALES, SETTING_DEFAULTS } from '../../game/settings';
import { AUTO_GAIN, AUTO_LEAST_DPR, AUTO_OVER, AUTO_SCALES } from '../../engine/autoscale';
import { BLOSSOM } from '../../audio/music/tracks/blossom';
import { ALL_TRACKS, playlistSays } from '../../audio/music/playlist';
import { CUT_POLL_MS, CUT_QUIET_MS, RECONNECT_RETRY_MOST_MS, RECONNECT_RETRY_MS, RECONNECTING } from '../phone';
import { BOOT_PHASES, NEAR_REACH, TREE_WAIT_MS } from '../bootsteps';
import { POST_FOLLOW_REACH } from '../../game/posts';
import { AROUND_MOST, aroundStoreTrades } from '../../game/around';
import { AUTO_EAT_AT } from '../../game/autoeat';
import { CRATE_DEFS, CRATE_KINDS_SAID, rackPutLine, STORE_REACH } from '../../game/crates';
import { BASE_QUEUE, CREATURE_REACH, WALK_TRIES, DEED_GAP, DEED_SPACING, DEED_STONE_GAP, DAMAGE_WARN, QUEUE_PER_MIND, FORAGE_COOLDOWN, KIT_LEFT_OUT, KIT_QL, SPROUT_COOLDOWN, STARTER_FOOD, STARTER_FOOD_COUNT, STARTER_KIT, TRAVEL_LEG, deedLevel } from '../../game/game';
import { ROT_SOON } from '../../game/rot';
import { FAIL_EXAMPLE_AT, FAIL_FACTORS, FAIL_LEAST, FAIL_WHY_JOBS, failFactor, failFactorSaid } from '../../game/failwhy';
import {
  BODKIN_HIDE, BURN_WEAR, CONSIDER_EASY, CONSIDER_HARD, CRIT_BASE, CRIT_HIT, CRIT_KNIFE, CRIT_PER_SKILL, DODGE_FROM, DODGE_PER_CONTROL, DODGE_PER_KG, KNIFE_BLEED,
  KNIFE_BLEED_SECS, STAGGER_MAUL, THREAT_HOLD, VENOM_DRAIN, VENOM_SECS,
} from '../../game/fight';
import { ENCHANT_BREAK, ENCHANT_HARM, ENCHANT_LEAST, ENCHANT_MOST, ENCHANT_SAID, ENCHANTERS_PLINTH, enchantHitChance, ENCHANTMENT_LIST, ENCHANTMENTS, ICE_WEAPON_ENCHANTS, ON_WORDS, SCROLL_HARM, wrongKind } from '../../game/enchant';
import { EFFECT_HEAD, EFFECT_TAIL, enchantLineAt } from '../../game/enchanting';
import { STUN_SECS } from '../../game/fight';
import { LAYOUT_NAMES } from '../../game/keybinds';
import { SNAP } from '../windows';
import { CELL, CLEAR_CELLS } from '../snapgrid';
import { JOINT_EVERY, PIN_EVERY, STITCH_EVERY } from '../runecut-dress';
import { lifeWords } from '../runecut-life';
import { islandTime, LOCAL_NIGHT_ENDS, LOCAL_NIGHT_STARTS } from '../theme';
import { FRAME_REACH, FRAME_REACHES, FRAME_RIM, FRAMES, frameLabel, frameOddities, RIM } from '../runecut-art';
import { SALE_DAYS, SALES_SHOWN } from '../../game/prices';
import { CRAFT_TABS, craftTabOf, MAKES_SECTION, RECENT } from './craft';
import { PREVIEW_FPS, PREVIEW_H, PREVIEW_W, STAGE_SECS } from '../craftpreview';
import { CAMPFIRE_LOGS } from '../../render/kit/campfire';
import { BAKE_STEPS } from '../../render/runestone';
import { SACK_FULL } from '../../render/kit/sack';
import { STANDING_A, WILDERMON_A } from '../../game/journal-a';
import { LEVEL_REACH } from '../../render/levelmarks';
import { DAMAGE_MAX as NEWS_DAMAGE_MAX, PLACED_REACH, QL_TOP as NEWS_QL_TOP } from '../../game/limits';
import { FAIL_DAMAGE_SAID } from '../../game/faildamage';
import { SPIRAL_TREADS } from '../../game/spiral';
import { BACK_PACE, BACK_SLACK, CIRCLE_R, COWARD_AT, COWARD_DRAG, DRAW_WALK, FALL_BACK, GUARD_RANGE, HUNTER_TURN, KEEP_OFF, MONSTER_TURN, PACK_CALL, PACK_MOST, THROW_HIT, THROW_REACH } from '../../game/fight';
import { FIGHT_QUIET, ARM_SLOW_MOST, ARMOUR_VS, armourSays, BLINDSIDE, blowSays, CROWD_BLOCK, FLANK_HIT, HEAVY_EVERY, HEAVY_HIT, HIDE_NAMES, HIDES, hideSays, LEG_SLOW_MOST, sideOf, WIND_UP, BLOW_DEFENSIVE, BLOW_HUNTER, BLOW_PREY, FIGHT_BACK_STILL, FIGHT_GIVE_UP, FIGHT_LEASH, FIGHT_STANCE_NAMES, FIGHT_STANCES, FIST, FOLLOW_RANGE, stanceSays, SWING_FLOOR, SWING_WIND, SWING_WIND_KG, swingSeconds, TARGET_RANGE, TIRED_AT, TIRED_SLOW, armourSwingSays, overburdenSwingSays } from '../../game/fight';
import {
  CELLAR_DECAY, CELLAR_DEPTH, CELLAR_SOIL, COLUMN_SHARE, SINGLE_STAIRS_NAME, SINGLE_STAIRS_SHARE, SPIRAL_STAIRS_NAME, STAIRS_SHARE, columnBill, floorBill, GLASS_ROOF, heftWord, OBSIDIAN_GLASS, OBSIDIAN_GLASS_OPACITY, onlySaid, takesAs, INDOORS_DECAY, INDOORS_REST, JETTY_REACH, MATERIAL_BY_ID, MATERIALS as WALL_MATERIALS, RAILING_HEIGHT,
  NO_PLAN_FROM, OUTSIDE_STAIR_LEVEL, roofShapeDef, roofShapeOf, WALL_HEIGHT, WALL_TYPE_BY_ID, wallBill as typeBill,
  STOREY_JOBS, describeNeeds, GARDEN_BED, floorSaid,
} from '../../game/building';
import { CELLAR_DAYLIGHT } from '../../game/cellar';
import { wayUpSaid } from '../../game/game';
import { materialName } from '../../game/buildActions';
import { BED, BED_COVERED, bedStoreySaid } from '../../game/gardenbed';
import { LIFE_MOTES_EACH, MOTE_ELEMENTS, POULTICE_HEAL, STATUE_MOTES, WATER_MOTE_NEED, WATER_MOTES_EACH } from '../../game/motes';
import { COUNTER_HOLDS, COUNTER_REACH, COUNTER_WALL } from '../../game/counters';
import { candleBurn, lanternReach, PLINTH_BUSY_REACH, PLINTH_REACH, torchBurn } from '../../game/light';
import { flameSources } from '../../game/lantern';
import { ACTION_FLOOR, ACTION_PACE, WORLD_PACE } from '../../game/pace';
import { EARLY_SKILL_BELOW, EARLY_SKILL_MUL, GAIN_RATE, MIN_GAIN, PAST_TOP, playerGain, SKILL_BY_ID, SKILL_TOP, skillGain } from '../../game/skills';
import { favourCap, PRAYER_GAIN, PRAYER_PEAKS, PRAYER_REST, prayerWorth, statueFollowers } from '../../game/faith';
import { statueName } from '../../game/patronlist';
import {
  calmCap, CHOOSE_AT, PATH_PICK_BY_ID, PATH_TIER_AT, PATHS, PICKS_PER_TIER, picksOf, SIT_CALM, SIT_WORTH, TECHNIQUES,
} from '../../game/meditation';
import { tryGain } from '../../game/learn';
import { DRIVING_LEARN, DRIVING_TOP, drivingPace, SAILING_LEARN, SAILING_TOP, sailingPace, TRAVEL_TOP_AT, VEHICLE_QL_TOP, vehicleQlPace } from '../../game/travel';
import { deckBill, metres, PIER_CLEAR, PIER_DROP, PIER_WALL_DROP, PIER_WATER } from '../../game/piers';
import { COOLING_DRAUGHT, DRAUGHT_DROP, DRAUGHT_FILL, DRAUGHT_SECS, HEAT_BURN, HEAT_DRAIN, HEAT_FILL, HEAT_ICE, HEAT_NEAR, HEAT_SCALE, LAVA_BAND, LAVA_BURN, LAVA_CELL, LAVA_DESIGNS, LAVA_HEART, LAVA_PATHS, LAVA_RADIUS, SERYLL_HEART } from '../../game/lava';
import { COIN_FIND_ONE_IN, COIN_FINDS_A_DAY } from '../../game/forage';
import { BURYABLE, BUSH_DEFS, ISLAND_FRUIT, PRUNE_LOGS, pruneLogs, ROCK_VARIANTS, TILE_DEFS, TileType, TREE_AGES, TREE_DAWN_UTC, TREE_DEFS } from '../../world/tiles';
import { gateOf, SEAM_GATE } from '../../game/skillgates';
import { OWN_FRUIT_SHARE, REGIONS } from '../../world/regions';
import { TREASURE_TIERS } from '../../game/treasure';
import { ISLAND_ELEMENT, MOTES_LEAST, MOTES_MOST, MOTES_MOST_AT, MOTES_STEP, SEASON_ELEMENT, SWIRL_DARK, SWIRL_LIGHT, SWIRL_SEASON, SWIRLS_A_DAY } from '../../game/motes';
import { HEMS_A_FRAME, LIGHT_RES, RING_REACH, THREAT_SHADE, THREAT_SHADE_HUNTING } from '../../render/renderer';
import { FLOWER_COLOURS, FLOWER_KINDS } from '../../render/flowers';
import { BUSH3D_SPECIES, LOGS_DRAWN, STUMP3D_SPECIES, SUN_STEPS, SWAY_MS, TREE3D_SPECIES } from '../../render/trees3d';
import { FIELD_LAYOUTS } from '../../render/crops';
import { TURNS } from '../../render/view';
import { BUDGET as BEAST_BUDGET, STAND_FPS } from '../../render/beasts';
import { BIND_BY_ID, keyName } from '../../game/keybinds';
import { RUNESTONES, SAFE_RING, START_GAP, STONE_SPAN, TELE_FAR, TELE_FAST, TELE_NEAR, TELE_QL_HIGH, TELE_QL_LOW, TELE_SLOW } from '../../game/runestones';
import { BAG_CARRY as BAG_CARRY_293, BAG_CARRY_QL, bagCarry, bagCarryPct } from '../../game/gear';
import { ARMOUR as ARMOUR_712, ARMOUR_CLASSES as ARMOUR_CLASSES_712 } from '../../game/gear';
import { ARMOUR_SWING_BY as ARMOUR_SWING_BY_712 } from '../../game/fight';
import { OLD_AT as OLD_AT_287, OLD_FOR as OLD_FOR_287, YOUNG_FOR as YOUNG_FOR_287 } from '../../game/creatures';
import { AROUND_LEASH as AROUND_LEASH_602, AROUND_LEFT as AROUND_LEFT_602 } from '../../game/creatures';
import { PIER_SHOO as PIER_SHOO_602 } from '../../game/piers';
import { RANGE_PER_STEP as RANGE_PER_STEP_606, SKILL_STEP as SKILL_STEP_606 } from '../../game/creatures';
import { PULL_LEARN } from '../../game/creatures';
import { MINING_SECONDS as MINING_SECONDS_705 } from '../../game/pace';
import { HAUL_LEARN as HAUL_LEARN_290, HAUL_LEARN_RISE as HAUL_LEARN_RISE_290, HAUL_LEARN_STEEP as HAUL_LEARN_STEEP_290 } from '../../game/creatures';
import { HAUL_LEARN as HAUL_LEARN_450, HAUL_LEARN_STEEP as HAUL_LEARN_STEEP_450, HAUL_STEEP_AT as HAUL_STEEP_AT_450 } from '../../game/creatures';
import { SEASON_DAYS, SHORT_SEASON_DAYS, YEAR_DAYS, YEAR_FROM } from '../../world/calendar';
import { ENCHANT_HEAD, HOARD_HEAD, MIND_GAIN, PROSPECT_HEAD, SOUL_GAIN, TAME_HEAD } from '../../game/learn';
import { BARTER_IDLE, BARTER_REACH, BARTER_SAID } from '../../game/barter';
import { GOALS_B } from '../../game/journal-b';
import { FRUITING } from '../../game/fruiting';
import { bloomPiecesSaid, SKEP_CLUMP_HOURS, SKEP_HOLDS, SKEP_IDLE, SKEP_REACH, SKEP_WAX_EVERY } from '../../game/bees';
import { BUTTER_PATS } from '../../game/dairy';
import { CELLAR_AGEING, WINE_AGE_CAP, WINE_AGE_RATE } from '../../game/ageing';
import { CUT_VINE, GRAPE_SEASON, TRELLIS_RULE, VINE_BEARS } from '../../game/vineyard';
import { SEASONS } from '../../world/calendar';
import { ARTIFACT_FOR, SHEAR_FROM, SHEAR_WOOL } from '../../game/creatureActions';
import { MINE_JOB, OUTCROP_KINDS, OUTCROP_MINE, OUTCROP_QL, OUTCROP_USES } from '../../game/outcrops';
import { BREW_SPRING, BREW_SPRING_ALREADY, BREW_SPRING_MUL, BREWING_ACTION_BY_ID, BREWS, GRAPE_WINE_GRAPES, UNDRINKABLE } from '../../game/brewing';
import { CHART_LEAST, CHART_QL_PER_TILE, CHART_SHEET } from '../../game/cartography';
import { MEAD_AGE_CAP, MEAD_AGE_RATE } from '../../game/ageing';
import { WHEY_FEED } from '../../game/dairy';
import { GATHER_SKILL, LEARN_PACE as PACE_258, LEARN_PACE, PULL_PACE_TIMES, sparTaskSays } from '../../game/creatures';
import { BED_REST, BLOW_SHARE, CREATURE_ATTACK_MUL, CREATURE_HEALTH_MUL, DEN_HEALTH, REGEN_KEPT, REGEN_WILD, restFor, SPECIALTY_AT, SPECIALTY_BONUS, STANCE_NAMES, TIRE_GOES, UNFED_PACE, UPKEEP_FOR, workDuration } from '../../game/creatures';
import { BARDING_CUT, GEAR_FLOOR, GEAR_QL_LEAST, GEAR_SIZES, HARNESS_PACE, PACK_LOADS } from '../../game/wildgear';
import { favouriteOf, fedBonus, FED_CARE, FED_FAVOURITE, FED_FOR, FED_LEARN, levelSkill, stageLevels, TAME_HARD, tameLearn, tameNeeds, WILD_STAGE_CHANCE, WILD_STAGE_ODDS, WILD_STAGE_TAME } from '../../game/creatures';
import { type AbilityId, type FightStyle, abilityName, abilitySays, BASE_STATS, EVOLVE_AT, FILE_RARITY_ODDS, POT_MOST, POT_STEP, GATHER_DO, GATHER_VERB, GRAZE_FILL, LEARNS_SAYS, seasonSays, stageSays, STYLE_SAYS, learnPaceSays, STAGE_LOADS, stageWorkSays, TEND_REACH, workerSkipsTools } from '../../game/creatures';
import { DELIVER_REACH, NOTICE_KEEP, NOTICE_MAIL_DAYS, NOTICE_MAX, WORK_OPEN_MAX } from '../../game/noticeboard';
import { STORE_LOG_CAP } from '../../game/ranks';
import { ORDER_STANCES, VISIT_KEEP_DAYS } from '../../game/visitors';
import { SIGN_MAX, SIGN_QL } from '../../game/signing';
import { DYE_PANE_LITRES } from '../../game/dyestuffs';
import { blockSays, reachSays } from '../../game/fight';
import { BLOOMS, BUSH_FLOWER_FROM, evergreen, LEAF_DAYS, SHED_DAYS, TURN_DAYS } from '../../render/foliage';
import { lifeSeasons } from '../../render/life';
import { LAYERS, TRIAL_SECONDS } from '../../render/timings';
import { SHORE_ROCK, SURGE_PERIOD, SURGE_UP, SWELL_RATE, WATER_STOPS, WET_ROCK, WET_SAND } from '../../render/water';
import { WALK_FRAMES } from '../../render/figure';
import { EMOTE_BY_ID } from '../../game/emotes';
import { SPELL_VISUALS } from '../../render/spells';
import { furnitureDef, liquidCapacity, POND_EVERY, STATION_REACH, WATER_AT_HAND, type PlacedFurniture } from '../../game/furniture';
import { billWords, CHARGE_PER_QL, CHARGE_QL, chargesFor, countOf, DRINK_LITRES, LIQUID_NAME, LITRE_KG, lyeAshFor, LYE_ASH_PER_LITRE, RARITY_ROOM, TAN_LYE, type Item } from '../../game/items';
import { RUNE_GATE, RUNE_GATE_FADE, RUNE_GATE_GLOW_REACH, RUNE_GATE_REACH, RUNE_GATE_RISE, runeGateName } from '../../game/runegate';
import { METALS, INGOT_LUMPS, INGOT_WEIGHT, MOULD_BY_ID, MOULD_SKILL, MOULDS, SMITH_TOOL } from '../../game/metal';
import { meltFits, meltLumps, meltQl } from '../../game/melt';
import { furnaceMadeSaid, meltingSaid, SMELTER_H, SMELTER_W } from '../../game/smelter';
import { STATION_KINDS, STATIONS, stationDecayAt } from '../../game/stations';
import { TOOL_JOBS } from '../../game/jobtools';
import { CLIP_OF_TOOL, clipOfJob } from '../../sculpt/anim/routes';
import { ORDER_LIFE } from '../../game/orders';
import { POST_LIFE_MIN } from '../../game/posts';
import { ACTION_BY_ID, deedAcrossAt, DROP_RAISE, PACKED_FIRST, SPADEFUL, GLAZE_ASH, GRASS_PER_CUT, GRASS_PLANT, KIT_MEND, MOSS_PER_CUT, MOSS_PLANT, WATER_MOTE_USES, WEAR_PER_GO } from '../../game/actions';
import { CIRCLET_SHARE, CIRCLET_STONES, GEMS } from '../../game/gems';
import { CRAFT_REACH, KNAPPED, knapRecipeId, lockedRecipes, ranOutSaid, RECIPE_BY_ID, RECIPES, recipeTitle, TRADE_BOOK_AT, type Recipe } from '../../game/recipes';
import { FIRST_FORMULA, FIRST_RELIC } from '../../game/craftgates';
import { BOOKS, bookDrops, RECIPE_DROP_ODDS, RECIPE_DROPPERS } from '../../game/recipebook';
import { BOARD_TOP, RECORD_STATS } from '../../game/boards';
import { BANNER_MS, LEAVING_MS } from '../deedbanner';
import { JAR_SEEDS, SEED_JAR, STAMP, STAMP_GOES, STAMP_RARE, TABLET, TABLET_BELOW, TABLET_GAIN, WHETSTONE } from '../../game/relicuse';
import { RELICS } from '../../game/archaeology';
import { BRACE_MOST, BRACE_STEP, BRIDLE_PACE, COLLAR_CUT } from '../../game/creatures';
import { cropYield, RIPE, seedSays, STAGE_NAMES } from '../../game/farming';
import { SEAT_ELSEWHERE, SEAT_STALE_S } from '../../net/supabase';
import { BUILD_WHOLE_EVERY, HEARTBEAT, IDLE_LOGOUT, LAND_STEP, LAND_UNFOGGED_EVERY, NEAR_WHOLE_EVERY, RECONCILE_EVERY, WORKER_REST_EVERY, WORKER_REST_FIRST, WORKER_REST_MOST, UNSTICK_REACH, UNSTICK_SEARCH } from '../../game/keep';
import { REPORTS_A_SESSION } from '../../net/errors';
import { ACT_MANY_MOST, VIA_MAX } from '../../net/island';
import { SAID_LAG_MS } from '../../net/heardlines';
import { CATCH_UP, MAX_STEP as CLOCK_STEP } from '../../engine/loop';
import { ALIGNMENT_NAMES, BAR_SLOTS, FAITH_SPELLS, FAITH_TIER_AT, PATRON_AT, PATRONS, SCHOOL_NAMES, slotsFor, SPELL_ON_WORDS, SPELL_ONS, SPELL_REACH, SPELLS_PER_TIER } from '../../game/patrons';
import { NEED_KINDS, NEED_LABEL } from './care';
import { HUNGRY_AT, HURT_AT } from './wildermon';
import { CARE_WANTING as CARE_WANTING_317, COOKED_MEAT_TOO } from '../../game/creatures';
import { GENDERS, HAIR_FADE, HAIRSTYLES } from '../../game/look';
import { MAX_ZOOM, SCULPTED_MAX_ZOOM } from '../../engine/camera';
import { article, burnsFor, capital, finePercent, listed, listedOr, numberWord, percent, readyIn, timeWords } from '../../game/words';
import { TRASH_ENDS, TRASH_RULE } from '../../game/trash';
import { OBSIDIAN_MATERIAL } from '../../game/materials';
import { METER_BAD, METER_WARN } from '../kit';
import { DEED_UPGRADES } from '../../game/deed';
import { LYE_USE, SHORE_REACH } from '../../game/placeables';
import { DEFAULT_RANKS, lacksSaid, NEWCOMER_RANK, permsOf, POWER, RANK_CAP, RANK_NAME_MAX, RANK_POWERS, rankMay } from '../../game/ranks';
import { DRESSING_RANK } from '../../game/wounds';
import { ANCIENT_EFFECTS, ANCIENT_PLUS, BAUBLE_HIGH, BAUBLE_LOW, BAUBLE_SHARE, BAUBLE_TIERS, baubleTimes, MINOR_SKILLS, REGRET_SHARE, YIELD_TIMES } from '../../game/baubles';
import { CLASS_AT, CLASS_TIER_AT, CLASSES, PERK_CLASSES, PERK_TIER_AT, PERKS_PER_TIER, tiersAtFor } from '../../game/classes';
import { spellDef, spellForce, spellsOf } from '../../game/arcane';
import { PERK_BY_ID, perksOf } from '../../game/perks';
import { CLASS_LEARN_BLOW, CLASS_LEARN_KILL, CLASS_LEVEL_START, CLASS_SPELL_BY_ID, CLASS_SPELLS, classSpellsOf, FIRE_LOW, FIRE_TOP, skinOf, spellTerms } from '../../game/talents';
import { HUSBANDRY_ACTIONS, ODDS_BAND, ODDS_BANDS_AT, ODDS_EXACT_AT, ODDS_LIKELY, ODDS_PLACES } from '../../game/husbandry';
import { BOON_BONUS, BOON_FOODS, knacksOf, skillWord, TINCTURE_BONUS, TINCTURE_SECONDS } from '../../game/boons';
import { TINCTURE_NAMES } from '../../game/remedies';
import { FED_SAID, SACRIFICE_SAID, SOUL_CHANCE } from '../../game/sacrifice';
import { GRAVE_KEEPS, GRAVE_REACH } from '../../game/graves';
import { DEATH_GRACE_HOURS, GRACE_SPARES, PLAYED_GAP } from '../../game/deathgrace';
import { RESTORE_HARM, RESTORE_HARM_SPREAD, RESTORE_TOOL_NEED } from '../../game/archaeology';
import { CARRY_BASE, CARRY_PER_STRENGTH, DAMAGE_MAX, DAY_SECONDS, DEEDS_JOINED, deedWorkersAt, goSeconds, MAX_DEED_LEVEL, NIGHT_ENDS, NIGHT_STARTS, QL_TOP } from '../../game/game';
import { UI_SIZE_MAX, UI_SIZE_MIN, UI_SIZE_PRESETS } from '../screen';
import { defaultKey } from '../../game/keybinds';
import { guideEntries, guidePages, wildShare } from '../../game/guide';
import { MUTE_FOR, MUTE_SHUTS, NEW_BODIES_A_DAY, REPORT_REASONS, REPORTS_A_DAY } from '../../game/keeper';
import { awayFor } from '../../game/away';
import { ANCIENT_HELM, ANCIENT_HELM_SIGHT, ANCIENT_SWORD, ANCIENT_SWORD_SWING, ARMOUR, ARMOUR_CLASSES, BANE_BONUS, OBSIDIAN_PIECES, SHIELDS, SLOT_NAMES, SLOTS, WEAPON_BY_ID, WEAPONS } from '../../game/gear';
import { JEWEL_PIECES } from '../../game/gems';
import { foodFill, itemDef, RARITIES, rarityBands, rarityChance, rareInputSaid, roomFor, unmendableSays } from '../../game/items';
import { SIGHT_FORM_AT, SIGHT_RARITY_AT } from '../../game/sighted';
import { improvable, IMPROVE_DAMAGE as MEND_DAMAGE, IMPROVE_FAIL_LEAST, IMPROVE_FAIL_SPREAD } from '../../game/improve';
import { JOB_GOES_MOST } from '../../game/mending';
import { BODY_RATES, weaponCarry } from '../../render/figure';
import { ACTION_SHARE, FEWER_SHARE, HIT_STOP_HEAVY } from '../../render/fx/actions';
import { BLOCK_SPARKS, CRACK_SECS, HIT_PUFF, SHOCK_REACH, SPIRAL_MOTES, SPLINTERS, STREAK_SECS, TWANG_SECS } from '../../render/fx/combat';
import { RUNE_SHARES } from '../../sculpt/anim/runes';
import { CATCH_DROPS, CATCH_SECS, FLICK_DROPS, OAR_DROPS, SPLASH_DROPS, SWIRL_SECS, TREAD_RING_SECS } from '../../render/fx/water';
import { AHEAD, BOB_RINGS } from '../../render/fx/fishing';
import { RECOVER_DROPS } from '../../sculpt/anim/clips/swim';
import { LIFT_DROPS, NET_LIFT, NET_SHAKES, SHAKE_DROPS } from '../../sculpt/anim/clips/net';
import { MOST_PARTICLES } from '../../render/spells/kit';
import { TRY_LEARN } from '../../game/learn';
import { BASE_SPEED, CLIMB_LEARN, CLIMB_LEARN_FROM, CLIMB_LEARN_STEEP, CLIMB_PER_LEVEL, MAX_STEP, strideAt } from '../../game/player';
import { staminaBarAbove, SWIM_LEARN } from '../../game/body';
import { CHAR_START, ORDINARY_GAIN, SOUL_PER_LEVEL, soulAbove } from '../../game/game';
import { AWARE_PER_LEVEL, AWARE_TRAIT_STEP, awareShareAbove, awareTraitEase } from '../../game/game';
import { DARK_WALK, DARK_WORK, NIGHT_EYES_FROM, TRACK_AWARE } from '../../game/learn';
import { KNACK_BY_LEARNING, KNACK_GO, KNACK_ODDS } from '../../game/titles';
import { ALL_GOALS, JOURNAL } from '../../game/journal';
import { ISLAND_GOALS, TRADE_GOALS, WILDERMON_GOALS_C } from '../../game/journal-c';
import { IDLE_WANTS, type Idle, idleSays, LEDGER_ITEMS, LEDGER_SHOWN, workDoneLine } from '../../game/workerlog';
import { IDLE_LABEL } from '../../game/workstats';
import { NAME_MAX } from '../../game/naming';
import { type GatherKind, bushVineSays, CULL_RANGE, COMPANION_SIGHT, FORMER_NAME, HUNT_REST, kindNameOf, REMOVED_KINDS, HEARTH_FULL, HOME_LEG, HOME_SLACK, REED_LEVELS, ringKeepsOut, SPECIES, WILD_RESET_DAYS, WILD_SPECIES, WILD_STAY } from '../../game/creatures';
import { TRACK_RANGE_BASE, TRACK_RANGE_PER, TRACK_SHOW, trackBandsSays, trackErrSays, trackRange } from '../../game/tracking';
import {
  bossSays, garrisonSays, HOARD_SCALE, HOARD_SCALE_CAP, HOARD_SHARE, hoardBook, hoardSays, LAIR_ANNOUNCE, LAIR_KINDS, LAIR_LEASH, LAIR_MOVE_CLEARS,
  LAIR_MOVE_DAYS, LAIR_RING, LAIR_RING_WILD, LAIR_SIGHT, LAIR_TRACK, lairRingWant, restockSays, SITE_SAYS,
} from '../../game/lairs';
import { MONSTER_KINDS, PER_REGION, REGION as WILD_SQUARE } from '../../game/creatures';
import {
  ASH_BLIND_HIT, ASH_BLIND_SECS, FIRE_STEEL, FIRE_STEEL_CAP, FIRE_STEEL_NAME, FIRE_STEEL_RECIPE, FROST_WEAK, obsidianOf, SULFUR_SLATE, summonSays, VOLCANO_KINDS,
  volcanoName,
} from '../../game/volcano';
/** A recipe's inputs and what it makes: "2 steel lump, 1 sulfur → 2 fire-tempered steel lump". */
const recipeInputsSaid = (id: string): string => {
  const r = RECIPE_BY_ID.get(id)!;
  return `${r.inputs.map((i) => `${i.count ?? 1} ${itemDef(i.item).name.toLowerCase()}`).join(', ')} → ${r.count ?? 1} ${itemDef(r.result).name.toLowerCase()}`;
};
import { FIRST_LAIRS, LAIR_CHEST_NAME } from '../../game/lairs';
/** As they were before Volcano Isle's kinds, vents and fire-tempered steel (n 615), for what was said of them then. */
const FIRST_LAIR_KINDS = LAIR_KINDS.filter((k) => FIRST_LAIRS.includes(k.id));
const MONSTERS_BEFORE_VOLCANO = MONSTER_KINDS.filter((id) => !VOLCANO_KINDS.includes(id));
const METALS_BEFORE_VOLCANO = METALS.filter((m) => m.id !== FIRE_STEEL);
/** The share of strikes QL 0 gold took the die (n 103), as it was before coins stopped being struck (n 646). */
const COIN_PURITY_FLOOR_WAS = 0.5;
import {
  CACHE_DEED_GAP, CACHE_DRAW_EVERY, CACHE_DRAWS, CACHE_EVERY, CACHE_SPOT_BASE, CACHE_SPOT_EVERY, cacheOddsSays, WINTER_FUR, WINTER_FUR_PART,
} from '../../game/winter';
import { betterThanCommon, BLOOD_CHANNELS, husbandryOdds, LAMP_TIER_ODDS, pct as cardPct, TIERS, TRAIT_SLOTS, depthMul, MUTATION_ODDS, PEDIGREE_MOST, PEDIGREE_STEP } from '../../game/traits';
import { SLOTS_PER_STAGE, stageSlots } from '../../game/traits';
import { CHANNELS, FIGHTING, gradeId, traitOf, traitSays, type TraitDef } from '../../game/traits';
import { footing, PERK_STAGE, perkSays, STAGE_PERKS, WATER_RANGE } from '../../game/creatures';
import { STOKE_SAYS, STOKE_SMELT_SAYS } from '../../game/creatures';
import { HAUL_SHOE_SHARE, SHOE_PACE, SHOE_STEP } from '../../game/creatures';
import { POTTERY } from '../../game/kiln';
import { FIRE_CAPACITY as FIRE_CAPACITY_338, FUEL_VALUES as FUEL_VALUES_337 } from '../../game/campfire';
import { CHAIN_MOST, FALL_DROP, FILL_RATE, POOL_DEPTH, POOL_LIP, RUN_RATE, SPRING_DEPTH, SPRINGS_EACH } from '../../world/springs';
import { POOL_FILL } from '../../game/foundations';
import { MAX_STAND, SWIM_DEPTH } from '../../game/player';
import {
  STEPS_BRICKS, STEPS_LEAST, STEPS_MOST, STEPS_PLANKS, STEPS_SLABS, STEPS_TWIST, TILE_DEFS as GROUNDS, TileType as Ground, WEAR_FALL, WEAR_MOST,
  WEAR_TRAIL, WEARS,
} from '../../world/tiles';
import { STEPS_BACK, stepsBack, STONE_STEPS_BILL, TIMBER_STEPS_BILL } from '../../game/steps';
import { LAVENDER_RULE, ROSE_BUD, ROSE_FLOWER, ROSE_LEAFY, ROSES_RULE } from '../../game/roses';
import { DEVICE_COUNT, WHEELS } from '../../render/furniture';
import { TRAPS } from '../../game/trapdefs';
import { TRAP_WORN } from '../../render/kit/traps';
import {
  BELL_HEARD_BASE, BELL_HEARD_PER_QL, bellHeard, HAMMOCK_REST, LAY_UP_EVERY, LAY_UP_FAIL_SHARE, LAY_UP_SPARE_ABOVE, LEAD_PACE,
  ROPE_SHARE_BOAT, ROPE_SHARE_TRAP, ROPE_TIME_PER_LEVEL, ROPE_WALK, ROPE_WALK_QL, ROPE_WALK_TIME, ropePerLayUp, ropeTime, TWINE_MADE,
} from '../../game/ropework';
import {
  beamPace, cargoRoom, CLOSE_LEARN, DEEP_CATCH, DEEP_NET, DEEP_WATER, GALE, GALE_LEARN, GALE_SAFE_AT, GALE_TILES_PER_DAMAGE, noGoDegrees,
  RIGGING_CLOSER, RIGGING_PACE, RIGGING_SET, SAIL_QL_TOP, SOUND_REACH, TACK_PACE, tackSecs,
} from '../../game/sailing';
import { ATTUNE_DAYS, ATTUNE_MOTES, ATTUNE_STRENGTH, INFUSE_DAYS, INFUSE_ELEMENTS, INFUSE_INTO, INFUSE_MOTES, SENSE_BASE, SENSE_PER_LEVEL } from '../../game/infusion';
import { NO_GO } from '../../game/wind';
import { FISH } from '../../game/fishing';
import { FLOWER_MOST, FLOWER_SEASONS } from '../../world/flowers';
import {
  colourWord, DYE_LITRES, DYE_LITRES_PER_KG, DYE_QL_BLACK, DYE_QL_PURE, DYE_QL_WHITE, dyeGrams, DYESTUFFS, dyeHex, kgSaid, LEGACY_DYES, LEGACY_POT_LITRES,
  LEGACY_POTS, legacyLiquid, PRIMARIES, pureDye, mixDye, sharesSaid, DYE_PARTS, DYE_RECIPE, RECIPE_STUFF, qlSaid,
} from '../../game/dyestuffs';
import { BOIL_DYE_RECIPE, BOIL_IN, BOIL_LITRES, boilCountPlain, DYEABLE_ITEMS, gramsOf, MAKE_DYE_RECIPE, recipeShares, SCRUB_TIME, SCRUB_TOOL, SCRUB_WIND, shareGrams } from '../../game/dyes';
import { GREEN_ACTIONS, GREEN_DAYS, GREEN_SHADE, GREEN_SUN, GREEN_WET, GREEN_WET_REACH } from '../../game/greening';
import { BUCKET_LITRES, FURNITURE, WELL_HOLDS, WELL_TRICKLE, WELL_TRICKLE_QL } from '../../game/furniture';
import { BAY_PAST_HEFT, BRIDGE_BILL_TIMES, BRIDGE_REACH, BRIDGES, CLEARANCE, END_SLOP, isMaterialBridge, PULL_REACH, RAMP_SLOPE, rampTiles, STALL_WIDTH, STONE_ARCH, THROWN, WAGON_WIDTH, WIDEST } from '../../game/bridges';
import { AQUEDUCT, AQUEDUCT_MOTE_USE, aqMoteFed } from '../../game/aqueducts';
import { AQUEDUCT_FLOW, AQUEDUCT_LPS, CHANNEL_DEEP, CHANNEL_WIDE, TILE_METRES } from '../../world/aqueducts';
import { CHANGE_PLANNED, CHANGE_PLANNED_HINT, changeDropped, changeLine, gateJobWords, gateReach, HIDDEN_DOOR_IRON, HIDDEN_DOOR_LAPSE } from '../../game/gates';
import { CROP_LIST, CROP_STAGES, CROPS, growthWords } from '../../game/farming';
import { GLASSHOUSE_GROWTH, PLANTER_GROWTH, SEASON_GROWTH, SEASON_SECONDS, YEAR_SECONDS } from '../../game/growth';
import { STONES_DEPTH, STONES_SLABS, yearSays } from '../../game/watergarden';
import { WATER_PLANT_BY_ID, WATER_PLANT_DEEPEST, WATER_PLANT_SHALLOWEST, WATER_ROOTING, type WaterPlantDef } from '../../world/waterplants';
import { ENGRAVE_MAX, ENGRAVE_TOOL, MEMORIAL } from '../../game/memorial';
import { CHAT_KEEP_DAYS, EVENT_KEEP_DAYS, TALK_LOG } from '../../game/events';
import { gemFound } from '../../game/gems';
import { BRAZIER_CAPACITY, DEPLOY_REACH, OVEN_CAPACITY, YOKE_SPOTS } from '../../game/furniture';
import { SLEEP_BONUS_CAP, SLEEP_BONUS_MULT, SLEEP_BONUS_QL, SLEEP_BONUS_RATE, sleepHm } from '../../game/sleep';
import {
  ARBOUR_BENCH, BASKET_SLOTS, BED_SLOTS, BIRDHOUSE, BIRDS_AWAY, BIRDS_MOST, BLOOM_COST, BLOOM_KINDS, BONSAI, BONSAI_GROWN, BONSAI_STEPS, BOX_SLOTS, CARVED_FIGURE,
  CHIME_GAP, CHIME_STILL, CLIP_TIME, FLOWER_BED, FLOWER_CART, FOLDING_SCREEN, HANGING_BASKET, HEDGE, HEDGE_CLIPS, HEDGE_FULL, HERB_BOX, HERB_SHARE, PLANT_STAND,
  POTTED_FERN, POTTED_PALM, PRUNE_REST, PRUNE_SKILL, PRUNE_TIME, PRUNE_TOOL, TOPIARY_GROWS_OUT, TOPIARY_SHAPES, TOPIARY_TUB, TRIM_SKILL, TRIM_TIME, TRIM_TOOL,
  TROPHY_PLAQUE, WIND_CHIME, WINDOW_BOX, WISTERIA_PERGOLA, type Mount,
} from '../../game/gardendefs';
import { MOUNT_SAID } from '../../game/garden';
import { DRAW_CURTAINS, EMPTY_COMPOST, FILL_COMPOST, READ_SUNDIAL, SPREAD_COMPOST, STAND_PUT, STAND_SLOTS, STAND_SWAP } from '../../game/decor';
import { grassEaters, seatsOf } from '../../game/furnish';
import { benchTreeWords } from '../../game/fitting';
import { PEA_NAMES, potDishWords, watersideWords } from '../../game/adorn';
import { FULL_WIND, glassChimeLoud, glintWords } from '../../game/obsidian';
import {
  BLACK_LANTERN, BLACK_LANTERN_REACH, DRAGON_FOUNTAIN, EMBER_ORB, GLASS_CHIME_LEAST, LANTERN_CANDLES, LAVA_LAMP, LAVA_LAMP_REACH, OBSIDIAN_BUST, OBSIDIAN_CHIME,
  OBSIDIAN_OBELISK, OBSIDIAN_THRONE, OBSIDIAN_VASE, ORB_DAY_REACH, ORB_NIGHT_REACH, SHARD_GARDEN, SHARD_PATH, THRONE_SEATS,
} from '../../game/obsidiandefs';
import {
  BUOY, BUOY_REACH, CAULDRON_HEARTH, CAULDRON_SERVINGS, CHEESE_AGEING, CHEESE_RACK, GAME_TABLE, GARDEN_OBELISK, GEM_LAMP, GEM_LAMP_REACH, HERB_SPIRAL, IVY_CUTTINGS, IVY_PANEL,
  IVY_PANEL_DAYS, LILY_POND, NAMEPLATE, PEDIGREE_BOARD, PELT_RUG, PLUSH, POND_LILIES, RACK_HOLDS, SPIRAL_PICK, SPIRAL_SLOTS, STONES_GOAL, TABLE_SEATS,
} from '../../game/adorndefs';
import { BRIDGES as ADORN_BRIDGES, FOOT_RISE, FOOTBRIDGE_SPAN } from '../../game/bridges';
import {
  ARCHERY_TARGET, ARROW_BREAK_IN, BOULDER_MOSS_DAYS, LANTERN_POLE, MOOR_REACH, MOORING_POST, MOSS_BOULDER, POLE_LANTERNS, POLE_REACH, PRACTICE_GAIN, SHELF_HOLDS, SPICE_SHELF,
  STONE_BUST, TARGET_HOLDS, TRAINING_DUMMY, TREE_BENCH, TREE_BENCH_SEATS, WINDOW_SEAT, WINDOW_SEATS,
} from '../../game/fittingdefs';
import {
  BIRDBATH, CAIRN, FIREPLACE, FIREPLACE_REACH, FISH_MOUNT, FOOTSTOOL, FOUR_POSTER, FOUR_POSTER_REST, GARDEN_SWING, GAZEBO, HAY_A_DAY, HAY_BALE, HAY_HOLDS, HAY_REACH,
  SIDE_TABLE, SIGN_ARMS, SIGNPOST, STONE_BENCH, SWING_REST, TABLE_HOLDS, TROUGH_CARE, TROUGH_DRINK, TROUGH_HOLDS, TROUGH_REACH, VASE, VASE_FRESH, VASE_HOLDS,
  WATER_TROUGH, CAIRN_NAME_MAX,
} from '../../game/furnishdefs';
import {
  MANNEQUIN_A, MANNEQUIN_B, COMPOST_BIN, COMPOST_BOOST, COMPOST_DAYS, COMPOST_HOLDS, COMPOST_PER, COMPOST_SPOILED, CURTAINS, RUG_COLOURS, RUG_PATTERNS, STONE_LANTERN,
  STONE_LANTERN_REACH, SUNDIAL, WOVEN_RUG,
} from '../../game/decordefs';
import { CLIMBER_BARE, CLIMBER_BLOOMS, ROSE_SEASONS } from '../../game/roses';
import { ASHORE_KINDS, GUIDE_START, MET_MARK, PATH_CRATE, PATH_REWARD_QL, PATH_REWARDS, phaseName, SEEK_REACH, UNMET_MARK, PATH_CRATES, PATH_DETOURS, PATH_KINDS, PATH_SITE, PATH_SKILLS, PATH_STEPS, PATH_SURE, WILD_NEAR } from '../../game/path';
import { SEAM_FROM, VEIN_LOOKS, type VeinLook } from '../../render/seams/runecut';
import { STOCK_SHOWN } from './deed';
import { IDLE_TAG } from '../../game/owner';
import { GRAPH_FPS_LINES, GRAPH_FRAMES } from '../../render/timings';
import { LOW_MEMORY_SHARE, LOW_MEMORY_STILLS, LOW_MEMORY_UNSEEN, QUALITY_FAR } from '../../render/bodies';

/** Where a piece fixed in this way goes, as the help says it (`garden.ts`). */
const GARDEN_MOUNT = (m: Mount): string => MOUNT_SAID[m];

/**
 * What's new: what changed on the island, a line each, shown once as you come
 * ashore after it changed.
 *
 * Asked for: "What's new, on login. Players aren't told when things change,
 * such as today's cost increases and the caravel. A short note after each
 * deploy would say what changed."
 *
 * One entry a deploy, numbered in the order they went out. A browser keeps
 * the highest number it has shown (`SEEN`), and the window opens by itself on
 * the way in when there is a higher one, with the ones it has not shown
 * marked. A browser nobody has played in before is not behind, it is new: it
 * is marked up to date without being shown anything, since a list of what
 * changed is no use to somebody who never saw it the other way.
 *
 * Every line says what changed and by how much, in the game's own terms, and
 * takes its numbers from the rule where the rule has them (CLAUDE.md). So a
 * line reads what is true now, which for a note a few days old is what it
 * said when it was written.
 */

interface News {
  /** Counted up from one, a deploy each; see `SEEN`. */
  n: number;
  /** The day it reached the island. */
  day: string;
  /** What changed. Worked out when the window is drawn, from the rules as they stand. */
  lines: () => string[];
}

/** A piece's bill, as its recipe has it. */
const pieceBill = (id: string): string => billWords(furnitureDef(id).bill, true);
/** A recipe's bill. */
const recipeBill = (id: string): string =>
  billWords((RECIPE_BY_ID.get(id)?.inputs ?? []).map((i): [string, number] => [i.item, i.count ?? 1]), true);
/** A solid wall's bill in a material. */
const wallBill = (id: string): string => billWords(MATERIAL_BY_ID.get(id)?.bill ?? [], true);
const pct = (k: number): string => `${Math.round(k * 100)}%`;
/** "a, b or c". */
const either = (parts: string[]): string =>
  parts.length > 1 ? `${parts.slice(0, -1).join(', ')} or ${parts[parts.length - 1]}` : (parts[0] ?? '');
/** A shop counter's wall type (`counters.ts`), for what entry 70 says it costs. */
const counterType = () => WALL_TYPE_BY_ID.get(COUNTER_WALL);
/** The skill a recipe is worked at, by name. */
const skillOf = (id: string): string => (SKILL_BY_ID.get(RECIPE_BY_ID.get(id)?.skill ?? '')?.name ?? '').toLowerCase();

/** A count or quantity in figures: 1500 is "1,500". */
const num = (n: number): string => n.toLocaleString('en');
/** A share in figures: 0.2 is "1/5", 0.75 "3/4"; one that is no simple fraction is a percentage. */
const frac = (x: number): string => {
  for (const d of [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 20, 100]) {
    const n = Math.round(x * d);
    // As `share` has it: past a tenth, only one part of the whole (7/20 is 35%).
    if (n >= 1 && n < d && !(n > 1 && d > 10) && Math.abs(x * d - n) < 1e-6) return `${n}/${d}`;
  }
  return percent(x);
};
/** A multiplier in figures: "×2", "×1.5". */
const mult = (m: number): string => `×${Number(m.toFixed(2))}`;
/** A stretch of time in figures: "45 s", "1 hour and 15 minutes", "2 days". */
const dur = (secs: number): string => (Math.round(secs) < 90 ? `${Math.round(secs)} s` : timeWords(secs));

/** An hour of the island's clock as the hud shows it: "06:00". */
const hudHour = (h: number): string =>
  `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
/** The moment the woods turn and the day's counts start again, by one name everywhere. */
const RESET = `daily reset (${hudHour(TREE_DAWN_UTC)} UTC)`;

/** What a boil made and a dyeing took the day dye became a liquid (111), before it went by weight (117). */
const WAS_DYE = { boil: 3, garment: 1, banner: 2, sail: 3, ship: 5, wall: 1, floor: 1 } as const;
/** A failed Cut down at `FAIL_EXAMPLE_AT`: the line's factor (`fail_why`). */
const FAIL_EXAMPLE = failFactorSaid(failFactor({ ...FAIL_EXAMPLE_AT, difficulty: ACTION_BY_ID.get('cut_down')?.difficulty ?? 0 }));
/** The jobs that scrub paint off with a brush (423), which came after the storey jobs were named (332). */
const SCRUBS_LATER = new Set(['scrub_wall_paint', 'scrub_floor_paint']);
/** The seams as they are cut into the rock (`seams/runecut.ts`), named as a list says them. */
const VEINS = VEIN_LOOKS.filter((l): l is VeinLook => l !== null);
const veinsOf = (family: VeinLook['family']): string => listed(VEINS.filter((l) => l.family === family).map((l) => l.name.toLowerCase()));
/** A hod carrier idle at glass building's gate, six rings out (663, 665). */
const GLASS_GATE_IDLE: Idle = { why: 'gate', n: 6, what: ['material', 'glass'] };
/** Its card while a hod carrier's gates read its level in the gate's skill, carpentry 1 (663 to 665): any other worker's gate card. */
const glassGateCardWas = (): string => idleSays(GLASS_GATE_IDLE, null, null, undefined, { carpentry: 1 });

/** Restoration's first relic and enchanting's first Formula, opened at a new body's level (698). */
const firstScroll = (): Recipe => RECIPE_BY_ID.get(`make_${FIRST_FORMULA}_scroll`)!;
/** Stonecutting's, milling's and glassblowing's first making, opened at a new body's level (697). */
const FIRST_MAKINGS = ['make_stone_brick', 'make_flour', 'make_glass'];
/** A relic's restored things, made stackable (739). */
const ANCIENT_FINDS = ['ancient_comb', 'ancient_file', 'ancient_lamp', 'ancient_pot', 'ancient_collar', 'ancient_bridle',
  'ancient_brace', 'ancient_whetstone', 'ancient_seed_jar', STAMP, 'bronze_mirror', TABLET];

export const NEWS: News[] = [
  // A goal of several parts says each part done (`Goal.parts`, `Game.tellParts`).
  {
    n: 758,
    day: '2026-12-15',
    lines: () => [
      `New: goals of several parts (${ALL_GOALS.filter((g) => g.parts).length} of them) say each part done in the chat: "Journal: <goal>: 3 of 4."`,
      'Goals page: those goals show their count done, e.g. 3/4.',
    ],
  },
  // Grape wine counts for the four brews goal (src/game/journal.ts).
  {
    n: 757,
    day: '2026-12-15',
    lines: () => [
      'Fixed: goal "Brew ale, cider, mead and wine": grape wine counts as the wine.',
    ],
  },
  // A boat keeps the room its helm made of its hold (`keptCargo`; 20261214120000_boat_keeps_its_hold.sql).
  {
    n: 756,
    day: '2026-12-14',
    lines: () => [
      `Changed: a boat keeps the extra hold its best helm's Sailing made (up to ×${cargoRoom(100)}), with nobody at the helm too. Boats there now: their builder's Sailing.`,
    ],
  },
  // A goal out of the journal (src/game/journal-b.ts).
  {
    n: 755,
    day: '2026-12-12',
    lines: () => [
      'Removed: journal goal "Sail round the island".',
    ],
  },
  // The boat goals on building, not launching (`built` in src/game/journal.ts).
  {
    n: 754,
    day: '2026-12-11',
    lines: () => [
      'Fixed: goals "Build a boat" and "Build a sailing boat": tick once the boat is built, launched or still in the pack.',
    ],
  },
  // Two goals out of the journal (src/game/journal-b.ts).
  {
    n: 753,
    day: '2026-12-09',
    lines: () => [
      'Removed: journal goals "Glaze a fired pot, bowl, jar or amphora" and "Catch a supreme fish".',
    ],
  },
  // Every piece's jobs onto its menu (`furnitureEntries` in src/ui/ui.ts), and bees over what a skep works (`lifeBees`, src/render/life.ts).
  {
    n: 752,
    day: '2026-12-08',
    lines: () => [
      'Fixed: jobs missing from pieces\' menus: a trellis\'s Plant a grape cutting and Pick grapes; a skep\'s Take honey and Examine; Turn it on every piece; a bell, a memorial stone, seats, a signpost, a cairn, a hay bale, a vase, a fish mount, a training dummy, an archery target, a mooring post, a lily pond, a buoy, a game table and the obsidian pieces.',
      `New: bees over the flowers a skep works, by day: wildflower tiles and planted pieces within ${SKEP_REACH} tiles; none in ${SKEP_IDLE}.`,
    ],
  },
  // The garden pieces' jobs onto their menus (`gardenEntries` in src/ui/ui.ts).
  {
    n: 751,
    day: '2026-12-07',
    lines: () => [
      `Fixed: ${bloomPiecesSaid()}: Plant wildflowers on its menu, a colour to a line; Pull up flowers. Also on their menus: a topiary tub's Trim, a hedge's Clip, a bonsai's Prune, a plaque's or a stand's Put on show and Take down.`,
    ],
  },
  // Planted pieces count for bees (`pieceFlowers` in src/game/bees.ts; 20261207120000_bees_on_planted_pieces.sql), and beeswax's own text.
  {
    n: 750,
    day: '2026-12-07',
    lines: () => [
      `New: in a ${bloomPiecesSaid()}: a wildflower clump per kind planted, for a skep, a hive or a ${SPECIES.vesp.name} within ${SKEP_REACH} tiles, in ${listed(FLOWER_SEASONS)}. ${SPECIES.vesp.name} trips: to the piece's tile.`,
      `Fixed: ${itemDef('wax').name}: text names its recipes (candles, salve, sealant); no waxed thread.`,
    ],
  },
  // Nuts out of the fruiting table (src/game/fruiting.ts).
  {
    n: 749,
    day: '2026-12-06',
    lines: () => [
      `Changed: ${itemDef('nuts').name}: foraged in every season (were spring and autumn).`,
    ],
  },
  // The wagon's driving gate taken off (`VEHICLE_GATE` in src/game/skillgates.ts, the skill_gate rows).
  {
    n: 748,
    day: '2026-12-05',
    lines: () => [
      'Removed: Driving 30 to take a wagon\'s reins. Any driving level.',
    ],
  },
  // Trees drawn as their stumps (`settings.hideTrees`, `treeOrStump` in src/render/renderer.ts).
  {
    n: 747,
    day: '2026-12-03',
    lines: () => [
      'New: Settings, Performance, Hide trees (off by default): every tree drawn as its stump; no trunk, canopy or tree shade. Bushes unchanged.',
    ],
  },
  // Your own plate over your own head (`settings.ownName`, src/render/renderer.ts).
  {
    n: 746,
    day: '2026-12-03',
    lines: () => [
      'New: Settings, Own nameplate (off by default): own name over own head, with name icons. Over it: worn title; action while working.',
    ],
  },
  // The Guiding Light's Chiptail step taken out (src/game/path.ts; 20261203122010_no_chiptail_step.sql).
  {
    n: 745,
    day: '2026-12-03',
    lines: () => [
      `Removed: Guiding Light step: Track, tame, assign ${SPECIES.quarra.name}. Steps: ${PATH_STEPS.length}; each after it one earlier.`,
      `Changed: a new body's field guide starts without the ${SPECIES.quarra.name} seen; Guiding Light on notes ${PATH_KINDS.length} kinds.`,
    ],
  },
  // The toolbelt gone (migration `_no_more_toolbelt`).
  {
    n: 744,
    day: '2026-11-28',
    lines: () => [
      'Removed: the toolbelt, its recipe, its slot and the action bar of loops. Every toolbelt is deleted.',
    ],
  },
  // A farmer with no seed stored no longer goes through every store for every empty field (migration `_farmers_ask_the_stores_once`).
  {
    n: 743,
    day: '2026-11-28',
    lines: () => [
      'Fixed: farming wildermon with no seed stored slowed the island; walking could fail with a statement timeout.',
    ],
  },
  // The beat says the carry limit and where it stops you (rpc_settle; migration `_settle_carry`), for the Unity client's pack.
  {
    n: 742,
    day: '2026-11-28',
    lines: () => [
      'Unity client: the pack shows your load against what you can carry, and overloaded.',
    ],
  },
  // New bodies a connection may make a day (private.ip_body_cap; migration `_body_cap_five`).
  {
    n: 741,
    day: '2026-11-28',
    lines: () => [
      'Changed: new bodies from one connection in a day: 5 (was 3).',
    ],
  },
  // The Unity client's performance reports (PerfOverlay.cs; migration `_perf_reports`, `rpc_perf_report`).
  {
    n: 740,
    day: '2026-11-27',
    lines: () => [
      'New: in the Unity client, frame times sent to the island every 10 minutes: each minute\'s fps, median, 1% worst, worst and costliest parts; the 40 worst spikes and their causes.',
    ],
  },
  // Ancient finds stack (`stackable`; migration `_ancient_finds_stack`, `press_stamp`, `pressStamp`).
  {
    n: 739,
    day: '2026-11-27',
    lines: () => [
      `Changed: ${listed(ANCIENT_FINDS.map((id) => itemDef(id).name.toLowerCase()))} stack; QL the average.`,
      'Changed: those already apart in packs, bags, stores, crates and panniers put into one pile each.',
      `Changed: ${itemDef(STAMP).name.toLowerCase()} pressed off a pile: one taken off, its goes its own; a started one pressed first.`,
    ],
  },
  // Stone floors' moss scrubbed (src/game/greening.ts greeningFloor; 20261127233000_floors_scrubbed.sql).
  {
    n: 738,
    day: '2026-11-27',
    lines: () => [
      `Fixed: Scrub the moss on a stone floor with no floor or roof over it. Brush. Bare again, then greens over ${GREEN_DAYS} days.`,
      'Changed: a stone floor\'s moss counts from when it was finished or last scrubbed, not from when greening came in.',
      'Changed: a scurra\'s round scrubs stone floors too.',
    ],
  },
  // The armour stand split in two by body (`STANDS`, `STAND_BODY`; migration `_mannequins`).
  {
    n: 737,
    day: '2026-11-27',
    lines: () => [
      `New: ${itemDef(MANNEQUIN_A).name} and ${itemDef(MANNEQUIN_B).name} (${skillOf(`make_${MANNEQUIN_A}`)}; ${pieceBill(MANNEQUIN_A)} each): armour stands, mannequin in that body.`,
      `Changed: Armour stand no longer made; every one set down or carried is now a ${itemDef(MANNEQUIN_A).name}, what it held kept.`,
      'Changed: the same two stands in the Unity client.',
    ],
  },
  // rpc_creatures sends grownIn, coaxed and coaxLeft (creatureLines, growsAt).
  {
    n: 736,
    day: '2026-11-27',
    lines: () => [
      'Fixed: on an island, a young creature\'s hover says how long until it is grown.',
      'Fixed: on an island, a wild creature\'s hover says the offerings taken and the chance they add.',
      'Fixed: the same two in the Unity client.',
    ],
  },
  // A new body comes ashore dressed (STARTER_WEAR, starter_kit).
  {
    n: 735,
    day: '2026-11-27',
    lines: () => [
      'Changed: new players come ashore wearing a cloth tunic, trousers and shoes.',
      'Changed: the character creator\'s preview shows that cloth only; its outfit buttons are gone.',
      'Fixed: in the Unity client, an overladen body walks at the island\'s crawl instead of being pulled back.',
    ],
  },
  // The island tells a client its own pace (rpc_travel_speed), for the Unity client's mounts, carts and boats.
  {
    n: 734,
    day: '2026-11-27',
    lines: () => [
      'Fixed: in the Unity client, riding, driving and sailing go at the mount\'s, cart\'s or boat\'s own pace.',
    ],
  },
  // Fur rebuilt piece by piece (tools/sculpt/garments/fur.mjs).
  {
    n: 733,
    day: '2026-11-27',
    lines: () => [
      'Changed: fur armour redrawn as a tundra raider\'s: a wolf\'s head worn as a hood with a bone-and-amber brow band; a shaggy wolf coat with a white fox collar, a seal-leather breast panel and a bone rib breastplate, a belt of claws and teeth, seal sleeves with bone wrist guards; reindeer-fur leggings with sewn knee pads, sinew cross-thongs and a wolf loincloth; mukluks with white fox cuffs.',
      'Changed: the fur cloak is a snow leopard\'s whole pelt: a shaggy mane over the shoulders, the rosetted hide to the backs of the knees with its ringed tail, the forelegs knotted at the throat over a carved bone clasp with the paws hanging.',
      'Changed: enchanted fur lights its amber: the brow beads, the breastplate runes, the cloak clasp, the loincloth charm and the boot beads.',
    ],
  },
  // Seryll rebuilt piece by piece (tools/sculpt/garments/seryll.mjs).
  {
    n: 732,
    day: '2026-11-27',
    lines: () => [
      'Changed: seryll armour redrawn as a tide-warden\'s: a nautilus helm with a crystal fin crest and finned cheek guards; a cuirass of lapping shell valves shading from teal through violet nacre to pearl, conch pauldrons, fluted vambraces with crystal fins; sea-green leggings with shell thigh valves, cockle knee guards and calf-shaped shell greaves; dark teal boots with shell toe caps, ankle fins and a nautilus coil at the heel.',
      'Changed: the seryll shawl is a tide mantle: two tall crystal fan-fins rising from the shoulder blades over a knee-length cape of kelp blades with pearl floats, and a pearl collar pinned by a nautilus coil round a great pearl.',
      'Changed: enchanted seryll lights its sea-glass: the brow band, the heart, the fin veins, the throat pearl, the knee pearls and the ankle beads.',
    ],
  },
  // Electrum rebuilt piece by piece (tools/sculpt/garments/electrum.mjs).
  {
    n: 731,
    day: '2026-11-27',
    lines: () => [
      'Changed: electrum armour redrawn as an Immortal\'s: a fluted electrum tiara over a crown of turquoise merlons, a hood with a scale aventail; a corselet of electrum tongue scales over a lapis robe, a lion-headed torque, a purple sash, an akinakes at the thigh; purple trousers with a lozenge band and scale knee guards; tan boots with curled toes and electrum toe plates.',
      'Changed: the electrum shawl is a royal pectoral: an electrum crescent of turquoise rosettes from shoulder to shoulder, and a great winged sun standing across the back.',
      'Changed: enchanted electrum lights its brow gem, the torque\'s eyes, the sun disc, the knee rims and the ankle gems.',
    ],
  },
  // Adamantine rebuilt piece by piece (tools/sculpt/garments/adamantine.mjs).
  {
    n: 730,
    day: '2026-11-27',
    lines: () => [
      'Changed: adamantine armour redrawn as a dwarven hold-guard\'s: a faceted octagonal helm with a gilt brow bar, a broad nasal and cheek plates; a gem-cut cuirass with gilt knotwork and a rune boss, terraced pauldrons, faceted arms over mail; mail chausses under faceted tassets, rune knee cops and octagonal greaves; squat faceted sabatons with gilt rune toe plates.',
      'Changed: the adamantine shawl is a gate-mantle: a faceted collar and a yoke of hexagonal plates, a gilt chain of office to a mountain-and-gate clasp, and the hold\'s runestone on the back crowned with five gilt peaks.',
      'Changed: enchanted adamantine lights its runes: the brow, the breast boss, the runestone, the knees and the toes.',
    ],
  },
  // Glimmersteel rebuilt piece by piece (tools/sculpt/garments/glimmersteel.mjs).
  {
    n: 729,
    day: '2026-11-27',
    lines: () => [
      'Changed: glimmersteel armour redrawn as a starlit duellist\'s: a blued burgonet with a crescent-moon comb, a brow crescent and star piercings; a slim starred cuirass over a violet slashed doublet, a single fencing pauldron, fencing mitts; indigo hose with garters, crescent knee cops and slim greaves; black cuffed riding boots with star-rowel spurs.',
      'Changed: the glimmersteel shawl is a duellist\'s capelet over the left shoulder: midnight velvet sewn with stars, its silver-white lining sweeping across the back, a constellation on the back and a crescent brooch.',
      'Changed: enchanted glimmersteel lights its crescents and stars: the helm\'s comb and brow, the pauldron badge, the brooch and constellation, the knee crescents and the rowels.',
    ],
  },
  // Firesteel rebuilt piece by piece (tools/sculpt/garments/firesteel.mjs).
  {
    n: 728,
    day: '2026-11-27',
    lines: () => [
      'Changed: fire-tempered steel redrawn as an ember knight\'s: a blackened fluted sallet with ram\'s horns, lava cracks in the crown and ember eyes in the slit; keeled gothic plate with flame-cut lames and a molten heart, fluted pauldrons and spiked gauntlets; fluted cuisses, flame-inlaid poleyns and keeled greaves; pointed sabatons with spurs.',
      'Changed: the firesteel shawl is a crust mantle: rows of cooled-lava plates with flame-shaped crests over each shoulder, a forge-hot ring at the throat and a charcoal cloak burned into ember tongues at the hem.',
      'Changed: enchanted firesteel lights its embers: the eyes and crown cracks, the heart, the mantle\'s foot and crests, the knee flames, the sabaton cuts and the hem\'s tips.',
    ],
  },
  // Pewter rebuilt piece by piece (tools/sculpt/garments/pewter.mjs).
  {
    n: 727,
    day: '2026-11-27',
    lines: () => [
      'Changed: pewter armour redrawn as a pilgrim\'s: a broad felt hat bound in pewter over a riveted pewter bowl, its turn-up set with a great scallop, an ampulla and crossed keys, over a wool hood; a russet brigandine jerkin with lapped pewter plates, a scrip with a scallop flap and an ampulla at the hip, pewter elbow cops and splinted vambraces; wool hose under studded cuisses, scallop knee cops, linen puttees; road boots with turned cuffs and pewter toe bands.',
      'Changed: the pewter shawl is a pellegrina: a dark leather shoulder cape set with rows of cast pewter scallops, a great scallop on the back and a scallop brooch at the throat.',
      'Changed: enchanted pewter lights the pearls and ampullae: the hat\'s pearl and ampulla, the hip ampulla, the brooch, the knee cops and the boot buckles.',
    ],
  },
  // Bronze rebuilt piece by piece (tools/sculpt/garments/kit/bronze.mjs).
  {
    n: 726,
    day: '2026-11-27',
    lines: () => [
      'Changed: bronze armour redrawn as a Greek hoplite\'s: a Corinthian helm with almond eyes, a nasal, brow scrolls, a key band and a red crest; a muscle cuirass with raised shoulder flaps and studded leather pteruges at the hips and upper arms over linen sleeves; a linen chiton and a skirt of oxblood leather straps, bronze greaves laced behind; laced boots with bronze toe caps.',
      'Changed: the bronze shawl is a chlamys in black-figure colours: near-black wool with a terracotta Greek-key border and a terracotta sun on the back, pinned by a bronze sun brooch.',
      'Changed: enchanted bronze lights its helm\'s eyes, the cuirass\'s key band, the knee volutes, the brooch\'s rays and the toe bosses.',
    ],
  },
  // Zinc rebuilt piece by piece (tools/sculpt/garments/zinc.mjs).
  {
    n: 725,
    day: '2026-11-27',
    lines: () => [
      'Changed: zinc armour redrawn as a siege sapper\'s: a spangled zinc helm with a riveted comb, a peak, a three-lame neck guard and brass goggles on the brow; a leather work coat under lapped zinc lames, a bandolier with a maul, chisels and a coil of slow match, a tool belt with box pouches, zinc spaulders and flared gauntlets; bloused canvas breeches with leather patches, domed zinc knee pads and half-greaves; hobnailed mine boots with zinc toe caps.',
      'Changed: the zinc shawl is a mantlet: a lamed zinc blast shield on an oilskin pad, two blast wings beside the neck, a shuttered sighting slot and a case of siege plans, strapped to a pick-and-shovel clasp.',
      'Changed: enchanted zinc lights its goggle lenses, the slow match, the sighting slot, the knee-pad slits and the match ends at the boots.',
    ],
  },
  // Brass rebuilt piece by piece (tools/sculpt/garments/brass.mjs).
  {
    n: 724,
    day: '2026-11-27',
    lines: () => [
      'Changed: brass armour redrawn as a clockwork artificer\'s: a closed diving-bell helm with bolted lens ports, a telescope monocle, a speaking grille, a gauge and a bolted corselet; a brass waistcoat breastplate with a gear window and a gauge over an oxblood leather coat with tails, copper cops, gear couters and pistoned vambraces; leather trousers with piston-driven knee gears and brass shin plates; brass-plated boots with ankle gears.',
      'Changed: the brass shawl is a boiler pack: a riveted boiler as wide as the back with a great gear and an amber core, cooling fins, twin stacks above the shoulders and copper pipes over them to the breast.',
      'Changed: enchanted brass lights its lens ports and monocle, the chest gauge, the boiler core and the knee and ankle gear hubs.',
    ],
  },
  // Mithril rebuilt piece by piece (tools/sculpt/garments/mithril.mjs).
  {
    n: 723,
    day: '2026-11-27',
    lines: () => [
      'Changed: mithril armour redrawn as an elven leaf warden\'s: a winged leaf helm with a moonstone; a sage tunic under silver leaf scales and a leaf-plated yoke, leaf pauldrons and bracers; sage hose under veined silver leaves on the thighs, knees and calves; slim dove-grey boots laced behind, with pointed toes and a cuff of standing silver leaves.',
      'Changed: the mithril shawl is a leaf cloak: two rings of silver leaves round the neck, a crescent-moon brooch with a moonstone, and a grey-green cloak split into two leaf-cut tails.',
      'Changed: enchanted mithril lights its crest and moonstone, the vine down the breastbone, the brooch, the cloak\'s midribs and the leaf midribs on the legs and boots.',
    ],
  },
  // Tin rebuilt piece by piece (tools/sculpt/garments/tin.mjs).
  {
    n: 722,
    day: '2026-11-27',
    lines: () => [
      'Changed: tin armour redrawn as a town militia\'s in mustard-and-teal livery: a broad-brimmed riveted kettle hat with a town plaque and a cockade; a lamed breastplate with tinned rivet rows and a raised key over a quilted jack, particoloured padded sleeves under lamed spaulders, a quilted skirt; particoloured hose, studded leather cuisses, tin knee cops and demi-greaves; ankle boots with dagged livery cuffs and tin toe caps.',
      'Changed: the tin shawl is a livery chaperon: a pleated teal cape with a dagged counterchanged hem, a fallen hood with a hanging liripipe, and a town badge with a watch bell at the throat.',
      'Changed: enchanted tin lights its hatband, its breastplate key, its badge bell, its knee bosses and its boot buckles.',
    ],
  },
  // Lead rebuilt piece by piece (tools/sculpt/garments/lead.mjs).
  {
    n: 721,
    day: '2026-11-27',
    lines: () => [
      'Changed: lead armour redrawn as a walking castle: a round-tower great helm with battlements, a lead cone roof and a cross sight; a stepped cuirass with a plumb-bob seal over an oxblood gambeson, round-tower pauldrons with arrow loops; pillar greaves with battlemented capitals; box sabatons on lead plinths.',
      'Changed: the lead shawl is a curtain wall: a battlemented wall across the back with a portcullis gate and swallow-tailed banners, and two oxblood banners in front hung from gate-tower clasps.',
      'Changed: enchanted lead lights its cross sight, arrow loops, gates and boot seals.',
    ],
  },
  // Gold rebuilt piece by piece (tools/sculpt/garments/gold.mjs).
  {
    n: 720,
    day: '2026-11-26',
    lines: () => [
      'Changed: gold armour redrawn as a royal guard\'s parade armour: a gilded comb morion with sunbursts and a crimson-and-white plume; a peascod cuirass etched with raised scrolls, a jewelled girdle, puffed crimson sleeves slashed to white satin, scalloped shoulder wings; paned trunk hose over cloth of gold, half-greaves, a blue garter; bear-paw sabatons with star-rowel spurs.',
      'Changed: the gold shawl is a royal mantle: an ermine tippet with a jewelled chain of office and a sun medallion, and a stiff crimson cloak lined in royal blue with a crown on its back.',
      'Changed: enchanted gold lights its suns and its crown.',
    ],
  },
  // Iron rebuilt piece by piece (tools/sculpt/garments/kit/iron.mjs).
  {
    n: 719,
    day: '2026-11-26',
    lines: () => [
      'Changed: iron armour redrawn as a Viking-age huscarl\'s: a pointed spangenhelm with gilt eye guards, a crest and a neck guard of iron splints; an indigo gambeson under a lamellar coat with a round chest mirror, lamellar shoulder guards and skirt, splinted vambraces; russet trousers with woven braid, wrapped and cross-gartered shins, splinted greaves and knee discs; leather boots with bear-fur cuffs, iron toe caps and prick spurs.',
      'Changed: the iron shawl is a bear-pelt mantle with a ruff over a madder-red cape, pinned by a great iron ring brooch between two ringed bosses.',
      'Changed: enchanted iron lights the helm\'s brows and crest, the brooch and bosses, the chest mirror\'s ring, the knee rings and the spur goads.',
    ],
  },
  // Copper rebuilt piece by piece (tools/sculpt/garments/kit/copper.mjs).
  {
    n: 718,
    day: '2026-11-26',
    lines: () => [
      'Changed: copper armour redrawn as a Bronze Age bull-cult set: a boar\'s-tusk helm with a copper brow band and a red horsehair plume; a woad tunic under a three-disc copper cuirass; spiral armlets and wire-bound bracers; linen leg-wraps under a woad kilt, shaped greaves; curled-toe boots.',
      'Changed: the copper shawl is a bull-hide capelet with a copper crescent collar, two spiral brooches and a pair of bull horns.',
      'Changed: enchanted copper lights its chest disc rings, the crescent\'s arcs, the brooch spirals and the brow wave.',
    ],
  },
  // Steel rebuilt piece by piece as separate plates (tools/sculpt/garments/steel.mjs, platekit.mjs).
  {
    n: 717,
    day: '2026-11-26',
    lines: () => [
      'Changed: steel plate armour redrawn as a Milanese harness of separate plates: an armet with a sight, a comb and a plume; a breastplate with a pointed placard, faulds and tassets; uneven pauldrons with standing haute-pieces; fan couters; winged poleyns; shaped greaves; pointed sabatons.',
      'Changed: the steel shawl is a blue velvet half-mantle lined in crimson, folded down the back, with a star and a steel brooch.',
      'Changed: enchanted steel lights its visor sight, the placard line, the stars and brooch gem, and a line down each shin.',
    ],
  },
  // The metal sets' and the fur set's trousers up over the hips; the front of the crotch.
  {
    n: 716,
    day: '2026-11-26',
    lines: () => [
      'Fixed: every metal set\'s and the fur set\'s trousers cover the hips and the front of the crotch, and meet the chest piece worn over them.',
    ],
  },
  // The metal sets' trousers closed round the thigh, lead's greaves round the calf and its gorget.
  {
    n: 715,
    day: '2026-11-26',
    lines: () => [
      'Fixed: every metal set\'s and the fur set\'s trousers cover the back and inside of the thigh down to the knee.',
      'Changed: lead greaves close round the back of the calf; the lead cuirass has a gorget up the back of the neck; the lead great helm\'s eye slit and breaths are edged in dark metal.',
    ],
  },
  // The metal sets: gold, electrum, fire-tempered steel; the moonmetals.
  {
    n: 714,
    day: '2026-11-26',
    lines: () => [
      'New: gold plate armour drawn as a set of its own: plumed burgonet, fluted gold breastplate over a red doublet with slashed sleeves, red cape with an ermine collar, striped hose with gold knee cops, white boots.',
      'New: electrum plate armour drawn as a set of its own: tiara wound round the chin, scale corselet over a blue tunic, long purple coat-cape with a saffron border, patterned trousers with scaled knees, laced shoes.',
      'New: fire-tempered steel plate armour drawn as a set of its own: horned sallet, blackened gothic plate with glowing veins, ragged smoke-grey cloak with a burnt hem, pointed sabatons.',
      'New: adamantine, glimmersteel, mithril and seryll plate armour each drawn as a set of its own: dwarven plate with gilt knotwork; indigo plate with stars and a crescent cap; leaf-scaled elven plate with a winged helm; faceted sea-crystal plate with a spired crown.',
      'Changed: the copper shawl\'s bull hide lies over both shoulders.',
    ],
  },
  // The metal sets: tin, zinc, lead, pewter, brass.
  {
    n: 713,
    day: '2026-11-26',
    lines: () => [
      'New: tin plate armour drawn as a set of its own: kettle hat, quilted jack under a tin breastplate, hooded short cape, hose with knee cops, toe-capped boots.',
      'New: zinc plate armour drawn as a set of its own: riveted skullcap with goggles, work coat with zinc panels and tool belt, oilskin capelet, canvas trousers with thigh and knee plates, buckled work boots.',
      'New: lead plate armour drawn as a set of its own: flat-topped great helm, banded slab cuirass with great round pauldrons, red tabard-cloak, thick greaves with knee bosses, broad sabatons.',
      'New: pewter plate armour drawn as a set of its own: pilgrim hat with a scallop badge, wool tunic with scrip strap and badge, long hooded cloak, cross-tied hose with knee bosses, buckled boots.',
      'New: brass plate armour drawn as a set of its own: closed helm with lens visors, segmented cuirass with a gear on the breast, coat-tail cape, knee joints and splints, plated boots with ankle gears.',
    ],
  },
  // Fur: a new armour class between leather and chain.
  {
    n: 712,
    day: '2026-11-26',
    lines: () => {
      const F = ARMOUR_CLASSES_712.fur, L = ARMOUR_CLASSES_712.leather, C = ARMOUR_CLASSES_712.chain;
      return [
        `New: fur armour, ${listed(ARMOUR_712.filter((a) => a.cls === 'fur').map((a) => a.id.replace('fur_', '')))}: fur on leather, awl, leatherworking. Soak ${percent(F.soak)} (leather ${percent(L.soak)}, chain ${percent(C.soak)}); full set burden ${percent(F.burden)} (leather ${percent(L.burden)}, chain ${percent(C.burden)}); swing weight ×${ARMOUR_SWING_BY_712.fur}; ${armourSays('fur')}.`,
        'New: the fur set drawn as its own: wolf-eared hood, pelt vest with crossed straps, fur cloak, fur leggings with cross-gartered shins, fur-cuffed boots.',
      ];
    },
  },
  // The metal sets: steel.
  {
    n: 711,
    day: '2026-11-26',
    lines: () => [
      'New: steel plate armour drawn as a set of its own: closed armet, ridged breastplate with plackart and faulds, lamed pauldrons, couters and vambraces, blue velvet mantelet, cuisses, winged poleyns and greaves, lamed sabatons.',
    ],
  },
  // The metal sets: bronze.
  {
    n: 710,
    day: '2026-11-26',
    lines: () => [
      'New: bronze plate armour drawn as a set of its own: crested Corinthian helm, muscle cuirass over a linen chiton, red chlamys, linen pteruges and greaves, laced boots.',
    ],
  },
  // The metal sets: iron.
  {
    n: 709,
    day: '2026-11-26',
    lines: () => [
      'New: iron plate armour drawn as a set of its own: spangenhelm, gambeson under lames, wool cloak, hose and splinted greaves, turnshoes.',
      'Changed: copper chest & arms covers the shoulders\' fronts and the elbows.',
    ],
  },
  // The metal sets: copper first, the glow by enchantment.
  {
    n: 708,
    day: '2026-11-26',
    lines: () => [
      'New: copper plate armour drawn as a set of its own: helm, chest & arms, shawl, leggings and boots. Silver keeps the plate set\'s.',
      'Changed: an enchanted piece of armour glows in its enchantment\'s element\'s colour.',
    ],
  },
  // Ivy's stems counted the same on both clients.
  {
    n: 707,
    day: '2026-11-25',
    lines: () => [
      'Fixed: an ivy stem whose length fell on a whole step was a leaf shorter than in the Unity client.',
    ],
  },
  // Carpets shaded by their own spread, not by where their face ends.
  {
    n: 706,
    day: '2026-11-25',
    lines: () => [
      'Fixed: moss and ivy carpets where two faces meet no longer show a darker line along the join.',
    ],
  },
  // Every action that took thirty seconds at its base takes fifteen.
  {
    n: 705,
    day: '2026-11-25',
    lines: () => [
      `Changed: every action with a 30 s base now ${MINING_SECONDS_705} s: Mine, Mine an outcropping, Mine a cellar, Pan, Cut down, Dig a stump, Graft, Coppice, Dye, Take a catch, Enchant, Enchant a statue, Unearth, Butcher, Upgrade a deed, Clear ivy, Scrub moss.`,
      'Changed: 34 recipes from 30 s to 15 s, among them mallet, whetstone, clay pot, brush, arrows, fitting sword, axe and maul heads, cooked meat, dough, cod, repair kit, herb teas, and chair, coffer, trellis, signpost, vase, buoy and other pieces.',
      'Fixed: perk descriptions give base times in seconds.',
    ],
  },
  // Driving and Sailing learned twice as fast; a Roxxen's pulling and a hauler's not.
  {
    n: 704,
    day: '2026-11-25',
    lines: () => [
      `Changed: Driving ${DRIVING_LEARN} experience a tile driven, Sailing ${SAILING_LEARN} a tile sailed or rowed (was 0.003 each).`,
      `Unchanged: a Roxxen pulling learns ${PULL_LEARN} a tile.`,
    ],
  },
  // Overgrowth round openings, up corner seams and on bridges.
  {
    n: 703,
    day: '2026-11-25',
    lines: () => [
      'Changed: carpets cut to the true shape of windows, doors and archways (round heads round), with an irregular margin showing their frame stones.',
      'Added: thick old vines up corner seams on every storey, branching across the face.',
      "Changed: an overgrown wall's moss creeps onto open stone floors at its foot, as onto paving.",
      'Fixed: carpets on neighbouring faces with an outline overlap slightly instead of leaving a gap.',
      'Changed: bridge sides at most half covered, arch undersides less. Vines hang down bridge walls and parapets, stopping short of the arches.',
    ],
  },
  // Overgrowth's carpets from one field over the world, so they run on across the edges of tiles and walls.
  {
    n: 702,
    day: '2026-11-25',
    lines: () => [
      'Changed: moss, ivy and grass carpets run on across paving tiles, wall corners and wall feet without seams.',
      'Changed: paving overgrowth blends with its neighbours at each corner: thicker toward walls and verges, thinner toward water and trodden squares.',
      "Changed: an overgrown wall's moss creeps onto the paving at its foot, even freshly kept paving.",
      'Changed: carpet edges soft and irregular, darker where thin.',
    ],
  },
  // Overgrowth in stages: left long enough, walls, bridges and paving go under it.
  {
    n: 701,
    day: '2026-11-25',
    lines: () => [
      `Added: ${LAST_STAGE + 1} stages of overgrowth, bare to wholly overgrown, by days since built, laid or scrubbed: ${STAGE_DAYS.join(', ')}.`,
      'Added: from stage 5, moss sheets on tops, paving and bridge decks and ivy mats on wall faces, spreading and joining until the face is covered. From stage 9, shrubs on tops, in paving and at wall feet: autumn colours, bare in winter. From stage 11, a grass sward over paving.',
      'Changed: up to 4 times the moss, lichen, ferns, grass and flowers by the last stage; ivy denser, more and larger leaves.',
      'Changed: paving with a worn trail across it stays clear along it.',
    ],
  },
  // What grows on old stone, as things of their own: replaces the ivy strands and every moss before it.
  {
    n: 700,
    day: '2026-11-25',
    lines: () => [
      'Added: growth on old stone: ivy, moss, lichen, ferns, grass, wildflowers. On stone walls (faces, open tops), stone bridges, paving joints, garden steps, stone stairs out of doors, stone floors under the sky, slab tops and sides.',
      `Changed: replaces wall ivy strands, coping moss, paving joint moss, slab moss and stone bridge moss. Days since built, laid or scrubbed no longer stop at ${GREEN_DAYS}: it keeps growing.`,
      `Added: more where damp or shaded: water within ${GREEN_WET_REACH} tiles, faces turned from the south-east, alleys, a wall's foot, drips under a covered head or a sill, inside corners. Little in the middle of open paving.`,
      `Added: roots at up to 4 places a face, ${ROOTS_APART} m apart; moss spreads ${MOSS_SPREAD} m a day from them. Ivy climbs ${IVY_CLIMB} m a day from a foot on the ground, hangs ${IVY_HANG} m a day from an open head, branches, stops at openings; an ivy wall panel's wall at full vigour.`,
      'Added: by season: spring fresh leaves and flowers, summer dry moss tips, autumn bronze ferns, straw grass, asters, winter dark moss, withered ferns, no flowers.',
    ],
  },
  // Glow and spirit forms: two more wild forms, a tenth as common as the colour form.
  {
    n: 699,
    day: '2026-11-22',
    lines: () => [
      `Added: wild forms: ${formName(SPECIES.rabba, 'glow').toLowerCase()} and ${formName(SPECIES.rabba, 'spirit').toLowerCase()}, 1 in ${AURA_FORM_ODDS} wild spawns each, never both, never on monsters: ${formGives('glow')}. Glow: lit through the night, a halo in its markings' colour. Spirit: see-through, pale, no shadow. Kept when tamed; young: ${percent(FORM_PASS)} per parent with one. On the card, the Field guide page (seen, tamed) and Sighted from Tracking ${SIGHT_FORM_AT.glow}.`,
    ],
  },
  // Restoration and enchanting: nothing open at a new body's level, and nothing else trained them.
  {
    n: 698,
    day: '2026-11-20',
    lines: () => [
      `Fixed: restoring the ${FIRST_RELIC} at restoration ${gateOf('relic', FIRST_RELIC)?.level}: a new body's level. Restoring is all that trains restoration, and nothing was open at it.`,
      `Fixed: ${recipeTitle(firstScroll())} written at enchanting ${gateOf('recipe', firstScroll().id)?.level}: a new body's level. A scroll is all that trains enchanting, and no Formula was open at it.`,
    ],
  },
  // Stone brick, flour and glass: their skills made nothing at a new body's level.
  {
    n: 697,
    day: '2026-11-20',
    lines: () => [
      `Fixed: ${FIRST_MAKINGS.map((id) => `${recipeTitle(RECIPE_BY_ID.get(id)!)} at ${RECIPE_BY_ID.get(id)!.skill} ${gateOf('recipe', id)?.level}`).join(', ')}: a new body's level. Each skill had nothing open at it; the Guiding Light's brick step was shut to a new body.`,
    ],
  },
  // Batch E: the frame graph, the field guide drawn ahead, far bodies, the reconnect count, a held batch, the craft preview kept, Low memory.
  {
    n: 696,
    day: '2026-11-20',
    lines: () => [
      `New: Show drawing times: a graph of the last ${GRAPH_FRAMES} frames' times under the frame rate, lines at ${GRAPH_FPS_LINES.join(' and ')} frames a second.`,
      'Changed: the field guide\'s pictures drawn ahead while the page is idle: the tab shows them at once.',
      `Changed: a body far off drawn less often as frames run long: at least ${QUALITY_FAR.map((f) => `${Math.round(f * 100)}%`).join(', ')} of its rate, by quality step.`,
      'New: Reconnecting: how many tries got no answer and the seconds to the next; Try now.',
      'Changed: Put all and Take all refused for a job in hand: the rest asked again as one batch once the hands are free, not one ask a thing.',
      'Changed: the crafting preview\'s measure of each piece kept in this browser for this version: a piece shown at once on a later visit.',
      `New: Settings, Low memory: bodies' pictures for loops ${Math.round(100 / LOW_MEMORY_SHARE)}% of the room; a body's picture let go ${LOW_MEMORY_UNSEEN} s after it is off screen, past ${LOW_MEMORY_STILLS} kept.`,
    ],
  },
  // The season calendar, the compact HUD on a phone, every button with no word on it titled (batch D).
  {
    n: 695,
    day: '2026-11-20',
    lines: () => [
      'New: Season calendar window (window list, or its key in Settings: Keys): the season now and its day; the three after, days until each; what fruits in each, what starts and what ends with it.',
      'New: Settings, Phone: Compact HUD: status strip lower, its bars with no labels or numbers (tap for the whole of it), the Guiding Light card without its picture, no version or frame rate.',
      'Changed: every button with no word on it has a tooltip; the build checks it in every window.',
    ],
  },
  // Stage names, the idle tag, the lamp's preview, the settlement's stock and meals, walking in another way (batch C).
  {
    n: 694,
    day: '2026-11-20',
    lines: () => [
      'Fixed: an evolved wildermon named as its first stage on its skills card, in a wildermon crate, a trap, its panniers\' refusal, a brushing\'s line and "moved out of reach".',
      `New: a worker of yours with nothing to do: "${IDLE_TAG.trim()}" after its name over its head.`,
      'New: the ancient lamp\'s menu entry says what it would reroll: the lowest-rarity traits (or the empty slot) and the chance of a rarity up.',
      `New: Settlement window, Workers tab: Stock, every store on it summed by item (the ${STOCK_SHOWN} most); Meals in store, items your workers eat and days of them at one a worker a day.`,
      'Changed: walked to a job and arrived out of reach: walked again by another way in first, not the one that fell short.',
    ],
  },
  // Improve all's Will use and Used, its stop said (mend.ts, mending.ts `willUse`, `usedIn`, `private.improve_all_next`); scale armour improved with scale; bone meal.
  {
    n: 693,
    day: '2026-11-20',
    lines: () => [
      'New: Improve window, Improve all: Will use, the passes planned of each stock kind against what is held ("iron lump ×14 (held 30)").',
      'New: Improve window: Used, last Improve all: each kind used, pass by pass.',
      'New: Improve all stopped by a stock kind run out: said, with the pieces it left ("Improve all: stopped. Need iron to work into it (2 items).").',
      `Changed: scale armour improved with ${itemDef('dragon_scale').name.toLowerCase()}, awl and needle, at leatherworking (was metal).`,
      'New: a compost bin takes bone: a carcass\'s bones into the heap, compost out, spread on a field or planter.',
    ],
  },
  // The Guiding Light panel's second round (pathcard.ts, path.ts `PathLine`, `progress`, `find`, `bring`, `seek`, `menuLabels`; the island's `private.thepath_reward`).
  {
    n: 692,
    day: '2026-11-20',
    lines: () => [
      `New: Guiding Light panel: each of Steps marked ${MET_MARK} done or ${UNMET_MARK} not yet; Progress, goes against what the step asks ("Forage 2/3", "Stone brick 31/48").`,
      'New: bills in Steps against the pack: "Shaft 1/2", "Log 0/3".',
      'Changed: tame steps: Find (where the kind lives) and Bring (its bait) apart from the numbered Steps.',
      `New: panel buttons Show me (the map at the step's place, or the nearest of what it works on within ${SEEK_REACH} tiles, a mark put there) and Previous step.`,
      'New: the right-click menu lights the current Guiding Light step\'s jobs ✦.',
      `New: phase reward, once every step of a phase is done, none skipped: ${PATH_REWARDS.map(([ph, item, extra]) => `${phaseName(ph)}: ${itemDef(item).name} (${extra})`).join(', ')}; QL ${PATH_REWARD_QL}.`,
      'Changed: Why it matters names a number on every step: a station\'s recipes, a level\'s border and workers, a crate\'s room, finds in season.',
    ],
  },
  // The Guiding Light panel (pathcard.ts `pin`, settings.pathPanel), up for a first coming ashore.
  {
    n: 691,
    day: '2026-11-19',
    lines: () => [
      `New: Guiding Light panel, top right, kept up while the Guiding Light is on: step number of ${PATH_STEPS.length}, phase, the step's Steps numbered, Why it matters.`,
      `New: panel buttons Skip (the step after) and Next step (once the step is done; it stays up marked ${MET_MARK} Done until then); − folds it to its top line.`,
      'Changed: first coming ashore: the Guiding Light panel up, in place of the Journal at the Guiding Light tab. Settings, Interface, Guiding Light panel: on or off.',
    ],
  },
  // The metal lumps out of a winter cache's loot (winter.ts `CACHE_LOOT`, the island's `cache_loot`).
  {
    n: 690,
    day: '2026-11-18',
    lines: () => [`Removed: metal lumps (mithril, glimmersteel, adamantine, seryll) from winter cache draws. Odds at ${SKILL_TOP} now: ${cacheOddsSays(SKILL_TOP)}.`],
  },
  // Walked to a job, then asked from where the island has the body (island.ts `sayHere`, game.ts `CREATURE_REACH`, `WALK_TRIES`).
  {
    n: 689,
    day: '2026-11-18',
    lines: () => [
      'Fixed: a job walked to and then refused as too far: where you stand is told the island before the job, not up to a second after.',
      `Fixed: a wildermon walked to and refused as too far: reach measured body to body, ${CREATURE_REACH} tiles (the island's 1.9), not any tile beside it.`,
      `Changed: a target that moved off while you walked to it: walked to again, up to ${WALK_TRIES} times, before "too far".`,
    ],
  },
  // A lost GL context made again for the sculpted bodies, the flat figure meanwhile (gl.ts `contextGone`).
  {
    n: 688,
    day: '2026-11-18',
    lines: () => ['Fixed: bodies vanishing for the rest of the session after the browser drops the graphics context (GPU memory short, a driver reset): made again on the next frame, the flat figure while none can be.'],
  },
  // A creature's refusals name it at its stage (`kind_name_at`, `kindName`), migration 144.
  {
    n: 687,
    day: '2026-11-18',
    lines: () => ['Fixed: refusals name an evolved wildermon at its stage: "Vinehunter: too far.", not "Snarepup: too far." Also cannot be tamed, no task, not one of its tasks, cannot be brushed.'],
  },
  // Guiding Light on for every new body, no switch on the runestone card; its tab open on first coming ashore (play.ts `first`).
  {
    n: 686,
    day: '2026-11-18',
    lines: () => [
      'Changed: first coming ashore: Guiding Light always On; the runestone card has no Guiding Light switch. Settings, Interface, Guiding Light still turns it off.',
      'Added: first coming ashore: the Journal opens at the Guiding Light tab.',
    ],
  },
  // The drawing times' line with the frame's time outside the drawing (timings.ts `add`), to find a long walk's slowdown.
  {
    n: 685,
    day: '2026-11-18',
    lines: () => ['Added: Show drawing times (Settings): ms a frame on the update, the windows and laying the island\'s answers, before the drawing.'],
  },
  // The action queue in a window of its own (craftqueue.ts `own`), opened off the bar's queue line; Again in its head.
  {
    n: 684,
    day: '2026-11-17',
    lines: () => [
      'Added: Action queue window: every action held, current first; reorder (drag, ↑ ↓), drop (×), stop the current one. Opened by a click on the action bar\'s queue line, or the window list.',
      'Added: Again button, Action queue window and Crafting window queue: the last action asked, same target, same count (the Do it again key).',
    ],
  },
  // The Improve window: Repair all, Hone all and Improve all at the top; one piece at a time (mend.ts, migration 140).
  {
    n: 683,
    day: '2026-11-17',
    lines: () => [
      'Added: Improve window: Improve all: each item Improve takes, by item id, one after another: Cycles an item and Target QL as set; over 10 damage: a full Repair first.',
      'Changed: Improve window: Repair all, Hone all and Improve all at the top.',
      'Removed: Improve window: choosing several items (Ctrl/⌘-click, Shift-click, ✓) and the several-item Improve and Cycles sections.',
    ],
  },
  // Trophies `unmendable`, and the stock an Improve pass took said in its line (migration 139).
  {
    n: 682,
    day: '2026-11-17',
    lines: () => [
      'Changed: trophies cannot be improved or repaired (Improve, Repair, repair kit, ancient whetstone, a worker mending the stores).',
      'Added: Improve event line: the stock used, e.g. "Improved: long sword, QL 41.2. Used: 1 iron lump." The same on a failed pass.',
    ],
  },
  // The Improve window's rows: what can be worked on first (mend.ts).
  {
    n: 681,
    day: '2026-11-17',
    lines: () => ['Changed: Improve window: items Improve, Repair or Hone can start on listed first; items none of them can start on listed last. Each group: most damaged first.'],
  },
  // A worker's search for its next tile asked over the square it needs (`find_work_tile`, migration 138).
  {
    n: 680,
    day: '2026-11-17',
    lines: () => ['Changed: a settlement worker looking for its next tile asks about the nearest 16 tiles round first, then 32, 64 and its whole range (was: its whole range every time; a Snout on a settlement of radius 126: 1 s a search, now a few ms). Same tile found.'],
  },
  // The right-click menu held to a width (style.css); a station's finished work counted by name (ui.ts).
  {
    n: 679,
    day: '2026-11-17',
    lines: () => [
      'Fixed: the right-click menu: at most 380 px wide; a long line (a smelter\'s Finished) wraps (was: the menu as wide as the line).',
      'Changed: Finished on a smelter, forge or kiln: one count a name ("5 × bell casting (iron)", was: the name once a batch).',
    ],
  },
  // Names at the screen's own pixels (`Renderer.nameLayer`; namelabels.ts on whole device pixels).
  {
    n: 678,
    day: '2026-11-17',
    lines: () => ['Fixed: names over players and wildermon blurred at a Render scale under 100% (Auto included) and at a screen scale of 125% or 150%: drawn at the screen\'s own pixels.'],
  },
  // A body's kit at the other cut made while the page is idle (`kitAhead` in figure.ts).
  {
    n: 677,
    day: '2026-11-17',
    lines: () => ['Fixed: the first zoom out of a session past 1.5×: one frame of about 240 ms on a crowd, now about 80 ms (bodies\' coarser models made ahead while the page is idle).'],
  },
  // Every worker on its settlement: a load to a container named for it first (`worker_store`, migration 137).
  {
    n: 676,
    day: '2026-11-17',
    lines: () => [
      'Changed: every settlement worker, not only the Hoardback: a load to the nearest container named for it with room first (was: nearest store with room). Name a box "fragment" for every relic fragment.',
      'Changed: a worker finding a store for its load asks room first (was: a way up the stairs to every store upstairs first; a Snout\'s think 1.1 to 1.3 s on Solara).',
    ],
  },
  // The sculpted models a file each (vite.config.ts `sculptAssets`); bodies posed only for a picture; name plates kept as pictures.
  {
    n: 675,
    day: '2026-11-17',
    lines: () => [
      'Changed: body and gear models: 192 files, each downloaded again only when it changes (was: one 7.2 MB download after every update to any of them).',
      'Changed: a body standing, walking or working steadily is posed only when its picture is redrawn (was: every frame).',
      'Changed: name plates drawn from a kept picture of each (was: plate and text drawn afresh every frame).',
    ],
  },
  // Render scale (src/engine/autoscale.ts); the ground at night under a rune's light, and beside buildings, laid from its pictures (`layRun`, `StructureWatch.onAny`).
  {
    n: 674,
    day: '2026-11-17',
    lines: () => [
      `New: Settings, Performance, Render scale: Auto, ${RENDER_SCALES.filter((k) => k !== 'auto').map((k) => `${k}%`).join(', ')} of Graphics' pixels. `
        + `Auto: ${listed(AUTO_SCALES.slice(1).map((k) => percent(k)))} (never under ${AUTO_LEAST_DPR} pixel per screen pixel) while frames run over ${AUTO_OVER}× the frame limit's interval; `
        + `kept only if frames come ${percent(AUTO_GAIN)} quicker.`,
      'Changed: at night, ground in front of a lit runestone, rune lantern, plinth, anvil, work post or totem: laid from its pictures (was: tile by tile; ground and buildings 16.5 ms a frame on the Solara test settlement, now 8.4 ms).',
      'Changed: ground with only a wall\'s shade on it: laid with the ground round it (614 ground pieces a frame on the Solara test settlement, now 350).',
    ],
  },
  // A fence on a slope follows it (`WallPainter.slopeRise`).
  {
    n: 673,
    day: '2026-11-17',
    lines: () => ['Fixed: fence, fence gate and half wall on a slope, no building: drawn along the slope (was: level at the height of one end).'],
  },
  // The ground read kept by the browser (`GroundHeld`): contents and walls and floors only as they change.
  {
    n: 672,
    day: '2026-11-17',
    lines: () => [
      'Changed: a driven wagon or cart\'s contents: sent when they change (was: every second; 33 kB for 171 stacks).',
      `Changed: walls and floors in range: only those changed are sent, all of them every ${BUILD_WHOLE_EVERY / 60} minutes (was: all of them every ${NEAR_WHOLE_EVERY} s and after every building job; 267 kB on Solara).`,
    ],
  },
  // A container's name read by index (`private.hoard_items`); a Chestkit asks each kind once (`private.hoard_move`).
  {
    n: 671,
    day: '2026-11-17',
    lines: () => [
      'Fixed: lag on the whole island while a Hoardback or Chestkit idled on a full store: its think from 12 s to under 0.2 s.',
    ],
  },
  // Remove floor: never the roof (`removeFloorLevel`); a floor under walls held up otherwise (`wallLeftStanding`).
  {
    n: 670,
    day: '2026-11-16',
    lines: () => [
      'Fixed: Remove floor under a roof, no storey picked: the floor under the roof (was: the roof).',
      'Changed: Remove floor with a wall on a side: allowed where each such wall stands on a finished floor across it or a finished wall under it (was: refused while any wall stood on it).',
    ],
  },
  // A parked team at its yokes (`parkedSpot`), as a driven one is (`traceSpot`, `YOKE_SPOTS`).
  {
    n: 669,
    day: '2026-11-16',
    lines: () => {
      const pairs = new Set((YOKE_SPOTS.wagon ?? []).map((q) => q[0])).size;
      return [
        `Fixed: a parked wagon's team: at its yokes, ${pairs} pairs, the pole pair and the leaders ahead, facing the way the wagon points (was: every one on the wagon's middle, crowded abreast).`,
      ];
    },
  },
  // A wall claimed by a lower building's tile, two or more storeys over its top (`maxLevelsAround`, renderer).
  {
    n: 668,
    day: '2026-11-16',
    lines: () => [
      'Fixed: walls of a building two or more storeys above a lower building beside it, on the side they share: drawn (was: finished, not shown).',
    ],
  },
  // The crafting window's preview pane, off in Settings (`craftPreview`).
  {
    n: 667,
    day: '2026-11-16',
    lines: () => [
      'New: Settings, Crafting: Crafting preview. Off: no preview pane in the crafting window; nothing drawn.',
    ],
  },
  // A tamed wildermon's keeper by name (`ownerOf`, `20261120000132_keeper_named.sql`).
  {
    n: 666,
    day: '2026-11-16',
    lines: () => [
      'New: tamed wildermon: owner shown, yours and anybody\'s, online or not: after its name over it ("Bastiondrake · catgenova"); "Owner: catgenova" on hover, in its menu, '
        + 'on Examine and on a wildermon crate with it in. Settlement workers, companions, mounts and teams in the traces alike. Wild ones: none.',
    ],
  },
  // A hod carrier's build gates read its level, whatever the gate's skill (`20261120000130_hod_gated_by_level.sql`,
  // `hodMay`, `hodGate`, `worker_build_open`).
  {
    n: 665,
    day: '2026-11-16',
    lines: () => {
      const glass = gateOf('material', 'glass')!;
      const own = skillWord(levelSkill(SPECIES.cobbe)!);
      return [
        `Changed: hod carriers, build gates (material; wall, floor, roof or staircase type; bridge span): met at its level (${own} for the ${SPECIES.cobbe.name} line), whatever the gate's skill; `
          + `${glass.name.toLowerCase()} ${glass.level} at ${own} ${glass.level}, ${skillWord(glass.skill)} 1: fitted (was: met at its level in the gate's skill, ${skillWord(glass.skill)} ${glass.level}; refused).`,
        `Changed: idle hod carriers, build gate card: "${idleSays(GLASS_GATE_IDLE, 'hod', null, undefined, undefined, glass.level - 10)}" (was: "${glassGateCardWas()}").`,
      ];
    },
  },
  // The kinds every field guide starts with seen, and a wild one near (`GUIDE_START`, `WILD_NEAR`, `20261120000128_sapgnaw_known_from_the_start.sql`).
  {
    n: 664,
    day: '2026-11-16',
    lines: () => [
      `Fixed: Field guide: seen from the start, every player: the ${GUIDE_START.length} Guiding Light kinds to track or tame, `
        + `${listed(GUIDE_START.map((id) => SPECIES[id].name))}; Track on their pages (was: not seen until one was in sight; Track refused).`,
      `New: first coming ashore: a wild ${listed(ASHORE_KINDS.map((id) => SPECIES[id].name))} within ${WILD_NEAR} tiles, if none is.`,
      `New: Guiding Light: on reaching Track, a tame step or a taming detour's step: its kind marked seen; a wild one within ${WILD_NEAR} tiles, if none is. Once a step.`,
      `New: Guiding Light supply: on reaching a tame step or a taming detour's step, ${itemDef(PATH_CRATE).name.toLowerCase()} ×${PATH_CRATES} each, short of the empty ones in your pack. Issued. Once a step.`,
    ],
  },
  // A hod carrier names the build gate over work its stores have pieces for, and stock only what they lack
  // (`20261120000126_hod_names_its_build_gate.sql`, `Game.hodGatedBuild`, `hodGate`).
  {
    n: 663,
    day: '2026-11-16',
    lines: () => {
      const was = idleSays({ why: 'stock', n: 3, what: ['glass', 'timber', 'marble_brick'] }, 'hod');
      const gate = glassGateCardWas();
      const lack = idleSays({ why: 'stock', n: 1, what: ['marble_brick'] }, 'hod');
      return [
        `Fixed: idle hod carriers, a wall, floor or column wanting what your settlement stores hold, over its level: its first unmet gate, nearest first: "${gate}" (was: "${was}").`,
        `Fixed: idle hod carriers, stock: only what your settlement stores lack: "${lack}" (was: every thing wanted, held or not: "${was}").`,
      ];
    },
  },
  // Nine more ancient bauble effects, after the six (`ANCIENT_EFFECTS`, `20261120000124_nine_ancient_baubles.sql`).
  {
    n: 662,
    day: '2026-11-16',
    lines: () => {
      const nine = ANCIENT_EFFECTS.slice(ANCIENT_EFFECTS.findIndex((e) => e.id === 'coppice'));
      return [
        `New: ${num(nine.length)} ancient bauble effects, each ${mult(baubleTimes(0))} to ${mult(baubleTimes(RARITIES.length - 1))} by rarity: `
          + `${nine.map((e) => `${e.id}: +${ANCIENT_PLUS} ${e.said}`).join('; ')}.`,
      ];
    },
  },
  // A trash crate destroys each stack put in, a time after by its QL (`trash.ts`, `20261120000121_trash_bin_destroys.sql`).
  {
    n: 661,
    day: '2026-11-16',
    lines: () => {
      const trash = furnitureDef('trash_crate').name;
      return [
        `Changed: ${trash.toLowerCase()}: destroys each stack put in, whole, ${TRASH_ENDS} after put in, linear between; timed per stack from put in; taken out before: kept (was: never destroyed; described as rotting ×30 faster).`,
        `Changed: ${trash.toLowerCase()} named for an item, a ${SPECIES.magga.name} target: contents destroyed the same (was: kept).`,
        `Changed: what was in a ${trash.toLowerCase()} before this update: timed from the update.`,
        `New: Examine on a ${trash.toLowerCase()}: "${TRASH_RULE}" and this one's time by its QL.`,
      ];
    },
  },
  // A hod carrier's reach of its whole range: a tile nothing is stood on, from the floor beside it (`20261120000119_whole_range_reach_beside.sql`).
  {
    n: 660,
    day: '2026-11-16',
    lines: () => {
      const stairs = idleSays({ why: 'stairs', n: 4 }, 'hod');
      return [
        `Fixed: hod carriers, walls a storey up along an unfinished bridge's deck: in reach, fitted from the floor beside it (was: "${stairs}" every round).`,
      ];
    },
  },
  // Lying on ground a worker cannot stand on, picked up from beside it (`20261120000120_fetch_from_beside.sql`, `Creatures.worksBeside`).
  {
    n: 659,
    day: '2026-11-16',
    lines: () => {
      const line = [SPECIES.magga.name, ...(SPECIES.magga.stages ?? []).map((s) => s.name)].join(', ');
      return [
        `Fixed: ${line} and composting workers: items lying on a tile over ${metres(MAX_STAND)} m slope or under water picked up from a standable tile beside it (was: never picked up; dropped dirt on dug ground left lying).`,
      ];
    },
  },
  // A prune gives a log of the tree's kind, and a pruner carries it home (`PRUNE_LOGS`, `20261120000117_prune_gives_a_log.sql`).
  {
    n: 658,
    day: '2026-11-16',
    lines: () => {
      const logs = (n: number): string => `${n} ${n === 1 ? 'log' : 'logs'}`;
      const none = TREE_AGES.filter((a) => a.pruned !== null && pruneLogs(a) === 0).map((a) => a.name.toLowerCase());
      return [
        `New: Prune: +${logs(PRUNE_LOGS)} of the tree's kind, QL from forestry and sickle${none.length ? `; none off a ${listed(none)}` : ''}.`,
        `New: ${SPECIES.snedda.name}: +${logs(PRUNE_LOGS)} of its kind a tree pruned, to your settlement stores; ${STAGE_LOADS[1]} loads a trip at evolution stage 2, ${STAGE_LOADS[2]} at 3.`,
        `Changed: Examine on a tree to prune: "Prune to keep it alive: +${logs(PRUNE_LOGS)}."`,
      ];
    },
  },
  // A worn bag's carry limit bonus by its rarity, as its room is (`rarityShare`, `bagText`, the island's `bag_carry` and `bag_text`).
  {
    n: 657,
    day: '2026-11-16',
    lines: () => {
      const pack = (rare: number): string => `+${bagCarryPct(bagCarry({ id: 'backpack', ql: BAG_CARRY_QL, rare }))}`;
      return [
        `Changed: worn bags: carry limit bonus +${percent(RARITY_ROOM)} of it a rarity step. Backpack at QL ${BAG_CARRY_QL}: ${pack(0)}, rare ${pack(1)}, supreme ${pack(2)}, fantastic ${pack(3)}.`,
        `Changed: Examine on a bag: its own room and worn carry limit bonus, with QL and rarity (supreme backpack: holds ${roomFor(itemDef('backpack').holds ?? 0, { rare: 2 })} things).`,
        'Added: bag tooltip: worn carry limit bonus.',
      ];
    },
  },
  // Dying while walking: held on the spawn until the pick (`20261120000115_where_to_wake_held.sql`); the death card (`deathcard.ts`); a planned change listed (`changeWallRows`).
  {
    n: 656,
    day: '2026-11-16',
    lines: () => [
      `Fixed: death while walking: Respawn chooser shown, the body held on the spawn until a pick (was: the next step left the spawn, no chooser). Steps off the spawn in the first ${dur(RESPAWN_HOLD)}: held.`,
      `New: Respawn chooser: ${DEATH_TITLE} card: ${listed([CAUSE_LABEL, `${BLOWS_LABEL} (${DEATH_BLOWS} at most, ${dur(DEATH_BLOWS_SECS)} before, ${KILLING_BLOW.toLowerCase()} marked)`, WHERE_LABEL, THINGS_LABEL, WHEN_LABEL])}.`,
      `New: ${DEATH_TITLE} card, ${CAUSE_LABEL}: ${listed(Object.values(CAUSE_SAID))}.`,
      `Changed: Change wall: the type and material planned listed, shut, "${CHANGE_PLANNED}": "${CHANGE_PLANNED_HINT}" (was: left out).`,
    ],
  },
  // A worker's reach a storey up is its own way there, by the player's step (`20261120000114_a_worker_reaches_what_the_player_reaches.sql`).
  {
    n: 655,
    day: '2026-11-16',
    lines: () => {
      const stairs = idleSays({ why: 'stairs', n: 4 }, 'hod');
      return [
        `Fixed: settlement workers, storeys reached over a bridge from another building: in reach (was: "${stairs}").`,
        `Fixed: settlement workers, storeys reached across the floor of the building next door: in reach (was: "${stairs}").`,
        `Fixed: hod carriers, work on a storey with a staircase on every storey under it and no way between them: not taken (was: taken, then "${stairs}" every round).`,
        'Changed: settlement workers on a flight: on from any side with no wall; off onto its storey at any side with a floor; down at its foot, or at a side with no floor (was: on at its foot, off at its head).',
        'Added: settlement workers, ramp bridges: storey to another storey, and the ground to a storey.',
        `Changed: hod carriers, a wall a storey up with no floor on either side at its storey: fitted from a floor on the next tile along it (was: "${stairs}").`,
        'Unchanged: settlement workers, ladders: not climbed.',
      ];
    },
  },
  // A cleared lair's hoard chest, and a lair nobody picks up or names (`20261120000113_hoard_chest_in_a_cleared_lair.sql`, `lairpiece.ts`).
  {
    n: 653,
    day: '2026-11-16',
    lines: () => {
      const chest = LAIR_CHEST_NAME.toLowerCase();
      return [
        `New: lair cleared (boss killed): the lair gone from its tile, a ${chest} in its place holding every hoard share (was: each share straight into its holder's pack).`,
        `New: ${chest}: take, anybody, one thing or everything; gone once emptied, or at the restock with what is left; the lair back at its restock.`,
        `New: Examine on a cleared lair's tile: ${chest}, things in it.`,
        `Fixed: lairs (${listed(LAIR_KINDS.map((k) => k.name.toLowerCase()))}): menu Examine only (was: Pick it up, Give it a name and every furniture job). ${LAIR_CHEST_NAME}: Open, ${ACTION_BY_ID.get('furniture_take_all')?.label}, Examine.`,
        `Changed: names, dyes and padlocks on lairs taken off.`,
      ];
    },
  },
  // A bridge's pictures on the screen kept past the budget (`bridgekit.ts`, `keep`): at the largest bake scale they were more than it.
  {
    n: 652,
    day: '2026-11-16',
    lines: () => [
      `Fixed: bridges past zoom ${mult(BAKE_STEPS[BAKE_STEPS.length - 2])}: deck and parapet pieces missing, flickering.`,
    ],
  },
  // Change wall on every storey's wall of a side, named by storey (`changeWallRows`, `20261120000111_change_wall_storey.sql`).
  {
    n: 654,
    day: '2026-11-16',
    lines: () => [
      'Fixed: Change wall: offered for the side\'s wall on every storey (was: the storey being worked on only; with a storey over it, the ground floor\'s wall could not be changed, and Change wall changed the wall above).',
      'Changed: Change wall, Build change: each row named by its storey, on a building of more than one storey.',
      `Changed: log: "${changeLine('door', 'Plank', 'north', 1)}", "${changeDropped('north', 1)}", on a building of more than one storey.`,
    ],
  },
  // Every container named for an item read, not only crates and stores (`20261120000108_named_containers_every_item.sql`, `hoard.ts`).
  {
    n: 651,
    day: '2026-11-16',
    lines: () => {
      const line = SPECIES.magga.name;
      const trash = furnitureDef('trash_crate').name.toLowerCase();
      const wheels = listed(['cart', 'large_cart', 'wagon'].map((k) => furnitureDef(k).name.toLowerCase()));
      return [
        `Fixed: ${line}: moves items out of ${wheels} parked on the settlement (was: never). Not while hitched or driven; not one named for an item.`,
        `Fixed: ${line}: moves items out of marked settlement stores (was: never).`,
        `Fixed: ${line}: a ${trash} named for an item is a target for it (was: never filled); contents kept while so named.`,
        `Fixed: ${line}: a name with spaces doubled inside, or an id made plural ("ancient_whetstones"), names its item (was: no item).`,
        `Fixed: ${line} idle: a named container that takes none of the item: "${IDLE_LABEL.namedrefuses}", with the item and the container's refusal (was: "${IDLE_LABEL.namedfull}").`,
      ];
    },
  },
  // The home pieces' jobs in their menus (`decorMenu.ts`).
  {
    n: 650,
    day: '2026-11-15',
    lines: () => {
      const name = (id: string): string => itemDef(id).name;
      const job = (id: string): string => ACTION_BY_ID.get(id)?.label ?? id;
      return [
        `Fixed: Armour stand menu: ${job(STAND_PUT)} (any armour piece, carried or worn), Take off (per slot), ${job(STAND_SWAP)} (was: Pick up only).`,
        `Fixed: ${name(SUNDIAL)} menu: ${job(READ_SUNDIAL)}. ${name(COMPOST_BIN)} menu: ${job(FILL_COMPOST)}, ${job(EMPTY_COMPOST)}. ${name(CURTAINS)} menu: ${job(DRAW_CURTAINS)}. Planter menu: ${job(SPREAD_COMPOST)} (were: missing).`,
      ];
    },
  },
  // Ancient seed jars opened all at once (`20261120000106_seed_jars_all.sql`, `seedJarOpened`, `allOfKindEntry`).
  {
    n: 649,
    day: '2026-11-15',
    lines: () => [
      `New: ancient seed jar: Open, All (N): one jar a go, N: jars carried, up to ${JOB_GOES_MOST}.`,
    ],
  },
  // Containers named for an item, the Chestkit line moving it into them (`20261120000104_named_containers.sql`, `hoard.ts`).
  {
    n: 648,
    day: '2026-11-15',
    lines: () => {
      const line = SPECIES.magga.name;
      const idle = (why: 'noname' | 'nomove' | 'namedfull'): string => IDLE_LABEL[why];
      return [
        `New: ${line}: moves items from other containers on its settlement into a container named for the item. Name: the item's name, plural or id; any case; max ${NAME_MAX} characters.`,
        `New: ${line}: nearest container first; stack split to the room; full: the next named for it. Never out of a named container; nothing else into one.`,
        `New: ${line} idle: ${idle('noname')}; ${idle('nomove')}; ${idle('namedfull')}.`,
        'New: Examine on crates and storage furniture: name, what it is named for, moved in or out.',
        'New: hover on a named crate or storage piece: what it is; what its name is for.',
        `Changed: ${line} bin sort: not out of a named container; not into a bin named for another item.`,
        'Changed: Give it a name on furniture: only one you may use (yours, Crates and stores rank, settlement store rank, padlock key).',
      ];
    },
  },
  // Change wall built and shown (`20261120000103_change_wall_built.sql`, `BUILDS` in net/island.ts, `Game.changeBuilt`).
  {
    n: 647,
    day: '2026-11-15',
    lines: () => [
      `Fixed: Change wall: change planned, and the new wall once built, shown when the action lands (was: up to ${NEAR_WHOLE_EVERY} s later; no Build change row till then).`,
      `Fixed: every building action (walls, floors, roofs, columns, paint): shown when it lands (was: up to ${NEAR_WHOLE_EVERY} s later).`,
      'Fixed: Change wall: hod carrier brings and fits the change\'s materials; last piece: the new wall (was: never brought).',
      'Fixed: Build change: time per action by the change\'s material (was: the standing wall\'s).',
    ],
  },
  // The vehicles and the hulls redrawn in the kit (`kit/vehicles.ts`, `MODELS` in render/furniture.ts), a team at its yokes (`YOKE_SPOTS`).
  {
    n: 644,
    day: '2026-11-15',
    lines: () => {
      const name = (k: string): string => furnitureDef(k).name;
      const carts = ['cart', 'large_cart', 'wagon'], hulls = ['rowing_boat', 'sailing_boat', 'caravel'];
      const pairs = (k: string): number => new Set((YOKE_SPOTS[k] ?? []).map((q) => q[0])).size;
      return [
        `Changed: ${listed(carts.map(name))}: rune pastel kit. Wood by material; dye on box and bench.`,
        `New: ${name('cart')}: wheels turn while pulled, ${WHEELS.cart?.spokes} spokes.`,
        `Changed: hitched team: neck in its yoke's bow, pairs either side of the pole. ${name('large_cart')}: ${pairs('large_cart')} pair; ${name('wagon')}: ${pairs('wagon')} pairs. No team: pole on the ground.`,
        `Changed: ${listed(hulls.map(name))}: rune pastel kit. Inside of the hull lit evenly; slack sail: folds.`,
        'New: hulls: water lapping at the waterline; afloat: bob, everyone aboard with her.',
        `New: ${name('sailing_boat')}: peak halyard, masthead pennant. ${name('rowing_boat')}: dye on the hull.`,
      ];
    },
  },
  // The rope bridge and the garden footbridge in the bridge kit (`kit/bridge/rope.ts`, `footbridge.ts`), the footbridge walked over its arch (`deckWalk`).
  {
    n: 643,
    day: '2026-11-15',
    lines: () => {
      const foot = new Map(ADORN_BRIDGES.footbridge.bill);
      return [
        `Changed: ${ADORN_BRIDGES.rope.name.toLowerCase()} model: plank slats, posts each tile, hand ropes, tie cords. Building stages: posts and stringers; slats as planks go in; hand ropes as rope goes in.`,
        `Changed: ${ADORN_BRIDGES.footbridge.name.toLowerCase()} model: deck arched ${metres(FOOT_RISE)} m at its middle, less on a ramp, ${foot.get('plank')} boards, ${foot.get('shaft')} corner posts, top and low rails. Building stages: stringers; boards as planks go in; posts as shafts go in.`,
        `Changed: ${ADORN_BRIDGES.footbridge.name.toLowerCase()} walked at its arch's height.`,
      ];
    },
  },
  // The crates and the carcasses in the kit (`kit/storecrate.ts`, `carcassSprite`), and the site icon (`scripts/emit-icons.mjs`).
  {
    n: 641,
    day: '2026-11-15',
    lines: () => [
      `Changed: ${listed(Object.values(CRATE_DEFS).map((c) => c.name.toLowerCase()))}: new look, 8 facings, in their wood.`,
      `Changed: ${itemDef('corpse').name.toLowerCase()}s on the ground: new look, the kind's own model and colours lying down, at its stage's size, 8 facings; other items on the tile: dropped items sack behind it.`,
      'Changed: site icon: wildermon crate.',
    ],
  },
  // No coinsmithing (`20261120000091_no_coinsmithing.sql`): a die held anywhere came back as its two lumps.
  {
    n: 646,
    day: '2026-11-15',
    lines: () => [
      'Removed: Strike coins, coin die, coin die mould.',
      'Removed: journal goal Strike coins.',
      'Refunded: coin die as 2 lumps of its metal, same QL. Coin die mould: deleted.',
    ],
  },
  // The wildflowers and the crops painted in the rune pastel kit (`flowers.ts`, `crops.ts`, `cropFlatSprite`); a bed's crop inside its frame.
  {
    n: 642,
    day: '2026-11-15',
    lines: () => [
      `Changed: wildflowers (${FLOWER_COLOURS.map((c) => c.name).join(', ')}; ${num(FLOWER_KINDS.length)} kinds a colour: ${FLOWER_KINDS.map((k) => k.replace(/y$/, 'ie') + 's').join(', ')}): new look.`,
      `Changed: crop fields (${num(CROP_LIST.length)} crops, ${STAGE_NAMES.join(', ')}), garden beds, planters, herb boxes, low-end graphics: new look.`,
      'Fixed: crop on a garden bed: ridges, weeds and plants over its frame. Now: inside the frame.',
      'Fixed: planter: ripe potato tubers and thyme through the end walls; weeds through the side walls.',
    ],
  },
  // The low-end graphics' trees, bushes and stumps: the solids in one view (`flatTree3d`).
  {
    n: 645,
    day: '2026-11-15',
    lines: () => [
      `Changed: trees, bushes, stumps on low-end graphics: drawn as the 3D trees, one view, light from the left; ${TREE_DEFS.length} trees, ${BUSH_DEFS.length} bushes, stumps; every season, age, day and night.`,
      'Changed: a 3D tree before its own picture is made: the same species, age and season in another shape, not the old flat drawing.',
    ],
  },
  // Free roofing: a roof on any tile, over the tile's own top storey or the storey pinned (`roofLevelFor`, `roof_level`, `roof_plan_refusal`).
  {
    n: 640,
    day: '2026-11-15',
    lines: () => [
      'Changed: roofs: no enclosed storey needed; any tile of the footprint.',
      'New: roof over each tier at its own height: over the tile\'s top storey (floor on the tile, or a wall on a side with no floor across); else over storey 1.',
      'New: storey pinned: Plan roof over that storey on a tile with no roof and no storey over it; Plan roof: every tile, that tier.',
      'New: Plan roof: every tile, on Auto: every tier at its own height. Hipped and gabled roofs: shaped over each tier\'s own tiles.',
      'Changed: refused: a second roof on a tile, "Roof already planned here, over storey N."; a roof under a storey of the tile, "Under storey N on this tile."',
      'Changed: floor, staircase, ladder or wall on a roofed tile at or over the roof: "Remove the roof first.", that tile only. Add storey: refused only while every tile is roofed.',
      `Changed: covered: a finished floor or roof on any storey over the tile. Indoors and decay ×${INDOORS_DECAY} under a roof over an open well.`,
    ],
  },
  // Every seam a recess cut into its own tile, one model a tile (`seams/runecut.ts`), and the prospector's mark (`prospectMark`).
  {
    n: 633,
    day: '2026-11-15',
    lines: () => [
      'Changed: veins and seams: a recess cut into each tile, one per tile (was: bands running across tiles).',
      `Changed: recess by kind. ${capital(veinsOf('stone'))}: stepped square cut. ${capital(veinsOf('fuel'))}: stepped cut, ember cracks. ${capital(veinsOf('base'))}: rounded pocket, ore chips, band of the ore's colour round the lip. ${capital(veinsOf('precious'))}: wider, deeper pocket lined with ore, glints. ${capital(veinsOf('rare'))}: the mark cut as a lit fissure, crystals at its ends, glints.`,
      `New: marks: ${listed(VEINS.map((l) => `${l.name.toLowerCase()} ${l.markName}`))}.`,
      `New: lit at night: ${listed(VEINS.filter((l) => l.emit > 0).map((l) => `${l.name.toLowerCase()} ${percent(l.emit)}`))}.`,
      `Changed: below zoom ${SEAM_FROM}: tile colour only, as before.`,
      'Changed: prospected veins: four corner marks in the vein\'s light; bare: its mark lit, with a glow; buried: its mark in a ring on the ground (was: yellow tile).',
    ],
  },
  // The job in hand's × in the queue list (`QueueView`, `Game.skipAction`, `rpc_skip`).
  {
    n: 636,
    day: '2026-11-15',
    lines: () => [
      'New: Action queue: × on the running action: stops it and its remaining repeats, starts the next in queue. Rest of the queue kept. Queue empty: stop only.',
    ],
  },
  // A floor named by its material's name, and a garden bed up a storey sown, tended and harvested (`floorSaid`, `gardenbed.ts`, `crop.storey`).
  {
    n: 632,
    day: '2026-11-15',
    lines: () => [
      `Fixed: tile tooltip floor line: material id, e.g. "${BED} floor". Now: its name, "${floorSaid({ building: 0, level: 0, x: 0, y: 0, material: BED, needed: {}, total: {} })}".`,
      'Fixed: garden bed on storey 2 and up over a crop on the storey under it: no Sow; "one crop per tile". Now: one crop per storey of a tile.',
      `Fixed: garden bed on a pinned storey, picked from another storey: no Sow, Tend or Harvest. Now: offered; walks you to that storey first. Asked from another storey: "${bedStoreySaid(1)}"`,
      'Fixed: tile tooltip over a garden bed on a pinned storey: no crop line. Now: its crop, stage and time.',
      `Fixed: Examine on a building tile: no floor names. Now: each storey's finished floor, e.g. "Storey 2: ${floorSaid({ building: 0, level: 1, x: 0, y: 0, material: BED, needed: {}, total: {} })}."`,
    ],
  },
  // The traps redrawn in the kit (`kit/traps.ts`).
  {
    n: 637,
    day: '2026-11-15',
    lines: () => [
      `Changed: traps: ${listed(Object.values(TRAPS).map((t) => t.name.toLowerCase()))}: new look, 8 facings.`,
      `New: trap look: worn at ${TRAP_WORN}% of its life gone.`,
      'Changed: Crafting preview: traps: set, baited, sprung, worn.',
    ],
  },
  // A crate in the crafting preview, drawn as the island draws it set down (`craftpreview.ts`, `sprited`).
  {
    n: 638,
    day: '2026-11-15',
    lines: () => [`Fixed: Crafting preview: ${listed(Object.values(CRATE_DEFS).map((c) => c.name.toLowerCase()))}: no picture. Now: drawn as set down.`],
  },
  // A roof over a storey with floor tiles taken up (`levelGaps`, `level_gap`), and Plan roof on the top storey pinned (`roofEntries`).
  {
    n: 634,
    day: '2026-11-15',
    lines: () => [
      'Fixed: Plan roof after a floor tile of the top storey was removed on the building\'s edge: "N sides with no wall or columns", no wall plannable on them. Now: allowed once every other outside side and every planned wall is finished.',
      'Changed: tile of storey 2 and up with no floor: open well, no walls asked on its sides. Roof: any tile of the footprint, floor or not. Storey with no floor at all: every side asked.',
      'Changed: "not enclosed" refusal: nearest wall still going up named inside the storey too, e.g. walls planned round a well.',
      'Fixed: top storey pinned: no Plan roof. Now: Plan roof on a tile with none; refused: greyed, with the reason.',
    ],
  },
  // A Decor tab in the crafting window (`craftTabOf`, `isDecor`).
  {
    n: 639,
    day: '2026-11-15',
    lines: () => [`New: Crafting window: Decor tab, ${RECIPES.filter((r) => craftTabOf(r.result) === 'decor').length} recipes: pieces set down to be looked at, out of Furniture.`],
  },
  // A citizen's rank off the tile hover (`ui.ts`).
  {
    n: 635,
    day: '2026-11-15',
    lines: () => ['Changed: tile hover on your own settlement: no rank line (in the Settlement window).'],
  },
  // An evolved wildermon named for its stage in a fight and on its carcass (`kind_name_at`, `corpse_kind`).
  {
    n: 628,
    day: '2026-11-15',
    lines: () => [
      `Fixed: evolved wildermon named as their first stage in fight lines and on carcasses, e.g. a ${SPECIES.orse.stages![0].name}'s corpse: "Corpse (${SPECIES.orse.name.toLowerCase()})". Now: its stage's name, "Corpse (${SPECIES.orse.stages![0].name.toLowerCase()})".`,
      'Fixed: stage name in hit, miss, shot, kill, flee, fight back, dodge, riposte, enchantment, spell and companion lines, both directions; carcass in pack, on the ground, Examine and Butchered. Carcasses from before: their first stage\'s name.',
    ],
  },
  // A failed skill check names its biggest factor (`failwhy.ts`, `fail_why`).
  {
    n: 627,
    day: '2026-11-15',
    lines: () => [
      `New: failed action log line: biggest factor, its cost in success chance. Example: "Cut failed.${FAIL_EXAMPLE}"`,
      `Factors, each against its best, the others held: ${listed(FAIL_FACTORS.map((f) => `${f.label} ${f.top}`))}. Named at ${FAIL_LEAST * 100}+ percentage points; perk share of failures counted; one factor.`,
      `On: crafts with a difficulty, ${listed(FAIL_WHY_JOBS.map((id) => (ACTION_BY_ID.get(id)?.label ?? id).toLowerCase()))}.`,
      'New: Skills window, digging and mining hover: the same factor for Dig and Mine.',
    ],
  },
  // A staircase or a ladder planned on the storey over, built from the one it is climbed from (`wayUpPlanned`).
  {
    n: 629,
    day: '2026-11-15',
    lines: () => [
      'Fixed: staircase, single staircase, spiral staircase or ladder planned on storey 2 and up: no Build on the storey under it. Now: "Build … up (storey N)" in that storey\'s menu on its tile.',
    ],
  },
  // The crafting window's preview pane, always there, its stages cycled and its flicker gone (`craftpreview.ts`); and its tabs (`craftTabOf`).
  {
    n: 630,
    day: '2026-11-15',
    lines: () => [
      `Changed: Crafting window: preview pane always shown, fixed place and size: ${PREVIEW_W} × ${PREVIEW_H} px; narrow window or phone: thumbnail. Nothing chosen, or no model: "No preview".`,
      `New: Crafting preview: stages cycled, ${STAGE_SECS} s each, while turning. Growth: hedge, bonsai, arches, pergola, trellis vine. Lit: lamp posts and pillars (empty, unlit, lit), oven, brazier, fireplace. Smelter, kiln: unlit, lit, working. Traps: set, baited, sprung. Settlement stake: levels 1–${MAX_DEED_LEVEL}.`,
      'New: Crafting preview: stage label: its name, or "Stage 2/5". Animations Off or less motion: last stage, still.',
      'Fixed: Crafting preview flicker: blank frame between two pictures; pane hidden and shown as the pointer crossed rows.',
      `New: Crafting window: tabs ${CRAFT_TABS.map(([, label]) => label).join(' · ')}, each with its recipe count. Search: within the tab open; none found: "In All: N". Tab kept in this browser.`,
      `New: Crafting window: Stations tab: ${listed([...new Set(RECIPES.filter((r) => craftTabOf(r.result) === 'stations').map((r) => itemDef(r.result).name.toLowerCase()))])}.`,
    ],
  },
  // Parts drawn through each other, at every facing (`kit/fittings.ts`, `obsidian.ts`, `adorn.ts`, `furnish.ts`, `lamps.ts`, `stands.ts`).
  {
    n: 631,
    day: '2026-11-15',
    lines: () => [
      'Fixed: clipping: training dummy, archery target, obsidian throne, shard garden, glass shard path, signpost, pedigree board, cheese rack, lamp post, coat rack, stone bench.',
    ],
  },
  // First tame sure, and New before a name for a week (`firsttame.ts`, `badges.ts`).
  {
    n: 626,
    day: '2026-11-15',
    lines: () => [
      `New: ${FIRST_TAME_SAYS}. A player's first tame of a wildermon (offering, or out of a trap): roll cannot fail. Once per player; monsters never. Still asked: taming needed, offering, reach, room.`,
      `New: ${FIRST_TAME_SAYS} on the creature card, the Tame entry, the trap's take-out entry and the Guiding Light's tame steps, until that first tame.`,
      `New: sprout after a player's name, first ${NEW_DAYS} days ashore: chat lines, names over players, Social lists. Hover: ${newTitle(3)}. Off: Settings, Interface, Name icons.`,
    ],
  },
  // A walk up to a storey whose staircase is only planned (`Game.unbuiltWayUp`).
  {
    n: 625,
    day: '2026-11-15',
    lines: () => [
      `Fixed: walk up to a storey whose staircase or ladder is planned, not built: "No path to storey 2". Now: its name, tile and bill left, e.g. "${wayUpSaid({ building: 0, level: 1, x: 2508, y: 2256, kind: 'stairs', hand: 'l', facing: 's', material: 'timbercraft', ...floorBill('timbercraft', 'stairs', 'hip', 'l') })}"`,
    ],
  },
  // The stations set down as furniture is, and decaying off a settlement (`stations.ts`).
  {
    n: 622,
    day: '2026-11-15',
    lines: () => [
      `Changed: ${listed(STATION_KINDS.map((k) => STATIONS[k].name.toLowerCase()))}: Set furniture down (ground menu); ghost follows the cursor; Q/E rotate; click to place; red: refused (was: Build campfire here, Set the smelter, kiln or anvil down here).`,
      `New: smelter facing east or west: ${SMELTER_H} by ${SMELTER_W} spots (was: ${SMELTER_W} by ${SMELTER_H} only).`,
      'Changed: campfire: refused where anything stands (was: a crate or a fire only); refused on water.',
      'Changed: smelter: refused off a settlement of yours by the island too.',
      `New: station decay off any settlement, damage an hour at QL 50: ${listed(STATION_KINDS.map((k) => `${STATIONS[k].name.toLowerCase()} ${stationDecayAt(k, 50).toFixed(2)}`))}; under a roof ×${INDOORS_DECAY}; gone at ${DAMAGE_MAX}. On a settlement: none.`,
      'New: station menu, hover and Examine: damage, decay an hour, time left.',
    ],
  },
  // Iron and rock outcroppings (`outcrops.ts`).
  {
    n: 624,
    day: '2026-11-15',
    lines: () => [
      `New: outcroppings. At each ${RESET}: per safe ring (${SAFE_RING} tiles round the spawn and each Runestone), ${listed(OUTCROP_KINDS.map((k) => `${k.perRing} ${k.name.toLowerCase()}s`))}, on random dry grass; the day's before removed.`,
      `${ACTION_BY_ID.get(OUTCROP_MINE)?.label ?? 'Mine'} (right-click): pickaxe, ${MINE_JOB.skill}; time, stamina and success chance as at a rock face. Per success: ${listed(OUTCROP_KINDS.map((k) => `${k.name.toLowerCase()} 1 ${itemDef(k.yields).name.toLowerCase()}`))}, QL ${OUTCROP_QL} (skill and pickaxe QL do not change it).`,
      `${OUTCROP_USES} uses each; at 0: broken, removed until the next ${RESET}. Examine its tile: uses left.`,
    ],
  },
  {
    n: 1,
    day: '2026-09-25',
    lines: () => [
      `Added: ${itemDef('creature_crate').name.toLowerCase()}s, 1 wildermon each. With one already following you, another is tamed only into an empty crate in your pack.`,
      'Removed: keeping wildermon at the settlement totem. Those kept there: in crates set down beside it, or in the keeper\'s pack where there was no room.',
      'Changed: a newborn follows its keeper when nothing else does; else goes into an empty crate in their pack; else an empty crate of theirs on their settlement, nearest its dam first; else goes wild.',
      'Changed: Butchering trains on an island as well as solo. Carcass yield made at your Butchering and knife quality; the carcass\'s own quality no longer lowers it.',
      'Added: a citizen may leave a settlement they joined (its menu on its land, or the Settlement window) and may found one of their own.',
      'Added: market board (Market window at a settlement totem or a mailbox): every stall on the island, its prices, location and owner. A crated wildermon can be offered in a deal, sold off a stall or posted; the crate\'s new owner keeps it.',
      `Added: leaderboards: top ${BOARD_TOP} in each skill, top ${BOARD_TOP} best-bred wildermon, top ${BOARD_TOP} biggest settlements.`,
      'Added: Wildermon window names a newborn\'s dam and sire and which parent each readable trait came from.',
      `Added: While you were away window on coming ashore: workers' deliveries to settlement stores, newborns, stall sales, parcels posted to you; counted from ${IDLE_LOGOUT / 60} min after your browser was last heard from.`,
    ],
  },
  {
    n: 2,
    day: '2026-09-25',
    lines: () => {
      const caravel = furnitureDef('caravel'), sailer = furnitureDef('sailing_boat');
      return [
        `Changed: wall bills, scaled to the cobblestone wall's ${wallBill('cobblestone')}: log wall ${wallBill('log')}, plank wall ${wallBill('plank')}, marble wall ${wallBill('marble')}. Floors, stairs, roofs and fences rise with their material. Already-planned work keeps its old bill.`,
        `Changed: furniture bill amounts: planks, timber, cloth, stone bricks and mortar ×4 the old amount; nails and metal ribbon ×2; legs, wheels, ropes, castings and other counted parts unchanged. Chest: ${pieceBill('chest')}.`,
        `Changed: smelter ${recipeBill('make_smelter')}; kiln ${recipeBill('make_kiln')}; anvil poured from ${MOULD_BY_ID.get('anvil_mould')?.lumps ?? 0} lumps. Traps rose as furniture did.`,
        `Changed: rowing boat ${pieceBill('rowing_boat')}; sailing boat ${pieceBill('sailing_boat')}.`,
        `Added: caravel: ${pieceBill('caravel')}. Holds ${caravel.capacity} items; ${caravel.boat?.passengers} passengers plus the helmsman; speed ${caravel.boat?.speed} tiles/s (sailing boat ${sailer.boat?.speed}); draught ${metres(caravel.boat?.draught ?? 0)} m.`,
      ];
    },
  },
  {
    n: 3,
    day: '2026-09-25',
    lines: () => [
      'Added: padlock on a ship, wagon or cart. Without its key: no helm, reins, boarding, taking the shafts or picking up. Stepping ashore and getting down always allowed.',
      `Added: Settings, Display: text and window size ${pct(UI_SIZE_MIN)} to ${pct(UI_SIZE_MAX)}. Scales every window, menu and bar and their text; not the island.`,
      `Changed: an idle worker looks for work again after ${WORKER_REST_FIRST} s, +1 s per ${WORKER_REST_EVERY} s idle, at most every ${WORKER_REST_MOST} s.`,
      `Added: browser errors reported to the island, each distinct error once, at most ${REPORTS_A_SESSION} a session, with the game version.`,
    ],
  },
  {
    n: 4,
    day: '2026-09-25',
    lines: () => [
      'Fixed: people on a caravel drawn in depth order with her sails.',
      'Changed: a piece is clickable anywhere it is drawn beyond its tile (caravel: bow and stern).',
      `Added: buy orders (Market window at a settlement totem or a mailbox): item, minimum quality, count, silver each; full price held from your purse. Anyone there can fill some or all from their pack and is paid at once; goods come to you by post. Cancel any time; open ${ORDER_LIFE / 86400} days: cancels itself, returning what it holds.`,
      `Added: Field guide (${defaultKey('win_guide')}): a page per creature kind, ${guidePages().length} kinds: seen, tamed, bred, habitat, yields.`,
      'Added: What\'s new window: opens on coming ashore when there are unread entries; also in the UI Menu.',
    ],
  },
  {
    n: 5,
    day: '2026-09-25',
    lines: () => [
      `Added: graves. On death your pack, hands, toolbelt and every bag with contents go into a grave where you fell, or nearest dry ground within ${GRAVE_REACH} tiles if in deep water. Only you can open or take from it. Crumbles with its contents ${dur(GRAVE_KEEPS)} after death. Worn gear and crated wildermon stay on you.`,
      'Fixed: 2 simultaneous payments from 1 purse both going through. The second waits for the first and is refused if the remainder cannot cover it.',
    ],
  },
  {
    n: 6,
    day: '2026-09-26',
    lines: () => [
      'Added: island keepers: the founder, and the all-islands keeper. A keeper sees everyone on the island, can move a stuck body to the totem of the settlement it founded (or the newcomer landing if none), and can clear a tile.',
      `Added: keeper mute ${either(MUTE_FOR.map((secs) => (secs === null ? 'until a keeper lifts it' : `for ${awayFor(secs)}`)))}. While muted, the island refuses ${MUTE_SHUTS} and gives the end time.`,
    ],
  },
  {
    n: 7,
    day: '2026-09-26',
    lines: () => {
      const shine = RARITIES.slice(1).map((r) => r.name);
      return [
        `Added: worn and held gear drawn on everyone: ${ARMOUR.length} armour pieces, ${WEAPONS.length} weapons, ${Object.keys(SHIELDS).length} shields, the toolbelt and ${JEWEL_PIECES.length} jewels, each its own model in its material and dye, in any combination.`,
        'Added: weapon drawn in the hand, bow in the other, shield on the arm.',
        `Added: ${either(shine)} items shine when worn, each in its rarity colour: a glint crosses all of one rarity together; ${shine[1]} colour pulses; ${shine[2]} sparkles.`,
      ];
    },
  },
  {
    n: 8,
    day: '2026-09-26',
    lines: () => {
      const shine = RARITIES.slice(1).map((r) => r.name);
      // The weapons each way, named as the figure draws them.
      const held = (pick: (c: { carry: string; stow: string }) => boolean): string =>
        either(WEAPONS.filter((w) => { const c = weaponCarry(w.id); return !!c && pick(c); }).map((w) => itemDef(w.id).name.toLowerCase()));
      return [
        `Added: ${held((c) => c.carry === 'shoulder')} carried over the shoulder.`,
        `Added: held items stowed while working, swimming, driving, waving or hopping: ${held((c) => c.stow === 'hip')} in a scabbard at the left hip; ${held((c) => c.stow === 'belt')} through the belt at the right; anything else on a back strap, shield over it.`,
        `Added: ${either(shine)} pieces edged in their colour on the shaded side; anything worn over a piece covers its shine.`,
      ];
    },
  },
  {
    n: 9,
    day: '2026-09-26',
    lines: () => {
      const carried = (how: string): string[] => WEAPONS.filter((w) => weaponCarry(w.id)?.carry === how).map((w) => itemDef(w.id).name.toLowerCase());
      const shouldered = carried('shoulder');
      return [
        'Changed: armour class outlines: cloth padded to the knee, split skirt; leather tall collar, shoulder caps, 4-panel flared skirt; mail split front and back; dragon scale in overlapping courses head to feet.',
        `Changed: ${either(shouldered)} goes over the shoulder that keeps it clear of the head from the viewer. Bow held upright at the side, higher the longer it is and higher at a run, lower tip off the ground. ${either(carried('staff'))} leans out past the face.`,
      ];
    },
  },
  {
    n: 10,
    day: '2026-09-26',
    lines: () => {
      const shine = RARITIES.slice(1).map((r) => r.name);
      const carried = (how: string): string[] => WEAPONS.filter((w) => weaponCarry(w.id)?.carry === how).map((w) => itemDef(w.id).name.toLowerCase());
      return [
        `Changed: ${either(carried('fist'))} turns out to the side where it would point at the viewer or hide behind you; visible from every side. ${either(['bow', ...carried('staff')])} leans back where forward would cross the head. ${either(carried('shoulder'))} carried more upright seen from behind.`,
        `Changed: ${either(shine)} pieces keep their metal, wood or dye; rarity colour only in the edge line, the glint and the stars.`,
        'Changed: mail drawn as ring rows, dragon scale as overlapping scales at play scale. Cloth and leather shaded lit/dark like the body; cap, coat and breeches of one dye each a step lighter or darker.',
        'Added: toolbelt shows a claw hammer behind the left hip and chisel and awl handles at the right.',
      ];
    },
  },
  {
    n: 11,
    day: '2026-09-26',
    lines: () => {
      const shine = RARITIES.slice(1).map((r) => r.name);
      const named = (id: string): string => itemDef(id).name.toLowerCase();
      const knives = WEAPONS.filter((w) => weaponCarry(w.id)?.front).map((w) => named(w.id));
      return [
        `Changed: hair shows below the rim of a ${either(['wool_cap', 'leather_cap', 'helm', 'scale_helm'].map(named))}; long hair hangs below a ${named('wool_cap')} or ${named('leather_cap')} as cut. ${named('chain_coif')} covers all hair.`,
        `Changed: ${either(knives)} stowed upright at the front of the belt, right of the buckle, not at the hip.`,
        `Changed: ${named('hatchet')}: square bit, hammer poll. ${named('throwing_axe')}: swept-up head, bowed haft. ${named('javelin')}: tail vanes. ${named('carving_knife')}: finger guard. ${named('chain_hauberk')}: longer, flared past the hips.`,
        `Changed: dragon scales end in a broad U, each over the course below. ${either(shine)} dragon scale shows its colour on lit scale tips, not an edge line.`,
      ];
    },
  },
  {
    n: 12,
    day: '2026-09-26',
    lines: () => {
      const shine = RARITIES.slice(1).map((r) => r.name);
      const named = (id: string): string => itemDef(id).name.toLowerCase();
      return [
        `Changed: hair under a ${either(['wool_cap', 'leather_cap', 'helm', 'scale_helm'].map(named))} cut at the rim; only what hangs below shows. ${named('helm')} and ${named('scale_helm')} stand clear of the hair, with a neck guard. ${named('leather_cap')}: 4 panels, darker redder hide than the coat.`,
        `Changed: ${either(shine)} colour shown as a sheen on the lit side, not an edge line. Glint crosses it nearly all the time; ${shine[2]} glint paler, stars bigger.`,
        `Changed: ${named('maul')} slung head up; ${named('spear')} and ${named('javelin')} slung higher, butt off the ground; ${named('throwing_axe')} leans out from the belt, haft visible; scabbarded sword hangs out from the leg, visible from the front.`,
        'Changed: dragon scale lower edges pale where lit, mid green where not; no dark line under each course.',
      ];
    },
  },
  {
    n: 13,
    day: '2026-09-26',
    lines: () => {
      const named = (id: string): string => itemDef(id).name.toLowerCase();
      return [
        `Changed: ${named('leather_jerkin')} studded with rivets over the chest and skirt.`,
        `Changed: ${named('chain_hauberk')} wider below the hips; every skirt swings wider with longer strides.`,
      ];
    },
  },
  {
    n: 14,
    day: '2026-09-26',
    lines: () => {
      const shine = RARITIES.slice(1).map((r) => r.name);
      const named = (id: string): string => itemDef(id).name.toLowerCase();
      const onBack = WEAPONS.filter((w) => weaponCarry(w.id)?.stow === 'back').map((w) => named(w.id));
      const bows = WEAPONS.filter((w) => weaponCarry(w.id)?.carry === 'bow').map((w) => named(w.id));
      return [
        `Changed: ${either(onBack)} stowed on the back goes over the shoulder visible to the viewer, axe bit and bow bend facing the viewer. ${named('battle_axe')} or ${named('maul')} on the shoulder rises back over it, head above and behind.`,
        `Changed: ${either(bows)} held upright at the side, lower tip clear of the boots.`,
        `Changed: ${named('chain_coif')} closes under the chin and over the ears.`,
        `Changed: ${shine[2]} sheen and glint gold. ${either(shine)} colour goes under mail rings and scale edges, not over; none on thin rims.`,
        `Changed: leather lighter. ${named('leather_jerkin')}: chest strap and buckle, front stitching, pale collar and shoulders. ${named('leather_cap')}: rolled rim, rim-to-crown seams, narrower ear flaps.`,
        `Changed: ${named('hatchet')} bearded bit; stowed, it and ${named('throwing_axe')} turn blades out from the hip. ${named('butchering_knife')} broad sheath; scabbards dark leather; seated, a scabbard lies back along the seat. ${named('jewelled_ring')}: a band on 1 finger.`,
        `Changed: plate arms: 1 domed shoulder plate over 2 lames. ${named('helm')} cheek plates curve round the jaw. ${named('scale_helm')} spines are fins. Long hair narrows under a cap or helm.`,
      ];
    },
  },
  {
    n: 15,
    day: '2026-09-26',
    lines: () => {
      const named = (id: string): string => itemDef(id).name.toLowerCase();
      return [
        `Changed: dragon scale in fewer, larger scales; mail ring rows further apart; ${named('chain_hauberk')} flares wider below the hips.`,
        `Changed: ${either(Object.keys(SHIELDS).map(named))} thicker at the rim (a band edge on). Fully lit blades pale steel, not white. Bare arms outlined as dark as armour.`,
      ];
    },
  },
  {
    n: 16,
    day: '2026-09-26',
    lines: () => {
      const named = (id: string): string => itemDef(id).name.toLowerCase();
      return [
        `Fixed: filling, emptying or pouring 1 ${named('bucket')} from a stack (pack or bag) did nothing while filling still drew the water. It now splits that one off the stack.`,
      ];
    },
  },
  {
    n: 17,
    day: '2026-09-26',
    lines: () => {
      const shine = RARITIES.slice(1).map((r) => r.name);
      const named = (id: string): string => itemDef(id).name.toLowerCase();
      const bows = WEAPONS.filter((w) => weaponCarry(w.id)?.carry === 'bow').map((w) => named(w.id));
      const shouldered = WEAPONS.filter((w) => weaponCarry(w.id)?.carry === 'shoulder').map((w) => named(w.id));
      const slungHeavy = WEAPONS.filter((w) => { const c = weaponCarry(w.id); return c?.carry === 'shoulder' && c.stow === 'back' && c.headUp; }).map((w) => named(w.id));
      const slungPoles = WEAPONS.filter((w) => weaponCarry(w.id)?.carry === 'staff' && weaponCarry(w.id)?.stow === 'back').map((w) => named(w.id));
      return [
        `Changed: ${either(shine)} colour covers the whole lit side, wood and leather included, and stays between glints.`,
        `Changed: ${either(bows)} held out past the hip, bend facing the viewer.`,
        `Changed: from behind, ${either(shouldered)} on the shoulder rises behind it, haft visible under the head; carrying arm on the far side.`,
        `Changed: while working, ${either(slungHeavy)} on the back hangs head down; ${either(slungPoles)} hangs lower, clear of the hammer.`,
        `Changed: leather red-brown except skin-coloured, sheen on the lit side. ${named('leather_trousers')} knee pads flat and darker.`,
        `Changed: Cloth sleeves join the coat at the shoulder and bend at the elbow with no visible joint. ${named('cloth_tunic')} collar, hem and cuffs faced a lighter shade.`,
        `Changed: ${named('helm')} cheek plates narrow to the chin, neck guard flares. ${named('scale_helm')}: crest of splayed fins, scale cheek plates. Long hair under a cap or helm drawn in at the nape, falls in locks.`,
        `Changed: ${named('chain_coif')} face opening narrows at the chin, cut back at the cheek (face visible side on).`,
        `Changed: ${named('toolbelt')} hammer hangs head down from a loop; ${named('jewelled_ring')} shows a gold point from every side; ${named('wooden_shield')}: weathered boards, dark rawhide rim; ${named('chain_hauberk')} skirt flies out behind at a run; belted axe shows its blade three-quarters on.`,
      ];
    },
  },
  {
    n: 18,
    day: '2026-09-26',
    lines: () => {
      const shine = RARITIES.slice(1).map((r) => r.name);
      const named = (id: string): string => itemDef(id).name.toLowerCase();
      return [
        `Changed: ${either(shine)} pieces tinted their rarity colour all over, lit and shaded, material still visible; outline a dark of that colour.`,
        'Changed: dragon scale in overlapping courses, edges pointed at shoulders, elbows, knees, hem and boot tops; gauntlets dark scale.',
        `Changed: Chain sleeves flare over the hand back; ${named('chain_leggings')} hang over the knee in ragged points; ${named('chain_hauberk')} hem a band of bright rings of its metal.`,
        `Changed: leather browner red; dyed leather keeps its dye. Leather sleeves: no elbow knob. Cloth and leather suit pieces step further apart in shade cap to shoes; wider quilting channels. Copper warmer, pale edges, green shadow.`,
        `Changed: back-slung items hang from a strap over the same shoulder; working left-handed, both on the other shoulder. ${named('long_bow')} longer, held further forward at a run. ${named('throwing_axe')} held head up.`,
        `Changed: ${named('chain_coif')} face opening pointed under the chin; ${named('scale_helm')} fins on the crown; long hair under a cap or helm falls as one curtain.`,
      ];
    },
  },
  {
    n: 19,
    day: '2026-09-26',
    lines: () => [
      'Fixed: Climbing gains reverting at the next island update or reload. The island now raises it.',
      `Changed: Climbing trains on a step between tiles of more than ${metres(CLIMB_LEARN_FROM * MAX_STEP)} m (${frac(CLIMB_LEARN_FROM)} of the ${metres(MAX_STEP)} m highest step) up or down, on foot only: not mounted, on a cart or boat, on a bridge or upper floor.`,
    ],
  },
  {
    n: 20,
    day: '2026-09-26',
    lines: () => [
      'Changed: altar model: coursed stone pedestal, gold sun on its face, gold dish on top; above the dish a turning figure of stars joined by lines in a ring of light; stars shine at night.',
    ],
  },
  {
    n: 21,
    day: '2026-09-26',
    lines: () => [
      'Changed: an altar can only be built while standing on your settlement (founded or citizen of).',
    ],
  },
  {
    n: 22,
    day: '2026-09-26',
    lines: () => [
      'Changed: an altar can only be set down on your settlement. Altars already elsewhere stay.',
    ],
  },
  {
    n: 23,
    day: '2026-09-26',
    lines: () => [
      `Added: baubles: ${percent(BAUBLE_SHARE)} of archaeology finds are a tarnished bauble: ${listed(BAUBLE_TIERS.map((t) => `${percent(t.odds)} ${t.name.toLowerCase()}`))}. Restore as a relic; its effect is set at random and written on it.`,
      `Added: set into an altar on your settlement (Baubles on the altar menu). Sockets per settlement, by grade: ${listed(BAUBLE_TIERS.map((t) => `${num(t.slots)} ${t.name.toLowerCase()}`))}. Applies to the founder, mayors and builders on every action on its land.`,
      `Added: Minor: ${BAUBLE_LOW} to ${BAUBLE_HIGH}% less time per action, or ${BAUBLE_LOW} to ${BAUBLE_HIGH}% more skill gain, in 1 skill. Major: ${BAUBLE_LOW} to ${BAUBLE_HIGH}% chance of yield ${mult(YIELD_TIMES)} per action in 1 skill. Ancient: +${ANCIENT_PLUS} to every yield of 1 action, e.g. ${ANCIENT_EFFECTS[1].said}.`,
      `Added: rarity multiplies the effect: ${listed(RARITIES.slice(1).map((r, i) => `${mult(baubleTimes(i + 1))} for ${article(r.name)} ${r.name} one`))}.`,
      'Added: a set bauble cannot be removed. Setting another in its socket destroys the old one.',
    ],
  },
  {
    n: 24,
    day: '2026-09-26',
    lines: () => [
      'Changed: 1 altar per settlement. A second cannot be built or set down there; turning the existing one still works.',
      'Changed: settlements with several altars keep them but cannot get more. Bauble sockets belong to the settlement: an altar picked up and set down again keeps its baubles.',
    ],
  },
  {
    n: 25,
    day: '2026-09-26',
    lines: () => [
      `Changed: altar bill from a gold lump to ${billWords(furnitureDef('altar').bill, true)}.`,
    ],
  },
  {
    n: 26,
    day: '2026-09-26',
    lines: () => [
      `Added: Sacrifice (altar menu): gives up 1 rare, supreme or fantastic item from your pack. ${FED_SAID}`,
      `Added: ${percent(SOUL_CHANCE)} of sacrifices leave a mote of the same rarity. Absorb into (on the mote) gives an ordinary item in your pack the mote's rarity.`,
    ],
  },
  {
    n: 27,
    day: '2026-09-26',
    lines: () => [
      `Added: Bauble of Regret: ${percent(REGRET_SHARE)} of archaeology finds, already whole. Tarnished bauble still ${percent(BAUBLE_SHARE)}.`,
      `Added: with one in your pack, Undo on a held trade (Trades window) breaks the bauble and drops the trade with its bought nodes or perks. The next trade in that slot costs nothing.`,
    ],
  },
  {
    n: 28,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'terraformer')?.main ?? '').replace(/_/g, ' ');
      return [
        `Changed: Terraformer from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Pick 1 of ${num(PERKS_PER_TIER)} per perk tier in the Trades window; each card states its effect.`,
        'Removed: Terraformer tree nodes. Dropping the trade (silver or Bauble of Regret) drops its perks too.',
      ];
    },
  },
  {
    n: 29,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'miner')?.main ?? '').replace(/_/g, ' ');
      return [
        `Changed: Miner from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Added action: Pan, on sand with water at a corner.`,
        'Removed: Miner tree nodes.',
      ];
    },
  },
  {
    n: 30,
    day: '2026-09-27',
    lines: () => [
      'Changed: Terraformer perks set in final perk tiers. Taken perks that moved perk tier are cleared to choose again in the Trades window; Wader and Dredger unmoved.',
    ],
  },
  {
    n: 31,
    day: '2026-09-27',
    lines: () => [
      'Changed: Miner perks set in final perk tiers. Taken perks that moved are cleared to choose again in the Trades window; only Pan unmoved.',
    ],
  },
  {
    n: 32,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'mason')?.main ?? '').replace(/_/g, ' ');
      return [
        `Changed: Mason from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Added actions: Repoint (relay a finished stone wall in another stone) and Raise the rock with rubble.`,
        'Removed: Mason tree nodes.',
      ];
    },
  },
  {
    n: 33,
    day: '2026-09-27',
    lines: () => [
      `Added: What it offers on every Trades window card: the trade's ${num(PERK_TIER_AT.length)} perk tiers, or its rite and tree, before taking it up, with each perk tier's skill threshold and your skill. Solo: shown for every trade.`,
      'Added: confirmation on taking up a trade or a perk, stating what is lost, the cost and which perks close.',
    ],
  },
  {
    n: 34,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'carpenter')?.main ?? '').replace(/_/g, ' ');
      return [
        `Changed: Carpenter from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Removed: Carpenter tree nodes.`,
        'Added: some perks are built into the item for any later owner: chest capacity, boat or wagon speed, bow damage or range. Examine shows what its maker put in.',
        'Fixed: on an island the bench wears its tool each action (saws, carving knives, mallets, files, etc.), as solo.',
      ];
    },
  },
  {
    n: 35,
    day: '2026-09-27',
    lines: () => {
      const barrel = (material: string): number =>
        liquidCapacity({ id: 0, x: 0, y: 0, sx: 0, sy: 0, kind: 'barrel', ql: 20, items: [], material } as PlacedFurniture);
      return [
        `Fixed: island barrel capacity by wood: oak ${barrel('Oak')} L, pine ${barrel('Pine')} L (was ${furnitureDef('barrel').liquid} for all). An overfull barrel keeps its contents and takes no more until below the line.`,
        'Fixed: island capacity of some pieces off by 1 (mostly rare ones and pine, willow or fig); now exactly what the window shows.',
      ];
    },
  },
  {
    n: 36,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'smith')?.main ?? '').replace(/_/g, ' ');
      const hauberk = { uid: 0, id: 'chain_hauberk', ql: 50, dmg: 0, count: 1, extra: 'Iron' } as Item;
      return [
        `Changed: Smith from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Removed: Smith tree nodes.`,
        'Added: some perks are built into the item: blade damage or hit chance (for whoever fits the weapon), chain and plate deflection, mould life, and 1 quench of a weapon or tool for quality. Examine shows what its maker put in.',
        `Added: Ingots perk: ${INGOT_LUMPS} lumps into a bar weighing ${frac(INGOT_WEIGHT)} as much, counted as ${num(INGOT_LUMPS)} lumps at smelter, anvil, bench and file.`,
        `Fixed: island melting rounds .5 up, as solo: chain hauberk returns ${meltLumps(hauberk, 1)} lumps, not 1 fewer.`,
      ];
    },
  },
  {
    n: 37,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'forester')?.main ?? '').replace(/_/g, ' ');
      return [
        `Changed: Forester from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Removed: Forester tree nodes.`,
        'Added actions: Coppice (grown tree back to young, yields its logs, tree stays); Tap Resin (tar from a living pine, once a day); Clear Brush (bushes and reeds around a tile at once).',
        'Changed: Look on a partly cut tree counts strokes left at your felling rate.',
      ];
    },
  },
  {
    n: 38,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'farmer')?.main ?? '').replace(/_/g, ' ');
      return [
        `Changed: Farmer from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Removed: Farmer tree nodes.`,
        'Added actions: Sow a patch, Tend a patch, Harvest a patch: every field in the square around the chosen one, as 1 action.',
        'Changed: a crop keeps the growth pace it was sown at, whoever harvests it.',
        'Fixed: island farming wildermon brought home the seed and left the harvest; now the reverse.',
      ];
    },
  },
  {
    n: 39,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'cook')?.main ?? '').replace(/_/g, ' ');
      return [
        `Changed: Cook from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Removed: Cook tree nodes.`,
        'Added: Cook perks stay in the dish for whoever eats it. Fixed: island Examine shows what the maker put in, as solo.',
        'Added: broth, spirit and offal bait, for a Cook who has learned them.',
        'Fixed: part of a pile set down on an island keeps maker marks, rarity, colour and blessing.',
      ];
    },
  },
  {
    n: 40,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'tailor')?.main ?? '').replace(/_/g, ' ');
      const tent = furnitureDef('tent');
      const mends = perksOf('tailor').find((p) => p.fx.patch_item)?.fx.patch_item ?? 0;
      const sprouts = perksOf('forester').find((p) => p.fx['count:sprout']);
      return [
        `Changed: Tailor from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Removed: Tailor tree nodes.`,
        `Added: tent (${billWords(tent.bill, true)}): a night's rest ${percent((tent.bed ?? 0) / (furnitureDef('bed').bed ?? 1))} of a bed's; `
          + `and Patch: −${mends} damage on a cloth or leather piece for 1 cloth or 1 leather. Both for a Tailor who has learned them.`,
        'Fixed: offline, every fail-chance perk works as on an island (was only the anvil\'s), and so does Nothing Wasted (a failed craft keeps its inputs).',
        ...(sprouts ? [`Fixed: offline, ${sprouts.name} gives its ${num(sprouts.fx['count:sprout'])} sprouts, as on an island.`] : []),
        'Fixed: offline, an action that makes more than its recipe count reports how many, as on an island.',
      ];
    },
  },
  {
    n: 41,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'herdsman')?.main ?? '').replace(/_/g, ' ');
      const kept = perksOf('herdsman').filter((p) => Object.keys(p.fx).some((k) => k.startsWith('kept:'))).map((p) => p.name);
      return [
        `Changed: Herdsman from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Removed: Herdsman tree nodes.`,
        `Fixed: ${listed(HUSBANDRY_ACTIONS.map((a) => a.label))} were missing from the wildermon menu.`,
        `Added: ${listed(kept)} apply to every wildermon the Herdsman keeps, island and offline. On a change of hands it takes its new keeper's.`,
      ];
    },
  },
  {
    n: 42,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'naturalist')?.main ?? '').replace(/_/g, ' ');
      return [
        `Changed: Naturalist from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Removed: Naturalist tree nodes.`,
        `Added (made by a Naturalist who has learned them, usable by anyone): herb tea: +${percent(itemDef('herb_tea').stamina ?? 0)} stamina a cup; `
          + `salve: a dressed wound cannot go bad; tincture: ${TINCTURE_NAMES} each action ${percent(TINCTURE_BONUS)} faster for ${dur(TINCTURE_SECONDS)}.`,
        'Added: Field Medic: dress another person\'s wounds from their menu.',
        `Fixed: island hives fill with honey and beeswax for ${SPECIES.vesp.name} kept on their settlement, as offline. First island source of beeswax.`,
        'Fixed: offline, a rare item made at a bench made its whole stack rare.',
      ];
    },
  },
  {
    n: 43,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'fisher')?.main ?? '').replace(/_/g, ' ');
      const smoked = perksOf('fisher').find((p) => p.name === 'Smoke Fish')?.fx['rot:trout'] ?? 1;
      return [
        `Changed: Fisher from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Removed: Fisher tree nodes.`,
        `Added (for a Fisher who has learned them): smoked fish: rot ${percent(1 - smoked)} slower anywhere; fish pond (on your settlement): `
          + `stocks 1 fish every ${dur(POND_EVERY)} up to ${furnitureDef('fish_pond').pond}; Fishing Journal: Examine on water lists what it holds for you.`,
        'Changed: a net clicked on water out of reach goes into the deepest water within whole tiles of its reach, as a line does. Fixed: island searched further than offline.',
        'Fixed: offline, rod, net and digging for worms gave tool wear ×2 the island\'s; now as on an island.',
        'Fixed: offline, a net\'s deep fish came all or none; now each deep fish in a haul has its own chance, as on an island.',
      ];
    },
  },
  {
    n: 44,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'mender')?.main ?? '').replace(/_/g, ' ');
      return [
        `Changed: Mender from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Removed: Mender tree nodes.`,
        `Added (made by a Mender who has learned them, usable by anyone): repair kit: −${KIT_MEND} damage on anything, anywhere, no quality loss; sealant: 1 item stops decaying wherever left.`,
        'Changed: action-time perks apply after the minimum action time, not before; each now gives its stated amount at any skill, and Quick Hands shortens a Repair action.',
        `Fixed: island lowest-quality work post lasts ${dur(POST_LIFE_MIN)}, as offline (fell in well under 1/2 of that).`,
        'Fixed: offline, brushing a wildermon wears the brush by its quality, as on an island.',
        `Added: hammer: head cast in a hammer head mould at a smelter, trued on an anvil, fitted to a shaft. `
          + `Now makeable: ${listed(RECIPES.filter((r) => r.tool === 'hammer').map((r) => itemDef(r.result).name.toLowerCase()))}.`,
      ];
    },
  },
  {
    n: 45,
    day: '2026-09-27',
    lines: () => {
      const main = (CLASSES.find((c) => c.id === 'artisan')?.main ?? '').replace(/_/g, ' ');
      const wheel = furnitureDef('potters_wheel').pace;
      const more = GEMS.filter((g) => g.perk);
      return [
        `Changed: Artisan from a tree to perks: ${num(PERK_TIER_AT.length)} perk tiers of ${num(PERKS_PER_TIER)}; perk tier 1 with the trade, the rest at ${listed(PERK_TIER_AT.slice(1).map(String))} ${main}. Removed: Artisan tree nodes; no craft trade has a tree.`,
        `Added (for an Artisan who has learned them): gold circlet (head slot): ${num(CIRCLET_STONES)} stones at ${frac(CIRCLET_SHARE)} of a ring's each, set by anyone; amphora: holds ${itemDef('amphora').holds} of 1 food or drink; potter's wheel: pottery time per action −${percent(1 - (wheel?.by ?? 1))} for anyone within ${wheel?.reach} tiles; glaze of ${num(GLAZE_ASH)} lot of ashes: pot never decays; book on a skill the writer has at ${TRADE_BOOK_AT}: teaches that skill.`,
        `Added: More Stones: ${num(more.length)} more stones in rock: ${listed(more.map((g) => g.name.toLowerCase()))}.`,
        'Added: Jewellery heading in the crafting window (ring, pendant, focus were only on the stone menu).',
        'Fixed: pot, bowl or jar kept its maker\'s perks through the kiln.',
        'Fixed: island bags left lying rot their contents at the % of weather the bag keeps off (did not rot); a set-down item is no longer charged for time spent in a pack.',
      ];
    },
  },
  {
    n: 46,
    day: '2026-09-27',
    lines: () => [
      `Fixed: island relic and bauble restoring trains Restoration: a full action's gain on success, ${percent(TRY_LEARN)} of 1 action's on failure, as offline (trained only Mind Logic).`,
    ],
  },
  {
    n: 47,
    day: '2026-09-27',
    lines: () => [
      `Fixed: island Wildermon window lists only wildermon you tamed (listed every tame one near you). "${ALL_GOALS.find((g) => g.id === 'five')?.text}", post-assignable wildermon and herd best trait rarity count only yours.`,
    ],
  },
  {
    n: 48,
    day: '2026-09-27',
    lines: () => {
      const kinds = ['rabba', 'woola', 'noot', 'seavic', 'vola', 'dowse', 'cudda', 'bura', 'sappa', 'cobbe', 'quarra', 'embra', 'bogga', 'wadd', 'holla', 'middun', 'sedra', 'warda', 'quill', 'lume'];
      return [
        `Added: animated models (stand, walk, run, forage) for ${num(kinds.length)} wildermon: ${listed(kinds.map((k) => kindNameOf(k)))}. Others unchanged for now.`,
        'Changed: a modelled wildermon is clickable anywhere on it; name and health shown above it.',
      ];
    },
  },
  {
    n: 49,
    day: '2026-09-27',
    lines: () => {
      const steps = RARITIES.map((_, s) => s).slice(1);
      const name = (s: number): string => RARITIES[s].name;
      // A step's figure against each of the three, the first saying what it is for.
      const each = (fig: (s: number) => string): string =>
        listed(steps.map((s, i) => `${fig(s)} for ${i === 0 ? `${article(name(s))} ${name(s)} one` : `${article(name(s))} ${name(s)}`}`));
      // How far a multiplier moves a figure, as a card rounds it (`cardPct`), without its sign.
      const by = (m: number): string => cardPct(m).slice(1);
      // How much of what a wild roll gives it comes out better than common.
      const better = (s: number): string => {
        const n = Math.round(100 * betterThanCommon(husbandryOdds(0, s)));
        return n === 100 ? 'all' : `${n}%`;
      };
      const up = BLOOD_CHANNELS.filter((ch) => ch.up).map((ch) => ch.label);
      const down = BLOOD_CHANNELS.filter((ch) => !ch.up).map((ch) => ch.label);
      return [
        `Added: rare wildermon, at made-item odds: ${listed(steps.map((s) => `1 in ${num(Math.round(1 / rarityChance(s)))} ${name(s)}`))}. Never monsters. Newborns' rarity set by chance at birth regardless of parents.`,
        `Added: size vs its kind: ${name(1)} ${mult(RARITIES[1].size)}, ${listed(steps.slice(1).map((s) => `${name(s)} ${mult(RARITIES[s].size)}`))}.`,
        `Added: ${listed(up)} up by ${each((s) => by(RARITIES[s].blood))}; ${listed(down)} down by ${each((s) => by(1 / RARITIES[s].blood))}.`,
        `Added: wild-caught trait odds: better than common for ${listed(steps.map((s) => `${better(s)} of ${article(name(s))} ${name(s)} one's`))}; ordinary: ${better(0)}.`,
        'Added: rare wildermon shimmer in their rarity colour; card, Wildermon window and Look it over state rarity and its effect.',
      ];
    },
  },
  {
    n: 50,
    day: '2026-09-27',
    lines: () => {
      // The youngest a tree is with timber in it, along the stages it grows through from the first.
      let age = TREE_AGES.find((a) => !TREE_AGES.some((b) => b.next === a.id));
      while (age && !age.logs && age.next !== null) age = TREE_AGES.find((a) => a.id === age?.next);
      return [
        `Changed: a tree dying of age leaves grass, not a stump. Stumps only from felling a tree with timber: ${(age?.name ?? 'Young').toLowerCase()} or older.`,
        `Changed: every stump goes at the next ${RESET}, for everyone. Fixed: seen stumps stayed until reload.`,
      ];
    },
  },
  {
    n: 51,
    day: '2026-09-27',
    lines: () => {
      const m = (units: number): string => (units / 10).toFixed(1);
      return [
        `Added: springs: dig with a shovel at the bottom of a hollow holding ${m(SPRING_DEPTH)} m of water or more. Fills to the lowest rim point at ${m(FILL_RATE)} m/s, at any height.`,
        `Added: a full pond spills from that point downhill to the next hollow, and on to the sea, up to ${num(CHAIN_MOST)} ponds. A drop of ${m(FALL_DROP)} m or more is a waterfall.`,
        `Added: ponds are water for everything: buckets, fishing, no building; swim deeper than ${m(SWIM_DEPTH)} m. A rim notch lowers it to the notch; filling the hollow or Stop up the spring removes the water.`,
        `Added: at most ${num(SPRINGS_EACH)} springs each. Off a settlement only the digger may stop one; on one, only those allowed to shape its ground may dig or stop any.`,
        `Added: pools: dig in a poured foundation with a pickaxe: water ${m(POOL_DEPTH - POOL_LIP)} m deep, ${m(POOL_LIP)} m below the slab top, spring or not; adjacent pools of the same top are one. A spring in one spills over its lowest edge to the ground or a lower pool. Filling a pool: ${POOL_FILL} concrete.`,
      ];
    },
  },
  {
    n: 52,
    day: '2026-09-27',
    lines: () => [
      'Changed: foundations set out on bare rock only (plain stone, seam or ore); dig soil off every corner first. Not offered on grass, dirt or a tile with soil on any corner.',
      'Changed: a poured slab stays packed ground when a shared corner is dug or mined. Existing foundations unchanged.',
    ],
  },
  {
    n: 53,
    day: '2026-09-28',
    lines: () => [
      'Changed: crafting window row for spindle/loom work: "spindle: set yours down" if carried, "stand at one" if not. Yarn and cloth need one set down on the ground (Set furniture down); one in the pack does not count.',
    ],
  },
  {
    n: 54,
    day: '2026-09-28',
    lines: () => [
      `Changed: fragments and tarnished baubles cannot be repaired before restoring (Repair, repair kit, Mend, workers). Damage only rises; at ${DAMAGE_MAX} it breaks.`,
      `Changed: Restore allowed at any damage below that (was refused when badly damaged). Failure: +${RESTORE_HARM} to ${RESTORE_HARM + RESTORE_HARM_SPREAD} damage on every piece.`,
    ],
  },
  {
    n: 55,
    day: '2026-09-28',
    lines: () => {
      const keep = TREE_DEFS.filter((_, i) => evergreen(i)).map((t) => t.name.toLowerCase());
      const bloom = (['deep pink', 'pale pink', 'white'] as const).map((family) =>
        `${family} on ${listed(TREE_DEFS.filter((t) => BLOOMS[t.fruit ?? '']?.family === family).map((t) => t.name.toLowerCase()))}`);
      return [
        `Added: seasonal foliage. Evergreen: ${listed(keep)}. Others leaf over the first ${num(LEAF_DAYS)} days of spring, colour over the first ${num(TURN_DAYS)} days of autumn, drop over the last ${num(SHED_DAYS)}, bare in winter. Roses and thorns likewise; lavender evergreen.`,
        `Added: fruiting-age trees flower all ${num(SHORT_SEASON_DAYS)} days of spring (${bloom.join('; ')}), shedding petals on wind and water. Roses and lavender flower from spring day ${BUSH_FLOWER_FROM} to end of summer. Visual only; yields unchanged.`,
        `Added: butterflies at flowers by day, dragonflies over ponds, pools and streams morning to dusk, fireflies over grass near trees and water at night: ${lifeSeasons()}. Visual only.`,
      ];
    },
  },
  {
    n: 56,
    day: '2026-09-28',
    lines: () => {
      const bill = (id: string): string => billWords((RECIPE_BY_ID.get(`make_${id}`)?.inputs ?? []).map((i) => [i.item, i.count ?? 1] as const), true);
      return [
        `Added: garden steps on packed dirt, slope ${metres(STEPS_LEAST)} to ${metres(STEPS_MOST)} m, end corners within ${metres(STEPS_TWIST)} m. Stone (trowel, masonry): ${STONE_STEPS_BILL}; timber (mallet, carpentry): ${TIMBER_STEPS_BILL}.`,
        `Added: steps standable at slope up to ${metres(STEPS_MOST)} m (bare ground ${metres(MAX_STAND)} m); steps on or off ignore the ${metres(MAX_STEP)} m tile-centre limit. No carts or wagons. Pickaxe removal returns ${frac(STEPS_BACK)}: ${num(stepsBack(STEPS_SLABS))} of ${num(STEPS_SLABS)} slabs and ${num(stepsBack(STEPS_BRICKS))} of ${num(STEPS_BRICKS)} bricks, or ${num(stepsBack(STEPS_PLANKS))} of ${num(STEPS_PLANKS)} planks.`,
        `Added: rose arch (carpentry: ${bill('rose_arch')}) and stone rose arch (masonry: ${bill('stone_rose_arch')}), walk-through over a path. ${ROSES_RULE}`,
        `Added: flagpole (tailoring: ${bill('flagpole')}); flag and banner cloth follow the wind. Both take dye; on a settlement they show its device, 1 of ${num(DEVICE_COUNT)}, chosen by settlement name. Fixed: banners and sails set down lost their dye.`,
      ];
    },
  },
  {
    n: 57,
    day: '2026-09-28',
    lines: () => [
      'Added: Collect dirt (shovel, on dirt): fills a shovel; tile type and height unchanged, as on sand and clay.',
      `Added: Cut moss on moss: ${num(MOSS_PER_CUT)} moss, tile stays moss. Plant moss on dirt with ${MOSS_PLANT} moss in pack: tile becomes moss.`,
    ],
  },
  {
    n: 58,
    day: '2026-09-28',
    lines: () => {
      // As it was then: a pot of orange, before dye was mixed (`LEGACY_DYES`).
      const dye = LEGACY_DYES.find((d) => d.id === 'wildflowers');
      return [
        `Added: trail wear on ${listed([...WEARS].map((t) => GROUNDS[t as Ground].name.toLowerCase()))}: +1 per step on foot, up to ${WEAR_MOST}; at ${WEAR_TRAIL} it is a bare-earth trail (as packed dirt). −${WEAR_FALL} per tile at each ${RESET}; at zero it reverts. Paved, built, tilled or planted ground never wears.`,
        `Added: grass flowers in ${listed(FLOWER_SEASONS)}: up to ${num(FLOWER_MOST.summer)} clumps a tile in summer, ${num(FLOWER_MOST.spring)} in spring. Pick flowers: 1 wildflower per clump at your foraging quality; none again until next spring.`,
        `Added: wildflower dye: ${billWords([[dye?.from ?? 'wildflowers', dye?.count ?? 1], ['lye_bucket', 1]], true)} boil into ${num(LEGACY_POTS)} pots of ${dye?.word ?? 'orange'}, alchemy ${dye?.difficulty ?? 0}.`,
        'Changed: steep rock drawn with overhanging grass, moss on the upper face, ferns in cracks, damp at the foot over water. Visual only.',
      ];
    },
  },
  {
    n: 59,
    day: '2026-09-28',
    lines: () => {
      const [clear, scrub] = GREEN_ACTIONS;
      const a = (name: string): string => `${article(name)} ${name.toLowerCase()}`;
      return [
        `Added: greening. Ivy on finished stone or brick walls, fences and half walls; moss on paving, poured foundations, ${listed([...FURNITURE.filter((f) => f.mossy).map((f) => a(f.name)), a(STONE_ARCH.name)])}. Bare when made; greens daily for ${GREEN_DAYS} days. Everything existing starts bare today.`,
        `Added: shown amount = days / ${GREEN_DAYS} × pace: ${GREEN_SUN} on tops and south/east faces, ${+(GREEN_SUN + GREEN_SHADE).toFixed(2)} on north/west faces, up to +${GREEN_WET} beside water.`,
        `Added: ${clear.label} (${a(itemDef(clear.tool ?? '').name)}): 1 wall side, every storey; ${scrub.label} (${a(itemDef(scrub.tool ?? '').name)}): paving, foundation, statue or arch. Both reset to bare. On a settlement builders only; elsewhere anyone. Island keeps the clock for everyone.`,
        'Fixed: island bridges were invisible and uncrossable; now drawn and walkable for everyone.',
      ];
    },
  },
  {
    n: 60,
    day: '2026-09-28',
    lines: () => {
      const rotation = perksOf('farmer').find((p) => 'rotate:plant_seed' in p.fx)?.name ?? 'Crop Rotation';
      return [
        `Added: seasonal crop growth: ${listed(SEASONS.map((s) => `${growthWords(SEASON_GROWTH[s])} in ${s}`))}. Winter: holds its growth stage until spring; no dying; sowing, tending and harvesting still allowed.`,
        `Added: planter: 1 crop ${growthWords(PLANTER_GROWTH)} every season incl. winter, indoors or out (cotton growth stage: ${dur(CROPS.cotton.stageSeconds / PLANTER_GROWTH)}). Sow, tend, harvest, pull up from its menu; same seeds, growth stages, yields as a field; Farmer sow/harvest perks apply; ${rotation} reads the planter's last crop. Cannot be picked up while growing; empty: bare earth.`,
        'Added: hovering over or sowing a field or planter shows real time to the next growth stage; a wintering field shows the wait for spring.',
        'Changed: Bounty affects crops (incl. planters) on your own settlements only, not others\'.',
      ];
    },
  },
  {
    n: 61,
    day: '2026-09-28',
    lines: () => {
      const lily = WATER_PLANT_BY_ID.get('lily') as WaterPlantDef;
      const lotus = WATER_PLANT_BY_ID.get('lotus') as WaterPlantDef;
      const dyeWord = (item: string): string => LEGACY_DYES.find((d) => d.from === item)?.word ?? '';
      const metres = (units: number): string => (units / 10).toFixed(1);
      return [
        `Added: stepping stones: trowel and ${num(STONES_SLABS)} cut slab a tile, in water ${metres(STONES_DEPTH)} m deep or less (sea edge, pond, stream; swimming from ${metres(SWIM_DEPTH)} m). Walk speed ${percent(TILE_DEFS[TileType.SteppingStones].speed / TILE_DEFS[TileType.Grass].speed)} of grass; no wading or swimming. Take up the stepping stones returns the slab.`,
        `Added: tiered fountain (masonry: ${pieceBill('fountain')}): a well in every rule: ${(WELL_TRICKLE * 60).toFixed(1)} to ${((WELL_TRICKLE + WELL_TRICKLE_QL) * 60).toFixed(1)} L/min by quality, up to ${furnitureDef('fountain').well} L; fill a bucket or skin, or drink.`,
        `Added: botanizing at the water's edge finds ${itemDef(lily.from).name.toLowerCase()}s and ${itemDef(lotus.from).name.toLowerCase()}. Plant in still water ${metres(WATER_PLANT_SHALLOWEST)} to ${metres(WATER_PLANT_DEEPEST)} m deep; roots in ${dur(WATER_ROOTING)}; seasons: water lily ${yearSays(lily)}, lotus ${yearSays(lotus)}. Dye: water lily flowers ${dyeWord(lily.flower)}, lotus flowers ${dyeWord(lotus.flower)}. Seed head: ${num(lotus.seedCount ?? 0)} lotus seeds (eat or plant).`,
      ];
    },
  },
  {
    n: 62,
    day: '2026-09-28',
    lines: () => [
      `Changed: island year day from 1 real day to 1 clock day and night, ${dur(DAY_SECONDS)}. Season: ${num(SHORT_SEASON_DAYS)} days, ${dur(SHORT_SEASON_DAYS * DAY_SECONDS)}. Year: ${num(SEASONS.length * SHORT_SEASON_DAYS)} days, ${dur(SEASONS.length * SHORT_SEASON_DAYS * DAY_SECONDS)}. Shown beside your position: "Spring, day 2 of ${SHORT_SEASON_DAYS}".`,
      `Changed: seasonal timings now in those days: leaf over the first ${num(LEAF_DAYS)} days of spring, turn over the first ${num(TURN_DAYS)} of autumn, drop over the last ${num(SHED_DAYS)}; roses and lavender flower from spring day ${BUSH_FLOWER_FROM}; arch roses, days after set down: leaf ${num(ROSE_LEAFY)}, bud ${num(ROSE_BUD)}, flower ${num(ROSE_FLOWER)}; water plants root in ${dur(WATER_ROOTING)}; field crops ${listed(SEASONS.map((s) => `${growthWords(SEASON_GROWTH[s])} in ${s}`))}, ${dur(SHORT_SEASON_DAYS * DAY_SECONDS)} each.`,
    ],
  },
  {
    n: 63,
    day: '2026-09-28',
    lines: () => [
      `Changed: last of a trade's ${num(PERK_TIER_AT.length)} perk tiers from 100 to ${PERK_TIER_AT[PERK_TIER_AT.length - 1]} main skill. Perk tiers after the first: ${listed(PERK_TIER_AT.slice(1).map(String))}.`,
    ],
  },
  {
    n: 64,
    day: '2026-10-02',
    lines: () => {
      const bill = (b: { needed: Record<string, number> }): string => billWords(Object.entries(b.needed), true);
      return [
        `Added: jetties: Plan jetty floor on an upper storey: floor ${num(JETTY_REACH)} tile past the footprint over open ground on your settlement, on a finished full-height wall of the storey below on the shared side (door counts; half wall, fence, railing do not). Costs as an inside floor; no heavier than the lightest wall or column under it carries. A storey above a jettied room floors out over it on the room's walls. Ground under a jetty stays open: no plans, planting, bridges, aqueducts, digging or raising; walkable. On piers, storeys count from the deck.`,
        'Added: a jetty open to its storey is part of it; walls, railings or columns on its outer sides close the storey. Roof over it on walls or columns only: each outer side needs a finished full-height wall, or at each end a finished column or full-height wall end (railings carry nothing). The supporting wall, and a wall whose end alone carries an end, stay up until columns take the roof; a column alone carrying an end stays until that side is walled or the roof is off. Behind a wall or door it is a balcony: outside the storey, no roof.',
        'Added: jetty and column rows name their storey (Jetty of ‹house› (storey N), Plan column (‹corner› corner, storey N)). Every building action goes to the storey you are working on, island too; lower storeys workable from above; ground-floor stairs under an upper storey say to work on storey 2 or above. A finished full-height wall with a same-side wall of the storey above (once any of its materials are in) stays up until that wall comes down or a finished column at each end carries the side; likewise the last wall a jetty rests on.',
        `Added: railings: wall type for open edges of upper storeys, jetties, balconies, finished pier decks and finished flat roofs (Plan railing round the roof); never on the ground. ${capital(frac(WALL_TYPE_BY_ID.get('railing')?.factor ?? 0))} of a solid wall's bill (log: ${bill(typeBill('log', 'railing'))}); ${metres(RAILING_HEIGHT * WALL_HEIGHT)} m high; see-through; finished: blocks crossing.`,
        `Added: columns: Plan column on a tile corner of a building, ${frac(COLUMN_SHARE)} of a solid wall's bill (log ${bill(columnBill('log'))}, marble ${bill(columnBill('marble'))}); on the ground, a finished pier deck or a finished floor of its storey; never glass; on piers no heavier than the lightest deck (which must carry the heaviest column and wall). On the ground it takes each adjacent tile's corner spot: no furniture, smelter or kiln there, no column over furniture there. A side with a finished column at each end is closed like a wall: columns on every corner plus a roof = open hall; a row = colonnade; storeys can rise on them. Counts toward what may be raised over it and storey count as a wall of its material. Comes down only if it does not carry a side with no full-height wall under a floor or roof; the refusal names that side. Drawn as a pilaster where walls meet.`,
        `Added: under a roof on columns, decay ${frac(INDOORS_DECAY)} of outdoors, as in a room. Beds there count as outdoors: indoor rest (×${INDOORS_REST} of outdoors) needs walls all round.`,
        'Added: Examine on a tile names any jetty or balcony over it, its corner columns, and what an unfinished one needs.',
      ];
    },
  },
  {
    n: 65,
    day: '2026-10-02',
    lines: () => {
      const full = deckBill('plank', PIER_DROP).needed;
      return [
        `Added: piers. A tile not level and dry at floor height (sloped, lower than the floor, or under at most ${metres(PIER_WATER)} m of water) is built on piers: a level deck at floor height on braced timber posts, or stone piers with arches, up to ${metres(PIER_DROP)} m above the tile's lowest corner. Level dry ground at floor height still packed and built on directly.`,
        `Added: deck height: highest corner of the first tile, ${metres(PIER_CLEAR)} m above water, or a level you took, whichever is highest; every added tile must lie wholly under it. Plan deck on each: floor materials plus ${frac(10 / PIER_WALL_DROP)} of a solid wall per metre of drop, each item rounded up (plank deck ${metres(PIER_DROP)} m up: ${full.plank} planks, ${full.timber} timbers). A deck carries no wall heavier than its material; the lightest deck carries the whole building.`,
        `Added: a built deck is walked at its height, never in the water under it; step on or off from ground up to ${metres(MAX_STEP)} m above or below, +${(CLIMB_PER_LEVEL / 10).toFixed(2)} m per climbing level; bridges land on it as on a bank. Walls, stairs, furniture and crates allowed; no creatures, carts, mounts or boats on or under it. Changed: island and offline, ground under any building cannot be dug at a corner, raised, mined, cut back, packed, cultivated, paved or planted.`,
      ];
    },
  },
  {
    n: 66,
    day: '2026-10-02',
    lines: () => [
      `Added: cellars under a building with all ground-floor walls built: 1 tile at a time, ${num(CELLAR_DEPTH)} slices to a storey, from its ground floor or cellar. Soil: shovel, Digging, 1 dirt a slice. Rock: pickaxe, Mining, 1 slice of that stone's shards, or ore where a vein runs under. Needs ${num(CELLAR_SOIL)} or more soil at every tile corner to begin; floor must be above sea level; not under a poured foundation or pier deck.`,
      `Added: cellar floor decay ${frac(CELLAR_DECAY)} of outdoors (closed room: ${frac(INDOORS_DECAY)}); beds rest as in a closed room. All furniture allowed except open fires, wheeled or floating pieces and those the help lists. Entry: a staircase down or ladder down from the ground floor, climbed from its foot only; no towing or mounts. A neighbouring building's cellar is a separate room. Dark at all hours except carried light and, by day, ${num(CELLAR_DAYLIGHT)} tiles of daylight round the entry. Ground above cannot be dug; the building can be unplanned only after the cellar is filled in.`,
    ],
  },
  {
    n: 67,
    day: '2026-10-02',
    lines: () => {
      const shape = roofShapeOf(undefined);
      const tile = listed(Object.entries(floorBill(GLASS_ROOF.id, 'roof', shape).total).map(([id, n]) => `${n} ${materialName(id, n)}`));
      return [
        `Added: glass roof in Plan roof: ${tile} per tile of the ${roofShapeDef(undefined).name.toLowerCase()} roof; mallet, carpentry. Roofs only.`,
        `Added: glasshouse: 1 storey, walled all round at full height, every footprint tile under finished glass. Till ground-floor tiles with no floor planned or slab poured; sow, tend, harvest as fields (Farmer patches, perks and Bounty apply). Growth ${growthWords(GLASSHOUSE_GROWTH)} every season incl. winter: cotton growth stage ${dur(CROPS.cotton.stageSeconds / GLASSHOUSE_GROWTH)} all year. While it has a field: no floor over the field, no roof but glass, no storey above, until Clear the field packs the ground.`,
        `Added: on the last pane or wall, crops carry on from their progress at glasshouse pace; removing a roof tile or wall, or adding a footprint tile, returns them to field pace. A glasshouse is indoors: decay ${frac(INDOORS_DECAY)} of outdoors.`,
      ];
    },
  },
  {
    n: 68,
    day: '2026-10-02',
    lines: () => [
      `Added: aqueducts. Right-click a pool, pond, tiered fountain or hollow that would hold ${metres(SPRING_DEPTH)} m of water: Lead an aqueduct here from the first pond or pool straight out, up to ${num(AQUEDUCT.span)} tiles. Stone arcade, built a span at a time with a trowel, ${billWords(AQUEDUCT.bill, true)} a span. Channel at the head's water height, which must be no lower than the foot's water; everything under it ${metres(CLEARANCE)} m or more below its bed.`,
      `Added: finished, it takes all water spilling over the source's lip or edge: channel ${CHANNEL_WIDE * TILE_METRES} m wide, ${metres(CHANNEL_DEEP)} m deep, ${RUN_RATE} tiles/s, ${AQUEDUCT_FLOW} L/min; the stream it fed dries up. At the foot: a pool spills over its lowest edge; a hollow fills at that rate then spills; a fountain gets +${AQUEDUCT_LPS} L/s on top of its own; bare ground sends it downhill.`,
      'Added: head water below the channel: channel runs dry, and what only it fed dries too. Fountain removed: water runs downhill there; pool filled in: water leaves the foundation over its lowest edge. 1 aqueduct per pond or pool. Not walkable. Demolishing returns 1/2 of its materials.',
      'Added: walk under it through the arches; piers block. Ground under it walks, wears and climbs as before. No planting, building, pouring or digging under a span; none set out over a tree or bush. Takes moss like a stone arch.',
    ],
  },
  {
    n: 69,
    day: '2026-10-02',
    lines: () => {
      const stones = WALL_MATERIALS.filter((m) => m.kind === 'stone' && takesAs(m, { wall: 'portcullis' })).map((m) => m.name.toLowerCase());
      const portReach = gateReach('raise_portcullis');
      const winchReach = gateReach('raise_drawbridge');
      const planWall = ACTION_BY_ID.get('plan_wall');
      const pull = ACTION_BY_ID.get('demolish_bridge')?.label;
      return [
        `Added: portcullis: wall type for a ground-floor wall of ${listed(stones)}; double-door-wide gateway; iron grille ${billWords(WALL_TYPE_BY_ID.get('portcullis')?.fittings ?? [], true)} on top of the stone bill. Raise the portcullis ${gateJobWords('raise_portcullis', goSeconds)}, Lower the portcullis ${gateJobWords('lower_portcullis', goSeconds)}, either side, within ${num(portReach)} tile${portReach === 1 ? '' : 's'} of the adjacent tile. Down: blocks people, carts and wildermon; see-through. Up: everything passes, carts included.`,
        `Added: drawbridge: plank bridge, open ground to open ground, at most ${num(BRIDGES.draw.span)} tiles of deck; ${billWords(BRIDGES.draw.bill, true)} a span, first span +${billWords(BRIDGES.draw.winch ?? [], true)} for gallows and winch. ${winchReach === 0 ? 'On the tile it was set out from' : `Within ${num(winchReach)} tiles of the tile it was set out from`}: Raise the drawbridge ${gateJobWords('raise_drawbridge', goSeconds)}, Lower the drawbridge ${gateJobWords('lower_drawbridge', goSeconds)}. Up: no crossing or seeing past; anyone on the deck drops to what is under it. Down: ${BRIDGES.draw.carts ? 'carts can cross' : 'foot traffic only'}. No winch under a jetty and no jetty over a winch (the gallows exceed a storey).`,
        `Added: hidden door: exactly a solid wall's bill and look. Plan wall, Hidden door plans what everyone else sees as a solid wall: ${dur(goSeconds(planWall?.baseTime ?? 0))}, ${percent(planWall?.stamina ?? 0)} stamina; on finishing it takes ${billWords(HIDDEN_DOOR_IRON, true)} and the padlock becomes its key. Each request is for 1 side of 1 tile, kept only if its plan is started or queued, then while a wall plan on that side is in hand or queued (several can queue). Walking away pauses it and keeps the request; Esc clears it with the queued actions. The next solid wall you plan on that side, on your working storey, is the door. Unused after ${dur(HIDDEN_DOOR_LAPSE)}: lapses, the plan is a solid wall. Key holder and settlement founder see a door with a dashed seam and keyhole; to everyone else it is a solid wall, and their island browser is told nothing else.`,
        'Added: padlock on a portcullis or drawbridge winch: only the key holder and the settlement founder can raise, lower or demolish it.',
        'Changed: every new bridge starts and ends on open ground, a finished pier deck or a finished upper floor (jetties included); never inside a ground-floor building on the ground, never on another bridge\'s end, never through a wall (from a storey or deck it exits through a doorway, archway or open side). No building on a tile a bridge lands on.',
        `Fixed: ${pull} on an island returned an error. Changed: if either end is on a settlement, only its builders may ${pull?.toLowerCase()} (not guests); elsewhere anyone. Within ${PULL_REACH} tiles of the middle of either end. ${ACTION_BY_ID.get('demolish_aqueduct')?.label}: same 2 rules.`,
      ];
    },
  },
  {
    n: 70,
    day: '2026-10-02',
    lines: () => [
      `Added: shop counter: wall type with a market stall, ${frac(counterType()?.factor ?? 1)} of a solid wall's material plus ${countOf('hinge', counterType()?.fittings?.find(([id]) => id === 'hinge')?.[1] ?? 0, true)}. Outside ground-floor wall with no building across it. Holds ${num(COUNTER_HOLDS)} items priced on the Market window's Stall tab; sells to the street only, within ${COUNTER_REACH} tiles of its middle, not to anyone inside a building; silver held in its till for the planner.`,
      `Added: lantern post (${skillOf('make_lamp_post')}) and lantern pillar (${skillOf('make_lamp_pillar')}): fixed lantern; takes candles; light and put out as in hand; at night lights the ground to the lantern's reach, ${num(lanternReach(1))} to ${num(lanternReach(100))} tiles, for everyone. Padlock: lantern removable by key holder only; anyone may light it.`,
      `Fixed: island lantern candles burned at burn speed ${mult(WORLD_PACE)}; now ${dur(candleBurn(1))} to ${dur(candleBurn(100))} by lantern quality. Fixed: a light taken off a brazier or lantern post said "oven". Added: an unlit lantern with no flame near names what lights it: a burning ${flameSources()}.`,
      'Changed: overlapping night light glows draw the stronger, not the sum.',
    ],
  },
  {
    n: 71,
    day: '2026-10-03',
    lines: () => [
      `Changed: swing time per weapon before skill (s): ${[...WEAPONS].filter((w) => !w.ammo).sort((a, b) => a.swing - b.swing).map((w) => `${itemDef(w.id).name.toLowerCase()} ${w.swing}`).join(', ')}; bare hands ${FIST.swing}. Bows draw at their own pace likewise.`,
      `Added: each swing or draw costs ${pct(SWING_WIND)} stamina +${pct(SWING_WIND_KG)} per kg in hand. Below ${pct(TIRED_AT)} stamina swings slow, up to ${pct(TIRED_SLOW)} slower at zero.`,
      `Changed: targets that do not flee fight back on their own clock: hunters and monsters every ${BLOW_HUNTER} s, defensive kinds every ${BLOW_DEFENSIVE} s, others every ${BLOW_PREY} s. They follow up to ${FIGHT_LEASH} tiles from where struck, and give up at ${FIGHT_GIVE_UP} tiles. Removed: a counter-attack check on each of your swings.`,
      `Added: stances (button beside the health bar, or \`): ${FIGHT_STANCES.map((st) => `${FIGHT_STANCE_NAMES[st]}, ${stanceSays(st).toLowerCase()}`).join(' ')}`,
      `Added: left-click a creature after you, or a hunt-on-sight kind, to fight it; you follow up to ${FOLLOW_RANGE} tiles. Tab marks the nearest foe within ${TARGET_RANGE} tiles; Space attacks it. Fights jump to the front of the action queue.`,
      `Changed: walking leaves a fight: a ground click cancels the queued swing-back; a bite while walking does not turn you. A bite turns you to the biter after ${FIGHT_BACK_STILL} s standing still; toggle in Settings, Fighting.`,
    ],
  },
  {
    n: 72,
    day: '2026-10-03',
    lines: () => [
      `Added: heavy blows: ${Object.values(SPECIES).filter((d) => d.heavy).map((d) => `${d.name.toLowerCase()}s`).join(', ')} every ${HEAVY_EVERY} blows. Red ring shows the reach for ${WIND_UP} s; anything inside takes ×${HEAVY_HIT} the damage of a normal blow.`,
      `Added: blow types: ${blowSays('cut')} cut, ${blowSays('pierce')} puncture, ${blowSays('crush')} crush. ${HIDES.map((h) => `${HIDE_NAMES[h]} (${Object.values(SPECIES).filter((d) => d.hide === h).map((d) => d.name.toLowerCase()).join(', ')}): ${hideSays(h)}.`).join(' ')}`,
      `Added: armour by blow type: ${(Object.keys(ARMOUR_VS) as Array<keyof typeof ARMOUR_VS>).map((c) => `${c} ${armourSays(c)}`).join('; ')}.`,
      `Added: maul hit ${sideOf(WEAPON_BY_ID.get('maul')!)}; spear ${sideOf(WEAPON_BY_ID.get('spear')!)}; knife ${sideOf(WEAPON_BY_ID.get('hunting_knife')!)}, never taking the last of it.`,
      `Added: arm or hand wounds slow swings, up to ${pct(ARM_SLOW_MOST)}; leg or foot wounds slow walking, up to ${pct(LEG_SLOW_MOST)}.`,
      `Added: a blow from something other than your target +${pct(FLANK_HIT - 1)}; each extra attacker −${pct(CROWD_BLOCK)} shield block chance; your blow on something fighting someone else +${pct(BLINDSIDE - 1)}.`,
      'Added: target panel (top of screen): health, current action, and its hide versus your weapon\'s blow.',
      'Added: health bars over attackers, a swing-timer ring at your feet, edge arrows to off-screen attackers, red screen edge when struck.',
      'Added: cursor on a hunter not yet after you: dashed ring shows its notice range.',
      `Added: Settings, Fighting, One line for a whole fight (default on): fight skill gains reported once, ${FIGHT_QUIET} s after the last blow, with duration, damage dealt and taken.`,
    ],
  },
  {
    n: 73,
    day: '2026-10-03',
    lines: () => [
      `Added: packs: ${listed(Object.values(SPECIES).filter((d) => d.pack).map((d) => `${d.name.toLowerCase()}s`))} share a home, up to ${PACK_MOST}. When one has your scent, all of its kind within ${PACK_CALL} tiles come; they circle at ${CIRCLE_R} tiles then close in from their sides.`,
      `Added: throwers: ${listed(Object.values(SPECIES).filter((d) => d.throws).map((d) => `${d.name.toLowerCase()}s`))} keep ${KEEP_OFF} tiles off, throw from up to ${THROW_REACH} for ${pct(THROW_HIT)} of a blow's damage; closer than ${KEEP_OFF - BACK_SLACK} they back off at ${pct(BACK_PACE)} of walk speed.`,
      `Added: fleeing: hunters below ${pct(HUNTER_TURN)} health, monsters below ${pct(MONSTER_TURN)}, ${listed(Object.values(SPECIES).filter((d) => d.coward).map((d) => `${d.name.toLowerCase()}s`))} below ${pct(COWARD_AT)}, or ${pct(COWARD_DRAG)} once a nearby one of their kind has fled. Killing or routing a pack leader routs the pack.`,
      `Added: companion orders, any distance: Attack my target (${defaultKey('pet_attack')}, or Set … on it from a wild one's menu), any stance; Fall back (${defaultKey('pet_back')}): no fighting for ${FALL_BACK} s; Guarding you stance: attacks anything hunting you within ${COMPANION_SIGHT} tiles, stays within ${GUARD_RANGE} tiles. Dashed blue line to its target.`,
      `Added: bows while moving: walking continues a draw at ${pct(DRAW_WALK)} speed; keeps loosing while in range. Target line fills with the draw: amber in range, grey out.`,
    ],
  },
  {
    n: 74,
    day: '2026-10-03',
    lines: () => [
      `Added: dodge: each creature hit first has a dodge chance of ${finePercent(DODGE_PER_CONTROL)} per body control point above the starting ${DODGE_FROM}, −${finePercent(DODGE_PER_KG)} per kg of armour worn. Dodged: no damage; trains body control.`,
      `Added: critical hits: ${percent(CRIT_BASE)} +${finePercent(CRIT_PER_SKILL)} per weapon subskill point, crit chance ${mult(CRIT_KNIFE)} with a knife; +${percent(CRIT_HIT - 1)} damage. Shown larger, in orange.`,
      `Added: arrow heads (fletched like arrows): broadhead: bleed ${percent(KNIFE_BLEED)} of the shot/s for ${KNIFE_BLEED_SECS} s; bodkin: +${percent(BODKIN_HIDE - 1)} on thick hide, shell or scales; blunt: crush, interrupts a heavy blow, delays the next by ${STAGGER_MAUL} s. Shoot these first on an arrow stack picks the kind.`,
      `Added: venom: ${listed(Object.values(SPECIES).filter((d) => d.venom).map((d) => `${d.name.toLowerCase()}`))} bites drain ${percent(VENOM_DRAIN)} health/s for ${VENOM_SECS} s while undressed. Armour wear from burns ${mult(BURN_WEAR)} that of other blows.`,
      `Added: threat: a creature switches to your companion when it strikes, after ${THREAT_HOLD} s without damage from you (at once if Guarding you), and back the same way. While on your companion it does not count as on you.`,
      `Added: Consider (Examine on a wild creature, and the target panel): approx. your blows to down it and its blows to down you; Easy (it needs ${mult(CONSIDER_EASY)} the time or more), Hard (under ${percent(CONSIDER_HARD)} as long) or Even.`,
    ],
  },
  {
    n: 75,
    day: '2026-10-04',
    lines: () => [
      `Added: patrons: at ${PATRON_AT} faith take ${PATRONS.map((p) => `${p.name} (${ALIGNMENT_NAMES[p.alignment].toLowerCase()})`).join(', ').replace(/, ([^,]*)$/, ' or $1')}, permanently, in the Faith window. ${SPELLS_PER_TIER} spells at each of ${FAITH_TIER_AT.length} faith tiers (${FAITH_TIER_AT.join(', ')} faith), 1 per faith tier. Blessing's spells next.`,
      `Added: spell bar (bottom middle): ${BAR_SLOTS} slots, ${(['class', 'faith', 'path'] as const).map((s) => `${slotsFor(s)} ${SCHOOL_NAMES[s].toLowerCase()}`).join(', ')}. Click or Shift+number to cast; right-click to assign.`,
      'Changed: Prayer skill renamed Faith. No other change.',
    ],
  },
  {
    n: 76,
    day: '2026-10-04',
    lines: () => [
      `Changed: Faith tiers: ${FAITH_TIER_AT.length}, at ${FAITH_TIER_AT.join(', ')} faith; ${SPELLS_PER_TIER} spells each, 1 taken.`,
      `Added: each spell lists its targets: ${listedOr(SPELL_ONS.map((o) => SPELL_ON_WORDS[o]))}. Right-click a person, creature, item or ground to cast from your bar; anything but you and your carried items within ${SPELL_REACH} tiles.`,
    ],
  },
  {
    n: 77,
    day: '2026-10-04',
    lines: () => [
      `Added: Blessing spells, ${SPELLS_PER_TIER} per faith tier: ${listed(FAITH_SPELLS.filter((s) => s.patron === 'blessing').map((s) => s.name))}. Exact effects in the Faith window.`,
      `Added: patron at ${PATRON_AT} faith; 1 spell per faith tier as faith reaches it; ${num(slotsFor('faith'))} on the spell bar.`,
    ],
  },
  {
    n: 78,
    day: '2026-10-04',
    lines: () => [
      `Added: Justice spells, ${SPELLS_PER_TIER} per faith tier: ${listed(FAITH_SPELLS.filter((s) => s.patron === 'justice').map((s) => s.name))}. Exact effects in the Faith window.`,
      'Added: per faith tier: 1 spell judges its target, 1 keeps order in a fight, 1 measures. Oath binds friends only; Restitution returns your latest grave\'s contents.',
    ],
  },
  {
    n: 79,
    day: '2026-10-04',
    lines: () => [
      `Added: Chaos spells, ${SPELLS_PER_TIER} per faith tier: ${listed(FAITH_SPELLS.filter((s) => s.patron === 'chaos').map((s) => s.name))}. Exact effects in the Faith window.`,
      'Added: per faith tier: 1 spell ruins, 1 dreads, 1 is a bargain paid in your health or items instead of favour. None target another person.',
    ],
  },
  {
    n: 80,
    day: '2026-10-04',
    lines: () => {
      const job = (id: string): string => {
        const r = RECIPE_BY_ID.get(id);
        return r ? `${r.label} (${billWords(r.inputs.map((i) => [i.item, i.count ?? 1] as const), true)} into ${countOf(r.result, r.count ?? 1, true)})` : id;
      };
      const panes = (type: 'window' | 'bay'): number => WALL_TYPE_BY_ID.get(type)?.fittings?.find(([item]) => item === 'glass')?.[1] ?? 0;
      const stained = MATERIAL_BY_ID.get('stained_glass');
      const bottle = itemDef('bottle');
      return [
        `Added: Glassblowing skill (Artisan), at a hot smelter: ${listed(['make_glass', 'make_glass_panel', 'make_bottle', 'make_stained_glass'].map(job))}. Failed stained glass keeps the gem and sand.`,
        `Changed: windows, bay windows and glasshouse roofs glazed with glass panels: window ${panes('window')}, bay window ${panes('bay')}. Existing panes converted to glass panels.`,
        stained ? `Added: stained glass material: ${billWords(stained.bill, true)} per solid wall, weight ${heftWord(stained.heft)}, up to ${stained.storeys} storeys. ${onlySaid(stained)}` : '',
        `Added: bottle: holds ${bottle.holds} of 1 food or drink; contents left lying rot at ${frac(bottle.shelter ?? 1)} the rate.`,
      ].filter(Boolean);
    },
  },
  {
    n: 81,
    day: '2026-10-04',
    lines: () => [
      `Changed: altar prayer once every ${dur(PRAYER_REST)}; Faith gain per prayer approx. +${skillGain(1, PRAYER_GAIN, 1).toFixed(1)} at Faith 1, +${skillGain(20, PRAYER_GAIN, 1).toFixed(1)} at 20, +${skillGain(50, PRAYER_GAIN, 1).toFixed(1)} at 50.`,
    ],
  },
  {
    n: 82,
    day: '2026-10-04',
    lines: () => {
      const [low, high, altar] = [1, 100, 50];
      const banks = (v: number): number => Math.round(prayerWorth(altar, PRAYER_PEAKS[0], v));
      return [
        `Added: Prayer skill, starting at ${low}. Per prayer at ${low}: Prayer approx. +${skillGain(low, tryGain(true), 1).toFixed(1)}, Faith approx. +${skillGain(low, PRAYER_GAIN, 1).toFixed(1)}.`,
        `Changed: favour banked per prayer set by Prayer, not Faith: QL ${altar} altar at ${String(PRAYER_PEAKS[0]).padStart(2, '0')}:00: ${banks(low)} favour at Prayer ${low}, ${banks(high)} favour at Prayer ${high}.`,
        `Changed: Faith sets max favour: ${Math.floor(favourCap(low))} favour at Faith ${low}, ${Math.floor(favourCap(high))} favour at Faith ${high}.`,
      ];
    },
  },
  {
    n: 83,
    day: '2026-10-05',
    lines: () => {
      const mid = TRAVEL_TOP_AT / 2;
      return [
        `Added: Driving skill: cart or wagon team speed +${percent(drivingPace(mid) - 1)} at Driving ${mid}, +${percent(DRIVING_TOP)} at ${TRAVEL_TOP_AT}.`,
        `Added: Sailing skill: boat speed at the helm, rowed or sailed, +${percent(sailingPace(mid) - 1)} at Sailing ${mid}, +${percent(SAILING_TOP)} at ${TRAVEL_TOP_AT}.`,
        'Added: each trains per tile entered while at the reins or helm.',
      ];
    },
  },
  {
    n: 84,
    day: '2026-10-05',
    lines: () => {
      const go = (v: number): string => skillGain(v, tryGain(true), 1).toFixed(v < 50 ? 2 : 3);
      return [
        `Changed: all skill gain to ${frac(GAIN_RATE)} of before (players, workers, wildermon); skill already learned is kept.`,
        `Changed: a successful action approx. +${go(1)} at level 1, +${go(50)} at 50, +${go(90)} at 90; the last point takes about ${num(Math.round(1 / (MIN_GAIN * GAIN_RATE)))} actions.`,
      ];
    },
  },
  {
    n: 85,
    day: '2026-10-06',
    lines: () => [
      `Added: Plant grass on dirt with ${GRASS_PLANT} mixed grass in pack: tile becomes grass. Dirt never regrows grass by itself.`,
      `Changed: Cut grass gives ${num(GRASS_PER_CUT)} mixed grass a cut.`,
    ],
  },
  {
    n: 86,
    day: '2026-10-07',
    lines: () => {
      const blade = CLASSES.find((c) => c.id === 'blade');
      const first = perksOf('blade').map((p) => CLASS_SPELL_BY_ID.get(p.id)).find((sp) => sp !== undefined);
      return [
        `Changed: ${blade?.name} from a tree to spells and passives: ${num(CLASS_TIER_AT.length)} class tiers, each offering `
          + `${num(PERKS_PER_TIER - 1)} spells and a passive, take 1. Removed: its tree and bought nodes. Rite kept, above the class tiers.`,
        `Added: class tiers open on class level: ${CLASS_LEVEL_START} on taking it up, then ${listed(CLASS_TIER_AT.slice(1).map(String))}. `
          + `Class level rises per landed blow while you hold the class, on the skill curve; a kill counts ${num(1 + CLASS_LEARN_KILL / CLASS_LEARN_BLOW)} times as much.`,
        first ? `Added: ${num(classSpellsOf('blade').length)} spells in the spell bar's class slots, paid in stamina. ${first.name}: ${spellTerms(first)} ${first.note}` : '',
        'Added: a creature turned on you by Summons or Challenge stays on you for its full duration however often you strike it.',
      ].filter(Boolean);
    },
  },
  {
    n: 87,
    day: '2026-10-07',
    lines: () => {
      const spells = classSpellsOf('berserker');
      const first = perksOf('berserker').map((p) => CLASS_SPELL_BY_ID.get(p.id)).find((sp) => sp !== undefined);
      const wants = spells.filter((sp) => sp.needs).map((sp) => sp.name);
      return [
        `Changed: Berserker from a tree to ${num(spells.length)} spells and ${num(perksOf('berserker').length - spells.length)} passives `
          + `in ${num(CLASS_TIER_AT.length)} class tiers on class level, as Sworn Blade. Removed: its tree and bought nodes. Rite kept.`,
        first ? `Added: ${first.name}: ${spellTerms(first)} ${first.note}` : '',
        wants.length ? `Added: ${listed(wants)} need the named weapon in hand; refused without it.` : '',
        'Added: a fighting-class spell blow also has its weapon\'s swing effect: maul staggers, spear holds off, knife opens it up.',
      ].filter(Boolean);
    },
  },
  {
    n: 88,
    day: '2026-10-07',
    lines: () => {
      const spells = classSpellsOf('pikeman');
      const first = perksOf('pikeman').map((p) => CLASS_SPELL_BY_ID.get(p.id)).find((sp) => sp !== undefined);
      return [
        `Changed: Pikeman from a tree to ${num(spells.length)} spells and ${num(perksOf('pikeman').length - spells.length)} passives `
          + `in ${num(CLASS_TIER_AT.length)} class tiers on class level, as Sworn Blade and Berserker. Removed: its tree and bought nodes. `
          + 'Rite kept.',
        first ? `Added: ${first.name}: ${spellTerms(first)} ${first.note}` : '',
        'Fixed: offline, Berserker\'s Executioner and Pain Fuels count on every landed blow, as on an island.',
      ].filter(Boolean);
    },
  },
  {
    n: 89,
    day: '2026-10-07',
    lines: () => {
      const spells = classSpellsOf('archer');
      const first = perksOf('archer').map((p) => CLASS_SPELL_BY_ID.get(p.id)).find((sp) => sp !== undefined);
      return [
        `Changed: Archer from a tree to ${num(spells.length)} spells and ${num(perksOf('archer').length - spells.length)} passives `
          + `in ${num(CLASS_TIER_AT.length)} class tiers on class level, as Sworn Blade, Berserker and Pikeman. Removed: its tree and `
          + 'bought nodes. Rite kept.',
        first ? `Added: ${first.name}: ${spellTerms(first)} ${first.note}` : '',
      ].filter(Boolean);
    },
  },
  {
    n: 90,
    day: '2026-10-07',
    lines: () => {
      const spells = classSpellsOf('skirmisher');
      const first = perksOf('skirmisher').map((p) => CLASS_SPELL_BY_ID.get(p.id)).find((sp) => sp !== undefined);
      return [
        `Changed: Skirmisher from a tree to ${num(spells.length)} spells and `
          + `${num(perksOf('skirmisher').length - spells.length)} passives in ${num(CLASS_TIER_AT.length)} class tiers on class level, `
          + 'as Sworn Blade, Berserker, Pikeman and Archer. Removed: its tree and bought nodes. Rite kept.',
        first ? `Added: ${first.name}: ${spellTerms(first)} ${first.note}` : '',
      ].filter(Boolean);
    },
  },
  {
    n: 91,
    day: '2026-10-07',
    lines: () => {
      const spells = classSpellsOf('chirurgeon');
      const first = perksOf('chirurgeon').map((p) => CLASS_SPELL_BY_ID.get(p.id)).find((sp) => sp !== undefined);
      return [
        `Changed: Chirurgeon from a tree to ${num(spells.length)} spells and `
          + `${num(perksOf('chirurgeon').length - spells.length)} passives in ${num(CLASS_TIER_AT.length)} class tiers on class level, `
          + 'as Sworn Blade, Berserker, Pikeman, Archer and Skirmisher. Removed: its tree and bought nodes. '
          + 'Rite kept.',
        first ? `Added: ${first.name}: ${spellTerms(first)} ${first.note}` : '',
        'Added: a heal trains Chirurgeon only while its target has something hunting them.',
      ].filter(Boolean);
    },
  },
  {
    n: 92,
    day: '2026-10-07',
    lines: () => {
      const spells = classSpellsOf('beastmaster');
      const first = perksOf('beastmaster').map((p) => CLASS_SPELL_BY_ID.get(p.id)).find((sp) => sp !== undefined);
      return [
        `Changed: Beastmaster from a tree to ${num(spells.length)} spells and `
          + `${num(perksOf('beastmaster').length - spells.length)} passives in ${num(CLASS_TIER_AT.length)} class tiers on class `
          + 'level, as Sworn Blade, Berserker, Pikeman, Archer, Skirmisher and Chirurgeon. Removed: its tree '
          + 'and bought nodes. Rite kept.',
        first ? `Added: ${first.name}: ${spellTerms(first)} ${first.note}` : '',
        'Added: each blow your companion lands trains Beastmaster class level, as your own blows do.',
      ].filter(Boolean);
    },
  },
  {
    n: 93,
    day: '2026-10-07',
    lines: () => {
      const spells = classSpellsOf('kindler');
      const first = perksOf('kindler').map((p) => CLASS_SPELL_BY_ID.get(p.id)).find((sp) => sp !== undefined);
      const before = CLASSES.filter((c) => c.kind === 'combat' && c.id !== 'kindler' && PERK_CLASSES.has(c.id)).map((c) => `the ${c.name}’s`);
      return [
        `Changed: Kindler from a tree to ${num(spells.length)} spells and `
          + `${num(perksOf('kindler').length - spells.length)} passives in ${num(CLASS_TIER_AT.length)} class tiers on class `
          + `level, as ${listed(before)}. Removed: its tree and bought nodes. Rite kept.`,
        first ? `Added: ${first.name}: ${spellTerms(first)} ${first.note}` : '',
        'Added: Kindler spells cast from the best garnet or ruby focus in your pack, no wear; each cast trains kindling, '
          + 'as Ember does.',
      ].filter(Boolean);
    },
  },
  {
    n: 94,
    day: '2026-10-07',
    lines: () => {
      const spells = classSpellsOf('binder');
      const first = perksOf('binder').map((p) => CLASS_SPELL_BY_ID.get(p.id)).find((sp) => sp !== undefined);
      const before = CLASSES.filter((c) => c.kind === 'combat' && c.id !== 'binder' && PERK_CLASSES.has(c.id)).map((c) => `the ${c.name}’s`);
      return [
        `Changed: Binder from a tree to ${num(spells.length)} spells and `
          + `${num(perksOf('binder').length - spells.length)} passives in ${num(CLASS_TIER_AT.length)} class tiers on class `
          + `level, as ${listed(before)}. Removed: its tree and bought nodes. Rite kept.`,
        first ? `Added: ${first.name}: ${spellTerms(first)} ${first.note}` : '',
        'Added: Binder spells cast from the best sapphire or diamond focus in your pack, no wear; each cast trains binding, '
          + 'as Snare does.',
        `Fixed: a hold from ${listed([...CLASS_SPELLS.filter((sp) => 'hold' in sp.fx), ...spellsOf('binding')].map((sp) => sp.name))} `
          + 'ended when a blow turned the held creature on its striker; now lasts its full stated duration.',
        'Changed: after a blow, shot, fire or shatter, the message gives the creature\'s true remaining health, counting every '
          + 'damage modifier.',
      ].filter(Boolean);
    },
  },
  {
    n: 95,
    day: '2026-10-07',
    lines: () => {
      const spells = classSpellsOf('warder');
      const first = perksOf('warder').map((p) => CLASS_SPELL_BY_ID.get(p.id)).find((sp) => sp !== undefined);
      const before = CLASSES.filter((c) => c.kind === 'combat' && c.id !== 'warder' && PERK_CLASSES.has(c.id)).map((c) => `the ${c.name}’s`);
      const aegis = spellDef('aegis')!;
      return [
        `Changed: Warder from a tree to ${num(spells.length)} spells and `
          + `${num(perksOf('warder').length - spells.length)} passives in ${num(CLASS_TIER_AT.length)} class tiers on class `
          + `level, as ${listed(before)}. Removed: its tree and bought nodes. Rite kept. No class or trade uses a tree now.`,
        first ? `Added: ${first.name}: ${spellTerms(first)} ${first.note}` : '',
        'Added: Warder spells cast from the best topaz or emerald focus in your pack, no wear; each cast trains warding, '
          + 'as Aegis does.',
        `Fixed: skins now in hundredths of health (Aegis laid its whole force, absorbing nearly every blow). Aegis `
          + `skin ${percent(skinOf(spellForce(aegis, FIRE_LOW, FIRE_LOW, 1)))} of full health at ${FIRE_LOW} warding with a QL ${FIRE_LOW} `
          + `focus, up to ${percent(skinOf(spellForce(aegis, FIRE_TOP, FIRE_TOP, 1)))} at ${FIRE_TOP} with QL ${FIRE_TOP}; `
          + 'existing skins reduced the same.',
      ].filter(Boolean);
    },
  },
  {
    n: 96,
    day: '2026-10-07',
    lines: () => {
      const staired = WALL_MATERIALS.filter((m) => takesAs(m, { floor: 'stairs' }));
      const plank = (hand?: 'l'): string => billWords(Object.entries(floorBill('plank', 'stairs', undefined, hand).needed), true);
      return [
        `Added: ${SINGLE_STAIRS_NAME}, in all ${num(staired.length)} stair materials: 1/2 tile `
          + `wide, left or right 1/2 as you climb, stairwell beside it. Upper storey → `
          + `Plan ${SINGLE_STAIRS_NAME}; Q and E rotate it 1/2 tile at a time.`,
        `Added: cost ${percent(SINGLE_STAIRS_SHARE)} of a solid wall's materials (wide: ${percent(STAIRS_SHARE)}): `
          + `plank ${plank('l')} vs ${plank()}. Climbs as the wide one.`,
      ];
    },
  },
  {
    n: 97,
    day: '2026-10-07',
    lines: () => [
      'Added: carts and wagons climb finished wide staircases indoors: drive on from the foot through an arch, '
        + 'double door or gate; exit at the head onto the storey above; drive on its finished floors.',
      `Added: no wheels on a ${SINGLE_STAIRS_NAME}, ladder, roof or staircase side. The team moves with the `
        + 'wagon; harness and unharness on the ground floor only.',
    ],
  },
  {
    n: 98,
    day: '2026-10-08',
    lines: () => {
      const said = (id: string): string => {
        const p = PERK_BY_ID.get(id)!;
        const cls = CLASSES.find((c) => c.id === p.class)!;
        const at = tiersAtFor(cls.kind)[p.tier - 1];
        return `${cls.name}, ${p.name}, perk tier ${p.tier} (at ${cls.kind === 'combat' ? 'class level' : 'skill'} ${at}): ${p.note}`;
      };
      return [
        'Changed: some class perks. A taken perk that moved or was removed reopens its perk tier.',
        `Added: ${said('smith_masters_mark')} Replaces Long Shift.`,
        `Added: ${said('cook_quick_kitchen')} Replaces the Cook’s Cool Pack.`,
        `Added: ${said('binder_hard_edges')} Replaces Unmoved.`,
        `Changed (moved): ${said('archer_bow_mastery')} ${said('archer_arrow_saver')}`,
        `Changed (improved): ${said('artisan_gem_eye')}`,
        'Changed (renamed, duplicate names): Mason’s Nothing Wasted to Careful Builder; Herdsman’s Any Bait '
          + 'to Any Offering; Artisan’s Gem Eye to Gem Finder. Holders keep them.',
        `Fixed: ${CLASS_SPELL_BY_ID.get('chirurgeon_healing_circle')!.name} description: ${CLASS_SPELL_BY_ID.get('chirurgeon_healing_circle')!.note}`,
      ];
    },
  },
  {
    n: 99,
    day: '2026-10-08',
    lines: () => {
      const medic = PERK_BY_ID.get('naturalist_field_medic')!;
      return [
        'Added: Dress their wounds (right-click a person beside you), for anyone: dresses their worst wound '
          + 'at your first aid, from your pack.',
        `Changed: Naturalist’s ${medic.name} and Chirurgeon’s ${PERK_BY_ID.get('chirurgeon_field_surgeon')!.name}: ${medic.note} `
          + 'Holders keep them.',
      ];
    },
  },
  {
    n: 100,
    day: '2026-10-08',
    lines: () => [
      `Added: cart and wagon speed by quality: +${percent(VEHICLE_QL_TOP)} at full quality, proportionally `
        + `below (+${percent(vehicleQlPace(QL_TOP / 2) - 1)} at 1/2 quality), any team, beyond the team's top speed.`,
    ],
  },
  {
    n: 101,
    day: '2026-10-08',
    lines: () => {
      const island = (key: string) => REGIONS.find((R) => R.key === key)!;
      const rock = (yields: string): string => (ROCK_VARIANTS.find((r) => r.yields === yields)?.name ?? yields).replace(/ (vein|seam)$/, '').toLowerCase();
      const tree = (s: number): string => TREE_DEFS[s].name.toLowerCase();
      const skerry = island('WestSkerry');
      const east = island('EastIsle');
      const tundra = island('NortheastTundra');
      return [
        `Changed: ${listed(skerry.ores.map(rock))} only on ${skerry.name}.`,
        `Changed: ${listed(east.trees.filter((s) => TREE_DEFS[s].fruit).map(tree))} grow on ${east.name}.`,
        `Changed: ${tundra.name} is bare plain rock. Its ${rock(tundra.stone)} and ${listed((tundra.mountain ?? []).map(rock))} seams `
          + 'only under its mountain, above the alpine line; no other metal or seam in its ground.',
        'Changed: islands founded before today: rock under those regions and untouched trees converted to match.',
      ];
    },
  },
  {
    n: 102,
    day: '2026-10-08',
    lines: () => [
      // As it was then: trees grow and seed there again since 14 November (What's new 614).
      'Changed: no trees grow or seed by themselves on the Northeast Tundra.',
      // As it was then: monsters come only from lairs since (\`lairs.ts\`), and the numbers it named are gone with the free spawn.
      'Changed: every wild creature that fights back on the Northeast Tundra is a monster, never a wildermon, at ×3 the rest of the chart\'s count of each: '
        + '18 goblins, 9 orcs, 6 ogres and 3 dragons.',
    ],
  },
  {
    n: 103,
    day: '2026-10-08',
    lines: () => [
      // As it was then; coins are no longer struck (n 646).
      'Changed: new coins struck from gold only. Silver coins still circulate and come back as change.',
      `Changed: a failed coin strike loses its lump. Past the smith's check, gold purity decides: takes the die always at QL ${QL_TOP}, `
        + `${percent(COIN_PURITY_FLOOR_WAS)} at the bottom of the scale, linear between.`,
      `Changed: gold only from under the mountain of the ${REGIONS.filter((R) => R.mountain?.includes('gold_ore')).map((R) => R.name.replace(/^The /, '')).join(' and ')}. `
        + 'Removed: gold from panning, hoards and chests. Gold seams elsewhere are now iron.',
      `Added: foraging finds a gold coin 1 action in ${num(COIN_FIND_ONE_IN)}, up to ${num(COIN_FINDS_A_DAY)} a day per person. `
        + 'Settlement foraging workers never find one.',
    ],
  },
  {
    n: 104,
    day: '2026-10-08',
    lines: () => [
      'Changed: trees and bushes drawn from a cached picture at exact screen size, leaning as grown; wind sway in whole pixels.',
      `Changed: sea swell painted ${num(SWELL_RATE)} times a second, moved with the view between, not every frame.`,
      'Changed: close-up people and wildermon redrawn as often as distant ones (was twice as often).',
      `Added: Settings, Show drawing times: ms per frame under the frame rate for the ground, ${listed(Object.keys(LAYERS))}; `
        + `Measure each layer: omits each for ${num(TRIAL_SECONDS)} second in turn and records the frame rate without it.`,
    ],
  },
  {
    n: 105,
    day: '2026-10-08',
    lines: () => [
      `Changed: a person walking steadily one way is drawn from ${num(WALK_FRAMES)} cached frames a stride; `
        + 'turning, starting, stopping or wearing a shining item: drawn as before.',
      'Fixed: path walking paused a frame at every tile (body eased to standing each step).',
      'Changed: only the sea part of the screen takes the swell each frame.',
    ],
  },
  {
    n: 106,
    day: '2026-10-08',
    lines: () => [
      'Changed: woman build: fuller chest visible side and three-quarter, narrower waist, wider hips; '
        + 'finer, higher-arched brows, lash lines, fuller lips. Neither build: 1/2 the body difference, none of the face\'s.',
      // (the odds as they were: beards went with the sculpted bodies)
      'Changed: Roll me one beard odds: man 60%, neither 20%, '
        + 'woman never. Any build can still choose any beard.',
    ],
  },
  {
    n: 107,
    day: '2026-10-08',
    lines: () => [
      'Changed: legs 1 tube hip to ankle bending at the knee; arms 1 tube shoulder to wrist bending at the elbow; no separate knee or elbow caps.',
      'Changed: walk and run keyed per step: planted foot stays put, knee driven forward, turns led by the head.',
      'Changed: an arm holding a blade, spear or shield swings less and keeps it off the leg.',
      `Changed: standing shifts weight foot to foot; wave and hop redone; hop lasts ${EMOTE_BY_ID.get('hop')!.seconds} s.`,
      'Changed: swimming is a breaststroke, body cut at the waterline, rings behind; drivers sit on the cart, wagon or boat seat holding reins or oars.',
    ],
  },
  {
    n: 108,
    day: '2026-10-08',
    lines: () => [
      `Added: visuals for all ${SPELL_VISUALS.size} class, faith and arcane spells, drawn on island acceptance: `
        + 'cast animation, travel to target, impact, and duration. '
        + 'Visible to others. Refused spells draw nothing.',
    ],
  },
  {
    n: 109,
    day: '2026-10-09',
    lines: () => [
      `Changed: walk speed on open ground from 2.4 to ${Number(BASE_SPEED.toFixed(2))} tiles/s, matching the drawn stride (planted feet stay put). Roads, wading, swimming, slopes, wounds, load, `
        + 'drawing a bow and Hit and Run keep the same % of this pace.',
      `Changed: jogging and running lengthen strides as well as quicken them, up to ${mult(strideAt(1) / strideAt(0))} `
        + 'walking stride length at a flat run; feet stay planted. Mounts, carts, wagons, boats, wildermon and monsters unchanged.',
    ],
  },
  {
    n: 110,
    day: '2026-10-10',
    lines: () => [
      `Added: mote swirls: at each ${RESET} the day's swirls go and ${num(SWIRLS_A_DAY)} new ones appear anywhere, `
        + 'land or water, never on a tree or inside a building.',
      `Added: swirl element: water on water; on land dark ${percent(SWIRL_DARK)}, light ${percent(SWIRL_LIGHT)}, else `
        + `the island's element: ${listed(REGIONS.map((R) => `${ISLAND_ELEMENT[R.key]} on ${R.name.replace(/^The /, 'the ')}`))}.`,
      `Added: Elementalism skill. Collect motes on a swirl: ${num(MOTES_LEAST)} mote of its element below Elementalism ${MOTES_STEP}, `
        + `+1 per ${MOTES_STEP} points, ${num(MOTES_MOST)} from ${MOTES_MOST_AT}; the swirl is removed for everyone. `
        + 'Only collecting trains Elementalism.',
    ],
  },
  {
    n: 111,
    day: '2026-10-10',
    lines: () => {
      const from = (p: string): string => listed(DYESTUFFS.filter((d) => d.primary === p).map((d) => itemDef(d.from).name.toLowerCase()));
      const gone = [...new Set(LEGACY_DYES.filter((d) => !DYESTUFFS.some((x) => x.from === d.from)).map((d) => itemDef(d.from).name.toLowerCase()))];
      const purple = mixDye(pureDye('red', DYE_QL_PURE), 1, pureDye('blue', DYE_QL_PURE), 1);
      // What this entry announced, which 117 changed: the litres a boil made and a dyeing took that day.
      const was = WAS_DYE;
      return [
        `Changed: dye is a liquid in a bucket or barrel, boiled in 3 primaries: ${listed(PRIMARIES.map((p) => `${p} from ${from(p)}`))}. `
          + `A boil turns a bucket of lye into ${num(was.boil)} L of dye at the alchemy QL `
          + `(was ${num(LEGACY_POTS)} pots of 1 of ${num(LEGACY_DYES.length)} colours). Removed: dye from ${listed(gone)}; their other uses unchanged.`,
        'Added: mixing by pouring: dye into a barrel of dye mixes, primary % and QL averaged by litres. '
          + 'Dye mixes only with dye. A bucket fills from a dye barrel (less than full if that is all there is); '
          + 'a part-full dye bucket tops up from one, mixing.',
        `Added: dye QL is brightness: black at QL ${DYE_QL_BLACK}, the pure mix at ${DYE_QL_PURE}, white at ${DYE_QL_WHITE}, linear between. `
          + `Red at QL ${DYE_QL_PURE}: ${dyeHex(pureDye('red', DYE_QL_PURE))}; red and blue 1:1: ${colourWord(dyeHex(purple))}, ${dyeHex(purple)}.`,
        `Added: litres per dyeing: ${was.garment} garment, cloth, bag, saddle or bridle; ${was.banner} banner or flag; `
          + `${was.sail} sailing boat; ${was.ship} caravel; ${was.wall} wall side or floor tile. `
          + 'Takes the exact colour, named by the nearest plain colour word. Examine: hex on a dyed item; hex, QL, litres and mix on a dye bucket or barrel.',
        `Changed: dyed items keep their colour. Each old pot is now ${LEGACY_POT_LITRES} L in a dye bucket (up to ${BUCKET_LITRES}), `
          + `of the nearest mix and QL: ${LEGACY_DYES.map((d) => {
            const l = legacyLiquid(d.id) ?? pureDye('red', DYE_QL_PURE);
            return `${d.name.toLowerCase()} ${sharesSaid(l)} at QL ${l.ql}, ${dyeHex(l)}`;
          }).join('; ')}.`,
      ];
    },
  },
  {
    n: 112,
    day: '2026-10-10',
    lines: () => [
      `Changed: knack checks for ${listed(KNACK_BY_LEARNING.map((k) => SKILL_BY_ID.get(k)?.name.toLowerCase() ?? k))} (raised in small steps while moving) from a whole action's chance (1 in ${num(KNACK_ODDS)}) `
        + `to the % of an action each step teaches: `
        + `a second in deep water ${percent(SWIM_LEARN / KNACK_GO)}, a tile driven ${percent(DRIVING_LEARN / KNACK_GO)}, a tile sailed ${percent(SAILING_LEARN / KNACK_GO)}, `
        + `a steep step climbed ${percent((CLIMB_LEARN + CLIMB_LEARN_FROM * CLIMB_LEARN_STEEP) / KNACK_GO)} to ${percent((CLIMB_LEARN + CLIMB_LEARN_STEEP) / KNACK_GO)}.`,
      `Changed: 1 knack per ${Math.round(KNACK_ODDS * KNACK_GO / SWIM_LEARN).toLocaleString('en')} s of swimming (was 1 in ${num(KNACK_ODDS)}); `
        + `1 per ${Math.round(KNACK_ODDS * KNACK_GO / DRIVING_LEARN).toLocaleString('en')} tiles driven or sailed. Other skills unchanged. Earned knacks kept.`,
    ],
  },
  {
    n: 113,
    day: '2026-10-10',
    lines: () => [
      `Added: repeat key (${defaultKey('repeat')}): repeats the last action: same action, same target, same count. `
        + 'Queued like any action: lines up behind the current one, walks to its target, refused for the same reasons.',
      'Added: if the last action\'s stack is gone, another of the same kind in your pack is used. Names or confirmations are asked again. '
        + 'Rebind in Settings, Keys.',
    ],
  },
  {
    n: 114,
    day: '2026-10-10',
    lines: () => {
      // What this entry was about, which later entries moved past: Knowledge alone, with Love and Power still on their steps (115).
      const moved = [PATHS.knowledge];
      return [
        `Changed: meditation path chosen at ${CHOOSE_AT} meditation, where its first path tier opens. Existing choices kept regardless of meditation.`,
        `Added: Calm: each sitting banks ${SIT_CALM} Calm × the spot multiplier. Max Calm follows favour's curve on meditation, `
          + `${listed(PATH_TIER_AT.filter((_, i) => i % 2 === 0).map((m) => `${Math.floor(calmCap(m))} Calm at ${m}`))}; no regeneration.`,
        `Added: sitting within ${num(SIT_WORTH.swirlReach)} tiles of a mote swirl +${percent(SIT_WORTH.swirl - 1)}; within ${num(SIT_WORTH.staleReach)} tiles `
          + `of anywhere you sat since the last ${RESET}: ${percent(SIT_WORTH.stale)}. A blow landing on you ends the sitting with nothing gained.`,
        `Changed: ${listed(moved.map((p) => p.name))} onto path tiers: ${num(PICKS_PER_TIER)} picks at each of ${listed(PATH_TIER_AT.map(String))} meditation, `
          + `a technique and ${num(PICKS_PER_TIER - 1)} disciplines, take 1 (Faith window, Path tab). `
          + `Techniques go in the path slot and cost Calm: ${listed(TECHNIQUES.filter((k) => moved.some((p) => p.id === k.path)).map((k) => `${k.name} ${k.cost} Calm`))}. `
          + `Removed: old steps, incl. Sense the Rock and Recall the Way. Attentive (now ${percent(picksOf('knowledge', 1).find((k) => k.name === 'Attentive')?.fx.learn ?? 0)}), `
          + 'Reader and Keen Sight are disciplines. Love and Power keep their steps and abilities for now.',
      ];
    },
  },
  {
    n: 115,
    day: '2026-10-10',
    lines: () => {
      const fx = (id: string, key: string): number => PATH_PICK_BY_ID.get(id)?.fx[key] ?? 0;
      const tiers = (path: 'love' | 'power'): string => PATH_TIER_AT.map((at, i) => `${at}: ${listedOr(picksOf(path, i + 1).map((k) => k.name))}`).join('; ');
      return [
        `Changed: Love and Power onto path tiers, as Knowledge: ${num(PICKS_PER_TIER)} picks per path tier, take 1 (Faith window, Path tab). `
          + 'Walkers keep their path and pick at each path tier reached; old steps stop.',
        `Added: Love: ${tiers('love')}.`,
        `Added: Power: ${tiers('power')}.`,
        `Changed: Abundance +${percent(fx('love_abundance', 'harvest') - 1)}, on fruit as well as crops. Green Thumb, Gentle Hand, Strong Back unchanged. `
          + `Fixed: Ironhide's +${percent(fx('power_ironhide', 'hide') - 1)} now counted on the island.`,
        'Removed: Fury, Hard Hands, Mend the Flesh (damage belongs to fighting classes, healing to the Blessing).',
        `Changed: every technique costs Calm: ${listed(TECHNIQUES.filter((k) => k.path !== 'knowledge').map((k) => `${k.name} ${k.cost} Calm`))}.`,
      ];
    },
  },
  {
    n: 116,
    day: '2026-10-10',
    lines: () => {
      const bill = recipeBill('make_telestone');
      return [
        `Added: ${num(RUNESTONES.length)} Runestones on the Crescent's inner bay shore, ${num(STONE_SPAN)} by ${num(STONE_SPAN)} tiles, on the map: `
          + `${listed(RUNESTONES.map((s) => `${s.name} (${s.x}, ${s.y})`))}. Impassable; no digging, building, planting or setting down on their tiles. `
          + 'Removed: whatever stood there; people there moved beside the stone.',
        `Added: sitting within ${num(SIT_WORTH.stoneReach)} tiles of a Runestone: meditation and Calm ${mult(SIT_WORTH.stone)}, `
          + 'multiplying other spot bonuses.',
        `Added: Telestone (${skillOf('make_telestone')}: ${bill}). Travel to a Runestone: to any Runestone within reach, `
          + `${TELE_NEAR} tiles at QL ${TELE_QL_LOW} to ${TELE_FAR} at QL ${TELE_QL_HIGH}.`,
        `Added: cooldown after travel ${dur(TELE_SLOW)} at QL ${TELE_QL_LOW} down to ${dur(TELE_FAST)} at QL ${TELE_QL_HIGH}, `
          + 'by the Telestone used. Cooldown is yours, not the stone\'s; the Telestone is not consumed.',
      ];
    },
  },
  {
    n: 117,
    day: '2026-10-10',
    lines: () => {
      const was = WAS_DYE;
      const kg = kgSaid(dyeGrams(BOIL_LITRES, DYE_LITRES_PER_KG));
      const double = PERK_BY_ID.get('naturalist_double_boil');
      const thrifty = PERK_BY_ID.get('naturalist_thrifty_dyer');
      const perKg = double?.fx['litres:dye'] ?? DYE_LITRES_PER_KG;
      const thrift = thrifty ? Object.values(thrifty.fx)[0] : 1;
      const size = (k: keyof typeof DYE_LITRES): string => `${DYE_LITRES[k]} (was ${was[k]})`;
      return [
        `Changed: dye boil by weight: ${kgSaid(dyeGrams(1, DYE_LITRES_PER_KG))} kg dyestuff per litre of lye; litres of dye out = litres of lye in: `
          + `${num(BOIL_LITRES)} L from ${kg} kg (was ${num(was.boil)} L from a count of 8 or 10). `
          + `Per dyestuff: ${listed(DYESTUFFS.map((d) => `${countOf(d.from, boilCountPlain(d.from), true)} (${kgSaid(gramsOf(d.from))} kg each)`))}: `
          + 'fewest whole items that weigh enough; the boil reports what it used. Short: reports kg needed and kg held.',
        `Changed: ${double?.name ?? 'Double Boil'} (Naturalist): ${num(perKg)} L of dye per kg, so `
          + `${kgSaid(dyeGrams(BOIL_LITRES, perKg))} kg for ${num(BOIL_LITRES)} L (was ${num(BUCKET_LITRES)} L where a boil gave ${num(was.boil)}). `
          + `${thrifty?.name ?? 'Thrifty Dyer'}: ${percent(thrift)} of the weight: ${kgSaid(dyeGrams(BOIL_LITRES, DYE_LITRES_PER_KG, thrift))} kg, `
          + `${kgSaid(dyeGrams(BOIL_LITRES, perKg, thrift))} kg with both. Alchemy baubles add nothing to a boil (bucket already full).`,
        `Changed: litres per dyeing, a kilo each: ${size('garment')} garment, cloth, bag, saddle or bridle; ${size('banner')} banner or flag; `
          + `${size('sail')} sailing boat; ${size('ship')} caravel; ${size('wall')} wall side or floor tile.`,
        `Changed: dyeing draws from 1 dye bucket in your pack or 1 dye barrel within ${CRAFT_REACH} tiles (yours or on your settlement), never several. `
          + 'Several with enough: choose from a list (colour, hex, QL, litres); exactly 1: used. '
          + 'Repeat key asks again. None with enough: reports litres needed and the most any one holds.',
      ];
    },
  },
  {
    n: 118,
    day: '2026-10-10',
    lines: () => [
      `Added: Enchanting skill. Changed: papyrus pressed only at a paper press (${recipeBill('make_paper_press')}, ${skillOf('make_paper_press')}).`,
      `Added: scrolls (crafting window, ${skillOf(`make_${ENCHANTMENT_LIST[0].scroll}`)}): ${listed(ENCHANTMENT_LIST.slice(0, 3).map((e) => `${e.name} from ${recipeBill(`make_${e.scroll}`)}`))}. `
        + `QL capped at the papyrus QL. Failure: motes lost, papyrus takes ${SCROLL_HARM} damage.`,
      `Added: Enchant (on a scroll) into a melee weapon in your pack: success chance = average of enchanting and scroll QL as a percent, `
        + `${percent(ENCHANT_LEAST)} to ${percent(ENCHANT_MOST)}; quality set at random around that average, capped at scroll and weapon QL. `
        + `Failure: weapon takes ${ENCHANT_HARM} damage, ${percent(ENCHANT_BREAK)} chance it breaks. Scroll consumed either way; 1 enchantment per weapon.`,
      ...ENCHANTMENT_LIST.slice(0, 3).map((e) => `Added: ${e.name}: a landed ordinary melee swing ${EFFECT_HEAD[e.effect]} ${percent(enchantHitChance(e, NEWS_QL_TOP))} of the time at QL ${NEWS_QL_TOP}, `
        + `proportionally less below. ${EFFECT_TAIL[e.effect]}`),
      `Added: stun: ${STUN_SECS} s with no moving or striking; cancels a heavy blow being drawn. A new stun restarts the timer, no stacking; `
        + `target panel shows "stunned". Enchanted weapons are named with it, e.g. Sword (${ENCHANTMENT_LIST[0].name}); Examine gives its quality and proc chance.`,
    ],
  },
  {
    n: 119,
    day: '2026-10-11',
    lines: () => [
      `Removed: the ${CLASS_AT} skill requirement for fighting classes (${listed(CLASSES.filter((c) => c.kind === 'combat').map((c) => c.name))}); `
        + `available from the start. Craft trades still open at ${CLASS_AT} in any covered skill.`,
    ],
  },
  {
    n: 120,
    day: '2026-10-11',
    lines: () => [
      `Added: ${num(ENCHANTMENT_LIST.slice(3, 9).length)} more melee weapon enchantments (crafting window): `
        + `${listed(ENCHANTMENT_LIST.slice(3, 9).map((e) => `${e.name} from ${recipeBill(`make_${e.scroll}`)}`))}.`,
      ...ENCHANTMENT_LIST.slice(3, 9).map((e) => `Added: ${e.name}: at QL ${NEWS_QL_TOP}, ${enchantLineAt(e, NEWS_QL_TOP)} Proportionally less below.`),
      `Changed: a scroll used on the wrong item kind is refused naming the right one: "${wrongKind(ENCHANTMENT_LIST[4])}"`,
    ],
  },
  {
    n: 121,
    day: '2026-10-11',
    lines: () => [
      `Added: ${num(ENCHANTMENT_LIST.slice(9, 12).length)} bow enchantments: ${listed(ENCHANTMENT_LIST.slice(9, 12).map((e) => `${e.name} from ${recipeBill(`make_${e.scroll}`)}`))}.`,
      ...ENCHANTMENT_LIST.slice(9, 12).map((e) => `Added: ${e.name}: at QL ${NEWS_QL_TOP}, ${enchantLineAt(e, NEWS_QL_TOP)} Proportionally less below.`),
      'Added: target panel shows "slowed", as for "stunned".',
    ],
  },
  {
    n: 122,
    day: '2026-10-11',
    lines: () => [
      `Added: ${num(ENCHANTMENT_LIST.slice(12, 18).length)} enchantments for worn and held gear: ${listed(ENCHANTMENT_LIST.slice(12, 18).map((e) => `${e.name} from ${recipeBill(`make_${e.scroll}`)}, on ${ON_WORDS[e.on]}`))}.`,
      ...ENCHANTMENT_LIST.slice(12, 18).map((e) => `Added: ${e.name}: at QL ${NEWS_QL_TOP}, ${enchantLineAt(e, NEWS_QL_TOP)} Proportionally less below.`),
    ],
  },
  {
    n: 123,
    day: '2026-10-11',
    lines: () => [
      `Added: ${num(ENCHANTMENT_LIST.slice(18, 22).length)} tool enchantments: ${listed(ENCHANTMENT_LIST.slice(18, 22).map((e) => `${e.name} from ${recipeBill(`make_${e.scroll}`)}, on ${ON_WORDS[e.on]}`))}.`,
      ...ENCHANTMENT_LIST.slice(18, 22).map((e) => `Added: ${e.name}: at QL ${NEWS_QL_TOP}, ${enchantLineAt(e, NEWS_QL_TOP)} Proportionally less below.`),
      'Changed: carrying several of a tool, the action uses the best one for the work, and its enchantment counts.',
    ],
  },
  {
    n: 124,
    day: '2026-10-11',
    lines: () => {
      const e = ENCHANTMENTS.lanterns_grace;
      return [
        `Added: ${e.name} from ${recipeBill(`make_${e.scroll}`)}, on ${ON_WORDS[e.on]}: at QL ${NEWS_QL_TOP}, ${enchantLineAt(e, NEWS_QL_TOP)} Proportionally less below.`,
        `Fixed: island torches burned at burn speed ${mult(WORLD_PACE)}; now ${dur(torchBurn(1))} to ${dur(torchBurn(100))} by winding quality.`,
      ];
    },
  },  {
    n: 125,
    day: '2026-10-11',
    lines: () => {
      const jewel = ENCHANTMENT_LIST.filter((e) => e.on === 'ring' || e.on === 'amulet');
      return [
        `Added: ${num(jewel.length)} jewel-slot enchantments (1 worn at a time): ${listed(jewel.map((e) => `${e.name} from ${recipeBill(`make_${e.scroll}`)}, on ${ON_WORDS[e.on]}`))}.`,
        ...jewel.map((e) => `Added: ${e.name}: at QL ${NEWS_QL_TOP}, ${enchantLineAt(e, NEWS_QL_TOP)} Proportionally less below.`),
      ];
    },
  },  {
    n: 126,
    day: '2026-10-11',
    lines: () => {
      const three = ['packmule', 'seals_coat', 'hawks_eye'].map((id) => ENCHANTMENTS[id]);
      return [
        `Added: ${listed(three.map((e) => `${e.name} from ${recipeBill(`make_${e.scroll}`)}, on ${ON_WORDS[e.on]}`))}.`,
        ...three.map((e) => `Added: ${e.name}: at QL ${NEWS_QL_TOP}, ${enchantLineAt(e, NEWS_QL_TOP)} Proportionally less below.`),
      ];
    },
  },  {
    n: 127,
    day: '2026-10-11',
    lines: () => {
      const two = ['ember_heart', 'masterwork'].map((id) => ENCHANTMENTS[id]);
      return [
        `Added: enchanting set-down items: Enchant on the scroll, within ${PLACED_REACH} tiles. `
          + `Failure: ${ENCHANT_HARM} damage, never breaks. Enchantment kept through pick up and set down.`,
        `Added: ${listed(two.map((e) => `${e.name} from ${recipeBill(`make_${e.scroll}`)}, on ${ON_WORDS[e.on]}`))}.`,
        ...two.map((e) => `Added: ${e.name}: at QL ${NEWS_QL_TOP}, ${enchantLineAt(e, NEWS_QL_TOP)} Proportionally less below.`),
      ];
    },
  },  {
    n: 128,
    day: '2026-10-11',
    lines: () => {
      const four = ['fair_wind', 'deep_hold', 'true_axle', 'bag_of_holding'].map((id) => ENCHANTMENTS[id]);
      return [
        `Added: ${num(four.length)} carrying and storage enchantments: ${listed(four.map((e) => `${e.name} from ${recipeBill(`make_${e.scroll}`)}, on ${ON_WORDS[e.on]}`))}. Crates take one where they stand.`,
        ...four.map((e) => `Added: ${e.name}: at QL ${NEWS_QL_TOP}, ${enchantLineAt(e, NEWS_QL_TOP)} Proportionally less below.`),
      ];
    },
  },  {
    n: 129,
    day: '2026-10-11',
    lines: () => {
      const three = ['snarecraft', 'netmender', 'dreamweave'].map((id) => ENCHANTMENTS[id]);
      return [
        `Added: ${num(three.length)} enchantments for traps, nets and beds: ${listed(three.map((e) => `${e.name} from ${recipeBill(`make_${e.scroll}`)}, on ${ON_WORDS[e.on]}`))}. Traps and beds take one where they stand.`,
        ...three.map((e) => `Added: ${e.name}: at QL ${NEWS_QL_TOP}, ${enchantLineAt(e, NEWS_QL_TOP)} Proportionally less below.`),
      ];
    },
  },  {
    n: 130,
    day: '2026-10-11',
    lines: () => {
      const two = ['fleetfoot', 'tamers_bridle'].map((id) => ENCHANTMENTS[id]);
      return [
        `Added: ${num(two.length)} tack enchantments: ${listed(two.map((e) => `${e.name} from ${recipeBill(`make_${e.scroll}`)}, on ${ON_WORDS[e.on]}`))}. `
          + 'They apply on the mount with the tack and return to the pack when it is removed; an enchanted saddle or bridle does not stack.',
        ...two.map((e) => `Added: ${e.name}: at QL ${NEWS_QL_TOP}, ${enchantLineAt(e, NEWS_QL_TOP)} Proportionally less below.`),
      ];
    },
  },
  {
    n: 131,
    day: '2026-10-11',
    lines: () => [
      `Added: enchanter's plinth: ${recipeBill(`make_${ENCHANTERS_PLINTH}`)}, ${skillOf(`make_${ENCHANTERS_PLINTH}`)}, trowel. `
        + `Changed: Enchant only within ${STATION_REACH} tiles of the middle of one set down; elsewhere "${ENCHANT_SAID.plinth}", `
        + 'shown on the scroll\'s Enchant entry before choosing a target, for set-down and pack items alike. Writing scrolls needs none.',
      `Added: while in use its runes brighten; night light ${PLINTH_BUSY_REACH} tiles (idle: ${PLINTH_REACH}). `
        + 'Takes moss like a statue.',
    ],
  },
  {
    n: 132,
    day: '2026-10-11',
    lines: () => [
      `Added: rune lantern post (${recipeBill('make_rune_lantern')}, ${skillOf('make_rune_lantern')}): night light for everyone `
        + `as a lantern of its QL, ${num(lanternReach(1))} tiles at QL 1 to ${num(lanternReach(100))} at QL 100; lit ground visible from full sight range. `
        + `No lantern or candle needed; burns nothing, never goes out. Moss over ${GREEN_DAYS} days, like a statue.`,
    ],
  },
  {
    n: 133,
    day: '2026-10-11',
    lines: () => {
      const def = WALL_TYPE_BY_ID.get(RUNE_GATE);
      const mat = (MATERIAL_BY_ID.get(def?.laidIn ?? '')?.name ?? '').toLowerCase();
      return [
        `Added: ${runeGateName()} for settlement entrances: Plan fence, ${def?.name}, on a ground tile edge, ${mat} only, `
          + `${billWords(Object.entries(typeBill(def?.laidIn ?? '', RUNE_GATE).total), true)}. People, carts and wildermon pass; see-through; cannot be locked.`,
        `Added: runes light while a citizen of its settlement (founder, mayor or builder) is within ${RUNE_GATE_REACH} of a tile of its opening's middle, `
          + `over ${RUNE_GATE_RISE} s; fade over ${RUNE_GATE_FADE} s when none is. Strangers and guests do not light it. `
          + `Lit after dark: pale gold light ${RUNE_GATE_GLOW_REACH} tiles round the opening. Light only, no other effect.`,
      ];
    },
  },
  {
    n: 134,
    day: '2026-10-11',
    lines: () => [
      `Added: memorial stone: crafting window, ${recipeBill(`make_${MEMORIAL}`)}, ${skillOf(`make_${MEMORIAL}`)}; set down like furniture.`,
      `Added: engrave with a ${itemDef(ENGRAVE_TOOL).name.toLowerCase()}: 1 line, up to ${ENGRAVE_MAX} characters, filtered as chat. `
        + 'Re-engravable by whoever set it down or anyone of its settlement; nobody else, nobody muted. '
        + 'Examine shows it in quotes. Keeps its line when moved. No decay.',
    ],
  },
  {
    n: 135,
    day: '2026-10-11',
    lines: () => [
      'Changed: meditating drawn sitting cross-legged, eyes shut, hands on knees, slow breathing '
        + '(was the bench-work animation). Effect unchanged.',
    ],
  },
  {
    n: 136,
    day: '2026-10-11',
    lines: () => [
      `Added: Find anything: ${defaultKey('palette')} or Ctrl+K: search and open any window, recipe, setting, help page, `
        + 'window layout or key by name.',
      `Added: ${LAYOUT_NAMES.length} window layouts on ${defaultKey('layout_1')} to ${defaultKey(`layout_${LAYOUT_NAMES.length}`)}. `
        + 'Shift+key saves the current windows; the key restores. Named in Settings, Windows.',
      `Added: windows snap to the screen edge or another window within ${SNAP} px; hold Alt to place freely.`,
      'Added: ◐ on the event log, tracker and map title bars: see-through, clicks pass '
        + 'to the island. Hold Alt to click in one.',
      'Added: hovering a weapon, armour piece or shield in the pack or a store shows damage, swing, hit chance, '
        + 'deflection % or block chance, each compared with what you wear in that slot.',
      'Added: Shift+drag a stack to move part of it (asks how many).',
      'Added: pack load bar, marked where weight starts to slow you, ending at crawl.',
      'Added: Take every one of it (right-click in a store), stack by stack; pack menu: Put every one of it in the open store.',
      `Added: Crafting window: Pinned recipes (☆ on a row) and the ${RECENT} most recent at the top. A missing material `
        + 'links to recipes making it, or its help entry if none.',
      'Added: ring over each nearby fire, smelter and kiln: fuel, contents, and a dot when something is ready.',
      'Added: notices (top of screen) for a new whole skill level, a knack, a work run finished and a birth. Each '
        + 'toggleable in Settings.',
    ],
  },
  {
    n: 137,
    day: '2026-10-11',
    lines: () => [
      `Added: Market window Prices tab: everything bought from a stall or counter, or delivered to a buy order, in the last ${SALE_DAYS} days: `
        + 'count sold, lowest, highest and average unit price, a bar per day. Hovering an item in the pack or a store shows the same for its kind.',
      'Added: Ctrl-click (⌘-click on Mac) to multi-select rows in the pack or a store; Shift-click selects a range from the last pick. '
        + 'Drag any selected row to move all, or Put in the store / Take them out on the bar below.',
    ],
  },
  {
    n: 138,
    day: '2026-10-11',
    lines: () => [
      'Added: Runecut interface look: pale carved stone windows, menus, tooltips and bars, dark text, cut corners, '
        + 'window rune at the title head (lit on the front window), titles in Cormorant Unicase. '
        + 'Text Alegreya Sans, from 13 to 14 px; small labels in its small caps.',
      'Added: health, stamina, food and water bars as grooves filled red, green, amber and blue-grey. Rare, supreme and fantastic items '
        + 'get a diamond notch at the row head in rarity colour, a size larger per step, plus the name in that colour.',
      `Added: Settings, Display: Interface look: Runecut or Classic (the old dark look). Runecut light: Day, Night `
        + `(dark stone, pale text) or Island clock (Night from ${islandTime(NIGHT_STARTS)} to ${islandTime(NIGHT_ENDS)} island time).`,
      'Added: Runecut windows painted as runestone slabs: lichen, cracks, chipped edges, '
        + 'shaded side and foot; rune in a pointed niche at the title head, lit amber by day; after dark on the front window it pulses with rising motes.',
      `Added: themed window borders, ${RIM} px (${frameOddities(FRAME_RIM)}), in ${FRAMES.length} kinds: pack ${frameLabel('inventory').toLowerCase()}, `
        + `stores ${frameLabel('stores').toLowerCase()}, crafting ${frameLabel('craft').toLowerCase()}, events ${frameLabel('events').toLowerCase()}, status panel ${frameLabel('hud').toLowerCase()}, toolbar ${frameLabel('toolbar').toLowerCase()}. `
        + `Knobs, knots or seals extend up to ${FRAME_REACH} px past the edge (${frameOddities(FRAME_REACHES)}); click-through; inner space unchanged. Settings, Display, Window frames: Themed, or Stone (plain rim on all).`,
    ],
  },
  {
    n: 139,
    day: '2026-10-12',
    lines: () => [
      `Changed: windows on a ${CELL}-px cell grid (shown while moving or resizing); position and size in whole cells. `
        + 'Resize from a bottom-right grip. Removed: edge snapping within a few pixels, and Alt free placement.',
      'Changed: windows never overlap each other, the status panel or the toolbar; edges may touch. A window dropped on another moves to the nearest free space of its size; resizing stops at a neighbour.',
      `Added: a square of ${CLEAR_CELLS} cells round your character (fewer on small screens) kept clear of windows.`,
      'Changed: status panel and toolbar movable (press and drag anywhere on them); whole cells; not resizable or closable; saved in layouts.',
      `Added: Runecut shared edges: frames stop at it, 1 seam, gold caps at each end: cloth, leather or paper to the same stitched every ${STITCH_EVERY} px; `
        + `other pairs mortared with a joint every ${JOINT_EVERY}; mixed pairs pinned in brass every ${PIN_EVERY}. A new join glints and clicks.`,
      'Changed: none on phones (no grid).',
    ],
  },
  {
    n: 140,
    day: '2026-10-12',
    lines: () => [
      `Added: Runecut themed frames have small animals and lights: ${lifeWords()}.`,
      'Added: they stay on the frame, never over window contents; click-through. Settings, Display, Frame life toggles them; '
        + 'hidden on phones, with Fast graphics, or with reduced motion.',
    ],
  },
  {
    n: 141,
    day: '2026-10-12',
    lines: () => [
      'Changed: a bandage or cover goes on the worst wound it would close faster than its current dressing, on you or whoever you dress, and names the wound. '
        + 'Fixed: an infected wound was picked first and refused, blocking all dressing; now skipped, and named only when nothing else takes a dressing.',
      `Changed: dressings ranked by closing speed, slowest first: ${listed(DRESSING_RANK)}. A dressing only replaces a lower-ranked one: `
        + 'cloth no longer replaces a cover (and its herb); a cover replaces cloth. If every wound is dressed as well already, refused with a message.',
    ],
  },
  {
    n: 142,
    day: '2026-10-12',
    lines: () => [
      'Added: Social window Friends tab shows Invite beside friends and people sharing another settlement with you, not only everyone else ashore. '
        + `Living on a settlement is no bar: anyone may be a citizen of ${DEEDS_JOINED} other people's settlements.`,
      `Added: Invite reads Citizen of ${DEEDS_JOINED} (disabled) for someone already on ${DEEDS_JOINED}, and Asked for a pending invite; `
        + 'right-click menu greys it with the same reason. Move in on an invitation is disabled while you are on the maximum.',
    ],
  },
  {
    n: 143,
    day: '2026-10-12',
    lines: () => [
      'Fixed: windows could not be moved or resized flush to the right and bottom screen edges (rarely on a whole cell).',
      'Changed: each Runecut frame animal and light redrawn with its own movement: land, look about, rest, move on, varied per frame. '
        + 'Mouse, ladybird, spider, snail and snow take night lighting after dark, as their frames do.',
    ],
  },
  {
    n: 144,
    day: '2026-10-12',
    lines: () => [
      // As it was that day: the fixed ranks this describes are gone (145), so nothing here is read from them.
      'Added: ranks, in the Settlement window under Citizens. The founder may set anyone else on the member list to mayor, builder or guest; '
        + 'a mayor may move a citizen between builder and guest. Only the founder makes or unmakes mayors; nobody changes the founder\'s rank or their own.',
      'Added: mayors may build, invite, send away builders and guests, and make them builders or guests. Mayors invite from the Social window and right-click menu like the founder; '
        + 'founder or mayor of several settlements: choose which one Invite is for.',
      'Added: the founder may send anyone away; a mayor only builders and guests, not another mayor. '
        + 'Upgrading, renaming and disbanding: founder only.',
    ],
  },
  {
    n: 145,
    day: '2026-10-13',
    lines: () => [
      `Changed: settlement ranks made by the founder: up to ${num(RANK_CAP)} besides the founder, names up to ${RANK_NAME_MAX} characters, `
        + `an order in the list and any of ${num(RANK_POWERS.length)} permissions: ${listed(RANK_POWERS.map((p) => p.label))}. `
        + 'Settlement window, Ranks: add, rename, reorder, delete, and tick permissions; each permission\'s tooltip gives its exact rule.',
      `Added: every settlement, existing ones included, starts with ${listed(DEFAULT_RANKS.map((r) => r.name))}, with their old abilities: `
        + `${DEFAULT_RANKS.map((r) => `${r.name} may ${rankMay(permsOf(r.powers))}`).join('; ')}. `
        + `Newcomers join as ${NEWCOMER_RANK} until the founder sets another rank.`,
      `Added: ${POWER.send_away.label} and ${POWER.set_ranks.label} act only on citizens ranked below you; ${POWER.set_ranks.label} gives only ranks below yours. `
        + 'Upgrading and renaming can be granted to a rank; disbanding cannot (it frees the founder\'s wildermon and empties the founder\'s settlement crate). '
        + 'A held rank cannot be deleted until its holders have another.',
      `Added: rank refusals name the rank and what it lacks, worded the same everywhere: "${lacksSaid('Hearth', 'Guest', 'locks')}"`,
    ],
  },
  {
    n: 146,
    day: '2026-10-13',
    lines: () => {
      const sword = WEAPON_BY_ID.get('short_sword');
      if (!sword) return [];
      const name = itemDef(sword.id).name.toLowerCase();
      const s = (n: number): string => String(+n.toFixed(2));
      // The fighting from which the old clock (a job's, `goSeconds`) held a short sword on the job floor.
      const flat = Array.from({ length: 100 }, (_, i) => i + 1).find((f) => goSeconds(sword.swing, f) <= ACTION_FLOOR + 1e-9) ?? 100;
      return [
        `Changed: swing and draw time from action timing to the weapon's own seconds less skill: ${name} ${sword.swing} s before skill, ${s(swingSeconds(sword.swing, 1))} at fighting 1, `
          + `${s(swingSeconds(sword.swing, 30))} at fighting 30. Was: action weight at ${s(ACTION_PACE)} s per unit, minimum `
          + `${s(ACTION_FLOOR)} s: ${name} ${s(goSeconds(sword.swing, 1))} s at fighting 1, ${s(goSeconds(sword.swing, 30))} at fighting 30, `
          + `and from fighting ${flat} no quicker than a knife.`,
        `Added: minimum swing or draw ${SWING_FLOOR.toFixed(1)} s. Fighting (archery for draws) and body control reduce it by the same % as before; `
          + 'tired or wounded arms add the same. Armour, carried load and wagons (driven or not) do not affect swing time.',
        'Changed: weapon hover A swing every shows your current swing seconds, with base seconds and each modifier on the line below. '
          + 'Examine and the target panel use that time.',
      ];
    },
  },
  {
    n: 147,
    day: '2026-10-13',
    lines: () => [
      'Changed: layout and wording of every window, menu and bar (Runecut day and night, Classic, phone). Includes: '
        + 'right-click menu, toolbar list and every question box keyboard-operable (arrows, Enter, Esc); Drop, Send away, Leave, removing a map mark '
        + 'and resetting keys ask for confirmation; empty lists say what to do; no unreadable truncation on phones.',
      'Added: hover card on pack and store items: weight, damage, tool use, capacity or feed value. '
        + 'Armour, shields and weapons show plain quality, no working-quality arrow (work tools only).',
      'Changed: with no free space the size of a window, it opens at the space available and grows back when room appears, instead of overlapping a window or bar.',
    ],
  },
  {
    n: 148,
    day: '2026-10-13',
    lines: () => [
      `Added: ${armourSwingSays()}`,
      `Added: ${overburdenSwingSays()} Carry capacity ${CARRY_BASE} kg +${CARRY_PER_STRENGTH} per body strength point, plus trade perks, Power's Pack Mule and a Packmule enchantment on a pack.`,
      `Added: both apply after the ${SWING_FLOOR.toFixed(1)} s floor, island and browser alike, multiplying with tired and wounded arms. `
        + 'Weapon hover lists each under A swing every, with its %.',
    ],
  },
  {
    n: 149,
    day: '2026-10-13',
    lines: () => [
      'Added: status panel effect row: round marks left for buffs (rest, meal boost, tincture boost, favour, Calm, spells and techniques, lit light, worn enchantments, settlement baubles), '
        + 'square red marks right for harms (wounds, bleeding, venom, burns, hunger and thirst, overload, winded or tired arms, darkness). '
        + 'Time left under each; hover or tap for exact effect and source. Removed: the separate rest, meal, favour, light and Overloaded lines and the wound list.',
      'Added: progress ring at the mouse pointer for the current action, like the action bar; in a fight, once per swing or draw. Over the island only, not windows, bars or menus; not on touch screens. '
        + 'Settings, Display, Interface: Progress ring at the pointer.',
      'Added: entering a settlement\'s border shows its name near the top of the screen with your rank there or its founder; leaving shows a leaving notice. '
        + 'Settings, Display, Interface: Settlement names at the border.',
      'Added: Crafting window action queue, current action first: actions left, time at your pace, and for crafts the inputs and their source (pack, bags or a named store), '
        + 'after earlier actions take theirs. Reorder by dragging the grip or with up/down buttons; × removes; the current action is fixed.',
      'Added: hover, tab to or long-press a red tool or material in a recipe: a tree of how to make it down to gathered items, with counts needed and at hand. Click a line for that recipe.',
      'Added: Settings, Display, Interface: Colours: red–green safe or blue–yellow safe palette for every meaningful colour, windows and island. '
        + 'In every palette, better/worse, have/lack, fight odds, overload and irreversible buttons also carry a mark.',
      `Added: Runecut light options: Island clock, My computer's clock (dark from ${islandTime(LOCAL_NIGHT_STARTS)} to ${islandTime(LOCAL_NIGHT_ENDS)} local), Always day, Always night.`,
    ],
  },
  {
    n: 150,
    day: '2026-10-13',
    lines: () => [
      `Added: Mind logic from prospecting ${percent(PROSPECT_HEAD)} of an action, `
        + `taming offerings ${percent(TAME_HEAD)}, setting an enchantment scroll ${percent(ENCHANT_HEAD)}, digging a treasure hoard ${percent(HOARD_HEAD)}; ${percent(TRY_LEARN)} of that `
        + 'on a refused offering or failed scroll. Skills window and Help (What the characteristics are for) list what raises each characteristic.',
      `Added: ${armourSwingSays()}`,
      'Fixed: spells on you keep their remaining time through a reload and stay in sync each beat. Added: status panel mark for a Warder skin on you '
        + '(size as a % of your health, and caster); also for pending Thicken, Ward Link, Stoneskin and Bastion of Stone.',
      `Added: exchange items with someone within ${num(BARTER_REACH)} tiles: right-click them or Trade in the Social window. Once accepted, `
        + 'each adds pack items (part stacks allowed) and silver; both press Accept. Any change clears both Accepts; '
        + `the exchange is all or nothing. Cancelled by moving more than ${num(BARTER_REACH)} tiles apart, leaving, or ${dur(BARTER_IDLE)} without change.`,
      `Added: seasonal fruit, bushes and forage/botanize finds: ${SEASONS.map((season) => `${season}: ${listed(Object.entries(FRUITING)
        .filter(([, in_]) => in_.includes(season)).map(([id]) => itemDef(id).name.toLowerCase()))}`).join('; ')}. `
        + 'Out of season, Pick fruit and Harvest give the next bearing time; Examine and the tile window give seasons; everything else all year.',
      `Added: skep (ropemaking), set among wildflowers: 1 honey per ${SKEP_CLUMP_HOURS} h per flowering clump within ${num(SKEP_REACH)} tiles, `
        + `1 beeswax per ${num(SKEP_WAX_EVERY)} honey, up to ${SKEP_HOLDS} honey; nothing in ${SKEP_IDLE}. Take honey empties it, trains animal husbandry. Help: Bees.`,
      `Added: butter churn (carpentry): a bucket of milk into ${num(BUTTER_PATS)} pats of butter, bucket returned; butter and dough bake into pastries. `
        + `Female Gorral milkable: ${num(2)} L a milking into a part bucket, full at ${num(BUCKET_LITRES)}. Help: Milk, butter and cheese.`,
      `Added: vineyards: build a trellis; cut a grape cutting from a thorn bush with a sickle; plant at the trellis foot. Bears from ${num(VINE_BEARS)} days after planting, `
        + `${GRAPE_SEASON} only; ${num(GRAPE_WINE_GRAPES)} grapes brew a barrel of grape wine. Wine and grape wine +${WINE_AGE_RATE} QL a day in their barrel `
        + `once finished, ageing ${mult(CELLAR_AGEING)} in a cellar, up to +${WINE_AGE_CAP} QL; drinking from the barrel uses the aged QL. Help: Vineyards.`,
      `Added: Draw a map (papyrus): records tiles round you, ${num(CHART_LEAST)} each way +1 per ${CHART_QL_PER_TILE} QL. `
        + 'Study map adds that square to your map permanently; Copy map makes another, capped at the map and sheet QL. Help: Maps.',
    ],
  },
  {
    n: 151,
    day: '2026-10-13',
    lines: () => [
      'Changed: a bucket drawn from a non-water barrel takes the barrel\'s QL incl. ageing gain (aged wine sells and exchanges at aged QL). '
        + 'Pouring into an empty barrel sets its QL; into the same contents, the litre-weighted average; a brew poured into stops ageing.',
      `Added: mead ageing: +${MEAD_AGE_RATE} QL a day in its barrel, ageing ${mult(CELLAR_AGEING)} in a cellar, up to +${MEAD_AGE_CAP} QL.`,
      `Added: pressing a bucket of milk into cheese leaves it full of whey. Whey fed to your wildermon fills ${percent(WHEY_FEED)} hunger `
        + `(1 diet item: ${percent(GRAZE_FILL)}), bucket returned empty; feed button offers whey first.`,
      'Fixed: island treasure hoard digging trains digging and wears the shovel, as offline.',
      `Added: Settlement window Notices and Work tabs. Founder and ranks with Post notices post up to ${NOTICE_MAX} characters; newest ${NOTICE_KEEP} kept; `
        + `absent citizens see new ones on coming ashore; absent more than ${num(NOTICE_MAIL_DAYS)} days: each sent as a letter. `
        + `Founder and ranks with Set work list up to ${num(WORK_OPEN_MAX)} wanted works (kind, count, optional minimum QL); a citizen within ${num(DELIVER_REACH)} tiles `
        + 'of the totem presses Deliver to move matching pack items into the settlement crate; deliveries go in the settlement ledger.',
      'Added: founder or a rank with Keep the stores can make a settlement crate or storage piece a settlement store (its Storage window). Opens for the founder and ranks '
        + `with Use the stores, padlocked or not, for nobody else, key or not; every take and put logged, last ${STORE_LOG_CAP} shown in the Settlement window.`,
      `Added: bench or anvil work at QL ${SIGN_QL}+ carries your name; Sign once with up to ${SIGN_MAX} characters, shown on Examine. `
        + `Glass panels take dye at ${num(DYE_PANE_LITRES)} L a panel; windows and bay windows tinted the last fitted panel's colour, both sides.`,
      `Added: ${blockSays()}`,
      `Added: ${reachSays()}`,
    ],
  },
  {
    n: 152,
    day: '2026-10-13',
    lines: () => [
      `Changed: trellises stand against a wall's outside, full width. ${TRELLIS_RULE()}`,
      'Changed: adjacent trellises on 1 wall join into 1 lattice. Existing trellises keep their vines; where several stood in 1 row, '
        + 'the one with a vine (else the oldest) stays and the rest return to their owner\'s pack, planted vines as grape cuttings.',
      'Changed: items of 1 kind keep 1 place in every list, best first, not reordering as used; pour, smelt, melt-down and '
        + 'cast menus show each item\'s QL, and moulds their damage.',
    ],
  },
  {
    n: 153,
    day: '2026-10-14',
    lines: () => [
      `Fixed: Shear missing from the wildermon menu; now beside Milk: carving knife, fleece ${percent(SHEAR_FROM)} regrown, `
        + `${num(SHEAR_WOOL)} wool from a full fleece.`,
    ],
  },
  {
    n: 154,
    day: '2026-10-14',
    lines: () => [
      'Fixed: favour showed zero after logout or reload. Status panel and Faith window now read it '
        + 'from the island on coming ashore and every beat, with accrued favour.',
    ],
  },
  {
    n: 155,
    day: '2026-10-14',
    lines: () => [
      'Fixed: corners lowered by a mining slab breaking away, chipped back, or by dropped dirt showed their new height only after reload; now at once for everyone.',
      `Added: improvable: ${['brush', 'hammer', 'fishing_rod', 'rope_tool'].map((id) => {
        const how = improvable(id);
        return `${itemDef(id).name.toLowerCase()} (${how?.material.name}, ${(SKILL_BY_ID.get(how?.skill ?? '')?.name ?? how?.skill ?? '').toLowerCase()})`;
      }).join(', ')}. Brush QL adds to the care per grooming.`,
      'Changed: Sacrifice, melt-down and Bauble of Regret refuse items marked Keep this back with "It is kept back. Put it back in the pack first." '
        + '(the pack menu\'s wording).',
    ],
  },
  {
    n: 156,
    day: '2026-10-14',
    lines: () => [
      'Fixed: a wildermon under a vehicle could not be clicked to hitch. Added: Hitch to the traces on a cart or wagon menu with a free yoke, '
        + 'listing each of your wildermon that fits.',
    ],
  },
  {
    n: 157,
    day: '2026-10-15',
    lines: () => [
      'Changed: a hitched companion no longer counts as following you; another can be let out of its crate.',
      `Added: Hitch to the traces also lists your wildermon in ${itemDef('creature_crate').name.toLowerCase()}s in your pack or within reach; each goes straight from crate to yoke.`,
      `Changed: unhitched, one of yours follows you only if nothing else does; others go into empty ${itemDef('creature_crate').name.toLowerCase()}s in your pack; too few: they stay hitched, with the number of crates needed.`,
    ],
  },
  {
    n: 158,
    day: '2026-10-15',
    lines: () => [
      'Added: Go over the side (replaces Step ashore with no land in reach): puts you in the water beside the boat, which stays. '
        + `Dry ground within ${num(SHORE_REACH)} tiles: Step ashore as before.`,
      'Added: from the water beside a boat: climb aboard, board as passenger, or take an empty helm, as from shore.',
    ],
  },
  {
    n: 159,
    day: '2026-10-15',
    lines: () => [
      'Changed: names keep the capitals typed at account creation (Alice, not alice). Sign-in is case-insensitive (alice and Alice are 1 account); '
        + 'signing in with different capitals changes your displayed name on every island. Capitals only, not letters.',
    ],
  },
  {
    n: 160,
    day: '2026-10-16',
    lines: () => [
      'Changed: dirt dropped on a kelp tile (at your feet or a corner) turns it to dirt, as on grass, sand or reed bed; kelp removed.',
    ],
  },
  {
    n: 161,
    day: '2026-10-16',
    lines: () => [
      'Changed: action count menus offer Once and 5, 10, 25 or 50 times. Removed: Until you stop.',
    ],
  },
  {
    n: 162,
    day: '2026-10-16',
    lines: () => [
      `Changed: every mould formed with ${SKILL_BY_ID.get(MOULD_SKILL)?.name.toLowerCase()}; QL = your ${SKILL_BY_ID.get(MOULD_SKILL)?.name.toLowerCase()}, never the sand's. `
        + 'Was: sword, axe, armour, ring and pendant moulds used the cast piece\'s skill.',
      `Changed: pouring a mould and casting an anvil train ${SKILL_BY_ID.get(MOULD_SKILL)?.name.toLowerCase()}. Fixed: island pours trained nothing.`,
    ],
  },
  {
    n: 163,
    day: '2026-10-16',
    lines: () => [
      `Added: ${SPECIES.vesp.name} settlement task: ${GATHER_VERB.hive}. Set from its menu or crate; goes to the nearest hive in reach `
        + 'and works it; the hive fills with honey and beeswax meanwhile. Brings nothing to the crate; no hive in reach: reports it after an hour.',
    ],
  },
  {
    n: 164,
    day: '2026-10-16',
    lines: () => [
      'Fixed: windows restored to exact position and size after refresh or browser restart. '
        + 'Was: re-laid out on load, could be a cell off or smaller; the keeper\'s window lost its place to any window saved before it.',
    ],
  },
  {
    n: 165,
    day: '2026-10-16',
    lines: () => [
      `Changed: mote swirls per ${RESET} from 500 to ${num(SWIRLS_A_DAY)}, from the next one.`,
    ],
  },
  {
    n: 166,
    day: '2026-10-16',
    lines: () => [
      'Fixed: island flattening, bedding or taking up paving, cutting reeds and prospecting wore no tool. '
        + 'Each action now wears the best such tool in your pack by 1 use, as digging does; 2 of a tool alternate.',
    ],
  },
  {
    n: 167,
    day: '2026-10-16',
    lines: () => [
      `Added: hostile marking: every hunt-on-sight wild creature, and any creature hunting you, overlaid in red above trees and buildings in front of it, ${percent(THREAT_SHADE)} strength, ${percent(THREAT_SHADE_HUNTING)} while hunting you, `
        + 'with a red head marker that pulses while hunting you. Toggle: Settings, Mark hostile creatures.',
    ],
  },
  {
    n: 168,
    day: '2026-10-16',
    lines: () => [
      `Added: Health window (menu, or key ${keyName(BIND_BY_ID.get('win_health')?.keys[0] ?? '')}): health as a heart beating faster as it drops; `
        + 'every wound on a body figure and in a list, worst first, with damage per minute and time to close. '
        + 'Clicking a wound shows treatments, what each needs carried (dressing, bucket of lye or salve), '
        + 'how many you carry and how to make one; its button dresses, cleans or salves that wound only, or says why not. '
        + 'Below: effects against and for you, and nutrition with each kind\'s effect. Birch and linen frame.',
    ],
  },
  {
    n: 169,
    day: '2026-10-17',
    lines: () => [
      `Added: building walls, floors, frames, bridges and aqueducts takes materials from crates, carts, wagons and containers within ${CRAFT_REACH} tiles `
        + '(the containers crafting uses), after your pack and a crate on the tile. '
        + 'Toggle: Settings, Use stores within reach. Mason\'s Hod Carrier still reaches further on stone, also with it off.',
    ],
  },  {
    n: 170,
    day: '2026-10-17',
    lines: () => [
      `Added: Equipment window (menu, or key ${keyName(BIND_BY_ID.get('win_equipment')?.keys[0] ?? '')}): your figure on a turntable in worn gear, a socket for each of ${num(SLOTS.length)} slots. `
        + 'Drag onto a socket or the figure to equip, back to the pack shelf to remove; the shelf shows each item\'s change versus what is worn. '
        + 'Tabs give every fight number read off you, each from the fight rule (blow, blow taken, carry cost), '
        + 'and each skill behind them with its contribution now and at its next level. Stance selectable there. Oak and iron frame.',
    ],
  },
  {
    n: 171,
    day: '2026-10-17',
    lines: () => [
      'Fixed: island journal goals ticked from other players\' trap catches, walls and second storeys, '
        + 'or a settlement you are only a citizen of. Only your own work counts.',
      'Fixed: goals now count what they say: smelting = charging a smelter with ore (lumps never counted); '
        + 'Improve = your pass leaving it at QL 50 or 90; field = seed sown; hive = honey taken out (skeps count); '
        + 'relic = one restored; bed = one you built; cart or wagon = a full team yoked; fantastic trait = one bred; '
        + 'campfire cooking = anything Crafting cooks at one; enchanted melee weapon = a melee weapon (any enchanted item counted); '
        + 'dyed banner = one on your settlement; caravel = a sailing boat; Make dye renamed Dye something (what it counted). '
        + 'Done before today under the old rule: ticks next time you do it.',
      'Added: click a goal for how to do it, or Show every how-to above the list.',
    ],
  },
  {
    n: 172,
    day: '2026-10-18',
    lines: () => [
      `Added: Put away (Inventory): each loose stack goes into a crate, chest or cart within ${STORE_REACH} tiles already holding the same item. `
        + `Stores window shows total count of the searched item; Within ${CRAFT_REACH} tiles limits it to the containers crafting uses.`,
      'Added: Crafting: List adds a recipe to the Shopping list window, with every input down to gathered, cast or intermediate items, against your pack and containers in reach, '
        + 'each item counted once across branches. To… crafts until you hold the target count, counting what you have, and tops up after a failed action.',
      `Added: Map: double-click, or Go on a pin, to walk there in legs of up to ${TRAVEL_LEG} tiles, any distance. Fixed: island pins lost on refresh; now kept in this browser.`,
      `Added: Settings, Eating: auto-eat when Food falls under ${AUTO_EAT_AT.filter((v) => v).map((v) => `${Math.round(v * 100)}%`).join(', ')} (choose), after the current action, never from a locked stack. `
        + `Notices: a worn or held item at ${DAMAGE_WARN}% damage; food on the ground near you under ${Math.round(ROT_SOON / 60)} min from rotting; ground items show time left in their tooltip and Pick up menu.`,
      'Changed: Wildermon Needs attention shows only hungry, hurt, needing a brush, or about to give birth. Fixed: Equipment and Health keys open their windows again.',
    ],
  },
  {
    n: 173,
    day: '2026-10-18',
    lines: () => {
      const ids = ['kemma', 'sheela', 'salva', 'carra', 'tanna', 'grista', 'wicka', 'brambo', 'grazza', 'siffa'];
      return [
        `Added: ${num(ids.length)} wildermon with settlement tasks:`,
        ...ids.map((id) => `${SPECIES[id].name} (taming ${SPECIES[id].tameLevel}): ${GATHER_DO[SPECIES[id].gathers!]}.`),
      ];
    },
  },
  {
    n: 174,
    day: '2026-10-18',
    lines: () => {
      const ids = ['forga', 'potta', 'cindra', 'hoppa', 'simma', 'relka', 'bedda', 'wurla', 'sprigga', 'ambra', 'petta', 'scurra'];
      return [
        `Added: ${num(ids.length)} more wildermon with settlement tasks:`,
        ...ids.map((id) => `${kindNameOf(id)} (taming ${tamingOf(id)}): ${taskDoes(id)}.`),
        'Fixed: offline, a working plucka skipped every fruit tree round it.',
      ];
    },
  },
  {
    n: 175,
    day: '2026-10-18',
    lines: () => {
      const ids = ['rippa', 'chissa', 'mudda', 'cordra', 'flecha', 'papra', 'glossa', 'dippa'];
      return [
        `Added: ${num(ids.length)} more wildermon with settlement tasks:`,
        ...ids.map((id) => `${kindNameOf(id)} (taming ${tamingOf(id)}): ${taskDoes(id)}.`),
        'Added: they never fail a cycle; output QL at their own skill. Locked stacks untouched.',
      ];
    },
  },
  {
    n: 176,
    day: '2026-10-18',
    lines: () => {
      return [
        `Added: ${num(STYLE_NEWS.length)} wildermon with their own fighting style, as companion or settlement guard:`,
        ...STYLE_NEWS.map(([id, style]) => `${kindNameOf(id)} (taming ${tamingOf(id)}): ${STYLE_SAYS[style]}.`),
      ];
    },
  },
  {
    n: 177,
    day: '2026-10-18',
    lines: () => [
      `Added: ${num(ABLE_NEWS.length)} wildermon that use an ability instead of a blow in a fight, then rest:`,
      ...ABLE_NEWS
        .map(([id, ab]) => `${kindNameOf(id)} (taming ${tamingOf(id)}), ${abilityName(ab)}: ${abilitySays(ab)}.`),
      'Fixed: offline, a skin over you now absorbs incoming blows, as on an island.',
    ],
  },
  {
    n: 178,
    day: '2026-10-18',
    lines: () => [
      'Changed: wildermon level from 1 + 1/5 of its skill to its skill, rounded down.',
      // As it was that day: the Roxxen's, by pulling, came later (212).
      ...Object.values(SPECIES).filter((d) => d.learns && d.learns.by !== 'pull')
        .map((d) => `${d.name}: learns ${SKILL_BY_ID.get(d.learns!.skill)?.name.toLowerCase() ?? d.learns!.skill} ${LEARNS_SAYS[d.learns!.by]}.`),
    ],
  },
  {
    n: 179,
    day: '2026-10-18',
    lines: () => {
      const d = SPECIES.rabba;
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at level ${EVOLVE_AT[1]}.`,
        `Added: ${one.name}: ${stageSays(1)} than a ${d.name}; ${two.name}: ${stageSays(2)}.`,
        'Added: new models for all 3 (walk, strike, rooting, voice); evolving has a visual and a sound.',
        `Changed: old ${d.was![0]} carcasses butcher as ${d.name}.`,
        'Changed: carcasses drawn as a heap of hide and bones, not a sack.',
      ];
    },
  },
  {
    n: 180,
    day: '2026-10-18',
    lines: () => [
      `Added: skills continue past ${SKILL_TOP}, for leaderboards only: gain per action ×${percent(1 / PAST_TOP)} per point already over, so each point past ${SKILL_TOP} takes ×${PAST_TOP} the actions of the one before.`,
      `Added: every skill effect caps at ${SKILL_TOP} (output, success chance, speed unchanged). Skills window and boards show the full value.`,
    ],
  },
  {
    n: 181,
    day: '2026-10-18',
    lines: () => (['quarra', 'mola'] as const).flatMap((id) => {
      const d = SPECIES[id];
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2)}); both vs ${article(d.name)} ${d.name}. New models for all 3 (walk, strike, work, voice).`,
      ];
    }),
  },
  {
    n: 182,
    day: '2026-10-18',
    lines: () => {
      const storey = OUTSIDE_STAIR_LEVEL + 1;
      return [
        `Added: outside staircases, wide or single: on an open-ground tile sharing a side with the footprint of a building of ${num(storey)}+ storeys; climbs from the ground to storey ${storey}. Tile menu: Plan outside staircase, Plan outside ${SINGLE_STAIRS_NAME}; cost as indoors, ${percent(STAIRS_SHARE)} or ${percent(SINGLE_STAIRS_SHARE)} of a solid wall's materials; Q and E rotate.`,
        'Added: head against the building, foot on the ground. Refused in water, on a tree or bush, under a jetty or bridge, off your settlement, or on ground higher than the ground floor. Ladders still go inside the footprint.',
        `Added: enter from the ground; exit at the head onto storey ${storey} through a door, double door, arch or no wall; leave by its sides or foot back to the ground. Not part of the storey: no walls needed round it, no roof over it, no wall below carries it; nothing else planned on its tile.`,
      ];
    },
  },
  {
    n: 183,
    day: '2026-10-18',
    lines: () => [
      'Changed: marble floor look from white octagons with dark diamonds to 1 jointless polished white slab with grey veins. Cost and effect unchanged.',
    ],
  },  {
    n: 184,
    day: '2026-10-18',
    lines: () => {
      const line = (id: 'vola' | 'warda', task: boolean, moves: string): string => {
        const d = SPECIES[id];
        const [one, two] = d.stages!;
        return `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1, task)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2, task)}); both vs ${article(d.name)} ${d.name}. New models for all 3 (${moves} voice).`;
      };
      return [
        line('vola', true, 'walk, strike, botanizing,'),
        line('warda', false, 'walk, strike, idle look-about,'),
      ];
    },
  },  {
    n: 185,
    day: '2026-10-18',
    lines: () => {
      const d = SPECIES.woola;
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1, false, true)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2, false, true)}); both vs ${article(d.name)} ${d.name}. New models for all 3 (cloud fleece from full to shorn, walk, strike, graze, shake, voice).`,
        'Fixed: offline, a digger\'s clay or sand yield raised by its yield traits as well as digging, as on an island.',
      ];
    },
  },
  {
    n: 186,
    day: '2026-10-19',
    lines: () => {
      const d = SPECIES.crawler;
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2)}); both vs ${article(d.name)} ${d.name}. New models for all 3: hermit crab, sand-heaped shell to a crown of shells and coral (walk, strike, digging, voice).`,
      ];
    },
  },
  {
    n: 187,
    day: '2026-10-19',
    lines: () => {
      const d = SPECIES.seavic;
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2)}); both vs ${article(d.name)} ${d.name}. New models for all 3: leaf-backed piglet, plough-snouted hog, tusked boar (walk, strike, field work, voice).`,
      ];
    },
  },
  {
    n: 188,
    day: '2026-10-19',
    lines: () => {
      const up = 2;
      return [
        `Added: ramp bridges: ends more than ${metres(END_SLOP)} m apart: deck rises evenly, at most ${metres(RAMP_SLOPE)} m per deck tile. Ends may be on different storeys, ground and a storey, or 2 banks. Storey height ${metres(WALL_HEIGHT)} m: 1 storey up needs ${rampTiles(WALL_HEIGHT)}+ deck tiles; ground to storey ${up + 1} (${metres(up * WALL_HEIGHT)} m) needs ${rampTiles(up * WALL_HEIGHT)}+. Too steep: refused, stating the tiles needed.`,
        'Added: step on at the storey of the end you enter from, off at the storey of the end you leave onto. Each span costs as on a level bridge (1 span bill per deck tile). Cart-carrying kinds carry carts only with both ends on the ground; drawbridges stay level.',
        'Fixed: island bridges set out to a storey were carried at the ground under their ends; now at that storey\'s floor, as offline.',
      ];
    },
  },
  {
    n: 189,
    day: '2026-10-19',
    lines: () => {
      const d = SPECIES.noot;
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2)}); both vs ${article(d.name)} ${d.name}. New models for all 3: clay-caked burrower in teal-glazed armour to a great mole carrying clay pots (walk, strike, digging, voice).`,
        `Changed: butchering ${article(d.name)} ${d.name} gives up to ${d.butcher.clay} ${itemDef('clay').name.toLowerCase()} instead of feathers, by your butchering's % of the carcass, island and offline.`,
      ];
    },
  },
  {
    n: 190,
    day: '2026-10-19',
    lines: () => {
      const d = SPECIES.whispet;
      const [one, two] = d.stages!;
      const food = d.diet.map((id) => itemDef(id).name.toLowerCase());
      return [
        `Added: ${d.name}, wild only ${seasonSays(d.season!)}${d.nocturnal ? ', after dark' : ''}, by UTC calendar. Other days: none spawn and wild ones vanish, island and offline; tamed, kept or bred ones stay all year.`,
        `Added: taming ${d.tameLevel}, base ${percent(d.tameChance)} per offering; takes ${listedOr(food)} from your hand. Tamed: uses ${abilityName(d.ability!)} in a fight: ${abilitySays(d.ability!)}. Wild: fights like any other and always strikes back when struck.`,
        `Added: evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1, false)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2, false)}); both vs ${article(d.name)} ${d.name}. Level = body strength, learned keeping watch over a settlement. Butchering: up to ${num(d.butcher.gland ?? 0)} ${itemDef('gland').name.toLowerCase()}s only. Drawn as a Lume until it has its own model.`,
      ];
    },
  },
  {
    n: 191,
    day: '2026-10-19',
    lines: () => {
      const d = SPECIES.bevere;
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2)}); both vs ${article(d.name)} ${d.name}. New models for all 3: beaver kit, mantle of wood shingles and leaves, crest of split planks (walk, strike, gnawing, voice).`,
        'Fixed: offline, felled log yield raised by its yield traits as well as woodcutting, as on an island.',
      ];
    },
  },
  {
    n: 192,
    day: '2026-10-19',
    lines: () => {
      const d = SPECIES.embra;
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2)}); both vs ${article(d.name)} ${d.name}. New models for all 3: snail with a fire-lit shell, larger and hotter per stage (glide, strike, stoking, voice).`,
        `Fixed: description now states its settlement task: keeps every campfire, smelter and kiln in reach fuelled from your settlement stores when under ${HEARTH_FULL / 60} min of fuel, relighting if out.`,
        `Fixed: help listed ${SPECIES.embra.name} as silver-vulnerable. Silver damage ${mult(BANE_BONUS)} only on light-carrying kinds: ${listedOr(Object.values(SPECIES).filter((s) => s.glow).map((s) => `${article(s.name)} ${s.name}`))}.`,
      ];
    },
  },
  {
    n: 193,
    day: '2026-10-19',
    lines: () => {
      const d = SPECIES.whispet;
      const [one, two] = d.stages!;
      return [
        `Added: own models for ${d.name}, ${one.name} and ${two.name} (were Lume): round pearly ghost; sheet ghost in a purple witch hat with a jack-o'-lantern; tall tattered veil under a torn lantern-hung hat. Each with its own float, strike, ${abilityName(d.ability!)} effect (swell, ring of violet wisps), evolve mist and voice.`,
      ];
    },
  },
  {
    n: 194,
    day: '2026-10-19',
    lines: () => [
      `Fixed: island wildermon ability use looked like an ordinary blow; now drawn and heard as offline. ${num(Object.values(SPECIES).filter((d) => d.ability).length)} kinds have one, incl. the ${SPECIES.whispet.name}'s ${abilityName(SPECIES.whispet.ability!)}.`,
    ],
  },
  {
    n: 195,
    day: '2026-10-19',
    lines: () => [
      `Added: Build wall, Build floor and every row building a planned piece (stairs, roof, railing, jetty floor) open an action count, 1 material piece an action: 1, ${listed(BUILD_COUNTS.map(String))} where the piece needs more than that, or all it needs, up to ${MOST_GOES}. Stops early when finished or when nothing needed is at hand. Was: island Build fitted 1 piece.`,
    ],
  },
  {
    n: 196,
    day: '2026-10-19',
    lines: () => [
      `Changed: the occasional altar sacrifice drop (${percent(SOUL_CHANCE)}) from mote to soul, distinct from swirl motes. Same effect: Absorb into (on the soul) gives an ordinary item its rarity. Held ones converted.`,
    ],
  },
  {
    n: 197,
    day: '2026-10-19',
    lines: () => {
      const stitch = CLASS_SPELL_BY_ID.get('chirurgeon_quick_stitch')!, mass = CLASS_SPELL_BY_ID.get('chirurgeon_mass_dressing')!;
      return [
        `Fixed: island ${stitch.name} and ${mass.name} targeted your first wound, not your worst. `
          + `Now the worst: ${stitch.name} closes it by ${percent(stitch.fx.close)} of its severity; `
          + `${mass.name} stops its bleeding and closes it by ${percent(mass.fx.close)}.`,
      ];
    },
  },
  {
    n: 198,
    day: '2026-10-19',
    lines: () => {
      const lair = REGIONS.find((R) => R.lair?.includes('dragon'))!;
      const grand = TREASURE_TIERS.find((t) => t.guard === 'dragon')!;
      return [
        `Changed: dragons spawn only on ${lair.name} (1 spawned on the Crescent). ${capital(grand.name)} hoards (dragon-guarded) `
          + `buried on ${lair.name} wherever the map was found; held maps pointing elsewhere now point there.`,
        'Fixed: wildermon spawned before their kind was renamed kept the old name, so newly tamed ones were still called '
          + `${['rabba', 'bevere'].map((id) => FORMER_NAME[id]).join(' or ')}. All still named their kind's old name renamed; `
          + 'player-given names kept.',
      ];
    },
  },
  {
    n: 199,
    day: '2026-10-19',
    lines: () => {
      // Whether the runes up a token count its workers too: so long as one more may work at each level, starting from one.
      const workers = [1, 2, MAX_DEED_LEVEL].every((l) => deedWorkersAt(l) === l);
      // What each level asked for, as the settlement menu lists it.
      const asked = (level: number): string => listed((DEED_UPGRADES[level] ?? []).map((r) => r.label.toLowerCase()));
      return [
        `Changed: settlement totem look from a plain pillar to carved stone, 1 block per settlement level up to ${MAX_DEED_LEVEL}, `
          + `each with 1 lit rune: lit runes = settlement level${workers ? ' = wildermon worker slots' : ''}. `
          + `Block carvings by level requirement: fire bowl (${asked(2)}), iron bands (${asked(3)}), winged bird (${asked(4)}), `
          + `roofed crown with carved wildermon heads (${asked(5)}). `
          + 'No light: runes and fire-bowl embers glow but light nothing.',
      ];
    },
  },
  {
    n: 200,
    day: '2026-10-19',
    lines: () => [
      `Fixed: ${SPECIES.cobbe.name.toLowerCase()} idled when the nearest planned wall needed something not in your settlement stores; on an island `
        + 'it took only from crates. Now: nearest wall needing something your settlement stores hold, '
        + 'from any of your settlement stores on the settlement, bringing what that wall lacks most first (brick and mortar together). '
        + 'Changed: island errand workers take only from your own settlement stores.',
    ],
  },
  {
    n: 201,
    day: '2026-10-19',
    lines: () => {
      const lair = REGIONS.find((R) => R.lair?.includes('dragon'))!;
      return [
        'Fixed: slow frame rate and input with working wildermon: task, strike and stationary ability poses '
          + 'now drawn once and cached, as walking and standing were. Evolving and rare shine still drawn per frame.',
        `Removed: every wild dragon outside ${lair.name}, island and offline; trapped ones stay.`,
      ];
    },
  },
  {
    n: 202,
    day: '2026-10-19',
    lines: () => [
      `Fixed: wildermon kept their kind's name after evolving (a ${SPECIES.seavic.name} grown into a ${SPECIES.seavic.stages![1].name} still `
        + `named ${SPECIES.seavic.name}). One named only its kind's name, an evolution stage name, or its kind's former name is renamed for its current evolution stage `
        + 'on evolving; all existing ones updated. Player-given names kept.',
    ],
  },
  {
    n: 203,
    day: '2026-10-19',
    lines: () => [
      `Fixed: a wildermon assigned to your settlement from afar walks back before starting its task, ${num(HOME_LEG)} tiles a leg, `
        + `once more than ${num(HOME_SLACK)} tiles past its work area. Was: menders, hod carriers, stokers and other errand workers `
        + 'with nothing to do from the assignment spot stood there forever; one walking home in 1 long leg was invisible and unselectable to those nearby.',
    ],
  },
  {
    n: 204,
    day: '2026-10-19',
    lines: () => [
      'Fixed: island frozen from 16:57 UTC until this fix: clock rounds timed out while a hod carrier chose its wall '
        + '(it scanned every piece of furniture on the island once per planned wall). '
        + 'Nothing moved, wildermon could not be used, finally the island would not load. Now reads only your settlement stores, once per choice.',
    ],
  },
  {
    n: 205,
    day: '2026-10-19',
    lines: () => {
      const named = (action: string): string => itemDef(ARTIFACT_FOR[action]).name.toLowerCase();
      return [
        `Added: old pot, bone comb and old file restore into ${article(named('use_ancient_pot'))} ${named('use_ancient_pot')}, ${article(named('use_ancient_comb'))} ${named('use_ancient_comb')} `
          + `and ${article(named('use_ancient_file'))} ${named('use_ancient_file')}: used on your wildermon from its menu, consumed regardless of outcome. `
          + 'Old pots and files restored earlier stay ordinary clay pots and files; held bone combs became ancient combs.',
        `Added: ${named('use_ancient_comb')}: 1 age younger: old to just grown, grown to just born.`,
        `Added: ${named('use_ancient_file')}: 1 rarity step up, 1 time in ${FILE_RARITY_ODDS}, up to ${RARITIES[RARITIES.length - 1].name}; `
          + `blood-set figures ${listed(RARITIES.slice(1).map((r) => cardPct(r.blood)))} over ordinary at ${listed(RARITIES.slice(1).map((r) => r.name))}.`,
        `Added: ${named('use_ancient_pot')}: +1 point in a random one of ${num(BASE_STATS.length)} base stats not yet at ${POT_MOST}: `
          + `${listed(BASE_STATS.map((st) => st.name.toLowerCase()))}. Each point +${percent(POT_STEP)} of that stat over kind and blood, up to ${POT_MOST} a stat.`,
        'Added: Wildermon window card shows base stats as the rules read them, with ancient pot points: health, attack, speed in tiles/s, work as a multiplier.',
      ];
    },
  },
  {
    n: 206,
    day: '2026-10-19',
    lines: () => {
      const d = SPECIES.cobbe;
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2)}); both vs ${article(d.name)} ${d.name}. New models for all 3: brick lizard, then with a mortar hod and trowel, then a brick tower (walk, strike, bricklaying, voice).`,
      ];
    },
  },
  {
    n: 207,
    day: '2026-10-19',
    lines: () => {
      // Two units, one of them supreme, off the rule (`rarityBands`).
      const s = RARITIES.findIndex((r) => r.name === 'supreme');
      const one = RARITIES.map((_, i) => (i === 0 || i === s ? 1 : 0));
      const more = rarityBands(one)[s] - rarityBands(RARITIES.map((_, i) => (i === 0 ? 2 : 0)))[s];
      const top = RARITIES.length - 1;
      return [
        `Added: rare ingredients raise output rarity chance: the % of consumed units at each of ${listed(RARITIES.slice(1).map((r) => r.name))} `
          + `is added to the chance of that rarity (2 units, 1 supreme: +${percent(more)} supreme chance). `
          + `Checked from ${RARITIES[top].name} down; first hit wins.`,
        'Added: tools, the station and a full bucket (returned empty) not counted. At the anvil the casting a piece is beaten from, '
          + 'or a coin strike\'s 1 lump, is the whole input: a rare one makes the output at least that rare.',
        `Added: an action with rare ingredients reports their effect, e.g. "${rareInputSaid(one)}"`,
      ];
    },
  },
  {
    n: 208,
    day: '2026-10-19',
    lines: () => {
      const shelf = furnitureDef('crate_shelf');
      const brick = itemDef('stone_brick').name;
      return [
        `Added: drop a stack from the inventory onto a ${shelf.name.toLowerCase()}: fills its crates in spot order (${num(shelf.crates ?? 0)} spots), `
          + 'each taking what it has room for, until the stack is gone or all are full. Remainder stays in your pack.',
        'Added: crates closed to you (others\', padlocked, or a settlement store your rank cannot use) are skipped. '
          + 'Same rules as putting into each crate in turn, at once.',
        `Added: 1 summary line, e.g. "${rackPutLine(12, 20, brick, 2, '', shelf.name)}"`,
      ];
    },
  },
  {
    n: 209,
    day: '2026-10-19',
    lines: () => [`Changed: brush bill from a plank and wool to ${recipeBill('make_brush')}.`],
  },
  {
    n: 210,
    day: '2026-10-19',
    lines: () => ['Fixed: island settlement worker slots counted neighbours\' working wildermon within sight, refusing yours with room left. Counts only yours.'],
  },
  {
    n: 211,
    day: '2026-10-19',
    lines: () => [
      `Changed: wild creatures despawn between ${dur(WILD_STAY)} and ${dur(2 * WILD_STAY)} old, at the next restock of their area, `
        + `replaced by new random picks from all ${WILD_SPECIES.length} kinds at their weights. Was: areas only refilled for kills, `
        + 'so kinds added later rarely spawned.',
      'Changed: every wild creature not being fought, tamed, marked or kept was removed; areas restock '
        + 'as people enter them, starting where you stand.',
      'Added: tamed or kept, fighting, just struck, trapped, ridden, hitched, tied to a post, stunned, marked, being offered food '
        + 'or acted on: stays until that ends. Monsters keep their own rules.',
    ],
  },
  {
    n: 212,
    day: '2026-10-19',
    lines: () => [
      `Changed: ${SPECIES.roxxen.name} level from climbing to driving; learns driving ${LEARNS_SAYS.pull}, nothing while still or unhitched.`,
      `Changed: hitched, its driving counts where other wildermon's climbing does (team pace, steepest step the wheels take). Existing ${SPECIES.roxxen.name} keep their level: climbing converted to driving.`,
    ],
  },
  {
    n: 213,
    day: '2026-10-19',
    lines: () => {
      const d = SPECIES.roxxen;
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1, false)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2, false)}); both vs ${article(d.name)} ${d.name}. Hitched: still +${percent(d.pull!)} team pace.`,
        'Added: new models for all 3: cream calf in a leaf mane and plain harness; then ram horns, padded collar and bell; then poles, yoke and banners (walk, trot, strike, haul, voice).',
      ];
    },
  },
  {
    n: 214,
    day: '2026-10-20',
    lines: () => [
      `Changed: a working ${SPECIES.cobbe.name} carries the hod to all planned building work in reach, not only ground-floor walls: `
        + 'walls on any storey, floors, roofs, staircases, ladders, pier decks, columns, open bridge or aqueduct spans, and foundation concrete.',
      'Added: each piece counts as 1 of your actions: bill −1; the last piece triggers what yours would '
        + '(moss or ivy start, glasshouse under a glass roof, shop counter store opens, aqueduct water runs, foundation top packed).',
      'Changed: none to target choice: the piece it carries wherever wanted, else the nearest work needing something your settlement stores hold, '
        + 'bringing whatever is furthest behind its bill.',
    ],
  },
  {
    n: 215,
    day: '2026-10-20',
    lines: () => [
      'Fixed: a wildermon assigned to your settlement from afar walked only while you were near and stopped when you left. '
        + 'Now walks the whole way home regardless.',
    ],
  },
  {
    n: 216,
    day: '2026-10-20',
    lines: () => {
      const d = SPECIES.tinka;
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2)}); both vs ${article(d.name)} ${d.name}.`,
        'Added: new models for all 3: tinker raccoon with a spanner; then goggles, pack and mallet; then a great pack with lantern and brass wrench (walk, strike, mending, voice).',
      ];
    },
  },
  {
    n: 217,
    day: '2026-10-20',
    lines: () => {
      const d = SPECIES.orse;
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}; still the mount. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1, false)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2, false)}); both vs ${article(d.name)} ${d.name}.`,
        'Added: new models for all 3: long-eared hare, fluffy kit to courser to great Moonhare with flowing mane and 2 plumes (walk, bounding gallop, kick, voice). Rider seat per size: knees up on a Thistlekit, astride further back on the larger 2.',
      ];
    },
  },
  {
    n: 218,
    day: '2026-10-20',
    lines: () => {
      const d = SPECIES.sedra;
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2)}); both vs ${article(d.name)} ${d.name}.`,
        `Changed: reeds per cut: 1 +1 per ${REED_LEVELS} foraging levels (${1 + Math.floor(SKILL_TOP / REED_LEVELS)} at ${SKILL_TOP}). Carcass gives fur instead of the ${SPECIES.sedra.name}'s feathers.`,
        'Added: new models for all 3: marsh otter with reeds down its back; upright Reedweaver with a pampas bundle; great Marshreaper with reed mantle, plume fan and sickle (walk, strike, reed cutting, voice).',
      ];
    },
  },
  {
    n: 219,
    day: '2026-10-20',
    lines: () => {
      const lamp = itemDef(ARTIFACT_FOR.use_ancient_lamp).name.toLowerCase();
      const top = TIERS[TIERS.length - 1];
      return [
        `Added: old lamp restores into ${article(lamp)} ${lamp}; held ones converted. Used on your wildermon from its menu: replaces its lowest-rarity trait `
          + `(random among ties) with one it lacks, same rarity, or 1 time in ${LAMP_TIER_ODDS} the rarity above `
          + `(${listed(TIERS.slice(1).map((t, i) => `${TIERS[i]} to ${t}`))}), never lower. At ${top}: another ${top} trait. Consumed.`,
        `Added: with fewer than ${num(TRAIT_SLOTS)} traits, the lamp fills an empty slot first: ${article(TIERS[0])} ${TIERS[0]} trait, or 1 time in ${LAMP_TIER_ODDS} ${article(TIERS[1])} ${TIERS[1]} one.`,
      ];
    },
  },
  {
    n: 220,
    day: '2026-10-20',
    lines: () => [
      `Added: idle settlement workers show the reason on their card and hover until they next set out: nothing of their task in range of the totem at their level ("${idleSays({ why: 'range', n: SPECIES.sedra.workRange }, 'reed')}"), `
        + `nothing in your settlement stores to work, with what is wanted ("${idleSays({ why: 'stock', n: 0 }, 'mend')}"), "${idleSays({ why: 'room', n: 0 }, 'water')}", `
        + `a load with nowhere on the settlement to go, or walking home from more than ${HOME_SLACK} tiles past range, with distance.`,
      'Added: island: also when nothing runs it: keeper away, or nobody awake near enough, with how near. Changed: you receive all your settlement workers wherever they are, not only nearby ones.',
      `Added: card ledger for this island day and the previous (${dur(DAY_SECONDS)} each): cycles at its task, skill gained, and the top ${num(LEDGER_SHOWN)} items handled, of up to ${num(LEDGER_ITEMS)} kinds a day.`,
    ],
  },
  {
    n: 221,
    day: '2026-10-20',
    lines: () => [
      `Added: Tracking skill (Naturalist). Track, on the field guide page of a seen wildermon: nearest wild one of that kind, any evolution stage, `
        + `within ${TRACK_RANGE_BASE} tiles +${TRACK_RANGE_PER} per Tracking level (${trackRange(SKILL_TOP)} at ${SKILL_TOP}); gives direction and distance. Kept ones never tracked.`,
      `Added: direction error ${trackErrSays()}. Distance: ${trackBandsSays().join('; ')}.`,
      `Added: on-screen arrow along the read direction from where you stood, for ${TRACK_SHOW} s. Offline, range capped at ${CULL_RANGE} tiles (wild beyond that is kept as a count).`,
    ],
  },
  {
    n: 222,
    day: '2026-10-20',
    lines: () => {
      const [a, b] = stageLevels(1);
      const [c, d] = stageLevels(2);
      const e = SPECIES.sedra;
      const at = (lv: number) => tameNeeds({ species: e.id, skills: { [levelSkill(e)!]: lv } });
      const fav = favouriteOf(e)!;
      return [
        `Added: wild evolved spawns: 1 time in ${WILD_STAGE_ODDS[0]} second evolution stage, level ${a} to ${b - 1}; 1 time in ${WILD_STAGE_ODDS[1]} third evolution stage, ${c} to ${d - 1}; named, drawn and as strong as that evolution stage.`
          + ` Taming +${WILD_STAGE_TAME} per evolution stage past the first, base chance ×${percent(WILD_STAGE_CHANCE)} per evolution stage:`
          + ` ${e.stages![0].name} taming ${at(a).level} at base ${percent(at(a).chance)}, ${e.stages![1].name} ${at(c).level} at ${percent(at(c).chance)}; ${e.name} ${e.tameLevel} at ${percent(e.tameChance)}.`,
        `Added: food quality: each diet item eaten gives ${percent(FED_CARE)} care at QL ${NEWS_QL_TOP} and +${percent(FED_LEARN)} learning for ${dur(FED_FOR)} at QL ${NEWS_QL_TOP},`
          + ` both ${mult(FED_FAVOURITE)} for its favourite (first in its diet); both proportionally less below QL ${NEWS_QL_TOP}. ${e.name} favourite: ${itemDef(fav).name.toLowerCase()}, +${percent(fedBonus(e, fav, NEWS_QL_TOP))} learning at QL ${NEWS_QL_TOP}.`,
        `Added: a meal worth as much or more than the current one replaces it and restarts the ${dur(FED_FOR)}; a lesser one does nothing; no stacking. Grazing and whey give neither. Card shows favourite value and meal time left; wild ones show evolution stage requirements over their kind's.`,
      ];
    },
  },
  {
    n: 223,
    day: '2026-10-20',
    lines: () => {
      // The kinds that evolve and have a trade a stage lets do more of, at their second stage.
      const lines = Object.values(SPECIES).filter((d) => d.stages && stageWorkSays(d.gathers, STAGE_LOADS[1]))
        .map((d) => {
          const [verb, rest] = stageWorkSays(d.gathers, STAGE_LOADS[1])!;
          return `${article(d.stages![0].name)} ${d.stages![0].name} ${verb} ${rest.replace(/,$/, '')}`;
        });
      return [
        `Changed: evolution time equalised across tasks (some reached level ${EVOLVE_AT[0]} in a fraction of others' time). Each settlement worker's gain in its level skill × its task's learning factor, `
          + `set so each takes about as long as the median to reach level ${EVOLVE_AT[0]} and then ${EVOLVE_AT[1]}: ${learnPaceSays()}. Watch and hunting unchanged.`,
        `Added: loads by evolution stage: ${STAGE_LOADS[1]} at the second, ${STAGE_LOADS[2]} at the third (first: ${STAGE_LOADS[0]}). `
          + 'Gatherers carry that many a trip, moving to the next tile while arms have room; errands carrying water, pieces, fuel, sprouts, candles, seed and buckets carry that many; '
          + `in-place tasks handle that many a cycle: items mended, batches made, carcasses butchered, relics restored, pieces glazed, your wildermon brushed, milked, shorn or dressed within ${TEND_REACH} tiles. `
          + `Second evolution stage: ${lines.join('; ')}; third: ${STAGE_LOADS[2]} of each. Learning per action unchanged.`,
      ];
    },
  },
  {
    n: 224,
    day: '2026-10-20',
    lines: () => {
      const top = TIERS[TIERS.length - 1];
      const deepest = depthMul(PEDIGREE_MOST, 'tough');
      return [
        'Added: Put it to a mate preview before confirming, from the covering\'s own success check at your husbandry, their care and your perks: '
          + 'success chance, chance the young carries each parent trait, best-trait rarity odds, '
          + 'mutation chance and rarity, resulting line depth, and its rarity odds.',
        `Added: pedigree per trait channel: 1 generation per consecutive generation (incl. itself) carrying a trait on it, up to ${PEDIGREE_MOST}. `
          + `Each generation past the first +${Math.round(PEDIGREE_STEP * 100)}% to its blood effect there, ${cardPct(deepest)} at ${PEDIGREE_MOST}, `
          + 'reversed where lower is better. Card shows a line each. Existing island wildermon start at 1 on each carried channel.',
        `Added: mutation, 1 young in ${MUTATION_ODDS}: a trait neither parent carries at any rarity, 1 rarity above their best (${top} at ${top}), `
          + 'in its lowest-rarity slot. Birth message names it; card marks its source as mutation.',
        'Fixed: island wild trait picks repeating a carried name now pick again as in the browser; both sides use the same odds.',
      ];
    },
  },
  {
    n: 225,
    day: '2026-10-20',
    lines: () => {
      const d = SPECIES.holla;
      const [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} renamed ${d.name}. Evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2)}); both vs ${article(d.name)} ${d.name}.`,
        `Changed: still carries water from shore or well to your barrels, ${BUCKET_LITRES} L a bucket; ${STAGE_LOADS[1]} then ${STAGE_LOADS[2]} buckets a trip as it evolves. Carcass gives no fur.`,
        'Added: new models for all 3: frog with rope-ringed water bladders on its back; Springcarrier with a bladder each flank; great Aquavoyager with wooden yoke pipe, spouts and leaf canopy (hop, strike, pour, voice).',
      ];
    },
  },
  {
    n: 226,
    day: '2026-10-20',
    lines: () => [
      `Added: settlement worker stamina: ${TIRE_GOES} cycles at its task, 1 cycle = 1 gain (extra loads from evolution stage cost nothing more). `
        + `At zero, once arms are empty or between errand steps, rests ${dur(restFor(false))}, then full stamina. Card shows stamina and rest seconds left.`,
      `Added: a free wildermon bed of its size on your settlement: walks to the nearest and sleeps ${frac(BED_REST)} as long, ${dur(restFor(true))}. `
        + `Small bed: first evolution stage (under level ${EVOLVE_AT[0]}); medium: second; large: third (level ${EVOLVE_AT[1]}+). `
        + `Non-evolving kinds: small under ${DEN_HEALTH[0]} health, medium under ${DEN_HEALTH[1]}, large at that and over. Only its own size; 1 per bed.`,
      `Added: upkeep: a settlement worker working ${dur(UPKEEP_FOR)} (an island day) without a meal works at ${percent(UNFED_PACE)} pace until it eats; card shows it. `
        + 'Eats from your settlement stores when hungry, as before; only one with nothing to eat slows.',
      `Added: specialties: ${SPECIALTY_AT}+ settlement workers of 1 task on a settlement: each works ${percent(SPECIALTY_BONUS)} faster. Settlement window lists your tasks and counts; worker card shows its own.`,
      `Fixed: offline, mender, water carrier, hod carrier, planter, stoker and prospector take a cycle's work time on every cycle, `
        + `${Math.round(workDuration(1))} s at level 1, ${Math.round(workDuration(SKILL_TOP))} at ${SKILL_TOP} before care and evolution stage, and wait after a settlement store fetch as on the island; `
        + 'fetcher and stoker learn as on the island; rot clearing walks out to a tile, as there. '
        + `Fixed: island reed cutter cuts 1 reed +1 per ${REED_LEVELS} foraging levels, as described: ${1 + Math.floor(SKILL_TOP / REED_LEVELS)} at ${SKILL_TOP}.`,
      `Changed: task learning factors recalculated with rest counted; each still evolves in about the median time: ${learnPaceSays()}.`,
    ],
  },
  {
    n: 227,
    day: '2026-10-20',
    lines: () => [
      'Added: Ask to join, on another player\'s settlement totem. Stand on the settlement to ask.',
      'Answered under Social → Waiting by the founder and any rank with Invite: Let in (rank for newcomers) or No. Your own requests: same tab, Withdraw.',
      `Limit: citizen of ${DEEDS_JOINED} settlements, checked when asking and when let in.`,
      'Fixed: settlement totems were drawn only for settlements you belong to.',
    ],
  },
  {
    n: 228,
    day: '2026-10-20',
    lines: () => [
      `Added: Skills window: click a skill for a slider per effect, its value now and at either end. Left end: the skill's starting value. Right end: ${SKILL_TOP}.`,
      'Effects read off the rules with your gear and perks: carry weight, blow damage, hit and crit chance, swing and draw time, block, armour, time per action, success chance, best QL and each skill\'s own.',
    ],
  },
  {
    n: 229,
    day: '2026-10-20',
    lines: () => [
      `Added: Update to v… button (gold, bottom right): shown when a later version is on the site, checked every ${UPDATE_CHECK_MS / 60_000} min and on returning to the tab. Click: reload to it.`,
    ],
  },
  {
    n: 230,
    day: '2026-10-20',
    lines: () => [
      'Fixed: work posts refused every wildermon ("Choose a wildermon.").',
      `Set a wildermon to it (post menu), as Hitch: those following you within ${POST_FOLLOW_REACH} tiles, then those in a crate in your pack or beside you. A crated one is let out at the post.`,
    ],
  },
  {
    n: 231,
    day: '2026-10-20',
    lines: () => [
      'Renamed: go → action.',
      `Renamed: Faith skill → ${SKILL_BY_ID.get('prayer')?.name} skill. Faith window unchanged.`,
      `Renamed: Prayer skill → ${SKILL_BY_ID.get('praying')?.name} skill.`,
      `Renamed: deed → settlement: ${itemDef('deed_stake').name}, settlement worker, settlement crate.`,
      'Renamed: settlement token → settlement totem.',
      `Renamed: height units → metres, to ${metres(1)} m: highest step ${metres(MAX_STEP)} m (was ${MAX_STEP}).`,
      'Renamed: meal knack → meal boost.',
      `Renamed: trait tier → rarity: ${listed(TIERS)}.`,
      `Renamed: bauble tier → grade: ${listed(BAUBLE_TIERS.map((t) => t.name.toLowerCase()))}.`,
      'Renamed: settlement roll → member list.',
      'Renamed: Job queue → Action queue.',
      'Renamed: settlement worker go → cycle.',
      `Renamed: Creature crate → ${itemDef('creature_crate').name}.`,
      'Renamed: Deed job → Settlement task; a worker\'s trade → task.',
      'Renamed: Tier Up perk → Grade Up.',
      'Renamed: Trade window (face to face) → Barter.',
    ],
  },  {
    n: 232,
    day: '2026-10-21',
    lines: () => [
      'Changed: kiln model, in the smelter\'s rune pastel kit: beehive dome on a mossy plinth, stoke porch, rune band, vent.',
      'Cold, lit and firing drawn apart: firing lights the runes and flares at the vent. Smoke from the vent while lit; glows at night.',
    ],
  },
  {
    n: 233,
    day: '2026-10-21',
    lines: () => [
      `Changed: body stamina grows the stamina bar: ×${staminaBarAbove(0)} at ${CHAR_START}, ×${staminaBarAbove(SKILL_TOP - CHAR_START)} at ${SKILL_TOP}.`,
      'Stamina spent and regained per second: same amounts, shares of the bigger bar. Winded and exhausted marks and "+N%" restores: shares of the bar.',
    ],
  },
  {
    n: 234,
    day: '2026-10-21',
    lines: () => [
      `Changed: mind logic gain, one amount for every source: ${percent(MIND_GAIN / KNACK_GO)} of an action's gain (finds restored, scrolls set and hoards dug up gave more).`,
      'Fixed: Skills window success chance added mind logic\'s ease on skills whose checks have none (mining, digging, woodcutting and the like).',
    ],
  },
  {
    n: 235,
    day: '2026-10-21',
    lines: () => [
      // (the colours as they were: the swatches went with the sculpted bodies' sliders)
      `Added: dyed hair colours in the character creator: ${listed(['pastel blue', 'blue', 'teal', 'green', 'purple', 'lavender', 'pink', 'magenta', 'red'])}. Never rolled at random.`,
    ],
  },
  {
    n: 236,
    day: '2026-10-21',
    lines: () => {
      const start = SKILL_BY_ID.get('awareness')?.start ?? CHAR_START;
      const rate = `${+(AWARE_PER_LEVEL * 100).toFixed(3)}%`;
      const top = percent(awareShareAbove(SKILL_TOP - CHAR_START));
      const gain = (base: number): string => `${percent(base / KNACK_GO)} of an action's gain`;
      return [
        `Changed: awareness starts at ${start}; every awareness under ${start} raised to ${start}.`,
        `Added: awareness, per level over ${CHAR_START}: monster notice range −${rate}, tracking range +${rate}, hit chance +${rate} × darkness over ${percent(NIGHT_EYES_FROM)} dark or underground (${top} each at ${SKILL_TOP}).`,
        `Added: animal husbandry to read a trait, one level less per ${AWARE_TRAIT_STEP} awareness over ${CHAR_START} (−${awareTraitEase(SKILL_TOP)} at ${SKILL_TOP}).`,
        `Added: awareness raised by tile walked in the dark (${gain(DARK_WALK)}), forage or fishing action in the dark (${gain(DARK_WORK)}), each × darkness; tracking action at any hour (${gain(TRACK_AWARE)}).`,
        'Added: Skills window line and sliders for awareness: sight range, monster notice range, tracking range, hit chance in the dark, husbandry to read a trait.',
      ];
    },
  },
  {
    n: 237,
    day: '2026-10-21',
    lines: () => [
      `Changed: soul strength: favour per prayer, Calm per sitting, Beastmaster spell heal, blow and bonus +${+(SOUL_PER_LEVEL * 100).toFixed(4)}% per level over ${CHAR_START} (+${percent(soulAbove(SKILL_TOP - CHAR_START) - 1)} at ${SKILL_TOP}).`,
      `Changed: soul strength gain: prayer, sitting, sacrifice at an altar, each ${percent(SOUL_GAIN / KNACK_GO)} of an action's gain, as a taming offering.`,
    ],
  },
  {
    n: 238,
    day: '2026-10-21',
    lines: () => [
      'Changed: on a phone, a window opens as a full-width sheet, one at a time; no dragging or resizing.',
      'Changed: on a phone, status bars and toolbar in one bottom strip; tap the bars for the full status panel.',
      'Changed: on a phone, the event log is a one-line bar; tap to open, ▾ to fold.',
      'Added: notch and home bar room on phones (safe areas).',
      'Added: Add to Home Screen: fullscreen, own icon.',
      'Added: Settings, Display, Phone: Fullscreen (where the browser has it); Keep screen on while working (action running or queued).',
      `Added: Settings, Display, Phone: Low power: frame limit ${LOW_POWER_FPS}/s, Fast graphics (${FAST_DPR} pixel per screen pixel), no wakes or dust.`,
      `Added: nothing drawn while the page is hidden; back with the live connection cut: "${RECONNECTING}", island re-read at once.`,
      'Added: phone text boxes: no zoom on focus; kept above the keyboard.',
    ],
  },
  {
    n: 239,
    day: '2026-10-21',
    lines: () => [
      'Fixed: dropped clay or sand left dirt; a spadeful now lays its own tile, on dirt too.',
      'Changed: Drop dirt and Drop (raise ground) renamed Change tile; one option per dirt, clay or sand in the pack.',
      'Changed: Change tile at your feet takes clay and sand as well as dirt.',
    ],
  },
  {
    n: 240,
    day: '2026-10-21',
    lines: () => [
      `Fixed: crates, chests, carts, wagons, furnaces, kilns, anvils, work posts, traps and fires picked by their drawn shape, ±${PICK_SLACK} px (±${PICK_SLACK_TOUCH} px by touch); not a box round them, not their shadow.`,
      'Fixed: where two overlap, the one drawn in front is picked.',
    ],
  },
  {
    n: 241,
    day: '2026-10-22',
    lines: () => {
      const water = (id: string): number => RECIPE_BY_ID.get(id)?.inputs.find((i) => i.litres)?.litres ?? 0;
      return [
        `Changed: buckets and skins hold litres: a bucket ${BUCKET_LITRES} L; its name says what is in it (Bucket of water (${BUCKET_LITRES - water('make_dough')} L)).`,
        `Changed: water by the litre: dough ${water('make_dough')} L, porridge ${water('make_porridge')} L, broth ${water('make_broth')} L, ink ${water('make_ink')} L, papyrus ${water('make_papyrus')} L, herb tea ${water('brew_tea_thyme')} L; the bucket is kept.`,
        'Changed: a recipe\'s water, lye or milk: from buckets carried, then in stores, then barrels, wells and fountains within its reach.',
        `Changed: tanning ${TAN_LYE} L lye a hide; cleaning a wound, removing dye or paint ${LYE_USE} L lye.`,
        'Changed: lye, cheese, dye boils and distilling take a full bucket.',
        `Changed: a drink ${DRINK_LITRES} L; a bucket drunk dry is an empty bucket. Pour into the barrel pours what is in the bucket.`,
        'Changed: Fill with water tops up a part bucket of water.',
        `Changed: a bucket weighs ${itemDef('bucket').weight} kg + ${LITRE_KG} kg a litre.`,
        'Changed: thick rope recipe: Lay up thick rope.',
      ];
    },
  },
  {
    n: 242,
    day: '2026-10-22',
    lines: () => [
      'Fixed: a quarry worker (Chiptail and its stages) cuts rock under snow: a mountain top\'s marble.',
      'Fixed: a quarry worker brings up the stone it cuts: marble shards off marble, not rock shards.',
    ],
  },
  {
    n: 243,
    day: '2026-10-22',
    lines: () => [
      'Fixed: a wildermon on a work post pulled up, rotted away or called off comes back: to you if nothing follows you, else to your settlement, else into an empty wildermon crate in your pack; wild only with none of these.',
    ],
  },
  {
    n: 244,
    day: '2026-10-22',
    lines: () => [
      `Added: a banner as somebody logs on (${BANNER_MS / 1000} s) or off (${LEAVING_MS / 1000} s), as at a settlement border; off switch in Settings, Interface.`,
      `Added: Talk line as somebody logs on or off: Logged on: name, Logged off: name. Logged off is ${IDLE_LOGOUT / 60} min after their browser was last heard from.`,
      'Changed: "has gone home." is now "Logged off: name", in Talk.',
    ],
  },
  {
    n: 245,
    day: '2026-10-22',
    lines: () => [
      `Added: ${SIX_RELICS.length} relics: ${SIX_RELICS.map((r) => `${r.name} (${r.parts} pieces, archaeology ${r.difficulty})`).join(', ')}.`,
      `Added: ancient collar, on your wildermon: upkeep −${percent(COLLAR_CUT)}, for good, once per wildermon.`,
      `Added: ancient bridle, on your wildermon: speed ridden +${percent(BRIDLE_PACE)}, and its share of a team's, past the speed cap; for good, once per wildermon.`,
      'Added: ancient whetstone: Hone a damaged tool or weapon: all damage off, QL kept.',
      `Added: ancient seed jar: Open: ${JAR_SEEDS} seeds of a random crop at the jar's QL.`,
      `Added: ancient stamp, carried: rare chance ×${STAMP_RARE} on your next ${STAMP_GOES} crafts and forgings.`,
      `Added: rune tablet: Skills window, a skill under ${TABLET_BELOW}: +${TABLET_GAIN.toFixed(1)}.`,
    ],
  },
  {
    n: 246,
    day: '2026-10-22',
    lines: () => [
      `Added: old brace relic (${BRACE.parts} pieces, archaeology ${BRACE.difficulty}): ancient brace, on your wildermon: action speed +${percent(BRACE_STEP)} a use, up to ${BRACE_MOST} uses (+${percent(BRACE_STEP * BRACE_MOST)}).`,
      'Added: a wildermon on a work post, hungry, eats its diet from a container you made inside the post\'s range.',
      `Changed: farming seed per harvest: ${seedSays()}, tended or not (was one, or two tended twice); settlement workers too.`,
    ],
  },
  {
    n: 247,
    day: '2026-10-22',
    lines: () => [
      `Added: Field guide page for every evolution stage, after its kind's: ${guideEntries().length - guidePages().length} pages, each with its model; seen once one at that stage is in sight.`,
    ],
  },
  {
    n: 248,
    day: '2026-10-22',
    lines: () => ['Changed: Investigate works on a trail.'],
  },
  {
    n: 249,
    day: '2026-10-22',
    lines: () => [`Changed: well holds ${WELL_HOLDS} litres (was 50).`],
  },
  {
    n: 250,
    day: '2026-10-22',
    lines: () => [
      `Changed: trees redrawn, all ${TREE_DEFS.length} kinds, every age and season; fruit sized down.`,
      `Changed: ore and stone seams redrawn, ${ROCK_VARIANTS.length - 1} kinds; each by its own shape, precious and rare ones with glints and crystals.`,
      'Changed: work post redrawn; ribbon flies and rune lights while a wildermon works from it. Island now says which post each worker is on.',
    ],
  },
  {
    n: 251,
    day: '2026-10-22',
    lines: () => [
      ...NINE_LINES.map((id) => {
        const d = SPECIES[id];
        const [one, two] = d.stages!;
        return `Replaced: ${d.was![0]} with ${d.name}; evolves to ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task, stats and ability.`;
      }),
      `Each stage: own model, animations and voice. Stage 2: ${stageSays(1)}; stage 3: ${stageSays(2)}.`,
      'Changed: Mosskip line butchers no fur; Pebbletooth line gives scales, not fur.',
    ],
  },
  {
    n: 252,
    day: '2026-10-22',
    lines: () => [
      `Added: Report a player (right-click a person): ${REPORT_REASONS.map((r) => r.label.toLowerCase()).join(', ')}; ${REPORTS_A_DAY} a day.`,
      'Added: island keepers kick and bar, see reports, and see flags for shared connections, all-day play and fast skill gain.',
      'Added: authenticator sign-in on the account page; keeper tools ask for the code when it is on.',
      `Changed: new characters per connection a day: ${NEW_BODIES_A_DAY}.`,
      'Changed: other islands\' players, wildermon, settlements, trades and island talk no longer readable.',
    ],
  },
  {
    n: 253,
    day: '2026-10-22',
    lines: () => [
      `Changed: bronze mirror (relic, ${MIRROR.parts} pieces, archaeology ${MIRROR.difficulty}), was treasure only: use on your wildermon; its next covering's young get its best trait`
        + ' (highest rarity; first listed on a tie) at that rarity, in place of a draw. One mark at a time, used up at that covering. Shown on its card and in the pairing preview.',
    ],
  },
  {
    n: 254,
    day: '2026-10-22',
    lines: () => [
      `Added: a skill per evolving line from evolution stage ${PERK_STAGE + 1} (level ${EVOLVE_AT[PERK_STAGE - 1]}): `
        + `${Object.keys(STAGE_PERKS).filter((id) => SPECIES[id]?.stages).map((id) => `${SPECIES[id].stages![PERK_STAGE - 1].name} ${perkSays(id)}`).join('; ')}.`,
      `Added: trait slots by evolution stage: ${stageSlots(0)}, ${stageSlots(1)}, ${stageSlots(2)}. Evolving: +${SLOTS_PER_STAGE} trait, a fresh draw by its keeper's husbandry, `
        + `1 in ${MUTATION_ODDS} a mutation. Wild ones at a later stage: their stage's slots. Evolved ones on the island given their missing slots.`,
    ],
  },
  {
    n: 255,
    day: '2026-10-22',
    lines: () => [
      `Changed: pairing preview odds exact, by animal husbandry to read a trait: below ${ODDS_BANDS_AT}, likely (${percent(ODDS_LIKELY)}+) or unlikely; `
        + `${ODDS_BANDS_AT}, ${percent(ODDS_BAND)} bands; ${ODDS_EXACT_AT}, to ${1 / 10 ** ODDS_PLACES}% with best-trait rarity and mutation odds.`,
      `Added: Leaderboards, Bred records: per kind, best ever bred (${RECORD_STATS.map((r) => r.name.toLowerCase()).join(', ')}), wildermon, breeder, day; `
        + 'kept after death or release. Also on each kind\'s Field guide page.',
    ],
  },
  {
    n: 256,
    day: '2026-10-22',
    lines: () => [
      `Added: wild forms. Colour form, 1 in ${COLOUR_FORM_ODDS} wild spawns: a palette none of its variants has, pale or dark by kind. Size form, 1 in ${SIZE_FORM_ODDS}: `
        + `large (${formGives('large')}) or small (${formGives('small')}). Kept when tamed; young: ${percent(FORM_PASS)} per parent with it. On the card and the Field guide page (seen, tamed).`,
      `Added: Work on your wildermon's card: lifetime cycles, skill and things handled, best island day, time working, idle (top reason) and resting.`,
    ],
  },
  {
    n: 257,
    day: '2026-10-22',
    lines: () => [
      `Added: wildermon gear, ${GEAR_SIZES.length} sizes each (${listed([...GEAR_SIZES])}, as the beds), its size only; Fit and Remove from its menu, one per slot. Crafting window: pack and harness leatherworking, barding blacksmithing.`,
      `Added: pack: loads a trip +${PACK_LOADS}, on a task that carries loads.`,
      `Added: harness: team pace in the traces +${percent(HARNESS_PACE * GEAR_FLOOR)} at QL ${GEAR_QL_LEAST} to +${percent(HARNESS_PACE)} at QL ${QL_TOP}, its share of the team.`,
      `Added: barding: damage taken −${percent(BARDING_CUT * GEAR_FLOOR)} at QL ${GEAR_QL_LEAST} to −${percent(BARDING_CUT)} at QL ${QL_TOP}.`,
      'Added: gear wears as a tool of its QL: pack a cycle, harness a tile pulled, barding a blow taken. Remove to repair; released or culled, back to your pack. Shown on its card.',
    ],
  },
  {
    n: 258,
    day: '2026-10-22',
    lines: () => [
      `Added: ${SPECIES.sparra.name} on a settlement (takes a worker place): ${sparTaskSays().replace(/^Settlement task: /, '')}`,
      `Changed: learning factor for guarding ${percent(PACE_258.guard)} on ${GATHER_SKILL.guard.replace(/_/g, ' ')}, from wild creatures and from spars.`,
      `Added: card: "Sparring with" its partner; stamina for guards and the ${SPECIES.sparra.name}; idle when no guard is free, or yielded.`,
    ],
  },
  {
    n: 259,
    day: '2026-10-22',
    lines: () => [
      `Added: ${SPECIES.magga.name} sorts bins: with nothing dropped in range, a stack a load from a settlement crate, chest or other store into the `
        + `${itemDef('bulk_bin').name.toLowerCase()} or ${itemDef('craft_bin').name.toLowerCase()} that takes it, up to the bin's room. `
        + 'Not from bins, padlocked or marked stores, or off a work post.',
    ],
  },
  {
    n: 260,
    day: '2026-10-23',
    lines: () => [
      `Fixed: action bar behind the island on slow frames (zoomed out): runs on the wall clock. Game clock per frame: up to ${CATCH_UP} s, was ${CLOCK_STEP} s.`,
      `Fixed: long walks round trees, rock, water or slopes pulled back and stopped: position reports carry the path's turns (up to ${VIA_MAX} each), checked leg by leg, not as a straight line.`,
      'Fixed: path walking over its pace (end of each step skipped); long walks pulled back.',
      'Changed: a walk held to its pace by the island goes on to its goal, was stopped.',
    ],
  },
  {
    n: 261,
    day: '2026-10-22',
    lines: () => [
      `Fixed: Journal Goals tab showing no goals done when the journal opened before the first heartbeat (up to ${HEARTBEAT} s after coming ashore), as it does at What's new.`,
      'Fixed: goals ticked during a refused heartbeat now kept for the next one.',
    ],
  },
  {
    n: 262,
    day: '2026-10-23',
    lines: () => [
      ...EIGHT_LINES.map((id) => {
        const d = SPECIES[id];
        const [one, two] = d.stages!;
        return `Replaced: ${d.was![0]} with ${d.name}; evolves to ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats.`;
      }),
      `Each stage: own model, animations and voice. Stage 2: ${stageSays(1)}; stage 3: ${stageSays(2)}.`,
      `Changed: butchered, ${SPECIES.wurla.name} line gives feathers, not fur; ${SPECIES.magga.name} line no feathers; ${SPECIES.grazza.name}, ${SPECIES.grubba.name}, ${SPECIES.mudda.name}, ${SPECIES.middun.name} and ${SPECIES.sparra.name} lines no fur.`,
    ],
  },
  {
    n: 265,
    day: '2026-10-23',
    lines: () => [
      'Changed: a wildermon in a crate set down drawn still, not animated: frame rate with many crates out.',
      'Fixed: a wildermon in a crate drawn at its own stage, not its first.',
    ],
  },
  {
    n: 266,
    day: '2026-10-23',
    lines: () => [
      `Fixed: frame rate with wildermon standing about in view, close in or on a sharp screen: each kept picture cut to what is drawn, so it stays kept, not drawn again ${STAND_FPS} times a second.`,
      `Fixed: frame rate after dark with an altar in view: night mixed at ${Math.round(LIGHT_RES * LIGHT_RES * 100)}% of the screen's pixels, as without one (was 100%).`,
    ],
  },
  {
    n: 267,
    day: '2026-10-23',
    lines: () => [
      'Fixed: shade at a wall\'s foot drawn down the slope below it at some view angles; now on the ground at the foot, every angle.',
    ],
  },
  {
    n: 268,
    day: '2026-10-23',
    lines: () => [
      `Changed: dragon scales from a dragon only; none from ${listed(UNSCALED.map(kindNameOf))}.`,
    ],
  },
  {
    n: 269,
    day: '2026-10-23',
    lines: () => [
      'Fixed: a column at a wall corner washed grey as remembered ground when the tile in front of it is remembered; now in full colour when any tile round its corner is in sight.',
    ],
  },
  {
    n: 270,
    day: '2026-10-23',
    lines: () => [
      'Changed: Field guide stage pages marked tamed when one of yours reaches that stage, or is tamed at it; was seen only. Your evolved wildermon count already.',
    ],
  },
  {
    n: 271,
    day: '2026-10-23',
    lines: () => [
      `Fixed: a guard after something wild stopping at the edge of its reach, never striking, never letting go; with it, a ${SPECIES.sparra.name} on the settlement idle, no guard free to spar. Its chase now ends half its reach off.`,
    ],
  },
  {
    n: 272,
    day: '2026-10-23',
    lines: () => [
      `Changed: ${SPECIES.vesp.name} task ${GATHER_VERB.hive}: the nearest hive with room in its reach of the totem; per go, out to one wildflower tile within ${SKEP_REACH} tiles of the hive, in turn, and back.`,
      `Changed: ${SPECIES.vesp.name} honey into the hive: a skep's rate there, a honey per ${SKEP_CLUMP_HOURS} hours worked per clump within ${SKEP_REACH} tiles, per ${SPECIES.vesp.name}; a beeswax per ${SKEP_WAX_EVERY} honey; none in ${SKEP_IDLE}. Was comb every second, whatever was in flower.`,
      `Changed: ${SPECIES.vesp.name} ledger: trips as goes, honey and beeswax made. Learning factor ${percent(PACE_258.hive)} on ${GATHER_SKILL.hive.replace(/_/g, ' ')}, for its trips.`,
      `Changed: a ${SPECIES.vesp.name} following you fills no hive. Was comb every second on your settlement.`,
      `Added: ${SPECIES.vesp.name} idle reasons: hives full; no wildflowers within ${SKEP_REACH} tiles of its hive; ${SKEP_IDLE}.`,
      `Changed: wildflower pickers leave tiles within ${SKEP_REACH} of a hive, as of a skep.`,
    ],
  },
  {
    n: 273,
    day: '2026-10-23',
    lines: () => [
      `Added: ${WILDERMON_A.length + STANDING_A.length + GOALS_B + ISLAND_GOALS.length + WILDERMON_GOALS_C.length + TRADE_GOALS.length} goals in the journal: The wildermon, Standing, The crafts, The land, The water, The island, People and trade.`,
    ],
  },
  {
    n: 274,
    day: '2026-10-23',
    lines: () => [
      ...TWO_LINES.map((id) => {
        const d = SPECIES[id];
        const [one, two] = d.stages!;
        return `Replaced: ${d.was![0]} with ${d.name}; evolves to ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats.`;
      }),
      `Each stage: own model, animations and voice. Stage 2: ${stageSays(1)}; stage 3: ${stageSays(2)}.`,
      `Added: stage 3 skill: ${TWO_LINES.map((id) => `${SPECIES[id].stages![PERK_STAGE - 1].name} ${perkSays(id)}`).join('; ')}.`,
    ],
  },
  {
    n: 275,
    day: '2026-10-23',
    lines: () => [
      'Fixed: tool damage per action, as every other tool, for: butchering knife (butcher), carving knife (shear), rake (till), trowel (investigate, repoint wall, fill pool, pour foundation), sickle (clear ivy), brush (scrub moss), mallet (plan foundation), pickaxe (dig pool). Was none.',
    ],
  },
  {
    n: 276,
    day: '2026-10-23',
    lines: () => [
      ...TRAITS_276.flatMap(newTraitLines),
      `Added: heavy blow chance: blow ×${HEAVY_HIT}. Bleed chance: target bleeds ${percent(KNIFE_BLEED)} of the blow per second for ${KNIFE_BLEED_SECS} seconds, as a knife. Bleeding taken: bleeding, venom and burns.`,
      'Added: young per birth past 1: chance of a second young, (1 + Twins) × the dam\'s young per birth − 1. Mutation chance, fresh-draw chance: the better parent of the pair.',
      `Rarity and breeding lines: no effect on ${listed(CHANNELS.filter((ch) => ch.blood === false).map((ch) => ch.label))}; trait figures only.`,
    ],
  },
  {
    n: 277,
    day: '2026-10-23',
    lines: () => [
      'Fixed: Runecut frame rate: window stone, frames and badges shown as still images, not 4 canvases a window; one small canvas per seam, not one the size of the screen; frame lamp glow still, no swell.',
      'Changed: trees and bushes drawn still; no wind sway. Frame rate.',
      'Changed: after dark, light behind a window worked out once per room per frame, not once per wall; altar and runestone light from one cached picture. Frame rate.',
    ],
  },
  {
    n: 278,
    day: '2026-10-23',
    lines: () => [
      'Fixed: a wildermon nobody named shown by an old kind name, or by its first stage once evolved or tamed evolved; now its kind at its stage, on every change. Named ones keep their names.',
    ],
  },
  {
    n: 279,
    day: '2026-10-23',
    lines: () => [
      `Changed: taming gained per attempt +${percent(1 / TAME_HARD)} per point of taming needed: offering (taken or refused), taking a catch out of a trap, Call of the Wild. ${SPECIES.rabba.name} ${mult(tameLearn({ species: 'rabba', skills: {} }))}, ${kindNameOf('lume')} ${mult(1 + REMOVED_KINDS.lume.tameLevel / TAME_HARD)}.`,
    ],
  },
  {
    n: 280,
    day: '2026-10-23',
    lines: () => [
      `Added: ${itemDef('creature_crate').name.toLowerCase()}s on a stall, a counter or a rack listed with their wildermon's name.`,
    ],
  },
  {
    n: 281,
    day: '2026-10-23',
    lines: () => [
      `Changed: foraging finds ${listed(['strawberry', 'raspberry', 'blueberry', 'lingonberry', 'acorn', 'nuts'].filter((id) => FRUITING[id]?.includes('spring')).map((id) => itemDef(id).name.toLowerCase()))} in spring too.`,
    ],
  },
  {
    n: 282,
    day: '2026-10-23',
    lines: () => [
      `Changed: season ${num(SHORT_SEASON_DAYS)} → ${num(SEASON_DAYS)} days (${dur(SEASON_SECONDS)}); year ${num(YEAR_DAYS)} days (${dur(YEAR_SECONDS)}). The spring begun ${new Date(YEAR_FROM * 1000).toLocaleString('en-GB', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })} UTC runs to ${num(SEASON_DAYS)} days; field crops keep what they have grown.`,
    ],
  },
  {
    n: 283,
    day: '2026-10-23',
    lines: () => [
      'Added: log line when a rare or wild-form wild wildermon comes into view: kind, rarity and forms, distance, direction. Once each.',
    ],
  },
  {
    n: 284,
    day: '2026-10-23',
    lines: () => [
      'Fixed: frame rate zooming over a settlement: crated wildermon, pieces, token, kilns, smelters, anvils, walls, floors and roofs stretched from their last size until the zoom stops. Worst frame of a 1 s zoom over Solara 453 → 174 ms (814 → 237 ms on a 2× screen).',
      'Fixed: shade at wall feet drawn from a kept image per tile, not clipped to each tile every frame; floors kept as images after dark too. All of Solara in view: 87 floors and 186 shaded tiles drawn a frame → under 1.',
      `Fixed: frame rate with 14 wildermon of 10 kinds standing about close in on a 2× screen: pictures kept ${num(BEAST_BUDGET / 1e6)} million pixels (was 14 million), loops in view never dropped for new ones. 322 → 33 ms a frame.`,
    ],
  },
  {
    n: 285,
    day: '2026-10-23',
    lines: () => [
      'Fixed: Mount refused "no saddle and bridle" on a saddled and bridled wildermon.',
    ],
  },
  {
    n: 286,
    day: '2026-10-23',
    lines: () => [
      'Added: Wildermon tab in the event log: taming, crates, posts, tack, gear, relics used, breeding, births, evolving, sightings. Moved there from Talk and Work; refusals stay in Trouble, blows in Combat.',
      `Added: Wildermon tab line to the keeper for each settlement worker's finished work: ${workDoneLine(SPECIES.bevere.name, { stored: { log: 12 } })} Stored: into settlement storage or a hive. Handled: used on an errand.`,
    ],
  },
  {
    n: 287,
    day: '2026-10-23',
    lines: () => [
      `Changed: wildermon life stages in real days: grown after ${dur(YOUNG_FOR_287)}, old after ${dur(OLD_AT_287)}. Dies of old age ${dur(OLD_FOR_287)} after turning old. Every wildermon keeps its stage; old ones set back to grown.`,
    ],
  },
  {
    n: 288,
    day: '2026-10-23',
    lines: () => [
      'Fixed: Mount said "Mounted" and left you on foot beside the wildermon.',
    ],
  },
  {
    n: 289,
    day: '2026-10-23',
    lines: () => [
      'Fixed: frame rate walking or driving with fog on: grass edges on remembered ground redrawn only where the memory changed, not every step. Driving a cart: frame 52 → 18 ms, worst 289 → 92 ms.',
    ],
  },
  {
    n: 290,
    day: '2026-10-23',
    lines: () => [
      `Fixed: riding and pulling teach climbing on the island: Thistlekit, Gorral, Shaggan and every mount. Base climbing gain per tile: ${HAUL_LEARN_290} on the flat, rising with slope to ${HAUL_LEARN_290 + HAUL_LEARN_STEEP_290} at a rise of ${HAUL_LEARN_STEEP_290 * HAUL_LEARN_RISE_290} or more.`,
    ],
  },
  {
    n: 291,
    day: '2026-10-23',
    lines: () => [
      'Fixed: other players saw a mounted rider on foot, the wildermon trailing behind. Now drawn in the saddle, the wildermon moving with them.',
    ],
  },
  {
    n: 292,
    day: '2026-10-23',
    lines: () => [
      'Fixed: market stalls. Anybody, settlement member or not: prices shown, Buy in the stall\'s menu and window. Owner: Set prices in the stall\'s menu.',
    ],
  },
  {
    n: 293,
    day: '2026-10-23',
    lines: () => [
      `Added: Back and Side slots. Backpack worn on the back: carry limit +${percent(BAG_CARRY_293.backpack)}; sack at the side: +${percent(BAG_CARRY_293.sack)}. Each × QL%; both at once.`,
    ],
  },
  {
    n: 294,
    day: '2026-10-23',
    lines: () => [
      'Fixed: settlement workers left idle beside their keeper ("nobody awake within 104 tiles"). The island\'s clock settles everybody\'s own wildermon first, every round; each player\'s area then gets a share of the rest.',
    ],
  },
  {
    n: 295,
    day: '2026-10-23',
    lines: () => [
      'Changed: furniture art: every piece redrawn in the style of the smelter, anvil and wildermon beds. Carts, wagons and boats recoloured to match. Bells coloured by their metal.',
    ],
  },
  {
    n: 296,
    day: '2026-10-24',
    lines: () => [
      'Added: storey mode. Storey arrows or Page Up / Page Down pin one storey: every other storey hidden, above and below, with its furniture and people.',
      'Pinned: clicks land on that storey\'s floor and walk you there; its menu: that storey\'s walls, floors, columns, jetties, Plan staircase up, furniture set down on it. Roof work on the top storey.',
    ],
  },
  {
    n: 297,
    day: '2026-10-24',
    lines: () => [
      'Changed: Plan another storey: only the ground storey must be closed in. 3rd storey and up: planned over a storey still going up.',
    ],
  },
  {
    n: 298,
    day: '2026-10-24',
    lines: () => [
      'Added: mounts climb finished wide staircases: ride on from the foot, through an arch, double door or gate; along finished floors of the storey above. '
        + `No ${SINGLE_STAIRS_NAME}, ladder, roof or staircase side.`,
      'Changed: mounted, indoors through an arch, double door or gate only; no plain door, hidden door or iron-bound gate. Mount and dismount on the ground floor only.',
    ],
  },
  {
    n: 299,
    day: '2026-10-24',
    lines: () => [
      `Added: No plan (side): storey ${NO_PLAN_FROM + 1} and up, bare outside side; no plan model drawn; side still counts as open. Mark out (side): the model back.`,
    ],
  },
  {
    n: 300,
    day: '2026-10-24',
    lines: () => [
      'Faster frames: wildermon, walls, roofs, ground, night lights, trees at dusk and dawn, windows, map, log, island reads.',
    ],
  },
  {
    n: 301,
    day: '2026-10-24',
    lines: () => [
      `Changed: wooden bridge and stone arch replaced by a bridge of each of ${listed(THROWN.filter(isMaterialBridge).map((k) => MATERIAL_BY_ID.get(k)!.name.toLowerCase()))}: `
        + `max length storeys + ${BRIDGE_REACH} tiles, bays equal, each at most heft + ${BAY_PAST_HEFT} tiles, max drop its storeys; per span a wall's bill a lane, per pier a wall's bill a storey of drop; `
        + `1 to ${WIDEST} lanes (${WAGON_WIDTH}: wagons; ${STALL_WIDTH}: furniture on the outer lanes). Existing: wooden → plank, stone arch → stone brick, 1 lane.`,
    ],
  },
  {
    n: 302,
    day: '2026-10-24',
    lines: () => [
      `Changed: idle ${SPECIES.cobbe.name}, work in range wanting only what your settlement stores lack: "${idleSays({ why: 'stock', n: 2, what: ['marble_brick', 'glass'] }, 'hod')}" (up to ${IDLE_WANTS} named), `
        + 'not "no planned building work". Carried piece no work in range wants: back to your settlement stores.',
    ],
  },
  {
    n: 303,
    day: '2026-10-24',
    lines: () => {
      const staired = WALL_MATERIALS.filter((m) => takesAs(m, { floor: 'stairs' }));
      return [
        `Added: ${SPIRAL_STAIRS_NAME}, in all ${num(staired.length)} stair materials: a tile a storey, ${num(SPIRAL_TREADS)} treads round a post, no climbing side. `
          + `Upper storey, cellar or outside staircase tile → Plan ${SPIRAL_STAIRS_NAME}.`,
        `Added: on from the storey below, off on the storey above, any side; stacks storey on storey on one tile, cellar included, on spirals only. `
          + `Cost ${percent(SINGLE_STAIRS_SHARE)} of a solid wall's materials. On foot only.`,
      ];
    },
  },
  {
    n: 304,
    day: '2026-10-24',
    lines: () => [
      'Changed: into the pack (made, gathered, picked up), same as a kept pile but for the keeping: onto the kept pile, kept. Was: a pile of its own.',
      'Changed: count boxes for a craft (shopping list, make until you hold): button Select Quantity.',
      'Fixed: part of a row of a thing that does not stack (needles) into a crate: the count asked for, as far as there is room. Was: the whole row.',
      'Fixed: mounted and at a wagon\'s reins at once: drawn twice, name and speech bubble twice, to everyone else. Take the reins while mounted: refused, "Dismount first."',
    ],
  },
  {
    n: 305,
    day: '2026-10-24',
    lines: () => [
      `Changed: maples drawn solid: own shape from each of the ${num(TURNS)} camera turns; lit by the sun, ${num(SUN_STEPS + 1)} lights a day; shade on the ground away from the sun.`,
    ],
  },
  {
    n: 306,
    day: '2026-10-25',
    lines: () => [
      `Changed: oaks and pines drawn solid, as maples: own shape from each of the ${num(TURNS)} camera turns; lit by the sun, ${num(SUN_STEPS + 1)} lights a day; shade on the ground away from the sun.`,
      'Fixed: solid trees\' long dusk shade on uneven ground: whole, not cut into strips.',
    ],
  },
  {
    n: 307,
    day: '2026-10-25',
    lines: () => [
      `Fixed: Talk tab emptied by other lines (work, wildermon). Talk kept apart: ${num(TALK_LOG)} lines.`,
      `Changed: chat kept on the island ${num(CHAT_KEEP_DAYS)} days, other lines ${num(EVENT_KEEP_DAYS)}; on arriving, last ${num(TALK_LOG)} lines of chat.`,
    ],
  },
  {
    n: 308,
    day: '2026-10-25',
    lines: () => [
      `Added: Deploy on a carried cart, wagon or hull (pack, right click): set down at once on the nearest free spot within ${num(DEPLOY_REACH)} tiles, off your own tile, facing your way.`,
    ],
  },
  {
    n: 309,
    day: '2026-10-25',
    lines: () => [
      `Fixed: Pick sprout on a sapling or clipped tree: refused.`,
      `Changed: Pick sprout: once per tree per ${num(SPROUT_COOLDOWN / 60)} min, workers included.`,
    ],
  },
  {
    n: 310,
    day: '2026-10-25',
    lines: () => [
      `Fixed: oven, brazier: fuel left on hover and right-click title; fuel ring within ${num(RING_REACH)} tiles. Full: oven ${burnsFor(OVEN_CAPACITY)}, brazier ${burnsFor(BRAZIER_CAPACITY)}.`,
      'Added: crate shelf → Open all: every crate in one store window, a line per pile (total, spots). Take and put in: crates in spot order.',
      `Changed: crate shelf menu rows: spot, then name or top ${numberWord(CRATE_KINDS_SAID)} kinds with counts; things / room.`,
      'Fixed: right-click ▸ rows: note shown; rows of one label open apart.',
    ],
  },
  {
    n: 311,
    day: '2026-10-25',
    lines: () => [
      'Fixed: on a foundation: wagon, driver, placed furniture, other players and creatures drawn on its top. Was: on the ground under it.',
      'Fixed: foundation poured in water: dry floor, no swimming. A pool dug in one: water.',
    ],
  },
  {
    n: 312,
    day: '2026-10-25',
    lines: () => [
      'Added: Skills window, Mining: hardest ore, time per action, mine success.',
      `Changed: gem found while working: "${gemFound('Ruby', 34)}" Was: a sentence.`,
    ],
  },
  {
    n: 313,
    day: '2026-10-25',
    lines: () => [
      `Changed: trees drawn solid, as maples: birch, cedar, willow, cherry, apple, pear, plum, peach, apricot, quince, fig, lemon, olive, pomegranate. Own shape from each of the ${num(TURNS)} camera turns; lit by the sun, ${num(SUN_STEPS + 1)} lights a day; shade on the ground away from the sun.`,
    ],
  },
  {
    n: 314,
    day: '2026-10-25',
    lines: () => [
      `Changed: bushes drawn solid, as trees: ${[...BUSH3D_SPECIES].map((b) => BUSH_DEFS[b].name.replace(/ bush$/, '').toLowerCase()).join(', ')}. Own shape from each of the ${num(TURNS)} camera turns; lit by the sun, ${num(SUN_STEPS + 1)} lights a day; shade on the ground away from the sun.`,
      `Changed: rose bush flowers: ${FLOWER_COLOURS.find((c) => c.petal === BUSH_DEFS.find((b) => b.name === 'Rose bush')?.flowers)?.name ?? 'pink'}.`,
    ],
  },  {
    n: 315,
    day: '2026-10-25',
    lines: () => [
      `Changed: tree and bush sway: a step every ${(SWAY_MS / 1000).toFixed(2)} s.`,
      `Changed: rose arch ${recipeBill('make_rose_arch')}; stone rose arch ${recipeBill('make_stone_rose_arch')}.`,
    ],
  },
  {
    n: 316,
    day: '2026-10-25',
    lines: () => [
      'Added: tile window, hover, right-click head: fish catchable here and QL cap; forage, botanize: ready, or wait left; fruit, bush: season time left, wait left, QL cap; sprout wait; wildflowers; grass, moss, reeds cut: wait left.',
      'Added: menu odds and QL cap: Forage, Botanize (passes, find %), Fish (stay on %), Drag the net, Mine, Cut down, Collect, Pick sprout, Pick fruit, Cut (bush), Pick flowers, Investigate (find %).',
      `Changed: picked-over refusals end "${readyIn(FORAGE_COOLDOWN - 50)}" Was: "Try later."`,
      `Fixed: picked-over spots shown as ready. Wait: ${num(FORAGE_COOLDOWN / 60)} min, sprout ${num(SPROUT_COOLDOWN / 60)} min.`,
      `Added: field hover: ripe in, harvest QL cap; ripe fields marked ripe. Fixed: field info: untended harvest ${num(cropYield(0).produce)}, tended every stage ${num(cropYield(RIPE).produce)}. Was: "only the seed".`,
    ],
  },
  {
    n: 317,
    day: '2026-10-25',
    lines: () => [
      `Added: Wildermon window, Care tab, opened first. Needs, worst first: ${listed(NEED_KINDS.map((k) => NEED_LABEL[k].toLowerCase()))}; hurt under ${percent(HURT_AT)} health, hungry under ${percent(HUNGRY_AT)} fed, care under ${percent(CARE_WANTING_317)}. Fix per row: feed, brush, fit gear, pair. Herd: fed, rest, health and care meters; size, job, idle and needs filters. Bulk: Feed hungry, Brush, Assign selected. Beds by size against workers. Gear Fit and Remove in its menu.`,
    ],
  },
  {
    n: 318,
    day: '2026-10-25',
    lines: () => [
      `Added: cottage pie (cooking ${RECIPE_BY_ID.get('make_cottage_pie')?.difficulty ?? 0}, clay bowl, lit fire): ${recipeBill('make_cottage_pie')}; makes ${RECIPE_BY_ID.get('make_cottage_pie')?.count ?? 1}, ${Math.round((itemDef('cottage_pie').food ?? 0) * 100)}% food each.`,
    ],
  },
  {
    n: 319,
    day: '2026-10-25',
    lines: () => [
      'Fixed: a kept stack put in a bag, chest or counter and taken back stays kept, part or whole. Loose stacks taken back join a kept stack first.',
      'Fixed: a kept stack shown loose when two actions were answered out of order.',
    ],
  },
  {
    n: 320,
    day: '2026-10-25',
    lines: () => [
      `Added: Market window, Board and Prices tabs: Find. Every priced thing on every stall and shop counter: QL, silver each, % under or over the ${SALE_DAYS}-day average, stall, location, distance. Sort: price each, QL, distance.`,
      `Added: per row: Walk, Pin (map mark, market colour), Buy within ${COUNTER_REACH} tiles of the counter.`,
      'Added: away from a totem or mailbox: last board read this session, and the nearest settlement totem with Walk and Pin.',
      `Added: price History: last ${SALES_SHOWN} sales of a thing: when, how many, QL, silver each. Order: buy-order form at its ${SALE_DAYS}-day average. Prices: average QL.`,
      'Added: map: a square at every stall and shop counter on the last board read; yours hollow.',
      'Changed: Market board: each thing with its QL, and silver each for a stack.',
    ],
  },
  {
    n: 321,
    day: '2026-10-25',
    lines: () => [
      'Added: Settlement window tabs: Ranks, Workers, Visitors. Settlement tab: citizens, ranks, workers, unfed, specialties and visitors, each a click from its tab.',
      `Added: Ranks tab: every rank's permissions on one grid, a column a rank, a row a permission; one click gives or takes. Was: open a rank, then tick.`,
      `Added: Workers tab: each worker fed and unfed in (${timeWords(UPKEEP_FOR)} at work without a meal: task pace ${percent(UNFED_PACE)}), soonest first; each task's workers against ${SPECIALTY_AT} for a specialty (task speed +${percent(SPECIALTY_BONUS)}), with your wildermon that would add to it and Assign; guards; orders.`,
      `Added: Visitors tab: everybody not a citizen who came onto the settlement, by the hour: last hour, hours seen; kept ${VISIT_KEEP_DAYS} days. Rank permission: ${POWER.visitors.label}.`,
      `Fixed: settlement orders (${ORDER_STANCES.map((st) => STANCE_NAMES[st]).join(', ')}) changed nothing on the island. Now every settlement worker, the founder's and the citizens', and every one assigned after. Rank permission: ${POWER.orders.label}.`,
    ],
  },
  {
    n: 322,
    day: '2026-10-26',
    lines: () => [
      `Added: plans over an area, max ${PLAN_AREA_MOST} pieces: Plan walls all round, Plan floor: every tile (a storey), Plan roof: every tile, Plan building over an area, Add an area, Extend over an area (a rectangle to the cursor). Ghost of every piece first, red where refused.`,
      'Added: plan bar: materials summed over the plan; Need, Carried, Stored (crates on its tiles, stores within building reach), Short; refusals counted. Plan or Cancel (Esc).',
      `Added: Undo last plan (Ctrl+Z, bar or menu), ${num(PLAN_UNDO_SECONDS / 60)} min: every piece still yours taken down as Remove wall, Remove floor, Remove from plan; delivered materials as those give back.`,
      'Changed: storey mode: a roof is its own storey. Pinned there: roof drawn, unplanned roof tiles marked out, pitched roofs picked on their slopes, no walking onto one; roof work on that storey only.',
    ],
  },
  {
    n: 323,
    day: '2026-10-25',
    lines: () => [
      `Changed: loading bar in phases, each its share of the bar: ${BOOT_PHASES.map((p) => `${p.label} ${percent(p.share)}`).join(', ')}. Moves only as each phase does its work; time per phase listed under it.`,
      `Added: loading waits for the trees within ${NEAR_REACH} tiles to be made, up to ${dur(TREE_WAIT_MS / 1000)}.`,
      'Changed: loading: sign-in, island ask and map chart side by side; pack and roster side by side.',
      `Changed: coming back after the live connection was cut: socket reopened at once (was: after its backoff, up to ${dur(10)}); channels rejoined, no rejoin of the island; only what changed read: land history, lines, pack, roster.`,
      `Added: live connection cut while in front: picked up within ${CUT_POLL_MS} ms. Was: changes missed until the ${dur(RECONCILE_EVERY)} reconcile. "${RECONNECTING}" after ${dur(CUT_QUIET_MS / 1000)}; tried again after ${dur(RECONNECT_RETRY_MS / 1000)}, doubling to ${dur(RECONNECT_RETRY_MOST_MS / 1000)} (was every ${dur(3)}).`,
    ],
  },
  {
    n: 324,
    day: '2026-10-25',
    lines: () => [
      `Added: Settings, Graphics: Low-end. Fast, plus solid trees (${TREE3D_SPECIES.size} kinds) and bushes (${BUSH3D_SPECIES.size} kinds) flat, frame limit ${LOW_POWER_FPS}/s, ${FAST_DPR} pixel per screen pixel, no wakes or work dust. Phone Low power: the same.`,
      'Added: Settings, Motion: System, Reduced, Full. Reduced: no tree, bush or flower sway; no marker bob or pulse; steady firelight; interface transitions and animations instant.',
      `Added: Settings, Text size presets: ${UI_SIZE_PRESETS.map(([v, name]) => `${name} ${Math.round(v * 100)}%`).join(', ')}.`,
      'Added: non-colour marks: hostile marker stacked while it hunts you; station ring fuel arc dashed while cold; Social ● ashore, ○ away.',
      `Changed: Market key: ${keyName(BIND_BY_ID.get('win_market')?.keys[0] ?? '')} (was U, shared with Stores; U opened Stores only).`,
      'Added: Settings, Keys: ↺ per row, restores its default keys (Esc, Backspace, Delete included). Stop cancels placing on its bound key. Key names in Settings, status panel and shopping list: as bound.',
    ],
  },
  {
    n: 325,
    day: '2026-10-25',
    lines: () => [
      "Fixed: other players' wildermon drawn and named at their own level and stage (was level 1, first stage).",
      `Fixed: Change tile on packed dirt: "${PACKED_FIRST}"`,
      `Changed: small cart ${recipeBill('make_cart')} (no nails).`,
    ],
  },
  {
    n: 326,
    day: '2026-10-26',
    lines: () => [
      'Fixed: a go whose tool, materials or target went after the job was asked for: logged with its job and why, e.g. "Eat: It is gone." (was not logged); one with no reason logged as "<job>: nothing done."',
      'Changed: a run stopped for a refusal names its job: "Dig: Need a shovel. Left: 4."',
      'Added: Stop and walking off logged: "Stopped digging. Queue cleared: 2 actions.", "Stopped digging. Queue held: 3."',
      `Fixed: lines missing from the event log when another line came first: every line kept by its number, and the island asked again for lines up to ${SAID_LAG_MS / 1000} s late.`,
      'Fixed: an ask the island raised on (too many requests, a bad request): logged as "Not done: <reason>" (was not logged).',
    ],
  },
  {
    n: 327,
    day: '2026-10-26',
    lines: () => {
      const d = SPECIES.relka, [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats.`,
        `Each stage: own model, animations and voice. Stage 2: ${stageSays(1)}; stage 3: ${stageSays(2)}.`,
        `Added: stage 3 skill: ${two.name} ${perkSays('relka')}.`,
        `Changed: butchered, ${d.name} line gives no fur.`,
      ];
    },
  },
  {
    n: 328,
    day: '2026-10-26',
    lines: () => [
      `Added: lavender arch (${skillOf('make_lavender_arch')}: ${recipeBill('make_lavender_arch')}); stone lavender arch (${skillOf('make_stone_lavender_arch')}: ${recipeBill('make_stone_lavender_arch')}). ${furnitureDef('lavender_arch').w} subtiles across; walk-through. ${LAVENDER_RULE}`,
    ],
  },
  {
    n: 329,
    day: '2026-10-26',
    lines: () => [
      `Changed: stumps drawn solid: ${num(STUMP3D_SPECIES.size)} tree kinds, each its own bark and foot. Own shape from each of the ${num(TURNS)} camera turns; lit by the sun, ${num(SUN_STEPS + 1)} lights a day; shade on the ground away from the sun. Size: by the tree that stood there.`,
      'Changed: stumps: moss on the rim outside summer (kinds with mossy bark); snow on top in winter.',
      `Changed: felled logs on the ground drawn solid: 1 to ${num(LOGS_DRAWN)} by count, in their kind's bark; on a stump's tile, beside the stump. Anything else on the tile: the heap.`,
      'Changed: Graphics, Low-end: stumps and felled logs flat.',
    ],
  },
  {
    n: 330,
    day: '2026-10-26',
    lines: () => {
      const herbs = CROP_LIST.filter((c) => c.look === 'herb').map((c) => c.name.toLowerCase());
      return [
        `Changed: fields drawn solid: ${num(CROP_LIST.length)} crops, ${num(CROP_STAGES)} stages each. Own shape from each of the ${num(TURNS)} camera turns; lit by the sun, ${num(SUN_STEPS + 1)} lights a day; plant shade on the furrows. ${num(FIELD_LAYOUTS)} layouts of a tile.`,
        'Changed: fallow field: ridges and furrows. Winter: snow in the furrows (none under glass). Ripe grain: gold, with awns.',
        `Changed: herbs each their own shape and colour: ${listed(herbs)}.`,
        'Changed: field on a slope: laid on the slope. Field edge against other ground: a lip of turned soil.',
        "Changed: planter plants: the field's.",
        'Changed: Graphics, Low-end: crops flat, fallow fields bare.',
      ];
    },
  },
  {
    n: 331,
    day: '2026-10-26',
    lines: () => [
      `Changed: water colour by depth: ${num(WATER_STOPS.length)} colours, shallow to deep, blended across each tile from its corners.`,
      `Changed: foam line on every shore: up the shore ${SURGE_UP} tile and back every ${SURGE_PERIOD} s on sand, rock ${percent(SHORE_ROCK)} of that. Wet band: ${WET_SAND} tile up sand, ${WET_ROCK} up rock.`,
      `Changed: sea drawn once under the ground, its picture painted ${num(SWELL_RATE)} times a second. Boat wake: foam.`,
      'Changed: remembered sea: grey, still. No swell under decks. Sea-floor weed: seen through deep water.',
    ],
  },
  {
    n: 332,
    day: '2026-10-26',
    lines: () => [
      'Changed: every go of a job checked again before it is done: tool, materials, target, stamina and reach. Refused: not done, no stamina spent, logged as "<job>: <reason> Left: <goes>.", queue goes on (was done anyway). Fights: unchanged.',
      `Changed: storey jobs (${[...new Set([...STOREY_JOBS].filter((id) => !SCRUBS_LATER.has(id)).map((id) => ACTION_BY_ID.get(id)?.label).filter((l): l is string => !!l))].join(', ')}): done on the storey asked on (was the storey being worked when the go came).`,
    ],
  },
  {
    n: 333,
    day: '2026-10-26',
    lines: () => [
      ...(['ulva', 'dowse', 'siffa'] as const).map((id) => `Changed: ${SPECIES[id].name}: settlement task ${GATHER_DO[SPECIES[id].gathers!]}.`),
      `Changed: ${SPECIES.ulva.name}: no longer guards; wild, no longer hunts on sight. ${SPECIES.dowse.name}: no longer prospects. ${SPECIES.siffa.name}: no longer pans.`,
      `Changed: settlement workers need no tools in the stores: no ${listedOr(workerSkipsTools())}. Stations still needed.`,
    ],
  },
  {
    n: 334,
    day: '2026-10-26',
    lines: () => [
      `Changed: Put all in, Take all of a kind, rack fill: ${ACT_MANY_MOST} stacks an ask (was 1 a stack, all at once: past the request limit refused, "Too many requests"). Log: 1 line an ask: moved, did not fit, refused.`,
      'Fixed: island stalls: the clock leaves a body or wildermon in use to the next round (was: waited for it, everybody with it). Guards look round for what hurt somebody: those few only (was: every wild creature).',
    ],
  },
  {
    n: 335,
    day: '2026-10-26',
    lines: () => ['Changed: storey arrows and the wall cutaway: on the toolbar (was: right edge).'],
  },
  {
    n: 336,
    day: '2026-10-26',
    lines: () => [
      `Fixed: work log of settlement workers making into the stores (${(['dowse', 'ulva', 'rippa', 'simma'] as const).map((id) => SPECIES[id].name).join(', ')} and the rest): handled counts what each cycle made (was: cycles only).`,
    ],
  },
  {
    n: 337,
    day: '2026-10-26',
    lines: () => [
      // As it was then: the second stage on (`STOKE_SMELTS_AT` was 1).
      `Changed: ${SPECIES.embra.stages![0].name} and ${SPECIES.embra.stages![1].name}: ${STOKE_SMELT_SAYS}`,
      `Changed: stokers: ${STOKE_SAYS} Pieces a trip: whole pieces that fit only (was: at least 1, past full). Also fuel ovens and braziers.`,
      `Changed: tar: fuel, ${FUEL_VALUES_337.tar} seconds a piece.`,
    ],
  },
  {
    n: 338,
    day: '2026-10-26',
    lines: () => [
      `Fixed: most fuel a fire holds: ${FIRE_CAPACITY_338} seconds, an oven ${OVEN_CAPACITY}, on the island as shown (was: island held less).`,
    ],
  },
  {
    n: 339,
    day: '2026-10-26',
    lines: () => [
      'Fixed: trees and bushes: no pale disc at the foot; shade runs to the trunk.',
    ],
  },
  {
    n: 340,
    day: '2026-10-26',
    lines: () => [
      `New: first join: pick one of the ${num(RUNESTONES.length)} Runestones; you start ${num(START_GAP)} tiles from it (was: the island's spawn).`,
    ],
  },
  {
    n: 341,
    day: '2026-10-26',
    lines: () => ['Fixed: altar casts (Light of the dawn and the rest): cast where you stand at the altar (was: "too far" from its far side).'],
  },
  {
    n: 342,
    day: '2026-10-26',
    lines: () => [
      'Fixed: maples and shrivelled maples: one trunk on a buttressed foot, limbs grow out of it (was: roots and limbs as separate pieces clipped through each other).',
    ],
  },
  {
    n: 343,
    day: '2026-10-26',
    lines: () => {
      const stitch = CLASS_SPELL_BY_ID.get('chirurgeon_quick_stitch')!;
      return [
        `Fixed: ${stitch.name}: deepest wound depth ×${Number((1 - stitch.fx.close).toFixed(2))}; log: wound, depth before → after `
          + '(was: any bleeding or gone-bad wound first, however light).',
      ];
    },
  },
  {
    n: 344,
    day: '2026-10-26',
    lines: () => ['Changed: Runestone picker: a picture of each stone.'],
  },
  {
    n: 345,
    day: '2026-10-26',
    lines: () => ['Fixed: wagons, smelters, kilns, anvils and other pieces on a slope: no longer cut off by the ground in front.'],
  },
  {
    n: 346,
    day: '2026-10-26',
    lines: () => [
      `New: on death: respawn at one of the ${num(RUNESTONES.length)} Runestones (${num(START_GAP)} tiles from it) or next to the token of a settlement `
        + 'you founded or are a member of; distance in tiles from your body on each (was: the island\'s spawn, still the default).',
    ],
  },
  {
    n: 347,
    day: '2026-10-26',
    lines: () => ['Changed: pools, ponds and lakes not joined to the sea: still edge, no foam, waves or wet band.'],
  },
  {
    n: 348,
    day: '2026-10-26',
    lines: () => ['Fixed: hover boxes over the world stop after a while (was: gone until reload after an item left the pack or a store under the pointer; '
      + 'a pinned Tile i note now closes on a press anywhere else).'],
  },
  {
    n: 349,
    day: '2026-10-26',
    lines: () => ['Fixed: fences, gates and half walls on a shore or waterway border: allowed where both corners of the border are at or above '
      + 'the water (was: \'Not in water.\' when either tile beside it had water).'],
  },
  {
    n: 350,
    day: '2026-10-26',
    lines: () => [
      `Changed: beds: Sleep (any hour) logs you off; sleep bonus +${sleepHm(3600 * SLEEP_BONUS_RATE)} per hour asleep (QL +${percent(1 / SLEEP_BONUS_QL)} per point), `
        + `max ${sleepHm(SLEEP_BONUS_CAP)}; on: skill gain ×${SLEEP_BONUS_MULT}, drains in real time (Skills window, status panel, ${defaultKey('sleep_bonus')}); replaces rest.`,
    ],
  },
  {
    n: 351,
    day: '2026-10-26',
    lines: () => [
      'Fixed: walls: corners, caps and window joins close cleanly: one stone where two caps meet, at corners, T-junctions and garden wall corners; '
        + 'no hole at the corner of a storey set back; a pilaster\'s head level with the caps, in their stone '
        + '(was: caps overlapped, gaps at corners, a pale strip down corners).',
    ],
  },
  {
    n: 352,
    day: '2026-10-27',
    lines: () => ['Fixed: ponds: water meets the bank at every edge and corner; ground above the water shaded by its own slope '
      + '(was: a rock-coloured gap between the water and the land at the near edges and corners).'],
  },
  {
    n: 353,
    day: '2026-10-27',
    lines: () => ['Changed: work post fallen, pulled up or stood down: its worker goes, first that applies: empty wildermon crate in your pack; follows you, set down beside you; '
      + 'your settlement, if a working slot is free; wild (was: followed you from the post, left where it stood; settlement over its worker cap).'],
  },
  {
    n: 354,
    day: '2026-10-27',
    lines: () => [`Fixed: long walks: a click over ${TRAVEL_LEG} tiles away walked in legs, as a map pin; a search that runs short walks as far as it got and looks again; `
      + 'a tile you cannot stand on walked to the nearest free tile beside it (was: "No path there." on most long walks).'],
  },
  {
    n: 355,
    day: '2026-10-28',
    lines: () => ['Fixed: Build bridge from here on a pinned storey\'s menu: storey to storey, roof to roof (was: on the ground\'s menu only).'],
  },
  {
    n: 356,
    day: '2026-10-28',
    lines: () => [
      'Changed: bridge and aqueduct spans built piece by piece, as a wall: each go fits any one material the span needs that is to hand '
        + '(was: refused unless every material was to hand).',
      'Changed: sand, clay, peat and tar workers (Mudlet, Sandpip, Mosskip lines) Collect off the bed, as your Collect: ground height unchanged '
        + '(was: Dig, lowering a corner, and only where a corner had soil left).',
      `Changed: bridge materials ×${BRIDGE_BILL_TIMES} per span (rope, every material, drawbridge deck; winch and aqueducts unchanged), `
        + `e.g. marble ${BRIDGES.marble.bill.map(([id, n]) => `${n} ${id.replace('_', ' ')}`).join(', ')} a lane (was: ${BRIDGES.marble.bill.map(([id, n]) => `${n / BRIDGE_BILL_TIMES}`).join(', ')}). `
        + 'Spans already set out keep their bill.',
      'Fixed: wells and fountains: water level sent as it stands now, refill included (was: as at the last draw; a drawn well read near empty, e.g. "0.00098 L stored"). '
        + 'Crafting rows: litres to one decimal.',
    ],
  },
  {
    n: 357,
    day: '2026-10-28',
    lines: () => [
      'Fixed: bridge up a storey: walked on at the storey its ends land on, under on any other, every lane '
        + '(was: outer lanes of a wide one let you down to the ground; on the ground, drawn on the deck coming in under its end).',
      'Fixed: storey pinned: a click on its bridge deck walks onto the deck (was: to the floor beside it, or "No floor on storey").',
    ],
  },
  {
    n: 358,
    day: '2026-10-28',
    lines: () => ['Fixed: a well or fountain drawn dry, refilled: water, counted toward a recipe\'s litres (was: "litres of empty", not counted).'],
  },
  {
    n: 359,
    day: '2026-10-29',
    lines: () => [`Fixed: ${SPECIES.embra.name} line: fuels only the campfires, ovens, braziers, smelters and kilns on your own settlement `
      + '(was: any within its reach, a neighbouring settlement\'s too).'],
  },
  {
    n: 360,
    day: '2026-10-29',
    lines: () => [
      'Fixed: settlement workers eat only from your own settlement\'s stores (was: from the stores of whatever settlement they stood on).',
      `Fixed: ${SPECIES.cobbe.name} line: fits only building work on your own settlement (was: any planned work within its reach, a neighbour\'s too).`,
    ],
  },
  {
    n: 361,
    day: '2026-10-29',
    lines: () => ['Fixed: settlement workers fetch from your own settlement\'s stores only (was: from any settlement you are a citizen of, however far).'],
  },
  {
    n: 362,
    day: '2026-10-29',
    lines: () => ['Fixed: settlement menu, Wildermon: your own workers only (was: a neighbouring settlement\'s workers in view too).'],
  },
  {
    n: 363,
    day: '2026-10-29',
    lines: () => {
      const d = SPECIES.wadd, [one, two] = d.stages!;
      return [
        `Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task, mount and stats.`,
        `Each stage: own model, animations and voice. Stage 2: ${stageSays(1)}; stage 3: ${stageSays(2)}.`,
        `Added: stage 3 skill: ${two.name} ${perkSays('wadd')}.`,
        `Changed: butchered, ${d.name} line gives feathers (was: fur).`,
      ];
    },
  },
  {
    n: 364,
    day: '2026-10-29',
    lines: () => ['Fixed: a mount you ride walks and runs under you (was: drawn standing still).'],
  },
  {
    n: 365,
    day: '2026-10-29',
    lines: () => [
      'Fixed: a team in the traces of a cart or wagon you drive walks with it (was: drawn standing still).',
      'Fixed: a team in the traces of a cart or wagon somebody else drives walks ahead of it, the way it goes (was: drawn standing still at the driver\'s feet).',
    ],
  },
  {
    n: 366,
    day: '2026-10-29',
    lines: () => [...['dowse', 'vesp', 'bedda'].map((id) => {
      const d = SPECIES[id], [one, two] = d.stages!;
      return `Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays(id)}.`;
    }), `Each stage: own model, animations and voice. Stage 2: ${stageSays(1)}; stage 3: ${stageSays(2)}.`],
  },
  {
    n: 367,
    day: '2026-10-29',
    lines: () => [...['siffa', 'ambra'].map((id) => {
      const d = SPECIES[id], [one, two] = d.stages!;
      return `Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays(id)}.`;
    }), 'Each stage: own model, animations and voice.', `Changed: butchered, ${SPECIES.siffa.name} line gives scales (was: feathers).`],
  },  {
    n: 368,
    day: '2026-10-29',
    lines: () => {
      const d = SPECIES.ulva, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('ulva')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },  {
    n: 369,
    day: '2026-10-29',
    lines: () => [`Fixed: ${SPECIES.cobbe.name} line: builds the walls on your settlement's edge, a wall on the line between your settlement and the next tile out (was: left them as off your settlement).`],
  },  {
    n: 394,
    day: '2026-10-30',
    lines: () => ['Changed: sign-in page: a live cove round a Runestone (birch, cherry, wildflowers, moving sea) behind a Faith-window box; Privacy Policy and Game Rules at its foot. Still frame with reduced motion.'],
  },
  {
    n: 437,
    day: '2026-11-02',
    lines: () => {
      const d = SPECIES.leecha, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('leecha')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 536,
    day: '2026-11-12',
    lines: () => [
      `New: sculpted bodies, every player: ${listed(GENDERS.map((g) => g.name))}. Flat figure: swimming, driving, seated, no WebGL2, until the bodies load. Max zoom ${SCULPTED_MAX_ZOOM}× (was ${MAX_ZOOM}×).`,
      'New: sculpted outfits: cloth (hood, shawl, tunic, trousers, boots), leather (hat, shawl, chest and arms, leggings, boots), plate (helm, mantle, chest, leggings, boots), undergarment. Enchanted pieces glow.',
      `New: animations: idle; walk; overhead swing (mining; a fight with ${listedOr(WEAPONS.filter((w) => w.twoHanded && !w.ammo).map((w) => itemDef(w.id).name.toLowerCase()))}). Other jobs, fights, meditating, emotes, casting: one placeholder gesture.`,
      `New: ${itemDef('maul').name.toLowerCase()} drawn as the Runestone Warhammer, both hands, overhead swing. ${itemDef('long_sword').name}: both hands in a fight, slash trail; on the back when wielded.`,
      `Changed: character creator. Body: ${listedOr(GENDERS.map((g) => g.name))}. Hair: ${listedOr(HAIRSTYLES.filter((h) => ['bald', 'swept', 'braid'].includes(h.id)).map((h) => h.name))}. Hair colour: hue, the whole colour wheel. Hair brightness: near black to near white, grey over its top ${percent(HAIR_FADE)}. Skin: palest to darkest.`,
      `Changed: creator preview: the sculpted body, idle, turned by ◀ ▶ or dragging; Head close-up; outfit None, Cloth, Leather or Plate, head bare.`,
      'Removed: build Neither, eyes, beards, shirt and trousers colours, swatch hair colours, other haircuts. Existing looks: the nearest body, hairstyle, hair colour and skin.',
      'Removed: Sculpted figures setting (always on).',
    ],
  },
  {
    n: 537,
    day: '2026-11-12',
    lines: () => {
      const swing = ['mine', 'chip_corner', 'mine_cellar'].map((id) => ACTION_BY_ID.get(id)?.label).filter((l): l is string => !!l);
      return [
        `New: ${itemDef('long_sword').name.toLowerCase()} blade, ${itemDef('maul').name.toLowerCase()} head and ${itemDef('pickaxe').name.toLowerCase()} head in their metal (${listed(METALS_BEFORE_VOLCANO.map((m) => m.name.toLowerCase()))}); no metal: iron.`,
        `New: ${listed(swing)}: ${itemDef('pickaxe').name.toLowerCase()} in both hands, overhead swing, in the metal of the best ${itemDef('pickaxe').name.toLowerCase()} in the pack; enchanted: glows.`,
        `New: other players at ${listedOr(swing)}: their own ${itemDef('pickaxe').name.toLowerCase()}'s metal and enchantment (was: iron).`,
        `New: ${itemDef('maul').name.toLowerCase()} on the back when wielded, head up; slash trail in a fight.`,
      ];
    },
  },
  {
    n: 538,
    day: '2026-11-12',
    lines: () => [
      `New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'bob')?.name}, ${listed(GENDERS.map((g) => g.name))}: blunt fringe cut above the brows, ends at the jaw, turned under. Leather hat: pressed under it. Plate helm, hood up: not drawn.`,
    ],
  },
  {
    n: 539,
    day: '2026-11-12',
    lines: () => {
      const tools = Object.keys(CLIP_OF_TOOL).filter((id) => CLIP_OF_TOOL[id] === 'work').map((id) => itemDef(id).name.toLowerCase());
      // the models with a head or blade tinted to its metal (src/sculpt/assets/<id>.json, `metal` materials)
      const metal = ['hammer', 'chisel', 'hatchet', 'butchering_knife', 'carving_knife', 'trowel', 'file'].map((id) => itemDef(id).name.toLowerCase());
      const jobs = (clip: string): number => [...ACTION_BY_ID.keys()].filter((id) => clipOfJob(id) === clip).length;
      return [
        `New: animation at work, one-handed strike at the bench: ${jobs('work')} jobs (${listedOr(tools)}; planning, building, improving).`,
        `New: animation at work, both hands at the bench, no tool: ${jobs('hands')} jobs.`,
        `New: ${listed(tools)} drawn in hand: the best one in the pack; enchanted: glows. Head or blade in its metal: ${listed(metal)}; no metal: iron. Other players: their own tool's metal and enchantment.`,
      ];
    },
  },
  {
    n: 540,
    day: '2026-11-12',
    lines: () => {
      const jobs = [...ACTION_BY_ID.keys()].filter((id) => clipOfJob(id) === 'ground').length;
      return [`New: animation kneeling at the ground, both hands, no tool: ${jobs} jobs (planting, sowing, foraging, picking up, traps, panning, drinking, tending a campfire).`];
    },
  },
  {
    n: 541,
    day: '2026-11-12',
    lines: () => [
      'Faster frames: other players\' bodies redrawn at most 4 a frame (1 without a graphics card); yours every frame.',
      'Faster frames: buildings: pictures cut to what is drawn; off screen: skipped.',
      'Faster island reads: crates: sent when changed; companions at heel: not sent again; things on the ground: only their set fields.',
      'Faster: workers storing a load: stores checked nearest first, first with room taken; recipes from the stores: stock counted from four columns.',
      'Changed: wildermon in a crate: hunger, health, care, fleece, lessons, pregnancy, meal bonus and bleeding paused; age counts on; checked once an island day (was: every 10 s).',
    ],
  },
  {
    n: 542,
    day: '2026-11-12',
    lines: () => [
      'New: worn armour on the sculpted body, as equipped: cloth, leather and plate (was: starter clothes on everyone).',
      `New: plate in its metal, piece by piece (${METALS_BEFORE_VOLCANO.length} metals); cloth and leather in their dye; your enchanted pieces glow.`,
      'Chain and scale: starter clothes until modelled.',
    ],
  },
  {
    n: 543,
    day: '2026-11-13',
    lines: () => [
      'New: chain and scale on the sculpted body, as equipped (was: starter clothes); chain in its metal; enchanted pieces glow.',
      'New: weapons drawn as equipped: in hand fighting, on the back or at the belt otherwise.',
      'New: one-handed weapons swung in one hand; bows drawn and loosed, quiver on the back.',
      'New: shields, tool belt, jewelled pendant and ring drawn as equipped. Pendant: over cloth and leather chests only.',
      'New: sculpted bodies seated on carts, wagons and boats and astride mounts (was: the flat figure).',
    ],
  },
  {
    n: 544,
    day: '2026-11-13',
    lines: () => {
      const tend = new Set(['offer', 'milk', 'groom', 'groom-hand', 'tack', 'lead', 'heal', 'heal-self']);
      const tended = [...ACTION_BY_ID.keys()].filter((id) => tend.has(clipOfJob(id) ?? '')).length;
      const jobs = (clip: string, not: string[] = []): number => [...ACTION_BY_ID.keys()].filter((id) => clipOfJob(id) === clip && !not.includes(id)).length;
      const name = (id: string): string => itemDef(id).name.toLowerCase();
      return [
        `New: ${name('shovel')} (${jobs('dig')} jobs), ${name('rake')} (${jobs('rake')}) and ${name('sickle')} (${jobs('reap')}) work animated on the sculpted body, tool in hand in its metal; ${name('pickaxe')} at the ground (${jobs('swing', ['mine', 'chip_corner', 'mine_cellar'])} jobs): overhead swing (was: a placeholder gesture).`,
        `New: shield block drawn on the blocker, seen by players nearby: shield arm raised for ${BLOCK_SECS} s per blocked blow.`,
        'New: Wave and Hop animated on the sculpted body (was: a placeholder gesture). Both hands full: a nod.',
        `New: animation tending a wildermon and healing on the sculpted body: ${tended} jobs (taming, feeding, milking, grooming, tacking, gear, mounting, hitching, breeding, treating; dressing your own wounds), brush drawn in hand (was: a placeholder gesture).`,
        `New: hit reaction drawn on the body struck, seen by players nearby: ${FLINCH_SECS} s per landed blow; flash ${FLINCH_LIT * 1000} ms, off under less motion.`,
        `New: animation at the quern, grinding: ${jobs('quern')} jobs; pressing: ${jobs('press')}. Stirring a pot, bowl or jar: ${jobs('stir')}. Cooking on a skewer at a fire: ${jobs('roast')}. Frying: ${jobs('fry')} (was: a placeholder gesture).`,
        `New: sawing and fishing animated on the sculpted body: ${jobs('saw')} jobs at the saw, ${jobs('fish')} with the fishing rod, ${jobs('net')} with the fishing net; the tool drawn in hand (was: a placeholder gesture).`,
        'New: sculpted bodies swimming and treading water (was: the flat figure).',
        'Changed: leaching lye and filling a barrel: both hands at waist height (was: a placeholder gesture).',
        'New: sleeping, eating, drinking, praying and meditating animated on the sculpted body (was: a placeholder gesture).',
        `New: Effects setting (Settings, Performance): All, Fewer (${percent(FEWER_SHARE)} of particles, no lights), Off.`,
        'New: sparks off a one-handed blow, in the weapon\'s metal; gold motes off an enchanted one. Chips off a pick: in the stone struck; earth off other ground.',
        `Effects: at most ${percent(ACTION_SHARE)} of the ${MOST_PARTICLES} particles shared with spells; spells first.`,
        `New: handwork animated on the sculpted body (was: a placeholder gesture): sewing ${jobs('sew')} jobs, brushing a wall ${jobs('brush-wall')}, a floor ${jobs('brush-floor')}, an item in hand ${jobs('brush-item') + jobs('brush-cloth')}, rope-making ${jobs('rope')}.`,
      ];
    },
  },
  {
    n: 545,
    day: '2026-11-13',
    lines: () => [
      `New: block effects. Metal shield: ${BLOCK_SPARKS} sparks in its metal, ring glint. Wooden shield: ${SPLINTERS} splinters, dust. Deflect held: streak of light to the attacker (your own blocks).`,
      `New: blow landing effects, up to ${HIT_PUFF} particles at the body part struck, on the attacker's side, by the armour there: plate and scale, sparks in its metal; chain, glints; leather, dust; cloth or none, fluff.`,
      `New: two-handed blows in a fight: ${HIT_STOP_HEAVY} ms hold of striker and struck (off with Motion reduced or Effects Off); dust ring ${SHOCK_REACH} tiles; crack on stone, ${CRACK_SECS} s.`,
      `New: bow: string flicker ${TWANG_SECS * 1000} ms after the loose; streak along the arrow's flight ${STREAK_SECS * 1000} ms; enchanted bow: ${SPIRAL_MOTES} gold motes in a spiral.`,
      `New: enchanted weapons: ${RUNE_SHARES.length} runes off the slash trail a blow.`,
      `Effects on Fewer: ${percent(FEWER_SHARE)} of particles; Off: none. Without a graphics card: blocks, blows landing and one-handed sparks only.`,
    ],
  },
  {
    n: 547,
    day: '2026-11-13',
    lines: () => [
      'New: Animations setting (Settings, Performance): On, Off. Off: bodies and creatures in one pose per state (standing, seated, treading water, asleep, meditating, praying), '
        + 'glided while moving, redrawn only on a change of look, gear, facing or state; water, trees, bushes, flowers, smoke, fire, lights, wakes, dust, cloth and spells\' lingering effects held still; '
        + 'Effects off; no hit flash on bodies.',
    ],
  },
  {
    n: 546,
    day: '2026-11-13',
    lines: () => [
      `New: swimming effects: ${SPLASH_DROPS} drops a hand at the catch, ${RECOVER_DROPS} as it comes forward; ${FLICK_DROPS} drops off a hand at the breath; wake behind other swimmers.`,
      `Changed: rings treading water: 2 at each hand, each sweep, ${TREAD_RING_SECS} s (was: rings round the body).`,
      `New: fishing rod: line and float drawn out on the water from the cast to the reel-in; ring off the float every ${BOB_RINGS[0]}–${BOB_RINGS[1]} s; float jerked up at the strike. Other players' float: ${AHEAD} tiles ahead.`,
      `New: your own catch: ${CATCH_DROPS} drops at the float, fish in the air to you ${CATCH_SECS * 1000} ms, glints by day. Shown when the catch is reported, at the end of the cast.`,
      `New: fishing net: ${LIFT_DROPS * NET_LIFT.length} drops off the net as it is lifted, ${SHAKE_DROPS} at each of ${NET_SHAKES.length} shakes.`,
      `New: rowing under way: ${OAR_DROPS} drops a blade at the catch; whirl pair a blade a stroke, ${SWIRL_SECS} s.`,
      'Without a graphics card: swimming strokes\' splashes, rings treading water, the float\'s strike and a catch only.',
    ],
  },
  // The crafting window's preview (`craftpreview.ts`) and its search's order (`recipeRank`).
  {
    n: 620,
    day: '2026-11-14',
    lines: () => [
      'New: Crafting window: preview of a recipe\'s result: row clicked, or pointed at.',
      'Preview: furniture, stations, posts, traps, carts, wagons, boats: set down, turning, by day.',
      'Preview: worn gear on your figure, nothing else worn; weapons in a fight; tools at their job; loaf, candle, lantern alone.',
      'Preview: in the row\'s chosen material, kind or pattern; changes with it.',
      `Preview: at most ${PREVIEW_FPS} frames a second. Animations Off, less motion, or no graphics card: one still frame.`,
      `Changed: Crafting search: recipes making what was typed first, under ${MAKES_SECTION}: exact name, then name start, then name contains; moulds by what they cast. Pinned and Recent hidden while searching.`,
    ],
  },
  // The Path renamed the Guiding Light (`src/game/path.ts`).
  {
    n: 623,
    day: '2026-11-15',
    lines: () => [
      'Renamed: Path → Guiding Light.',
    ],
  },
  // Obsidian gear and obsidian glass (`gear.ts` OBSIDIAN_PIECES, `recipes.ts` KNAPPED, `building.ts` OBSIDIAN_GLASS).
  {
    n: 617,
    day: '2026-11-14',
    lines: () => {
      const C = ARMOUR_CLASSES, glass = MATERIAL_BY_ID.get(OBSIDIAN_GLASS);
      return [
        `New: obsidian armour, ${listed(OBSIDIAN_PIECES.map((id) => `${itemDef(id).name.toLowerCase()} (${recipeBill(`make_${id}`)})`))}: platesmithing at an anvil, hammer.`
          + ` Soak ${pct(C.obsidian.soak)} (plate ${pct(C.plate.soak)}, scale ${pct(C.scale.soak)}); ${armourSays('obsidian')}; full set burden ${pct(C.obsidian.burden)} (plate ${pct(C.plate.burden)}).`,
        `New: knapped obsidian, chisel, stonecutting: ${listed(Object.keys(KNAPPED).map((id) => `${itemDef(id).name.toLowerCase()} (${recipeBill(knapRecipeId(id))})`))}.`
          + ` Obsidian: ${OBSIDIAN_MATERIAL.note.toLowerCase()}`,
        `New: obsidian glass, solid wall (${wallBill(OBSIDIAN_GLASS)}) or floor; trowel, masonry; ${glass?.storeys ?? 0} storeys; opacity ${pct(OBSIDIAN_GLASS_OPACITY)}; sight passes through.`,
        'New: obsidian pieces, tools and weapons improved with obsidian; chisel and hammer.',
        'New: models: obsidian set; knapped heads and blades; obsidian glass walls and floors.',
      ];
    },
  },
  // Volcano Isle's lava and heat (`lava.ts`).
  {
    n: 616,
    day: '2026-11-14',
    lines: () => [
      `New: lava on Volcano Isle: a labyrinth ${LAVA_RADIUS} tiles round the caldera, on its land; ${LAVA_DESIGNS} designs, a new one at each daily reset, never twice running; corridors ${LAVA_CELL} tiles wide; on the map.`,
      `${LAVA_PATHS} ways in, about ${Math.round(360 / LAVA_PATHS)}° apart, each the only way through to the heart (${LAVA_HEART} tiles round the caldera, no lava); every other corridor ends.`,
      `Changed: seryll lies in the labyrinth's heart only, on ${percent(SERYLL_HEART)} of its dry ground (was: anywhere on Volcano Isle).`,
      `On lava: health −${percent(LAVA_BURN)}/s; no digging, building, setting down or founding; no creature steps on it. Never on a settlement, a road, a building or anything set down.`,
      `New: heat meter (hud, Volcano Isle): +${percent(HEAT_FILL)}/s at ${metres(LAVA_BAND.foot)} m and up, ×${HEAT_NEAR} beside lava; full: health −${percent(HEAT_BURN)}/s; below: −${percent(HEAT_DRAIN)}/s.`,
      `Heat fill: ×${1 - HEAT_SCALE} per dragon-scale piece; −${percent(HEAT_ICE)} × strength per ice-infused piece (ice now infuses armour); ${itemDef(COOLING_DRAUGHT).name} (alchemy; mint, water, ice mote): heat −${percent(DRAUGHT_DROP)}, fill ×${DRAUGHT_FILL} for ${DRAUGHT_SECS / 60} min.`,
    ],
  },
  // The level shown while set: the HUD's chip and the corners' marks (`Hud.drawLevel`, `Renderer.drawLevelMarks`).
  {
    n: 621,
    day: '2026-11-15',
    lines: () => [
      'New: status panel Level chip while a level is set: its height; × clears it (Clear level).',
      `New: corner marks while a level is set, up to ${LEVEL_REACH} corners from the cursor's corner (no cursor: yours): green at the level, amber above (stem down), blue below (stem up).`,
      'New: ring at the corner the level was set at, set from this browser.',
      'Fixed: help: Set level here, Clear level (was: Take the level here, Clear the level).',
    ],
  },
  // Trade and class icons before players' names (`badges.ts`, `../../render/emblems.ts`).
  {
    n: 619,
    day: '2026-11-14',
    lines: () => {
      const trades = CLASSES.filter((c) => c.kind === 'craft').length;
      return [
        `New: name icons: trade (round stone, ${trades}), class (shield, ${CLASSES.length - trades}), before player names: chat lines, names over players, Social lists. Hover: trade or class name.`,
        'New: Settings, Interface: Name icons, On.',
      ];
    },
  },
  // The obsidian pieces (`obsidian.ts`).
  {
    n: 618,
    day: '2026-11-14',
    lines: () => {
      const made = (id: string): string => `${itemDef(id).name} (${skillOf(`make_${id}`)}; ${pieceBill(id)})`;
      const chimeStill = Math.round(CHIME_STILL * 100);
      return [
        `New: ${made(BLACK_LANTERN)}: ${LANTERN_CANDLES} candle; lit, light ${BLACK_LANTERN_REACH} tiles at night.`,
        `New: ${made(OBSIDIAN_THRONE)}: seats ${THRONE_SEATS}, its settlement's founder only; Examine: the settlement's level, citizens and workers, now.`,
        `New: ${made(OBSIDIAN_OBELISK)}: named, up to ${CAIRN_NAME_MAX} characters; glint ${glintWords()}.`,
        `New: ${made(DRAGON_FOUNTAIN)}: a fountain: a well of ${furnitureDef(DRAGON_FOUNTAIN).well} litres, the foot of an aqueduct.`,
        `New: ${made(SHARD_GARDEN)}: decor, ${furnitureDef(SHARD_GARDEN).w} by ${furnitureDef(SHARD_GARDEN).h} subtiles.`,
        `New: ${made(OBSIDIAN_VASE)}: ${VASE_HOLDS} wildflowers, fresh ${VASE_FRESH} days.`,
        `New: ${made(LAVA_LAMP)}: light ${LAVA_LAMP_REACH} tiles at night, always on.`,
        `New: ${made(OBSIDIAN_CHIME)}: hung; silent under ${chimeStill}% wind; volume ×${GLASS_CHIME_LEAST} at ${chimeStill}%, rising evenly to ×${glassChimeLoud(FULL_WIND)} at ${Math.round(FULL_WIND * 100)}%.`,
        `New: ${made(OBSIDIAN_BUST)}: a citizen of its settlement, head and hair.`,
        `New: ${made(SHARD_PATH)}: along one side of a tile, one a side, any length; decor.`,
        `New: ${made(EMBER_ORB)}: light ${ORB_DAY_REACH} tile by day to ${ORB_NIGHT_REACH} at full night.`,
      ];
    },
  },
  // Volcano Isle, part one (`volcano.ts`): its monsters, obsidian, a seryll vein's summons, sulfur, fire-tempered steel.
  {
    n: 615,
    day: '2026-11-14',
    lines: () => {
      const named = (id: string): string => SPECIES[id].name.toLowerCase();
      return [
        ...VOLCANO_KINDS.map((id) => {
          const d = SPECIES[id];
          const k = LAIR_KINDS.find((x) => x.species === id)!;
          return `New: ${named(id)}, ${volcanoName()} only: health ${d.health}, blow ${d.attack}, speed ${d.speed}`
            + `${d.blinds ? `; blow that lands: your hit chance ×${ASH_BLIND_HIT}, ${ASH_BLIND_SECS} s` : ''}${d.fireproof ? '; burns: no damage' : ''}`
            + `${d.frostWeak ? `; ${listed(ICE_WEAPON_ENCHANTS)} on the weapon: damage ×${FROST_WEAK}` : ''}. `
            + `${k.name} ×${k.count} (${SITE_SAYS[k.site]}): garrison ${garrisonSays(k, (s) => SPECIES[s]?.name ?? s)}; boss ${bossSays(k, d.name)}; restock ${restockSays(k)}; `
            + `hoard: ${hoardSays(k, itemDef(k.trophy).name, itemDef(BOOKS[hoardBook(k)].item).name)}.`;
        }),
        `New: obsidian, butchering a monster killed on ${volcanoName()}: ${listed(MONSTER_KINDS.map((id) => `${named(id)} ${obsidianOf(id)}`))}, times the butchering share. None elsewhere.`,
        `New: seryll vein on ${volcanoName()}: ${summonSays(VOLCANO_KINDS.map(named))}.`,
        `New: sulfur: butchering ${listed(MONSTER_KINDS.filter((id) => SPECIES[id].butcher.sulfur).map((id) => `${named(id)} ${SPECIES[id].butcher.sulfur}`))}; mining slate on ${volcanoName()}, ${percent(SULFUR_SLATE)} a go.`,
        `New: ${FIRE_STEEL_NAME.toLowerCase()}: ${recipeInputsSaid(FIRE_STEEL_RECIPE)} at a smelter on ${volcanoName()} only. Weapons and tools of it: improve QL cap +${FIRE_STEEL_CAP} over your skill.`,
      ];
    },
  },
  // Trees and wildermon back on the Northeast Tundra (`regions.ts`, `tools/move-ground.ts`).
  {
    n: 614,
    day: '2026-11-14',
    lines: () => [
      'Changed: Northeast Tundra: trees grow and seed (was: treeless).',
      'Changed: Northeast Tundra: wildermon wild by habitat and season, as on every island (was: none).',
      'Changed: islands founded before today: Northeast Tundra trees back on tiles nobody has changed.',
    ],
  },
  // The adornments (`adorn.ts`).
  {
    n: 613,
    day: '2026-11-14',
    lines: () => {
      const made = (id: string): string => `${itemDef(id).name} (${skillOf(`make_${id}`)}; ${pieceBill(id)})`;
      return [
        `New: ${made(LILY_POND)}: botanizing on or beside it, the water's-edge finds (${watersideWords()}); up to ${POND_LILIES} water lilies.`,
        `New: ${made(IVY_PANEL)}: on a wall; its wall's ivy full in ${IVY_PANEL_DAYS} days; worker scrubs skip that wall. Clear the ivy: ${IVY_CUTTINGS} ivy cutting a wall.`,
        `New: ${made(GARDEN_OBELISK)}: sweet peas in leaf, bud and flower by the climbers' rule; colour ${listed(PEA_NAMES)} or by season.`,
        `New: ${ADORN_BRIDGES.footbridge.name} (${ADORN_BRIDGES.footbridge.skill}; ${ADORN_BRIDGES.footbridge.bill.map(([i, n]) => `${n} ${itemDef(i).name.toLowerCase()}`).join(', ')}): a bridge of ${FOOTBRIDGE_SPAN} tile of deck, walked.`,
        `New: ${made(HERB_SPIRAL)}: ${SPIRAL_SLOTS} herbs at once, each sown and picked on its own, ${SPIRAL_PICK} a pick.`,
        `New: ${made(BUOY)}: on water; named; on its maker's map; light ${BUOY_REACH} tiles at night.`,
        `New: ${made(CAULDRON_HEARTH)}: lit, pot dishes ×${CAULDRON_SERVINGS} in one go's time (${potDishWords()}).`,
        `New: ${made(CHEESE_RACK)}: ${RACK_HOLDS} cheeses, +${CHEESE_AGEING.rate} QL a day to +${CHEESE_AGEING.cap}.`,
        `New: ${made(PELT_RUG)}: its fur's kind's colours. Fur: labelled with its kind.`,
        `New: ${made(PLUSH)}: a kind you have tamed; dyeable.`,
        `New: ${made(GAME_TABLE)}: stones, ${TABLE_SEATS} players in turn, first to ${STONES_GOAL}; wins tallied; seats ${TABLE_SEATS}.`,
        `New: ${made(GEM_LAMP)}: light ${GEM_LAMP_REACH} tiles at night, its gem's colour.`,
        `New: ${made(PEDIGREE_BOARD)}: a wildermon of yours, its parents and grandparents, names and kinds.`,
        `New: ${itemDef(NAMEPLATE).name} (${skillOf(`make_${NAMEPLATE}`)}): on a wildermon bed; its worker's name, kind and level.`,
      ];
    },
  },
  // The fittings (`fitting.ts`).
  {
    n: 612,
    day: '2026-11-14',
    lines: () => {
      const made = (id: string): string => `${itemDef(id).name} (${skillOf(`make_${id}`)}; ${pieceBill(id)})`;
      return [
        `New: ${made(LANTERN_POLE)}: ${POLE_LANTERNS} lanterns, dyed one a dyeing; ${POLE_LANTERNS} candles at once; lit, light ${POLE_REACH} tiles at night.`,
        `New: ${made(MOSS_BOULDER)}: mossed over ${BOULDER_MOSS_DAYS} days; Keep moss: worker scrubs skip it.`,
        `New: ${made(TREE_BENCH)}: round a ${benchTreeWords()} tree, not felled while it stands; seats ${TREE_BENCH_SEATS}.`,
        `New: ${made(SPICE_SHELF)}: on a wall; ${SHELF_HOLDS} herbs, a jar each.`,
        `New: ${made(WINDOW_SEAT)}: in a window, inside; seats ${WINDOW_SEATS}; cushion dyeable.`,
        `New: ${made(TRAINING_DUMMY)}: Practise, a melee weapon's skill gain ×${PRACTICE_GAIN} a fight's, no damage.`,
        `New: ${made(ARCHERY_TARGET)}: Shoot, archery gain ×${PRACTICE_GAIN} a fight's; ${TARGET_HOLDS} arrows; Pull arrows, one in ${ARROW_BREAK_IN} broken.`,
        `New: ${made(MOORING_POST)}: at the water's edge; Tie up a boat within ${MOOR_REACH} tile: helm and lifting its owner's or key holder's only.`,
        `New: ${made(STONE_BUST)}: Carve, a citizen of its settlement, their head and hair in stone.`,
        `Fixed: ${itemDef(TREE_BENCH).name} sized to its trunk; ${itemDef(MOORING_POST).name}: rope to the tied boat.`,
      ];
    },
  },
  // One interior kit for every window (src/ui/interior.css, src/ui/kit.ts); the first windows moved onto it.
  {
    n: 611,
    day: '2026-11-14',
    lines: () => [
      'Changed: windows, Runecut: one scrollbar; one row, heading, button, tab, field, badge and meter style. First: pack, crates, stores, tile, crafting, ledger.',
      "Changed: windows, Runecut: selected row and open tab: the frame's own colour (pack: twine; crates and stores: brass; crafting: cherry; tile: moss; journal: ribbon blue).",
      'Changed: Settings, Frames: Stone: inside of windows unchanged (was: pack and crates plainer).',
      "Changed: windows, Runecut: on the same rows, headings, buttons, fields, tables, badges and meters: settlement, trades, faith, improve and repair, market, events, social, island keeper, wildermon and its Care tab, barter, settings, help, map, shopping list, treasure map, skills, the journal's pages, While you were away, Notices.",
      'Changed: windows, Runecut: one scroll area each (was: a second in improve and repair, market and barter).',
      `Changed: Wildermon and Care, Runecut: fed, rest, health and care meters: green; amber under ${percent(METER_WARN)}; red at ${percent(METER_BAD)} or less.`,
      'Changed: Runecut: Plan, Undo plan, Yes and Dig up: gold button.',
      'Changed: windows, Runecut: Health, Equipment on the kit: tabs, buttons, tags, meters, cards, headings; one scroll area each (Equipment: pack shelf no longer scrolls by itself).',
      `Changed: Health, Runecut: stamina, food, water, nutrient meters: green; amber under ${percent(METER_WARN)}; red at ${percent(METER_BAD)} or less.`,
      "Changed: windows, Runecut: tabs, every window: one style; open tab: the frame's colour (events, faith, journal, market, settings, trades, wildermon, boards, settlement, social).",
    ],
  },
  // The furnishings (`furnish.ts`).
  {
    n: 610,
    day: '2026-11-14',
    lines: () => {
      const made = (id: string): string => `${itemDef(id).name} (${skillOf(`make_${id}`)}; ${pieceBill(id)})`;
      return [
        `New: ${made(BIRDBATH)}: water always full; songbirds by day.`,
        `New: ${made(STONE_BENCH)}: seats ${seatsOf(STONE_BENCH)}; does not rot.`,
        `New: ${made(GARDEN_SWING)}, own frame: seats ${seatsOf(GARDEN_SWING)}; sat in, stamina back ×${SWING_REST} standing still's.`,
        `New: ${made(GAZEBO)}: seats ${seatsOf(GAZEBO)}; its tile decays ×${INDOORS_DECAY}, as under a roof.`,
        `New: ${made(HAY_BALE)}: holds ${HAY_HOLDS} mixed grass; ${listed(grassEaters())} within ${HAY_REACH} tiles eat ${HAY_A_DAY} a day each.`,
        `New: ${made(WATER_TROUGH)}: ${TROUGH_HOLDS} litres of water, filled by water carriers; wildermon within ${TROUGH_REACH} tiles drink ${TROUGH_DRINK} litre a day, care ×${TROUGH_CARE} as long.`,
        `New: ${made(SIGNPOST)}: up to ${SIGN_ARMS} arms, a settlement or a Runestone each, bearing and distance in tiles.`,
        `New: ${made(CAIRN)}: named; on the map of its settlement's citizens.`,
        `New: ${made(FIREPLACE)}: against a solid wall inside; a hearth; light ${FIREPLACE_REACH} tiles lit.`,
        `New: ${made(FOUR_POSTER)}: sleep ×${FOUR_POSTER_REST} a bed's; canopy dyeable.`,
        `New: ${made(VASE)}: ${VASE_HOLDS} wildflowers, fresh ${VASE_FRESH} days; glaze dyeable.`,
        `New: ${made(SIDE_TABLE)}: ${TABLE_HOLDS} things on top, shown. ${made(FOOTSTOOL)}: seats ${seatsOf(FOOTSTOOL)}.`,
        `New: ${made(FISH_MOUNT)}: on a wall; a fish with its weight and who mounted it; replaced by its owner with a heavier one of its kind.`,
      ];
    },
  },
  // The Path: steps from the runestone to a settlement at its last level (`src/game/path.ts`).
  {
    n: 609,
    day: '2026-11-14',
    lines: () => [
      `New: Path: ${PATH_STEPS.length} steps, runestone to settlement level ${MAX_DEED_LEVEL}; ${PATH_DETOURS.length} detours; ${PATH_SKILLS.length} skills. Optional.`,
      'New: Path: On, first runestone card (new character). Settings, Interface: Path. Kept on the island.',
      `New: Path line, top of the screen: step, bait, taming; arrow to the place; fold. Journal, Path tab (${defaultKey('win_path')}): steps by phase, Skip, detours.`,
      `New: Path on: ${PATH_KINDS.length} kinds noted in the field guide, Noted (Path): Track as if seen. Not counted as seen.`,
      `New: Path suggested sites: ${PATH_SITE.count} nearest founding tiles, trees ${PATH_SITE.trees}+ within ${PATH_SITE.treeReach}, water within ${PATH_SITE.water}, rock within ${PATH_SITE.rock}.`,
      `New: Path supply: a tame step with nothing in season: favourite food, ${percent(PATH_SURE)} to tame; issued; once a step.`,
      'New: Path card, top right, as a step ticks: Done (every step ticked at once), Next, How (right-click, menu label, tool, skill; a kind\'s spawn ground, bait, taming), Why (what it unlocks or feeds, by step). Close, Skip next, Path tab.',
      `New: Path card picture: you at the next step's job, its clip and tool; a tame step's kind beside you. Still frame with Animations off. Path turned on: one card, the next step. Settings, Interface: Path pop-ups (On).`,
    ],
  },
  // A bridge's ends on the storey stood on and the storey picked (`bridgeUpTo`, `deck_level`).
  {
    n: 608,
    day: '2026-11-14',
    lines: () => [
      'Fixed: bridges: built at the storey planned at each end (was: the highest finished floor on each end tile).',
    ],
  },
  // The home pieces (`decor.ts`).
  {
    n: 607,
    day: '2026-11-14',
    lines: () => {
      const made = (id: string): string => `${itemDef(id).name} (${skillOf(`make_${id}`)}; ${pieceBill(id)})`;
      return [
        `New: ${made(SUNDIAL)}: examine, island hour and season days left.`,
        `New: ${made(COMPOST_BIN)}: spoiled food (${COMPOST_SPOILED}% damage+), mixed grass, moss, ashes; holds ${COMPOST_HOLDS}; compost ÷${COMPOST_PER} after ${COMPOST_DAYS} days. Spread on a sown field or planter: next harvest QL +${COMPOST_BOOST}.`,
        `New: ${made(STONE_LANTERN)}: night light ${STONE_LANTERN_REACH} tiles, any QL; moss, scrubbed by a scurra.`,
        `New: ${made(WOVEN_RUG)}, at a loom: ${listedOr([...RUG_PATTERNS])}; up to ${RUG_COLOURS} dye colours. Lies flat.`,
        `New: ${made(CURTAINS)}: on a window, either face; open or close for everyone; dyeable.`,
        `New: Armour stand (carpentry; ${pieceBill(MANNEQUIN_A)}): ${STAND_SLOTS.length} armour slots, drawn on a mannequin; Swap with worn, every slot at once. Owner, or a rank that may use the settlement's crates.`,
      ];
    },
  },
  // The Ironemole line takes any seam; a miner's idle line; a kind's own range per step (`anySeam`, `mine_idle`, `range_per_step`).
  {
    n: 606,
    day: '2026-11-14',
    lines: () => {
      const seams = ROCK_VARIANTS.filter((r) => SEAM_GATE[r.yields] && !r.yields.endsWith('_shards'));
      const levels = [...new Set(seams.map((r) => SEAM_GATE[r.yields] ?? 0))].sort((a, b) => a - b);
      const was = levels.map((lv) => `${seams.filter((r) => SEAM_GATE[r.yields] === lv).map((r) => r.name.replace(/ (vein|seam)$/, '').toLowerCase()).join(' and ')} at ${lv}`).join(', ');
      const line = [SPECIES.mola.name, ...(SPECIES.mola.stages ?? []).map((s) => s.name)].join(', ');
      const own = Object.values(SPECIES).filter((d) => d.rangePerStep !== undefined && d.rangePerStep !== RANGE_PER_STEP_606)
        .map((d) => `${d.name} ${d.rangePerStep}`).join(', ');
      return [
        `Changed: ${line}: any bare seam, any mining level (was: ${was}). Yours and every other kind's: unchanged.`,
        `Fixed: an idle miner's card: a bare seam above its mining ("${idleSays({ why: 'seam', n: 4, what: ['iron_ore'] }, 'mine', null, 1)}"); `
          + `bare rock with no seam ("${idleSays({ why: 'noseam', n: SPECIES.mola.workRange }, 'mine')}") (was: "${idleSays({ why: 'range', n: SPECIES.mola.workRange }, 'mine')}" for both).`,
        `Fixed: work range per ${SKILL_STEP_606} levels of task skill, on the island as on the card: ${own} tiles (was: ${RANGE_PER_STEP_606} on the island for every kind).`,
      ];
    },
  },
  {
    n: 605,
    day: '2026-11-14',
    lines: () => [
      `Changed: ${SPECIES.simma.name} cooks ${listed(['cook_cod', 'cook_halibut', 'cook_bluefin'].map((id) => itemDef(RECIPE_BY_ID.get(id)!.inputs[0].item).name.toLowerCase()))} (was: none of the three).`,
      `Changed: minor baubles: Sailing added, ${MINOR_SKILLS.length} skills.`,
    ],
  },
  // The garden pieces (`garden.ts`).
  {
    n: 604,
    day: '2026-11-14',
    lines: () => {
      const made = (id: string): string => `${itemDef(id).name} (${pieceBill(id)}; ${skillOf(`make_${id}`)})`;
      const word = (id: string): string => itemDef(id).name.toLowerCase();
      return [
        `New: ${made(FLOWER_BED)}, ${BED_SLOTS} wildflower kinds; ${made(WINDOW_BOX)}, ${BOX_SLOTS}; ${made(HANGING_BASKET)}, ${BASKET_SLOTS}. `
          + `Kinds: ${listed([...BLOOM_KINDS])}, ${BLOOM_COST} wildflowers each, chosen per slot (Plant). Leaf ${ROSE_LEAFY} day after set down, bud ${ROSE_BUD} days, flower ${ROSE_FLOWER} days, in ${listed(ROSE_SEASONS)}.`,
        `New: wall placement. ${word(WINDOW_BOX)}: ${GARDEN_MOUNT('window')} ${word(TROPHY_PLAQUE)}: ${GARDEN_MOUNT('wall')} ${word(HANGING_BASKET)} and ${word(WIND_CHIME)}: ${GARDEN_MOUNT('hang')}`,
        `New: ${made(HERB_BOX)}: one herb, as a planter, ×${HERB_SHARE} yield. ${made(TOPIARY_TUB)}: trim (${TRIM_SKILL}, ${word(TRIM_TOOL)}, ${TRIM_TIME} s base) into a ${listedOr([...TOPIARY_SHAPES])}; bushy ${TOPIARY_GROWS_OUT} days after.`,
        `New: ${made(HEDGE)}: one tile side, blocks it; full ${HEDGE_FULL} days after set down; clip ${listedOr([...HEDGE_CLIPS])} (${CLIP_TIME} s base).`,
        `New: ${made(WISTERIA_PERGOLA)}: wisteria flowers in ${listed([...CLIMBER_BLOOMS.wisteria])}, bare in ${listed([...CLIMBER_BARE.wisteria])}. ${made(ARBOUR_BENCH)}: roses, as a rose arch.`,
        `New: ${made(BONSAI)}: grown ${BONSAI_GROWN} days after set down; Prune (${PRUNE_SKILL}, ${word(PRUNE_TOOL)}, ${PRUNE_TIME} s base, anyone): 1 step of shaping, ${BONSAI_STEPS} max, 1 prune per ${PRUNE_REST} day.`,
        `New: ${made(CARVED_FIGURE)}: kind chosen at the bench, from those seen in your field guide. ${made(TROPHY_PLAQUE)}: holds ${furnitureDef(TROPHY_PLAQUE).shows?.n} trophy and its slayer's name.`,
        `New: ${made(POTTED_FERN)}, ${made(POTTED_PALM)}, ${made(PLANT_STAND)} (holds ${furnitureDef(PLANT_STAND).shows?.n}), ${made(FOLDING_SCREEN)} (dyeable), ${made(FLOWER_CART)}, ${made(BIRDHOUSE)} (up to ${BIRDS_MOST} birds by day, none in ${listed([...BIRDS_AWAY])}).`,
        `New: ${made(WIND_CHIME)}: sways with the wind, chimes over ${Math.round(CHIME_STILL * 100)}% wind; at most 1 chime heard per ${CHIME_GAP} s.`,
      ];
    },
  },
  // Work around me left behind (`AROUND_LEASH`, the island's `around_catch_up`).
  {
    n: 603,
    day: '2026-11-14',
    lines: () => [
      `Fixed: Work around me, left behind (over ${AROUND_LEASH_602} tiles from you, or no way through toward you): to your tile, or the nearest it may stand on within ${PIER_SHOO_602}, working on; `
        + `neither: "${AROUND_LEFT_602}", follows you (was: "walking to you" for good). Its card: one task line (was: a second, "no task").`,
    ],
  },
  // Monster lairs (`lairs.ts`).
  {
    n: 602,
    day: '2026-11-14',
    lines: () => [
      'New: monster lairs. A goblin, orc, ogre or dragon stands up only at its kind\'s lair; none in the wild, none raids a settlement.',
      ...FIRST_LAIR_KINDS.map((k) => `New: ${k.name.toLowerCase()} ×${k.count}, on ${SITE_SAYS[k.site]}: garrison ${garrisonSays(k, (id) => SPECIES[id]?.name ?? id)}; `
        + `boss ${bossSays(k, SPECIES[k.species].name)}; restock ${restockSays(k)}; at least ${k.keepOff} tiles from a settlement totem.`),
      `New: leash ${LAIR_LEASH} tiles from its lair; a hunt past it dropped, back to the lair.`,
      `New: boss out once its garrison is dead; told to everybody within ${LAIR_ANNOUNCE} tiles.`,
      `New: hoard on the boss's kill: a share for everybody who dealt ${percent(HOARD_SHARE)} of its health or more, companions' blows counted. `
        + `${listed(FIRST_LAIR_KINDS.map((k) => `${k.name}: ${hoardSays(k, itemDef(k.trophy).name, itemDef(BOOKS[hoardBook(k)].item).name)}`))}. No silver, never rare.`,
      `New: hoard dragon scales, "Dragon scale (${HOARD_SCALE})": scale armour made of them alone, QL cap ${mult(HOARD_SCALE_CAP)} your skill.`,
      `New: trophies, set down anywhere as decoration: ${listed(FIRST_LAIR_KINDS.map((k) => itemDef(k.trophy).name.toLowerCase()))}.`,
      `New: cleared lair: empty until its restock; its ${LAIR_RING}-tile ring counts as the safe ring and holds ${lairRingWant(PER_REGION, WILD_SQUARE)} wildermon (${mult(LAIR_RING_WILD)} the usual).`,
      `New: a lair cleared ${LAIR_MOVE_CLEARS} times in ${LAIR_MOVE_DAYS} days restocks at a new site.`,
      `New: a lair seen (within ${LAIR_SIGHT} tiles): pinned on your map; "Lair: found" on its kind's field guide page.`,
      `New: Track on a monster's field guide page: its kind's nearest lair within ${LAIR_TRACK} tiles.`,
      'Changed: no settlement founded nearer a lair than its kind\'s distance.',
      'Removed: monsters in the wild\'s roll and the Northeast Tundra\'s monster-only wild (its wild now the usual mix); every monster roaming when lairs landed.',
    ],
  },
  {
    n: 601,
    day: '2026-11-14',
    lines: () => [
      `Fixed: wildermon drawn as name and health bar only, in the world and the Field guide, on a page opened before a site update. Update button: "${STALE_BUILD}" at the first refused (was: "Update to v…", checked every ${UPDATE_CHECK_MS / 60_000} minutes).`,
    ],
  },
  // Elementalism (`infusion.ts`, `infuseActions.ts`).
  {
    n: 600,
    day: '2026-11-14',
    lines: () => [
      `New: Infuse into (a mote's menu, at an enchanter's plinth): ${INFUSE_MOTES} motes of one element into a thing, one element at a time, ${INFUSE_DAYS} days. `
        + `Strength: elementalism ÷ 100 × motes' QL ÷ 100 of the element's most:`,
      ...INFUSE_ELEMENTS.map((el) => `${el[0].toUpperCase()}${el.slice(1)}: ${el === 'dark' ? 'weapon, armour or shield' : (INFUSE_INTO[el]?.into ?? []).map((id) => id.replace(/_/g, ' ')).join(', ')}; `
        + `${(INFUSE_INTO[el]?.label ?? '').toLowerCase()} ${INFUSE_INTO[el]?.say(1) ?? ''} at 100%.`),
      `New: attunement: the element collected most in ${ATTUNE_DAYS} days: +${ATTUNE_MOTES} mote a swirl, ×${1 + ATTUNE_STRENGTH} infusion strength.`,
      `New: Sense mote swirls: once an hour, swirls within ${SENSE_BASE} + ${SENSE_PER_LEVEL} × elementalism tiles on the map.`,
      'New: infused things: a small knot of their element\'s motes over them (Effects setting).',
    ],
  },
  // Sailing (`sailing.ts`, `sailActions.ts`).
  {
    n: 599,
    day: '2026-11-14',
    lines: () => [
      `Changed: closest to the wind: ${noGoDegrees(1)}° at Sailing 1 to ${noGoDegrees(100)}° at 100 (was: ${Math.round((NO_GO * 180) / Math.PI)}° for every helm). `
        + `New: beam reach speed ×${beamPace(100)} at Sailing 100; a turn through the wind ${tackSecs(1)} s at ×${TACK_PACE} speed at Sailing 1, ${tackSecs(100)} s at 100.`,
      `New: gale: wind over ${GALE}. Below Sailing ${GALE_SAFE_AT}: 1 hull damage per ${GALE_TILES_PER_DAMAGE} tiles in one. Rowing boats do not put out in a gale. `
        + `Sailing per tile: gale ×${GALE_LEARN}, close-hauled ×${CLOSE_LEARN}.`,
      `New: hold of the boat at your helm ×${cargoRoom(100)} at Sailing 100.`,
      `New: rigging set (${recipeBill(`make_${RIGGING_SET}`)}): Fit the rigging to a sailing boat or caravel: speed +${percent(RIGGING_PACE)}, ${RIGGING_CLOSER}° closer to the wind. `
        + `Sails: speed +${percent(SAIL_QL_TOP)} at sailcloth QL 100.`,
      `New: from a boat over water deeper than ${DEEP_WATER / 10} m: ${listed(FISH.filter((f) => f.deep).map((f) => f.name.toLowerCase()))} only, chance a fish stays on ×${DEEP_CATCH}; `
        + `a net there ×${DEEP_NET} the fish. Sound the depth: water depth within ${SOUND_REACH} tiles on the map; trains Sailing.`,
    ],
  },
  // Ropemaking (`ropework.ts`).
  {
    n: 598,
    day: '2026-11-14',
    lines: () => [
      `New: Ropemaking: rope per lay-up ${ropePerLayUp(0)}, +1 per ${LAY_UP_EVERY} levels (${ropePerLayUp(100)} at 100); ropemaking time per action −${percent(ROPE_TIME_PER_LEVEL)} per level (×${ropeTime(100)} at 100); `
        + `above ${LAY_UP_SPARE_ABOVE} a failed lay-up damages ${percent(LAY_UP_FAIL_SHARE)} of its fibre.`,
      `New: rope walk (${pieceBill(ROPE_WALK)}): a lay-up beside it: time ×${ROPE_WALK_TIME}, +${ROPE_WALK_QL} QL.`,
      `New: rope QL into what it is built into, by mass of rope and thick rope: boats ${percent(ROPE_SHARE_BOAT)}, traps ${percent(ROPE_SHARE_TRAP)}.`,
      `New: twine (${TWINE_MADE} from ${RECIPE_BY_ID.get('make_twine')?.inputs[0].count} wemp); sailcloth (${recipeBill('make_sailcloth')}, at a loom).`,
      `Changed: sails: sailing boat ${Object.fromEntries(furnitureDef('sailing_boat').bill).sailcloth} sailcloth, caravel ${Object.fromEntries(furnitureDef('caravel').bill).sailcloth} (was: cloth).`,
      `New: hammock: a bed, rest ${HAMMOCK_REST} (tent ${furnitureDef('tent').bed}). Lead rope: mount a tamed wildermon with no saddle and bridle, speed ×${LEAD_PACE}. `
        + `Twine snare: holds up to taming ${TRAPS.twine_snare.holds}, used up by its first catch.`,
      `Changed: ringing a bell needs a bell rope; heard within ${BELL_HEARD_BASE} tiles + ${BELL_HEARD_PER_QL} per QL of the rope (${bellHeard(100)} at QL 100) (was: the whole settlement).`,
    ],
  },
  {
    n: 597,
    day: '2026-11-14',
    lines: () => [
      `New: hybrid wildermon, ${HYBRIDS.length} listed crosses of two kinds, e.g. ${listed(HYBRIDS.slice(0, 3).map((h) => `${h.name} (${SPECIES[h.a].name} × ${SPECIES[h.b].name})`))}. `
        + `Cross: animal husbandry ${CROSS_SKILL}+, each parent care ${percent(CROSS_CARE)}+, success ${percent(CROSS_CHANCE)} of a pairing's. Mate: own kind first, then a listed cross.`,
      `New: a hybrid works both parents' tasks in one worker place, the first parent's first; task speed ${percent(HYBRID_WORK)} of a pure-bred's in each; level: mean of the two tasks' skills.`,
      `New: a hybrid: health +${percent(HYBRID_HARDY - 1)}; infertile; never wild; stage of its less-evolved parent, no evolution; ${TRAIT_SLOTS} traits from either parent; `
        + `colour form ${percent(FORM_PASS)} per parent with one, in its own colours. Pedigree: Hybrid: (kind) × (kind).`,
      `New: Field guide: a page per hybrid, after the other wildermon and before the monsters, counted in seen, tamed and bred; a birth to a dam you keep marks it tamed and bred.`,
    ],
  },
  {
    n: 596,
    day: '2026-11-14',
    lines: () => {
      // Each figure before the change, off the one in force: the multiplier undone.
      const was = (x: number, mul: number): number => Math.round((x / mul) * 100) / 100;
      const hp = (n: number): string => `${n} (was ${was(n, CREATURE_HEALTH_MUL)})`;
      const hit = (n: number): string => `${n} (was ${was(n, CREATURE_ATTACK_MUL)})`;
      const life = (n: number): string => `${percent(Math.round(n * BLOW_SHARE * 100) / 100)} (was ${percent(Math.round(was(n, CREATURE_ATTACK_MUL) * BLOW_SHARE * 100) / 100)})`;
      const name = (id: string): string => SPECIES[id].name.toLowerCase();
      return [
        `Changed: every creature's base health ×${CREATURE_HEALTH_MUL}, base blow damage ×${CREATURE_ATTACK_MUL}: wildermon and monsters, wild and yours. Yours keep their share of health.`,
        `Monster health: ${listed(MONSTERS_BEFORE_VOLCANO.map((id) => `${name(id)} ${hp(SPECIES[id].health)}`))}.`,
        `Monster blow: ${listed(MONSTERS_BEFORE_VOLCANO.map((id) => `${name(id)} ${hit(SPECIES[id].attack)}`))}; on an unarmoured life ${listed(MONSTERS_BEFORE_VOLCANO.map((id) => `${name(id)} ${life(SPECIES[id].attack)}`))}.`,
        `Changed: creature health back per second, unhurt: wild ${hp(REGEN_WILD)}, yours ${hp(REGEN_KEPT)}; time to heal unchanged.`,
        `Changed: wildermon bed size bands, non-evolving kinds: small under ${hp(DEN_HEALTH[0])} health, medium under ${hp(DEN_HEALTH[1])}; same kinds in each.`,
        'Unchanged: treasure map chance and map QL off a monster; your health, weapons, spells, traps and armour.',
      ];
    },
  },
  {
    n: 595,
    day: '2026-11-14',
    lines: () => [
      `New: knocked out at 0 health: fall to the ground, ${FALL_SECS} s; lying where you fell until you choose where to wake or step off the spawn; getting up on waking. Camera on where you fell. Other players see it.`,
      `New: climbing a ladder: hands and feet on the rungs, ${CLIMB_RUN / RUNG} rungs a step, facing the ladder, up and down. Other players see it.`,
      `New: heavy blow landing (×${HEAVY_HIT}): stumble back a step, ${STUMBLE_SECS} s (was: flinch, ${FLINCH_SECS} s). Other players see it.`,
      'Animations Off: lying, and on a ladder, held in one pose.',
    ],
  },
  {
    n: 594,
    day: '2026-11-14',
    lines: () => {
      const jobs = (...clips: string[]): number => [...ACTION_BY_ID.keys()].filter((id) => clips.includes(clipOfJob(id) ?? '')).length;
      return [
        `New: lifting and setting down animated on the sculpted body: ${jobs('lift', 'set-down')} jobs (furniture, crates, posts, water motes), squat lift, load at the chest; smelter, kiln and anvil: ${jobs('lift-heavy', 'set-down-heavy')} jobs, deeper squat, slower, load at the belly (was: a placeholder gesture).`,
        `New: taking apart animated: hammer knocked in and levered back, ${jobs('pry')} jobs (walls, columns, storeys, bridges, aqueducts); floors squatted: ${jobs('pry-low')}; paint scraped off with a trowel: ${jobs('scrape')}; a piece turned, grip and twist: ${jobs('turn')} (was: a placeholder gesture).`,
        `New: marking out, no plan and taking off the plan animated: ${jobs('mark', 'pull-stake')} jobs, a point or a stake pulled up. Bridges and aqueducts: ${jobs('work-out')} jobs, mallet and chisel leant out over the span (was: a placeholder gesture).`,
      ];
    },
  },
  {
    n: 593,
    day: '2026-11-14',
    lines: () => {
      const n: Record<string, number> = {};
      for (const id of ALL_SPELL_IDS) { const k = spellInfo(id)?.kind ?? ''; n[k] = (n[k] ?? 0) + 1; }
      return [
        `New: spell casting animated on the sculpted body, charge then release on the spell's release (was: a placeholder gesture): bolt ${n.bolt} spells; curse ${n.curse}; on yourself ${n.buff}; on another ${n.ally}; all around ${n.nova}; on the ground ${n.ground}; companion command ${n.command}; prayer ${n.pray}; throw ${n.throw}, weapon in hand.`,
        `New: blow ${n.strike}, thrust ${n.thrust} and shot ${n.shot} spells: the weapon's fight animation, weapon in hand, the blow or loose on the release.`,
        `New: spell effects leave from the sculpted body's casting hand. Release flare at the hand: ${RELEASE_MOTES} motes, ${RELEASE_SECS * 1000} ms, in the spell's colours.`,
        'New: casting while walking: arms and head cast over the walk. Facing left on screen: cast with the left hand.',
      ];
    },
  },
  {
    n: 592,
    day: '2026-11-14',
    lines: () => {
      const said = (...clips: string[]): string => listed([...ACTION_BY_ID.values()].filter((a) => clips.includes(clipOfJob(a.id) ?? '') && a.id !== 'unhitch_team').map((a) => (a.id === 'enchant_statue' ? `${a.label} (statue)` : a.label)));
      return [
        `New: animated on the sculpted body (was: a placeholder gesture). Winch handle, both hands: ${said('crank', 'crank-back')}. Key turned in the lock: ${said('key')}. Shafts taken up: ${said('cart')}. Step up onto the vehicle: ${said('board')}. Bell rope pulled: ${said('bell')}. Stake overhead, driven in: ${said('totem')}. Hand to the altar: ${said('bauble')}. Palms out: ${said('enchant')}.`,
        `Changed: ${ACTION_BY_ID.get('unhitch_team')?.label}: the tack clip (was: a placeholder gesture).`,
        'Changed: bell: rope hung from a lever down the front of the frame (was: from the clapper, under the bell).',
      ];
    },
  },
  {
    n: 591,
    day: '2026-11-14',
    lines: () => [
      'New: a wildermon in the Barter window, in its wildermon crate from your pack. Shown to both under the crate: name, sex, kind, age, level; rarity; '
        + 'colour and size form; each trait and what it gives (unread below the animal husbandry for it); dam, sire and line. The new owner keeps it: traits, forms, skills, stance and pedigree unchanged.',
      'New: wildermon refused on a barter side: a dam carrying young; panniers loaded.',
      'Fixed: a crate\'s occupant changed after an Accept (let out, swapped, renamed) went in the deal unseen. Now: both Accepts cleared, both told, the new occupant shown.',
    ],
  },
  {
    n: 590,
    day: '2026-11-14',
    lines: () => {
      const jobs = (...clips: string[]): number => [...ACTION_BY_ID.keys()].filter((id) => clips.includes(clipOfJob(id) ?? '')).length;
      const name = (id: string): string => itemDef(id).name.toLowerCase();
      return [
        `New: picking animated on the sculpted body (was: a placeholder gesture). Fruit and sprouts, one hand overhead: ${jobs('pick-high')} jobs. Grapes, both hands at the head: ${jobs('pick-grapes')}. Honey, crouched at the ${name('skep')}: ${jobs('take-honey')}.`,
        `New: reading animated, the thing read in hand, jobs: ${name('book')} ${jobs('read-book')}, ${name('rune_tablet')} ${jobs('read-tablet')}, ${name('cooking_recipe')} and ${name('enchant_formula')} ${jobs('read-sheet')}, ${name('drawn_map')} ${jobs('read-map')} (was: a placeholder gesture).`,
        `New: ${name('lamp_post')} and ${name('lamp_pillar')} animated, both hands overhead, on the toes: ${jobs('lamp-fit', 'lamp-take', 'lamp-candle', 'lamp-light', 'lamp-douse')} jobs; ${name('lantern')}, ${name('candle')} and a lit taper in hand (was: a placeholder gesture).`,
      ];
    },
  },
  {
    n: 589,
    day: '2026-11-14',
    lines: () => {
      const e = (id: string): string => {
        const d = EMOTE_BY_ID.get(id);
        return d ? `${d.label} (/${d.id}): ${d.held ? `${d.seconds} s down, held until you move, swim, board or work` : `${d.seconds} s`}` : id;
      };
      return [
        `New: emotes (Emotes menu): ${['bow', 'cheer', 'point', 'clap', 'sit'].map(e).join('; ')}.`,
        'New: Animations off: bow, cheer, point, clap: one still pose each; sit: sat.',
        'Fixed: stood still after an emote: the idle (was: the emote\'s first pose held; after 6 7, the forearms out).',
      ];
    },
  },
  {
    n: 588,
    day: '2026-11-14',
    lines: () => [
      "Fixed: trousers and leggings showing in chest armour's gaps and through its skirts; less of it kneeling, sitting and hopping.",
      'Changed: leather jerkin, breastplate and cuirass: under-layer in the gaps at the waist and between the skirt plates (was: legs or skin).',
      "Changed: leather trousers' hip flaps under the tunic only (was: also under the breastplate and the cuirass).",
    ],
  },
  {
    n: 587,
    day: '2026-11-14',
    lines: () => [`Changed: Field guide order, ${guidePages().length} kinds: gathering, then crafting, then everything else; each by taming level, the higher tame chance first; the monsters last. A kind's stages after it (was: the order the kinds were added).`],
  },
  {
    n: 586,
    day: '2026-11-14',
    lines: () => [
      'Changed: campfire and dropped items sack redrawn in the rune pastel kit.',
      `Campfire logs: ${CAMPFIRE_LOGS[1]} to ${CAMPFIRE_LOGS[CAMPFIRE_LOGS.length - 1]}, one more each ${frac(1 / (CAMPFIRE_LOGS.length - 1))} of fuel held.`,
      `Sack size: 1 thing; more; full at ${SACK_FULL.stacks} stacks or ${SACK_FULL.things} things.`,
    ],
  },
  {
    n: 585,
    day: '2026-11-14',
    lines: () => [`Fixed: undergarment bottoms hidden on a seated body seen from the front. Knees parted ${KNEES_OUT}° each side at the reins and the oars, ${KNEES_EASED}° at the tiller (was: together).`],
  },
  {
    n: 584,
    day: '2026-11-14',
    lines: () => [`Fixed: moulds could be repaired. Every mould (${MOULDS.length}): no Repair, repair kit, ancient whetstone or stores mender. Refused: "${unmendableSays({ id: 'nail_mould' })}"`],
  },
  {
    n: 583,
    day: '2026-11-14',
    lines: () => [
      'Changed: bodies drawn in one GL pass a frame, put down after one wait for the GL (was: one wait a body). Busy stretch of 30 at work and fighting, no graphics card: 36 to 14 ms a frame.',
      `Changed: bodies drawn within ${BODY_BUDGET_MS} ms a frame on average, the most wanted first (was: 4 a frame, 1 without a graphics card; a body new in view or at a new size whatever the count). Zoom change over a crowd of 60, no graphics card: 900 to 20 ms a frame.`,
      `Changed: a body not yet drawn at this size: its last picture stretched to it; never drawn: at half size first where a whole one costs over ${BODY_BUDGET_MS} ms. Fast camera sweep over 90 people, no graphics card: 46 to 22 ms a frame.`,
      `New: work and fight clips kept as loops of ${BODY_RATES.work} pictures a second, shared by bodies dressed alike; a crowd or a close zoom keeps fewer or half-size pictures (was: each body drawn ${BODY_RATES.work} times a second).`,
      `Changed: bodies under ${BODY_RATES.small} px tall or over ${BODY_RATES.near} tiles from you drawn less often: half as often at ${BODY_RATES.small / 2} px or ${BODY_RATES.far} tiles; at least ${BODY_RATES.least} a second. Turning while over budget: in eighths.`,
      `New: body quality: pictures at ${QUALITY.scales.map((k) => `${Math.round(k * 100)}%`).join(', ')} of the screen's pixels and of their rates; a step down when the middle frame over ${QUALITY.over / 1000} s is over ${QUALITY.slow} ms with bodies a quarter of it; a step up after ${QUALITY.up / 1000} s under ${QUALITY.quick} ms.`,
      'New: Show drawing times: a bodies line: ms a frame, bodies drawn a frame, bodies waiting a frame, quality step.',
    ],
  },
  {
    n: 582,
    day: '2026-11-14',
    lines: () => [`Fixed: a soul set aside could be absorbed again and again, and absorbing it spent another soul in the pack. Now refused: "${SACRIFICE_SAID.locked}"`],
  },
  {
    n: 581,
    day: '2026-11-13',
    lines: () => [
      `New: crop look at ${listed(STAGE_NAMES.slice(0, RIPE))}, on fields, garden beds and planters, winter included. Not tended this growth stage: pale soil, weeds. Tended: dark soil, water in the furrows. Ripe: unchanged.`,
    ],
  },
  {
    n: 580,
    day: '2026-11-13',
    lines: () => [`New: hairstyles ${listed(['balding', 'monk'].map((id) => HAIRSTYLES.find((h) => h.id === id)?.name ?? id))} (character creator; Settings, Appearance: Customize character).`],
  },
  {
    n: 579,
    day: '2026-11-13',
    lines: () => [
      `Changed: smelter and kiln charges: ${CHARGE_PER_QL} a QL, up to ${chargesFor({ ql: CHARGE_QL })} at QL ${CHARGE_QL}; rare ×${RARITIES[1].charge}, supreme ×${RARITIES[2].charge}, fantastic ×${RARITIES[3].charge} (was: smelter 20, kiln 16, +${percent(RARITY_ROOM)} a step of rarity).`,
    ],
  },
  {
    n: 578,
    day: '2026-11-13',
    lines: () => [`Added: drag from the pack onto a ${SPECIES.bura.name}, any stage, whose panniers open for you: into its panniers.`],
  },
  {
    n: 577,
    day: '2026-11-13',
    lines: () => ['Fixed: trousers and leggings showing through chest armour and tunics.'],
  },
  {
    n: 576,
    day: '2026-11-13',
    lines: () => ['Changed: an empty chest, legs or feet slot shows the undergarment there, on you and on other players (was: cloth tunic, trousers and shoes).'],
  },
  {
    n: 575,
    day: '2026-11-13',
    lines: () => ['Changed: the flat player figure only in a browser without WebGL2; elsewhere a body not yet loaded is not drawn (was: drawn flat until loaded).'],
  },
  {
    n: 574,
    day: '2026-11-13',
    lines: () => [`Fixed: wildermon turned from a removed kind (${listed(Object.values(REMOVED_KINDS).map((k) => k.name))}) still called by that kind's name, and their carcasses and stud book records. Now: the name of the kind they became, at their stage.`],
  },
  {
    n: 573,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'sideshave')?.name} (Settings, How you look: Customize character).`],
  },
  {
    n: 572,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'shag')?.name} (character creator; Settings, Appearance: Customize character).`],
  },
  {
    n: 571,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'chignon')?.name} (character creator; Settings, Appearance: Customize character).`],
  },
  {
    n: 570,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'twinbraids')?.name} (character creator; Settings, Appearance: Customize character).`],
  },
  {
    n: 569,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'crownbraid')?.name} (character creator; Settings, Display: Appearance, Customize character).`],
  },
  {
    n: 568,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'spacebuns')?.name} (character creator; Settings, Display, Appearance: Customize character).`],
  },
  {
    n: 567,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'pixie')?.name} (character creator; Settings, Display, Appearance: Customize character).`],
  },
  {
    n: 566,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'waves')?.name} (character creator; Settings, Appearance: Customize character).`],
  },
  {
    n: 565,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'ponytail')?.name} (character creator; Settings, Appearance: Customize character).`],
  },
  {
    n: 564,
    day: '2026-11-13',
    lines: () => [
      `Changed: names over creatures and players: ${NAME_PX} px at every zoom and body size, times Text size; on a plate. Was: scaled with zoom and body size, gold outlined.`,
      'Colour by whose: players white, your wildermon gold, other players\' beige, wild grey, hostile red.',
      'Never overlapping: moved up or to the side, with a line to the body.',
      'Shown at every zoom, for every wildermon, wild ones included (was: tamed only; players from zoom 0.5). Crated: no name.',
    ],
  },
  {
    n: 563,
    day: '2026-11-13',
    lines: () => ['Fixed: a sign-in that lapsed during play. Was: "The island\'s history is not coming through (permission denied for table tile_change)" repeated. Now: game stops; Signed out; Sign in.'],
  },
  {
    n: 562,
    day: '2026-11-13',
    lines: () => [
      'Fixed: settlement workers on a staircase of flights in a line (each flight\'s head the next one\'s foot): up to every storey of it, off either side at a landing, and down from the top. '
        + 'Was: storeys between two flights out of reach (Idle: no stairs up to storey 4), top storey with no way down (Idle: no stairs down).',
    ],
  },
  {
    n: 561,
    day: '2026-11-13',
    lines: () => [
      'New: setting Hide helm (Settings, World view): head slot not drawn on your body, for you and every other player. Helm still worn: armour and weight unchanged.',
    ],
  },
  {
    n: 560,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'cornrows')?.name} (character creator; Settings, Appearance).`],
  },
  {
    n: 559,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'warrior')?.name} (Settings, Customize character).`],
  },
  {
    n: 558,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'crew')?.name} (Settings, Appearance).`],
  },
  {
    n: 557,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'pompadour')?.name} (character creator; Settings, How you look).`],
  },
  {
    n: 556,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'topknot')?.name} (Settings, Display, Customize character).`],
  },
  {
    n: 554,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'buzz')?.name}, ${listed(GENDERS.map((g) => g.name))} (Settings, Display, Appearance: Customize character).`],
  },
  {
    n: 553,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'afro')?.name} (Settings, Display: Customize character).`],
  },
  {
    n: 552,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'dreads')?.name} (character creator; Settings, Appearance).`],
  },
  {
    n: 551,
    day: '2026-11-13',
    lines: () => [`New: hairstyle ${HAIRSTYLES.find((h) => h.id === 'mohawk')?.name} (character creator).`],
  },
  {
    n: 550,
    day: '2026-11-13',
    lines: () => {
      const e = EMOTE_BY_ID.get('67');
      return [`New: emote ${e?.label ?? '6 7'} (Emotes menu; /67): ${e?.seconds ?? 0} s.`];
    },
  },
  {
    n: 548,
    day: '2026-11-13',
    lines: () => {
      const m = MOULD_BY_ID.get('plate_shawl_mould');
      return [
        `Changed: sleeves are shawls: slot ${SLOT_NAMES.shawl} (was: Arms); cloth, leather, chain, plate and scale shawls (was: sleeves / plate arms); yours converted.`,
        `Changed: ${itemDef('plate_shawl').name}: ${m?.lumps} × metal lump in the ${m?.name.toLowerCase()} at a smelter, then the casting + ${m?.also?.count} × ${
          itemDef(m?.also?.item ?? 'fur').name.toLowerCase()} at an anvil (was: casting only). Fur spent on success only.`,
      ];
    },
  },
  {
    n: 529,
    day: '2026-11-12',
    lines: () => [
      'Reset once, in this browser: settings, keybinds, window places, window layouts, tracker, shopping list, pinned and recent recipes, craft queue folded or open, map pins.',
      'Sign in again, once.',
    ],
  },
  {
    n: 526,
    day: '2026-11-11',
    lines: () => ['Renamed: Breed with <mate> while it runs (event log, over other players): putting them together → breeding.'],
  },
  {
    n: 527,
    day: '2026-11-11',
    lines: () => ['Fixed: a bed its owner named, as written in "Asleep in …" and "Not yours: …" (was lower case).'],
  },
  {
    n: 528,
    day: '2026-11-12',
    lines: () => ['Fixed: Improve and repair, Shopping list: scroll bar when the window is shorter than its contents.'],
  },
  {
    n: 530,
    day: '2026-11-12',
    lines: () => ['Fixed: top of a waterfall off a pond behind a raised cliff edge: water drawn only over the pond, behind the rim (was: over the rim and its moss beside the fall, up to 2 tiles along).'],
  },
  {
    n: 531,
    day: '2026-11-12',
    lines: () => {
      const d = SPECIES.embra;
      return [`Renamed: ${d.was![d.was!.length - 1]} → ${d.name}; unnamed ones, carcasses and stud book records too.`];
    },
  },
  {
    n: 532,
    day: '2026-11-12',
    lines: () => ['Changed: armour and shield burden: on foot only. Mount, cart, wagon and boat speed: no armour slowdown; load past the limit still slows them.'],
  },
  {
    n: 533,
    day: '2026-11-12',
    lines: () => [
      `New: Improve and repair: Improve on each row (one pass, as on the item's menu; greyed with Improve's refusal); Ctrl/⌘-click, Shift-click or ✓ to choose several; Improve and Cycles cover every chosen piece, `
        + `in the rows' order, each held to its material's chosen stock kind; totals for the run (actions, stock used, time) and the first stop per piece; pieces past the action queue's room (${BASE_QUEUE}, one more per ${QUEUE_PER_MIND} mind logic) not queued.`,
      `Fixed: Improve and repair cycles on a piece over ${MEND_DAMAGE} damage: a full Repair, then the run, as one job in the action queue (was: the run refused "Damage over ${MEND_DAMAGE}: repair it first.").`,
    ],
  },
  {
    n: 534,
    day: '2026-11-12',
    lines: () => {
      const all = 300;
      const nails = { uid: 0, id: 'nail', ql: 40, dmg: 0, count: all, extra: 'Iron' } as Item;
      const mail = { uid: 0, id: 'chain_hauberk', ql: 50, dmg: 0, count: 1, extra: 'Iron' } as Item;
      // A plain smelter's room on the day: twenty lumps, whatever its QL.
      const room = 20;
      const fit = meltFits(nails, all, room);
      const a = meltLumps(nails, fit);
      const b = meltLumps(mail, 1);
      return [
        `Fixed: Melt down, All: a stack past the smelter's room (${room} lumps) melts what fits; the rest stays in the pack (was: refused whole, "Smelter full."). `
          + `${all} nails: "${meltingSaid(fit, 'Nails', a, 'Iron', meltQl(nails), all - fit)}"`,
        `Fixed: smelter and kiln work done: told to whoever put it in, count and QL per kind, 1 line (was: told to the builder only, no count or QL). `
          + `${fit} nails and a chain hauberk: "${furnaceMadeSaid('smelter', [{ count: a + b, name: 'Iron lump', ql: (meltQl(nails) * a + meltQl(mail) * b) / (a + b) }])}"`,
      ];
    },
  },
  {
    n: 535,
    day: '2026-11-12',
    lines: () => [
      `Fixed: night light of the ${SPECIES.wicka.name} line and the ${Object.values(SPECIES).filter((d) => d.glow).map((d) => d.name).join(' and ')}: none while in a wildermon crate, carried, set down or stored `
        + `(was: a pool of light following you after crating one, then left where the crate was stored).`,
    ],
  },
  {
    n: 525,
    day: '2026-11-11',
    lines: () => ['Renamed: Put it to <mate> → Breed with <mate>.', 'Renamed: in young → pregnant.'],
  },
  {
    n: 524,
    day: '2026-11-11',
    lines: () => [
      `Fixed: wildermon beds: only for settlement workers within ${HOME_SLACK} tiles past their range; on a post, working around you or further off: rests where it stands (was: walked to a bed on your settlement from anywhere, over water, and could not walk back).`,
      'Fixed: settlement workers keep to their own settlement (the one you founded, else the oldest you are a citizen of): stores, ground items, stations, hearths, planned work and beds on it only; trees, ore, ground, crops, hives and planting on it or on no settlement (was: on every settlement you are a citizen of; gathering and planting on anybody\'s).',
      'Fixed: workers stranded off their ground put back: at their post, beside you when working around you, else by the settlement token.',
    ],
  },
  {
    n: 523,
    day: '2026-11-11',
    lines: () => [`Fixed: a run of goes on a stack of one wood or metal (Saw into planks ×50 on pine logs): stops when that material runs out, "${ranOutSaid(1, 'log', 'Pine')}" (was: went on with another, e.g. oak logs within ${CRAFT_REACH} tiles).`],
  },
  {
    n: 522,
    day: '2026-11-11',
    lines: () => [
      'New: Improve and repair window: Improve and repair… on an item\'s menu, or the UI Menu. Held equipment: worn, or improvable, loose in the pack (not in a bag).',
      'New: Repair section: each piece\'s QL, damage, and actions, time and QL cost to 0 damage; Repair and Hone on each row. Repair all: every damaged piece Repair takes, most damaged first, one after another (not held to the queue limit).',
      `New: Hone all: the most damaged pieces, 1 ${itemDef(WHETSTONE).name.toLowerCase()} each (all damage off, QL kept), while whetstones are held.`,
      'New: Improve section, one item: QL and max QL, tools held, each stock kind carried and in reach, every pass the chosen kind allows (QL if passed, chance, stock left), time an action.',
      `New: Improve and repair cycles: Improve × 1 to ${JOB_GOES_MOST} held to one stock kind; failed pass +${IMPROVE_FAIL_LEAST} to ${IMPROVE_FAIL_LEAST + IMPROVE_FAIL_SPREAD} damage; over ${MEND_DAMAGE}: Repair to 0, then the rest. `
        + 'Stops at the first of: count, out of the chosen kind, target QL, max QL. Never draws another kind (another metal, wood, or an ingot for a lump).',
    ],
  },
  {
    n: 521,
    day: '2026-11-11',
    lines: () => ['Fixed: trails on ground under a pond or the sea: drawn on the bed, under the water, as much as the water shows (was: not drawn on any tile with water).'],
  },
  {
    n: 520,
    day: '2026-11-11',
    lines: () => ['Fixed: top of a waterfall off a pond: water drawn only over the pond (was: up to 2 tiles along the dry edge either side of the lip).'],
  },
  {
    n: 519,
    day: '2026-11-10',
    lines: () => [
      'New: Travel back on a Telestone in the pack: to the spot your last Telestone journey left from. Once a journey, no cooldown, any distance.',
    ],
  },
  {
    n: 518,
    day: '2026-11-07',
    lines: () => [
      'Changed: brewing is in a barrel only; Start a brew is no longer on wells and fountains.',
      `Changed: lye takes ${LYE_ASH_PER_LITRE} ash a litre of water: a bucket (${BUCKET_LITRES} L) ${lyeAshFor(BUCKET_LITRES)} ashes (was 2).`,
      'New: Leach into lye on a barrel of water: every litre in it, one ash a litre, from the pack or stores within reach. Not on wells.',
      `New: Fill with water on a barrel: to the brim at a shore (within ${WATER_AT_HAND} tile), or what the fullest well or fountain within reach holds. Not over another liquid.`,
      'Fixed: Shoe it is on a mount\'s and a draught beast\'s menu (it was on no menu). Leach into lye is on a barrel\'s menu.',
      `Fixed: wild fruit trees on their islands, ${percent(OWN_FRUIT_SHARE)} of each island's wild fruit trees: ${REGIONS.map((R) => [R, R.trees.filter((t) => ISLAND_FRUIT.includes(t))] as const)
        .filter(([, own]) => own.length).map(([R, own]) => `${listed(own.map((t) => TREE_DEFS[t].name.toLowerCase()))} on ${R.name}`).join('; ')}. `
        + `${percent(OWN_FRUIT_SHARE)} of the wild apple and olive trees off settlements on those islands, at their own age (was: only on the map with the fog off).`,
      `Fixed: with the fog off, the map and the world show only land read from the island; the rest is dark until read, ${LAND_STEP} × ${LAND_STEP} tiles `
        + `every ${LAND_UNFOGGED_EVERY} s, nearest first (was: drawn from the seed, without anybody's changes).`,
      `Fixed: nutrition, sleep bonus, meal boosts, knacks, titles and wounds shown from the moment a page opens (was: empty for up to ${HEARTBEAT} s after a refresh).`,
    ],
  },
  {
    n: 517,
    day: '2026-11-06',
    lines: () => ['Fixed: a repeated mould pour takes the same metal from the same place as the first pour (was: queued, the pack\'s stack of that metal in place of a store\'s).'],
  },
  {
    n: 516,
    day: '2026-11-06',
    lines: () => [
      'Removed: the altar\'s Call on it casts (Call, Mend, Light of the dawn, Circle of cunning, Fair wind, Bounty), and the two journal goals for Circle of cunning. Blessings already on a tool stay. Praying, favour and patron spells unchanged.',
      'Removed: Prayer from the minor bauble skills (no action is done with it now); a Prayer bauble already made has no effect.',
    ],
  },
  {
    n: 515,
    day: '2026-11-06',
    lines: () => [
      `New: horseshoes on draught beasts (${SPECIES.roxxen.name} line). In the traces, at the shod share of the team: speed on laid stone +${percent((SHOE_PACE - 1) * HAUL_SHOE_SHARE)}; step ${metres(SHOE_STEP * HAUL_SHOE_SHARE)} m steeper.`,
    ],
  },
  {
    n: 514,
    day: '2026-11-06',
    lines: () => [
      `Changed: ${SPECIES.roxxen.name} line driving learned ${LEARNS_SAYS.pull} (was ${percent(LEARN_PACE.pull / PULL_PACE_TIMES)}): ${PULL_PACE_TIMES}× the rate.`,
      'Changed: Work around me storage: no crate or storage furniture on any settlement; the cart you pull, what you drive and the boat you are in still count.',
      'Fixed: dragging a thing between windows or onto a crate dropped the frame rate to a few a second while the button was down. Escape lets go of what is carried.',
      'Fixed: the frame rate at sea fell the longer you sailed, as the remembered sea round you grew; the sea picture now clips it by rows, not by tiles.',
      `Changed: ${itemDef('bulk_bin').name} holds ${furnitureDef('bulk_bin').capacity} (was 400); ${itemDef('craft_bin').name} holds ${furnitureDef('craft_bin').heft} kg (was 2500). Every bin standing, before wood, perk and rarity.`,
      'Fixed: a wildermon shut into its crate from Work around me still counted as working round you, and one set to a post out of that crate was on the post and round you at once. A crated wildermon holds no post and works round nobody, whatever put it in its crate; every one left that way is put right.',
    ],
  },
  {
    n: 513,
    day: '2026-11-05',
    lines: () => {
      const d = SPECIES.spitta, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('spitta')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 512,
    day: '2026-11-05',
    lines: () => {
      const d = SPECIES.frosta, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('frosta')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 511,
    day: '2026-11-05',
    lines: () => [
      ...removedSays(GONE_511),
      `Changed: planting vines: ${SPECIES.brambo.name} line (was: ${REMOVED_KINDS.rootle.name}). ${bushVineSays()}`,
    ],
  },
  {
    n: 510,
    day: '2026-11-05',
    lines: () => {
      const d = SPECIES.crumbud;
      const [one, two] = d.stages!;
      const food = d.diet.map((id) => itemDef(id).name.toLowerCase());
      return [
        `Added: ${d.name}, wild only ${seasonSays(d.season!)}, every year, by UTC calendar. Other days: none spawn and wild ones vanish; tamed, kept or bred ones stay all year.`,
        `Added: health ${d.health}, attack ${d.attack}; taming ${d.tameLevel}, base ${percent(d.tameChance)} per offering; takes ${listedOr(food)} from your hand. Tamed: uses ${abilityName(d.ability!)} in a fight: ${abilitySays(d.ability!)}. Wild: fights like any other and always strikes back when struck.`,
        `Added: evolves into ${one.name} at level ${EVOLVE_AT[0]} (${stageSays(1, false)}) and ${two.name} at level ${EVOLVE_AT[1]} (${stageSays(2, false)}); both vs ${article(d.name)} ${d.name}. Stage 3 skill: ${two.name} ${perkSays('crumbud')}. Level = body strength, learned keeping watch over a settlement.`,
        'Each stage: own model, animations and voice.',
      ];
    },
  },
  {
    n: 509,
    day: '2026-11-05',
    lines: () => {
      const d = SPECIES.scorcha, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('scorcha')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 508,
    day: '2026-11-05',
    lines: () => {
      const d = SPECIES.hoppa, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('hoppa')}.`,
        'Each stage: own model, animations and voice; barrel tap on its left side.'];
    },
  },
  {
    n: 507,
    day: '2026-11-05',
    lines: () => [
      ...removedSays(GONE_507),
      'Ridden or in the traces when it changed: got down from, let out of the traces.',
      'Removed: part bucket of milk from milking (every kind milked fills a bucket).',
    ],
  },
  {
    n: 506,
    day: '2026-11-05',
    lines: () => {
      const d = SPECIES.brambo, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('brambo')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 505,
    day: '2026-11-05',
    lines: () => {
      const d = SPECIES.chissa, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('chissa')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 504,
    day: '2026-11-05',
    lines: () => {
      const d = SPECIES.whirla, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('whirla')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 503,
    day: '2026-11-05',
    lines: () => [
      ...removedSays(GONE_503),
      `Changed: charging smelters: ${SPECIES.embra.name} line (was: ${REMOVED_KINDS.forga.name}). ${SPECIES.embra.name}: ${STOKE_SMELT_SAYS} (was: ${SPECIES.embra.stages![0].name} on).`,
      'Removed: making rope and distilling as worker tasks; by hand only.',
    ],
  },
  {
    n: 501,
    day: '2026-11-05',
    lines: () => [
      'Changed: Crafting search: shut recipes not read are hidden; "Show locked" lists them, found by name only. "Locked recipes: N · Show" under a search that matched any.',
      `Changed: meal boost (skill gain +${percent(BOON_BONUS)}): only dishes off a shut recipe, on fixed skills: ${listed(BOON_FOODS.map((id) => `${itemDef(id).name.toLowerCase()} ${listed(knacksOf(id).map(skillWord))}`))} (was: every dish and drink, one skill per island).`,
      `Removed: meal boost from other food, brews, spirit and tinctures; Take tincture (was: ${TINCTURE_NAMES} +${percent(TINCTURE_BONUS)} for ${dur(TINCTURE_SECONDS)}).`,
      'Added: Cherry preserves, its own dish (was: preserves).',
    ],
  },
  {
    n: 502,
    day: '2026-11-05',
    lines: () => [
      `Added: Formula, per butchering: ${listed(bookDrops('formula').filter((d) => !VOLCANO_KINDS.includes(d.kind)).map((d) => `${d.kind} ${percent(d.odds)}`))}; one not read first. ${BOOKS.formula.label}: opens it for good, Formula used up; already open: not read.`,
      `Changed: all ${lockedRecipes('formula').length} enchantment scrolls: shut until its Formula is read (was: open to all). Crafting window: greyed, padlocked.`,
    ],
  },
  {
    n: 500,
    day: '2026-11-05',
    lines: () => {
      const shut = lockedRecipes('recipe').map((r) => recipeTitle(r).toLowerCase());
      return [
        `Added: Recipe, ${percent(RECIPE_DROP_ODDS)} per butchering of a ${listedOr(RECIPE_DROPPERS.filter((id) => !VOLCANO_KINDS.includes(id)))} carcass; one not read first. Read recipe: opens it for good, Recipe used up; already open: not read.`,
        `Changed: ${listed(shut)}: shut until its Recipe is read (was: open to all). Crafting window: greyed, padlocked. Simma: does not cook them.`,
      ];
    },
  },
  {
    n: 499,
    day: '2026-11-05',
    lines: () => [`Changed: butchered, ${SPECIES.siffa.name}, ${SPECIES.glimmip.name} and ${SPECIES.potta.name} lines give no dragon scale (was: 5, 4 and 2). Dragon scale: dragon only, ${SPECIES.dragon.butcher.scale} per carcass.`],
  },
  {
    n: 498,
    day: '2026-11-05',
    lines: () => {
      const names = SPECIES.goblin.subspecies!;
      return [
        `Added: ${names.length} goblin subspecies, 1 in ${names.length} wild each: ${listed(names)}. Same health, blow and speed. Name in hover, target bar, log and Examine; Field guide: Subspecies.`,
        `Changed: goblin models (was: one goblin in a jerkin with a notched blade): ${names[0]}, top-knot, patched tunic, rune-scratched cleaver; ${names[1]}, plum hood and cape, red-rune hide shield, curved blade; ${names[2]}, horned skull cap, mint warpaint and eyes, mint glass knife.`,
        `Added: goblin strike drawn, ${ACT_SECS.strike} s: ${names[0]}, overhead chop, gold sparks; ${names[1]}, sweep from behind the shield; ${names[2]}, lunge and stab, mint flash.`,
      ];
    },
  },
  {
    n: 496,
    day: '2026-11-05',
    lines: () => {
      const names = SPECIES.dragon.subspecies!;
      return [
        `Added: ${names.length} dragon subspecies, 1 in ${names.length} wild each: ${listed(names)}. Same health, blow and speed. Name in hover, target bar, log and Examine; Field guide: Subspecies.`,
        `Changed: dragon models, big wings on all three: ${names[0]}, bat wings and rune channels; ${names[1]}, stone wings, runestones on its back; ${names[2]}, hovering, fin wings, rune bands.`,
        `Added: dragon strike drawn, ${ACT_SECS.strike} s: ${names[0]} fire, ${names[1]} gold fire with its runes lit, ${names[2]} lightning.`,
      ];
    },
  },
  {
    n: 495,
    day: '2026-11-05',
    lines: () => {
      const names = SPECIES.ogre.subspecies!;
      return [
        `Added: ${names.length} ogre subspecies, 1 in ${names.length} wild each: ${listed(names)}. Same health, blow and speed. Name in hover, target bar, log and Examine; Field guide: Subspecies.`,
        `Changed: ogre models (was: one ogre carrying a tree): ${names[0]}, rune-cut standing stone club; ${names[1]}, rune-riveted iron cuffs, chain and a gate on its back; ${names[2]}, standing stones and moss on its back, root club.`,
        `Added: ogre strike drawn, ${ACT_SECS.strike} s: club or both fists down, dust ring and rune sparks at the blow.`,
      ];
    },
  },
  {
    n: 497,
    day: '2026-11-05',
    lines: () => {
      const names = SPECIES.orc.subspecies!;
      return [
        `Added: ${names.length} orc subspecies, 1 in ${names.length} wild each: ${listed(names)}. Same health, blow and speed. Name in hover, target bar, log and Examine; Field guide: Subspecies.`,
        `Changed: orc models (was: one grey orc with an axe): ${names[0]}, amber rune brands, spiked crest, cleaver; ${names[1]}, steel cuirass, horned helm, rune shield, bearded axe; ${names[2]}, hide cloak, glowing teal rune paint, skull staff.`,
        `Added: orc strike drawn, ${ACT_SECS.strike} s: cleaver chop overhead; shield thrust and axe chop; staff stamp with a ring of light.`,
      ];
    },
  },
  {
    n: 494,
    day: '2026-11-05',
    lines: () => ["Fixed: Work around me: a worker fills and takes from only its keeper's storage, their settlement's, and what they pull, drive or are aboard. Was: any unlocked store in reach, a neighbour's too."],
  },
  {
    n: 493,
    day: '2026-11-05',
    lines: () => ['Changed: help search: sections with the words in their heading first, then the rest by number of matches.'],
  },
  {
    n: 492,
    day: '2026-11-05',
    lines: () => [`Fixed: skill gain numbers: a skill past ${SKILL_TOP} showed its amount past ${SKILL_TOP} as a gain on every update ("Digging +0.37" on tracking, prospecting, drinking).`],
  },
  {
    n: 491,
    day: '2026-11-05',
    lines: () => ['Changed: top of a waterfall: the colour and width of the water above it, no pale band or white edge line at the lip; pool curtains and aqueduct spouts the same.'],
  },
  {
    n: 490,
    day: '2026-11-05',
    lines: () => [
      `Added: ${itemDef(WINTER_FUR_PART).name.toLowerCase()} from butchering in winter ×${WINTER_FUR}.`,
      `Added: critter caches, winter only: a cache per ${CACHE_EVERY}×${CACHE_EVERY} tiles, hidden, not within ${CACHE_DEED_GAP} tiles of a settlement, gone when winter ends.`
        + ` Search for caches (tile menu): nearest within Track's reach, read as Track reads; its tile within ${CACHE_SPOT_BASE} tiles, a tile further every ${CACHE_SPOT_EVERY} Tracking levels.`
        + ` Dig up cache (on that tile, first to finish takes it): ${CACHE_DRAWS} draws, a draw more every ${CACHE_DRAW_EVERY} Tracking levels, QL by Tracking.`,
      // As the table stood then: its metal lumps were taken out on 11-18 (690).
      'Cache draws, opening by Tracking: 3 × ice mote from 0, 2 × life mote from 0, ancient seed jar from 0, 2 × mithril lump from 20, tarnished bauble from 30, 2 × glimmersteel lump from 40, 2 × adamantine lump from 60, 2 × seryll lump from 80. Odds at 100: 3 × ice mote 30%, 2 × life mote 20%, ancient seed jar 15%, 2 × mithril lump 10%, tarnished bauble 8%, 2 × glimmersteel lump 7%, 2 × adamantine lump 6%, 2 × seryll lump 4%.',
    ],
  },
  {
    n: 489,
    day: '2026-11-05',
    lines: () => [
      `Added: the season's motes on every island: ${percent(SWIRL_SEASON)} of mote swirls on land, after dark and light. ${listed(SEASONS.map((s) => `${capital(SEASON_ELEMENT[s])} in ${s}`))}.`,
    ],
  },
  {
    n: 488,
    day: '2026-11-05',
    lines: () => [
      'Fixed: a hod carrier stands at the foot of a flight a storey up, where the flight below comes off, to fit a wall there. Was: idle with no stairs up, all other building work waiting.',
    ],
  },
  {
    n: 487,
    day: '2026-11-05',
    lines: () => [
      `Added: one device at a time per account. Another device playing: "${SEAT_ELSEWHERE}", Play here takes over and stops the other. Free after ${SEAT_STALE_S} s unheard. A reload keeps the tab's place.`,
    ],
  },
  {
    n: 486,
    day: '2026-11-04',
    lines: () => [
      'Changed: waterfalls redrawn: streams over ledges, ponds over their rims, pools, fountains and aqueduct spouts.',
    ],
  },
  {
    n: 485,
    day: '2026-11-04',
    lines: () => [
      `Added: Improve on packs. ${itemDef('sack').name}: needle and cloth, Tailoring. ${itemDef('satchel').name}, ${itemDef('backpack').name.toLowerCase()}: awl, needle and leather, Leatherworking. Worn, its quality sets its carry limit bonus.`,
    ],
  },
  {
    n: 484,
    day: '2026-11-04',
    lines: () => [
      'Changed: old, very old and shrivelled trees: no rune on the trunk, nor its glow at night.',
    ],
  },
  {
    n: 483,
    day: '2026-11-04',
    lines: () => [
      'Fixed: a worker fills only its keeper\'s storage: their own, a settlement store they may use, or storage on their settlement made by somebody of it. Not a neighbour\'s bin or crate under their settlement\'s square, beside a post or where it unloads.',
    ],
  },
  {
    n: 482,
    day: '2026-11-04',
    lines: () => [
      `Changed: I'm stuck (Settings) on the ground, when no walk gets ${UNSTICK_REACH} tiles out (a ledge, a cliff): to the nearest tile within ${UNSTICK_SEARCH} with one; else your settlement totem or the landing. Not mounted or driving.`,
    ],
  },
  {
    n: 481,
    day: '2026-11-04',
    lines: () => [
      'Fixed: a rare, supreme or fantastic thing put into a crate keeps its rarity, dye, blessing and maker: a pile of its own, not onto the plain pile.',
    ],
  },
  {
    n: 480,
    day: '2026-11-04',
    lines: () => [
      `Changed: ${ACTION_BY_ID.get('restore_relic')?.label} (relic pieces, tarnished bauble): needs a brush in the pack ("${RESTORE_TOOL_NEED}"); wears it. ${ACTION_BY_ID.get('investigate')?.label}: a trowel, as before.`,
    ],
  },
  {
    n: 479,
    day: '2026-11-04',
    lines: () => [
      `Added: Enchant on a restored statuette (pack), one option per patron, any patron: ${STATUE_MOTES} mote${STATUE_MOTES === 1 ? '' : 's'} of each of the ${MOTE_ELEMENTS.length} elements, `
        + `used up → ${listedOr(PATRONS.map(statueName))}; QL kept. ${SKILL_BY_ID.get('enchanting')?.name}; never fails.`,
      `Added: Pray on a patron's statue (pack), anywhere: as at an altar of the statue's QL; same favour, ${dur(PRAYER_REST)} wait and training. `
        + `Followers of its patron only ("${statueFollowers(PATRONS[PATRONS.length - 1])}"); no patron: refused.`,
    ],
  },
  {
    n: 478,
    day: '2026-11-04',
    lines: () => [
      `Changed: Drink from a barrel, well, fountain, bucket or skin: any liquid but ${listed([...UNDRINKABLE].map((l) => LIQUID_NAME[l]))} (was: water, milk, juice and brews only); ${DRINK_LITRES} litre a drink. `
        + `Bucket of water: ${percent(itemDef('water_bucket').drink ?? 0)} of thirst; bucket of whey: ${percent(itemDef('whey_bucket').drink ?? 0)} (was: not drinkable).`,
    ],
  },
  {
    n: 476,
    day: '2026-11-04',
    lines: () => [
      `New: ${GARDEN_BED.name.toLowerCase()}, Plan floor on any storey: ${describeNeeds(floorBill(GARDEN_BED.id), materialName, GARDEN_BED.id)} per tile; `
        + `mallet; trains carpentry. ${onlySaid(GARDEN_BED)}`,
      `Finished: a field. Sow, tend, harvest and patches from the storey you stand on; ${growthWords(GLASSHOUSE_GROWTH)} in every season, winter included, `
        + 'while nothing finished is above it or the nearest thing above is a glass roof.',
      `${BED_COVERED} A growing crop holds its progress until uncovered. One crop per tile, any storey. Settlement farm workers: beds up finished staircases. Hod carriers: its timber and dirt, not its ribbons.`,
    ],
  },
  {
    n: 477,
    day: '2026-11-04',
    lines: () => {
      const relic = (id: string): string => RELICS.find((r) => r.result === id)?.name ?? '';
      const [sword, plain] = [WEAPON_BY_ID.get(ANCIENT_SWORD), WEAPON_BY_ID.get('short_sword')];
      return [
        `Changed: ${article(relic(ANCIENT_HELM))} ${relic(ANCIENT_HELM)} restores into ${article(itemDef(ANCIENT_HELM).name)} ${itemDef(ANCIENT_HELM).name.toLowerCase()} (was: ${itemDef('helm').name.toLowerCase()}): `
          + `worn as a helm; sight radius +${ANCIENT_HELM_SIGHT} tiles.`,
        `Changed: ${article(relic(ANCIENT_SWORD))} ${relic(ANCIENT_SWORD)} restores into ${article(itemDef(ANCIENT_SWORD).name)} ${itemDef(ANCIENT_SWORD).name.toLowerCase()} (was: ${itemDef('short_sword').name.toLowerCase()}): `
          + `wielded as a short sword; swing time ×${ANCIENT_SWORD_SWING} (${sword?.swing} seconds, short sword ${plain?.swing}).`,
        `Added: neither improved nor repaired: Improve, Repair, repair kit, Mend, ancient whetstone and a worker mending the stores refused ("${unmendableSays({ id: ANCIENT_HELM })}"). `
          + 'Helms and short swords restored before: unchanged.',
      ];
    },
  },
  {
    n: 475,
    day: '2026-11-04',
    lines: () => [
      `Changed: ${ACTION_BY_ID.get('drop_dirt')?.label} at a corner of rock, ore or a seam: allowed (was: refused); +${DROP_RAISE} soil, tile dirt; ${ACTION_BY_ID.get('change_tile')?.label} on it as on any dirt. Soil dug off: the rock, ore or seam again.`,
    ],
  },
  {
    n: 474,
    day: '2026-11-04',
    lines: () => [
      `Changed: ${ACTION_BY_ID.get('drop_dirt')?.label} (was: Change tile), on a corner or at your feet: ${SPADEFUL} dirt, clay or sand, corner +${metres(DROP_RAISE)} m and +${DROP_RAISE} soil; tile type unchanged (was: laid as that dirt, clay or sand).`,
      `Added: ${ACTION_BY_ID.get('change_tile')?.label} (a tile of ${listed([...BURYABLE].map((t) => TILE_DEFS[t as TileType].name.toLowerCase()))}): ${SPADEFUL} dirt, clay or sand, tile laid as it; corner heights and soil unchanged. `
        + 'One option per dirt, clay or sand carried, not the tile\'s own. Not on rock, ores, seams, packed dirt, fields or paving.',
      'Fixed: Change tile at a corner of exposed rock, ore or a seam turned it to dirt.',
    ],
  },
  {
    n: 471,
    day: '2026-11-03',
    lines: () => {
      const set = BREWING_ACTION_BY_ID.get('set_brew_spring');
      return [
        `Added: ${BREW_SPRING.toLowerCase()}: barrel menu, ${set?.label} (${WATER_MOTES_EACH} water mote used up). Brews set going in it: ×${BREW_SPRING_MUL} the time, `
          + `${listed(BREWS.map((b) => `${b.name.toLowerCase()} ${dur(b.time * BREW_SPRING_MUL)} (was ${dur(b.time)})`))}. ${SPECIES.hoppa.name} line's brews in it: the same.`,
        `Refused: while a brew works ("Still fermenting."); a second mote ("${BREW_SPRING_ALREADY}"). Lost when the barrel is picked up. Examine and the barrel's line: "${BREW_SPRING}: brew time ×${BREW_SPRING_MUL}".`,
        'Fixed: barrel\'s brew time left, after a reload or coming back in range: time left (was: its whole brew time again, a finished brew shown working).',
      ];
    },
  },
  {
    n: 473,
    day: '2026-11-03',
    lines: () => [`New: Healer's poultice: ${ACTION_BY_ID.get('dress_poultice')?.label} (you or somebody beside you), ${ACTION_BY_ID.get('treat_poultice')?.label} (a wildermon). `
      + `${LIFE_MOTES_EACH} life mote per go that takes; health healed ×${POULTICE_HEAL}; on a person, the next worst uninfected wound closed too. Slipped dressing, bad treatment: mote kept.`],
  },
  {
    n: 472,
    day: '2026-11-03',
    lines: () => [
      `Added: ${ACTION_BY_ID.get('set_aqueduct_mote')?.label} (finished, dry aqueduct, within ${PULL_REACH} tiles of its head): ${WATER_MOTES_EACH} water mote used up; a spring at its head (in its pool, or at the bottom of its hollow), feeding what a dug spring would. `
        + `Not counted in your ${SPRINGS_EACH} springs; gone when the aqueduct is pulled down. Refused on an aqueduct fed already: "${aqMoteFed('spring at x, y')}"`,
      'Added: aqueduct menu, while water runs: "Fed by: spring at x, y" or "Fed by: water mote at x, y".',
    ],
  },
  {
    n: 469,
    day: '2026-11-03',
    lines: () => ['Changed: garden steps: carts and wagons drive them (was: refused); mounts, as before.'],
  },
  {
    n: 468,
    day: '2026-11-03',
    lines: () => ['Changed: garden steps: no flower pots on the landings.'],
  },
  {
    n: 466,
    day: '2026-11-03',
    lines: () => {
      // Ordinary actions at an even roll from level 1 to the mark, with the rule and without it.
      const goes = (gain: (v: number, base: number, roll: number) => number): number => {
        let n = 0;
        for (let v = 1; v < EARLY_SKILL_BELOW; n++) v += gain(v, ORDINARY_GAIN, 1);
        return n;
      };
      return [
        `Changed: skill gain below ${EARLY_SKILL_BELOW}: ×${EARLY_SKILL_MUL}, multiplied part up to ${EARLY_SKILL_BELOW}. Ordinary actions from 1 to ${EARLY_SKILL_BELOW}: ${goes(playerGain)} (was ${goes(skillGain)}).`,
        `Skills window: "Gain ×${EARLY_SKILL_MUL} below ${EARLY_SKILL_BELOW}" on each skill under it. Wildermon skills and class level: unchanged.`,
      ];
    },
  },
  {
    n: 464,
    day: '2026-11-03',
    lines: () => {
      const c = JOURNAL[1];
      return [
        `Added: journal chapter ${c.name}, after ${JOURNAL[0].name}: ${c.goals.map((g) => g.text).join('; ')}. Each with its how-to.`,
        `Changed: ${c.goals[0].text.toLowerCase()}: moved here from The wildermon. Already ticked: stays ticked.`,
      ];
    },
  },
  {
    n: 463,
    day: '2026-11-03',
    lines: () => [`Added: map: a dashed ring round each Runestone, ${DEED_STONE_GAP} tiles out from its edge: no new settlement inside.`,
      `Added: map legend, under the map: ${listed(MAP_LEGEND.map((l) => l.label))}.`],
  },
  {
    n: 462,
    day: '2026-11-03',
    lines: () => [`New: Preview settlement here (tile menu, stake in the pack): border at level ${deedLevel(null)} (${deedAcrossAt(deedLevel(null))} by ${deedAcrossAt(deedLevel(null))} tiles) and, fainter, at level ${MAX_DEED_LEVEL} `
      + `(${deedAcrossAt(MAX_DEED_LEVEL)} by ${deedAcrossAt(MAX_DEED_LEVEL)}), drawn on the ground; red where founding is refused. Log: the refusal, or allowed. Stake not spent.`],
  },
  {
    n: 465,
    day: '2026-11-03',
    lines: () => [
      `Added: death grace: your first ${DEATH_GRACE_HOURS} h played. ${GRACE_SPARES}`,
      `Played time: on the island, browser heard from within ${PLAYED_GAP} s; not away, logged off or asleep. Time left: Death grace in the effects row and on the Respawn chooser.`,
      `Characters already ashore: played time set to the time since coming ashore, at most ${DEATH_GRACE_HOURS} h.`,
    ],
  },
  {
    n: 461,
    day: '2026-11-03',
    lines: () => [`Added: Help (${defaultKey('win_help')}), first page: First hour. The ${JOURNAL[0].goals.length} ${JOURNAL[0].name} goals, each with its key or menu; eating the starting food; taming.`],
  },
  {
    n: 460,
    day: '2026-11-03',
    lines: () => [`Added: Field guide (${defaultKey('win_guide')}), index: Tameable now (your Taming): kinds and stages seen with taming at or under your Taming. Not monsters. With the search: both.`],
  },
  {
    n: 459,
    day: '2026-11-03',
    lines: () => [`Added: starting food: ${STARTER_FOOD_COUNT} ${itemDef(STARTER_FOOD).name.toLowerCase()} at QL ${KIT_QL}, food bar +${percent(foodFill(STARTER_FOOD, KIT_QL))} each (${percent(STARTER_FOOD_COUNT * foodFill(STARTER_FOOD, KIT_QL))} in all). First coming ashore only; not a kit piece (eaten, traded, into the grave; not given again).`],
  },
  {
    n: 467,
    day: '2026-11-03',
    lines: () => [
      `Added: safe ring: ${num(SAFE_RING)} tiles round the island's spawn and each of the ${num(RUNESTONES.length)} Runestones (was: 24 tiles each way round the spawn only). `
        + `No spawns there of ${listed(Object.values(SPECIES).filter(ringKeepsOut).map((d) => `${d.name.toLowerCase()}s`))}; those already there and in no fight: removed.`,
      `Added: inside it: no hunt started on you, or by one, standing there; one hunting you there or come into it: stops, goes home, ignores you for ${num(Math.round(HUNT_REST))} s.`,
      'Changed: a creature you struck or drew onto you with a class skill: fights on inside it (was: let go on the spawn beach). A Sanctuary: unchanged.',
    ],
  },
  {
    n: 458,
    day: '2026-11-02',
    lines: () => [`Changed: cooked meat in a wildermon's diet: also ${listed(COOKED_MEAT_TOO.map((id) => itemDef(id).name.toLowerCase()))}. Feeding and taming bait alike.`],
  },
  {
    n: 457,
    day: '2026-11-02',
    lines: () => [`Changed: founding a settlement: its token at least ${DEED_STONE_GAP} tiles from every runestone. Settlements already standing stay.`],
  },
  {
    n: 456,
    day: '2026-11-02',
    lines: () => [
      `Fixed: cart or wagon under a bridge: under a ${BRIDGES.rope.name.toLowerCase()}, a wagon under a deck of fewer than ${WAGON_WIDTH} lanes, and under a bridge up a storey, `
        + 'across its lanes and under its ends (was: held at the deck\'s edge).',
      'Under a deck: ground, on foot, mounted or on wheels. Wheels onto a deck: at its end on the ground, where it carries them.',
    ],
  },
  {
    n: 455,
    day: '2026-11-02',
    lines: () => [
      'Fixed: drawing time per frame on the move past trees, graphics chip on: solid tree bakes, their ferns, flat trees and bushes painted in memory; no read-back off the chip. '
        + 'Bench, walk past 202 trees: median 0.92 s → 0.06 s, worst 3.5 s → 0.09 s.',
      `Fixed: ground edge pictures made per frame on the move: at most ${num(HEMS_A_FRAME)} (was up to 291), the rest drawn direct.`,
    ],
  },
  {
    n: 454,
    day: '2026-11-02',
    lines: () => {
      const d = SPECIES.simma, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('simma')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 453,
    day: '2026-11-02',
    lines: () => ['Added: field guide search: name, line or task of the kinds seen; kinds not seen hidden while searching.'],
  },
  {
    n: 452,
    day: '2026-11-02',
    lines: () => {
      // What each needed before.
      const was: Record<string, number> = { magga: 5, grazza: 6, dippa: 6, sedra: 8, grubba: 8, wurla: 8, bogga: 10, plucka: 10, brambo: 10,
        sprigga: 10, petta: 10, holla: 12, snedda: 14, scurra: 14, ambra: 18, vesp: 18, dulla: 24, rowl: 35, wadd: 38 };
      const lines = Object.entries(was).map(([id, n]) => `${SPECIES[id].name} line ${SPECIES[id].tameLevel} (was ${n})`);
      return [`Changed: taming needed, lines that gather: ${lines.join(', ')}. A wild one evolved: +${WILD_STAGE_TAME} a stage.`];
    },
  },
  {
    n: 451,
    day: '2026-11-02',
    lines: () => [`Changed: founding a settlement: its token at least ${DEED_SPACING} tiles from every other settlement's token on one axis (borders at level ${MAX_DEED_LEVEL} ${DEED_GAP} tiles apart; was: no overlap at level 1). Settlements already standing stay.`],
  },
  {
    n: 450,
    day: '2026-11-02',
    lines: () => {
      const rox = SPECIES.roxxen, chip = SPECIES.quarra;
      return [
        `Changed: climbing per tile in the traces or under a rider: base gain ${HAUL_LEARN_450} flat (was 0.05), ${HAUL_LEARN_450 + HAUL_LEARN_STEEP_450} at a rise of ${HAUL_STEEP_AT_450}+ (was 0.55). `
          + `Same base as ${rox.name} line driving per tile; ${rox.name} line learning pace ${percent(PACE_258.pull)} on top.`,
        `Changed: wildermon level and evolution stage: its level skill only (its task's, its own, or climbing for a draught kind or mount with neither); was its highest skill. `
          + `Climbing in the traces, fighting, any other skill: no level, no evolution (e.g. ${chip.name} line: mining only).`,
        `Already evolved by another skill: kept at its stage, level skill raised to the stage's level (${EVOLVE_AT[0]} or ${EVOLVE_AT[1]}).`,
      ];
    },
  },
  {
    n: 449,
    day: '2026-11-02',
    lines: () => [`Changed: ${SPECIES.bura.name} taming needed: ${SPECIES.bura.tameLevel} (was 22); a wild ${SPECIES.bura.stages![0].name} or ${SPECIES.bura.stages![1].name} +${WILD_STAGE_TAME} a stage.`],
  },
  {
    n: 448,
    day: '2026-11-02',
    lines: () => [`Added: map: a purple square at every settlement on the island, its border once ${SETTLEMENT_BORDER_PX} px or more across; yours with a white centre; named with Names on.`],
  },
  {
    n: 447,
    day: '2026-11-02',
    lines: () => [`Changed: anvil mould: ${MOULD_BY_ID.get('anvil_mould')!.lumps} lumps (was: 80).`],
  },
  {
    n: 446,
    day: '2026-11-02',
    lines: () => ['Changed: edge panning off by default, and off for anyone who had not set it in Settings (Push the view at the screen edge). On: Settings, O.'],
  },
  {
    n: 445,
    day: '2026-11-02',
    lines: () => [`Added: hover card, wild ones and yours off work: settlement task (e.g. Settlement task: ${GATHER_VERB.forage}).`],
  },
  {
    n: 444,
    day: '2026-11-02',
    lines: () => [`Added: a wildermon's size and colour form (e.g. ${formName(SPECIES.rabba, 'small')}: ${formGives('small')}) in its hover card, on Examine, and on the Wildermon window's line under its name (was: only lower on its card).`],
  },
  {
    n: 443,
    day: '2026-11-02',
    lines: () => ['Changed: account page tabs: Sign up, Sign in (were: Make an account, I already have one). Their buttons: Sign up, Sign in.'],
  },
  {
    n: 442,
    day: '2026-11-02',
    lines: () => [
      'Fixed: dying on a long walk (a map pin, Walk home): the walk went on from the spawn and the chooser of where to wake shut before a pick. A death now ends the walk.',
      `Fixed: the chooser of where to wake took a key held from the fight as a pick. No pick in its first ${RESPAWN_ARM_MS / 1000} s or from a held key; no card chosen until Tab or an arrow.`,
    ],
  },
  {
    n: 441,
    day: '2026-11-02',
    lines: () => [
      `Added: Work around me (a wildermon's menu, Wildermon window): the wildermon following you, within ${POST_FOLLOW_REACH} tiles, ${AROUND_MOST} at a time, works its task within its work range of you, into storage in reach you may use (crates, storage furniture, carts, wagons, boats).`,
      `Work around me: idle with no storage in reach, or storage full; nothing dropped. Tasks: gathering, and at the stores ${listed(aroundStoreTrades())}. Not settlement-only tasks (guarding, stoking, stations, buildings, wildermon).`,
      'Work around me: Stop in the status panel or its menu, or offline: back to following you; another following you by then: as a post\'s worker goes. Not counted against settlement working slots.',
    ],
  },
  {
    n: 440,
    day: '2026-11-02',
    lines: () => [`Fixed: field guide: a freeze of several seconds on opening. Pictures fill in a few a frame, ${SLICE_MS} ms of drawing a frame at most; wildermon models load ${LOADING_AT_ONCE} at a time, those in the world first.`],
  },
  {
    n: 439,
    day: '2026-11-02',
    lines: () => [
      `Added: map zoom (wheel or pinch, down to ${MAP_ZOOM_MIN} tiles across) and pan (drag). Fit: back to the land seen, following you.`,
      'Fixed: map: a click, a mark or a double-click walk landing off the tile under the pointer when the map window is not square.',
    ],
  },
  {
    n: 438,
    day: '2026-11-02',
    lines: () => [
      `Added: UI Menu: the journal's ${JOURNAL_TABS.length} tabs (${JOURNAL_TABS.map(([, label]) => label).join(', ')}) and Settings: Keys, each with its key.`,
    ],
  },
  {
    n: 436,
    day: '2026-11-02',
    lines: () => {
      const d = SPECIES.crakka, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('crakka')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 435,
    day: '2026-11-02',
    lines: () => {
      const d = SPECIES.glossa, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('glossa')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 433,
    day: '2026-11-02',
    lines: () => {
      const d = SPECIES.salva, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('salva')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 429,
    day: '2026-11-02',
    lines: () => [`Changed: game start: 2.5 MB less code to download (8.9 MB to 6.4 MB). Each wildermon line's models load when one is first in view, its voice when one is first in earshot; until then, its name and health bar only. Lines not drawn for ${FORGET_AFTER / 60_000} minutes free their pictures.`],
  },
  {
    n: 424,
    day: '2026-11-02',
    lines: () => ['Fixed: castings a smelter worker (Forga, Slugember, Slugferno) takes into the stores keep their piece, and can be smithed at an anvil (was: "Casting (bronze)", no anvil option).'],
  },
  {
    n: 423,
    day: '2026-11-01',
    lines: () => {
      const act = (id: string): string => ACTION_BY_ID.get(id)?.label ?? id;
      const brush = itemDef(SCRUB_TOOL).name.toLowerCase();
      const pieces = listedOr(FURNITURE.filter((f) => DYEABLE_ITEMS.has(f.id)).map((f) => `${article(f.name)} ${f.name.toLowerCase()}`));
      return [
        `Added: ${act('scrub_dye')} (a dyed thing in your pack, or ${pieces} set down; its padlock must admit you), ${act('scrub_wall_paint')} (a painted side), `
          + `${act('scrub_floor_paint')} (a painted floor): ${article(brush)} ${brush}, no lye, no skill; ${dur(goSeconds(SCRUB_TIME))} an action with a brush of no quality, `
          + `less with better; ${percent(SCRUB_WIND)} stamina; brush wear ${WEAR_PER_GO} an action.`,
        `Added: building menu of a finished side: ${act('paint_wall')}, ${act('strip_wall_paint')}, ${act('scrub_wall_paint')}; of a finished floor: ${act('paint_floor')}, `
          + `${act('scrub_floor_paint')} (was: not offered). Piece's menu: ${act('scrub_dye')}.`,
      ];
    },
  },
  {
    n: 422,
    day: '2026-11-01',
    lines: () => [
      `Changed: failed craft: each input it would have used damaged by its own QL, ${FAIL_DAMAGE_SAID}, straight line between; only the units it would have used; ${NEWS_DAMAGE_MAX} damage: gone; litre inputs: that share of the litres lost; nothing used up or handed back (was: every input kept, or on smelting, alloys, cooking, kilns and the rest every input lost and the bucket returned).`,
      `Changed: anvil: failed piece damages its casting (was: casting lost); failed strike damages its lump, spent only on a strike that comes off (was: lump lost). Failed brew: ingredients damaged, that share of the water lost (was: barrel emptied, ingredients lost). Failed dye recipe boil: dyestuffs and lye damaged (was: lost, bucket returned).`,
      'Changed: Nothing Wasted, Careful Builder, Second Heat, Keep the Stone: no damage on what they cover (was: inputs kept).',
    ],
  },
  {
    n: 421,
    day: '2026-11-01',
    lines: () => ['Fixed: starting kit: a tool put in a store or on the ground stays yours and is not given again on coming ashore (was: a new one at every coming ashore). One worn out is given again.'],
  },
  {
    n: 420,
    day: '2026-11-01',
    lines: () => {
      const d = SPECIES.flecha, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('flecha')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 419,
    day: '2026-11-01',
    lines: () => {
      const d = SPECIES.quill, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same plucking and stats. `
        + `Over ${article(d.name)} ${d.name}: ${one.name} ${stageSays(1, false, 'feather')}; ${two.name} ${stageSays(2, false, 'feather')}. Stage 3 skill: ${two.name} ${perkSays('quill')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 418,
    day: '2026-11-01',
    lines: () => [`Changed: goblins, orcs, ogres and dragons drawn ${MONSTER_GROWTH}× their size (was: 1×).`],
  },
  {
    n: 417,
    day: '2026-11-01',
    lines: () => {
      const d = SPECIES.scurra, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('scurra')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 416,
    day: '2026-11-01',
    lines: () => {
      const d = SPECIES.cindra, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('cindra')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 415,
    day: '2026-11-01',
    lines: () => {
      const d = SPECIES.cudda, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same milking and stats. `
        + `Over ${article(d.name)} ${d.name}: ${one.name} ${stageSays(1, false, 'milk and fleece')}; ${two.name} ${stageSays(2, false, 'milk and fleece')}. Stage 3 skill: ${two.name} ${perkSays('cudda')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 414,
    day: '2026-11-01',
    lines: () => {
      const d = SPECIES.bura, [one, two] = d.stages!, [p1, p2, p3] = d.pannier!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same stats. Stage 3 skill: ${two.name} ${perkSays('bura')}.`,
        'Each stage: own model, animations and voice.',
        `Changed: panniers: ${p1} items (${d.name}), ${p2} (${one.name}), ${p3} (${two.name}), × hauling blood (was: ${p1} at every stage).`,
        `Added: panniers on islands: open from its menu, the same window as a chest; keeper, and ranks with ${POWER.stores.label} on the keeper's settlement where it stands.`,
        `Added: panniers count as a store within ${CRAFT_REACH} tiles: crafting, station work, building, the Stores window.`,
        'Added: crate, release, cull, or a swap into a crate: refused until its panniers are empty. Turned loose by a settlement, post or work ending: panniers emptied onto the ground.'];
    },
  },
  {
    n: 413,
    day: '2026-11-01',
    lines: () => {
      const d = SPECIES.awla, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('awla')} (${RECIPE_BY_ID.get('make_shafts')!.count} to ${RECIPE_BY_ID.get('make_shafts')!.count! + STAGE_PERKS.awla.n}).`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 412,
    day: '2026-11-01',
    lines: () => {
      const d = SPECIES.carra, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('carra')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 411,
    day: '2026-11-01',
    lines: () => [
      // Cutting a vine took its sickle already (`CUTTING_TOOL`); it is newly worn, below.
      ...Object.entries(TOOL_JOBS).map(([tool, ids]) => `Changed: ${itemDef(tool).name.toLowerCase()} needed for ${listed([...new Set(ids.filter((id) => id !== CUT_VINE)
        .map((id) => ACTION_BY_ID.get(id)?.verb ?? id))])} (was: none).`),
      `Changed: tool wear on every go of a job that needs one, success or failure; improving: each tool its material needs. Newly worn: ${listed([...new Set(['smith', 'striking coins',
        'pour_mould', 'cast_anvil', 'fit_lock', 'shoe_creature', 'cut_vine', 'plan_building', 'add_to_building', 'plan_wall', 'plan_fence', 'build_wall', 'change_wall',
        'add_floor', 'plan_floor', 'build_floor', 'plan_column', 'build_column', 'improve_item'].map((id) => ACTION_BY_ID.get(id)?.verb ?? id))])} (was: no wear).`,
    ],
  },
  {
    n: 410,
    day: '2026-11-01',
    lines: () => {
      // The one the help shows too: equal red and blue, a quarter of the way down to black.
      const l = mixDye(pureDye('red', Math.round((DYE_QL_BLACK + DYE_QL_PURE * 3) / 4)), 1, pureDye('blue', Math.round((DYE_QL_BLACK + DYE_QL_PURE * 3) / 4)), 1);
      const name = (id: string): string => itemDef(id).name.toLowerCase();
      return [`Added: ${ACTION_BY_ID.get(MAKE_DYE_RECIPE)?.label} on a bucket of dye or a dye barrel: one sheet of ${name(CHART_SHEET)} becomes a ${name(DYE_RECIPE)} of the dye's mix and QL. `
        + `Name: colour and hex. Examine: per ${BOIL_LITRES} L of lye, each primary's share of ${kgSaid(shareGrams(DYE_PARTS))} kg of ${listed(PRIMARIES.map((p) => `${name(RECIPE_STUFF[p])} (${p})`))}.`,
        `Added: ${ACTION_BY_ID.get(BOIL_DYE_RECIPE)?.label}: a ${name(BOIL_IN)} and the dyestuffs listed; ${BOIL_LITRES} L of exactly the recipe's mix. QL: your alchemy's roll, at most the recipe's. `
          + 'Alchemy, time, stamina and failure as a dyestuff boil. Recipe kept.',
        `Example: ${colourWord(dyeHex(l))} (${dyeHex(l)}) at QL ${qlSaid(l.ql)}, ${sharesSaid(l)}: ${recipeShares(l).map((s) => `${kgSaid(s.grams)} kg of ${name(s.from)} (${s.count})`).join(', ')}.`];
    },
  },
  {
    n: 409,
    day: '2026-11-01',
    lines: () => [`Changed: ${itemDef(SMITH_TOOL).name.toLowerCase()} needed for firing a mould, pouring one, casting an anvil, smithing a casting, striking coins and fitting a padlock (was: none).`,
      'Changed: dye swatch after the item name (was: before).',
      'Added: Discord link on the sign-in page and in Settings.',
      'Added: Pere Games logo at the top right of the sign-in page, in a Faith-window frame; a still with reduced motion.',
      'Changed: craft window and craft queue: tools, ingredients, stations and materials capitalised: Hammer, 2 Sand, Hot smelter, Pine (was: hammer, 2 sand, hot smelter, of pine).'],
  },
  {
    n: 408,
    day: '2026-11-01',
    lines: () => {
      const d = SPECIES.dulla, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('dulla')}.`,
        `Changed: learning factor for cutting moss ${percent(PACE_258.moss)} (was 114%).`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 407,
    day: '2026-11-01',
    lines: () => [`Changed: starting kit: no ${KIT_LEFT_OUT.map((id) => itemDef(id).name.toLowerCase()).join(', ')} (was: one of each). ${STARTER_KIT.length - 1} tools and a water skin.`,
      'Removed: Starter frying pans, clay bowls, clay pots and clay jars already held; what was in them stays where they were.'],
  },
  {
    n: 406,
    day: '2026-11-01',
    lines: () => [`Added: wild reset: every ${WILD_RESET_DAYS} days at the tree rollover, every wild wildermon goes (not tamed, in a fight, held, trapped, ridden or a monster) and every region restocks. First reset: today.`],
  },
  {
    n: 405,
    day: '2026-11-01',
    lines: () => [
      ...RETRADED.map(([id, was]) => `Changed: ${kindNameOf(id)} settlement task: ${taskDoes(id)} (was: ${was}).`),
      `Changed: ${listed(RETRADED.filter(([, was]) => was === 'guarding').map(([id]) => kindNameOf(id)))}: no longer guard; no fight style or ability `
        + `(was: ${listed([...STYLE_NEWS.filter(([id]) => RETRADED.some(([r]) => r === id)).map(([, st]) => st),
          ...ABLE_NEWS.filter(([id]) => RETRADED.some(([r]) => r === id)).map(([, ab]) => abilityName(ab))])}).`,
      'Removed: glazing and butchering as settlement tasks: by hand only.',
      ...removedSays(GONE_405),
      `Changed: no ${listedOr(workerSkipsTools())} needed in the settlement stores. No perk needed for distilling or salves.`,
    ],
  },
  {
    n: 404,
    day: '2026-10-31',
    lines: () => ['Changed: starting-kit tools named Starter (tool): a Starter hatchet.',
      `Changed: starter tools cannot be sold or traded: barter, deal, parcel, stall price or order ("${BARTER_SAID.starter}").`],
  },
  {
    n: 403,
    day: '2026-10-31',
    lines: () => [`Changed: starting kit: one of each of ${STARTER_KIT.length - 1} tools at QL ${KIT_QL} (was: 10 tools), and a water skin. Cannot be improved.`,
      'Changed: on death, the starting kit stays on you (was: into the grave).',
      'Added: a missing starting-kit piece is given again on coming ashore and on waking after a death.'],
  },
  {
    n: 402,
    day: '2026-10-31',
    lines: () => {
      const d = SPECIES.tanna, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Tans ${STAGE_LOADS[0]}, ${STAGE_LOADS[1]} and ${STAGE_LOADS[2] + STAGE_PERKS.tanna.n} hides a cycle by stage. Stage 3 skill: ${two.name} ${perkSays('tanna')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 401,
    day: '2026-10-31',
    lines: () => {
      const d = SPECIES.sheela, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('sheela')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 400,
    day: '2026-10-31',
    lines: () => {
      const d = SPECIES.kemma, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays('kemma')}.`,
        'Each stage: own model, animations and voice.', `Changed: butchered, ${d.name} line gives feathers (was: fur).`];
    },
  },
  {
    n: 399,
    day: '2026-10-31',
    lines: () => {
      const d = SPECIES.snedda, [one, two] = d.stages!;
      return [`Changed: ${d.was![0]} is now the ${d.name} line; evolves to ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]} (was: no evolution). Same task and base stats.`,
        `Stage 2: ${stageSays(1)}; stage 3: ${stageSays(2)}. Stage 3 skill: ${two.name} ${perkSays('snedda')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 398,
    day: '2026-10-31',
    lines: () => [`Added: music by the island's hour and season, ${ALL_TRACKS.length} tracks: ${playlistSays()}.`,
      'Changes at a phrase end, over a harp bridge. Sign-in page: Music on/off button. Melody softer on every track.'],
  },
  {
    n: 397,
    day: '2026-10-31',
    lines: () => {
      const d = SPECIES.glimmip, [one, two] = d.stages!;
      return [`Added: the ${d.name} line, a settlement worker: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Settlement task: ${GATHER_DO.glass}. Any lit smelter of yours in reach, charged or not; does not light or fuel it. Lumps only. Level: ${GATHER_SKILL.glass}. Taming ${d.tameLevel}. Wild: on sand within ${WATER_RANGE} tiles of water, ${(100 * wildShare(d)).toFixed(1)}% of wild spawns. Eats ${d.baitHint}. Butchered: scales. Stage 3 skill: ${two.name} ${perkSays('glimmip')}.`,
        'Each stage: own model, animations and voice.'];
    },
  },
  {
    n: 396,
    day: '2026-10-31',
    lines: () => [`Fixed: sand, clay, peat and tar workers: no wait on a bed between goes, as with your own Collect (was: ${timeWords(FORAGE_COOLDOWN)}, and the tile refused Investigate for that long).`],
  },
  {
    n: 395,
    day: '2026-10-31',
    lines: () => [`Added: music: piano soundtrack, generated live. First track: ${BLOSSOM.name} (${BLOSSOM.bpm} BPM). Settings, Display tab: Music volume, ${Math.round(SETTING_DEFAULTS.music * 100)}% to start; 0 turns it off.`],
  },
  {
    n: 393,
    day: '2026-10-30',
    // The uses there were then: not the brewer's spring (471) nor the aqueduct's (472), which came after.
    lines: () => [`Changed: water mote cost: ${WATER_MOTE_USES.filter(([what]) => what !== BREW_SPRING && what !== AQUEDUCT_MOTE_USE).map(([what, n]) => `${what} ${n}`).join(', ')}. Used up when dug or built. Without: "${WATER_MOTE_NEED}"`],
  },
  {
    n: 392,
    day: '2026-10-30',
    lines: () => [`Changed: a worker with all of its work in range worked and on the ${FORAGE_COOLDOWN} s cooldown says "Idle: all in reach worked; next sand to collect in N s." (was: "Idle: no sand to collect within N tiles of the totem."). Every trade that works the ground.`],
  },
  {
    n: 391,
    day: '2026-10-30',
    lines: () => ['New: Settings: Rules (Game Rules) and Privacy (Privacy Policy) tabs.'],
  },
  {
    n: 390,
    day: '2026-10-30',
    lines: () => [
      'Added: Change wall (side), on a wall of a building, whether or not it can be removed: wall type, then material, at its bill; mallet. Finished wall: stands, shut and carrying, until the change is built (Build change, as Build wall); with the last material, the new wall. Still going up: replanned in place, new bill.',
      'Change wall refused: fence, half wall or railing on a wall a storey, jetty or roof rests on; a material lighter than the heaviest wall above, glass excepted; a counter with goods or takings; a padlocked portcullis. The standing type and material again: change dropped.',
    ],
  },
  {
    n: 389,
    day: '2026-10-30',
    lines: () => ['New: Settings, Display: I\'m stuck. Moves you to the ground floor, same tile, from any storey or a cellar.'],
  },
  {
    n: 388,
    day: '2026-10-30',
    lines: () => [
      'Fixed: staircase down from a storey with floor over its foot: off the flight across its foot, down to the storey under it (was: onto that floor, no way down).',
      'Changed: Mount from a storey up: "Mount: ground floor only. You: storey N." (was: "Stand next to …").',
    ],
  },
  {
    n: 387,
    day: '2026-10-30',
    lines: () => ['Changed: a walk refused on a pinned storey other than your own says "No path to storey N (pinned on the storey control)." (was: "No path there.").'],
  },
  {
    n: 386,
    day: '2026-10-30',
    lines: () => ['Fixed: a window resized to the bottom or right edge of the screen, text size other than 100%: holds its size (was: changed by up to 1 px every frame). Runecut at every such size, Classic at some.'],
  },
  {
    n: 385,
    day: '2026-10-30',
    lines: () => [`Changed: ${SPECIES.potta.name} line, task words: loads ${listed(POTTERY.map((p) => itemDef(p.unfired).name.toLowerCase()))} (was: "unfired pottery"). Same task.`],
  },
  {
    n: 384,
    day: '2026-10-30',
    lines: () => {
      const wall = listed(Object.entries(typeBill(GLASS_ROOF.id, 'solid').total).map(([id, n]) => `${n} ${materialName(id, n)}`));
      return [
        `Added: glass solid walls: Plan wall, Solid, Glass: ${wall} a wall; mallet, carpentry. Seen through. Count toward a glasshouse's walls all round.`,
        `Changed: glass refused elsewhere as "${onlySaid(GLASS_ROOF)}" (was: roofs only).`,
      ];
    },
  },
  {
    n: 383,
    day: '2026-10-30',
    lines: () => [
      'Fixed: mounted, a bridge\'s deck is ridden end to end where a cart may cross it (not a rope bridge), on the ground and up a storey. Was: under it on the ground; up a storey, down the wide staircases, across the ground and back up.',
      'Fixed: settlement workers cross a finished bridge between two floors of one storey (was: down the staircases and back up). Not a bridge between two storeys.',
      'Fixed: storey mode, a bridge\'s deck beside a building: its menu has the wall on its border with the building\'s floor. A click on the floor beside a bridge\'s end is the floor\'s (was: the bridge\'s).',
    ],
  },
  {
    n: 382,
    day: '2026-10-30',
    lines: () => [
      'Changed: taking another class in a slot already held uses a Bauble of Regret from the pack ("Take (Bauble of Regret)"); refused without one.',
      'Added: Undo on your patron and on your path (Faith window), with a Bauble of Regret in the pack: removes the patron with its spells, or the path with its picks, off the spell bar. Then a patron or path may be taken again.',
      'Removed: the silver price of a class change.',
    ],
  },
  {
    n: 381,
    day: '2026-10-30',
    lines: () => [`Changed: shaping clay takes a trowel: ${listed(RECIPES.filter((r) => r.tool === 'trowel' && r.skill === 'pottery').map((r) => r.label))}.`],
  },
  {
    n: 380,
    day: '2026-10-30',
    lines: () => [
      'Fixed: wildermon nobody named, carcasses and stud book records under a kind\'s old name: called by the kind\'s name now, and at every rename to come.',
      'Removed: old kind names in help ("was ...").',
    ],
  },
  {
    n: 379,
    day: '2026-10-30',
    lines: () => ['Changed: event log tab Talk is now Social.'],
  },
  {
    n: 378,
    day: '2026-10-30',
    lines: () => ['Added: settlement workers walk up a building\'s finished staircases, on at the foot and off at the head, to a store, a station or building work on an upper storey, through doors and gaps but not walls, and back down. Not ladders. Hod carriers fit a wall standing beside it on its storey, a floor or roof from the storey under it. No staircase up: "Idle: no stairs up to storey N." Its staircase down taken away: stays on that storey, "Idle: no stairs down from storey N.", until one is built.'],
  },
  {
    n: 377,
    day: '2026-10-30',
    lines: () => ['Fixed: wall tops in storey view: a wall under a hidden storey keeps its cap (was: an open slot, a joining wall\'s cap standing in it); moss on a cap only where no floor or roof of the storey above covers it; cap joints drawn solid (was: dotted).'],
  },
  {
    n: 376,
    day: '2026-10-30',
    lines: () => ['Removed: the first-steps card over the action bar and its setting. The journal keeps every goal.'],
  },
  {
    n: 374,
    day: '2026-10-30',
    lines: () => [...['petta', 'potta', 'rippa', 'papra'].map((id) => {
      const d = SPECIES[id], [one, two] = d.stages!;
      return `Changed: ${d.was![0]} is now the ${d.name} line: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Same task and stats. Stage 3 skill: ${two.name} ${perkSays(id)}.`;
    }), 'Each stage: own model, animations and voice.', `Changed: butchered, ${SPECIES.potta.name} line gives scales (was: fur).`],
  },
  {
    n: 375,
    day: '2026-10-30',
    lines: () => {
      const d = SPECIES.springlet, [one, two] = d.stages!;
      return [`Added: the ${d.name} line, a water mount: ${d.name}, ${one.name} at level ${EVOLVE_AT[0]}, ${two.name} at ${EVOLVE_AT[1]}. Saddle and bridle. Ridden: ${+d.speed.toFixed(2)} tiles a second on land; in water ${+(d.swimSpeed! * footing(0)).toFixed(2)} at 0 climbing, as a ${SPECIES.orse.name} line on land. Crosses deep water. Wild: only in deep water, ${(100 * wildShare(SPECIES.springlet)).toFixed(1)}% of wild spawns. Eats fish. Stage 3 skill: ${two.name} ${perkSays('springlet')}.`];
    },
  },
  {
    n: 373,
    day: '2026-10-30',
    lines: () => [`Sighted (log line for a rare or form wild one in view): by Tracking level. ${RARITIES.flatMap((r, step) => (step ? [`${r.name} from ${SIGHT_RARITY_AT[step]}`] : [])).join(', ')}; large and small form from ${SIGHT_FORM_AT.large}; pale and dark form from ${SIGHT_FORM_AT.colour}. Way and distance as finely as a track reads.`],
  },
  {
    n: 372,
    day: '2026-10-30',
    lines: () => [`Fixed: ${SPECIES.bevere.name} line: every log of a felled tree to your settlement stores (was: 1, the rest left at the stump).`],
  },
  {
    n: 371,
    day: '2026-10-30',
    lines: () => [`Fixed: names capitalised and weights set (was: 1 kg each): ${['altar', 'stall', 'mailbox', 'bell', 'statue', 'brazier']
      .map((id) => `${itemDef(id).name} ${itemDef(id).weight} kg`).join(', ')}.`],
  },
  {
    n: 370,
    day: '2026-10-30',
    lines: () => [`Fixed: ${SPECIES.dowse.name} line: the nails stand in its basket and crate (was: drawn through the sides, or sunk below the rim).`],
  },
];

/**
 * New traits as What's new 276 gives them: the plain ones on one line, by name, rarity and what each lifts; each
 * fighting blood name on a line of its own, by grade.
 */
function newTraitLines(ids: readonly string[]): string[] {
  const plain = ids.map((id) => traitOf(id)).filter((t): t is TraitDef => !!t && !t.family);
  const fights = FIGHTING.filter((f) => ids.includes(f.id));
  return [
    ...(plain.length ? [`Added: traits: ${plain.map((t) => `${t.name} (${t.tier}${t.aura ? ', communal' : ''}) ${traitSays(t)}`).join('; ')}.`] : []),
    ...fights.map((f) => `Added: fighting blood: ${f.name}${f.aura ? ' (communal)' : ''}, by grade: ${TIERS.map((tier) => `${tier} ${traitSays(traitOf(gradeId(f.id, tier)) as TraitDef)}`).join('; ')}.`),
  ];
}

/** The traits What's new 276 adds, a line each part. */
const TRAITS_276: readonly (readonly string[])[] = [
  ['steady_handed', 'ox_necked', 'hawk_eyed', 'lean', 'bookish', 'glutton', 'sure_footed', 'hearth_bred', 'thorned',
    'gentle_mouthed', 'dense_boned', 'fleece_heavy'],
  ['enduring', 'light_sleeper', 'fertile', 'twin_bearing', 'mutable', 'true_breeding', 'long_memoried', 'iron_stomached'],
  ['night_eyed', 'deep_pocketed', 'lucky_finder', 'settler'],
  ['venom_proof', 'fearless', 'quick_recovering', 'quick_clotting', 'crushing', 'ripping'],
];

/** The kinds that butchered into dragon scales until What's new 268. */
const UNSCALED = ['glossa', 'testa', 'thumpa', 'spitta', 'scorcha', 'brittla', 'stona'];

/** The nine kinds What's new 251 gives new lines. */
const NINE_LINES = ['sappa', 'sprigga', 'rowl', 'snout', 'wicka', 'thumpa', 'stona', 'lungra', 'bogga'];

/** The two kinds What's new 274 gives new lines. */
const TWO_LINES = ['plucka', 'grista'];

/** The eight kinds What's new 262 gives new lines. */
const EIGHT_LINES = ['magga', 'grazza', 'grubba', 'wurla', 'mudda', 'dippa', 'middun', 'sparra'];

/** The bronze mirror, as What's new 253 gives it. */
const MIRROR = RELICS.find((r) => r.result === 'bronze_mirror') ?? { parts: 0, difficulty: 0 };

/** The old brace, as What's new 246 gives it. */
const BRACE = RELICS.find((r) => r.result === 'ancient_brace') ?? { parts: 0, difficulty: 0 };

/** The six relics What's new 245 added, by what they restore into. */
const SIX_RELICS = RELICS.filter((r) => [WHETSTONE, SEED_JAR, STAMP, TABLET, 'ancient_collar', 'ancient_bridle'].includes(r.result));


/** The wildermon with an ability of their own, and the ability, as What's new 177 gives them: eight took up a settlement task in 405. */
const ABLE_NEWS: ReadonlyArray<readonly [string, AbilityId]> = [
  ['lungra', 'beastmaster_pounce'], ['hamma', 'blade_hamstring'], ['crakka', 'berserker_skull_crack'], ['bashka', 'blade_shield_bash'],
  ['executa', 'berserker_execute'], ['whirla', 'berserker_whirlwind'], ['scorcha', 'kindler_scorch'], ['frosta', 'frost_breath'],
  ['rootle', 'binder_root'], ['dulla', 'binder_dull_claws'], ['brittla', 'binder_brittle'], ['shova', 'pikeman_keep_away'],
  ['howla', 'blade_guardians_call'], ['marka', 'skirmisher_marked_for_death'], ['wardo', 'warder_ward'], ['stona', 'warder_stoneskin'],
  ['leecha', 'chirurgeon_leech'],
];
/** The wildermon with a fighting style of their own, and the style, as What's new 176 gives them: two took up a settlement task in 405. */
const STYLE_NEWS: ReadonlyArray<readonly [string, FightStyle]> = [
  ['testa', 'shield'], ['skulka', 'flank'], ['gasha', 'bleed'], ['thumpa', 'stun'], ['spitta', 'venom'], ['awla', 'bore'], ['sparra', 'spar'],
];
/** What a kind asked of your taming when it was put in: a removed one's (`REMOVED_KINDS`) as it was. */
const tamingOf = (id: string): number => SPECIES[id]?.tameLevel ?? REMOVED_KINDS[id]?.tameLevel ?? 0;
/** The settlement task a kind had when it was put in: a removed one's (`REMOVED_KINDS`) as it was. */
/** What a removed kind's settlement task did, as it was put then: the trades of making rope and distilling are gone too. */
const WAS_DOES: Readonly<Record<string, () => string>> = {
  forga: () => GATHER_DO.smelt,
  cordra: () => `make rope from wemp in your settlement stores, ${RECIPE_BY_ID.get('make_rope')?.inputs[0].count ?? 1} fibres a rope`,
  brittla: () => `distil ${listedOr(BREWS.map((b) => b.name.toLowerCase()))} at your lit campfires and ovens`,
  rootle: () => GATHER_DO.vine,
};
/** What a kind's settlement task does: its own now, or a removed one's as it was (`WAS_DOES`). */
const taskDoes = (id: string): string => (SPECIES[id]?.gathers ? GATHER_DO[SPECIES[id].gathers as GatherKind] : WAS_DOES[id]());
/** The kinds each removal took out, so an entry says only its own (`REMOVED_KINDS` holds every one). */
const GONE_405 = ['testa', 'skulka', 'gasha', 'hamma', 'bashka', 'executa', 'shova', 'howla', 'marka', 'wardo'];
const GONE_503 = ['forga', 'cordra', 'brittla'];
const GONE_507 = ['gorral', 'shaggan', 'lume'];
const GONE_511 = ['rootle'];
/** What a removal says: the kinds gone, and what an owned one of each became. */
const removedSays = (ids: readonly string[]): string[] => {
  const gone = ids.map((id) => REMOVED_KINDS[id]);
  return [
    `Removed: ${listed(gone.map((r) => r.name))}. Wild ones: gone. None spawn or breed.`,
    ...[...new Set(gone.map((r) => r.becomes))].map((to) =>
      `Changed: owned ${listed(gone.filter((r) => r.becomes === to).map((r) => r.name))} now ${SPECIES[to].name}: name, keeper, level, skills, traits and age kept.`),
  ];
};
/** The twelve kinds What's new 405 gives a new settlement task, and what each did before. */
const RETRADED: ReadonlyArray<readonly [string, string]> = [
  ['dulla', 'guarding'], ['rootle', 'guarding'], ['spitta', 'guarding'], ['crakka', 'guarding'], ['glossa', 'glazing pottery'],
  ['carra', 'butchering'], ['awla', 'guarding'], ['scorcha', 'guarding'], ['leecha', 'guarding'], ['frosta', 'guarding'],
  ['whirla', 'guarding'], ['brittla', 'guarding'],
];

/** The highest entry this browser has shown. */
const SEEN = 'wildermon.news.seen';

/**
 * Whether this browser has been played in before this page was opened: a
 * window put somewhere, which every session that did anything at all leaves
 * behind (`WindowManager.persist`). Read once, as the page loads, before this
 * session can write one of its own.
 */
const PLAYED_HERE = ((): boolean => {
  try {
    return localStorage.getItem('wildermon-iso-windows') !== null || localStorage.getItem(SEEN) !== null;
  } catch {
    return false;
  }
})();

const latest = (): number => Math.max(0, ...NEWS.map((e) => e.n));

function seen(): number {
  try {
    const v = Number(localStorage.getItem(SEEN));
    return Number.isFinite(v) ? v : 0;
  } catch {
    return 0;
  }
}

function markSeen(): void {
  try {
    localStorage.setItem(SEEN, String(latest()));
  } catch {
    // A browser that keeps nothing is shown the news each time, which is the price of it.
  }
}

/**
 * The entries to show as you come ashore: those past the last one this
 * browser showed, or none for a browser nobody has played in.
 */
export function unseenNews(): number {
  if (!PLAYED_HERE) {
    markSeen();
    return 0;
  }
  return NEWS.filter((e) => e.n > seen()).length;
}

const DAY_WORDS = (day: string): string => {
  const d = new Date(`${day}T12:00:00Z`);
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
};

/**
 * The journal's What's new tab: every entry, newest first under the day it
 * went out, the ones this browser had not shown marked. Drawn each time it is
 * shown, since what it marks depends on what was seen before, and then marked
 * seen.
 */
export class NewsPanel {
  /** Drawn into `host`, the journal's What's new tab (`JournalPanel`), each time it is shown (`draw`). */
  constructor(private readonly host: HTMLElement) {
    host.classList.add('news-body');
  }

  /** Write it out afresh, the entries not read before marked, and mark them read. */
  draw(): void {
    const was = seen();
    const body = this.host;
    body.replaceChildren();
    let day = '';
    for (const e of [...NEWS].sort((a, b) => b.n - a.n)) {
      if (e.day !== day) {
        day = e.day;
        const h = document.createElement('h4');
        h.className = 'news-day rc-section';
        h.textContent = DAY_WORDS(day);
        body.append(h);
      }
      const list = document.createElement('ul');
      list.className = 'news-entry' + (e.n > was ? ' news-new' : '');
      for (const line of e.lines()) {
        const li = document.createElement('li');
        li.textContent = line;
        list.append(li);
      }
      body.append(list);
    }
    markSeen();
  }
}
