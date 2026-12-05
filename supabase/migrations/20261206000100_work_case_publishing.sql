create table public.cms_work_drafts (
  slug text primary key check (length(slug) between 1 and 100 and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  document jsonb not null check (jsonb_typeof(document) = 'object'),
  revision integer not null check (revision > 0)
);
create table public.cms_work_publications (
  slug text primary key references public.cms_work_drafts(slug),
  document jsonb not null,
  revision integer not null,
  published_at timestamptz not null default now()
);
alter table public.cms_work_drafts enable row level security;
alter table public.cms_work_publications enable row level security;
revoke all on public.cms_work_drafts, public.cms_work_publications from anon, authenticated, public;
grant select on public.cms_work_drafts to authenticated;
grant select on public.cms_work_publications to anon, authenticated;
create policy work_drafts_admin_read on public.cms_work_drafts for select to authenticated using ((select public.is_osmu_admin()));
create policy work_public_read on public.cms_work_publications for select using (true);

-- One transaction saves the revision and optionally replaces the public snapshot.
create function public.cms_save_work(case_slug text, body jsonb, expected_revision integer, publish_now boolean)
returns integer language plpgsql security definer set search_path = '' as $$
declare saved integer; field text;
begin
  if not coalesce(public.is_osmu_admin(),false) then raise exception '관리자 권한이 필요합니다.'; end if;
  if body is null or jsonb_typeof(body) <> 'object' or octet_length(body::text) > 500000 then raise exception '사례 내용의 형식이나 크기를 확인해 주세요.'; end if;
  if publish_now then
    foreach field in array array['title','sector','summary','approach','before','after','result'] loop
      if jsonb_typeof(body->field) is distinct from 'string' or btrim(body->>field)='' then raise exception '필수 발행 항목을 입력해 주세요.'; end if;
    end loop;
    if body->>'kind' is null or body->>'kind' not in ('example','project') then raise exception '사례 유형을 선택해 주세요.'; end if;
    foreach field in array array['cover','beforeImage','afterImage'] loop
      if coalesce(body->field->>'url','') <> '' and
        (body->field->>'url' !~ '^(https://|/images/)' or coalesce(btrim(body->field->>'alt'),'')='') then raise exception '이미지와 설명을 확인해 주세요.'; end if;
    end loop;
  end if;
  if expected_revision = 0 then
    insert into public.cms_work_drafts values (case_slug,body,1)
      on conflict do nothing returning revision into saved;
  else
    update public.cms_work_drafts set document=body, revision=revision+1
      where slug=case_slug and revision=expected_revision returning revision into saved;
  end if;
  if saved is null then raise exception '같은 주소가 이미 있거나 다른 창에서 수정했습니다. 최신 사례를 다시 열어 주세요.'; end if;
  if publish_now then
    insert into public.cms_work_publications(slug,document,revision) values(case_slug,body,saved)
      on conflict(slug) do update set document=excluded.document, revision=excluded.revision, published_at=now();
  end if;
  return saved;
end $$;
revoke all on function public.cms_save_work(text,jsonb,integer,boolean) from public, anon;
grant execute on function public.cms_save_work(text,jsonb,integer,boolean) to authenticated;
