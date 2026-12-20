-- Each accepted lead gets one customer email. Idempotent replays return before these inserts.
CREATE OR REPLACE FUNCTION public.record_conversion_lead(p jsonb, webhook boolean)
 RETURNS text
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare inserted uuid;
begin
 perform pg_advisory_xact_lock(hashtextextended(lower(p->>'contact_value'),0));
 if exists(select 1 from public.leads where id=(p->>'request_id')::uuid and contact_value=p->>'contact_value' and lead_type=p->>'lead_type') then return 'accepted'; end if;
 if (select count(*) from public.leads where lower(contact_value)=lower(p->>'contact_value') and created_at>now()-interval '1 hour')>=5 then return 'limit'; end if;
 insert into public.leads(id,lead_type,website_url,contact_value,selected_topics,memo,audit_context,attribution,source_path)
 values((p->>'request_id')::uuid,p->>'lead_type',p->>'website_url',p->>'contact_value',array(select jsonb_array_elements_text(p->'selected_topics')),p->>'memo',p->'audit_context',coalesce(p->'attribution','{}'::jsonb),p->>'source_path') returning id into inserted;
 insert into public.lead_deliveries values(inserted,'operator',0,now(),null);
 if webhook then insert into public.lead_deliveries values(inserted,'webhook',0,now(),null); end if;
 insert into public.lead_deliveries values(inserted,'resource',0,now(),null);
 return 'accepted';
end $function$;
revoke all on function public.record_conversion_lead(jsonb,boolean) from public,anon,authenticated;
grant execute on function public.record_conversion_lead(jsonb,boolean) to service_role;

alter policy lead_admin_read_checklist_status on public.lead_deliveries
 using (channel='resource' and (select public.is_osmu_admin()));
alter policy lead_admin_read_checklist_status on public.lead_deliveries
 rename to lead_admin_read_customer_status;
