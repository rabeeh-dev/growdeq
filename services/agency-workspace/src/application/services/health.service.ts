export class HealthService {
  public getStatus() {
    return {
      status: "ok" as const,
      service: "agency-workspace",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}
