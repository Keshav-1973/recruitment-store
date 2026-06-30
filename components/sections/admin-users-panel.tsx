"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type AdminUser = {
  id: string;
  email: string;
  full_name: string | null;
  role: "owner" | "admin";
  is_primary_owner: boolean;
  is_active: boolean;
  created_at: string;
};

interface AdminUsersPanelProps {
  initialUsers: AdminUser[];
  primaryOwnerEmail: string | null;
}

const createdAtFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

function formatCreatedAt(value: string) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }
  return `${createdAtFormatter.format(parsed)} UTC`;
}

export function AdminUsersPanel({ initialUsers, primaryOwnerEmail }: AdminUsersPanelProps) {
  const [users, setUsers] = useState(initialUsers);
  const [isCreating, setIsCreating] = useState(false);
  const [createForm, setCreateForm] = useState({
    email: "",
    fullName: "",
    password: "",
    role: "admin" as "owner" | "admin",
  });
  const [resetPasswords, setResetPasswords] = useState<Record<string, string>>({});
  const [showResetPasswords, setShowResetPasswords] = useState<Record<string, boolean>>({});
  const [showCreatePassword, setShowCreatePassword] = useState(false);
  const [roleDrafts, setRoleDrafts] = useState<Record<string, "owner" | "admin">>({});
  const [isUpdatingUser, setIsUpdatingUser] = useState<string | null>(null);

  const sortedUsers = useMemo(
    () => [...users].sort((a, b) => Number(new Date(b.created_at)) - Number(new Date(a.created_at))),
    [users]
  );

  const createUser = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsCreating(true);

    const response = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(createForm),
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      toast.error(payload?.message ?? "Could not create admin user.");
      setIsCreating(false);
      return;
    }

    if (payload?.user) {
      setUsers((prev) => [payload.user as AdminUser, ...prev]);
    }

    toast.success("Admin user created.");
    setCreateForm({ email: "", fullName: "", password: "", role: "admin" });
    setIsCreating(false);
  };

  const toggleActive = async (user: AdminUser) => {
    setIsUpdatingUser(user.id);

    const response = await fetch(`/api/admin/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !user.is_active }),
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      toast.error(payload?.message ?? "Could not update admin user.");
      setIsUpdatingUser(null);
      return;
    }

    if (payload?.user) {
      setUsers((prev) => prev.map((item) => (item.id === user.id ? (payload.user as AdminUser) : item)));
    }

    toast.success(user.is_active ? "Admin deactivated." : "Admin activated.");
    setIsUpdatingUser(null);
  };

  const resetPassword = async (userId: string) => {
    const password = (resetPasswords[userId] ?? "").trim();

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }

    setIsUpdatingUser(userId);

    const response = await fetch(`/api/admin/users/${userId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      toast.error(payload?.message ?? "Could not reset password.");
      setIsUpdatingUser(null);
      return;
    }

    setResetPasswords((prev) => ({ ...prev, [userId]: "" }));
    toast.success("Password updated.");
    setIsUpdatingUser(null);
  };

  const deleteUser = async (userId: string) => {
    setIsUpdatingUser(userId);

    const response = await fetch(`/api/admin/users/${userId}`, { method: "DELETE" });
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      toast.error(payload?.message ?? "Could not delete admin user.");
      setIsUpdatingUser(null);
      return;
    }

    setUsers((prev) => prev.filter((item) => item.id !== userId));
    toast.success("Admin user removed.");
    setIsUpdatingUser(null);
  };

  const updateRole = async (user: AdminUser) => {
    const draftRole = roleDrafts[user.id] ?? user.role;

    if (draftRole === user.role) {
      return;
    }

    setIsUpdatingUser(user.id);

    const response = await fetch(`/api/admin/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: draftRole }),
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      toast.error(payload?.message ?? "Could not update role.");
      setIsUpdatingUser(null);
      return;
    }

    if (payload?.user) {
      setUsers((prev) => prev.map((item) => (item.id === user.id ? (payload.user as AdminUser) : item)));
    }

    toast.success("Role updated.");
    setIsUpdatingUser(null);
  };

  return (
    <div className="space-y-8">
      <section className="enterprise-card rounded-2xl border border-[var(--color-border)] bg-white p-6">
        <h2 className="text-2xl font-semibold text-[var(--color-ink)]">Add admin</h2>
        <form className="mt-4 grid gap-4 md:grid-cols-4" onSubmit={createUser} autoComplete="off">
          <Input
            name="adminEmail"
            type="email"
            autoComplete="email"
            placeholder="admin@company.com"
            value={createForm.email}
            onChange={(event) => setCreateForm((prev) => ({ ...prev, email: event.target.value }))}
            required
          />
          <Input
            name="adminFullName"
            type="text"
            autoComplete="name"
            placeholder="Full name (optional)"
            value={createForm.fullName}
            onChange={(event) => setCreateForm((prev) => ({ ...prev, fullName: event.target.value }))}
          />
          <div className="relative">
            <Input
              name="adminPassword"
              type={showCreatePassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Password (min 8 chars)"
              value={createForm.password}
              onChange={(event) => setCreateForm((prev) => ({ ...prev, password: event.target.value }))}
              className="pr-11"
              required
            />
            <button
              type="button"
              onClick={() => setShowCreatePassword((prev) => !prev)}
              className="absolute right-3 top-3 text-slate-500 hover:text-slate-700"
              aria-label={showCreatePassword ? "Hide password" : "Show password"}
            >
              {showCreatePassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <select
            className="h-11 w-full rounded-xl border border-[var(--color-border)] px-3"
            value={createForm.role}
            onChange={(event) =>
              setCreateForm((prev) => ({ ...prev, role: event.target.value === "owner" ? "owner" : "admin" }))
            }
          >
            <option value="admin">Admin</option>
            <option value="owner">Owner</option>
          </select>
          <div className="md:col-span-4">
            <Button type="submit" disabled={isCreating}>
              {isCreating ? "Creating..." : "Create admin"}
            </Button>
          </div>
        </form>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold text-[var(--color-ink)]">Existing admins</h2>
        <div className="grid gap-3">
          {sortedUsers.map((user) => {
            const isConfiguredPrimaryOwner =
              Boolean(primaryOwnerEmail) && user.email.trim().toLowerCase() === primaryOwnerEmail;
            const isProtectedPrimaryOwner = user.is_primary_owner || isConfiguredPrimaryOwner;

            return (
              <article
                key={user.id}
                className="enterprise-card rounded-2xl border border-[var(--color-border)] bg-white p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--color-ink)]">{user.email}</h3>
                    <p className="text-sm text-slate-600">
                      {user.full_name || "No name"} | {user.role === "owner" ? "Owner" : "Admin"}
                      {isProtectedPrimaryOwner ? " (Primary)" : ""} | {user.is_active ? "Active" : "Inactive"}
                    </p>
                    <p className="text-xs text-slate-500">Created {formatCreatedAt(user.created_at)}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => toggleActive(user)}
                      disabled={isUpdatingUser === user.id || isProtectedPrimaryOwner}
                    >
                      {user.is_active ? "Deactivate" : "Activate"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => deleteUser(user.id)}
                      disabled={isUpdatingUser === user.id}
                    >
                      Delete
                    </Button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <select
                    className="h-11 rounded-xl border border-[var(--color-border)] px-3"
                    value={roleDrafts[user.id] ?? user.role}
                    onChange={(event) =>
                      setRoleDrafts((prev) => ({
                        ...prev,
                        [user.id]: event.target.value === "owner" ? "owner" : "admin",
                      }))
                    }
                  >
                    <option value="admin">Admin</option>
                    <option value="owner">Owner</option>
                  </select>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateRole(user)}
                    disabled={isUpdatingUser === user.id}
                  >
                    Update Role
                  </Button>

                  <div className="relative">
                    <Input
                      type={showResetPasswords[user.id] ? "text" : "password"}
                      placeholder="New password"
                      value={resetPasswords[user.id] ?? ""}
                      onChange={(event) =>
                        setResetPasswords((prev) => ({ ...prev, [user.id]: event.target.value }))
                      }
                      className="max-w-sm pr-11"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowResetPasswords((prev) => ({
                          ...prev,
                          [user.id]: !prev[user.id],
                        }))
                      }
                      className="absolute right-3 top-3 text-slate-500 hover:text-slate-700"
                      aria-label={showResetPasswords[user.id] ? "Hide password" : "Show password"}
                    >
                      {showResetPasswords[user.id] ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <Button size="sm" onClick={() => resetPassword(user.id)} disabled={isUpdatingUser === user.id}>
                    Reset Password
                  </Button>
                </div>
              </article>
            );
          })}
          {sortedUsers.length === 0 ? <p className="text-sm text-slate-600">No admin users yet.</p> : null}
        </div>
      </section>
    </div>
  );
}
