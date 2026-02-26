import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

/**
 * Velite webpack plugin that triggers content build during Next.js compilation.
 * In development mode, it watches for content changes and rebuilds automatically.
 */
class VeliteWebpackPlugin {
  static started = false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  apply(compiler: any) {
    compiler.hooks.beforeCompile.tapPromise(
      "VeliteWebpackPlugin",
      async () => {
        if (VeliteWebpackPlugin.started) return;
        VeliteWebpackPlugin.started = true;
        const dev = compiler.options.mode === "development";
        const { build } = await import("velite");
        await build({ watch: dev, clean: !dev });
      },
    );
  }
}

/** Wraps a Next.js config with the Velite webpack plugin. */
function withVelite(config: NextConfig): NextConfig {
  return {
    ...config,
    webpack(webpackConfig, options) {
      webpackConfig.plugins.push(new VeliteWebpackPlugin());
      if (typeof config.webpack === "function") {
        return config.webpack(webpackConfig, options);
      }
      return webpackConfig;
    },
  };
}

export default withVelite(nextConfig);
