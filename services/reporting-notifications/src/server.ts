
import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { createContainer } from "./bootstrap/container.js";

const container = createContainer();

const app = createApp(container.healthRouter);

const server = app.listen(env.PORT, env.HOST, () => {
  console.log(
    `Reporting & Notifications service running on http://${env.HOST}:${env.PORT}`,
  );
});

server.on("error", (error: Error) => {
  console.error("Reporting & Notifications server error:", error.message);
  process.exitCode = 1;
});

let isShuttingDown = false;

function shutdown(signal: string): void {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;

  console.log(`${signal} received. Starting graceful shutdown...`);

  const timeout = setTimeout(() => {
    console.error("Graceful shutdown timed out. Forcing exit.");
    process.exit(1);
  }, 10_000);

  timeout.unref();

  server.close((error) => {
    clearTimeout(timeout);

    if (error) {
      console.error("Error during shutdown:", error.message);
      process.exitCode = 1;
      return;
    }

    console.log("Reporting & Notifications service stopped gracefully.");

    process.exitCode = 0;
  });
}

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));
