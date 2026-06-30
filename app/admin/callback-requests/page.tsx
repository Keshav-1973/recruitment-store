import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminSession } from "@/lib/admin-auth";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { AdminLogoutButton } from "@/components/sections/admin-logout-button";

type CallbackRequestRow = {
  id: string;
  email: string;
  source: string | null;
  created_at: string;
};

export default async function AdminCallbackRequestsPage() {
  const isAuthed = await isAdminSession();

  if (!isAuthed) {
    redirect("/admin/login");
  }

  const supabaseAdmin = getSupabaseAdminClient();

  const { data, error } = await supabaseAdmin
    .schema("recruitment")
    .from("callback_requests")
    .select("id, email, source, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-red-600">Could not load callback requests: {error.message}</p>
      </div>
    );
  }

  const requests = (data ?? []) as CallbackRequestRow[];

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">Admin Portal</p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-4xl font-bold text-[var(--color-ink)]">Callback requests</h1>
          <AdminLogoutButton />
        </div>
        <p className="text-slate-600">Leads submitted from the website callback form.</p>
        <Link href="/admin" className="text-sm font-semibold text-[var(--color-primary)] hover:underline">
          Back to dashboard
        </Link>
      </section>

      <div className="space-y-3">
        {requests.map((request) => (
          <article
            key={request.id}
            className="enterprise-card rounded-2xl border border-[var(--color-border)] bg-white p-6"
          >
            <h2 className="text-lg font-semibold text-[var(--color-ink)]">{request.email}</h2>
            <p className="mt-1 text-sm text-slate-600">
              Source: {request.source ?? "unknown"} | {new Date(request.created_at).toLocaleString()}
            </p>
          </article>
        ))}
        {requests.length === 0 ? <p className="text-sm text-slate-600">No callback requests yet.</p> : null}
      </div>
    </div>
  );
}
