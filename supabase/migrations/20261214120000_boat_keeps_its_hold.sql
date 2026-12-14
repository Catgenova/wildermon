-- A boat keeps the extra room its helm made of its hold: `state -> cargo`, the most any helm's Sailing has made of it
-- (`cargo_room`), counted whether anybody is at the helm or not. Reported: a sailing boat filled to 1625 things at the
-- helm read 1625 / 1500 with nobody there. Asked for: "Make the extra room belong to the boat". The browser's
-- `keptCargo` in `furnitureCapacity`.
set local lock_timeout = '3s';

-- What it holds: a boat's own room times the most any helm has made of it, or the helm's now if that is more.
create or replace function furniture_capacity(p placed) returns integer language plpgsql stable as $function$
begin
  return (
select r.v + case when is_boat(p)
                  then floor(r.v * (greatest(coalesce((p.state->>'cargo')::double precision, 1),
                                             case when p.driver is not null then cargo_room(skill_of(p.world_id, p.driver, sailing_skill())) else 1 end)
                                    - 1))::int
                  else 0 end
  from (select room_for(coalesce((select coalesce(capacity, hive, pond, 0) from furniture_def where id = p.sub), 0)
          * mat_hold(p.material) * mark_of(p.mark, 'hold') * room_mul(p.enchant), p.rare) as v offset 0) r
  );
end $function$;

-- Whenever the helm changes hands, the boat keeps the most the helm leaving or the helm taking it has made of its hold.
create or replace function boat_keeps_cargo() returns trigger language plpgsql as $function$
declare v_best double precision;
begin
  if not is_boat(new) then return new; end if;
  v_best := greatest(coalesce((new.state->>'cargo')::double precision, 1),
                     case when old.driver is not null then cargo_room(skill_of(new.world_id, old.driver, sailing_skill())) else 1 end,
                     case when new.driver is not null then cargo_room(skill_of(new.world_id, new.driver, sailing_skill())) else 1 end);
  if v_best > coalesce((new.state->>'cargo')::double precision, 1) then
    new.state := coalesce(new.state, '{}'::jsonb) || jsonb_build_object('cargo', v_best);
  end if;
  return new;
end $function$;

drop trigger if exists boat_keeps_cargo on placed;
create trigger boat_keeps_cargo before update of driver on placed
  for each row when (old.driver is distinct from new.driver) execute function boat_keeps_cargo();

-- The boats there are now: the most their builder's Sailing, or the helm's now, makes of their hold.
update placed pl set state = coalesce(pl.state, '{}'::jsonb) || jsonb_build_object('cargo', b.best)
  from (select p.id, greatest(coalesce((p.state->>'cargo')::double precision, 1),
                              case when p.made_by is not null then cargo_room(skill_of(p.world_id, p.made_by, sailing_skill())) else 1 end,
                              case when p.driver is not null then cargo_room(skill_of(p.world_id, p.driver, sailing_skill())) else 1 end) as best
          from placed p where p.kind = 'furniture' and is_boat(p)) b
 where pl.id = b.id and b.best > coalesce((pl.state->>'cargo')::double precision, 1);

select private.lock_doors();
