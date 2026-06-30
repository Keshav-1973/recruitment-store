-- Keep your existing app untouched by using a dedicated schema for this site.
create schema if not exists recruitment;

-- Jobs managed by admin portal
create table if not exists recruitment.jobs (
  id uuid primary key default gen_random_uuid(),
  job_id text,
  slug text unique not null,
  title text not null,
  company text not null,
  location text not null,
  category text not null,
  type text not null check (type in ('Full-time', 'Contract', 'Temporary', 'Temp-to-Hire')),
  posted_date date not null default current_date,
  summary text not null,
  description text not null,
  responsibilities jsonb not null default '[]'::jsonb,
  requirements jsonb not null default '[]'::jsonb,
  benefits jsonb not null default '[]'::jsonb,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table recruitment.jobs add column if not exists job_id text;
create unique index if not exists recruitment_jobs_job_id_idx on recruitment.jobs (job_id) where job_id is not null;

create index if not exists recruitment_jobs_published_idx
  on recruitment.jobs (is_published, posted_date desc);

-- Candidate applications
create table if not exists recruitment.job_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references recruitment.jobs (id) on delete set null,
  job_slug text,
  full_name text not null,
  email text not null,
  phone text not null,
  linked_in text,
  message text not null default '',
  resume_path text not null,
  resume_name text not null,
  resume_type text not null,
  resume_size bigint not null,
  created_at timestamptz not null default now()
);

create index if not exists recruitment_applications_created_idx
  on recruitment.job_applications (created_at desc);

create index if not exists recruitment_applications_job_slug_idx
  on recruitment.job_applications (job_slug);

-- Callback requests submitted from footer form
create table if not exists recruitment.callback_requests (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text,
  created_at timestamptz not null default now()
);

create index if not exists recruitment_callback_requests_created_idx
  on recruitment.callback_requests (created_at desc);

-- Admin users managed from admin portal
create table if not exists recruitment.admin_users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text,
  role text not null default 'admin' check (role in ('owner', 'admin')),
  is_primary_owner boolean not null default false,
  password_hash text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table recruitment.admin_users
  add column if not exists role text not null default 'admin';

alter table recruitment.admin_users
  add column if not exists is_primary_owner boolean not null default false;

alter table recruitment.admin_users
  drop constraint if exists recruitment_admin_users_role_check;

alter table recruitment.admin_users
  add constraint recruitment_admin_users_role_check
  check (role in ('owner', 'admin'));

create index if not exists recruitment_admin_users_created_idx
  on recruitment.admin_users (created_at desc);

create table if not exists recruitment.admin_sessions (
  id uuid primary key default gen_random_uuid(),
  admin_user_id uuid references recruitment.admin_users (id) on delete set null,
  email text not null,
  token_hash text unique not null,
  expires_at timestamptz not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists recruitment_admin_sessions_token_hash_idx
  on recruitment.admin_sessions (token_hash);

create index if not exists recruitment_admin_sessions_expires_idx
  on recruitment.admin_sessions (expires_at desc);

-- Keep updated_at fresh on jobs
create or replace function recruitment.touch_jobs_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists recruitment_jobs_touch_updated_at on recruitment.jobs;
create trigger recruitment_jobs_touch_updated_at
before update on recruitment.jobs
for each row execute procedure recruitment.touch_jobs_updated_at();

drop trigger if exists recruitment_admin_users_touch_updated_at on recruitment.admin_users;
create trigger recruitment_admin_users_touch_updated_at
before update on recruitment.admin_users
for each row execute procedure recruitment.touch_jobs_updated_at();

-- RLS
alter table recruitment.jobs enable row level security;
alter table recruitment.job_applications enable row level security;
alter table recruitment.callback_requests enable row level security;
alter table recruitment.admin_users enable row level security;
alter table recruitment.admin_sessions enable row level security;

-- Grants required so Data API can access this schema.
grant usage on schema recruitment to anon, authenticated, service_role;
grant select on recruitment.jobs to anon, authenticated;
grant all on recruitment.jobs to service_role;
grant select on recruitment.job_applications to service_role;
grant insert on recruitment.job_applications to service_role;
grant select on recruitment.callback_requests to service_role;
grant insert on recruitment.callback_requests to service_role;
grant select, insert, update, delete on recruitment.admin_users to service_role;
grant select, insert, update, delete on recruitment.admin_sessions to service_role;

-- Public can read published jobs (for website listing)
drop policy if exists "recruitment jobs public read published" on recruitment.jobs;
create policy "recruitment jobs public read published"
  on recruitment.jobs for select
  using (is_published = true);

-- No public writes to jobs/applications. Admin portal writes using service role.

-- Storage bucket for resumes
insert into storage.buckets (id, name, public)
values ('recruitment-resumes', 'recruitment-resumes', false)
on conflict (id) do nothing;

-- Optional: lock bucket to service role only (recommended)
drop policy if exists "recruitment resumes service role insert" on storage.objects;
create policy "recruitment resumes service role insert"
  on storage.objects for insert
  to service_role
  with check (bucket_id = 'recruitment-resumes');

drop policy if exists "recruitment resumes service role read" on storage.objects;
create policy "recruitment resumes service role read"
  on storage.objects for select
  to service_role
  using (bucket_id = 'recruitment-resumes');
