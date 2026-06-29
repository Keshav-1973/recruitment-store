import { redirect } from "next/navigation";
import { isAdminSession } from "@/lib/admin-auth";
import { getAllJobs } from "@/lib/jobs-repository";
import { AdminJobsPanel } from "@/components/sections/admin-jobs-panel";
import { AdminLogoutButton } from "@/components/sections/admin-logout-button";

export default async function AdminJobsPage() {
  const isAuthed = await isAdminSession();

  if (!isAuthed) {
    redirect("/admin/login");
  }

  const jobs = await getAllJobs();

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">Admin Portal</p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-4xl font-bold text-[var(--color-ink)]">Manage jobs</h1>
          <AdminLogoutButton />
        </div>
        <p className="text-slate-600">Post new roles and update what appears on the public jobs board.</p>
      </section>

      <AdminJobsPanel initialJobs={jobs} />
    </div>
  );
}