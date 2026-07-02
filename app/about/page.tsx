import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn how JobSolutions LLC delivers people-first recruiting for employers and job seekers across the US.",
};

const values = [
  { title: "Clear communication", text: "We share updates on time and keep expectations realistic." },
  { title: "Respect for people", text: "Candidates and clients both deserve honest feedback." },
  { title: "Consistent follow-through", text: "We stay involved through onboarding, not just the offer." },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">About Us</p>
        <h1 className="text-4xl font-bold text-[var(--color-ink)]">About JobSolutions LLC</h1>
        <p className="max-w-3xl text-slate-600">
          JobSolutions LLC was built to make hiring simpler, faster, and more transparent. We support employers that need qualified talent without long delays, and we support job seekers who want honest communication at every stage.
        </p>
        <p className="max-w-3xl text-slate-600">
          Our team focuses on practical recruiting execution: clear role scoping, consistent screening, fast interview coordination, and follow-through from first conversation to onboarding.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Our mission</h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          Help employers build strong teams and help candidates find opportunities that match their skills, goals, compensation expectations, and long-term growth plans.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">How we work</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {[
            {
              title: "Discover",
              text: "We align on role goals, must-have skills, timeline, and interview process.",
            },
            {
              title: "Source",
              text: "We run targeted sourcing and screening with role-specific scorecards.",
            },
            {
              title: "Interview",
              text: "We coordinate interviews, feedback loops, and candidate communication.",
            },
            {
              title: "Deliver",
              text: "We support offer acceptance, onboarding, and early-start follow-through.",
            },
          ].map((step) => (
            <Card key={step.title} className="enterprise-card">
              <h3 className="text-lg font-semibold text-[var(--color-ink)]">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{step.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Team</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {teamMembers.map((member) => (
            <Card key={member.id} className="enterprise-card space-y-3">
              {/* <div className="h-36 rounded-xl bg-[var(--color-surface)]" aria-hidden="true" /> */}
              <h3 className="text-lg font-semibold text-[var(--color-ink)]">{member.name}</h3>
              <p className="text-sm font-medium text-slate-700">{member.title}</p>
              <p className="text-sm text-slate-600">{member.bio}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Core values</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {values.map((value) => (
            <Card key={value.title} className="enterprise-card">
              <h3 className="text-lg font-semibold text-[var(--color-ink)]">{value.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{value.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Certifications and affiliations</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Card className="enterprise-card">
            <p className="font-semibold text-[var(--color-ink)]">American Staffing Association (ASA)</p>
            <p className="mt-2 text-sm text-slate-600">Member agency focused on ethical staffing standards.</p>
          </Card>
          <Card className="enterprise-card">
            <p className="font-semibold text-[var(--color-ink)]">NAPS</p>
            <p className="mt-2 text-sm text-slate-600">National Association of Personnel Services affiliate.</p>
          </Card>
        </div>
      </section>

      <section className="rounded-2xl bg-[var(--color-navy)] px-8 py-10 text-white">
        <h2 className="text-2xl font-bold">A partner built for long-term hiring success</h2>
        <p className="mt-3 max-w-3xl text-slate-200">
          Whether you are hiring one critical role or scaling multiple teams, JobSolutions LLC brings structured recruiting execution, transparent updates, and a strong candidate experience.
        </p>
      </section>
    </div>
  );
}
