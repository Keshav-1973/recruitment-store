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

-- RLS
alter table recruitment.jobs enable row level security;
alter table recruitment.job_applications enable row level security;

-- Grants required so Data API can access this schema.
grant usage on schema recruitment to anon, authenticated, service_role;
grant select on recruitment.jobs to anon, authenticated;
grant all on recruitment.jobs to service_role;
grant select on recruitment.job_applications to service_role;
grant insert on recruitment.job_applications to service_role;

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
