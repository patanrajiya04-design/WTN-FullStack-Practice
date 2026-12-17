// The browser calls /api on THIS dev server; Angular forwards it to the Spring Boot API gateway.
// Change the address with:  API_TARGET=http://localhost:18080 npm start
module.exports = {
  "/api": {
    target: process.env.API_TARGET || "http://localhost:8080",
    changeOrigin: true,
    secure: false,
    // remove the Origin header so the gateway's CORS rules never block POST/PUT/DELETE
    configure: (proxy) => {
      proxy.on("proxyReq", (proxyReq) => proxyReq.removeHeader("origin"));
    },
  },
};
