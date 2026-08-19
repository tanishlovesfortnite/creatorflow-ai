create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  credits integer not null default 40 check (credits >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  prompt text not null,
  status text not null default 'queued' check (status in ('queued','processing','ready','failed')),
  provider text,
  provider_id text,
  storage_path text,
  source_url text,
  error text,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table if not exists public.credit_ledger (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount integer not null,
  description text not null,
  reference_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.stripe_customers (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  customer_id text unique not null,
  created_at timestamptz not null default now()
);

create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  stripe_session_id text unique not null,
  credits integer not null,
  amount_cents integer not null,
  currency text not null default 'usd',
  status text not null default 'paid',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.videos enable row level security;
alter table public.credit_ledger enable row level security;
alter table public.stripe_customers enable row level security;
alter table public.purchases enable row level security;

create policy "profiles own row" on public.profiles for select using (auth.uid() = id);
create policy "videos own rows" on public.videos for select using (auth.uid() = user_id);
create policy "ledger own rows" on public.credit_ledger for select using (auth.uid() = user_id);
create policy "purchases own rows" on public.purchases for select using (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles(id, credits) values (new.id, 40)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.spend_credits(
  p_user_id uuid,
  p_amount integer,
  p_description text,
  p_reference_id uuid default null
)
returns jsonb
language plpgsql
security definer set search_path = public
as $$
declare
  current_balance integer;
  new_balance integer;
begin
  select credits into current_balance from profiles where id = p_user_id for update;
  if current_balance is null then return jsonb_build_object('ok',false,'reason','Profile not found'); end if;
  if current_balance < p_amount then return jsonb_build_object('ok',false,'reason','Not enough credits'); end if;
  new_balance := current_balance - p_amount;
  update profiles set credits = new_balance where id = p_user_id;
  insert into credit_ledger(user_id,amount,description,reference_id) values(p_user_id,-p_amount,p_description,p_reference_id);
  return jsonb_build_object('ok',true,'balance',new_balance);
end;
$$;

create or replace function public.refund_credits(
  p_user_id uuid,
  p_amount integer,
  p_description text,
  p_reference_id uuid default null
)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  update profiles set credits = credits + p_amount where id = p_user_id;
  insert into credit_ledger(user_id,amount,description,reference_id) values(p_user_id,p_amount,p_description,p_reference_id);
end;
$$;

-- Create a PRIVATE Storage bucket named "videos" in Supabase Storage.
-- Then add storage policies appropriate to your app. Server-side service-role
-- uploads are used by this project, while downloads are delivered by signed URLs.
