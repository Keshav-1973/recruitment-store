import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminSession } from "@/lib/admin-auth";
import { AdminLogoutButton } from "@/components/sections/admin-logout-button";

export default async function AdminHomePage() {
  const isAuthed = await isAdminSession();

  if (!isAuthed) {
    redirect("/admin/login");
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">Admin Portal</p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-4xl font-bold text-[var(--color-ink)]">Recruitment dashboard</h1>
          <AdminLogoutButton />
        </div>
        <p className="text-slate-600">Manage jobs and review applicant submissions from one place.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Link
          href="/admin/jobs"
          className="enterprise-card rounded-2xl border border-[var(--color-border)] bg-white p-6"
        >
          <h2 className="text-xl font-semibold text-[var(--color-ink)]">Manage jobs</h2>
          <p className="mt-2 text-sm text-slate-600">Create, publish, and update open roles.</p>
        </Link>
        <Link
          href="/admin/applications"
          className="enterprise-card rounded-2xl border border-[var(--color-border)] bg-white p-6"
        >
          <h2 className="text-xl font-semibold text-[var(--color-ink)]">View applications</h2>
          <p className="mt-2 text-sm text-slate-600">Review candidate data and resume links.</p>
        </Link>
      </section>
    </div>
  );
}