import "reflect-metadata";
import express from "express";
import helmet from "helmet";
import compression from "compression";
import cors from "cors";
import config from "./config/config";
import { initialLogger } from "src/extensions/logger.extensions";
import { DbContext } from "src/data/db.context";
import { initialRabbitmq } from "src/extensions/rabbitmq.extensions";
import { registerMediatrHandlers } from "src/extensions/mediatr.extensions";
import { httpContextMiddleware } from "utils/context/context";
import { errorHandler } from "utils/error-handler/error-handler";
import { morganMiddleware } from "utils/logging/morgan";
import { RegisterRoutes } from "./routes/routes";

const startUpApp = async () => {
  const app = express();

  const logger = await initialLogger();
  app.use(httpContextMiddleware);
  app.use(morganMiddleware);

  // Initialize Prisma instead of TypeOrm

  app.use(helmet());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(compression());
  app.use(cors());

  RegisterRoutes(app);
  app.use(errorHandler);

  const server = app.listen(config.port, () => {
    logger.info(`Timesheet Service is listening on port ${config.port}`);
  });

  await initialRabbitmq();
  await registerMediatrHandlers();
};

startUpApp();
