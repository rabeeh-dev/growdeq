export class HealthService {
  public getStatus() {
    return {
      status: "ok" as const,
      service: "authentication",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}
