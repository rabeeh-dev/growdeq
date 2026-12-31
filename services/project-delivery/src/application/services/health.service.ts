export class HealthService {
  public getStatus() {
    return {
      status: "ok" as const,
      service: "project-delivery",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}
