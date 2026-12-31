import type { Request, Response } from "express";
import type { HealthService } from "../../../application/services/health.service.js";

export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  public getHealth = (_req: Request, res: Response): void => {
    const health = this.healthService.getStatus();

    res.status(200).json(health);
  };
}
