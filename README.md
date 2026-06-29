This project is a Next.js recruitment website with a Supabase-backed jobs board and admin portal.

## Supabase Setup (Safe Shared Project)

You can use the same Supabase project as your other app without harming it.

1. Keep your existing schema and tables unchanged.
2. Create a dedicated schema just for this website: `recruitment`.
3. Run [supabase/recruitment_schema.sql](supabase/recruitment_schema.sql) in Supabase SQL editor.
4. Create environment variables using [.env.example](.env.example):

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
ADMIN_PORTAL_EMAIL=admin@example.com
ADMIN_PORTAL_PASSWORD=...
```

Notes:
- This app writes only to `recruitment.jobs`, `recruitment.job_applications`, and `recruitment-resumes` storage bucket.
- Your existing tables (`public.courses`, `public.enrollments`, etc.) are not touched.

## Admin Portal

- Login: `/admin/login`
- Dashboard: `/admin`
- Manage Jobs: `/admin/jobs`
- View Applications: `/admin/applications`

Admin session is protected by an HTTP-only cookie set by `/api/admin/login`.

## Candidate Applications

- Public apply form submits to `/api/apply`
- Resumes are uploaded to Supabase Storage bucket `recruitment-resumes`
- Application metadata is saved in `recruitment.job_applications`

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
