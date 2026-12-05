alter table public.leads add column is_test boolean not null default false;
grant select (lead_id,channel,attempts,sent_at) on public.lead_deliveries to authenticated;
create policy lead_admin_read_operator_status on public.lead_deliveries for select to authenticated
 using (channel = 'operator' and (select public.is_osmu_admin()));
