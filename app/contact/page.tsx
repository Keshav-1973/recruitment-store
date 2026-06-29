import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/sections/forms/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Harbor Bridge Staffing for hiring support or job search help.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">Contact</p>
        <h1 className="text-4xl font-bold text-[var(--color-ink)]">Contact us</h1>
        <p className="max-w-3xl text-slate-600">Send us a message and we will get back to you within one business day.</p>
      </section>

      <section className="grid gap-8 lg:grid-cols-5">
        <Card className="enterprise-card lg:col-span-3">
          <h2 className="text-2xl font-bold text-[var(--color-ink)]">Send a message</h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </Card>

        <div className="space-y-4 lg:col-span-2">
          <Card className="enterprise-card">
            <h3 className="font-semibold text-[var(--color-ink)]">Office</h3>
            <p className="mt-2 text-sm text-slate-600">125 W Monroe St, Suite 1400, Chicago, IL 60603</p>
          </Card>
          <Card className="enterprise-card">
            <h3 className="font-semibold text-[var(--color-ink)]">Phone and email</h3>
            <p className="mt-2 text-sm text-slate-600">(312) 555-0148</p>
            <p className="text-sm text-slate-600">hello@harborbridgestaffing.com</p>
          </Card>
          <Card className="enterprise-card">
            <h3 className="font-semibold text-[var(--color-ink)]">Business hours</h3>
            <p className="mt-2 text-sm text-slate-600">Monday-Friday: 8:00 AM - 6:00 PM CT</p>
            <p className="text-sm text-slate-600">Saturday: 9:00 AM - 1:00 PM CT</p>
          </Card>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">Map</h2>
        <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white">
          <iframe
            title="Office location map"
            src="https://www.google.com/maps?q=Chicago%20IL&output=embed"
            className="h-[360px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
