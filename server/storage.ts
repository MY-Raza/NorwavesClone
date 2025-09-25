// Simplified storage - removed contact form functionality
export interface IStorage {
  getHealthStatus(): Promise<{ status: string; timestamp: string }>;
}

export class MemStorage implements IStorage {
  constructor() {}

  async getHealthStatus(): Promise<{ status: string; timestamp: string }> {
    return {
      status: "ok",
      timestamp: new Date().toISOString()
    };
  }
}

export const storage = new MemStorage();
