-- Designo, in its own schema: the Supabase project is shared by the portfolio's apps.
create schema if not exists designo;
grant usage on schema designo to anon, authenticated, service_role;

create table designo.staff (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- What people write to the agency from the contact page.
create table designo.messages (
  id uuid primary key,
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) <= 254 and email like '%_@_%._%'),
  phone text not null default '' check (char_length(phone) <= 30),
  body text not null check (char_length(body) between 1 and 5000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index messages_created_at_idx on designo.messages (created_at desc);
create index messages_email_idx on designo.messages (lower(email), created_at);

alter table designo.staff enable row level security;
alter table designo.messages enable row level security;

create function designo.is_staff() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from designo.staff s where s.user_id = (select auth.uid()));
$$;

grant select on designo.staff, designo.messages to authenticated;
create policy "Staff see that they are staff" on designo.staff for select to authenticated using (user_id = (select auth.uid()));
create policy "Only staff read the messages" on designo.messages for select to authenticated using ((select designo.is_staff()));

-- The only way in. Sending the same message twice stores it once, and nobody can flood the inbox.
create function designo.send_message(message_id uuid, name text, email text, phone text, body text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  address text := lower(trim(send_message.email));
begin
  if exists (select 1 from designo.messages m where m.id = message_id) then return; end if;
  -- One at a time, so a burst can't slip past the limits.
  perform pg_advisory_xact_lock(hashtextextended('designo.messages', 0));
  if (select count(*) from designo.messages m where lower(m.email) = address and m.created_at > now() - interval '1 day') >= 5
    or (select count(*) from designo.messages m where m.created_at > now() - interval '1 hour') >= 60 then
    raise exception 'busy' using errcode = 'P0001';
  end if;
  insert into designo.messages (id, name, email, phone, body)
  values (message_id, trim(send_message.name), address, trim(send_message.phone), trim(send_message.body))
  on conflict (id) do nothing;
end;
$$;

create function designo.set_read(message_id uuid, read boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not designo.is_staff() then raise exception 'unknown' using errcode = '42501'; end if;
  update designo.messages m set is_read = set_read.read where m.id = message_id;
end;
$$;

revoke execute on all functions in schema designo from public;
grant execute on function designo.send_message to anon, authenticated;
grant execute on function designo.is_staff, designo.set_read to authenticated;
