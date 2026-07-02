import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { RequestTalentForm } from "@/components/sections/forms/request-talent-form";

export const metadata: Metadata = {
  title: "For Employers",
  description: "Learn how JobSolutions LLC supports direct hire, contract staffing, and scalable recruiting delivery.",
};

export default function EmployersPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">For Employers</p>
        <h1 className="text-4xl font-bold text-[var(--color-ink)]">Staffing support for hiring teams</h1>
        <p className="max-w-3xl text-slate-600">
          We support US employers that need to hire quickly without lowering quality. You get structured recruiting execution, market feedback, and transparent weekly communication.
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
          <Card className="enterprise-card">
            <h3 className="font-semibold text-[var(--color-ink)]">Delivery model</h3>
            <p className="mt-2 text-sm text-slate-600">
              Dedicated recruiters, structured scorecards, and role-level reporting so hiring managers can make faster decisions.
            </p>
          </Card>
        </div>
        <Card className="enterprise-card lg:col-span-3">
          <h2 className="text-2xl font-bold text-[var(--color-ink)]">Request Talent</h2>
          <p className="mt-2 text-sm text-slate-600">
            Share your hiring needs and we will follow up quickly with a recruiting plan, market perspective, and expected next steps.
          </p>
          <div className="mt-6">
            <RequestTalentForm />
          </div>
        </Card>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">What a partnership includes</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <Card className="enterprise-card">
            <h3 className="font-semibold text-[var(--color-ink)]">Intake and calibration</h3>
            <p className="mt-2 text-sm text-slate-600">Role alignment on skills, must-haves, interview stages, and compensation range.</p>
          </Card>
          <Card className="enterprise-card">
            <h3 className="font-semibold text-[var(--color-ink)]">Candidate delivery</h3>
            <p className="mt-2 text-sm text-slate-600">Pre-screened candidates with concise notes tied to role-specific requirements.</p>
          </Card>
          <Card className="enterprise-card">
            <h3 className="font-semibold text-[var(--color-ink)]">Process management</h3>
            <p className="mt-2 text-sm text-slate-600">Interview coordination, feedback loops, and offer-stage support through start date.</p>
          </Card>
        </div>
      </section>
    </div>
  );
}
