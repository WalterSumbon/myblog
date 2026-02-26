import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `关于 ${siteConfig.author.name}`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="pb-8 text-3xl font-bold">About</h1>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h2>关于我</h2>
        <p>
          你好！我是 {siteConfig.author.name}
          ，一名软件工程师。欢迎来到我的个人网站。
        </p>

        <h2>技能</h2>
        <ul>
          <li>前端：React, Next.js, TypeScript, Tailwind CSS</li>
          <li>后端：Node.js, Python, Go</li>
          <li>工具：Git, Docker, CI/CD</li>
        </ul>

        <h2>经历</h2>
        <p>在这里添加你的工作经历和教育背景。</p>

        <h2>联系方式</h2>
        <ul>
          <li>
            GitHub:{" "}
            <a
              href={siteConfig.author.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              {siteConfig.author.github}
            </a>
          </li>
          <li>
            Email:{" "}
            <a href={`mailto:${siteConfig.author.email}`}>
              {siteConfig.author.email}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
