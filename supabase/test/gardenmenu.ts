/**
 * A piece's jobs are on its menu: a garden piece's, a trellis's, a skep's, and every other piece's.
 *
 * Reported at a raised flower bed: "choose color is not an option that appears". The garden pieces' jobs
 * (`GARDEN_ACTIONS` in `garden.ts`) were rules and island functions with no line on any menu, so none could be done.
 * Drawn in Chromium (`gardenmenu-page.ts`), the menu the UI builds for each:
 *
 *   * a raised flower bed, a window box and a hanging basket: Plant wildflowers, its slots filled, a colour to a line,
 *     open with the wildflowers in the pack, refused in the rules' words without them or full; Pull up flowers once
 *     something is planted;
 *   * a topiary tub: a line for each shape; a hedge: a line for each clip; a bonsai: Prune; a trophy plaque: its job,
 *     refused with no trophy in the pack;
 *   * every piece of every kind (but an outcropping, whose menu is its own): every job that applies to it
 *     (`Game.actionsFor`) asked for by some line of its menu, each line chosen with the asking caught. Reported after
 *     the garden pieces: a trellis with no way to plant a vine, a skep with no Take honey.
 *
 *   npx esbuild supabase/test/gardenmenu.ts --bundle --platform=node --format=esm \
 *     --outfile=node_modules/.cache/gardenmenu.mjs && node node_modules/.cache/gardenmenu.mjs
 */
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { build } from './pagebuild';
import { chromium, type LaunchOptions } from 'playwright-core';
import { FURNITURE } from '../../src/game/furniture';
import { isOutcropKind } from '../../src/game/outcrops';
import { BLOOM_COST, BLOOM_KINDS } from '../../src/game/gardendefs';
import { CLIP_HEDGE, GARDEN_SAID, TRIM_TOPIARY } from '../../src/game/garden';
import { ACTION_BY_ID } from '../../src/game/actions';
import { HEDGE_CLIPS, TOPIARY_SHAPES } from '../../src/game/gardendefs';
import type { Row } from './gardenmenu-page';
import { check, bad, finish } from './harness';

function browserOptions(): LaunchOptions | null {
  const args = ['--no-sandbox', '--disable-dev-shm-usage'];
  if (process.env.CHROME_PATH) return { executablePath: process.env.CHROME_PATH, args };
  const kept = join(process.env.PLAYWRIGHT_BROWSERS_PATH ?? '/opt/pw-browsers', 'chromium');
  if (existsSync(kept)) return { executablePath: kept, args };
  for (const chrome of ['/opt/google/chrome/chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']) {
    if (existsSync(chrome)) return { executablePath: chrome, args };
  }
  return null;
}

