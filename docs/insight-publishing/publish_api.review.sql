-- REVIEW ONLY. Do not run until operator grants the separate publishing authority.
-- New dedicated principal; existing administrator checks, membership and RLS remain unchanged.
-- Apply and test on a Supabase development branch before production. No credentials in git.
begin;
create role osmu_insight_writer nologin noinherit nobypassrls;
create schema osmu_publishing;
revoke all on schema osmu_publishing from public;
grant usage on schema osmu_publishing, public, auth to osmu_insight_writer;
create table osmu_publishing.principals (
  user_id uuid primary key references auth.users(id) on delete cascade,
  enabled boolean not null default false
);
create table osmu_publishing.daily_requests (
  day_kst date primary key,
  slug text not null unique,
  request_id uuid not null unique,
  document jsonb not null,
  post_id uuid not null unique,
  created_at timestamptz not null default now()
);
alter table osmu_publishing.principals enable row level security;
alter table osmu_publishing.daily_requests enable row level security;
create policy writer_own_principal on osmu_publishing.principals for select to osmu_insight_writer using (user_id=auth.uid() and enabled);
create policy writer_daily_read on osmu_publishing.daily_requests for select to osmu_insight_writer using (true);
create policy writer_daily_insert on osmu_publishing.daily_requests for insert to osmu_insight_writer with check (true);
grant select on osmu_publishing.principals to osmu_insight_writer;
grant select,insert on osmu_publishing.daily_requests to osmu_insight_writer;
-- The function owner is not table owner; existing RLS is not bypassed.
grant select(id,document,deleted_at),insert(id,document) on public.cms_posts to osmu_insight_writer;
-- Required for existing publication guard's SELECT FOR UPDATE; no content-column UPDATE grant.
grant update(id) on public.cms_posts to osmu_insight_writer;
create policy writer_draft_read on public.cms_posts for select to osmu_insight_writer using (true);
create policy writer_new_draft on public.cms_posts for insert to osmu_insight_writer with check (deleted_at is null);
create policy writer_lock_draft on public.cms_posts for update to osmu_insight_writer using (deleted_at is null) with check (deleted_at is null);
grant select(id,slug,published_at),insert(id,slug,document) on public.cms_public_posts to osmu_insight_writer;
create policy writer_public_read on public.cms_public_posts for select to osmu_insight_writer using (true);
create policy writer_new_public on public.cms_public_posts for insert to osmu_insight_writer with check (true);
grant insert(post_id,action,actor) on public.cms_publish_events to osmu_insight_writer;
create policy writer_publish_event on public.cms_publish_events for insert to osmu_insight_writer with check (action='publish' and actor=auth.uid());
-- Exposed RPC only. A non-admin, authenticated user must possess BOTH the server-managed claim and enabled allowlist entry.
create function public.osmu_publish_new_insight(request_id uuid, day_kst date, document jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  caller uuid := auth.uid();
  d alias for $3;
  s text := d->>'slug';
  previous osmu_publishing.daily_requests%rowtype;
  new_id uuid := gen_random_uuid();
  field text;
begin
  if caller is null or coalesce(auth.jwt()->'app_metadata'->>'role','') <> 'osmu_insight_publisher'
     or not exists(select 1 from osmu_publishing.principals p where p.user_id=caller and p.enabled)
  then raise exception 'Publisher authorization required' using errcode='42501'; end if;
  if $1 is null or $2 is null or $2 <> (current_timestamp at time zone 'Asia/Seoul')::date then
    raise exception 'Invalid request id or KST publication day' using errcode='22023'; end if;
  if jsonb_typeof(d) is distinct from 'object' or octet_length(d::text)>200000 then raise exception 'Invalid document' using errcode='22023'; end if;
  foreach field in array array['slug','title','summary','category','service','author','cover','coverAlt','ogImage','seoTitle','seoDescription'] loop
    if jsonb_typeof(d->field) is distinct from 'string' or btrim(d->>field)='' then raise exception 'Missing required field: %',field using errcode='22023'; end if;
  end loop;
  if s !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(s)>120 or length(d->>'title')<3 or length(d->>'summary')<20
     or d->>'author'<>'OSMU STUDIO' or d->>'category' not in ('SEO','AEO · GEO','웹사이트','콘텐츠','퍼포먼스','데이터 분석')
     or d->>'cover' !~ '^/images/insight-series/[a-z0-9-]+-cover[.](jpg|png|webp)$'
     or d->>'ogImage' <> d->>'cover' then raise exception 'Invalid insight metadata' using errcode='22023'; end if;
  if jsonb_typeof(d->'blocks') is distinct from 'array' or jsonb_typeof(d->'sources') is distinct from 'array' then raise exception 'Missing blocks or sources' using errcode='22023'; end if;
  if jsonb_array_length(d->'blocks')<5 or jsonb_array_length(d->'sources')<1
     or not exists(select 1 from jsonb_array_elements(d->'blocks') b where b->>'type'='paragraph' and length(btrim(coalesce(b->>'text','')))>0)
     or not exists(select 1 from jsonb_array_elements(d->'blocks') b where b->>'type'='table')
     or not exists(select 1 from jsonb_array_elements(d->'blocks') b where b->>'type'='image')
     or exists(select 1 from jsonb_array_elements(d->'blocks') b where coalesce(b->>'type','') not in ('paragraph','heading','quote','list','table','links','image') or (b->>'type'='image' and (coalesce(b->>'url','') !~ '^/images/insight-series/[a-z0-9-]+[.](jpg|png|webp)$' or btrim(coalesce(b->>'alt',''))='')))
     or exists(select 1 from jsonb_array_elements(d->'sources') a where coalesce(a->>'url','') !~ '^https://' or btrim(coalesce(a->>'name',''))='')
     then raise exception 'Invalid blocks, visualization or source' using errcode='22023'; end if;
  -- Serialize automated publications; never overwrite existing drafts/publications.
  perform pg_advisory_xact_lock(81620261216);
  select * into previous from osmu_publishing.daily_requests r where r.request_id=$1;
  if found then
    if previous.slug=s and previous.document=d and previous.day_kst=$2 then return jsonb_build_object('status','already_created','slug',s,'post_id',previous.post_id); end if;
    raise exception 'Conflict: request id already used' using errcode='23505';
  end if;
  if exists(select 1 from osmu_publishing.daily_requests r where r.day_kst=$2 or r.slug=s)
    or exists(select 1 from public.cms_public_posts p where p.slug=s or (p.published_at at time zone 'Asia/Seoul')::date=$2)
    or exists(select 1 from public.cms_posts p where p.document->>'slug'=s)
  then raise exception 'Conflict: existing day or slug' using errcode='23505'; end if;
  insert into public.cms_posts(id,document) values(new_id,d);
  insert into public.cms_public_posts(id,slug,document) values(new_id,s,d);
  insert into public.cms_publish_events(post_id,action,actor) values(new_id,'publish',caller);
  insert into osmu_publishing.daily_requests(day_kst,slug,request_id,document,post_id) values($2,s,$1,d,new_id);
  return jsonb_build_object('status','cms_created_not_deployed','slug',s,'post_id',new_id);
end;
$$;
-- Grant CREATE only for ownership transfer, immediately revoke.
grant create on schema public to osmu_insight_writer;
alter function public.osmu_publish_new_insight(uuid,date,jsonb) owner to osmu_insight_writer;
revoke create on schema public from osmu_insight_writer;
revoke all on function public.osmu_publish_new_insight(uuid,date,jsonb) from public,anon,authenticated,service_role;
grant execute on function public.osmu_publish_new_insight(uuid,date,jsonb) to authenticated;
commit;
-- No principal enabled by this migration. Do not assign admin/owner, do not grant membership in writer role.
-- Pending separate secure provisioning, staging validation and deployment runner integration.
