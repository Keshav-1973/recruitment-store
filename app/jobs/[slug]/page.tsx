import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { ApplyPanel } from "@/components/sections/apply-panel";
import { getPublishedJobs, getJobBySlug } from "@/lib/jobs-repository";

interface JobDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: JobDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    return { title: "Job not found" };
  }

  return {
    title: `${job.title} - ${job.location}`,
    description: job.summary,
    openGraph: {
      title: `${job.title} | Harbor Bridge Staffing`,
      description: job.summary,
    },
  };
}

export function generateStaticParams() {
  return [];
}

export const dynamic = "force-dynamic";

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const publishedJobs = await getPublishedJobs();
  const relatedJobs = publishedJobs
    .filter((item) => item.category === job.category && item.id !== job.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">Job Details</p>
        <div className="flex flex-wrap items-center gap-3">
          <Badge text={job.type} />
          <p className="text-sm text-slate-500">Posted {formatDate(job.postedDate)}</p>
        </div>
        <h1 className="text-4xl font-bold text-[var(--color-ink)]">{job.title}</h1>
        <p className="text-slate-700">{job.company} | {job.location} | {job.category}</p>
        <p className="max-w-3xl text-slate-600">{job.description}</p>
      </section>

      <section className="grid gap-8 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <Card className="enterprise-card">
            <h2 className="text-2xl font-bold text-[var(--color-ink)]">Responsibilities</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>

          <Card className="enterprise-card">
            <h2 className="text-2xl font-bold text-[var(--color-ink)]">Requirements</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
              {job.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>

          <Card className="enterprise-card">
            <h2 className="text-2xl font-bold text-[var(--color-ink)]">Benefits</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
              {job.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <ApplyPanel jobSlug={job.slug} jobTitle={job.title} />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Related jobs</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {relatedJobs.map((item) => (
            <Card key={item.id} className="enterprise-card space-y-2">
              <h3 className="text-lg font-semibold text-[var(--color-ink)]">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.location}</p>
              <Link href={`/jobs/${item.slug}`}>
                <Button size="sm">View role</Button>
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
