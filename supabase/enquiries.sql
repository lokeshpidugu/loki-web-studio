-- Website enquiries. Visitors may insert; nobody can read with the public key.
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 2 and 80),
  email text not null check (char_length(email) <= 120),
  company text check (char_length(company) <= 120),
  service text not null check (char_length(service) <= 60),
  budget text not null check (char_length(budget) <= 60),
  details text not null check (char_length(details) between 20 and 2000)
);

alter table public.enquiries enable row level security;

grant insert on public.enquiries to anon;

create policy "Visitors can submit enquiries"
  on public.enquiries for insert to anon with check (true);
