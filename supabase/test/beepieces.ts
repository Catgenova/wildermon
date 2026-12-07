/**
 * Bees on planted pieces: a raised flower bed, a window box and a hanging basket (`FurnitureDef.bloom`) give a skep, a
 * hive and a Buzzlet a wildflower clump for every kind planted in them, in the seasons wildflowers bloom.
 *
 * Asked for: "allow flower bed furniture to count for skeps and hives and buzzlet". On ground with no wild flowers,
 * the browser and the island alike:
 *
 *   * a skep's clumps in reach (`skepFlowers`, `skep_flowers`): the kinds planted in every piece within `SKEP_REACH`,
 *     none from a piece one tile past it or from a piece with nothing planted, none in a season wildflowers do not bloom;
 *   * what a skep makes over ten hours of summer at that count (`skepMadeBetween`, `skep_made_between`);
 *   * where a Buzzlet goes (`vespTrip`, `vesp_trip`): the tiles the planted pieces stand on, in rows from the corner,
 *     turn by turn; and with no planted piece in reach of its hive, no flowers.
 *
 * Runs against the database the suite leaves behind; the island half is rolled back.
 *   npx esbuild supabase/test/beepieces.ts --bundle --platform=node --format=esm \
 *     --outfile=node_modules/.cache/beepieces.mjs && node node_modules/.cache/beepieces.mjs
 */
import { Game } from '../../src/game/game';
import { HOUR, SKEP_CLUMP_HOURS, SKEP_REACH, skepFlowers, skepMadeBetween, vespTrip, type VespTrip } from '../../src/game/bees';
import { FURNITURE, furnitureCentre } from '../../src/game/furniture';
import { BLOOM_KINDS, type BloomKind } from '../../src/game/gardendefs';
import { DAY_SECONDS } from '../../src/game/pace';
import { SEASON_DAYS, SEASONS, YEAR_DAYS, YEAR_FROM, type Season } from '../../src/world/calendar';
import { FLOWER_SEASONS } from '../../src/world/flowers';
import { TileType } from '../../src/world/tiles';
import { psql, check, finish } from './harness';

const near = (a: number, b: number): boolean => Math.abs(a - b) < 1e-9;

/* ---- the browser's island: no wild flowers anywhere ------------------------------------------------------------- */

const SEED = 2719;
const SIZE = 48;
const g = Game.create(SEED, SIZE);
const w = g.world;
w.water = null;
w.heights.fill(10);
w.tiles.fill(TileType.Dirt);
w.data.fill(0);
for (const c of [...g.creatures.list.values()]) g.creatures.remove(c.id);
for (const f of [...g.furniture.values()]) g.removeFurniture(f.id);

const SEASON = SEASON_DAYS * DAY_SECONDS;
const YEAR = YEAR_FROM + YEAR_DAYS * DAY_SECONDS;
const at = (season: Season, hours = 0): number => YEAR + SEASONS.indexOf(season) * SEASON + hours * HOUR;
const SUMMER = at('summer', 5);

/** Every piece wildflowers are planted in, by its slots. */
const BLOOMS = FURNITURE.filter((d) => d.bloom);
check(`the pieces flowers are planted in: ${BLOOMS.map((d) => `${d.name} (${d.bloom})`).join(', ')}`, BLOOMS.length >= 3);

/** The hive, and round it: each planted piece in reach with all but one of its slots planted, one a tile past reach, one bare. */
const H = { x: 20, y: 20 };
const PIECES: Array<{ kind: string; x: number; y: number; bloom: string[] }> = [
  ...BLOOMS.map((d, i) => ({ kind: d.id, x: H.x - SKEP_REACH + 2 * i, y: H.y + SKEP_REACH - i, bloom: BLOOM_KINDS.slice(0, Math.max(1, (d.bloom ?? 1) - 1)) as string[] })),
  { kind: BLOOMS[0].id, x: H.x + SKEP_REACH + 1, y: H.y, bloom: [...BLOOM_KINDS] },
  { kind: BLOOMS[0].id, x: H.x, y: H.y - SKEP_REACH, bloom: [] },
];
const inReach = PIECES.filter((p) => Math.max(Math.abs(p.x - H.x), Math.abs(p.y - H.y)) <= SKEP_REACH && p.bloom.length);
const WANT = inReach.reduce((s, p) => s + p.bloom.length, 0);
for (const p of PIECES) {
  const f = g.addFurniture(p.kind, p.x, p.y, 0, 0, 50);
  f.garden = { ...(f.garden ?? {}), bloom: p.bloom as BloomKind[] };
}
const hive = g.addFurniture('hive', H.x, H.y, 0, 0, 50);
const [HX, HY] = furnitureCentre(hive);
/** A second hive with nothing planted in reach of it, far off. */
const H2 = { x: 38, y: 38 };

const here = Object.fromEntries(SEASONS.map((s) => [s, skepFlowers(g, H.x, H.y, at(s, 5))])) as Record<Season, number>;
check(`a skep at the hive's tile: ${WANT} clumps in ${FLOWER_SEASONS.join(' and ')} (the kinds planted in the ${inReach.length} pieces in reach), none in the rest`,
  SEASONS.every((s) => here[s] === (FLOWER_SEASONS.includes(s) ? WANT : 0)) && WANT > 0, JSON.stringify(here));
