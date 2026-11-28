/*
 * The toolbelt is gone (asked: "Remove toolbelt as an item and function entirely"; delete outright): the item, its
 * recipe and its slot, and every one there is -- worn, carried, stored, on a stall, in a grave, offered or ordered.
 * A buy order for one is withdrawn first, its silver back to whoever put it up. The definitions go in the definitions
 * migration; the pins on a body's belt are emptied.
 */
set local lock_timeout = '3s';
select set_config('wildermon.source', 'migration', true);

select order_close(o, 'withdrawn') from buy_order o where o.def = 'toolbelt' and o.closed_at is null;
delete from barter_item where def = 'toolbelt';
delete from sale where def = 'toolbelt';
update player set equipped = equipped - 'belt' where equipped ? 'belt';
delete from item where def = 'toolbelt';
update creature set carrying = null where carrying::text like '%"toolbelt"%';
update player set belt = '[]'::jsonb where belt <> '[]'::jsonb;
update player set
    act = null, act_target = null
  where act = 'make_toolbelt';
update player set act_queue = coalesce((select jsonb_agg(q.e order by q.o) from jsonb_array_elements(act_queue) with ordinality q(e, o)
                                         where q.e ->> 'action' <> 'make_toolbelt'), '[]'::jsonb)
  where act_queue::text like '%make_toolbelt%';
delete from private.recipe_known where recipe = 'make_toolbelt';

CREATE OR REPLACE FUNCTION public.slot_of(p_def text)
 RETURNS text
 LANGUAGE sql
 STABLE
AS $function$
  select coalesce(
    (select slot from armour_def where id = p_def),
    (select 'weapon' from weapon_def where id = p_def),
    (select 'offhand' from shield_def where id = p_def),
    (select 'jewel' from jewel_def where id = p_def),
    case when p_def = 'backpack' then 'back' when p_def = 'sack' then 'side' when p_def = 'circlet' then 'head' end)
$function$;

select set_config('wildermon.source', '', true);
select private.lock_doors();
