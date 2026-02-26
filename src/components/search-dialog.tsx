"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SearchItem {
  slug: string;
  title: string;
  description: string;
  tags: string[];
}

interface SearchDialogProps {
  posts: SearchItem[];
}

/**
 * Full-text search dialog that opens with Ctrl+K / Cmd+K.
 * Uses Fuse.js for client-side fuzzy search across blog post titles,
 * descriptions, and tags.
 */
export function SearchDialog({ posts }: SearchDialogProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  // Initialize Fuse.js search index.
  const fuse = useMemo(
    () =>
      new Fuse(posts, {
        keys: ["title", "description", "tags"],
        threshold: 0.3,
      }),
    [posts],
  );

  const results = query ? fuse.search(query).slice(0, 8) : [];

  // Listen for Ctrl+K / Cmd+K keyboard shortcut to toggle the dialog.
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    },
    [],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  /** Navigates to a search result and closes the dialog. */
  function handleSelect(slug: string) {
    setOpen(false);
    setQuery("");
    router.push(`/blog/${slug}`);
  }

  return (
    <>
      {/* Trigger button */}
      <Button
        variant="outline"
        size="sm"
        className="hidden gap-2 text-muted-foreground md:flex"
        onClick={() => setOpen(true)}
      >
        <Search className="h-4 w-4" />
        <span>搜索文章...</span>
        <kbd className="ml-2 rounded border bg-muted px-1.5 py-0.5 text-xs">
          ⌘K
        </kbd>
      </Button>

      {/* Mobile trigger */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={() => setOpen(true)}
        aria-label="Search"
      >
        <Search className="h-5 w-5" />
      </Button>

      {/* Search overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-[20vh]"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-lg border bg-background p-4 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <Input
              placeholder="搜索文章..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
            {results.length > 0 && (
              <ul className="mt-3 max-h-64 space-y-1 overflow-y-auto">
                {results.map(({ item }) => (
                  <li key={item.slug}>
                    <button
                      className="w-full rounded-md px-3 py-2 text-left transition-colors hover:bg-accent"
                      onClick={() => handleSelect(item.slug)}
                    >
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.description}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {query && results.length === 0 && (
              <p className="mt-3 text-center text-sm text-muted-foreground">
                未找到相关文章
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
