import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read the Harbor Bridge Staffing privacy policy.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
      <p className="section-kicker">Legal</p>
      <h1 className="text-4xl font-bold text-[var(--color-ink)]">Privacy Policy</h1>
      <p className="text-sm text-slate-600">Effective date: June 25, 2026</p>
      <section className="enterprise-card rounded-2xl p-6">
        <p className="text-slate-700">
          We collect contact details, resume information, and hiring needs that you submit through our forms. We use this information to match candidates with roles and to communicate about staffing services.
        </p>
        <p className="mt-4 text-slate-700">
          We do not sell personal information. We may share relevant data with clients when needed for hiring decisions.
        </p>
        <p className="mt-4 text-slate-700">
          You can request access, updates, or deletion of your information by contacting privacy@harborbridgestaffing.com.
        </p>
      </section>
    </div>
  );
}
