import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn why Harbor Bridge Staffing was started and how our team supports employers and candidates.",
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
        <h1 className="text-4xl font-bold text-[var(--color-ink)]">About Harbor Bridge Staffing</h1>
        <p className="max-w-3xl text-slate-600">
          We started this agency because hiring often feels harder than it should. Employers need people they can trust. Candidates need clear information and quick feedback. So we built a process around both.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Our mission</h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          Help employers hire strong teams and help candidates find work that matches their skills, goals, and pay expectations.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Team</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {teamMembers.map((member) => (
            <Card key={member.id} className="enterprise-card space-y-3">
              <div className="h-36 rounded-xl bg-[var(--color-surface)]" aria-hidden="true" />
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
    </div>
  );
}
