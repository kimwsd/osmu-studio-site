begin;

create table public.content_ops_items (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.crm_leads(id) on delete restrict,
  question text not null check (length(btrim(question)) between 1 and 400),
  origin text not null check (origin in ('idea','observed')),
  source_url text not null default '' check (length(source_url) <= 2000),
  channel text not null check (channel in ('website','naver')),
  action text not null check (action in ('new','refresh')),
  existing_url text not null default '' check (length(existing_url) <= 2000),
  clinical_review boolean not null default false,
  draft text not null default '' check (length(draft) <= 30000),
  stage text not null default 'backlog' check (stage in ('backlog','draft','review','approved','published')),
  review_note text not null default '' check (length(review_note) <= 2000),
  live_url text not null default '' check (length(live_url) <= 2000),
  revision uuid not null default gen_random_uuid(),
  updated_at timestamptz not null default now(),
  check (source_url = '' or source_url ~* '^https?://[^[:space:]]+$'),
  check (existing_url = '' or existing_url ~* '^https?://[^[:space:]]+$'),
  check (live_url = '' or live_url ~* '^https?://[^[:space:]]+$'),
  check (origin <> 'observed' or source_url <> ''),
  check (action <> 'refresh' or existing_url <> ''),
  check (stage = 'backlog' or btrim(draft) <> ''),
  check (stage not in ('approved','published') or btrim(review_note) <> ''),
  check (stage <> 'published' or live_url <> '')
);

create unique index content_ops_question_channel_key
  on public.content_ops_items(client_id, channel, lower(regexp_replace(btrim(question), '[[:space:]]+', ' ', 'g')));
create index content_ops_client_updated on public.content_ops_items(client_id, updated_at desc);

create function public.content_ops_track_revision() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.client_id is distinct from old.client_id then
    raise exception '콘텐츠의 고객사는 변경할 수 없습니다.';
  end if;
  -- Approval is for the reviewed version, not later changes to the content.
  if row(new.question,new.channel,new.action,new.existing_url,new.origin,new.source_url,new.clinical_review,new.draft)
      is distinct from
      row(old.question,old.channel,old.action,old.existing_url,old.origin,old.source_url,old.clinical_review,old.draft) then
    if new.stage in ('approved','published') then
      raise exception '수정한 내용은 검토 단계에서 다시 승인해 주세요.';
    end if;
    new.review_note := '';
  end if;
  if new.stage = 'approved' and old.stage not in ('review','approved') then
    raise exception '먼저 검토 단계에 저장해 주세요.';
  end if;
  if new.stage = 'published' and old.stage not in ('approved','published') then
    raise exception '검토 승인 후 발행을 기록해 주세요.';
  end if;
  new.revision := gen_random_uuid();
  new.updated_at := clock_timestamp();
  return new;
end;
$$;
create trigger content_ops_track_revision before update on public.content_ops_items
  for each row execute function public.content_ops_track_revision();

create table public.content_ops_observations (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.content_ops_items(id) on delete restrict,
  checked_on date not null,
  platform text not null check (length(btrim(platform)) between 1 and 100),
  signal text not null check (signal in ('search','mention','citation','none')),
  evidence_url text not null check (length(evidence_url) <= 2000 and evidence_url ~* '^https?://[^[:space:]]+$'),
  cited_url text not null default '' check (length(cited_url) <= 2000 and (cited_url = '' or cited_url ~* '^https?://[^[:space:]]+$')),
  notes text not null check (length(btrim(notes)) between 1 and 2000),
  created_at timestamptz not null default now(),
  check (signal <> 'citation' or cited_url <> '')
);
create index content_ops_observations_item on public.content_ops_observations(item_id, checked_on desc, created_at desc);

alter table public.content_ops_items enable row level security;
alter table public.content_ops_observations enable row level security;
revoke all on public.content_ops_items, public.content_ops_observations from public, anon, authenticated;
grant select, insert, update on public.content_ops_items to authenticated;
grant select, insert on public.content_ops_observations to authenticated;
create policy content_ops_read on public.content_ops_items for select to authenticated using ((select public.is_osmu_admin()));
create policy content_ops_insert on public.content_ops_items for insert to authenticated
  with check ((select public.is_osmu_admin()) and stage = 'backlog' and exists
    (select 1 from public.crm_leads where id = client_id and archived_at is null));
create policy content_ops_update on public.content_ops_items for update to authenticated
  using ((select public.is_osmu_admin())) with check ((select public.is_osmu_admin()));
create policy content_ops_observe_read on public.content_ops_observations for select to authenticated
  using ((select public.is_osmu_admin()));
create policy content_ops_observe_insert on public.content_ops_observations for insert to authenticated
  with check ((select public.is_osmu_admin()) and exists
    (select 1 from public.content_ops_items where id = item_id and stage = 'published'));

commit;
