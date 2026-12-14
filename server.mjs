import http from "node:http";

const PORT = Number(process.env.PORT || "3000");
const GREETING = process.env.APP_GREETING || "Hello from Bayn Cloud Platform!";
const SERVICE_NAME = process.env.BAYN_SERVICE_NAME || "hello-bayn";
const ARCH_VERSION = process.env.BAYN_ARCHITECTURE_VERSION || "1";

const server = http.createServer((req, res) => {
  if (req.url === "/health" || req.url === "/ready") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        status: "healthy",
        service: SERVICE_NAME,
        architectureVersion: ARCH_VERSION,
        timestamp: new Date().toISOString(),
      }),
    );
    return;
  }

  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: GREETING,
        service: SERVICE_NAME,
        architectureVersion: ARCH_VERSION,
        environment: process.env.NODE_ENV || "production",
      }),
    );
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not Found" }));
});

server.listen(PORT, "0.0.0.0", () => {
  // eslint-disable-next-line no-console
  console.log(`[${SERVICE_NAME}] Listening on http://0.0.0.0:${PORT}`);
});

function shutdown() {
  server.close(() => process.exit(0));
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
