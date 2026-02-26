"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TocEntry {
  title: string;
  url: string;
  items?: TocEntry[];
}

interface TableOfContentsProps {
  toc: TocEntry[];
}

/** Sidebar table of contents with active heading highlight on scroll. */
export function TableOfContents({ toc }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    // Collect all heading IDs from the TOC tree.
    const ids: string[] = [];
    function collectIds(entries: TocEntry[]) {
      for (const entry of entries) {
        ids.push(entry.url.replace("#", ""));
        if (entry.items) collectIds(entry.items);
      }
    }
    collectIds(toc);

    // Use IntersectionObserver to detect which heading is in view.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "0px 0px -80% 0px" },
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [toc]);

  if (toc.length === 0) return null;

  /** Renders a single TOC entry and its children recursively. */
  function renderEntries(entries: TocEntry[], depth = 0) {
    return (
      <ul className={cn("space-y-1", depth > 0 && "ml-4")}>
        {entries.map((entry) => (
          <li key={entry.url}>
            <a
              href={entry.url}
              className={cn(
                "block text-sm transition-colors hover:text-foreground",
                activeId === entry.url.replace("#", "")
                  ? "font-medium text-foreground"
                  : "text-muted-foreground",
              )}
            >
              {entry.title}
            </a>
            {entry.items && renderEntries(entry.items, depth + 1)}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <nav className="space-y-2" aria-label="Table of contents">
      <p className="text-sm font-medium">目录</p>
      {renderEntries(toc)}
    </nav>
  );
}
