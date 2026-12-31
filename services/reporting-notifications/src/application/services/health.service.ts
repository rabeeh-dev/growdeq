export class HealthService {
  public getStatus() {
    return {
      status: "ok" as const,
      service: "reporting-notifications",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}
