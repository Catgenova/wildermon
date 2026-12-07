-- Planted pieces count for bees: a raised flower bed, a window box and a hanging basket (`furniture_def.bloom`) give a
-- skep, a hive and a Buzzlet a wildflower clump for every kind planted in them, in the seasons wildflowers bloom.
-- Asked for: "allow flower bed furniture to count for skeps and hives and buzzlet". The browser's `pieceFlowers`.

-- The clumps planted pieces standing within `p_reach` of a tile give, at a moment: none in a season no wildflower blooms.
create or replace function piece_flowers(p_world uuid, p_x int, p_y int, p_reach int, p_at timestamptz default now())
returns int language sql stable as $fn$
  select case when not exists (select 1 from flower_season s where s.season = season_at(p_at) and s.drift is not null) then 0
    else coalesce((
      select sum(case when jsonb_typeof(pl.garden->'bloom') = 'array' then jsonb_array_length(pl.garden->'bloom') else 0 end)
        from placed pl join furniture_def d on d.id = pl.sub
       where pl.world_id = p_world and pl.kind = 'furniture' and coalesce(d.bloom, 0) > 0
         and pl.x between p_x - p_reach and p_x + p_reach and pl.y between p_y - p_reach and p_y + p_reach), 0)::int end
$fn$;

-- The clumps in reach of a skep (and of a hive, which a Buzzlet fills at a skep's rate): the wild ones on every tile,
-- and the planted pieces'.
create or replace function skep_flowers(p_world uuid, p_x integer, p_y integer, p_at timestamp with time zone default now())
returns integer language plpgsql stable as $function$
declare v_r int := skep_reach(); v_n int := 0; tx int; ty int;
begin
  for ty in p_y - v_r .. p_y + v_r loop
    for tx in p_x - v_r .. p_x + v_r loop
      continue when not in_bounds(p_world, tx, ty);
      v_n := v_n + coalesce(flowers_on(p_world, tx, ty, p_at), 0);
    end loop;
  end loop;
  return v_n + piece_flowers(p_world, p_x, p_y, v_r, p_at);
end $function$;

-- Where a Buzzlet goes: a tile in flower, or one a planted piece stands on, in rows from the corner.
create or replace function vesp_trip(p_world uuid, p_cx double precision, p_cy double precision, p_x integer, p_y integer, p_radius integer, p_turn integer, p_at timestamp with time zone)
returns table(hx integer, hy integer, fx integer, fy integer, why text, n integer) language plpgsql stable as $function$
declare h placed; v_room boolean := false; v_r int := skep_reach(); v_xs int[]; v_ys int[]; tx int; ty int; v_k int;
        v_pieces boolean;
begin
  if not exists (select 1 from placed pl where pl.world_id = p_world and pl.kind = 'furniture' and pl.sub = 'hive'
                   and pl.crumbles_at is null and greatest(abs(pl.x - p_x), abs(pl.y - p_y)) <= p_radius) then
    return query select null::int, null::int, null::int, null::int, 'range'::text, p_radius;
    return;
  end if;
  if season_at(p_at) = skep_idle() then
    return query select null::int, null::int, null::int, null::int, 'season'::text, 0;
    return;
  end if;
  for h in select pl.* from placed pl where pl.world_id = p_world and pl.kind = 'furniture' and pl.sub = 'hive'
             and pl.crumbles_at is null and greatest(abs(pl.x - p_x), abs(pl.y - p_y)) <= p_radius
           order by (pl.cx - p_cx) ^ 2 + (pl.cy - p_cy) ^ 2, pl.id
  loop
    continue when furniture_capacity(h) - furniture_units(h) <= 0;
    v_room := true;
    v_xs := '{}'; v_ys := '{}';
    -- Each tile asked after a planted piece only when any stands in reach of the hive.
    v_pieces := piece_flowers(p_world, h.x, h.y, v_r, p_at) > 0;
    for ty in h.y - v_r .. h.y + v_r loop
      for tx in h.x - v_r .. h.x + v_r loop
        if (in_bounds(p_world, tx, ty) and coalesce(flowers_on(p_world, tx, ty, p_at), 0) > 0)
           or (v_pieces and piece_flowers(p_world, tx, ty, 0, p_at) > 0) then
          v_xs := v_xs || tx;
          v_ys := v_ys || ty;
        end if;
      end loop;
    end loop;
    if cardinality(v_xs) > 0 then
      v_k := p_turn % cardinality(v_xs) + 1;
      return query select h.x, h.y, v_xs[v_k], v_ys[v_k], null::text, null::int;
      return;
    end if;
  end loop;
  return query select null::int, null::int, null::int, null::int,
    case when v_room then 'flowers' else 'room' end, case when v_room then v_r else 0 end;
end $function$;

select private.lock_doors();
