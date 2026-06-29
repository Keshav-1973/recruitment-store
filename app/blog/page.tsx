import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Resources",
  description: "Read practical hiring and job search advice from our recruiters.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-8">
        <p className="section-kicker">Resources</p>
        <h1 className="text-4xl font-bold text-[var(--color-ink)]">Resources</h1>
        <p className="max-w-2xl text-slate-600">Simple advice for hiring managers and job seekers.</p>
      </section>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {blogPosts.map((post) => (
          <Card key={post.id} className="enterprise-card space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{post.category}</p>
            <h2 className="text-xl font-bold text-[var(--color-ink)]">{post.title}</h2>
            <p className="text-sm text-slate-600">{post.excerpt}</p>
            <p className="text-xs text-slate-500">{formatDate(post.date)} | {post.author}</p>
            <Link href={`/blog/${post.slug}`} className="text-sm font-semibold text-[var(--color-primary)]">
              Read article
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
