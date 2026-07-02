import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read the JobSolutions LLC privacy policy.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
      <p className="section-kicker">Legal</p>
      <h1 className="text-4xl font-bold text-[var(--color-ink)]">Privacy Policy</h1>
      <p className="text-sm text-slate-600">Effective date: June 25, 2026</p>
      <section className="enterprise-card rounded-2xl p-6">
        <p className="text-slate-700">
          JobSolutions LLC ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains what information we collect, how we use it, how we share it, and what options are available to you when you use jobsolutionsllc.com.
        </p>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Information We Collect</h2>
        <div className="mt-4 space-y-4 text-slate-700">
          <p>
            We collect information you provide directly, such as your name, email address, phone number, resume details, employment history, work preferences, and messages submitted through forms.
          </p>
          <p>
            For employer inquiries, we may collect company name, hiring requirements, role descriptions, location preferences, compensation ranges, and timeline details.
          </p>
          <p>
            We may also collect basic technical data, including browser type, pages visited, and approximate location derived from IP address, to improve site performance and user experience.
          </p>
        </div>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">How We Use Information</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li>To evaluate candidates and match them with relevant opportunities.</li>
          <li>To communicate with candidates and employers about recruiting services.</li>
          <li>To schedule interviews and coordinate hiring workflows.</li>
          <li>To maintain service quality, reporting, and operational records.</li>
          <li>To comply with legal obligations and enforce our terms.</li>
        </ul>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">How We Share Information</h2>
        <div className="mt-4 space-y-4 text-slate-700">
          <p>
            We do not sell personal information. We may share relevant profile or application information with prospective employers and clients strictly for recruiting and hiring purposes.
          </p>
          <p>
            We may share data with trusted service providers that support our operations, such as hosting, email, analytics, and application management providers, under appropriate confidentiality and data protection obligations.
          </p>
          <p>
            We may disclose information if required by law, regulation, legal process, or to protect rights, safety, and security.
          </p>
        </div>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Data Retention</h2>
        <p className="mt-4 text-slate-700">
          We retain information for as long as needed to provide recruiting services, fulfill legal requirements, resolve disputes, and maintain business records. Retention periods may vary depending on the type of information and applicable legal obligations.
        </p>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Your Choices and Rights</h2>
        <div className="mt-4 space-y-4 text-slate-700">
          <p>
            Subject to applicable law, you may request to access, correct, update, or delete personal information we hold about you. You may also request that we limit certain processing activities.
          </p>
          <p>
            To submit a privacy request, contact us at privacy@jobsolutionsllc.com. We may need to verify your identity before processing certain requests.
          </p>
        </div>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Cookies and Tracking</h2>
        <p className="mt-4 text-slate-700">
          We use essential cookies and similar technologies to keep the website functional and understand aggregate traffic patterns. You can manage browser cookie settings at any time; however, disabling certain cookies may affect site functionality.
        </p>
      </section>

      <section className="enterprise-card rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Contact</h2>
        <p className="mt-4 text-slate-700">
          If you have questions about this Privacy Policy or data practices, contact privacy@jobsolutionsllc.com.
        </p>
      </section>
    </div>
  );
}
