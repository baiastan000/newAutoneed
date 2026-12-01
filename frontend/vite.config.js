import { defineConfig, loadEnv } from "vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import path from "node:path";

const root = fileURLToPath(new URL(".", import.meta.url));

function adminRedirectPlugin() {
  return {
    name: "admin-redirect",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = req.url?.split("?")[0];
        const adminPath = pathname === "/admin" || pathname === "/admin/"
          ? path.resolve(root, "admin/index.html")
          : pathname === "/admin-dashboard" || pathname === "/admin-dashboard/"
            ? path.resolve(root, "admin-dashboard.html")
            : null;
        if (!adminPath) return next();

        const content = fs.readFileSync(adminPath, "utf-8");
        server.transformIndexHtml(req.url, content)
          .then(html => {
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.statusCode = 200;
            res.end(html);
          })
          .catch(next);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, "VITE_");
  if (mode === "production" && !env.VITE_API_BASE?.trim()) {
    throw new Error("VITE_API_BASE must be set to the backend origin for production builds.");
  }

  return {
    appType: "mpa",
    plugins: [adminRedirectPlugin()],
    server: {
      fs: { strict: false },
      proxy: {
        "/api": {
          target: "http://localhost:3001",
          changeOrigin: true,
        },
      },
    },
    build: {
      rollupOptions: {
        input: {
          main:      resolve(root, "index.html"),
          catalog:   resolve(root, "catalog.html"),
          about:     resolve(root, "about.html"),
          contacts:  resolve(root, "contacts.html"),
          profile:   resolve(root, "profile.html"),
          admin:     resolve(root, "admin/index.html"),
          dashboard: resolve(root, "admin-dashboard.html"),
        },
      },
    },
  };
});
