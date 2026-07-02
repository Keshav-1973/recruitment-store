import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EEO Statement",
  description: "Equal Opportunity Employer statement for JobSolutions LLC.",
};

export default function EeoPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
      <p className="section-kicker">Legal</p>
      <h1 className="text-4xl font-bold text-[var(--color-ink)]">Equal Opportunity Statement</h1>
      <section className="enterprise-card rounded-2xl p-6">
        <p className="text-slate-700">
          JobSolutions LLC is an equal opportunity employer and staffing partner. We consider all qualified applicants without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, disability, veteran status, age, or other protected status under federal, state, or local law.
        </p>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Our Commitment</h2>
        <p className="mt-4 text-slate-700">
          We are committed to fair hiring practices, accessible recruiting processes, and respectful treatment of every candidate.
        </p>
        <p className="mt-4 text-slate-700">
          We evaluate candidates based on skills, qualifications, role requirements, and job-related criteria. We encourage diverse talent pipelines and work with clients to support equitable hiring outcomes.
        </p>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Reasonable Accommodation</h2>
        <p className="mt-4 text-slate-700">
          If you need a reasonable accommodation during the application process, contact accommodations@jobsolutionsllc.com.
        </p>
        <p className="mt-4 text-slate-700">
          We review accommodation requests promptly and collaborate in good faith to provide an accessible and fair application experience.
        </p>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Questions or Concerns</h2>
        <p className="mt-4 text-slate-700">
          If you have concerns related to equal opportunity practices in our recruiting process, contact accommodations@jobsolutionsllc.com so our team can review and respond.
        </p>
      </section>
    </div>
  );
}
