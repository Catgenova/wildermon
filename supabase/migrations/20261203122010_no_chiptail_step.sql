-- The Guiding Light's Chiptail step taken out (src/game/path.ts; the step lists in 20261203122009_defs.sql): what
-- met it goes from thepath_met. A step already ticked, skipped or stocked under its id stays in a body's notes and
-- counts for nothing.

CREATE OR REPLACE FUNCTION public.thepath_met(p_world uuid, p_uid uuid, p_step text)
 RETURNS boolean
 LANGUAGE plpgsql
 STABLE
AS $function$
declare p player; dd deed; t jsonb;
begin
  select * into p from player where world_id = p_world and uid = p_uid;
  if not found then return false; end if;
  t := coalesce(p.tally, '{}'::jsonb);
  select * into dd from deed d where d.world_id = p_world and d.founded_by = p_uid;
  return coalesce(case p_step
    when 'cheese' then thepath_did(p.thepath, 'ate:cheese') > 0 or pack_count(p_world, p_uid, 'cheese') = 0
    when 'forage' then thepath_did(p.thepath, 'forage') >= thepath_need('forage') or thepath_skilled_in(p_world, p_uid, 'foraging')
    when 'track' then thepath_did(p.thepath, 'track:bevere') > 0 or thepath_tamed(p_world, p_uid, 'bevere')
    when 'tame' then thepath_tamed(p_world, p_uid, 'bevere')
    when 'around' then exists (select 1 from creature c where c.world_id = p_world and c.keeper = p_uid and c.species = 'bevere'
                                 and c.around is not null)
                    or (coalesce((t->>'around')::int, 0) > 0
                        and exists (select 1 from creature c where c.world_id = p_world and c.keeper = p_uid and c.species = 'bevere'
                                      and c.mode <> 'wild'))
    when 'tree' then coalesce((t->>'tree')::int, 0) > 0
    when 'shafts' then coalesce((t->>'made:shaft')::int, 0) > 0
    when 'fish' then (select coalesce(sum(e.value::int), 0) from jsonb_each_text(t) e where e.key like 'fish:%') >= thepath_need('fish')
    when 'cook' then coalesce((t->>'fire')::int, 0) > 0 and coalesce((t->>'made:cooked_fish')::int, 0) > 0
    when 'walk' then dd.world_id is not null or coalesce(stone_gap_at(p_world, floor(p.x)::int, floor(p.y)::int) >= deed_stone_gap(), true)
    when 'site' then dd.world_id is not null or deed_site_refusal(p_world, floor(p.x)::int, floor(p.y)::int) is null
    when 'found' then dd.world_id is not null
    when 'assign' then thepath_working(p_world, p_uid, 'bevere')
    when 'crate' then thepath_wants(p_world, p_uid, 2, 1)
    when 'campfire' then thepath_wants(p_world, p_uid, 2, 2)
    when 'up2' then coalesce(dd.level, 0) >= 2
    when 'clay' then thepath_did(p.thepath, 'clay') >= thepath_need('clay') or pack_count(p_world, p_uid, 'clay') >= thepath_need('clay')
    when 'bricks' then coalesce((t->>'made:stone_brick')::int, 0) >= thepath_need('bricks')
                    or coalesce((t->>'made:smelter')::int, 0) > 0 or thepath_wants(p_world, p_uid, 3, 1)
    when 'mortar' then coalesce((t->>'made:mortar')::int, 0) >= thepath_need('mortar')
                    or coalesce((t->>'made:smelter')::int, 0) > 0 or thepath_wants(p_world, p_uid, 3, 1)
    when 'smelter' then thepath_wants(p_world, p_uid, 3, 1)
    when 'up3' then coalesce(dd.level, 0) >= 3
    when 'prospect' then thepath_did(p.thepath, 'prospect') > 0 or thepath_skilled_in(p_world, p_uid, 'prospecting')
    when 'ironemole' then thepath_working(p_world, p_uid, 'mola')
    when 'lumps' then exists (select 1 from metal_def m where m.ore is not null
                                and pack_count(p_world, p_uid, m.lump) >= mould_lumps('anvil_mould', m.id))
                    or thepath_wants(p_world, p_uid, 4, 1) or pack_count(p_world, p_uid, 'anvil') > 0
    when 'anvil' then thepath_wants(p_world, p_uid, 4, 1)
    when 'up4' then coalesce(dd.level, 0) >= 4
    when 'snailglow' then thepath_working(p_world, p_uid, 'embra')
    when 'pack' then thepath_did(p.thepath, 'pack') > 0 or thepath_packed(p_world, dd)
    when 'plan' then dd.world_id is not null and exists (
                       select 1 from building b join building_tile bt on bt.world_id = b.world_id and bt.building = b.id
                        where b.world_id = p_world and abs(bt.x - dd.x) <= dd.radius and abs(bt.y - dd.y) <= dd.radius)
    when 'walls' then thepath_wants(p_world, p_uid, 5, 1)
    when 'workers' then thepath_wants(p_world, p_uid, 5, 2)
    when 'up5' then coalesce(dd.level, 0) >= 5
    when 'chestkit' then thepath_working(p_world, p_uid, 'magga')
    -- The detours.
    when 'snufflet' then thepath_tamed(p_world, p_uid, 'rabba')
    when 'finlet' then thepath_tamed(p_world, p_uid, 'wadd')
    when 'puddlehop' then thepath_tamed(p_world, p_uid, 'holla')
    when 'mudlet' then thepath_tamed(p_world, p_uid, 'noot')
    when 'sandpip' then thepath_tamed(p_world, p_uid, 'crawler')
    when 'botanize' then thepath_did(p.thepath, 'botanize') > 0 or thepath_skilled_in(p_world, p_uid, 'botanizing')
    when 'mine' then coalesce((t->>'ore')::int, 0) > 0
    else false end, false);
end $function$;

select private.lock_doors();
