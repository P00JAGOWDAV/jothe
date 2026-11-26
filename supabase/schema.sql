-- JOTHE database. Run once in Supabase → SQL Editor → New query → Run.

-- 1. One row per help chit
create table if not exists chits (
  id uuid primary key default gen_random_uuid(),
  number bigint generated always as identity,
  created_at timestamptz not null default now(),
  help_type text not null,            -- bill, doctor, medicine, phone, read, errand, chat, escort, speak
  source text not null,               -- keypad, voice, text
  language text,                      -- en, kn, kn-IN, hi-IN …
  elder_name text not null,
  area text not null,
  phone text,
  time_slot text,                     -- Morning / Afternoon / Evening
  note text,
  original_text text,
  english_text text,
  audio_url text,                     -- link to the recording in the 'voice' bucket
  status text not null default 'open' check (status in ('open', 'accepted', 'done')),
  helper_name text,
  accepted_at timestamptz,
  done_at timestamptz,
  thanks int not null default 0,      -- elder's hearts, 0 to 3
  post_seconds int,                   -- seconds taken to send the chit
  taps int,                           -- taps used to send the chit
  is_demo boolean not null default false
);

-- 2. One row per usability (SUS) survey
create table if not exists sus_scores (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  role text not null,
  answers int[] not null,
  score numeric not null
);

-- 3. Row Level Security: what the public app key is allowed to do
alter table chits enable row level security;
alter table sus_scores enable row level security;

create policy "anyone can read chits"      on chits for select using (true);
create policy "anyone can add chits"       on chits for insert with check (true);
create policy "anyone can update chits"    on chits for update using (true);
create policy "only demo chits can be deleted" on chits for delete using (is_demo = true);
create policy "anyone can read sus"        on sus_scores for select using (true);
create policy "anyone can add sus"         on sus_scores for insert with check (true);

-- 4. Storage bucket for voice recordings (public links, so helpers can play them)
insert into storage.buckets (id, name, public)
values ('voice', 'voice', true)
on conflict (id) do nothing;

create policy "anyone can upload voice recordings"
  on storage.objects for insert
  with check (bucket_id = 'voice');

-- 5. Six demo chits so the board is not empty on day one (remove them with the button on the Board)
insert into chits (help_type, source, language, elder_name, area, phone, time_slot, note, original_text, post_seconds, taps, is_demo) values
  ('bill',     'keypad', 'en', 'Lakshmi Rao', 'Basavanagudi', '9000000001', 'Morning',   'The electricity bill is on the table.',          null, 30, 2, true),
  ('doctor',   'keypad', 'en', 'Venkatesh',   'Jayanagar',    '9000000002', 'Morning',   'Clinic visit tomorrow morning.',                  null, 38, 3, true),
  ('medicine', 'keypad', 'en', 'Saroja',      'Malleswaram',  '9000000003', 'Afternoon', 'Blood pressure tablets from the medical shop.',   null, 46, 4, true),
  ('errand',   'keypad', 'en', 'Ibrahim',     'Rajajinagar',  '9000000004', 'Evening',   'Rice, milk, and dal from the shop.',              null, 54, 2, true),
  ('chat',     'keypad', 'en', 'Padma',       'JP Nagar',     '9000000005', null,        'I would like someone to talk with.',              null, 62, 3, true),
  ('speak',    'voice',  'kn', 'Gangamma',    'Basavanagudi', '9000000006', 'Afternoon', null, 'ಮನೆ ಬಾಗಿಲು ಸರಿಪಡಿಸಲು ಸಹಾಯ ಬೇಕು', 70, 4, true);
