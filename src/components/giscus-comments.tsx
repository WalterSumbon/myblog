"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

/**
 * Giscus configuration. Replace placeholder values with your own.
 *
 * To enable comments:
 * 1. Install the Giscus app on your GitHub repo: https://github.com/apps/giscus
 * 2. Enable Discussions in your repo settings
 * 3. Get your config from https://giscus.app
 * 4. Update the values below
 */
const GISCUS_CONFIG = {
  repo: "YOUR_USERNAME/YOUR_REPO",
  repoId: "YOUR_REPO_ID",
  category: "Announcements",
  categoryId: "YOUR_CATEGORY_ID",
};

/** Returns true if Giscus has been configured with real values. */
function isConfigured(): boolean {
  return (
    !GISCUS_CONFIG.repo.includes("YOUR_") &&
    !GISCUS_CONFIG.repoId.includes("YOUR_") &&
    !GISCUS_CONFIG.categoryId.includes("YOUR_")
  );
}

/** Giscus comments widget powered by GitHub Discussions. */
export function GiscusComments() {
  const { theme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || !isConfigured()) return;

    // Remove existing Giscus iframe if theme changes.
    const existingScript = ref.current.querySelector("script");
    if (existingScript) existingScript.remove();
    const existingIframe = ref.current.querySelector("iframe.giscus-frame");
    if (existingIframe) existingIframe.remove();

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.setAttribute("data-repo", GISCUS_CONFIG.repo);
    script.setAttribute("data-repo-id", GISCUS_CONFIG.repoId);
    script.setAttribute("data-category", GISCUS_CONFIG.category);
    script.setAttribute("data-category-id", GISCUS_CONFIG.categoryId);
    script.setAttribute("data-mapping", "pathname");
    script.setAttribute("data-strict", "0");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "bottom");
    script.setAttribute(
      "data-theme",
      theme === "dark" ? "dark" : "light",
    );
    script.setAttribute("data-lang", "zh-CN");
    script.setAttribute("crossorigin", "anonymous");
    script.async = true;

    ref.current.appendChild(script);
  }, [theme]);

  // Don't render anything if Giscus is not configured.
  if (!isConfigured()) return null;

  return <div ref={ref} className="mt-12" />;
}
