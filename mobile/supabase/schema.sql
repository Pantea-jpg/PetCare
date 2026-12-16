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

-- ============================================================
-- Vaccinations: each row is one vaccine given to one pet.
-- next_due_date is used by the Reminders tab and (later) notifications.
-- ============================================================
create table public.vaccinations (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid()
                references auth.users (id) on delete cascade,
  pet_id        uuid not null
                references public.pets (id) on delete cascade,  -- delete pet => its vaccinations go too
  name          text not null check (length(trim(name)) > 0),
  date_given    date not null,
  next_due_date date,
  notes         text,
  created_at    timestamptz not null default now(),
  constraint next_due_after_given
    check (next_due_date is null or next_due_date >= date_given)
);

alter table public.vaccinations enable row level security;

create policy "Users can view their own vaccinations"
on public.vaccinations for select
to authenticated
using ( (select auth.uid()) = user_id );

-- Insert/update: the row must be yours AND the pet must be yours,
-- so nobody can attach a vaccination to someone else's pet.
create policy "Users can add vaccinations to their own pets"
on public.vaccinations for insert
to authenticated
with check (
  (select auth.uid()) = user_id
  and exists (
    select 1 from public.pets
    where pets.id = pet_id and pets.user_id = (select auth.uid())
  )
);

create policy "Users can update their own vaccinations"
on public.vaccinations for update
to authenticated
using ( (select auth.uid()) = user_id )
with check (
  (select auth.uid()) = user_id
  and exists (
    select 1 from public.pets
    where pets.id = pet_id and pets.user_id = (select auth.uid())
  )
);

create policy "Users can delete their own vaccinations"
on public.vaccinations for delete
to authenticated
using ( (select auth.uid()) = user_id );

create index vaccinations_user_id_idx on public.vaccinations (user_id);
create index vaccinations_pet_id_idx on public.vaccinations (pet_id);
create index vaccinations_next_due_idx on public.vaccinations (next_due_date);

grant select, insert, update, delete on public.vaccinations to authenticated;

-- ============================================================
-- Pet images (Supabase Storage)
-- Bucket "pet-images": every user uploads into their own folder:
--   <user_id>/<file name>.jpg
-- pets.image_path stores that path (not the full URL).
--
-- The bucket is public for reading: the app shows an image with
-- getPublicUrl() (no extra request). The path holds a random uuid,
-- so nobody can guess another user's image URL.
-- Writing (upload / replace / delete) is only allowed in your own folder.
-- ============================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'pet-images',
  'pet-images',
  true,
  5242880,  -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/heic']
)
on conflict (id) do nothing;

-- (storage.foldername(name))[1] = first folder in the path = the user id
create policy "Users can view their own pet images"
on storage.objects for select
to authenticated
using (
  bucket_id = 'pet-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Users can upload pet images to their own folder"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'pet-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Users can update their own pet images"
on storage.objects for update
to authenticated
using (
  bucket_id = 'pet-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
)
with check (
  bucket_id = 'pet-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Users can delete their own pet images"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'pet-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

-- ============================================================
-- Pet Diary: each row is one memory of one pet.
-- image_path points to a file in the "pet-images" bucket
-- (same bucket and same policies as the pet photos above).
-- ============================================================
create table public.diary_entries (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid()
              references auth.users (id) on delete cascade,
  pet_id      uuid not null
              references public.pets (id) on delete cascade,  -- delete pet => its diary goes too
  title       text not null check (length(trim(title)) > 0),
  description text,
  entry_date  date not null default current_date,
  mood        text check (mood in ('happy', 'playful', 'sleepy', 'hungry', 'sad', 'grumpy')),
  image_path  text,
  created_at  timestamptz not null default now()
);

alter table public.diary_entries enable row level security;

create policy "Users can view their own diary entries"
on public.diary_entries for select
to authenticated
using ( (select auth.uid()) = user_id );

-- Insert/update: the row must be yours AND the pet must be yours.
create policy "Users can add diary entries to their own pets"
on public.diary_entries for insert
to authenticated
with check (
  (select auth.uid()) = user_id
  and exists (
    select 1 from public.pets
    where pets.id = pet_id and pets.user_id = (select auth.uid())
  )
);

create policy "Users can update their own diary entries"
on public.diary_entries for update
to authenticated
using ( (select auth.uid()) = user_id )
with check (
  (select auth.uid()) = user_id
  and exists (
    select 1 from public.pets
    where pets.id = pet_id and pets.user_id = (select auth.uid())
  )
);

create policy "Users can delete their own diary entries"
on public.diary_entries for delete
to authenticated
using ( (select auth.uid()) = user_id );

create index diary_entries_user_id_idx on public.diary_entries (user_id);
create index diary_entries_pet_date_idx on public.diary_entries (pet_id, entry_date desc);

grant select, insert, update, delete on public.diary_entries to authenticated;
