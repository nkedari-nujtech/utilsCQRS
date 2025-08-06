import { injectable } from "tsyringe";

import { PrismaClient } from "@prisma/client";

@injectable()
export class DbContext {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();

    process.on("SIGINT", async () => {
      await this.closeConnection();
    });
  }

  get client(): PrismaClient {
    return this.prisma;
  }

  async closeConnection(): Promise<void> {
    await this.prisma.$disconnect();
    console.log("Prisma connection closed gracefully.");
  }
}
