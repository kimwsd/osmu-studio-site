create table public.si_intakes (
client_id uuid primary key references public.si_clients(id), initial jsonb not null,
latest jsonb not null, done text[] not null default '{}', started date not null default (now() at time zone 'Asia/Seoul')::date,
updated_at timestamptz not null default now());
alter table public.si_intakes enable row level security;
revoke all on public.si_intakes from public,anon,authenticated;
grant select,insert,update(latest,updated_at,done) on public.si_intakes to authenticated;
create policy intake_admin on public.si_intakes for all to authenticated using ((select public.is_osmu_admin())) with check ((select public.is_osmu_admin()));
create function public.si_intake_save(cid uuid,plan jsonb) returns void language plpgsql security invoker set search_path='' as $$
declare x jsonb; d text;
begin
select domain into strict d from public.si_clients where id=cid;
if plan->>'domain' is distinct from d or jsonb_typeof(plan->'questions') is distinct from 'array' or octet_length(plan::text)>120000 then raise exception 'invalid plan'; end if;
insert into public.si_intakes(client_id,initial,latest) values(cid,plan,plan)
on conflict(client_id) do update set latest=excluded.latest,updated_at=now();
for x in select value from jsonb_array_elements(plan->'questions') loop
insert into public.si_records(client_id,kind,data) select cid,'question',x where not exists(select from public.si_records where client_id=cid and kind='question' and data->>'name'=x->>'name');
end loop;
for x in select value from jsonb_array_elements(plan->'candidates') loop
insert into public.si_records(client_id,kind,data) select cid,'competitor',x where not exists(select from public.si_records where client_id=cid and kind='competitor' and data->>'name'=x->>'name');
end loop;
if length(plan->>'summary')>0 then
insert into public.si_records(client_id,kind,data) select cid,'fact',jsonb_build_object('name',plan->>'name','rel','공식 안내','target',plan->>'topic','url',plan->>'url','body',plan->>'summary','reviewer','미배정','state','검토중') where not exists(select from public.si_records where client_id=cid and kind='fact' and data->>'body'=plan->>'summary');
end if;
end $$;
revoke all on function public.si_intake_save(uuid,jsonb) from public,anon;
grant execute on function public.si_intake_save(uuid,jsonb) to authenticated;