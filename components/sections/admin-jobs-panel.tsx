"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { EyeOff, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmPopup } from "@/components/ui/confirm-popup";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type AdminJob = {
  id: string;
  job_id: string | null;
  title: string;
  company: string;
  location: string;
  category: string;
  type: string;
  summary: string;
  is_published: boolean;
};

interface AdminJobsPanelProps {
  initialJobs: AdminJob[];
}

function generateRandomJobId() {
  return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

function splitLines(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function AdminJobsPanel({ initialJobs }: AdminJobsPanelProps) {
  const router = useRouter();
  const [jobs, setJobs] = useState(initialJobs);
  const [isSubmitting, setIsSubmitting] = useState(false);

  type PendingAction =
    | { type: "delete"; jobId: string; jobTitle: string }
    | { type: "unpublish"; jobId: string; jobTitle: string }
    | null;

  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [isActionLoading, setIsActionLoading] = useState(false);

  const [form, setForm] = useState({
    jobId: generateRandomJobId(),
    title: "",
    company: "",
    location: "",
    category: "",
    type: "Full-time",
    summary: "",
    description: "",
    responsibilities: "",
    requirements: "",
    benefits: "",
  });

  const createJob = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const response = await fetch("/api/admin/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        responsibilities: splitLines(form.responsibilities),
        requirements: splitLines(form.requirements),
        benefits: splitLines(form.benefits),
      }),
    });

    const payload = await response.json();

    if (!response.ok) {
      toast.error(payload?.message ?? "Could not create job.");
      setIsSubmitting(false);
      return;
    }

    if (payload?.job?.id) {
      setJobs((prev) => [payload.job as AdminJob, ...prev]);
    }

    toast.success("Job created successfully.");
    setForm({
      jobId: generateRandomJobId(),
      title: "",
      company: "",
      location: "",
      category: "",
      type: "Full-time",
      summary: "",
      description: "",
      responsibilities: "",
      requirements: "",
      benefits: "",
    });
    router.refresh();
    setIsSubmitting(false);
  };

  const togglePublish = async (id: string, isPublished: boolean) => {
    const response = await fetch(`/api/admin/jobs/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !isPublished }),
    });

    if (!response.ok) {
      toast.error("Failed to update publish status.");
      return;
    }

    setJobs((prev) =>
      prev.map((item) => (item.id === id ? { ...item, is_published: !isPublished } : item))
    );
    toast.success(isPublished ? "Job unpublished." : "Job published.");
  };

  const deleteJob = async (id: string) => {
    const response = await fetch(`/api/admin/jobs/${id}`, { method: "DELETE" });

    if (!response.ok) {
      toast.error("Failed to delete job.");
      return;
    }

    setJobs((prev) => prev.filter((item) => item.id !== id));
    toast.success("Job deleted.");
  };

  const handleConfirm = async () => {
    if (!pendingAction) return;
    setIsActionLoading(true);
    if (pendingAction.type === "delete") {
      await deleteJob(pendingAction.jobId);
    } else if (pendingAction.type === "unpublish") {
      await togglePublish(pendingAction.jobId, true);
    }
    setIsActionLoading(false);
    setPendingAction(null);
  };

  return (
    <div className="space-y-8">
      <section className="enterprise-card rounded-2xl border border-[var(--color-border)] bg-white p-6">
        <h2 className="text-2xl font-semibold text-[var(--color-ink)]">Create new job</h2>
        <form className="mt-4 grid gap-4" onSubmit={createJob}>
          <div className="grid gap-4 md:grid-cols-2">
            <Input placeholder="Job ID" value={form.jobId} onChange={(event) => setForm((prev) => ({ ...prev, jobId: event.target.value }))} required />
            <Input placeholder="Job title" value={form.title} onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))} required />
            <Input placeholder="Company" value={form.company} onChange={(event) => setForm((prev) => ({ ...prev, company: event.target.value }))} required />
            <Input placeholder="Location" value={form.location} onChange={(event) => setForm((prev) => ({ ...prev, location: event.target.value }))} required />
            <Input placeholder="Category" value={form.category} onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))} required />
          </div>
          <select
            className="h-11 w-full rounded-xl border border-[var(--color-border)] px-3"
            value={form.type}
            onChange={(event) => setForm((prev) => ({ ...prev, type: event.target.value }))}
          >
            <option>Full-time</option>
            <option>Contract</option>
            <option>Temporary</option>
            <option>Temp-to-Hire</option>
          </select>
          <Textarea placeholder="Summary" value={form.summary} onChange={(event) => setForm((prev) => ({ ...prev, summary: event.target.value }))} required />
          <Textarea placeholder="Description" value={form.description} onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))} required />
          <Textarea placeholder="Responsibilities (one per line)" value={form.responsibilities} onChange={(event) => setForm((prev) => ({ ...prev, responsibilities: event.target.value }))} />
          <Textarea placeholder="Requirements (one per line)" value={form.requirements} onChange={(event) => setForm((prev) => ({ ...prev, requirements: event.target.value }))} />
          <Textarea placeholder="Benefits (one per line)" value={form.benefits} onChange={(event) => setForm((prev) => ({ ...prev, benefits: event.target.value }))} />
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Create job"}</Button>
        </form>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold text-[var(--color-ink)]">Existing jobs</h2>
        <div className="grid gap-3">
          {jobs.map((job) => (
            <div key={job.id} className="enterprise-card rounded-2xl border border-[var(--color-border)] bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--color-ink)]">{job.title}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Job ID: {job.job_id ?? "N/A"}</p>
                  <p className="text-sm text-slate-600">{job.company} | {job.location} | {job.type}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      job.is_published
                        ? setPendingAction({ type: "unpublish", jobId: job.id, jobTitle: job.title })
                        : togglePublish(job.id, job.is_published)
                    }
                  >
                    {job.is_published ? "Unpublish" : "Publish"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setPendingAction({ type: "delete", jobId: job.id, jobTitle: job.title })}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))}
          {jobs.length === 0 ? <p className="text-sm text-slate-600">No jobs found.</p> : null}
        </div>
      </section>

      <ConfirmPopup
        open={pendingAction !== null}
        title={
          pendingAction?.type === "delete"
            ? "Delete job?"
            : "Unpublish job?"
        }
        description={
          pendingAction?.type === "delete" ? (
            <>
              <strong>{pendingAction.jobTitle}</strong> will be permanently removed. This cannot be undone.
            </>
          ) : (
            <>
              <strong>{pendingAction?.jobTitle}</strong> will be hidden from the jobs board.
            </>
          )
        }
        icon={
          pendingAction?.type === "delete" ? (
            <Trash2 className="h-5 w-5 text-red-500" />
          ) : (
            <EyeOff className="h-5 w-5 text-red-500" />
          )
        }
        confirmLabel={pendingAction?.type === "delete" ? "Delete" : "Unpublish"}
        loadingLabel={pendingAction?.type === "delete" ? "Deleting..." : "Unpublishing..."}
        onConfirm={handleConfirm}
        onCancel={() => setPendingAction(null)}
        isLoading={isActionLoading}
      />
    </div>
  );
}