import express from "express";
import type { Express, Router } from "express";

export function createApp(healthRouter: Router): Express {
  const app = express();

  app.disable("x-powered-by");

  app.use(express.json({ limit: "1mb" }));

  app.use(
    express.urlencoded({
      extended: false,
      limit: "1mb",
    }),
  );

  // Routes
  app.use("/health", healthRouter);

  return app;
}
