import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blogPosts";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | Harbor Bridge Staffing`,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Card className="enterprise-card space-y-4">
        <p className="section-kicker">Article</p>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{post.category}</p>
        <h1 className="text-4xl font-bold text-[var(--color-ink)]">{post.title}</h1>
        <p className="text-sm text-slate-500">{formatDate(post.date)} | {post.author}</p>
        <p className="text-slate-700">{post.excerpt}</p>
        <div className="space-y-4 pt-2">
          {post.content.map((paragraph, index) => (
            <p key={index} className="leading-7 text-slate-700">
              {paragraph}
            </p>
          ))}
        </div>
      </Card>
    </article>
  );
}
