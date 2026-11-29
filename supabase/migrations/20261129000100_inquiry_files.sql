-- Keep optional files bound to an accepted inquiry, including its deletion lifecycle.
create table public.inquiry_files (
  inquiry_id uuid primary key references public.inquiries(id) on delete cascade,
  file_name text not null check (char_length(file_name) between 1 and 255),
  file_size integer not null check (file_size between 1 and 99999999),
  received integer not null default 0 check (received between 0 and file_size)
);
alter table public.inquiry_files enable row level security;
revoke all on public.inquiry_files from public, anon, authenticated;
grant select on public.inquiry_files to authenticated;
create policy "OSMU inquiry staff read file details" on public.inquiry_files for select
to authenticated using ((select public.is_osmu_admin()));

create table osmu_private.inquiry_file_parts (
  inquiry_id uuid not null references public.inquiry_files(inquiry_id) on delete cascade,
  part_offset integer not null,
  content bytea not null,
  primary key (inquiry_id, part_offset)
);
revoke all on osmu_private.inquiry_file_parts from public, anon, authenticated;

create function public.put_inquiry_file_part(
  p_inquiry uuid, p_request uuid, p_name text, p_size integer, p_offset integer, p_content text
) returns integer language plpgsql security definer set search_path = '' as $$
declare
  file public.inquiry_files;
  part bytea;
  expected integer;
begin
  if not exists (select 1 from public.inquiries where id=p_inquiry and request_id=p_request
      and consent_at is not null and transfer_consent_at is not null
      and created_at > now() - interval '24 hours') then
    raise exception 'Invalid or expired inquiry';
  end if;
  if p_name is null or char_length(trim(p_name)) not between 1 and 255 or p_name ~ '[[:cntrl:]/]' or strpos(p_name,chr(92))>0
     or p_size is null or p_size not between 1 and 99999999
     or p_offset is null or p_offset < 0 or p_offset >= p_size or p_offset % 1000000 <> 0 then
    raise exception 'Invalid file details';
  end if;
  expected := least(1000000,p_size-p_offset);
  if p_content is null or octet_length(p_content) <> 4*((expected+2)/3) then raise exception 'Invalid part length'; end if;
  part := decode(p_content,'base64');
  if octet_length(part) <> expected then raise exception 'Invalid file part'; end if;

  if p_offset=0 then
    insert into public.inquiry_files (inquiry_id,file_name,file_size) values (p_inquiry,p_name,p_size)
    on conflict (inquiry_id) do nothing;
  end if;
  select * into file from public.inquiry_files where inquiry_id=p_inquiry for update;
  if not found or file.file_name<>p_name or file.file_size<>p_size or file.received<p_offset then raise exception 'File mismatch'; end if;
  if file.received=p_offset then
    insert into osmu_private.inquiry_file_parts values (p_inquiry,p_offset,part);
    update public.inquiry_files set received=p_offset+expected where inquiry_id=p_inquiry;
  elsif not exists (select 1 from osmu_private.inquiry_file_parts where inquiry_id=p_inquiry and part_offset=p_offset and content=part) then
    raise exception 'File part mismatch';
  end if;
  return p_offset+expected;
end $$;
revoke all on function public.put_inquiry_file_part(uuid,uuid,text,integer,integer,text) from public;
grant execute on function public.put_inquiry_file_part(uuid,uuid,text,integer,integer,text) to anon,authenticated;

create function public.read_inquiry_file_part(p_inquiry uuid,p_offset integer)
returns text language sql stable security definer set search_path = '' as $$
  select encode(p.content,'base64') from osmu_private.inquiry_file_parts p
  join public.inquiry_files f using (inquiry_id)
  where (select public.is_osmu_admin()) and p.inquiry_id=p_inquiry and p.part_offset=p_offset and f.received=f.file_size
$$;
revoke all on function public.read_inquiry_file_part(uuid,integer) from public,anon;
grant execute on function public.read_inquiry_file_part(uuid,integer) to authenticated;
