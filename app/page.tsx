import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Cloud,
  Bot,
  Shield,
  ClipboardCheck,
  ShieldCheck,
  Award,
  SearchCheck,
  Clock3,
} from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { industries } from "@/data/industries";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { getPublishedJobs } from "@/lib/jobs-repository";

export const metadata: Metadata = {
  title: "Technology Solutions and IT Staffing Services",
  description:
    "Technology consulting, cybersecurity, cloud modernization, and workforce solutions with faster delivery cycles.",
  openGraph: {
    title: "Harbor Bridge Systems",
    description: "Technology and staffing solutions for enterprise teams.",
  },
};

const stats = [
  { label: "Programs delivered", value: "620+" },
  { label: "Years in operation", value: "16" },
  { label: "Client retention", value: "95%" },
  { label: "States supported", value: "34" },
];

const services = [
  {
    title: "Cloud and Data Modernization",
    text: "Migration architecture and optimization for long-term resilience.",
    icon: Cloud,
  },
  {
    title: "AI and Intelligent Automation",
    text: "Applied AI that removes repetitive work and accelerates delivery.",
    icon: Bot,
  },
  {
    title: "Cybersecurity Solutions",
    text: "Security architecture and compliance support for enterprise teams.",
    icon: Shield,
  },
  {
    title: "SOW Project Delivery",
    text: "Outcome-based engagements with clear scope, timelines, and owners.",
    icon: ClipboardCheck,
  },
];

const solutionLines = [
  {
    title: "Enterprise Staffing Solutions",
    description:
      "Recruitment delivery for business-critical hiring. Permanent, contract, and temp-to-hire support with measurable weekly progress.",
    points: ["Permanent Staffing", "Contract Staffing", "Executive Search", "Temp-to-Hire"],
    href: "/employers",
    cta: "Explore Solutions",
  },
  {
    title: "Workforce Solutions",
    description:
      "Talent support across technology, healthcare, finance, and operations teams. Pre-vetted candidates and clear communication from screening to start date.",
    points: ["Contract", "Direct Hire", "MSP Support", "Compliance-ready"],
    href: "/job-seekers",
    cta: "Learn More",
  },
];

const awards = [
  "Fastest-Growing Consulting Partners",
  "Diversity and Supplier Inclusion Recognition",
  "Regional Top Workplace Award",
  "Client Delivery Excellence",
];

const certifications = [
  { name: "ISO 27001", label: "Information Security" },
  { name: "ISO 14001", label: "Environmental" },
  { name: "ISO 9001", label: "Quality" },
  { name: "SOC 2 Type II", label: "Controls & Audit" },
];