const MADE = skepMadeBetween(g, H.x, H.y, at('summer', 5), at('summer', 15));
check(`ten hours of summer at ${WANT} clumps: ${10 * WANT / SKEP_CLUMP_HOURS} honey`, near(MADE, (10 * WANT) / SKEP_CLUMP_HOURS), String(MADE));
const said = (t: VespTrip): string => ('hive' in t ? `${t.hive.x},${t.hive.y}>${t.x},${t.y}` : `${t.why}:${t.n}`);
const TURNS = inReach.length + 1;
const trips = Array.from({ length: TURNS }, (_, k) => said(vespTrip(g, HX, HY, H.x, H.y, 4, k, SUMMER)));
const rows = [...inReach].sort((a, b) => a.y - b.y || a.x - b.x);
check(`a Buzzlet's trips go to the ${inReach.length} planted pieces in reach, in rows from the corner, and round again`,
  trips.every((t, k) => t === `${H.x},${H.y}>${rows[k % rows.length].x},${rows[k % rows.length].y}`), trips.join(' '));
g.removeFurniture(hive.id);
const hive2 = g.addFurniture('hive', H2.x, H2.y, 0, 0, 50);
const [H2X, H2Y] = furnitureCentre(hive2);
const bare = said(vespTrip(g, H2X, H2Y, H2.x, H2.y, 4, 0, SUMMER));
check(`and a hive with nothing planted in reach: no flowers within ${SKEP_REACH} tiles`, bare === `flowers:${SKEP_REACH}`, bare);

/* ---- on the island --------------------------------------------------------------------------------------------- */

const ts = (t: number): string => `to_timestamp(${t})`;
const trip = (x: number, y: number, cx: number, cy: number, k: string, t: number): string =>
  `(select coalesce(t.hx || ',' || t.hy || '>' || t.fx || ',' || t.fy, t.why || ':' || t.n) from vesp_trip(w, ${cx}, ${cy}, ${x}, ${y}, 4, ${k}, ${ts(t)}) t)`;
const out = psql(`
discard temp;
begin;
create temp table said (k text, v text);
do $t$
declare w uuid;
begin
  insert into world (name, seed, size, spawn_x, spawn_y, ready) values ('Beds', ${SEED}, ${SIZE}, 10, 10, true) returning id into w;
  perform land_blank(w, ${SIZE});
  -- Dirt everywhere, as on the browser's: a blank island is grass, and grass flowers.
  update land_tile set tiles = decode(repeat(lpad(to_hex(tile_id('Dirt')), 2, '0'), ${SIZE}), 'hex') where world_id = w;
  ${PIECES.map((p) => `insert into placed (world_id, kind, sub, x, y, sx, sy, cx, cy, ql, garden)
    values (w, 'furniture', '${p.kind}', ${p.x}, ${p.y}, 0, 0, ${p.x + 0.5}, ${p.y + 0.5}, 50, jsonb_build_object('bloom', '${JSON.stringify(p.bloom)}'::jsonb));`).join('\n  ')}
  insert into placed (world_id, kind, sub, x, y, sx, sy, cx, cy, ql) values (w, 'furniture', 'hive', ${H.x}, ${H.y}, 0, 0, ${HX}, ${HY}, 50);
  insert into said select 'FL:' || s, skep_flowers(w, ${H.x}, ${H.y}, to_timestamp(t))::text
    from (values ${SEASONS.map((s) => `('${s}', ${at(s, 5)})`).join(', ')}) v(s, t);
  insert into said values ('MADE', skep_made_between(w, ${H.x}, ${H.y}, ${at('summer', 5)}, ${at('summer', 15)})::text);
  insert into said select 'TRIP:' || k, ${trip(H.x, H.y, HX, HY, 'k', SUMMER)} from generate_series(0, ${TURNS - 1}) k;
  delete from placed where world_id = w and sub = 'hive';
  insert into placed (world_id, kind, sub, x, y, sx, sy, cx, cy, ql) values (w, 'furniture', 'hive', ${H2.x}, ${H2.y}, 0, 0, ${H2X}, ${H2Y}, 50);
  insert into said values ('BARE', ${trip(H2.x, H2.y, H2X, H2Y, '0', SUMMER)});
end $t$;
select k || '=' || v from said order by k;
rollback;`);
const isle = new Map(out.split('\n').filter((l) => l.includes('=')).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)] as [string, string]));

check('the island counts the same clumps, season by season', SEASONS.every((s) => isle.get(`FL:${s}`) === String(here[s])),
  SEASONS.map((s) => `${s} ${isle.get(`FL:${s}`)}/${here[s]}`).join(' '));
check('and makes the same honey over ten hours of summer', near(Number(isle.get('MADE')), MADE), `${isle.get('MADE')} / ${MADE}`);
check('and sends a Buzzlet to the same pieces, turn by turn', trips.every((t, k) => isle.get(`TRIP:${k}`) === t),
  trips.map((t, k) => `${isle.get(`TRIP:${k}`)}/${t}`).join(' '));
check('and says the same with nothing planted in reach', isle.get('BARE') === bare, `${isle.get('BARE')} / ${bare}`);

finish('Bees on planted pieces: flower beds, window boxes and hanging baskets count for skeps, hives and Buzzlets');
