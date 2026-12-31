export class HealthService {
  public getStatus() {
    return {
      status: "ok" as const,
      service: "agency-billing",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}
