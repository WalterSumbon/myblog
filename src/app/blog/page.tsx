import Link from "next/link";
import type { Metadata } from "next";
import { posts } from "#site/content";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Blog",
  description: "阅读我的最新文章和技术分享。",
};

/** Formats a date string as "YYYY年MM月DD日". */
function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  // Sort posts by date, newest first. Only show published posts.
  const sortedPosts = posts
    .filter((p) => p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Extract all unique tags.
  const allTags = [...new Set(sortedPosts.flatMap((p) => p.tags))];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="space-y-4 pb-8">
        <h1 className="text-3xl font-bold">Blog</h1>
        <p className="text-muted-foreground">
          共 {sortedPosts.length} 篇文章
        </p>
      </div>

      {/* Tag filter display */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 pb-8">
          {allTags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      {/* Post list */}
      <div className="space-y-4">
        {sortedPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <Card className="transition-colors hover:bg-accent/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{post.title}</CardTitle>
                  <time className="text-sm text-muted-foreground">
                    {formatDate(post.date)}
                  </time>
                </div>
                <CardDescription>{post.description}</CardDescription>
                <div className="flex gap-2 pt-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      {sortedPosts.length === 0 && (
        <p className="text-center text-muted-foreground">暂无文章</p>
      )}
    </div>
  );
}
