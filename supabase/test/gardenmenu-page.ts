/**
 * The page `gardenmenu.ts` opens: a game with the garden pieces set down beside the body, and their menus as the UI
 * builds them (`UI.menuFor`), each entry with its children, note, hint and whether it is disabled.
 */
import { Game } from '../../src/game/game';
import { Renderer } from '../../src/render/renderer';
import { FullscreenCanvas } from '../../src/engine/canvas';
import { TileType } from '../../src/world/tiles';
import { UI } from '../../src/ui/ui';
import { Keybinds } from '../../src/game/keybinds';
import type { MenuItem } from '../../src/ui/contextmenu';
import type { Pick } from '../../src/render/picking';
import type { BloomKind } from '../../src/game/gardendefs';

const game = Game.create(4244, 128);
const world = game.world;
const cx = game.spawn.x, cy = game.spawn.y;
for (let y = cy - 6; y <= cy + 6; y++) for (let x = cx - 6; x <= cx + 6; x++) world.setTile(x, y, TileType.Grass);
game.creatures.fromIsland = true;
game.bodyFromIsland = true;
game.packFromIsland = true;
game.ask = () => {};
game.putBody(cx + 0.5, cy + 0.5, 0);
for (const f of [...game.furniture.values()]) game.removeFurniture(f.id);

const canvasEl = document.createElement('canvas');
document.body.appendChild(canvasEl);
const uiRoot = document.createElement('div');
document.body.appendChild(uiRoot);
const ui = new UI(game, new Renderer(new FullscreenCanvas(canvasEl), game), uiRoot, canvasEl, { turn: () => {}, keys: new Keybinds(), island: null });

export interface Row { label: string; note?: string; hint?: string; disabled?: boolean; children?: Row[] }
const rows = (items: MenuItem[]): Row[] => items.map((m) => ({
  label: m.label, note: m.note, hint: m.hint, disabled: m.disabled, children: m.children ? rows(m.children) : undefined,
}));

/** A piece set down beside the body, so much planted in it, and its menu with so many wildflowers in the pack. */
function menu(kind: string, bloom: string[], wildflowers: number): Row[] {
  for (const f of [...game.furniture.values()]) game.removeFurniture(f.id);
  game.inventory.items.length = 0;
  if (wildflowers) game.inventory.add('wildflowers', { count: wildflowers, ql: 30 });
  const f = game.addFurniture(kind, cx + 1, cy, 0, 0, 40);
  if (bloom.length) f.garden = { ...(f.garden ?? {}), bloom: bloom as BloomKind[] };
  const pick = { x: f.x, y: f.y, wx: f.x + 0.5, wy: f.y + 0.5, cx: f.x + 0.5, cy: f.y + 0.5, furniture: f.id } as Pick;
  return rows(ui.menuFor(pick).entries);
}

(window as unknown as { gardenmenu: unknown }).gardenmenu = { menu };
