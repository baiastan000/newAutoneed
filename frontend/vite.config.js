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
        if (req.url === "/admin" || req.url === "/admin/") {
          const adminFile = path.resolve(root, "admin/index.html");
          const content = fs.readFileSync(adminFile, "utf-8");
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.statusCode = 200;
          res.end(content);
          return;
        }
        if (req.url === "/admin-dashboard" || req.url === "/admin-dashboard/") {
          const f = path.resolve(root, "admin-dashboard.html");
          const content = fs.readFileSync(f, "utf-8");
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.statusCode = 200;
          res.end(content);
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, "VITE_");
  const apiBase = env.VITE_API_BASE || "";

  return {
    appType: "mpa",
    plugins: [adminRedirectPlugin()],
    define: {
      // Injected into plain HTML <script> tags (admin panel) at build time
      __VITE_API_BASE__: JSON.stringify(apiBase),
    },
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
