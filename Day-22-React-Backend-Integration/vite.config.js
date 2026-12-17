import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // The browser talks to /api on THIS server; Vite forwards it to the Spring Boot API gateway.
    // That avoids CORS problems. Change the target with:  VITE_API_TARGET=http://localhost:8080
    proxy: {
      "/api": {
        target: process.env.VITE_API_TARGET || "http://localhost:8080",
        changeOrigin: true,
        // The proxy is the "same origin" for the browser, so we remove the Origin header before the
        // request reaches the gateway. Otherwise the gateway's CORS rules would reject POST/PUT/DELETE
        // when the dev server runs on a port that is not in its allowed list.
        configure: (proxy) => proxy.on("proxyReq", (proxyReq) => proxyReq.removeHeader("origin")),
      },
    },
  },
  test: { environment: "jsdom", setupFiles: "./src/setupTests.js", globals: true, css: false },
});
