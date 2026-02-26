import Link from "next/link";
import type { Metadata } from "next";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "#site/content";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Projects",
  description: "我的项目和作品集。",
};

export default function ProjectsPage() {
  const publishedProjects = projects
    .filter((p) => p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="space-y-4 pb-8">
        <h1 className="text-3xl font-bold">Projects</h1>
        <p className="text-muted-foreground">我参与和构建的项目。</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {publishedProjects.map((project) => (
          <Card
            key={project.slug}
            className="flex flex-col transition-colors hover:bg-accent/50"
          >
            <CardHeader className="flex-1">
              <CardTitle className="text-lg">{project.title}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-3 pt-4">
                {project.link && (
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live
                  </Link>
                )}
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <Github className="h-4 w-4" />
                    Source
                  </Link>
                )}
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {publishedProjects.length === 0 && (
        <p className="text-center text-muted-foreground">暂无项目</p>
      )}
    </div>
  );
}
