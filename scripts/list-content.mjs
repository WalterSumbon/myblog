#!/usr/bin/env node

/**
 * Lists all blog posts and projects with their metadata.
 *
 * Usage:
 *   npm run list                  # List all content
 *   npm run list -- --type blog   # List blog posts only
 *   npm run list -- --type project # List projects only
 */

import fs from "node:fs";
import path from "node:path";

const BLOG_DIR = path.resolve(process.cwd(), "content/blog");
const PROJECTS_DIR = path.resolve(process.cwd(), "content/projects");

/** Extracts frontmatter fields from an MDX file. */
function parseFrontmatter(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;

  const fields = {};
  for (const line of match[1].split("\n")) {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();
    // Strip surrounding quotes.
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1);
    }
    fields[key] = value;
  }
  fields._file = path.basename(filePath);
  return fields;
}

/** Prints a formatted table of content items. */
function printTable(title, items) {
  if (items.length === 0) {
    console.log(`\n${title}: (空)`);
    return;
  }

  console.log(`\n${title} (${items.length} 篇):`);
  console.log("-".repeat(80));
  console.log(
    "状态".padEnd(6) +
      "日期".padEnd(14) +
      "Slug".padEnd(25) +
      "标题",
  );
  console.log("-".repeat(80));

  for (const item of items) {
    const status = item.published === "true" ? "✓" : "✗";
    const date = (item.date || "").padEnd(14);
    const slug = (item.slug || "").padEnd(25);
    const title = item.title || "";
    console.log(`  ${status}   ${date}${slug}${title}`);
  }
}

function main() {
  const typeArg = process.argv.find((_, i, arr) => arr[i - 1] === "--type");
  const showBlog = !typeArg || typeArg === "blog";
  const showProjects = !typeArg || typeArg === "project";

  if (showBlog && fs.existsSync(BLOG_DIR)) {
    const files = fs
      .readdirSync(BLOG_DIR)
      .filter((f) => f.endsWith(".mdx"))
      .sort();
    const posts = files
      .map((f) => parseFrontmatter(path.join(BLOG_DIR, f)))
      .filter(Boolean)
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    printTable("Blog", posts);
  }

  if (showProjects && fs.existsSync(PROJECTS_DIR)) {
    const files = fs
      .readdirSync(PROJECTS_DIR)
      .filter((f) => f.endsWith(".mdx"))
      .sort();
    const projects = files
      .map((f) => parseFrontmatter(path.join(PROJECTS_DIR, f)))
      .filter(Boolean)
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    printTable("Projects", projects);
  }

  console.log("");
}

main();
