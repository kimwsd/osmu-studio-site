alter table public.crm_leads
  add column if not exists address text not null default '' check (length(address) <= 500);
