# 个人博客

基于 Next.js、Tailwind CSS 和 MDX 构建的个人博客与作品集网站。

## 技术栈

- **框架**: Next.js 16 (App Router, SSG)
- **样式**: Tailwind CSS v4 + shadcn/ui
- **内容**: MDX + Velite (本地 Markdown 文件管理)
- **搜索**: Fuse.js (客户端模糊搜索, Cmd+K)
- **评论**: Giscus (基于 GitHub Discussions)
- **部署**: Vercel

## 项目结构

```
content/                  # 内容目录 (在这里写文章)
├── blog/                 # 博客文章 (.mdx)
└── projects/             # 项目展示 (.mdx)
src/
├── app/                  # 页面路由
│   ├── page.tsx          # 首页
│   ├── blog/             # 博客列表 + 详情页
│   ├── projects/         # 项目展示页
│   ├── about/            # 关于页
│   ├── rss.xml/          # RSS 订阅
│   └── sitemap.ts        # 站点地图
├── components/           # UI 组件
├── config/site.ts        # 站点配置
└── lib/                  # 工具函数
scripts/                  # 内容管理脚本
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm run start
```

打开 [http://localhost:3000](http://localhost:3000) 查看效果。

## 内容管理

### 创建新文章

```bash
# 交互模式 (逐步提问)
npm run new:post

# 命令行参数模式
npm run new:post -- --title "文章标题" --tags "tag1,tag2" --description "文章描述"
```

### 创建新项目

```bash
# 交互模式
npm run new:project

# 命令行参数模式
npm run new:project -- --title "项目名" --tags "go,api" --link "https://..." --github "https://..."
```

### 查看所有内容

```bash
# 列出所有文章和项目
npm run list

# 只看文章
npm run list -- --type blog

# 只看项目
npm run list -- --type project
```

### 删除内容

```bash
# 交互模式 (会列出可选项)
npm run delete

# 命令行参数模式
npm run delete -- --type blog --slug hello-world
```

### 文章 Frontmatter 格式

```yaml
---
title: "文章标题"
slug: "url-slug"
description: "文章描述"
date: 2026-02-26
published: true
tags: ["tag1", "tag2"]
---
```

### 项目 Frontmatter 格式

```yaml
---
title: "项目名"
slug: "url-slug"
description: "项目描述"
date: 2026-02-26
tags: ["Next.js", "React"]
link: "https://在线地址"
github: "https://github.com/..."
published: true
---
```

## 自定义配置

- **站点信息**: 编辑 `src/config/site.ts` 修改名称、描述、链接等
- **评论系统**: 编辑 `src/components/giscus-comments.tsx` 中的 `GISCUS_CONFIG`，配置获取地址: https://giscus.app

## 部署

代码推送到 GitHub 后，在 [Vercel](https://vercel.com/new) 导入仓库即可自动部署。每次 `git push` 会触发重新构建。
