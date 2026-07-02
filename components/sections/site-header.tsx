"use client";

import Link from "next/link";
import { Menu, ChevronDown, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const services = [
  { href: "/employers", label: "Technology Solutions" },
  { href: "/job-seekers", label: "Workforce Solutions" },
  { href: "/jobs", label: "Find Work" },
];

const industries = [
  { href: "/industries", label: "All Industries" },
  { href: "/industries#information-technology", label: "IT" },
  { href: "/industries#healthcare", label: "Healthcare" },
  { href: "/industries#finance-accounting", label: "Finance" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "industries" | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleScroll = () => {
      setOpenDropdown(null);
    };

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#f1dde0] glass-header">
      <div className="bg-[var(--color-navy)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs text-slate-100 sm:px-6 lg:px-8">
          <p>JobSolutions LLC | Fast hiring support for employers and candidates</p>
          <Link href="/contact" className="font-semibold text-white underline-offset-4 hover:underline">
            Talk With Our Team
          </Link>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-[var(--color-ink)]">
          JobSolutions
          <span className="ml-1 text-[var(--color-primary)]">LLC</span>
        </Link>

        <nav ref={navRef} className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          <div className="relative">
            <button
              className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-[var(--color-primary)]"
              onClick={() =>
                setOpenDropdown((prev) => (prev === "services" ? null : "services"))
              }
              aria-expanded={openDropdown === "services"}
              aria-haspopup="menu"
            >
              Solutions <ChevronDown size={16} />
            </button>
            {openDropdown === "services" ? (
              <div className="absolute left-0 top-8 w-48 rounded-xl border border-[var(--color-border)] bg-white p-2 shadow-lg">
                {services.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-[var(--color-surface)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <div className="relative">
            <button
              className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-[var(--color-primary)]"
              onClick={() =>
                setOpenDropdown((prev) => (prev === "industries" ? null : "industries"))
              }
              aria-expanded={openDropdown === "industries"}
              aria-haspopup="menu"
            >
              Industries <ChevronDown size={16} />
            </button>
            {openDropdown === "industries" ? (
              <div className="absolute left-0 top-8 w-52 rounded-xl border border-[var(--color-border)] bg-white p-2 shadow-lg">
                {industries.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-[var(--color-surface)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <Link href="/about" className="text-sm font-semibold text-slate-700 hover:text-[var(--color-primary)]">
            About Us
          </Link>
          <Link href="/jobs" className="text-sm font-semibold text-slate-700 hover:text-[var(--color-primary)]">
            Careers
          </Link>
          <Link href="/contact" className="text-sm font-semibold text-slate-700 hover:text-[var(--color-primary)]">
            Contact
          </Link>
        </nav>

        <div className="hidden md:block">
          <Link href="/contact">
            <Button size="sm" className="rounded-md bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)]">Schedule a Discovery Call</Button>
          </Link>
        </div>

        <button
          className="inline-flex rounded-lg p-2 text-slate-700 md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-[var(--color-border)] bg-white px-4 pb-4 md:hidden",
          menuOpen ? "block" : "hidden"
        )}
      >
        <div className="space-y-2 pt-3">
          {[...services, ...industries, { href: "/about", label: "About Us" }, { href: "/jobs", label: "Careers" }, { href: "/contact", label: "Contact" }].map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[var(--color-surface)]"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setMenuOpen(false)}>
            <Button className="mt-2 w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)]">Request Consultation</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
