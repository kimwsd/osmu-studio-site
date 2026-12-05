begin;
create table public.leads (
 id uuid primary key, lead_type text not null check(lead_type in ('contact','deck','checklist','tool_audit')),
 website_url text, contact_value text not null, selected_topics text[] not null default '{}', memo text,
 audit_context jsonb, attribution jsonb not null default '{}', source_path text not null, consent_version text not null default '2026-12-05', transfer_consent boolean not null default true, consent_at timestamptz not null default now(),
 status text not null default 'new' check(status in ('new','audited','replied','closed')), created_at timestamptz not null default now()
);
create table public.lead_deliveries (
 lead_id uuid references public.leads on delete cascade, channel text check(channel in ('operator','resource','webhook')),
 attempts integer not null default 0, next_attempt timestamptz not null default now(), sent_at timestamptz,
 primary key(lead_id,channel)
);
alter table public.leads enable row level security;
alter table public.lead_deliveries enable row level security;
revoke all on public.leads, public.lead_deliveries from public, anon, authenticated;
grant select, insert, update on public.leads, public.lead_deliveries to service_role;
grant select,update(status) on public.leads to authenticated;
create policy lead_admin_read on public.leads for select to authenticated using ((select public.is_osmu_admin()));
create policy lead_admin_status on public.leads for update to authenticated using ((select public.is_osmu_admin())) with check ((select public.is_osmu_admin()));
create index leads_recent_contact on public.leads(contact_value,created_at);
create function public.record_conversion_lead(p jsonb, webhook boolean) returns text language plpgsql set search_path='' as $$
declare inserted uuid;
begin
 perform pg_advisory_xact_lock(hashtextextended(lower(p->>'contact_value'),0));
 if exists(select 1 from public.leads where id=(p->>'request_id')::uuid and contact_value=p->>'contact_value' and lead_type=p->>'lead_type') then return 'accepted'; end if;
 if (select count(*) from public.leads where lower(contact_value)=lower(p->>'contact_value') and created_at>now()-interval '1 hour')>=5 then return 'limit'; end if;
 insert into public.leads(id,lead_type,website_url,contact_value,selected_topics,memo,audit_context,attribution,source_path)
 values((p->>'request_id')::uuid,p->>'lead_type',p->>'website_url',p->>'contact_value',array(select jsonb_array_elements_text(p->'selected_topics')),p->>'memo',p->'audit_context',coalesce(p->'attribution','{}'::jsonb),p->>'source_path') returning id into inserted;
 insert into public.lead_deliveries values(inserted,'operator',0,now(),null);
 if webhook then insert into public.lead_deliveries values(inserted,'webhook',0,now(),null); end if;
 if p->>'lead_type' in ('deck','checklist') then insert into public.lead_deliveries values(inserted,'resource',0,now(),null); end if;
 return 'accepted';
end $$;
create function public.claim_lead_deliveries(target uuid default null) returns table(lead jsonb,kind text,attempt integer)
language sql set search_path='' as $$
 with ready as (
  select d.lead_id,d.channel from public.lead_deliveries d where d.sent_at is null and d.next_attempt<=now()
  and (target is null or d.lead_id=target) order by d.next_attempt limit 15 for update skip locked
 ), claimed as (
  update public.lead_deliveries d set attempts=d.attempts+1,next_attempt=now()+make_interval(mins=>least(60,2*(d.attempts+1)))
  from ready r where (r.lead_id,r.channel)=(d.lead_id,d.channel) returning d.*
 )
 select to_jsonb(l),c.channel,c.attempts from claimed c join public.leads l on l.id=c.lead_id;
$$;
revoke all on function public.record_conversion_lead(jsonb,boolean), public.claim_lead_deliveries(uuid) from public,anon,authenticated;
grant execute on function public.record_conversion_lead(jsonb,boolean), public.claim_lead_deliveries(uuid) to service_role;
commit;
