import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Read the Harbor Bridge Staffing terms of service.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
      <p className="section-kicker">Legal</p>
      <h1 className="text-4xl font-bold text-[var(--color-ink)]">Terms of Service</h1>
      <p className="text-sm text-slate-600">Effective date: June 25, 2026</p>
      <section className="enterprise-card rounded-2xl p-6">
        <p className="text-slate-700">
          By using this website, you agree to submit accurate information in forms and to use the site for lawful purposes only.
        </p>
        <p className="mt-4 text-slate-700">
          Job details and hiring timelines can change. Harbor Bridge Staffing does not guarantee placement or offer outcomes.
        </p>
        <p className="mt-4 text-slate-700">
          For questions, contact legal@harborbridgestaffing.com.
        </p>
      </section>
    </div>
  );
}
