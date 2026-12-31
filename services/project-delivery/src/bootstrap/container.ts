import { HealthService } from "../application/services/health.service.js";
import { HealthController } from "../presentation/http/controllers/health.controller.js";
import { createHealthRouter } from "../presentation/http/routes/health.routes.js";

export function createContainer() {
  const healthService = new HealthService();

  const healthController = new HealthController(healthService);

  const healthRouter = createHealthRouter(healthController);

  return {
    healthRouter,
  };
}
