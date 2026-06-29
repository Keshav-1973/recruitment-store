import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EEO Statement",
  description: "Equal Opportunity Employer statement for Harbor Bridge Staffing.",
};

export default function EeoPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
      <p className="section-kicker">Legal</p>
      <h1 className="text-4xl font-bold text-[var(--color-ink)]">Equal Opportunity Statement</h1>
      <section className="enterprise-card rounded-2xl p-6">
        <p className="text-slate-700">
          Harbor Bridge Staffing is an equal opportunity employer and staffing partner. We consider all qualified applicants without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, disability, veteran status, age, or other protected status under federal, state, or local law.
        </p>
        <p className="mt-4 text-slate-700">
          We are committed to fair hiring practices, accessible recruiting processes, and respectful treatment of every candidate.
        </p>
        <p className="mt-4 text-slate-700">
          If you need a reasonable accommodation during the application process, contact accommodations@harborbridgestaffing.com.
        </p>
      </section>
    </div>
  );
}