export default async function HomePage() {
  const jobs = await getPublishedJobs();
  const featuredJobs = jobs.slice(0, 4);

  return (
    <div>
      <section className="hero-mesh relative overflow-hidden border-b border-[var(--color-border)]">
        <div className="absolute -right-24 top-8 hidden h-72 w-72 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(240,0,1,0.32),rgba(240,0,1,0.05)_65%,transparent)] lg:block" aria-hidden="true" />
        <div className="absolute left-0 top-0 hidden h-full w-full soft-grid opacity-50 lg:block" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div className="space-y-5">
            <p className="section-kicker">Technology Solutions and Workforce Services</p>
            <h1 className="text-4xl font-extrabold leading-tight text-[var(--color-ink)] sm:text-5xl">
              Enterprise-grade technology delivery.
              <span className="block text-[var(--color-primary)]">Without enterprise overhead.</span>
            </h1>
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-[var(--color-primary)] sm:text-sm">
              {["Cloud and Data", "AI and Automation", "Cybersecurity", "SOW Delivery", "Workforce Solutions"].map((item) => (
                <span key={item} className="rounded-full border border-[#f4bcc0] bg-white px-3 py-1">
                  {item}
                </span>
              ))}
            </div>
            <p className="max-w-xl text-lg text-slate-700">
              The same architectural depth and delivery rigor as larger integrators, but with shorter decision loops and faster execution.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact">
                <Button size="lg" className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)]">
                  Schedule a Discovery Call
                </Button>
              </Link>
              <Link href="#services">
                <Button size="lg" variant="outline" className="border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-surface)]">
                  Explore Our Services
                </Button>
              </Link>
            </div>
          </div>
          <Card className="enterprise-card relative overflow-hidden p-8">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(240,0,1,0.22),transparent_70%)]" aria-hidden="true" />
            <p className="section-kicker">Why Harbor Bridge Systems</p>
            <h2 className="text-2xl font-bold text-[var(--color-ink)]">Engineering-led. Mission-critical. Delivered.</h2>
            <p className="mt-3 text-sm text-slate-700">
              Four practice areas built for programs that define your organization&apos;s next five years.
            </p>
          </Card>
        </div>
      </section>

      <section className="border-y border-[var(--color-border)] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-extrabold text-[var(--color-ink)]">{stat.value}</p>
              <p className="text-sm text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="section-kicker">Why Harbor Bridge Systems</p>
        <h2 className="text-3xl font-bold text-[var(--color-ink)]">Engineering-led. Mission-critical. Delivered.</h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          Four practice areas built to support programs that cannot afford hiring delay.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.title} className="space-y-3">
                <div className="inline-flex rounded-xl bg-[var(--color-surface)] p-3 text-[var(--color-primary)]">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-ink)]">{service.title}</h3>
                <p className="text-sm text-slate-600">{service.text}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-kicker">Deeper Talent. Faster Delivery.</p>
          <h2 className="text-3xl font-bold text-[var(--color-ink)]">One partner. Two solution lines.</h2>
          <p className="mt-2 max-w-3xl text-slate-600">
            Choose the model that fits your hiring program. We support project-based and ongoing talent needs.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {solutionLines.map((line) => (
              <Card key={line.title} className="enterprise-card space-y-4">
                <h3 className="text-2xl font-bold text-[var(--color-ink)]">{line.title}</h3>
                <p className="text-sm text-slate-600">{line.description}</p>
                <div className="flex flex-wrap gap-2">
                  {line.points.map((point) => (
                    <span key={point} className="rounded-md bg-[var(--color-surface)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                      {point}
                    </span>
                  ))}
                </div>
                <Link href={line.href} className="inline-flex items-center text-sm font-semibold text-[var(--color-primary)]">
                  {line.cta} <ArrowRight className="ml-1" size={16} />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="section-kicker">Awards & Recognitions</p>
        <h2 className="text-3xl font-bold text-[var(--color-ink)]">Recognized for growth and delivery quality</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((award) => (
            <div key={award} className="rounded-lg border border-[var(--color-border)] bg-white p-5 text-sm font-semibold text-[var(--color-ink)] shadow-[0_10px_22px_rgba(158,26,32,0.11)]">
              {award}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f8fbff] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-kicker">Trusted Certifications & Standards</p>
          <h2 className="text-3xl font-bold text-[var(--color-ink)]">Built on credentials that matter to procurement</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((cert) => (
              <Card key={cert.name} className="space-y-2 text-center">
                <p className="text-2xl font-extrabold text-[var(--color-primary)]">{cert.name}</p>
                <p className="text-sm text-slate-600">{cert.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="section-kicker">In a Nutshell</p>
        <h2 className="text-3xl font-bold text-[var(--color-ink)]">Here is Harbor Bridge in one view</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <Card className="space-y-4">
            <h3 className="text-xl font-bold text-[var(--color-ink)]">What makes this model work</h3>
            <div className="space-y-3 text-sm text-slate-700">
              <p className="flex items-start gap-2"><ShieldCheck size={18} className="mt-0.5 text-[var(--color-primary)]" /> Compliance-aware hiring workflows</p>
              <p className="flex items-start gap-2"><SearchCheck size={18} className="mt-0.5 text-[var(--color-primary)]" /> Structured candidate screening and scorecards</p>
              <p className="flex items-start gap-2"><Clock3 size={18} className="mt-0.5 text-[var(--color-primary)]" /> Faster interview cycles and clear next steps</p>
              <p className="flex items-start gap-2"><Award size={18} className="mt-0.5 text-[var(--color-primary)]" /> Dedicated recruiter accountability per requisition</p>
            </div>
          </Card>
          <Card>
            <h3 className="text-xl font-bold text-[var(--color-ink)]">Industries covered</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {industries.map((industry) => (
                <div key={industry.id} className="rounded-md border border-[var(--color-border)] bg-white p-3">
                  <p className="text-sm font-semibold text-[var(--color-ink)]">{industry.name}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <p className="section-kicker">Client Feedback</p>
        <h2 className="text-3xl font-bold text-[var(--color-ink)]">What clients and candidates say</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.id} className="space-y-4">
              <p className="text-sm text-slate-700">&ldquo;{item.quote}&rdquo;</p>
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                {item.name}, {item.title}
              </p>
              <p className="text-xs text-slate-500">{item.company}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <p className="section-kicker">Job Board</p>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-[var(--color-ink)]">Featured jobs</h2>
          <Link href="/jobs" className="inline-flex items-center text-sm font-semibold text-[var(--color-primary)]">
            View all jobs <ArrowRight className="ml-1" size={16} />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {featuredJobs.map((job) => (
            <Card key={job.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[var(--color-primary)]">{job.title}</h3>
                <Badge text={job.type} />
              </div>
              <p className="text-sm text-slate-600">
                {job.company} | {job.location} | {formatDate(job.postedDate)}
              </p>
              <p className="text-sm text-slate-700">{job.summary}</p>
              <Link href={`/jobs/${job.slug}`}>
                <Button size="sm">View Details</Button>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-[var(--color-navy)] px-6 py-10 text-white sm:px-10">
          <p className="section-kicker text-rose-200">Let&apos;s Talk</p>
          <h2 className="text-3xl font-bold">Ready to discuss your next hiring project?</h2>
          <p className="mt-2 max-w-2xl text-slate-200">
            Whether you need immediate hiring support or longer-term staffing strategy, the conversation starts here.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/employers">
              <Button size="lg" className="bg-[var(--color-accent)] hover:brightness-95">
                Hire Talent
              </Button>
            </Link>
            <Link href="/job-seekers">
              <Button size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10">
                Submit Resume
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
