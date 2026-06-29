import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { RequestTalentForm } from "@/components/sections/forms/request-talent-form";

export const metadata: Metadata = {
  title: "For Employers",
  description: "Learn how Harbor Bridge Staffing helps employers hire full-time, contract, and temp talent.",
};

export default function EmployersPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">For Employers</p>
        <h1 className="text-4xl font-bold text-[var(--color-ink)]">Staffing support for hiring teams</h1>
        <p className="max-w-3xl text-slate-600">
          We support US employers that need to hire quickly without lowering the bar. You get honest market feedback and steady communication.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="enterprise-card">
          <h2 className="text-xl font-semibold text-[var(--color-ink)]">Permanent staffing</h2>
          <p className="mt-2 text-sm text-slate-600">For full-time hiring where long-term fit is key.</p>
        </Card>
        <Card className="enterprise-card">
          <h2 className="text-xl font-semibold text-[var(--color-ink)]">Contract staffing</h2>
          <p className="mt-2 text-sm text-slate-600">For project-based needs and short timelines.</p>
        </Card>
        <Card className="enterprise-card">
          <h2 className="text-xl font-semibold text-[var(--color-ink)]">Temp-to-hire</h2>
          <p className="mt-2 text-sm text-slate-600">For teams that want to assess fit before a full offer.</p>
        </Card>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Industry specialization</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {[
            "Information Technology",
            "Healthcare",
            "Finance and Accounting",
            "Manufacturing and Logistics",
            "Administrative and HR",
            "Customer Support",
          ].map((industry) => (
            <Card key={industry} className="enterprise-card">
              <p className="font-semibold text-[var(--color-ink)]">{industry}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-2xl font-bold text-[var(--color-ink)]">Why choose us</h2>
          <ul className="space-y-2 text-sm text-slate-700">
            <li>Weekly updates and clear timelines</li>
            <li>Candidate screening based on role criteria</li>
            <li>Compensation and market guidance up front</li>
            <li>Support through offer and onboarding</li>
          </ul>
        </div>
        <Card className="enterprise-card lg:col-span-3">
          <h2 className="text-2xl font-bold text-[var(--color-ink)]">Request Talent</h2>
          <p className="mt-2 text-sm text-slate-600">Share your hiring needs and we will follow up quickly.</p>
          <div className="mt-6">
            <RequestTalentForm />
          </div>
        </Card>
      </section>
    </div>
  );
}
