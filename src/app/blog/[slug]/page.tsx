import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { posts } from "#site/content";
import { MDXContent } from "@/components/mdx-components";
import { TableOfContents } from "@/components/toc";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { GiscusComments } from "@/components/giscus-comments";
import { siteConfig } from "@/config/site";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

/** Finds a published post by slug, or returns undefined. */
function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug && p.published);
}

/** Generates static params for all published blog posts. */
export async function generateStaticParams() {
  return posts
    .filter((p) => p.published)
    .map((post) => ({ slug: post.slug }));
}

/** Generates metadata for a specific blog post page. */
export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `${siteConfig.url}/blog/${post.slug}`,
    },
  };
}

/** Formats a date string as "YYYY年MM月DD日". */
function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      {/* Post header */}
      <article>
        <header className="space-y-4 pb-8">
          <h1 className="text-3xl font-bold tracking-tight">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <time>{formatDate(post.date)}</time>
          </div>
          <div className="flex gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        <Separator className="mb-8" />

        {/* Main content area with optional TOC sidebar */}
        <div className="flex gap-12">
          <div className="min-w-0 flex-1">
            <MDXContent code={post.body} />
          </div>

          {/* Desktop TOC sidebar */}
          {post.toc && post.toc.length > 0 && (
            <aside className="hidden w-56 shrink-0 lg:block">
              <div className="sticky top-20">
                <TableOfContents toc={post.toc} />
              </div>
            </aside>
          )}
        </div>
      </article>

      {/* Comments section */}
      <GiscusComments />
    </div>
  );
}
