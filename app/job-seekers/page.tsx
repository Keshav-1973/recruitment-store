import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { ResumeSubmissionForm } from "@/components/sections/forms/resume-submission-form";

export const metadata: Metadata = {
  title: "For Job Seekers",
  description: "Submit your resume and learn how our recruiting process works.",
};

export default function JobSeekersPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">For Job Seekers</p>
        <h1 className="text-4xl font-bold text-[var(--color-ink)]">Job search support that feels clear and honest</h1>
        <p className="max-w-3xl text-slate-600">
          We help you find roles that match your skills, pay expectations, and schedule. And we keep you informed through each step.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {[
          "Apply",
          "Recruiter screen",
          "Client interview",
          "Placement",
        ].map((step, index) => (
          <Card key={step} className="enterprise-card">
            <p className="text-xs font-semibold text-slate-500">STEP {index + 1}</p>
            <p className="mt-1 text-lg font-semibold text-[var(--color-ink)]">{step}</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-2xl font-bold text-[var(--color-ink)]">Career resources</h2>
          <Card className="enterprise-card">
            <h3 className="font-semibold text-[var(--color-ink)]">Resume review checklist</h3>
            <p className="mt-2 text-sm text-slate-600">Keep your resume clean, specific, and tailored to the role type.</p>
          </Card>
          <Card className="enterprise-card">
            <h3 className="font-semibold text-[var(--color-ink)]">Interview prep notes</h3>
            <p className="mt-2 text-sm text-slate-600">Prepare short, clear examples from past roles with measurable outcomes.</p>
          </Card>
          <Card className="enterprise-card">
            <h3 className="font-semibold text-[var(--color-ink)]">Offer decision guide</h3>
            <p className="mt-2 text-sm text-slate-600">Compare pay, growth, schedule, and team fit before saying yes.</p>
          </Card>
        </div>
        <Card className="enterprise-card lg:col-span-3">
          <h2 className="text-2xl font-bold text-[var(--color-ink)]">Submit your resume</h2>
          <p className="mt-2 text-sm text-slate-600">Upload your resume and tell us what you are looking for.</p>
          <div className="mt-6">
            <ResumeSubmissionForm />
          </div>
        </Card>
      </section>
    </div>
  );
}
