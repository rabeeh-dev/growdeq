export class HealthService {
  public getStatus() {
    return {
      status: "ok" as const,
      service: "marketing",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}
