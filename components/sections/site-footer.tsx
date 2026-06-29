import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-[var(--color-border)] bg-white text-slate-700">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[var(--color-ink)]">Harbor Bridge Systems</h3>
          <p className="text-sm text-slate-600">
            Technology solutions and workforce services for enterprise and mid-market teams.
          </p>
          <p className="text-sm text-slate-600">(312) 555-0148 | hello@harborbridgestaffing.com</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-ink)]">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><Link href="/jobs" className="hover:text-[var(--color-primary)]">Find Work</Link></li>
            <li><Link href="/employers" className="hover:text-[var(--color-primary)]">Technology Solutions</Link></li>
            <li><Link href="/job-seekers" className="hover:text-[var(--color-primary)]">Workforce Solutions</Link></li>
            <li><Link href="/about" className="hover:text-[var(--color-primary)]">About Us</Link></li>
            <li><Link   href="/admin/login" className="hover:text-[var(--color-primary)]">Admin  Login</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-ink)]">Capabilities</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><Link href="/industries#information-technology" className="hover:text-[var(--color-primary)]">Cloud and Data</Link></li>
            <li><Link href="/industries#healthcare" className="hover:text-[var(--color-primary)]">AI and Automation</Link></li>
            <li><Link href="/industries#finance-accounting" className="hover:text-[var(--color-primary)]">Cybersecurity</Link></li>
            <li><Link href="/industries#manufacturing-supply-chain" className="hover:text-[var(--color-primary)]">SOW Delivery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-ink)]">Talk To Us</h4>
          <p className="mt-3 text-sm text-slate-600">Get in touch for project delivery or immediate hiring support.</p>
          <form className="mt-3 space-y-2" action="#" method="post">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <Input id="newsletter-email" type="email" placeholder="Email address" required />
            <Button size="sm" className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)]">Request Call Back</Button>
          </form>
        </div>
      </div>

      <div className="border-t border-[var(--color-border)] bg-[#faf6f7]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-slate-600 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} Harbor Bridge Staffing. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy-policy" className="hover:text-[var(--color-primary)]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[var(--color-primary)]">Terms of Service</Link>
            <Link href="/eeo" className="hover:text-[var(--color-primary)]">EEO Statement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
