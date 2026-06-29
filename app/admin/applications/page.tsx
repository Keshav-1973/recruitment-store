import { redirect } from "next/navigation";
import { isAdminSession } from "@/lib/admin-auth";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { AdminLogoutButton } from "@/components/sections/admin-logout-button";

type ApplicationRow = {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  phone: string;
  linked_in: string | null;
  message: string;
  resume_path: string;
  resume_name: string;
  job_slug: string;
  jobs: { title: string | null }[] | null;
};

export default async function AdminApplicationsPage() {
  const isAuthed = await isAdminSession();

  if (!isAuthed) {
    redirect("/admin/login");
  }

  const supabaseAdmin = getSupabaseAdminClient();

  const { data, error } = await supabaseAdmin
    .schema("recruitment")
    .from("job_applications")
    .select("id, created_at, full_name, email, phone, linked_in, message, resume_path, resume_name, job_slug, jobs(title)")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-red-600">Could not load applications: {error.message}</p>
      </div>
    );
  }

  const applications = (data ?? []) as ApplicationRow[];
  const resumeLinks = new Map<string, string>();

  await Promise.all(
    applications.map(async (application) => {
      const { data: signedData, error: signedError } = await supabaseAdmin.storage
        .from("recruitment-resumes")
        .createSignedUrl(application.resume_path, 60 * 30);

      if (signedError || !signedData?.signedUrl) {
        return;
      }

      resumeLinks.set(application.id, signedData.signedUrl);
    })
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">Admin Portal</p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-4xl font-bold text-[var(--color-ink)]">Job applications</h1>
          <AdminLogoutButton />
        </div>
        <p className="text-slate-600">Review candidate submissions and resume file locations.</p>
      </section>

      <div className="space-y-3">
        {applications.map((application) => (
          <article
            key={application.id}
            className="enterprise-card rounded-2xl border border-[var(--color-border)] bg-white p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink)]">{application.full_name}</h2>
                <p className="text-sm text-slate-600">
                  {application.jobs?.[0]?.title ?? application.job_slug} | {new Date(application.created_at).toLocaleString()}
                </p>
              </div>
            </div>
            <div className="mt-4 grid gap-2 text-sm text-slate-700">
              <p>Email: {application.email}</p>
              <p>Phone: {application.phone}</p>
              {application.linked_in ? <p>LinkedIn: {application.linked_in}</p> : null}
              <p>
                Resume: {resumeLinks.has(application.id) ? (
                  <a
                    href={resumeLinks.get(application.id)}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[var(--color-primary)] underline-offset-4 hover:underline"
                  >
                    View {application.resume_name}
                  </a>
                ) : (
                  <span className="text-slate-500">Link unavailable ({application.resume_path})</span>
                )}
              </p>
              <p>Message: {application.message}</p>
            </div>
          </article>
        ))}
        {applications.length === 0 ? <p className="text-sm text-slate-600">No applications yet.</p> : null}
      </div>
    </div>
  );
}