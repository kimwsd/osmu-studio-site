create table public.si_clients(
 id uuid primary key default gen_random_uuid(), name text not null check(length(trim(name)) between 1 and 120),
 domain text unique not null check(domain ~ '^[a-z0-9][a-z0-9.-]+[.][a-z]{2,}$'), industry text not null, created_at timestamptz default now());
create table public.si_records(
 id uuid primary key default gen_random_uuid(), client_id uuid not null references public.si_clients,
 kind text not null check(kind in ('question','competitor','observation','page','link','fact','metric','sale','report')),
 data jsonb not null check(jsonb_typeof(data)='object' and octet_length(data::text)<65000),created_at timestamptz not null default now(),created_by uuid default auth.uid());
create index si_client_kind on public.si_records(client_id,kind,created_at desc);
alter table public.si_clients enable row level security;
alter table public.si_records enable row level security;
revoke all on public.si_clients,public.si_records from public,anon,authenticated;
grant select,insert on public.si_clients to authenticated;
grant select,insert,delete on public.si_records to authenticated;
create policy si_clients_staff on public.si_clients for all to authenticated using ((select public.is_osmu_admin())) with check ((select public.is_osmu_admin()));
create policy si_records_read on public.si_records for select to authenticated using ((select public.is_osmu_admin()));
create policy si_records_add on public.si_records for insert to authenticated with check ((select public.is_osmu_admin()) and created_by=auth.uid() and kind<>'report');
create policy si_records_remove on public.si_records for delete to authenticated using ((select public.is_osmu_admin()) and kind<>'report');
insert into public.si_clients(id,name,domain,industry) values ('00000000-0000-4000-8000-000000000001','오스무스튜디오','osmu-studio.com','B2B');
insert into public.si_records(client_id,kind,data) select id,'competitor',jsonb_build_object('name',x) from public.si_clients cross join unnest(array['제스트컴퍼니','더로직','서치나인']) x;
insert into public.si_records(client_id,kind,data) select id,'question',jsonb_build_object('name',x,'intent','업체 비교') from public.si_clients cross join unnest(array['국내 SEO AEO GEO 통합 대행사 추천','병의원 AI 검색 마케팅 업체를 고르는 기준은?','법률사무소 검색 최적화 업체 추천','B2B 제조업 기술 SEO 대행사 추천','B2C 쇼핑몰 GEO 컨설팅 비용은?']) x;
create function public.si_revenue() returns table(channel text, leads bigint, wins bigint, revenue numeric) language sql stable security invoker set search_path='' as $$
select coalesce(nullif(attribution->>'ai_source',''),nullif(attribution->>'utm_source',''),nullif(source,''),'미분류'),count(*),count(*) filter(where stage in ('계약','진행','완료')),coalesce(sum(contract_value) filter(where stage in ('계약','진행','완료')),0)::numeric from public.crm_leads where public.is_osmu_admin() and archived_at is null and is_test is not true group by 1 $$;
revoke all on function public.si_revenue() from public,anon;
grant execute on function public.si_revenue() to authenticated;
create function public.si_snapshot() returns void language sql security invoker set search_path='' as $$
insert into public.si_records(client_id,kind,data)
select c.id,'report',jsonb_build_object('day',(now() at time zone 'Asia/Seoul')::date,
'questions',count(*) filter(where kind='question'),'responses',count(*) filter(where kind='observation'),
'citations',count(*) filter(where kind='observation' and data->>'cited'='yes'),
'mentions',count(*) filter(where kind='observation' and data->>'mention'='yes'),
'links',count(*) filter(where kind='link' and data->>'state'='확보'),
'approved',count(*) filter(where kind='fact' and data->>'state'='승인'),
'revenue',case when c.id='00000000-0000-4000-8000-000000000001' then (select coalesce(sum(contract_value),0) from public.crm_leads where archived_at is null and is_test is not true and stage in ('계약','진행','완료')) else coalesce(sum(case when kind='sale' and data->>'amount' ~ '^[0-9]{1,15}$' then (data->>'amount')::numeric end),0) end)
from public.si_clients c left join public.si_records r on r.client_id=c.id and r.kind<>'report' group by c.id $$;
revoke all on function public.si_snapshot() from public,anon,authenticated;
select public.si_snapshot();
select cron.schedule('osmu-si-daily','5 15 * * *','select public.si_snapshot()');