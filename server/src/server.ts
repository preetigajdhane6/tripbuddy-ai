import { createApp } from "./app";
import { env } from "./config/env";
import { logger } from "./config/logger";
import { prisma } from "./config/prisma";

async function bootstrap() {
  const app = createApp();

  const server = app.listen(env.port, () => {
    logger.info(`TripBuddy API running on http://localhost:${env.port}`);
    logger.info(`Swagger docs at http://localhost:${env.port}/api/docs`);
  });

  const shutdown = async (signal: string) => {
    logger.info(`${signal} received. Shutting down gracefully...`);
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("unhandledRejection", (reason) => logger.error(`Unhandled rejection: ${reason}`));
}

bootstrap().catch((err) => {
  logger.error(err);
  process.exit(1);
});
