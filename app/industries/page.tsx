import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { industries } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries",
  description: "See the industry verticals Harbor Bridge Staffing supports across the US.",
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function IndustriesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">Industries</p>
        <h1 className="text-4xl font-bold text-[var(--color-ink)]">Industries we support</h1>
        <p className="mt-2 max-w-3xl text-slate-600">
          We recruit across high-volume teams and specialized roles. Each industry has its own hiring rhythm, so we adjust our process to fit.
        </p>
      </section>

      <section className="space-y-4">
        {industries.map((industry) => (
          <Card key={industry.id} id={slugify(industry.name)} className="enterprise-card space-y-4">
            <h2 className="text-2xl font-bold text-[var(--color-ink)]">{industry.name}</h2>
            <p className="text-sm text-slate-600">{industry.summary}</p>
            <div>
              <p className="text-sm font-semibold text-slate-700">Common roles:</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {industry.roles.map((role) => (
                  <span key={role} className="rounded-full bg-[var(--color-surface)] px-3 py-1 text-xs font-medium text-[var(--color-primary)]">
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
