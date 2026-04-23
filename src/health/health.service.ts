import { Injectable } from "@nestjs/common";

@Injectable()
export class HealthService {
  getHealth() {
    return {
      item: {
        status: "ok",
        version: "0.1.0",
        timestamp: new Date().toISOString()
      }
    };
  }
}
