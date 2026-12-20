-- Provision the signature separately from source control before deploying the mail worker.
create table public.lead_reply_signature (
 id smallint primary key check (id=1),
 phone text not null check (phone ~ '^0[0-9]{1,2}-[0-9]{3,4}-[0-9]{4}$')
);
alter table public.lead_reply_signature enable row level security;
revoke all on public.lead_reply_signature from public,anon,authenticated,service_role;
grant select on public.lead_reply_signature to service_role;
