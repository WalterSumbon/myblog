/** Global site configuration. Update these values to customize your site. */
export const siteConfig = {
  name: "My Blog",
  description: "个人博客与作品集",
  url: "https://yourdomain.com",
  author: {
    name: "Your Name",
    email: "your@email.com",
    github: "https://github.com/yourusername",
  },
  links: {
    github: "https://github.com/yourusername",
  },
  /** Top-level navigation items displayed in the header. */
  navItems: [
    { title: "Blog", href: "/blog" },
    { title: "Projects", href: "/projects" },
    { title: "About", href: "/about" },
  ],
};

export type SiteConfig = typeof siteConfig;
