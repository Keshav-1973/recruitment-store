import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Read the JobSolutions LLC terms of service.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
      <p className="section-kicker">Legal</p>
      <h1 className="text-4xl font-bold text-[var(--color-ink)]">Terms of Service</h1>
      <p className="text-sm text-slate-600">Effective date: June 25, 2026</p>
      <section className="enterprise-card rounded-2xl p-6">
        <p className="text-slate-700">
          These Terms of Service ("Terms") govern your access to and use of jobsolutionsllc.com and related services offered by JobSolutions LLC ("Company," "we," "our," or "us"). By using this website, you agree to these Terms.
        </p>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Use of the Website</h2>
        <div className="mt-4 space-y-4 text-slate-700">
          <p>
            You agree to provide accurate, current information in all forms and communications and to use the website only for lawful business and recruiting-related purposes.
          </p>
          <p>
            You may not use this website to submit false identities, upload harmful content, interfere with site operations, or attempt unauthorized access to systems or data.
          </p>
        </div>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Recruiting Services Disclaimer</h2>
        <p className="mt-4 text-slate-700">
          Job details and hiring timelines can change. JobSolutions LLC does not guarantee placement or offer outcomes.
        </p>
        <p className="mt-4 text-slate-700">
          Employer hiring decisions are made solely by the employer. Candidate selection, compensation, start dates, and role requirements remain subject to employer review and market conditions.
        </p>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Intellectual Property</h2>
        <p className="mt-4 text-slate-700">
          All content on this website, including text, graphics, logos, layout, and related materials, is owned by or licensed to JobSolutions LLC and protected by applicable intellectual property laws. You may not copy, reproduce, or distribute website content without prior written permission, except for personal, non-commercial use.
        </p>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Third-Party Links</h2>
        <p className="mt-4 text-slate-700">
          This website may contain links to third-party sites or services. We are not responsible for the content, policies, or practices of those third parties. Access to third-party resources is at your own discretion.
        </p>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Limitation of Liability</h2>
        <p className="mt-4 text-slate-700">
          To the maximum extent permitted by law, JobSolutions LLC is not liable for indirect, incidental, special, consequential, or punitive damages arising from your use of this website or recruiting services, including lost opportunities, profits, or data.
        </p>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Indemnification</h2>
        <p className="mt-4 text-slate-700">
          You agree to indemnify and hold harmless JobSolutions LLC from claims, damages, liabilities, and expenses resulting from your misuse of the website, violation of these Terms, or infringement of third-party rights.
        </p>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Changes to These Terms</h2>
        <p className="mt-4 text-slate-700">
          We may update these Terms periodically. Updated versions will be posted on this page with a revised effective date. Continued use of the site after updates means you accept the revised Terms.
        </p>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Contact</h2>
        <p className="mt-4 text-slate-700">
          For questions, contact legal@jobsolutionsllc.com.
        </p>
      </section>
    </div>
  );
}
