#!/usr/bin/env node

/**
 * Deletes a blog post or project by slug.
 *
 * Usage:
 *   npm run delete -- --type blog --slug hello-world
 *   npm run delete -- --type project --slug personal-website
 */

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const DIRS = {
  blog: path.resolve(process.cwd(), "content/blog"),
  project: path.resolve(process.cwd(), "content/projects"),
};

/** Prompts the user for input via readline. */
function prompt(rl, question) {
  return new Promise((resolve) => rl.question(question, resolve));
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

async function main() {
  let args = parseArgs(process.argv);

  // Interactive mode if type or slug is missing.
  if (!args.type || !args.slug) {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    if (!args.type) {
      args.type = await prompt(rl, "类型 (blog/project): ");
    }
    if (!args.slug) {
      // List available files to help the user choose.
      const dir = DIRS[args.type];
      if (dir && fs.existsSync(dir)) {
        const files = fs
          .readdirSync(dir)
          .filter((f) => f.endsWith(".mdx"))
          .map((f) => f.replace(".mdx", ""));
        console.log(`\n可用的 ${args.type}:`);
        files.forEach((f) => console.log(`  - ${f}`));
        console.log("");
      }
      args.slug = await prompt(rl, "Slug: ");
    }
    rl.close();
  }

  const { type, slug } = args;

  if (!DIRS[type]) {
    console.error(`Error: 无效类型 "${type}"，请使用 blog 或 project`);
    process.exit(1);
  }

  if (!slug) {
    console.error("Error: 请提供 --slug 参数");
    process.exit(1);
  }

  const filePath = path.join(DIRS[type], `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    console.error(`Error: 文件不存在 → ${filePath}`);
    process.exit(1);
  }

  // Confirm before deleting.
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  const answer = await prompt(
    rl,
    `确认删除 content/${type === "blog" ? "blog" : "projects"}/${slug}.mdx? (y/N): `,
  );
  rl.close();

  if (answer.toLowerCase() !== "y") {
    console.log("已取消");
    process.exit(0);
  }

  fs.unlinkSync(filePath);
  console.log(`✓ 已删除 → content/${type === "blog" ? "blog" : "projects"}/${slug}.mdx`);
}

main();