const options = browserOptions();
if (!options) {
  console.log('gardenmenu: no Chromium here (set CHROME_PATH), so no menu was built.');
  if (process.env.STOREY_STRICT) bad.push('FAIL drawn: no Chromium');
} else {
  const bundled = await build({
    entryPoints: [resolve('supabase/test/gardenmenu-page.ts')],
    bundle: true, format: 'iife', write: false, logLevel: 'error',
    loader: { '.png': 'dataurl', '.svg': 'dataurl', '.webp': 'dataurl', '.wav': 'dataurl', '.ogg': 'dataurl', '.mp3': 'dataurl' },
    define: { 'import.meta.env': '{}' },
  });
  const browser = await chromium.launch(options);
  try {
    const tab = await (await browser.newContext({ viewport: { width: 800, height: 600 } })).newPage();
    const thrown: string[] = [];
    tab.on('pageerror', (e) => thrown.push(e.message));
    await tab.setContent('<html><body style="margin:0;overflow:hidden"></body></html>');
    await tab.addScriptTag({ content: bundled.outputFiles[0].text });
    type Page = { menu: (kind: string, bloom: string[], wildflowers: number) => Row[] };
    const menu = (kind: string, bloom: string[], wildflowers: number): Promise<Row[]> =>
      tab.evaluate(([k, b, n]) => (window as unknown as { gardenmenu: Page }).gardenmenu.menu(k, b, n), [kind, bloom, wildflowers] as const);
    const find = (rows: Row[], label: string): Row | undefined => rows.find((r) => r.label === label);
    const labels = (rows: Row[]): string => rows.map((r) => r.label).join(' | ');
    const colours = BLOOM_KINDS.map((k) => k[0].toUpperCase() + k.slice(1));

    for (const d of FURNITURE.filter((p) => p.bloom)) {
      const slots = d.bloom ?? 0;
      const open = await menu(d.id, [BLOOM_KINDS[0]], BLOOM_COST);
      const plant = find(open, 'Plant wildflowers');
      check(`${d.name}, 1 of ${slots} planted, ${BLOOM_COST} wildflowers in the pack: Plant wildflowers, "1 of ${slots}", a colour to a line, each open`,
        plant?.note === `1 of ${slots}` && plant.children?.map((c) => c.label).join(',') === colours.join(',') && plant.children.every((c) => !c.disabled),
        JSON.stringify(plant));
      check(`and Pull up flowers`, !!find(open, ACTION_BY_ID.get('clear_flowers')!.label), labels(open));
      const short = find(await menu(d.id, [], BLOOM_COST - 1), 'Plant wildflowers');
      check(`with ${BLOOM_COST - 1} wildflowers: every colour refused, "${GARDEN_SAID.flowers}"`,
        !!short?.children?.length && short.children.every((c) => c.disabled && c.hint === GARDEN_SAID.flowers), JSON.stringify(short));
      const bare = await menu(d.id, [], BLOOM_COST);
      check('nothing planted: no Pull up flowers', !find(bare, ACTION_BY_ID.get('clear_flowers')!.label), labels(bare));
      const full = find(await menu(d.id, BLOOM_KINDS.slice(0, slots).concat(Array(Math.max(0, slots - BLOOM_KINDS.length)).fill(BLOOM_KINDS[0])), BLOOM_COST), 'Plant wildflowers');
      const fullSaid = `${d.name.toLowerCase()}: full.`;
      check(`full: every colour refused, "${fullSaid}"`, !!full?.children?.length && full.children.every((c) => c.disabled && c.hint?.toLowerCase() === fullSaid), JSON.stringify(full));
    }
    const tub = FURNITURE.find((p) => p.topiary);
    if (tub) {
      const rows = await menu(tub.id, [], 0);
      const want = TOPIARY_SHAPES.map((s) => ACTION_BY_ID.get(TRIM_TOPIARY(s))!.label);
      check(`${tub.name}: ${want.join(', ')}`, want.every((l) => !!find(rows, l)), labels(rows));
    }
    const hedge = FURNITURE.find((p) => p.hedge);
    if (hedge) {
      const rows = await menu(hedge.id, [], 0);
      const want = HEDGE_CLIPS.map((c) => ACTION_BY_ID.get(CLIP_HEDGE(c))!.label);
      check(`${hedge.name}: ${want.join(', ')}`, want.every((l) => !!find(rows, l)), labels(rows));
    }
    const bonsai = FURNITURE.find((p) => p.bonsai);
    if (bonsai) {
      const rows = await menu(bonsai.id, [], 0);
      check(`${bonsai.name}: Prune`, !!find(rows, ACTION_BY_ID.get('prune_bonsai')!.label), labels(rows));
    }
    const plaque = FURNITURE.find((p) => p.shows?.what === 'trophy');
    if (plaque) {
      const rows = await menu(plaque.id, [], 0);
      const hang = rows.find((r) => r.label.startsWith('Hang'));
      check(`${plaque.name}: Hang a trophy, refused "${GARDEN_SAID.noTrophy}"`, hang?.disabled === true && hang.hint === GARDEN_SAID.noTrophy, labels(rows));
    }
    // And every piece's: every job that applies to it is on its menu. An outcropping's menu is Mine and Examine (`outcrops.ts`).
    const gaps = (await tab.evaluate(() => (window as unknown as { gardenmenu: { unoffered: () => Array<{ kind: string; ids: string[] }> } }).gardenmenu.unoffered()))
      .filter((r) => !isOutcropKind(r.kind));
    check(`every piece of the ${FURNITURE.length} kinds: every job that applies to it is on its menu`, gaps.length === 0,
      gaps.map((r) => `${r.kind}: ${r.ids.join(',')}`).join(' | '));
    check('nothing thrown', thrown.length === 0, thrown.join(' | '));
  } finally {
    await browser.close();
  }
}

finish('a piece\'s jobs are on its menu');
