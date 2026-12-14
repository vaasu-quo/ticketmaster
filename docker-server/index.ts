// Minimal Node web server with a health check — no dependencies.
const http = require("node:http");

const PORT = process.env.PORT || 3000;
const startedAt = Date.now();

const server = http.createServer((req: Request, res: any) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        status: "ok",
        uptimeSeconds: Math.round((Date.now() - startedAt) / 1000),
      })
    );
  }

  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    return res.end("Hello from the container!\n");
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "not found" }));
});

// 0.0.0.0, not localhost: inside a container, localhost is unreachable from outside.
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Listening on port ${PORT}`);
});

// `docker stop` (and Kubernetes) send SIGTERM — close cleanly instead of being killed after 10s.
const shutdown = (signal: any) => {
  console.log(`${signal} received, shutting down`);
  server.close(() => process.exit(0));
};
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);