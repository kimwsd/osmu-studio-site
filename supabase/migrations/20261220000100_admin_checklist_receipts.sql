-- The existing column grants cover delivery metadata. No new write privileges.
create policy lead_admin_read_checklist_status on public.lead_deliveries
 for select to authenticated
 using (
   channel = 'resource'
   and (select public.is_osmu_admin())
   and exists (
     select 1 from public.leads l
     where l.id = lead_deliveries.lead_id and l.lead_type = 'checklist'
   )
 );
