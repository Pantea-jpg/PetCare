create table public.pets (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid()
               references auth.users (id) on delete cascade,
  name         text not null,
  species      text not null
               check (species in ('dog', 'cat', 'rabbit', 'bird', 'hamster', 'other')),
  breed        text,
  gender       text check (gender in ('male', 'female', 'unknown')),
  birth_date   date,
  weight_kg    numeric(5, 2) check (weight_kg > 0),
  color        text,
  microchip_id text,
  allergies    text,
  notes        text,
  image_path   text,
  created_at   timestamptz not null default now()
);

alter table public.pets enable row level security;

create policy "Users can view their own pets"
on public.pets for select
to authenticated
using ( (select auth.uid()) = user_id );

create policy "Users can add their own pets"
on public.pets for insert
to authenticated
with check ( (select auth.uid()) = user_id );

create policy "Users can update their own pets"
on public.pets for update
to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );

create policy "Users can delete their own pets"
on public.pets for delete
to authenticated
using ( (select auth.uid()) = user_id );

create index pets_user_id_idx on public.pets (user_id);

grant select, insert, update, delete on public.pets to authenticated;