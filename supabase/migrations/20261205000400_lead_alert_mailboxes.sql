create table public.lead_alert_mailboxes (
 email text primary key check (length(email) <= 254 and email like '%@%.%')
);
alter table public.lead_alert_mailboxes enable row level security;
revoke all on public.lead_alert_mailboxes from public, anon, authenticated;
grant select on public.lead_alert_mailboxes to service_role;
