import { redirect } from "next/navigation";
import { getAdminSessionInfo } from "@/lib/admin-auth";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { AdminLogoutButton } from "@/components/sections/admin-logout-button";
import { AdminUsersPanel } from "@/components/sections/admin-users-panel";

type AdminUserRow = {
  id: string;
  email: string;
  full_name: string | null;
  role: "owner" | "admin";
  is_primary_owner: boolean;
  is_active: boolean;
  created_at: string;
};

export default async function AdminUsersPage() {
  const session = await getAdminSessionInfo();

  if (!session.isAuthenticated) {
    redirect("/admin/login");
  }

  if (!session.isOwner) {
    redirect("/admin");
  }

  const supabaseAdmin = getSupabaseAdminClient();
  const { data, error } = await supabaseAdmin
    .schema("recruitment")
    .from("admin_users")
    .select("id, email, full_name, role, is_primary_owner, is_active, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-red-600">Could not load admin users: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">Admin Portal</p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-4xl font-bold text-[var(--color-ink)]">Admin users</h1>
          <AdminLogoutButton />
        </div>
        <p className="text-slate-600">Owner-only area to manage admin and owner accounts.</p>
      </section>

      <AdminUsersPanel
        initialUsers={(data ?? []) as AdminUserRow[]}
        primaryOwnerEmail={process.env.ADMIN_PORTAL_EMAIL?.trim().toLowerCase() ?? null}
      />
    </div>
  );
}
