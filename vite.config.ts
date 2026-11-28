import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { writeManifest } from "./scripts/manifest.mjs";
import { site } from "./src/content/site";

/** Keeps src/content/manifest.generated.json in step with the course files. */
function topicManifest(): Plugin {
  return {
    name: "topic-manifest",
    buildStart: () => writeManifest(),
    configureServer(server) {
      server.watcher.on("change", (file) => {
        if (file.includes("/src/courses/") && file.endsWith(".ts")) {
          writeManifest().catch((e: Error) => server.config.logger.error(e.message));
        }
      });
    },
  };
}

/** Fills %SITE_NAME% and friends in index.html from src/content/site.ts, so the name and colours live in one place. */
function siteHead(): Plugin {
  const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return {
    name: "site-head",
    transformIndexHtml: (html) =>
      html
        .replaceAll("%SITE_NAME%", esc(site.name))
        .replaceAll("%SITE_DESCRIPTION%", esc(site.description))
        .replaceAll("%SITE_SHORT_DESCRIPTION%", esc(site.description.split(".")[0]))
        .replaceAll("%THEME_LIGHT%", site.themeColor.light)
        .replaceAll("%THEME_DARK%", site.themeColor.dark),
  };
}

/** The app manifest (installing the site on a phone), written from src/content/site.ts (there's no file in public/). */
function appManifest(): Plugin {
  const json = () =>
    JSON.stringify(
      {
        name: site.name,
        short_name: site.shortName,
        description: site.description,
        start_url: "/",
        display: "standalone",
        background_color: site.themeColor.light,
        theme_color: site.themeColor.light,
        icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
      },
      null,
      2,
    );
  return {
    name: "app-manifest",
    configureServer(server) {
      server.middlewares.use("/manifest.webmanifest", (_req, res) => {
        res.setHeader("Content-Type", "application/manifest+json");
        res.end(json());
      });
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "manifest.webmanifest", source: json() });
    },
  };
}

export default defineConfig({
  plugins: [topicManifest(), siteHead(), appManifest(), react()],
  build: {
    rollupOptions: {
      output: {
        // Libraries rarely change, so keep them in their own long-cached files:
        // a content or app update then doesn't make students re-download them.
        manualChunks(id) {
          if (id.includes("node_modules/katex")) return "katex";
          if (id.includes("node_modules/react") || id.includes("node_modules/scheduler")) return "react";
        },
      },
    },
  },
});
