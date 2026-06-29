import type { Metadata } from "next";
import { JobsBoard } from "@/components/sections/jobs-board";
import { getPublishedJobs } from "@/lib/jobs-repository";

export const metadata: Metadata = {
  title: "Job Listings",
  description: "Browse open roles by location, category, and employment type.",
};

export const dynamic = "force-dynamic";

export default async function JobsPage() {
  const jobs = await getPublishedJobs();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">Job Board</p>
        <h1 className="text-4xl font-bold text-[var(--color-ink)]">Open jobs</h1>
        <p className="text-slate-600">Search roles by location, category, or job type.</p>
      </section>
      <div className="mt-8">
        <JobsBoard jobs={jobs} />
      </div>
    </div>
  );
}
