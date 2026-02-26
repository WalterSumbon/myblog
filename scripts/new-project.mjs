#!/usr/bin/env node

/**
 * Creates a new project MDX file with frontmatter template.
 *
 * Usage:
 *   npm run new:project -- --title "项目名" [--tags "tag1,tag2"] [--link "url"] [--github "url"]
 *
 * If --slug is not provided, it will be auto-generated from the title.
 */

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const CONTENT_DIR = path.resolve(process.cwd(), "content/projects");

/** Converts a title string into a URL-friendly slug. */
function toSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[\s]+/g, "-")
    .replace(/[^\w\u4e00-\u9fff-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Returns today's date in YYYY-MM-DD format. */
function today() {
  return new Date().toISOString().split("T")[0];
}

/** Parses command-line arguments into a key-value map. */
function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith("--") && i + 1 < argv.length) {
      const key = argv[i].slice(2);
      args[key] = argv[++i];
    }
  }
  return args;
}

/** Prompts the user for input via readline. */
function prompt(rl, question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

async function main() {
  let args = parseArgs(process.argv);

  // Interactive mode if no title is provided.
  if (!args.title) {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    args.title = await prompt(rl, "项目名称: ");
    if (!args.title) {
      console.error("Error: 名称不能为空");
      process.exit(1);
    }
    args.description =
      args.description || (await prompt(rl, "项目描述 (可选): "));
    args.tags = args.tags || (await prompt(rl, "标签 (逗号分隔, 可选): "));
    args.link = args.link || (await prompt(rl, "在线链接 (可选): "));
    args.github = args.github || (await prompt(rl, "GitHub 链接 (可选): "));
    args.slug = args.slug || (await prompt(rl, "Slug (可选, 回车自动生成): "));
    rl.close();
  }

  const title = args.title;
  const slug = args.slug || toSlug(title);
  const description = args.description || "";
  const tags = args.tags
    ? args.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];
  const link = args.link || "";
  const github = args.github || "";

  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);

  if (fs.existsSync(filePath)) {
    console.error(`Error: 文件已存在 → ${filePath}`);
    process.exit(1);
  }

  const tagsStr = tags.length > 0 ? JSON.stringify(tags) : "[]";
  const optionalFields = [
    link ? `link: "${link}"` : "",
    github ? `github: "${github}"` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const content = `---
title: "${title}"
slug: "${slug}"
description: "${description}"
date: ${today()}
tags: ${tagsStr}
${optionalFields}
published: true
---

# ${title}

在这里描述项目...
`;

  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, "utf-8");
  console.log(`✓ 新项目已创建 → content/projects/${slug}.mdx`);
}

main();
