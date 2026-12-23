-- Aggregate only. Do not store visitor identifiers or request metadata.
create table public.insight_views (
  slug text primary key,
  views bigint not null default 0 check (views >= 0)
);
alter table public.insight_views enable row level security;
revoke all on public.insight_views from public, anon, authenticated;
grant select, insert, update on public.insight_views to service_role;

create function public.record_insight_view(article_slug text)
returns bigint language sql security invoker set search_path = '' as $$
  insert into public.insight_views as counter (slug, views)
  values (article_slug, 1)
  on conflict (slug) do update set views = counter.views + 1
  returning views;
$$;
revoke execute on function public.record_insight_view(text) from public, anon, authenticated;
grant execute on function public.record_insight_view(text) to service_role;
