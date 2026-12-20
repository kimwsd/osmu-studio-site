-- A submitted checklist is a separate, immutable response, including when an older public link is used.
alter table public.leads
 drop constraint leads_lead_type_check,
 add constraint leads_lead_type_check check (lead_type in ('contact','project_inquiry','deck','checklist','tool_audit','checklist_result')),
 add column checklist_request_id uuid references public.leads(id) on delete set null;
create index leads_checklist_requests on public.leads(checklist_request_id,created_at desc) where checklist_request_id is not null;

CREATE OR REPLACE FUNCTION public.record_conversion_lead(p jsonb, webhook boolean)
 RETURNS text
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare inserted uuid; origin_id uuid; is_answer boolean := p->>'lead_type'='checklist_result';
begin
 perform pg_advisory_xact_lock(hashtextextended(lower(p->>'contact_value'),0));
 if exists(select 1 from public.leads where id=(p->>'request_id')::uuid and contact_value=p->>'contact_value' and lead_type=p->>'lead_type') then return 'accepted'; end if;
 if (select count(*) from public.leads where lower(contact_value)=lower(p->>'contact_value') and created_at>now()-interval '1 hour')>=5 then return 'limit'; end if;
 if is_answer then
  if p->'audit_context'->>'version' is distinct from 'journey-v1' or
     jsonb_typeof(p->'audit_context'->'answers') is distinct from 'object' then
    raise exception 'invalid checklist submission';
  end if;
  select id into origin_id from public.leads
   where lead_type='checklist' and lower(contact_value)=lower(p->>'contact_value') and not is_test
   order by created_at desc, id desc limit 1;
 end if;
 insert into public.leads(id,lead_type,website_url,contact_value,selected_topics,memo,audit_context,attribution,source_path,checklist_request_id,consent_version)
 values((p->>'request_id')::uuid,p->>'lead_type',p->>'website_url',p->>'contact_value',array(select jsonb_array_elements_text(p->'selected_topics')),p->>'memo',p->'audit_context',coalesce(p->'attribution','{}'::jsonb),p->>'source_path',origin_id,case when is_answer then 'journey-2026-12-20' else '2026-12-05' end) returning id into inserted;
 insert into public.lead_deliveries values(inserted,'operator',0,now(),null);
 if is_answer then return 'accepted'; end if;
 if webhook then insert into public.lead_deliveries values(inserted,'webhook',0,now(),null); end if;
 insert into public.lead_deliveries values(inserted,'resource',0,now(),null);
 return 'accepted';
end $function$;
revoke all on function public.record_conversion_lead(jsonb,boolean) from public,anon,authenticated;
grant execute on function public.record_conversion_lead(jsonb,boolean) to service_role;

notify pgrst,'reload schema';
